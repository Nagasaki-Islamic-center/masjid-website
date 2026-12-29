import { useEffect, useState } from "react";
import { CalendarCheck, CheckCircle2, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage, type Localized } from "@/i18n/LanguageProvider";

/* Booking for the two Jumu'ah prayers on Friday 1 January 2027 (12:25 and 13:00).
 * Backend: netlify/functions/jumuah.mts (closes a prayer automatically at 150 people). */

const API = "/.netlify/functions/jumuah";
const PRAYERS = [
  { id: "1225", time: "12:25", label: { en: "1st prayer", ja: "1回目", id: "Salat pertama", bn: "প্রথম জামাত", ar: "الصلاة الأولى" } },
  { id: "1300", time: "13:00", label: { en: "2nd prayer", ja: "2回目", id: "Salat kedua", bn: "দ্বিতীয় জামাত", ar: "الصلاة الثانية" } },
] as const;

type Summary = { open: boolean; cap: number; prayers: Record<string, { total: number; remaining: number; closed: boolean }> };

export const JUMUAH_TEXT = {
  title: { en: "Friday 1 January: two Jumu'ah prayers", ja: "1月1日（金）の金曜礼拝は2回です", id: "Jumat, 1 Januari: dua kali salat Jumat", bn: "শুক্রবার, ১ জানুয়ারি: দুইবার জুমার নামাজ", ar: "الجمعة ١ يناير: صلاتا جمعة" },
  sub: {
    en: "It is a holiday and we expect many people. Please tell us which prayer you will come to. It takes 10 seconds.",
    ja: "祝日のため、多くの方の来訪が予想されます。どちらの礼拝に来るか教えてください（10秒で終わります）。",
    id: "Hari itu libur dan kami memperkirakan banyak jamaah. Mohon beri tahu kami salat mana yang akan Anda hadiri. Hanya 10 detik.",
    bn: "সেদিন ছুটির দিন, তাই আমরা অনেক মানুষের আগমন আশা করছি। আপনি কোন জামাতে আসবেন, অনুগ্রহ করে জানান। মাত্র ১০ সেকেন্ড লাগবে।",
    ar: "يوافق يوم عطلة ونتوقع حضورًا كبيرًا. فضلًا أخبرنا أيّ صلاة ستحضر، ولا يستغرق ذلك إلا ١٠ ثوانٍ.",
  },
} satisfies Record<string, Localized>;

const T = {
  q1: { en: "Which prayer will you come to?", ja: "どちらの礼拝に来ますか？", id: "Salat mana yang akan Anda hadiri?", bn: "আপনি কোন জামাতে আসবেন?", ar: "أيّ صلاة ستحضر؟" },
  q2: { en: "How many people are coming, including you?", ja: "あなたを含めて何人で来ますか？", id: "Berapa orang yang datang, termasuk Anda?", bn: "আপনাকে সহ কতজন আসছেন?", ar: "كم عدد القادمين، وأنت منهم؟" },
  send: { en: "Send", ja: "送信", id: "Kirim", bn: "পাঠান", ar: "إرسال" },
  sending: { en: "Sending…", ja: "送信中…", id: "Mengirim…", bn: "পাঠানো হচ্ছে…", ar: "جارٍ الإرسال…" },
  thanks: { en: "Thank you! See you on Friday, in sha' Allah.", ja: "ありがとうございます！金曜日にお会いしましょう（インシャーアッラー）。", id: "Terima kasih! Sampai jumpa hari Jumat, insya Allah.", bn: "ধন্যবাদ! ইনশাআল্লাহ শুক্রবার দেখা হবে।", ar: "شكرًا لك! نراك يوم الجمعة إن شاء الله." },
  full: { en: "Full", ja: "満員", id: "Penuh", bn: "পূর্ণ", ar: "اكتمل العدد" },
  left: { en: "{n} places left", ja: "残り{n}人", id: "Sisa {n} tempat", bn: "আর {n} জনের জায়গা", ar: "بقي {n} مكانًا" },
  closed: { en: "Booking is closed.", ja: "受付は終了しました。", id: "Pendaftaran sudah ditutup.", bn: "নিবন্ধন বন্ধ হয়ে গেছে।", ar: "انتهى التسجيل." },
  tooMany: {
    en: "Only {n} places are left for this prayer. Please choose the other prayer or fewer people.",
    ja: "この礼拝の残りは{n}人です。もう一方の礼拝を選ぶか、人数を減らしてください。",
    id: "Tempat untuk salat ini tinggal {n}. Silakan pilih salat yang lain atau kurangi jumlah orang.",
    bn: "এই জামাতে আর মাত্র {n} জনের জায়গা আছে। অন্য জামাতটি বেছে নিন বা সংখ্যা কমান।",
    ar: "بقي {n} مكانًا فقط في هذه الصلاة. فضلًا اختر الصلاة الأخرى أو قلّل العدد.",
  },
  error: { en: "Something went wrong. Please try again.", ja: "エラーが発生しました。もう一度お試しください。", id: "Terjadi kesalahan. Silakan coba lagi.", bn: "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।", ar: "حدث خطأ، فضلًا حاول مرة أخرى." },
  again: { en: "Book for someone else", ja: "ほかの人の分も申し込む", id: "Daftarkan orang lain", bn: "অন্য কারও জন্য নিবন্ধন করুন", ar: "تسجيل شخص آخر" },
} satisfies Record<string, Localized>;

