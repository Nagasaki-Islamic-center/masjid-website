import { Link } from "react-router-dom";
import { MessageCircle, Mail, ArrowRight, Bird, ExternalLink, Library } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";
import QASection from "@/components/features/QASection";
import TopicIcon from "@/components/learn/TopicIcon";
import { topics } from "@/data/learn";
import { site } from "@/config/site";

/** Trusted references used on this site (Qur'an and authentic Sunnah only). */
const SOURCES = [
  {
    name: "Quran.com",
    url: "https://quran.com",
    what: {
      en: "The Qur'an in Arabic, with the English translation of the meaning (Saheeh International).",
      ja: "アラビア語のクルアーンと、英語の意味の翻訳（Saheeh International）。",
      id: "Al-Qur'an berbahasa Arab, dengan terjemahan makna bahasa Inggris (Saheeh International).",
      ar: "القرآن الكريم بالعربية مع ترجمة معانيه بالإنجليزية (صحيح إنترناشونال).",
    },
  },
  {
    name: "Qur'an Kemenag RI",
    url: "https://quran.kemenag.go.id",
    what: {
      en: "The Indonesian translation of the meaning of the Qur'an by the Ministry of Religious Affairs of Indonesia.",
      ja: "インドネシア宗教省によるクルアーンの意味のインドネシア語訳。",
      id: "Terjemahan makna Al-Qur'an dalam bahasa Indonesia dari Kementerian Agama Republik Indonesia.",
      ar: "ترجمة معاني القرآن بالإندونيسية من وزارة الشؤون الدينية الإندونيسية.",
    },
  },
  {
    name: "Sunnah.com",
    url: "https://sunnah.com",
    what: {
      en: "The hadith collections (al-Bukhari, Muslim and others) in Arabic and English. We use only sahih (authentic) hadith.",
      ja: "ハディース集（ブハーリー、ムスリムなど）のアラビア語と英語。当サイトでは真正（サヒーフ）なハディースのみを使っています。",
      id: "Kitab-kitab hadis (al-Bukhari, Muslim, dan lainnya) dalam bahasa Arab dan Inggris. Kami hanya memakai hadis sahih.",
      ar: "كتب الحديث (البخاري ومسلم وغيرهما) بالعربية والإنجليزية، ولا نستعمل إلا الحديث الصحيح.",
    },
  },
  {
    name: "Dorar.net (الدرر السنية)",
    url: "https://dorar.net/hadith",
    what: {
      en: "Arabic hadith encyclopedia, used to check the grading of every hadith.",
      ja: "アラビア語のハディース百科。各ハディースの真正さの確認に使っています。",
      id: "Ensiklopedia hadis berbahasa Arab, untuk memeriksa derajat setiap hadis.",
      ar: "الموسوعة الحديثية، نتحقق بها من درجة كل حديث.",
    },
  },
];

