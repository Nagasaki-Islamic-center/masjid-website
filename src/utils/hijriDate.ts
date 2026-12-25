import { islamicEvents } from "./islamicEvents";
import type { Lang } from "@/i18n/translations";

/*
 * Hijri date calculated inside the browser (Umm al-Qura calendar, Japan time).
 * No outside website is needed, so the date always shows.
 * Umm al-Qura is an estimate: the start of Ramadan, Eid, etc. still follows
 * the local moon-sighting announcement.
 */

const TIME_ZONE = "Asia/Tokyo";

export const HIJRI_MONTHS: Record<Lang, string[]> = {
  en: [
    "Muharram", "Safar", "Rabi' al-Awwal", "Rabi' al-Thani", "Jumada al-Ula", "Jumada al-Akhirah",
    "Rajab", "Sha'ban", "Ramadan", "Shawwal", "Dhu al-Qi'dah", "Dhu al-Hijjah",
  ],
  ja: [
    "ムハッラム", "サファル", "ラビーウ・アウワル", "ラビーウ・サーニー", "ジュマーダー・ウーラー", "ジュマーダー・アーヒラ",
    "ラジャブ", "シャアバーン", "ラマダーン", "シャウワール", "ズー・アルカアダ", "ズー・アルヒッジャ",
  ],
  id: [
    "Muharram", "Safar", "Rabiul Awal", "Rabiul Akhir", "Jumadil Awal", "Jumadil Akhir",
    "Rajab", "Syakban", "Ramadan", "Syawal", "Zulkaidah", "Zulhijah",
  ],
  ar: [
    "محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة",
    "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة",
  ],
  bn: [
    "মুহাররম", "সফর", "রবিউল আউয়াল", "রবিউস সানি", "জমাদিউল আউয়াল", "জমাদিউস সানি",
    "রজব", "শাবান", "রমজান", "শাওয়াল", "জিলকদ", "জিলহজ",
  ],
};

export const EVENT_NAMES: Record<string, Record<Lang, string>> = {
  "Eid al-Fitr": { en: "Eid al-Fitr", bn: "ঈদুল ফিতর", ja: "イード・アルフィトル（断食明けの祭り）", id: "Idulfitri", ar: "عيد الفطر" },
  "Eid al-Adha": { en: "Eid al-Adha", bn: "ঈদুল আযহা", ja: "イード・アルアドハー（犠牲祭）", id: "Iduladha", ar: "عيد الأضحى" },
  "Islamic New Year": { en: "Islamic New Year", bn: "ইসলামি নববর্ষ", ja: "イスラーム暦の新年", id: "Tahun Baru Islam", ar: "رأس السنة الهجرية" },
  "Mawlid al-Nabi": { en: "Mawlid al-Nabi", bn: "মাওলিদ আন-নবী", ja: "マウリド", id: "Maulid Nabi", ar: "المولد النبوي" },
};

const formatter = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
  timeZone: TIME_ZONE,
});

export function toHijri(date: Date) {
  const parts = formatter.formatToParts(date);
  const get = (type: string) => parseInt(parts.find((p) => p.type === type)?.value ?? "0", 10);
  return { day: get("day"), month: get("month"), year: get("year") };
}

export function hijriMonthName(month: number, lang: Lang = "en") {
  return HIJRI_MONTHS[lang][month - 1] ?? "";
}

export function formatHijri(date: Date, lang: Lang = "en") {
  const h = toHijri(date);
  const month = hijriMonthName(h.month, lang);
  if (lang === "ja") return `ヒジュラ暦${h.year}年 ${month}月${h.day}日`;
  if (lang === "ar") return `${h.day} ${month} ${h.year}هـ`;
  if (lang === "bn") return `${h.day} ${month} ${h.year} হিজরি`;
  return `${h.day} ${month} ${h.year}`;
}

const DAY = 24 * 60 * 60 * 1000;

/** Days until the next Hijri day/month (searched day by day, up to about 400 days). */
function daysUntil(month: number, day: number, from: Date) {
  for (let i = 1; i <= 400; i++) {
    const h = toHijri(new Date(from.getTime() + i * DAY));
    if (h.month === month && h.day === day) return i;
  }
  return null;
}

const SACRED = [1, 7, 11, 12];

export function getIslamicInfoSync(now: Date = new Date()) {
  const h = toHijri(now);
  let best: { name: string; inDays: number } | null = null;
  for (const e of islamicEvents) {
    const d = daysUntil(e.month, e.day, now);
    if (d !== null && (!best || d < best.inDays)) best = { name: e.name, inDays: d };
  }
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: TIME_ZONE }).format(now);
  return {
    hijri: {
      day: String(h.day),
      month: hijriMonthName(h.month, "en"),
      monthNumber: h.month,
      year: String(h.year),
      weekday,
    },
    upcomingEvent: best ?? { name: islamicEvents[0].name, inDays: 0 },
    isRamadan: h.month === 9,
    isHajjSeason: h.month === 12,
    isSacredMonth: SACRED.includes(h.month),
  };
}

/** Kept async so existing components keep working unchanged. */
export async function getIslamicInfo() {
  return getIslamicInfoSync();
}
