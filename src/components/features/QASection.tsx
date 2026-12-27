import { site } from "@/config/site";
import { HelpCircle, Mail, Instagram, Facebook } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageProvider";
import { TranslationKey } from "@/i18n/translations";

const IG_DM = "https://ig.me/m/nagasakiislamiccenter";
const FB_DM = "https://m.me/61597775413844";
const items = [1, 2, 3, 4, 5];

const QASection = () => {
  const { t } = useLanguage();
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center space-y-3 mb-8">
          <HelpCircle className="h-10 w-10 mx-auto text-secondary" />
          <h2 className="text-4xl font-bold text-foreground">{t("qa.title")}</h2>
          <p className="text-muted-foreground">{t("qa.subtitle")}</p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {items.map((n) => (
            <AccordionItem key={n} value={`q${n}`}>
              <AccordionTrigger className="text-left text-base">
                {t(`qa.q${n}` as TranslationKey)}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {t(`qa.a${n}` as TranslationKey)}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="flex flex-wrap gap-3 justify-center mt-8">
          <Button asChild size="lg">
            <a href={`mailto:${site.email}`}>
              <Mail className="mr-2 h-5 w-5" />
              {t("qa.emailBtn")}
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={IG_DM} target="_blank" rel="noopener noreferrer">
              <Instagram className="mr-2 h-5 w-5" />
              Instagram
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={FB_DM} target="_blank" rel="noopener noreferrer">
              <Facebook className="mr-2 h-5 w-5" />
              Facebook
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default QASection;
