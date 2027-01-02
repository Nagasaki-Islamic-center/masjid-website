import { Link } from "react-router-dom";
import { MessageCircle, Mail, ArrowRight, Bird, ExternalLink, Library, BookOpen } from "lucide-react";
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
      en: "The Qur'an in Arabic, with the English translation of the meaning (Saheeh International).", bn: "আরবিতে কুরআন, অর্থের ইংরেজি অনুবাদসহ (Saheeh International)।",
      ja: "アラビア語のクルアーンと、英語の意味の翻訳（Saheeh International）。",
      id: "Al-Qur'an berbahasa Arab, dengan terjemahan makna bahasa Inggris (Saheeh International).",
      ar: "القرآن الكريم بالعربية مع ترجمة معانيه بالإنجليزية (صحيح إنترناشونال).",
    },
  },
  {
    name: "Qur'an Kemenag RI",
    url: "https://quran.kemenag.go.id",
    what: {
      en: "The Indonesian translation of the meaning of the Qur'an by the Ministry of Religious Affairs of Indonesia.", bn: "ইন্দোনেশিয়ার ধর্ম মন্ত্রণালয়ের করা কুরআনের অর্থের ইন্দোনেশীয় অনুবাদ।",
      ja: "インドネシア宗教省によるクルアーンの意味のインドネシア語訳。",
      id: "Terjemahan makna Al-Qur'an dalam bahasa Indonesia dari Kementerian Agama Republik Indonesia.",
      ar: "ترجمة معاني القرآن بالإندونيسية من وزارة الشؤون الدينية الإندونيسية.",
    },
  },
  {
    name: "Al Quran: Digital (বাংলা) · quran.gov.bd",
    url: "https://www.quran.gov.bd/",
    what: {
      en: "The Bengali translation of the meaning of the Qur'an from Al Quran: Digital, the Qur'an site of the Ministry of Religious Affairs, Bangladesh.",
      bn: "বাংলাদেশ সরকারের ধর্ম বিষয়ক মন্ত্রণালয়ের কুরআন ওয়েবসাইট আল কুরআন: ডিজিটাল থেকে কুরআনের অর্থের বাংলা অনুবাদ।",
      ja: "バングラデシュ宗教省のクルアーンサイト「Al Quran: Digital」によるクルアーンの意味のベンガル語訳。",
      id: "Terjemahan makna Al-Qur'an dalam bahasa Bengali dari Al Quran: Digital, situs Al-Qur'an Kementerian Agama Bangladesh.",
      ar: "ترجمة معاني القرآن إلى البنغالية من موقع «القرآن الرقمي» التابع لوزارة الشؤون الدينية في بنغلاديش.",
    },
  },
  {
    name: "Sunnah.com",
    url: "https://sunnah.com",
    what: {
      en: "The hadith collections (al-Bukhari, Muslim and others) in Arabic and English. We use only sahih (authentic) hadith.", bn: "হাদিস সংকলন (বুখারি, মুসলিম ও অন্যান্য) আরবি ও ইংরেজিতে। আমরা শুধু সহিহ হাদিস ব্যবহার করি।",
      ja: "ハディース集（ブハーリー、ムスリムなど）のアラビア語と英語。当サイトでは真正（サヒーフ）なハディースのみを使っています。",
      id: "Kitab-kitab hadis (al-Bukhari, Muslim, dan lainnya) dalam bahasa Arab dan Inggris. Kami hanya memakai hadis sahih.",
      ar: "كتب الحديث (البخاري ومسلم وغيرهما) بالعربية والإنجليزية، ولا نستعمل إلا الحديث الصحيح.",
    },
  },
  {
    name: "Dorar.net (الدرر السنية)",
    url: "https://dorar.net/hadith",
    what: {
      en: "Arabic hadith encyclopedia, used to check the grading of every hadith.", bn: "আরবি হাদিস বিশ্বকোষ, প্রতিটি হাদিসের মান যাচাই করতে ব্যবহৃত।",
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
              en: "Short, simple pages with evidence from the Qur'an and the authentic Sunnah. Choose a topic.", bn: "কুরআন ও সহিহ সুন্নাহর দলিলসহ সংক্ষিপ্ত ও সহজ পৃষ্ঠা। একটি বিষয় বেছে নিন।",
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
                      {tx({ en: "Read", bn: "পড়ুন", ja: "読む", id: "Baca", ar: "اقرأ" })}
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
                  <h2 className="text-xl font-bold">{tx({ en: "The Beautiful Names of Allah", bn: "আল্লাহর সুন্দর নামসমূহ", ja: "アッラーの美しい御名", id: "Asmaul Husna", ar: "أسماء الله الحسنى" })}</h2>
                  <p className="text-muted-foreground">
                    {tx({ en: "99 Names, each with a short meaning and its source in the Qur'an or Sunnah.", bn: "৯৯টি নাম, প্রতিটির সংক্ষিপ্ত অর্থ ও কুরআন বা সুন্নাহ থেকে উৎসসহ।", ja: "99の御名と、その意味と出典（クルアーン・スンナ）。", id: "99 nama, masing-masing dengan makna singkat dan sumbernya dari Al-Qur'an atau Sunnah.", ar: "٩٩ اسمًا، لكل اسم معنى مختصر ومصدره من القرآن أو السنة." })}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary font-medium">
                    {tx({ en: "Read", bn: "পড়ুন", ja: "読む", id: "Baca", ar: "اقرأ" })}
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
                      {tx({ en: "Read", bn: "পড়ুন", ja: "読む", id: "Baca", ar: "اقرأ" })}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
            <Link to="/japanese-books" className="group">
              <Card className="h-full hover-lift group-hover:border-primary/50 transition-smooth">
                <CardContent className="p-6 space-y-3">
                  <BookOpen className="h-8 w-8 text-secondary" />
                  <h2 className="text-xl font-bold">{tx({ en: "Free Japanese books", bn: "বিনামূল্যে জাপানি বই", ja: "無料で読める日本語の本", id: "Buku berbahasa Jepang gratis", ar: "كتب يابانية مجانية" })}</h2>
                  <p className="text-muted-foreground">
                    {tx({ en: "The meanings of the Qur'an in Japanese, an introduction to Islam, du'as and children's books, free to read online or as PDF.", bn: "জাপানি ভাষায় কুরআনের অর্থ, ইসলামের পরিচিতি, দোয়া ও শিশুদের বই, অনলাইনে বা পিডিএফে বিনামূল্যে।", ja: "クルアーンの意味の日本語訳、イスラーム入門、ドゥアー、子ども向けの本を、オンラインやPDFで無料で読めます。", id: "Terjemahan makna Al-Qur'an dalam bahasa Jepang, pengantar Islam, doa dan buku anak-anak, gratis dibaca daring atau dalam PDF.", ar: "ترجمة معاني القرآن الكريم باليابانية، ومدخل إلى الإسلام، وأدعية، وكتب للأطفال، مجانًا على الإنترنت أو بصيغة PDF." })}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary font-medium">
                    {tx({ en: "Read", bn: "পড়ুন", ja: "読む", id: "Baca", ar: "اقرأ" })}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </span>
                </CardContent>
              </Card>
            </Link>
            <Link to="/islam-and-peace" className="group">
              <Card className="h-full hover-lift group-hover:border-primary/50 transition-smooth">
                <CardContent className="p-6 space-y-3">
                  <Bird className="h-8 w-8 text-secondary" />
                  <h2 className="text-xl font-bold">{t("nav.peace")}</h2>
                  <p className="text-muted-foreground">
                    {tx({
                      en: "What salam means, and Nagasaki, the City of Peace.", bn: "সালামের অর্থ, এবং শান্তির শহর নাগাসাকি।",
                      ja: "「サラーム」の意味と、平和の街・長崎。",
                      id: "Makna salam, dan Nagasaki, Kota Perdamaian.",
                      ar: "معنى السلام، وناغاساكي مدينة السلام.",
                    })}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary font-medium">
                    {tx({ en: "Read", bn: "পড়ুন", ja: "読む", id: "Baca", ar: "اقرأ" })}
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
                  en: "Have a question that is not answered here? We are happy to help.", bn: "এখানে আপনার প্রশ্নের উত্তর নেই? আমরা সাহায্য করতে পেরে খুশি।",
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
              {tx({ en: "Our sources", bn: "আমাদের উৎস", ja: "当サイトの出典", id: "Sumber kami", ar: "مصادرنا" })}
            </h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              {tx({
                en: "Everything on this website comes from the Qur'an and the authentic (sahih) Sunnah, checked on these trusted websites.", bn: "এই ওয়েবসাইটের সবকিছু কুরআন ও সহিহ সুন্নাহ থেকে নেওয়া, এবং এই নির্ভরযোগ্য ওয়েবসাইটগুলোতে যাচাই করা।",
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
