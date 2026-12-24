import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Evidence } from "@/data/learn";

/** A verse or hadith: Arabic first, then the meaning in the visitor's language. */
const EvidenceCard = ({ item }: { item: Evidence }) => {
  const { tx, lang } = useLanguage();
  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <p
          dir="rtl"
          lang="ar"
          className={`${item.kind === "quran" ? "font-quran" : "font-arabic"} text-2xl leading-loose text-primary text-right`}
        >
          {item.ar}
        </p>
        {lang !== "ar" && <p className="text-foreground leading-relaxed">{tx(item.meaning)}</p>}
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-primary"
        >
          {tx(item.ref)}
        </a>
      </CardContent>
    </Card>
  );
};

export default EvidenceCard;
