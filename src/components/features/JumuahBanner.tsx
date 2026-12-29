import { CalendarCheck, ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { JUMUAH_TEXT } from "@/pages/Jumuah";

/* Home-page notice for the two Jumu'ah prayers on 1 Jan 2027. Hides itself after 13:00 JST that day. */
const ENDS = Date.parse("2027-01-01T13:00:00+09:00");

const JumuahBanner = () => {
  const { tx } = useLanguage();
  if (Date.now() >= ENDS) return null;
  return (
    <a href="https://docs.google.com/forms/d/e/1FAIpQLScLsKtGYs1OjCk2PdIVdWpJ64D6s1dRLodG2IxaNpiZsWqeyA/viewform" target="_blank" rel="noopener noreferrer" className="block bg-secondary/15 border-b border-secondary/40 hover:bg-secondary/25 transition-smooth">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center gap-3 justify-center text-center md:text-start">
        <CalendarCheck className="h-8 w-8 text-secondary shrink-0" />
        <div>
          <p className="font-bold text-lg">
            {tx(JUMUAH_TEXT.title)} · <bdi dir="ltr">12:25</bdi> · <bdi dir="ltr">13:00</bdi>
          </p>
          <p className="text-sm text-muted-foreground">
            {tx({
              en: "Please tell us which prayer you will come to (10 seconds).",
              ja: "どちらの礼拝に来るか教えてください（10秒）。",
              id: "Mohon beri tahu salat mana yang akan Anda hadiri (10 detik).",
              bn: "আপনি কোন জামাতে আসবেন, অনুগ্রহ করে জানান (১০ সেকেন্ড)।",
              ar: "فضلًا أخبرنا أيّ صلاة ستحضر (١٠ ثوانٍ).",
            })}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-4 py-2 font-medium shrink-0">
          {tx({ en: "Choose your prayer", ja: "礼拝を選ぶ", id: "Pilih salat", bn: "জামাত বেছে নিন", ar: "اختر صلاتك" })}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </span>
      </div>
    </a>
  );
};

export default JumuahBanner;
