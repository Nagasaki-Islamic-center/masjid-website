import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageProvider";

const FB_PAGE = "https://www.facebook.com/profile.php?id=61598031383115";
const MAIL =
  "mailto:nagasakiislamiccenter@gmail.com?subject=" +
  encodeURIComponent("Japanese Qur'an copy request / 日本語訳クルアーンの申し込み");

const FreeQuranSection = () => {
  const { t } = useLanguage();
  return (
    <section className="py-16 px-4 bg-muted/40">
      <div className="container mx-auto max-w-5xl">
        <div className="rounded-2xl bg-gradient-islamic text-white p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 shadow-islamic">
          <div className="bg-white/15 rounded-full p-6 shrink-0">
            <BookOpen className="h-14 w-14 text-secondary" />
          </div>
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl font-bold">{t("quran.title")}</h2>
            <p className="text-lg text-white/90 leading-relaxed">
              {t("quran.body")}
            </p>
            <p className="text-white/80">{t("quran.donate")}</p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Button asChild size="lg" variant="secondary">
                <a href={FB_PAGE} target="_blank" rel="noopener noreferrer">
                  {t("quran.requestBtn")}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent text-white border-white/60 hover:bg-white/10 hover:text-white"
              >
                <a href={MAIL}>{t("qa.emailBtn")}</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="text-white hover:bg-white/10 hover:text-white"
              >
                <Link to="/donations">{t("quran.donateBtn")}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeQuranSection;
