import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

/**
 * Islamic reminder posters (Arabic, English, Indonesian, Japanese).
 * To add a poster, drop a PNG/JPG into src/assets/posters/ named
 * YYYY-MM-DD-short-title.png (the poster task does this automatically).
 * A poster dated in the future stays hidden until that day (Japan time).
 */
const files = import.meta.glob("@/assets/posters/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const posters = Object.entries(files)
  .map(([path, src]) => {
    const name = path.split("/").pop() ?? "";
    const date = name.slice(0, 10);
    const title = name
      .slice(11)
      .replace(/\.[a-z]+$/i, "")
      .replace(/-/g, " ");
    return { src, date, title, name };
  })
  .sort((a, b) => b.name.localeCompare(a.name));

const todayInJapan = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" }).format(new Date());

const LOCALE = { en: "en-GB", bn: "bn-BD", ja: "ja-JP", id: "id-ID", ar: "ar" } as const;

interface PostersSectionProps {
  /** How many posters to show (default 3 on the home page). */
  limit?: number;
  /** Show the "See all reminders" button. */
  showAllLink?: boolean;
  /** Hide the section heading (the Reminders page has its own). */
  hideHeading?: boolean;
}

const PostersSection = ({ limit = 3, showAllLink = true, hideHeading = false }: PostersSectionProps) => {
  const { tr, tx, lang } = useLanguage();
  const [open, setOpen] = useState<string | null>(null);
  const today = todayInJapan();
  const available = posters.filter((p) => p.date <= today);
  const shown = available.slice(0, limit);
  if (shown.length === 0) return null;
  const current = shown.find((p) => p.src === open);
  const fmt = (d: string) =>
    new Intl.DateTimeFormat(LOCALE[lang], { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Tokyo" }).format(
      new Date(`${d}T12:00:00+09:00`),
    );

  return (
    <section className="py-16 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        {!hideHeading && (
          <div className="text-center mb-10 space-y-3">
            <h2 className="text-4xl font-bold text-foreground">{tr("Reminders")}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {tr("Short reminders from the Qur'an and the authentic Sunnah, in Arabic, English, Indonesian and Japanese.")}
            </p>
            <p className="text-sm text-muted-foreground">
              {tx({ en: "New posts also on", bn: "নতুন পোস্টগুলো এখানেও পাবেন:", ja: "新しい投稿はこちらでも：", id: "Postingan baru juga di", ar: "المنشورات الجديدة أيضًا على" })}{" "}
              <a href={site.facebookPage} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Facebook</a>
              {" · "}
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Instagram</a>
              {" · "}
              <a href={site.facebookGroup} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">Nagasaki Muslims Association</a>
            </p>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setOpen(p.src)}
              className="group block rounded-xl overflow-hidden shadow-islamic hover-lift text-start bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={p.title}
            >
              <img src={p.src} alt={p.title} loading="lazy" className="w-full aspect-square object-cover" />
              <div className="p-3 text-sm text-muted-foreground capitalize">
                {p.title} · {fmt(p.date)}
              </div>
            </button>
          ))}
        </div>
        {showAllLink && available.length > shown.length && (
          <div className="text-center mt-8">
            <Button asChild size="lg" variant="outline">
              <Link to="/reminders" className="inline-flex items-center">
                {tx({ en: "See all reminders", bn: "সব স্মরণিকা দেখুন", ja: "すべてのリマインダーを見る", id: "Lihat semua pengingat", ar: "عرض كل التذكيرات" })}
                <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
              </Link>
            </Button>
          </div>
        )}
      </div>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-3xl p-2">
          <DialogTitle className="sr-only">{current?.title}</DialogTitle>
          {current && (
            <div className="space-y-2">
              <img src={current.src} alt={current.title} className="w-full h-auto rounded-lg" />
              <div className="flex justify-end px-2 pb-1">
                <Button asChild size="sm" variant="outline">
                  <a href={current.src} download={current.name}>
                    <Download className="me-2 h-4 w-4" />
                    {tx({ en: "Download", bn: "ডাউনলোড", ja: "ダウンロード", id: "Unduh", ar: "تحميل" })}
                  </a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default PostersSection;
