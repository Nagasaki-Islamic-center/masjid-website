import { Lightbulb, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageProvider";
import TopicIcon from "@/components/learn/TopicIcon";
import { topics } from "@/data/learn";

/** Home page: the Learn about Islam topics as quick links. */
const LearnTeaser = () => {
  const { t, tx } = useLanguage();
  return (
    <section className="py-16 px-4 bg-muted/40">
      <div className="container mx-auto max-w-5xl text-center space-y-6">
        <Lightbulb className="h-10 w-10 mx-auto text-secondary" />
        <h2 className="text-3xl font-bold text-foreground">{t("learn.homeTitle")}</h2>
        <p className="text-lg text-muted-foreground">{t("learn.homeBody")}</p>
        <div className="flex flex-wrap justify-center gap-3">
          {topics.flatMap((topic, i) => {
            const chip = (
            <Link
              key={topic.slug}
              to={`/learn-about-islam/${topic.slug}`}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-card border hover:border-primary hover:text-primary transition-smooth"
            >
              <TopicIcon icon={topic.icon} className="h-5 w-5 text-secondary" />
              {tx(topic.title)}
            </Link>
            );
            if (i !== 0) return [chip];
            return [
              chip,
              <Link
                key="names-of-allah"
                to="/names-of-allah"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-card border hover:border-primary hover:text-primary transition-smooth"
              >
                <span className="font-quran text-secondary" dir="rtl">أسماء الله الحسنى</span>
                {tx({ en: "Names of Allah", bn: "আল্লাহর নামসমূহ", ja: "アッラーの御名", id: "Asmaul Husna", ar: "" })}
              </Link>,
            ];
          })}
        </div>
        <Button asChild size="lg">
          <Link to="/learn-about-islam" className="inline-flex items-center">
            {t("learn.homeBtn")}
            <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default LearnTeaser;
