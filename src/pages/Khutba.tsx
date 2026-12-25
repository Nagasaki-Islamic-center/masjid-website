import { Mic, CheckCircle2, CalendarDays } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";
import { publishedKhutbas } from "@/data/khutbas";

const LOCALE = { en: "en-GB", bn: "bn-BD", ja: "ja-JP", id: "id-ID", ar: "ar" } as const;

const Khutba = () => {
  const { tx, lang } = useLanguage();

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-islamic text-white py-20 px-4 pattern-islamic">
        <div className="container mx-auto text-center space-y-5 relative z-10 max-w-3xl">
          <Mic className="h-12 w-12 mx-auto text-secondary" />
          <h1 className="text-4xl md:text-6xl font-bold">
            {tx({ en: "Friday Khutba", bn: "জুমার খুতবা", ja: "金曜日の説教", id: "Khutbah Jumat", ar: "خطبة الجمعة" })}
          </h1>
          <p className="text-xl text-white/90">
            {tx({
              en: "A short summary of each week's khutba, for those who missed it and for anyone who wants to remember.", bn: "প্রতি সপ্তাহের খুতবার সংক্ষিপ্ত সারাংশ — যারা শুনতে পারেননি এবং যারা মনে রাখতে চান তাদের জন্য।",
              ja: "毎週の説教の要約です。参加できなかった方や、内容を振り返りたい方のために。",
              id: "Ringkasan singkat khutbah setiap pekan, bagi yang tidak sempat hadir dan siapa saja yang ingin mengingatnya.",
      ar: "ملخص قصير لخطبة كل أسبوع، لمن فاتته ولمن أراد التذكّر.",
            })}
          </p>
          <p className="text-white/80">
            {tx({
              en: "Jumu'ah every Friday, 12:00 – 13:30. The khutba is in Arabic and English.", bn: "প্রতি শুক্রবার জুমা, ১২:০০ – ১৩:৩০। খুতবা আরবি ও ইংরেজিতে।",
              ja: "金曜礼拝は毎週金曜日 12:00〜13:30。説教はアラビア語と英語で行います。",
              id: "Salat Jumat setiap Jumat, 12.00 – 13.30. Khutbah dalam bahasa Arab dan Inggris.",
      ar: "صلاة الجمعة كل جمعة من ١٢:٠٠ إلى ١٣:٣٠. الخطبة بالعربية والإنجليزية.",
            })}
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-3xl space-y-8">
          {publishedKhutbas().map((k) => {
            const date = new Intl.DateTimeFormat(LOCALE[lang], {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "Asia/Tokyo",
            }).format(new Date(`${k.date}T12:00:00+09:00`));
            return (
              <Card key={k.date} className="hover-lift">
                <CardHeader className="space-y-2">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    {date} · {tx(k.hijri)}
                  </p>
                  <CardTitle className="text-2xl leading-snug">{tx(k.title)}</CardTitle>
                  {k.arabicTitle && lang !== "ar" && (
                    <p dir="rtl" lang="ar" className="font-arabic text-2xl text-primary text-right">
                      {k.arabicTitle}
                    </p>
                  )}
                </CardHeader>
                <CardContent className="space-y-5">
                  <p className="text-lg font-medium leading-relaxed">{tx(k.message)}</p>
                  <ul className="space-y-3">
                    {k.points.map((p, i) => (
                      <li key={i} className="flex gap-3 text-muted-foreground leading-relaxed">
                        <span className="text-secondary font-bold">{i + 1}.</span>
                        <span>{tx(p)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-lg bg-primary/10 p-4 space-y-3">
                    <p className="font-semibold flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      {tx({ en: "This week's action", bn: "এই সপ্তাহের আমল", ja: "今週の実践", id: "Amalan pekan ini", ar: "عمل هذا الأسبوع" })}
                    </p>
                    <p>{tx(k.action)}</p>
                    {k.arabicDhikr && (
                      <p dir="rtl" lang="ar" className="font-arabic text-xl text-primary text-right">
                        {k.arabicDhikr}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 text-sm">
                    <span className="text-muted-foreground">
                      {tx({ en: "Evidence:", bn: "দলিল:", ja: "典拠：", id: "Dalil:", ar: "الأدلة:" })}
                    </span>
                    {k.evidence.map((e) => (
                      <a
                        key={e.link}
                        href={e.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 text-muted-foreground hover:text-primary"
                      >
                        {e.label}
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Khutba;
