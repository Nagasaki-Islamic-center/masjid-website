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
      [n.ar, n.tr, n.meaning.en, n.meaning.bn ?? "", n.meaning.ja, n.meaning.id, n.meaning.ar].some((t) => t.toLowerCase().includes(s)),
    );
  }, [q]);

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-islamic text-white py-16 px-4">
        <div className="container mx-auto max-w-3xl text-center space-y-4">
          <Sparkles className="h-12 w-12 mx-auto text-secondary" />
          <p className="font-quran text-4xl md:text-5xl" dir="rtl" lang="ar">أسماء الله الحسنى</p>
          <h1 className="text-3xl md:text-4xl font-bold">
            {tx({ en: "The Beautiful Names of Allah", bn: "আল্লাহর সুন্দর নামসমূহ", ja: "アッラーの美しい御名", id: "Asmaul Husna: Nama-Nama Allah yang Indah", ar: "أسماء الله الحسنى ومعانيها" })}
          </h1>
          <p className="text-lg text-white/90">
            {tx({
              en: "99 Names, each with a short meaning and its source: a verse of the Qur'an or an authentic hadith.", bn: "৯৯টি নাম, প্রতিটির সংক্ষিপ্ত অর্থ ও উৎস: কুরআনের একটি আয়াত বা একটি সহিহ হাদিস।",
              ja: "99の御名に、短い意味と出典（クルアーンの節または真正なハディース）を添えました。",
              id: "99 nama, masing-masing dengan makna singkat dan sumbernya: ayat Al-Qur'an atau hadis sahih.",
              ar: "تسعة وتسعون اسمًا، لكل اسم معنى مختصر ومصدره من القرآن أو السنة الصحيحة.",
            })}
          </p>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-5xl space-y-8">
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { item: VERSE_7_180, ref: tx({ en: "Qur'an, Al-A'raf 7:180", bn: "কুরআন, সূরা আল-আরাফ ৭:১৮০", ja: "クルアーン 高壁章 7:180（『クルアーン やさしい和訳』より）", id: "QS Al-A'raf 7:180", ar: "سورة الأعراف ١٨٠" }), link: "https://quran.com/7/180", quran: true },
              { item: HADITH_99, ref: tx({ en: "Sahih al-Bukhari 2736", bn: "সহিহ বুখারি ২৭৩৬", ja: "サヒーフ・ブハーリー 2736", id: "Shahih al-Bukhari 2736", ar: "صحيح البخاري ٢٧٣٦" }), link: "https://sunnah.com/bukhari:2736", quran: false },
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
              placeholder={tx({ en: "Search a Name or meaning…", bn: "নাম বা অর্থ খুঁজুন…", ja: "御名や意味で検索…", id: "Cari nama atau makna…", ar: "ابحث عن اسم أو معنى…" })}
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
{n.hadith ? (
                      <a href={n.hadith.link} target="_blank" rel="noopener noreferrer" className="inline-block text-xs text-muted-foreground underline underline-offset-4 hover:text-primary">
                        {n.hadith.label}
                      </a>
                    ) : (
                    <a
                      href={`https://quran.com/${s}/${a}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs text-muted-foreground underline underline-offset-4 hover:text-primary"
                    >
                      {tx({ en: `Qur'an ${n.ref} (${n.surah})`, bn: `কুরআন ${n.ref.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)])}`, ja: `クルアーン ${n.ref}`, id: `QS ${n.surah} ${n.ref}`, ar: `القرآن ${n.ref}` })}
                    </a>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <p className="text-xs text-center text-muted-foreground max-w-3xl mx-auto">
            {tx({
              en: "99 Names following Shaykh Ibn 'Uthaymin's list (al-Qawa'id al-Muthla): 81 from the Qur'an and 18 from the authentic Sunnah. Allah's Names are not limited to this number; the hadith of the 99 Names does not say which they are. Meanings are short summaries drawn mainly from al-Sa'di and Ibn 'Uthaymin (Az-Zahir and Al-Batin from Sahih Muslim 2713). Qur'an 7:180: Saheeh International (English), Kemenag (Indonesian). Hadith: sunnah.com (English adapted). Other translations of the meanings: Nagasaki Islamic Center.", bn: "শাইখ ইবনে উসাইমিনের তালিকা (আল-কাওয়ায়িদ আল-মুসলা) অনুযায়ী ৯৯টি নাম: কুরআন থেকে ৮১টি ও সহিহ সুন্নাহ থেকে ১৮টি। আল্লাহর নাম এই সংখ্যায় সীমাবদ্ধ নয়; ৯৯ নামের হাদিসে নামগুলো নির্দিষ্ট করা হয়নি। অর্থগুলো মূলত আস-সাদি ও ইবনে উসাইমিনের ব্যাখ্যা থেকে সংক্ষেপে নেওয়া (আয-যাহির ও আল-বাতিন সহিহ মুসলিম ২৭১৩ থেকে)। কুরআন ৭:১৮০: বাংলা অনুবাদ মুহিউদ্দীন খান। হাদিস: sunnah.com। অন্যান্য অর্থের অনুবাদ: নাগাসাকি ইসলামিক সেন্টার।",
              ja: "イブン・ウサイミーン師の一覧（『アル＝カワーイド・アル＝ムスラー』）に従った99の御名です（クルアーンから81、真正なスンナから18）。アッラーの御名はこの数に限られず、99の御名のハディースもどの御名かを特定していません。意味は主にサアディーとイブン・ウサイミーンの解説を短くまとめたものです（ザーヒルとバーティンはサヒーフ・ムスリム2713より）。その他の意味の翻訳：長崎イスラミックセンター。",
              id: "99 nama mengikuti daftar Syaikh Ibnu 'Utsaimin (al-Qawa'id al-Mutsla): 81 dari Al-Qur'an dan 18 dari Sunnah yang sahih. Nama-nama Allah tidak terbatas pada jumlah ini; hadis 99 nama tidak menyebutkan nama-nama tersebut satu per satu. Makna diringkas terutama dari penjelasan as-Sa'di dan Ibnu 'Utsaimin (az-Zhahir dan al-Bathin dari Shahih Muslim 2713). QS 7:180: terjemahan Kemenag. Hadis: sunnah.com. Terjemahan makna lainnya: Nagasaki Islamic Center.",
              ar: "تسعة وتسعون اسمًا على قائمة الشيخ ابن عثيمين في القواعد المثلى: ٨١ من القرآن و١٨ من السنة الصحيحة. وأسماء الله لا تنحصر في عدد، وحديث التسعة والتسعين لم يعيّنها. والمعاني مختصرة أساسًا من شرح السعدي وابن عثيمين، وتفسير الظاهر والباطن من صحيح مسلم ٢٧١٣.",
            })}
          </p>
        </div>
      </section>
    </div>
  );
};

export default NamesOfAllah;
