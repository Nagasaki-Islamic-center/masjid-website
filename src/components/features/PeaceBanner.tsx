import { Link } from "react-router-dom";
import { Bird, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageProvider";

const PeaceBanner = () => {
  const { tx } = useLanguage();
  return (
    <section className="py-14 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="rounded-2xl bg-gradient-to-r from-primary/15 via-secondary/10 to-primary/15 border border-primary/20 p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="bg-background/60 rounded-full p-5 shrink-0">
            <Bird className="h-10 w-10 text-secondary" />
          </div>
          <div className="space-y-2 flex-1">
            <p dir="rtl" lang="ar" className="font-arabic text-2xl text-primary md:text-left">السَّلَامُ عَلَيْكُمْ</p>
            <h2 className="text-2xl md:text-3xl font-bold">
              {tx({
                en: "Islam, a religion of peace, in Nagasaki, the City of Peace", bn: "শান্তির শহর নাগাসাকিতে শান্তির ধর্ম ইসলাম",
                ja: "平和の街・長崎で、平和の教えイスラームを",
                id: "Islam, agama perdamaian, di Nagasaki, Kota Perdamaian",
      ar: "الإسلام دين السلام، في ناغاساكي مدينة السلام",
              })}
            </h2>
            <p className="text-muted-foreground">
              {tx({
                en: "Salam means peace. It is a Name of Allah, our daily greeting, and the heart of how a Muslim should live with others.", bn: "সালাম মানে শান্তি। এটি আল্লাহর একটি নাম, আমাদের প্রতিদিনের অভিবাদন, এবং অন্যদের সাথে একজন মুসলিমের জীবনযাপনের মূল কথা।",
                ja: "「サラーム」は平和を意味します。アッラーの御名であり、毎日のあいさつであり、ムスリムが人と共に生きる心でもあります。",
                id: "Salam berarti damai. Ia adalah Nama Allah, sapaan kami setiap hari, dan inti cara seorang Muslim hidup bersama orang lain.",
      ar: "السلام اسم من أسماء الله، وتحيتنا كل يوم، وروح تعامل المسلم مع الناس.",
              })}
            </p>
          </div>
          <Button asChild size="lg" className="shrink-0">
            <Link to="/islam-and-peace" className="inline-flex items-center">
              {tx({ en: "Read more", bn: "আরও পড়ুন", ja: "詳しく見る", id: "Selengkapnya", ar: "اقرأ المزيد" })}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PeaceBanner;
