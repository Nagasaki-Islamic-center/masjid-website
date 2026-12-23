import { BookOpen, MessageCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";
import QASection from "@/components/features/QASection";

const FB_PAGE = "https://www.facebook.com/profile.php?id=61598031383115";

const LearnAboutIslam = () => {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-islamic text-white py-20 px-4 pattern-islamic">
        <div className="container mx-auto text-center space-y-6 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold">{t("learn.title")}</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            {t("learn.subtitle")}
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <Card>
            <CardContent className="p-8 space-y-6 text-center">
              <BookOpen className="h-12 w-12 mx-auto text-secondary" />
              <p className="text-lg leading-relaxed text-foreground">
                {t("learn.body")}
              </p>
              <p className="text-muted-foreground">{t("learn.soon")}</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button asChild size="lg">
                  <a href={FB_PAGE} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    {t("qa.askBtn")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="mailto:nagasakiislamiccenter@gmail.com">
                    <Mail className="mr-2 h-4 w-4" />
                    {t("qa.emailBtn")}
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <QASection />
    </div>
  );
};

export default LearnAboutIslam;
