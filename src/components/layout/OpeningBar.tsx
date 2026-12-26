import { Link } from "react-router-dom";
import { DoorOpen, HandHeart } from "lucide-react";
import { getFajrOpening } from "@/utils/prayerTimes";
import { useLanguage } from "@/i18n/LanguageProvider";

/**
 * Always-visible bar at the very top of every page with the masjid's opening times,
 * so nobody comes when the masjid is closed. Times match OpeningTimes.tsx.
 */
const OpeningBar = () => {
  const { tx } = useLanguage();
  const fajr = getFajrOpening();

  const label = tx({
    en: "Masjid open only:",
    ja: "モスクの開館時間：",
    id: "Masjid hanya buka:",
    ar: "المسجد مفتوح فقط:",
    bn: "মসজিদ শুধু খোলা থাকে:",
  });
  const fajrL = tx({ en: "Fajr", ja: "ファジュル", id: "Subuh", ar: "الفجر", bn: "ফজর" });
  const ishaL = tx({ en: "Isha", ja: "イシャー", id: "Isya", ar: "العشاء", bn: "এশা" });
  const friL = tx({ en: "Friday", ja: "金曜", id: "Jumat", ar: "الجمعة", bn: "শুক্রবার" });
  const closed = tx({
    en: "Closed at other times",
    ja: "それ以外の時間は閉まっています",
    id: "Tutup di luar waktu ini",
    ar: "مغلق في غير هذه الأوقات",
    bn: "অন্য সময় বন্ধ",
  });

  const sorry = tx({
    en: "Sorry, no imam yet: help us hire one",
    ja: "イマーム不在：招へいへのご寄付を",
    id: "Maaf, belum ada imam: bantu kami",
    ar: "نعتذر، لا يوجد إمام: ساعدونا في تعيينه",
    bn: "দুঃখিত, ইমাম নেই: নিয়োগে সাহায্য করুন",
  });

  const donate = tx({ en: "Donate", ja: "寄付する", id: "Donasi", ar: "تبرّع", bn: "অনুদান দিন" });

  return (
    <div className="bg-secondary text-secondary-foreground text-xs sm:text-sm font-medium">
      <div className="container mx-auto px-4 py-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
        <Link to="/visit#opening-times" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 hover:opacity-80 transition-smooth">
          <span className="inline-flex items-center gap-1.5 font-bold">
            <DoorOpen className="h-4 w-4" />
            {label}
          </span>
          <span className="tabular-nums">
            {fajrL} <bdi dir="ltr">{fajr.start}–{fajr.end}</bdi> · {ishaL} <bdi dir="ltr">20:00–20:30</bdi> · {friL}{" "}
            <bdi dir="ltr">12:00–13:30</bdi>
          </span>
          <span className="font-semibold underline underline-offset-2">{closed}</span>
          <span className="hidden lg:inline opacity-90">({sorry})</span>
        </Link>
        <Link
          to="/donations#contact-section"
          className="inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-3 py-0.5 font-bold hover:opacity-90 transition-smooth"
        >
          <HandHeart className="h-3.5 w-3.5" />
          {donate}
        </Link>
      </div>
    </div>
  );
};

export default OpeningBar;