const LearnAboutIslam = () => {
  const { t, tx } = useLanguage();
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-islamic text-white py-20 px-4 pattern-islamic">
        <div className="container mx-auto text-center space-y-6 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold">{t("learn.title")}</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">{t("learn.subtitle")}</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl space-y-8">
          <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto">
            {tx({
              en: "Short, simple pages with evidence from the Qur'an and the authentic Sunnah. Choose a topic.",
              ja: "クルアーンと真正なスンナを根拠にした、短くやさしい解説です。テーマを選んでください。",
              id: "Halaman singkat dan sederhana dengan dalil dari Al-Qur'an dan Sunnah yang sahih. Pilih topik.",
              ar: "صفحات قصيرة وبسيطة بأدلة من القرآن والسنة الصحيحة. اختر موضوعًا.",
            })}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.slice(0, 1).map((topic) => (
              <Link key={topic.slug} to={`/learn-about-islam/${topic.slug}`} className="group">
                <Card className="h-full hover-lift group-hover:border-primary/50 transition-smooth">
                  <CardContent className="p-6 space-y-3">
                    <TopicIcon icon={topic.icon} className="h-8 w-8 text-secondary" />
                    <h2 className="text-xl font-bold">{tx(topic.title)}</h2>
                    <p className="text-muted-foreground">{tx(topic.summary)}</p>
                    <span className="inline-flex items-center gap-1 text-primary font-medium">
                      {tx({ en: "Read", ja: "読む", id: "Baca", ar: "اقرأ" })}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
            <Link to="/names-of-allah" className="group">
              <Card className="h-full hover-lift group-hover:border-primary/50 transition-smooth">
                <CardContent className="p-6 space-y-3">
                  <p className="font-quran text-2xl text-secondary" dir="rtl">أسماء الله الحسنى</p>
                  <h2 className="text-xl font-bold">{tx({ en: "The Beautiful Names of Allah", ja: "アッラーの美しい御名", id: "Asmaul Husna", ar: "أسماء الله الحسنى" })}</h2>
                  <p className="text-muted-foreground">
                    {tx({ en: "99 Names, each with a short meaning and its source in the Qur'an or Sunnah.", ja: "99の御名と、その意味と出典（クルアーン・スンナ）。", id: "99 nama, masing-masing dengan makna singkat dan sumbernya dari Al-Qur'an atau Sunnah.", ar: "٩٩ اسمًا، لكل اسم معنى مختصر ومصدره من القرآن أو السنة." })}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary font-medium">
                    {tx({ en: "Read", ja: "読む", id: "Baca", ar: "اقرأ" })}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </span>
                </CardContent>
              </Card>
            </Link>
            {topics.slice(1).map((topic) => (
              <Link key={topic.slug} to={`/learn-about-islam/${topic.slug}`} className="group">
                <Card className="h-full hover-lift group-hover:border-primary/50 transition-smooth">
                  <CardContent className="p-6 space-y-3">
                    <TopicIcon icon={topic.icon} className="h-8 w-8 text-secondary" />
                    <h2 className="text-xl font-bold">{tx(topic.title)}</h2>
                    <p className="text-muted-foreground">{tx(topic.summary)}</p>
                    <span className="inline-flex items-center gap-1 text-primary font-medium">
                      {tx({ en: "Read", ja: "読む", id: "Baca", ar: "اقرأ" })}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
            <Link to="/islam-and-peace" className="group">
              <Card className="h-full hover-lift group-hover:border-primary/50 transition-smooth">
                <CardContent className="p-6 space-y-3">
                  <Bird className="h-8 w-8 text-secondary" />
                  <h2 className="text-xl font-bold">{t("nav.peace")}</h2>
                  <p className="text-muted-foreground">
                    {tx({
                      en: "What salam means, and Nagasaki, the City of Peace.",
                      ja: "「サラーム」の意味と、平和の街・長崎。",
                      id: "Makna salam, dan Nagasaki, Kota Perdamaian.",
                      ar: "معنى السلام، وناغاساكي مدينة السلام.",
                    })}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary font-medium">
                    {tx({ en: "Read", ja: "読む", id: "Baca", ar: "اقرأ" })}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          </div>

          <Card className="bg-secondary/5 border-secondary/30">
            <CardContent className="p-6 flex flex-col md:flex-row items-center gap-4 justify-between text-center md:text-start">
              <p className="text-lg">
                {tx({
                  en: "Have a question that is not answered here? We are happy to help.",
                  ja: "ここにない質問はありますか？お気軽にどうぞ。",
                  id: "Punya pertanyaan yang belum terjawab di sini? Kami senang membantu.",
                  ar: "هل لديك سؤال لم تجد جوابه هنا؟ يسعدنا مساعدتك.",
                })}
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button asChild>
                  <Link to="/contact?topic=question#form">
                    <MessageCircle className="me-2 h-4 w-4" />
                    {t("qa.askBtn")}
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <a href={`mailto:${site.email}`}>
                    <Mail className="me-2 h-4 w-4" />
                    {t("qa.emailBtn")}
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="pb-16 px-4">
        <div className="container mx-auto max-w-5xl space-y-6">
          <div className="text-center space-y-2">
            <Library className="h-8 w-8 mx-auto text-secondary" />
            <h2 className="text-3xl font-bold">
              {tx({ en: "Our sources", ja: "当サイトの出典", id: "Sumber kami", ar: "مصادرنا" })}
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              {tx({
                en: "Everything on this website comes from the Qur'an and the authentic (sahih) Sunnah, checked on these trusted websites.",
                ja: "このサイトの内容はすべて、クルアーンと真正（サヒーフ）なスンナに基づき、以下の信頼できるサイトで確認しています。",
                id: "Semua isi situs ini berasal dari Al-Qur'an dan Sunnah yang sahih, diperiksa di situs-situs tepercaya berikut.",
                ar: "كل ما في هذا الموقع مأخوذ من القرآن الكريم والسنة الصحيحة، ومُراجَع على هذه المواقع الموثوقة.",
              })}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {SOURCES.map((src) => (
              <a key={src.url} href={src.url} target="_blank" rel="noopener noreferrer" className="group">
                <Card className="h-full hover-lift group-hover:border-primary/50 transition-smooth">
                  <CardContent className="p-5 space-y-2">
                    <p className="font-bold flex items-center gap-2">
                      {src.name}
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </p>
                    <p className="text-sm text-muted-foreground">{tx(src.what)}</p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      <QASection />
    </div>
  );
};

export default LearnAboutIslam;
