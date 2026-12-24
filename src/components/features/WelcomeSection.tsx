import { HeartHandshake, School, Users, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";

const WelcomeSection = () => {
  const { t } = useLanguage();
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center space-y-4 mb-10">
          <HeartHandshake className="h-12 w-12 mx-auto text-secondary" />
          <h2 className="text-4xl font-bold text-foreground">
            {t("welcome.title")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t("welcome.body")}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-islamic transition-smooth">
            <CardContent className="p-6 space-y-3">
              <School className="h-8 w-8 text-primary" />
              <p className="text-foreground leading-relaxed">
                {t("welcome.schools")}
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-islamic transition-smooth">
            <CardContent className="p-6 space-y-3">
              <Users className="h-8 w-8 text-primary" />
              <p className="text-foreground leading-relaxed">
                {t("welcome.programs")}
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-islamic transition-smooth border-primary/40">
            <CardContent className="p-6 space-y-2">
              <Clock className="h-8 w-8 text-secondary" />
              <p className="font-semibold text-foreground">
                {t("programs.title")}
              </p>
              <p className="text-lg font-bold text-primary">
                {t("programs.youth")}
              </p>
              <p className="text-sm text-foreground mt-1">{t("programs.list")}</p>
              <p className="text-sm text-muted-foreground">
                {t("programs.contactFirst")}
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="text-center mt-8">
          <Button asChild size="lg">
            <Link to="/contact">{t("welcome.contactBtn")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
