import { site } from "@/config/site";
import { BookOpen, Mail, Instagram, Facebook } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageProvider";

const IG_DM = "https://ig.me/m/nagasakiislamiccenter";
const FB_DM = "https://m.me/61597775413844";

const FreeQuranSection = () => {
  const { t, tx } = useLanguage();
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
                <Link to="/contact?topic=quran#form">
                  <Mail className="mr-2 h-5 w-5" />
                  {tx({ en: "Request by email", ja: "メールで申し込む", id: "Minta lewat email", ar: "اطلب عبر البريد الإلكتروني", bn: "ইমেইলে চেয়ে নিন" })}
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent text-white border-white/60 hover:bg-white/10 hover:text-white"
              >
                <a href={IG_DM} target="_blank" rel="noopener noreferrer">
                  <Instagram className="mr-2 h-5 w-5" />
                  Instagram
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent text-white border-white/40 hover:bg-white/10 hover:text-white"
              >
                <a href={FB_DM} target="_blank" rel="noopener noreferrer">
                  <Facebook className="mr-2 h-5 w-5" />
                  Facebook
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="text-white hover:bg-white/10 hover:text-white"
              >
                <Link to="/donations">{t("quran.donateBtn")}</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="text-white hover:bg-white/10 hover:text-white"
              >
                <Link to="/japanese-books">
                  {tx({ en: "Free PDF books", ja: "無料のPDF本", id: "Buku PDF gratis", ar: "كتب PDF مجانية", bn: "বিনামূল্যে পিডিএফ বই" })}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeQuranSection;
