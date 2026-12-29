import { getStore } from "@netlify/blobs";

/*
 * Jumu'ah booking for Friday 1 January 2027 (two prayers: 12:25 and 13:00, Japan time).
 * Each booking is its own blob (no shared counter). Totals are the sum of all bookings.
 * A prayer closes automatically when it reaches CAP people.
 *   GET  /.netlify/functions/jumuah            -> { open, cap, prayers: { "1225": {...}, "1300": {...} } }
 *   POST /.netlify/functions/jumuah  {prayer, people}
 */

const CAP = 150;
const PRAYERS = ["1225", "1300"] as const;
type Prayer = (typeof PRAYERS)[number];
const CLOSES_AT = Date.parse("2027-01-01T13:00:00+09:00"); // bookings close when the 2nd prayer starts
const MAX_PEOPLE = 20;

const store = () => getStore({ name: "jumuah-2027-01-01", consistency: "strong" });

type Booking = { prayer: Prayer; people: number; at: number };

async function bookings(prayer: Prayer): Promise<{ key: string; b: Booking }[]> {
  const s = store();
  const { blobs } = await s.list({ prefix: `${prayer}/` });
  const out: { key: string; b: Booking }[] = [];
  for (const { key } of blobs) {
    const b = (await s.get(key, { type: "json" })) as Booking | null;
    if (b) out.push({ key, b });
  }
  return out.sort((x, y) => x.b.at - y.b.at || x.key.localeCompare(y.key));
}

async function summary() {
  const prayers: Record<string, { total: number; remaining: number; closed: boolean }> = {};
  for (const p of PRAYERS) {
    const total = (await bookings(p)).reduce((n, x) => n + x.b.people, 0);
    prayers[p] = { total, remaining: Math.max(0, CAP - total), closed: total >= CAP };
  }
  return { open: Date.now() < CLOSES_AT, cap: CAP, prayers };
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export default async (req: Request) => {
  if (req.method === "GET") return json(await summary());
  if (req.method !== "POST") return json({ error: "method" }, 405);

  let body: { prayer?: string; people?: number; website?: string };
  try {
    body = await req.json();
  } catch {
    return json({ error: "bad_request" }, 400);
  }
  if (body.website) return json({ ok: true, ...(await summary()) }); // honeypot: ignore bots quietly
  if (body.prayer === "test") {
    // health check used after deploys: writes to a separate prefix that is never counted
    const r = await store().setJSON(`test/${Date.now()}`, { at: Date.now() }, { onlyIfNew: true });
    return json({ ok: r.modified !== false, test: true });
  }
  const prayer = body.prayer as Prayer;
  const people = Math.floor(Number(body.people));
  if (!PRAYERS.includes(prayer) || !Number.isFinite(people) || people < 1 || people > MAX_PEOPLE) {
    return json({ error: "bad_request" }, 400);
  }
  if (Date.now() >= CLOSES_AT) return json({ error: "closed", ...(await summary()) }, 409);

  const before = (await bookings(prayer)).reduce((n, x) => n + x.b.people, 0);
  if (before + people > CAP) {
    return json({ error: before >= CAP ? "full" : "too_many", remaining: Math.max(0, CAP - before), ...(await summary()) }, 409);
  }

  const key = `${prayer}/${Date.now()}-${crypto.randomUUID()}`;
  await store().setJSON(key, { prayer, people, at: Date.now() } satisfies Booking, { onlyIfNew: true });

  // Re-check after writing: if simultaneous bookings pushed this prayer over the cap, the latest ones are undone.
  let running = 0;
  for (const x of await bookings(prayer)) {
    running += x.b.people;
    if (x.key === key) {
      if (running > CAP) {
        await store().delete(key);
        const s = await summary();
        return json({ error: "too_many", remaining: s.prayers[prayer].remaining, ...s }, 409);
      }
      break;
    }
  }
  return json({ ok: true, ...(await summary()) });
};