const Jumuah = () => {
  const { tx } = useLanguage();
  const [sum, setSum] = useState<Summary | null>(null);
  const [prayer, setPrayer] = useState<string>("");
  const [people, setPeople] = useState(1);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [msg, setMsg] = useState("");

  const load = () =>
    fetch(API, { cache: "no-store" })
      .then((r) => r.json())
      .then(setSum)
      .catch(() => {});
  useEffect(() => {
    load();
  }, []);

  const fill = (t: Localized, n: number) => tx(t).replace("{n}", String(n));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayer) return;
    setState("sending");
    setMsg("");
    try {
      const form = e.currentTarget as HTMLFormElement;
      const website = (form.elements.namedItem("website") as HTMLInputElement)?.value || "";
      const r = await fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prayer, people, website }) });
      const d = await r.json();
      if (d.prayers) setSum(d);
      if (r.ok && d.ok) {
        setState("done");
        return;
      }
      setState("idle");
      if (d.error === "closed") setMsg(tx(T.closed));
      else if (d.error === "full" || d.error === "too_many") setMsg(fill(T.tooMany, d.remaining ?? 0));
      else setMsg(tx(T.error));
    } catch {
      setState("idle");
      setMsg(tx(T.error));
    }
  };

  const closed = sum ? !sum.open : false;

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-islamic text-white py-14 px-4">
        <div className="container mx-auto max-w-2xl text-center space-y-4">
          <CalendarCheck className="h-12 w-12 mx-auto text-secondary" />
          <h1 className="text-3xl md:text-5xl font-bold">{tx(JUMUAH_TEXT.title)}</h1>
          <p className="text-lg text-white/90">{tx(JUMUAH_TEXT.sub)}</p>
        </div>
      </section>

      <section className="py-10 px-4">
        <Card className="container mx-auto max-w-xl">
          <CardContent className="p-6 space-y-6">
            {state === "done" ? (
              <div className="text-center space-y-4 py-6">
                <CheckCircle2 className="h-14 w-14 mx-auto text-primary" />
                <p className="text-xl font-semibold">{tx(T.thanks)}</p>
                <Button variant="outline" onClick={() => { setState("idle"); setPrayer(""); setPeople(1); load(); }}>
                  {tx(T.again)}
                </Button>
              </div>
            ) : closed ? (
              <p className="text-center text-lg py-6">{tx(T.closed)}</p>
            ) : (
              <form onSubmit={submit} className="space-y-6">
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <fieldset className="space-y-3">
                  <legend className="text-lg font-semibold mb-2">1. {tx(T.q1)}</legend>
                  <div className="grid grid-cols-2 gap-3">
                    {PRAYERS.map((p) => {
                      const info = sum?.prayers[p.id];
                      const full = info?.closed ?? false;
                      const active = prayer === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          disabled={full}
                          onClick={() => setPrayer(p.id)}
                          className={`rounded-xl border-2 p-4 text-center transition-smooth ${active ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"} ${full ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                          <div className="text-sm text-muted-foreground">{tx(p.label)}</div>
                          <div className="text-3xl font-bold" dir="ltr">{p.time}</div>
                          {info && (
                            <div className={`text-sm mt-1 ${full ? "text-destructive font-semibold" : "text-muted-foreground"}`}>
                              {full ? tx(T.full) : fill(T.left, info.remaining)}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset className="space-y-3">
                  <legend className="text-lg font-semibold mb-2">2. {tx(T.q2)}</legend>
                  <div className="flex items-center justify-center gap-6" dir="ltr">
                    <Button type="button" variant="outline" size="icon" aria-label="−" onClick={() => setPeople((n) => Math.max(1, n - 1))}>
                      <Minus className="h-5 w-5" />
                    </Button>
                    <span className="text-4xl font-bold w-16 text-center">{people}</span>
                    <Button type="button" variant="outline" size="icon" aria-label="+" onClick={() => setPeople((n) => Math.min(20, n + 1))}>
                      <Plus className="h-5 w-5" />
                    </Button>
                  </div>
                </fieldset>

                {msg && <p className="text-center text-destructive">{msg}</p>}

                <Button type="submit" size="lg" className="w-full" disabled={!prayer || state === "sending"}>
                  {state === "sending" ? tx(T.sending) : tx(T.send)}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Jumuah;
