import type { Localized } from "@/i18n/LanguageProvider";

/*
 * The announcement card on the home page (right side of the top banner).
 * To change it, edit the text below. To hide it, set `show: false`.
 * `until` (optional, YYYY-MM-DD) hides it automatically after that date.
 */
export const announcement: {
  show: boolean;
  until?: string;
  label: Localized;
  text: Localized;
  button: Localized;
  link: string;
} = {
  show: false,
  label: { en: "Islam & Peace", bn: "ইসলাম ও শান্তি", ja: "イスラームと平和", id: "Islam & Perdamaian", ar: "الإسلام والسلام" },
  text: {
    en: "From Nagasaki, the City of Peace: learn what salam means in Islam, and visit us.", bn: "শান্তির শহর নাগাসাকি থেকে: ইসলামে সালামের অর্থ জানুন, এবং আমাদের কাছে আসুন।",
    ja: "平和の街・長崎から。イスラームの「サラーム（平安）」について知り、モスクを訪れてみませんか。",
    id: "Dari Nagasaki, Kota Perdamaian: kenali makna salam dalam Islam, dan kunjungi kami.",
      ar: "من ناغاساكي، مدينة السلام: تعرّف على معنى السلام في الإسلام، وتفضّل بزيارتنا.",
  },
  button: { en: "Read more", bn: "আরও পড়ুন", ja: "詳しく見る", id: "Selengkapnya", ar: "اقرأ المزيد" },
  link: "/islam-and-peace",
};

export const isAnnouncementVisible = (now: Date = new Date()) => {
  if (!announcement.show) return false;
  if (!announcement.until) return true;
  return now <= new Date(`${announcement.until}T23:59:59+09:00`);
};
