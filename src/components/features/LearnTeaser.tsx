import { Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageProvider";

const LearnTeaser = () => {
  const { t } = useLanguage();
  return (
    <section className="py-16 px-4 bg-muted/40">
      <div className="container mx-auto max-w-4xl text-center space-y-4">
        <Lightbulb className="h-10 w-10 mx-auto text-secondary" />
        <h2 className="text-3xl font-bold text-foreground">
          {t("learn.homeTitle")}
        </h2>
        <p className="text-lg text-muted-foreground">{t("learn.homeBody")}</p>
        <Button asChild size="lg">
          <Link to="/learn-about-islam">{t("learn.homeBtn")}</Link>
        </Button>
      </div>
    </section>
  );
};

export default LearnTeaser;
