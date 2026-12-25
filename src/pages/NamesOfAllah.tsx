import { useMemo, useState } from "react";
import { Search, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/i18n/LanguageProvider";
import { names, VERSE_7_180, HADITH_99 } from "@/data/names";

const NamesOfAllah = () => {
  const { tx, lang } = useLanguage();
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return names;
    return names.filter((n) =>
      [n.ar, n.tr, n.meaning.en, n.meaning.ja, n.meaning.id, n.meaning.ar].some((t) => t.toLowerCase().includes(s)),
    );
  }, [q]);

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-islamic text-white py-16 px-4">
        <div className="container mx-auto max-w-3xl text-center space-y-4">
          <Sparkles className="h-12 w-12 mx-auto text-secondary" />
          <p className="font-quran text-4xl md:text-5xl" dir="rtl" lang="ar">أسماء الله الحسنى</p>
          <h1 className="text-3xl md:text-4xl font-bold">
            {tx({ en: "The Beautiful Names of Allah", ja: "アッラーの美しい御名", id: "Asmaul Husna: Nama-Nama Allah yang Indah", ar: "أسماء الله الحسنى ومعانيها" })}
          </h1>
          <p className="text-lg text-white/90">
            {tx({
              en: "Each Name with a short meaning and a verse of the Qur'an where it appears.",
              ja: "それぞれの御名に、短い意味と、その御名が出てくるクルアーンの節を添えました。",
              id: "Setiap nama dengan makna singkat dan ayat Al-Qur'an tempat nama itu disebut.",
              ar: "كل اسم مع معنى مختصر وآية من القرآن ورد فيها.",
            })}
          </p>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-5xl space-y-8">
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { item: VERSE_7_180, ref: tx({ en: "Qur'an, Al-A'raf 7:180", ja: "クルアーン 高壁章 7:180", id: "QS Al-A'raf 7:180", ar: "سورة الأعراف ١٨٠" }), link: "https://quran.com/7/180", quran: true },
              { item: HADITH_99, ref: tx({ en: "Sahih al-Bukhari 2736", ja: "サヒーフ・ブハーリー 2736", id: "Shahih al-Bukhari 2736", ar: "صحيح البخاري ٢٧٣٦" }), link: "https://sunnah.com/bukhari:2736", quran: false },
            ].map(({ item, ref, link, quran }) => (
              <Card key={link}>
                <CardContent className="p-5 space-y-3">
                  <p dir="rtl" lang="ar" className={`${quran ? "font-quran" : "font-arabic"} text-xl leading-loose text-primary text-right`}>{item.ar}</p>
                  {lang !== "ar" && <p className="text-sm leading-relaxed">{tx(item.meaning)}</p>}
                  <a href={link} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground underline">{ref}</a>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="relative max-w-md mx-auto">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={tx({ en: "Search a Name or meaning…", ja: "御名や意味で検索…", id: "Cari nama atau makna…", ar: "ابحث عن اسم أو معنى…" })}
              className="ps-9"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {shown.map((n, i) => {
              const [s, a] = n.ref.split(":");
              return (
                <Card key={n.tr + n.ref + i} className="hover-lift">
                  <CardContent className="p-5 space-y-2 text-center">
                    <p dir="rtl" lang="ar" className="font-quran text-3xl text-primary">{n.ar}</p>
                    <p className="font-semibold text-secondary">{n.tr}</p>
                    <p className="text-sm leading-relaxed">{tx(n.meaning)}</p>
                    <a
                      href={`https://quran.com/${s}/${a}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs text-muted-foreground underline underline-offset-4 hover:text-primary"
                    >
                      {tx({ en: `Qur'an ${n.ref} (${n.surah})`, ja: `クルアーン ${n.ref}`, id: `QS ${n.surah} ${n.ref}`, ar: `القرآن ${n.ref}` })}
                    </a>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <p className="text-xs text-center text-muted-foreground max-w-3xl mx-auto">
            {tx({
              en: "The 81 Names found in the Qur'an, following Shaykh Ibn 'Uthaymin's list (al-Qawa'id al-Muthla); he adds 18 more from the Sunnah, and Allah's Names are not limited to any list. Meanings are short summaries after al-Sa'di's explanation (Az-Zahir and Al-Batin from Sahih Muslim 2713). Qur'an 7:180: Saheeh International (English), Kemenag (Indonesian). Hadith: sunnah.com (English adapted). Other translations of the meanings: Nagasaki Islamic Center.",
              ja: "クルアーンに出てくる81の御名を、イブン・ウサイミーン師の一覧（『アル＝カワーイド・アル＝ムスラー』）に従って掲載しています。師はスンナからさらに18の御名を加えており、アッラーの御名はどの一覧にも限られません。意味はサアディーの解説を短くまとめたものです（ザーヒルとバーティンはサヒーフ・ムスリム2713より）。その他の意味の翻訳：長崎イスラミックセンター。",
              id: "81 nama yang terdapat dalam Al-Qur'an, mengikuti daftar Syaikh Ibnu 'Utsaimin (al-Qawa'id al-Mutsla); beliau menambahkan 18 nama dari Sunnah, dan nama-nama Allah tidak terbatas pada daftar mana pun. Makna diringkas dari penjelasan as-Sa'di (az-Zhahir dan al-Bathin dari Shahih Muslim 2713). QS 7:180: terjemahan Kemenag. Hadis: sunnah.com. Terjemahan makna lainnya: Nagasaki Islamic Center.",
              ar: "الأسماء الواردة في القرآن (٨١ اسمًا) على قائمة الشيخ ابن عثيمين في القواعد المثلى، وأضاف ١٨ اسمًا من السنة، وأسماء الله لا تنحصر في عدد. والمعاني مختصرة من شرح السعدي، وتفسير الظاهر والباطن من صحيح مسلم ٢٧١٣.",
            })}
          </p>
        </div>
      </section>
    </div>
  );
};

export default NamesOfAllah;
