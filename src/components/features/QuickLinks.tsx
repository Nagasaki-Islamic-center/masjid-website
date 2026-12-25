import { Link } from "react-router-dom";
import { Clock, MapPin, Mic, BookOpen, Sparkles, MessageCircle } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { getNextPrayer } from "@/utils/prayerTimes";

/** A row of the most used links, right under the banner. */
const QuickLinks = () => {
  const { t, tr, tx } = useLanguage();
  const next = getNextPrayer();
  const items = [
    {
      to: "/prayer-times",
      icon: Clock,
      label: t("nav.prayerTimes"),
      sub: next ? `${tr(next.name)} ${next.time}` : "",
    },
    { to: "/visit", icon: MapPin, label: t("nav.visit"), sub: tx({ en: "Map & opening times", bn: "মানচিত্র ও খোলার সময়", ja: "地図・開館時間", id: "Peta & jam buka", ar: "الخريطة ومواعيد الفتح" }) },
    { to: "/khutba", icon: Mic, label: t("nav.khutba"), sub: tx({ en: "Weekly summary", bn: "সাপ্তাহিক সারাংশ", ja: "毎週の要約", id: "Ringkasan mingguan", ar: "ملخص أسبوعي" }) },
    { to: "/reminders", icon: Sparkles, label: tr("Reminders"), sub: tx({ en: "Posters", bn: "পোস্টার", ja: "ポスター", id: "Poster", ar: "ملصقات" }) },
    { to: "/learn-about-islam", icon: BookOpen, label: t("nav.learn"), sub: tx({ en: "Simple topics", bn: "সহজ বিষয়সমূহ", ja: "やさしい解説", id: "Topik sederhana", ar: "موضوعات مبسطة" }) },
    { to: "/contact", icon: MessageCircle, label: t("nav.contact"), sub: tx({ en: "Questions & requests", bn: "প্রশ্ন ও অনুরোধ", ja: "質問・ご依頼", id: "Pertanyaan & permintaan", ar: "أسئلة وطلبات" }) },
  ];
  return (
    <section className="px-4 -mt-10 relative z-20">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {items.map((it) => (
            <Link
              key={it.to}
              to={it.to}
              className="bg-card border rounded-xl p-4 shadow-islamic hover-lift flex flex-col items-center text-center gap-1 transition-smooth hover:border-primary"
            >
              <it.icon className="h-6 w-6 text-primary" />
              <span className="font-semibold text-sm">{it.label}</span>
              {it.sub && <span className="text-xs text-muted-foreground">{it.sub}</span>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickLinks;
