import { useLanguage } from "@/i18n/LanguageProvider";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

/**
 * Islamic reminder posters (Arabic, English, Indonesian, Japanese).
 * To add a poster, drop a PNG/JPG into src/assets/posters/ named
 * YYYY-MM-DD-short-title.png. Newest first; the latest 6 are shown.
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

const PostersSection = () => {
  const { tr } = useLanguage();
  const [open, setOpen] = useState<string | null>(null);
  const today = todayInJapan();
  const shown = posters.filter((p) => p.date <= today).slice(0, 6);
  if (shown.length === 0) return null;
  const current = shown.find((p) => p.src === open);

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-10 space-y-3">
          <h2 className="text-4xl font-bold text-foreground">{tr("Reminders")}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {tr("Short reminders from the Qur'an and the authentic Sunnah, in Arabic, English, Indonesian and Japanese.")}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setOpen(p.src)}
              className="group block rounded-xl overflow-hidden shadow-islamic hover-lift text-left bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label={`Open poster: ${p.title}`}
            >
              <img
                src={p.src}
                alt={p.title}
                loading="lazy"
                className="w-full aspect-square object-cover"
              />
              <div className="p-3 text-sm text-muted-foreground capitalize">
                {tr(p.title)} · {tr(p.date)}
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-3xl p-2">
          <DialogTitle className="sr-only">{current?.title}</DialogTitle>
          {current && (
            <img
              src={current.src}
              alt={current.title}
              className="w-full h-auto rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default PostersSection;
