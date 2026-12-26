import { Link } from "react-router-dom";
import { Bird, BookOpen, MessageCircle, Landmark, HeartHandshake, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage, Localized } from "@/i18n/LanguageProvider";

/*
 * Every verse and hadith here was checked on two sources:
 *  - Qur'an: Arabic + Saheeh International (newer revision) + Indonesian (Kemenag)
 *    from quran.com, cross-checked with alquran.cloud.
 *  - Hadith: Arabic from sunnah.com, grading checked on dorar.net (all sahih).
 * Japanese for verses is copied word for word from 『クルアーン やさしい和訳』
 * (水谷周 監訳, 杉本恭一郎 訳補完, 国書刊行会): 5:32 p.101, 49:13 p.487, 25:63 p.340.
 */

type Evidence = {
  arabic: string;
  quran?: boolean;
  meaning: Localized;
  ref: Localized;
  link: string;
};

const verses: Evidence[] = [
  {
    arabic:
      "مَن قَتَلَ نَفْسًۢا بِغَيْرِ نَفْسٍ أَوْ فَسَادٍ فِى ٱلْأَرْضِ فَكَأَنَّمَا قَتَلَ ٱلنَّاسَ جَمِيعًا وَمَنْ أَحْيَاهَا فَكَأَنَّمَآ أَحْيَا ٱلنَّاسَ جَمِيعًا",
    meaning: {
      en: "“...whoever kills a soul unless for a soul or for corruption [done] in the land - it is as if he had slain mankind entirely. And whoever saves one - it is as if he had saved mankind entirely.”", bn: "“...নরহত্যা অথবা দুনিয়ায় ধ্বংসাত্মক কাজ করা হেতু ব্যতীত কেহ কাহাকেও হত্যা করিলে সে যেন দুনিয়ার সকল মানুষকেই হত্যা করিল; আর কেহ কাহারও প্রাণ রক্ষা করিলে সে যেন সকল মানুষের প্রাণ রক্ষা করিল।”",
      ja: "「……人を殺し地上に腐敗を広めたという理由なく、人一人を殺す者は、全人類を殺したのに等しい、また人一人の命を救う者は、全人類の命を救ったのに等しい……」",
      id: "“...barang siapa membunuh seseorang, bukan karena orang itu membunuh orang lain, atau bukan karena berbuat kerusakan di bumi, maka seakan-akan dia telah membunuh semua manusia. Barang siapa memelihara kehidupan seorang manusia, maka seakan-akan dia telah memelihara kehidupan semua manusia.”",
      ar: "",
    },
    quran: true,
    ref: { en: "Qur'an, Al-Ma'idah 5:32", bn: "কুরআন, সূরা আল-মায়িদা ৫:৩২", ja: "クルアーン 食卓章 5:32（『クルアーン やさしい和訳』より）", id: "Al-Qur'an, Al-Ma'idah 5:32", ar: "سورة المائدة، الآية ٣٢" },
    link: "https://quran.com/5/32",
  },
  {
    arabic:
      "يَـٰٓأَيُّهَا ٱلنَّاسُ إِنَّا خَلَقْنَـٰكُم مِّن ذَكَرٍ وَأُنثَىٰ وَجَعَلْنَـٰكُمْ شُعُوبًا وَقَبَآئِلَ لِتَعَارَفُوٓا۟ ۚ إِنَّ أَكْرَمَكُمْ عِندَ ٱللَّهِ أَتْقَىٰكُمْ ۚ إِنَّ ٱللَّهَ عَلِيمٌ خَبِيرٌ",
    meaning: {
      en: "“O mankind, indeed We have created you from male and female and made you peoples and tribes that you may know one another. Indeed, the most noble of you in the sight of Allah is the most righteous of you. Indeed, Allah is Knowing and Aware.”", bn: "“হে মানুষ! আমি তোমাদেরকে সৃষ্টি করিয়াছি এক পুরুষ ও এক নারী হইতে, পরে তোমাদেরকে বিভক্ত করিয়াছি বিভিন্ন জাতি ও গোত্রে, যাহাতে তোমরা একে অপরের সঙ্গে পরিচিত হইতে পার। তোমাদের মধ্যে আল্লাহ্র নিকট সেই ব্যক্তিই অধিক মর্যাদাসম্পন্ন, যে তোমাদের মধ্যে অধিক মুত্তাকী। নিশ্চয়ই আল্লাহ্ সকল কিছু জানেন, সমস্ত খবর রাখেন।”",
      ja: "「人びとよ、われらは一人の男と一人の女からあなた方を創り、さまざまな種族と部族に分けました。それはあなた方が、互いに知り合いになるためです。アッラーの御元で最も貴い人は、あなた方の中、最も（アッラーを）意識する人です。確かにアッラーは、全知にして、あらゆることに通暁しています。」",
      id: "“Wahai manusia! Sungguh, Kami telah menciptakan kamu dari seorang laki-laki dan seorang perempuan, kemudian Kami jadikan kamu berbangsa-bangsa dan bersuku-suku agar kamu saling mengenal. Sungguh, yang paling mulia di antara kamu di sisi Allah ialah orang yang paling bertakwa. Sungguh, Allah Maha Mengetahui, Mahateliti.”",
      ar: "",
    },
    quran: true,
    ref: { en: "Qur'an, Al-Hujurat 49:13", bn: "কুরআন, সূরা আল-হুজুরাত ৪৯:১৩", ja: "クルアーン 部屋章 49:13（『クルアーン やさしい和訳』より）", id: "Al-Qur'an, Al-Hujurat 49:13", ar: "سورة الحجرات، الآية ١٣" },
    link: "https://quran.com/49/13",
  },
  {
    arabic:
      "وَعِبَادُ ٱلرَّحْمَـٰنِ ٱلَّذِينَ يَمْشُونَ عَلَى ٱلْأَرْضِ هَوْنًا وَإِذَا خَاطَبَهُمُ ٱلْجَـٰهِلُونَ قَالُوا۟ سَلَـٰمًا",
    meaning: {
      en: "“And the servants of the Most Merciful are those who walk upon the earth easily, and when the ignorant address them [harshly], they say [words of] peace.”", bn: "“‘রাহ্মান’-এর বান্দা তাহারাই, যাহারা পৃথিবীতে নম্রভাবে চলাফেরা করে এবং তাহাদেরকে যখন অজ্ঞ ব্যক্তিরা সম্বোধন করে, তখন তাহারা বলে, ‘সালাম’।”",
      ja: "「慈愛深きお方の僕とは、謙虚に地上を歩く人たちで、無知の人たち（非信者）が話しかけても、かれらは平安あれと応えます。」",
      id: "“Adapun hamba-hamba Tuhan Yang Maha Pengasih itu adalah orang-orang yang berjalan di bumi dengan rendah hati dan apabila orang-orang bodoh menyapa mereka (dengan kata-kata yang menghina), mereka mengucapkan, “salām.””",
      ar: "",
    },
    quran: true,
    ref: { en: "Qur'an, Al-Furqan 25:63", bn: "কুরআন, সূরা আল-ফুরকান ২৫:৬৩", ja: "クルアーン 識別章 25:63（『クルアーン やさしい和訳』より）", id: "Al-Qur'an, Al-Furqan 25:63", ar: "سورة الفرقان، الآية ٦٣" },
    link: "https://quran.com/25/63",
  },
];

const hadiths: Evidence[] = [
  {
    arabic:
      "أَيُّ الإِسْلاَمِ خَيْرٌ؟ قَالَ: «تُطْعِمُ الطَّعَامَ، وَتَقْرَأُ السَّلاَمَ عَلَى مَنْ عَرَفْتَ وَمَنْ لَمْ تَعْرِفْ»",
    meaning: {
      en: "A man asked the Prophet ﷺ which deeds in Islam are best. He replied: “To feed people, and to greet with salam those you know and those you do not know.”", bn: "এক ব্যক্তি নবী ﷺ-কে জিজ্ঞাসা করলেন, ইসলামে কোন কাজ উত্তম। তিনি বললেন: “খাবার খাওয়ানো, এবং পরিচিত-অপরিচিত সবাইকে সালাম দেওয়া।”",
      ja: "ある人が預言者ﷺに、イスラームで最もよい行いは何かと尋ねました。預言者ﷺは答えました。「人々に食べ物を与えること、そして知っている人にも知らない人にも平安のあいさつ（サラーム）をすることです。」",
      id: "Seorang laki-laki bertanya kepada Nabi ﷺ amalan Islam apa yang paling baik. Beliau menjawab: “Memberi makan, dan mengucapkan salam kepada orang yang kamu kenal maupun yang tidak kamu kenal.”",
      ar: "",
    },
    ref: { en: "Sahih al-Bukhari 12; Sahih Muslim 39 (sahih)", bn: "সহিহ বুখারি ১২; সহিহ মুসলিম ৩৯ (সহিহ)", ja: "サヒーフ・ブハーリー 12、サヒーフ・ムスリム 39（真正）", id: "Shahih al-Bukhari 12; Shahih Muslim 39 (sahih)", ar: "صحيح البخاري ١٢، صحيح مسلم ٣٩" },
    link: "https://sunnah.com/bukhari:12",
  },
  {
    arabic:
      "لاَ تَدْخُلُونَ الْجَنَّةَ حَتَّى تُؤْمِنُوا، وَلاَ تُؤْمِنُوا حَتَّى تَحَابُّوا، أَوَلاَ أَدُلُّكُمْ عَلَى شَىْءٍ إِذَا فَعَلْتُمُوهُ تَحَابَبْتُمْ؟ أَفْشُوا السَّلاَمَ بَيْنَكُمْ",
    meaning: {
      en: "The Prophet ﷺ said: “You will not enter Paradise until you believe, and you will not believe until you love one another. Shall I tell you something that, if you do it, you will love one another? Spread salam (peace) among yourselves.”", bn: "নবী ﷺ বলেছেন: “তোমরা ঈমান না আনা পর্যন্ত জান্নাতে প্রবেশ করবে না, আর পরস্পরকে ভালো না বাসা পর্যন্ত ঈমানদার হবে না। আমি কি তোমাদের এমন কিছু বলব, যা করলে তোমরা পরস্পরকে ভালোবাসবে? তোমাদের মধ্যে সালামের প্রসার ঘটাও।”",
      ja: "預言者ﷺは言いました。「あなたがたは信仰するまで天国に入れず、互いに愛し合うまで（真に）信仰したことにはなりません。互いに愛し合えるようになることを教えましょうか。あなたがたの間に平安のあいさつ（サラーム）を広めなさい。」",
      id: "Nabi ﷺ bersabda: “Kalian tidak akan masuk surga hingga kalian beriman, dan kalian tidak (sempurna) beriman hingga kalian saling mencintai. Maukah aku tunjukkan sesuatu yang jika kalian lakukan, kalian akan saling mencintai? Sebarkanlah salam di antara kalian.”",
      ar: "",
    },
    ref: { en: "Sahih Muslim 54 (sahih)", bn: "সহিহ মুসলিম ৫৪ (সহিহ)", ja: "サヒーフ・ムスリム 54（真正）", id: "Shahih Muslim 54 (sahih)", ar: "صحيح مسلم ٥٤" },
    link: "https://sunnah.com/muslim:54a",
  },
  {
    arabic: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    meaning: {
      en: "The Prophet ﷺ said: “The Muslim is the one from whose tongue and hand the Muslims are safe.”", bn: "নবী ﷺ বলেছেন: “মুসলিম সেই ব্যক্তি, যার জিহ্বা ও হাত থেকে মুসলিমরা নিরাপদ থাকে।”",
      ja: "預言者ﷺは言いました。「ムスリムとは、その舌と手から（他の）ムスリムたちが安全でいられる人のことです。」",
      id: "Nabi ﷺ bersabda: “Seorang Muslim adalah orang yang kaum Muslimin selamat dari (gangguan) lisan dan tangannya.”",
      ar: "",
    },
    ref: { en: "Sahih al-Bukhari 10 (sahih)", bn: "সহিহ বুখারি ১০ (সহিহ)", ja: "サヒーフ・ブハーリー 10（真正）", id: "Shahih al-Bukhari 10 (sahih)", ar: "صحيح البخاري ١٠" },
    link: "https://sunnah.com/bukhari:10",
  },
];

const EvidenceCard = ({ item }: { item: Evidence }) => {
  const { tx, lang } = useLanguage();
  return (
    <Card className="hover-lift">
      <CardContent className="p-6 space-y-4">
        <p dir="rtl" lang="ar" className={`${item.quran ? "font-quran" : "font-arabic"} text-2xl leading-loose text-primary text-right`}>
          {item.arabic}
        </p>
        {lang !== "ar" && (
          <p lang={lang} className="text-foreground leading-relaxed">
            {tx(item.meaning)}
          </p>
        )}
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

const IslamAndPeace = () => {
  const { tx } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-islamic text-white py-20">
        <div className="container mx-auto px-4 text-center max-w-3xl space-y-5">
          <Bird className="h-12 w-12 mx-auto text-secondary" />
          <p dir="rtl" lang="ar" className="font-arabic text-3xl">السَّلَامُ عَلَيْكُمْ</p>
          <h1 className="text-4xl md:text-5xl font-bold">
            {tx({ en: "Islam and Peace", bn: "ইসলাম ও শান্তি", ja: "イスラームと平和", id: "Islam dan Perdamaian", ar: "الإسلام والسلام" })}
          </h1>
          <p className="text-lg text-white/90">
            {tx({
              en: "From Nagasaki, the City of Peace, a masjid that welcomes everyone.", bn: "শান্তির শহর নাগাসাকি থেকে, সবাইকে স্বাগত জানানো একটি মসজিদ।",
              ja: "平和の街・長崎から。すべての人を歓迎するモスクです。",
              id: "Dari Nagasaki, Kota Perdamaian, sebuah masjid yang menyambut semua orang.",
      ar: "من ناغاساكي، مدينة السلام، مسجد يرحّب بالجميع.",
            })}
          </p>
        </div>
      </section>

      {/* Salam */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold">
              {tx({ en: "Salam: the heart of a Muslim's life", bn: "সালাম: একজন মুসলিমের জীবনের কেন্দ্রবিন্দু", ja: "サラーム：ムスリムの暮らしの中心", id: "Salam: inti kehidupan seorang Muslim", ar: "السلام: روح حياة المسلم" })}
            </h2>
            <p className="text-muted-foreground">
              {tx({
                en: "The Arabic word salam means peace and safety. It meets a Muslim everywhere.", bn: "আরবি শব্দ সালাম মানে শান্তি ও নিরাপত্তা। একজন মুসলিম সবখানে এর দেখা পায়।",
                ja: "アラビア語の「サラーム」は、平和と安全を意味します。ムスリムの生活のあらゆる場面に、この言葉があります。",
                id: "Kata Arab salam berarti damai dan selamat. Kata ini hadir di setiap sisi kehidupan seorang Muslim.",
      ar: "كلمة «السلام» تعني الأمن والطمأنينة، وهي حاضرة في كل جوانب حياة المسلم.",
              })}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: HeartHandshake,
                title: { en: "A Name of Allah", bn: "আল্লাহর একটি নাম", ja: "アッラーの御名", id: "Nama Allah", ar: "اسم من أسماء الله" },
                body: {
                  en: "As-Salam, “the Peace”, is one of the beautiful Names of Allah (Qur'an 59:23). All peace comes from Him.", bn: "আস-সালাম, “শান্তি”, আল্লাহর সুন্দর নামগুলোর একটি (কুরআন ৫৯:২৩)। সব শান্তি তাঁর কাছ থেকেই আসে।",
                  ja: "「アッサラーム（平安なるお方）」はアッラーの美しい御名の一つです（クルアーン 59:23）。すべての平安はアッラーから来ます。",
                  id: "As-Salam, “Yang Maha Sejahtera”, adalah salah satu Nama Allah yang indah (Al-Qur'an 59:23). Semua kedamaian berasal dari-Nya.",
      ar: "«السلام» من أسماء الله الحسنى (الحشر: ٢٣)، ومنه وحده كل سلام.",
                },
              },
              {
                icon: MessageCircle,
                title: { en: "Our greeting", bn: "আমাদের অভিবাদন", ja: "私たちのあいさつ", id: "Salam kami", ar: "تحيتنا" },
                body: {
                  en: "Muslims greet each other with “as-salamu ‘alaykum”: peace be upon you. We say it many times every day.", bn: "মুসলিমরা একে অপরকে “আসসালামু আলাইকুম” বলে অভিবাদন জানায়: আপনার ওপর শান্তি বর্ষিত হোক। আমরা প্রতিদিন অনেকবার এটি বলি।",
                  ja: "ムスリムは「アッサラーム・アライクム（あなたに平安がありますように）」とあいさつします。毎日何度も交わす言葉です。",
                  id: "Umat Islam saling menyapa dengan “assalamu ‘alaikum”: semoga keselamatan atasmu. Kami mengucapkannya berkali-kali setiap hari.",
      ar: "يحيّي المسلمون بعضهم بـ«السلام عليكم»، ونقولها مرات كثيرة كل يوم.",
                },
              },
              {
                icon: BookOpen,
                title: { en: "The name of our faith", bn: "আমাদের ধর্মের নাম", ja: "信仰の名前", id: "Nama agama kami", ar: "اسم ديننا" },
                body: {
                  en: "The words Islam and Muslim come from the same Arabic root as salam. A Muslim should be someone others feel safe with.", bn: "ইসলাম ও মুসলিম শব্দ দুটি সালামের একই আরবি মূল থেকে এসেছে। একজন মুসলিম এমন মানুষ হওয়া উচিত, যার কাছে অন্যরা নিরাপদ বোধ করে।",
                  ja: "「イスラーム」と「ムスリム」という言葉は、「サラーム」と同じアラビア語の語根から来ています。ムスリムは、周りの人が安心できる存在であるべきです。",
                  id: "Kata Islam dan Muslim berasal dari akar kata Arab yang sama dengan salam. Seorang Muslim hendaknya menjadi orang yang membuat orang lain merasa aman.",
      ar: "كلمتا «الإسلام» و«المسلم» من الجذر نفسه لكلمة «السلام»، فالمسلم من يأمن الناس جانبه.",
                },
              },
              {
                icon: Landmark,
                title: { en: "The home of peace", bn: "শান্তির আবাস", ja: "平安の住まい", id: "Negeri keselamatan", ar: "دار السلام" },
                body: {
                  en: "Paradise is called Dar as-Salam, the Home of Peace (Qur'an 10:25). Peace is where a believer hopes to end the journey.", bn: "জান্নাতকে বলা হয় দারুস সালাম, শান্তির আবাস (কুরআন ১০:২৫)। একজন মুমিন সেখানেই তার যাত্রা শেষ করার আশা করেন।",
                  ja: "天国は「ダール・アッサラーム（平安の住まい）」と呼ばれています（クルアーン 10:25）。信仰者は、平安の地を旅の終わりに望みます。",
                  id: "Surga disebut Dar as-Salam, negeri keselamatan (Al-Qur'an 10:25). Kedamaian adalah tujuan akhir perjalanan seorang mukmin.",
      ar: "الجنة تُسمّى دار السلام (يونس: ٢٥)، وهي غاية رحلة المؤمن.",
                },
              },
            ].map((c) => (
              <Card key={c.title.en} className="hover-lift">
                <CardContent className="p-6 space-y-3">
                  <c.icon className="h-7 w-7 text-secondary" />
                  <h3 className="font-semibold text-lg">{tx(c.title)}</h3>
                  <p className="text-muted-foreground leading-relaxed">{tx(c.body)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Qur'an */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl space-y-6">
          <h2 className="text-3xl font-bold text-center">
            {tx({ en: "From the Qur'an", bn: "কুরআন থেকে", ja: "クルアーンより", id: "Dari Al-Qur'an", ar: "من القرآن الكريم" })}
          </h2>
          {verses.map((v) => (
            <EvidenceCard key={v.link} item={v} />
          ))}
        </div>
      </section>

      {/* Hadith */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl space-y-6">
          <h2 className="text-3xl font-bold text-center">
            {tx({ en: "From the Prophet ﷺ", bn: "নবী ﷺ থেকে", ja: "預言者ﷺの言葉より", id: "Dari Nabi ﷺ", ar: "من هدي النبي ﷺ" })}
          </h2>
          {hadiths.map((h) => (
            <EvidenceCard key={h.link} item={h} />
          ))}
        </div>
      </section>

      {/* Nagasaki */}
      <section className="py-16 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 max-w-3xl space-y-6">
          <h2 className="text-3xl font-bold text-center">
            {tx({ en: "Nagasaki, the City of Peace", bn: "শান্তির শহর নাগাসাকি", ja: "平和の街・長崎", id: "Nagasaki, Kota Perdamaian", ar: "ناغاساكي، مدينة السلام" })}
          </h2>
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              {tx({
                en: "On 9 August 1945, at 11:02 in the morning, an atomic bomb was dropped on Nagasaki. Since then, the people of this city have made peace their message to the world, so that no other city suffers the same.", bn: "১৯৪৫ সালের ৯ আগস্ট সকাল ১১টা ২ মিনিটে নাগাসাকিতে পারমাণবিক বোমা ফেলা হয়। তখন থেকে এই শহরের মানুষ শান্তিকে বিশ্বের প্রতি তাদের বার্তা বানিয়েছে, যাতে আর কোনো শহর একই কষ্ট না পায়।",
                ja: "1945年8月9日午前11時2分、長崎に原子爆弾が投下されました。それ以来、長崎の人々は、二度と同じ苦しみを繰り返さないよう、平和のメッセージを世界に発信し続けています。",
                id: "Pada 9 Agustus 1945, pukul 11.02 pagi, sebuah bom atom dijatuhkan di Nagasaki. Sejak itu, warga kota ini menjadikan perdamaian sebagai pesan mereka kepada dunia, agar tidak ada kota lain yang mengalami penderitaan yang sama.",
      ar: "في التاسع من أغسطس ١٩٤٥، الساعة ١١:٠٢ صباحًا، أُلقيت قنبلة ذرية على ناغاساكي. ومنذ ذلك الحين جعل أهل هذه المدينة السلام رسالتهم إلى العالم، حتى لا تعاني مدينة أخرى ما عانوه.",
              })}
            </p>
            <p>
              {tx({
                en: "Muslims from many countries live, study and work in Nagasaki. We share this city's hope for peace. Our faith teaches that taking one innocent life is like killing all of humanity, and that saving one life is like saving all of humanity.", bn: "বহু দেশের মুসলিম নাগাসাকিতে বসবাস, পড়াশোনা ও কাজ করেন। আমরা এই শহরের শান্তির আশা ভাগ করে নিই। আমাদের ধর্ম শেখায়, একজন নিরপরাধ মানুষকে হত্যা করা সমগ্র মানবজাতিকে হত্যার মতো, আর একজনের জীবন বাঁচানো সমগ্র মানবজাতিকে বাঁচানোর মতো।",
                ja: "長崎には、さまざまな国から来たムスリムが暮らし、学び、働いています。私たちもこの街の平和への願いを共にしています。私たちの信仰は、罪のない一人の命を奪うことは全人類を殺すことに等しく、一人の命を救うことは全人類を救うことに等しいと教えています。",
                id: "Umat Islam dari berbagai negara tinggal, belajar, dan bekerja di Nagasaki. Kami turut berbagi harapan kota ini akan perdamaian. Agama kami mengajarkan bahwa membunuh satu jiwa yang tidak bersalah sama dengan membunuh seluruh umat manusia, dan menyelamatkan satu jiwa sama dengan menyelamatkan seluruh umat manusia.",
      ar: "يعيش في ناغاساكي مسلمون من بلدان كثيرة، يدرسون ويعملون فيها، ونشارك هذه المدينة أملها في السلام. وديننا يعلّمنا أن قتل نفس بريئة واحدة كقتل الناس جميعًا، وأن إحياءها كإحياء الناس جميعًا.",
              })}
            </p>
            <p>
              {tx({
                en: "Every 9 August, we remember this day and pray for peace and safety for all people.", bn: "প্রতি ৯ আগস্ট আমরা এই দিনটি স্মরণ করি এবং সব মানুষের শান্তি ও নিরাপত্তার জন্য দোয়া করি।",
                ja: "毎年8月9日、私たちはこの日を心に刻み、すべての人々の平和と安全を祈ります。",
                id: "Setiap 9 Agustus, kami mengenang hari itu dan berdoa untuk kedamaian dan keselamatan semua orang.",
      ar: "وفي التاسع من أغسطس من كل عام نتذكر هذا اليوم، وندعو بالسلام والأمان للناس جميعًا.",
              })}
            </p>
          </div>
        </div>
      </section>

      {/* Invitation */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl text-center space-y-6">
          <MapPin className="h-10 w-10 mx-auto text-primary" />
          <h2 className="text-3xl font-bold">
            {tx({ en: "Visiting the Peace Park? Visit us too", bn: "পিস পার্কে যাচ্ছেন? আমাদের কাছেও আসুন", ja: "平和公園を訪れたら、モスクにもお立ち寄りください", id: "Berkunjung ke Taman Perdamaian? Mampirlah ke masjid kami", ar: "تزور حديقة السلام؟ تفضّل بزيارتنا أيضًا" })}
          </h2>
          <p className="text-muted-foreground text-lg">
            {tx({
              en: "Everyone is welcome: visitors, students, school groups, Muslims and non-Muslims. Come and see a masjid, and ask us any question.", bn: "সবাইকে স্বাগতম: পর্যটক, ছাত্রছাত্রী, স্কুলের দল, মুসলিম ও অমুসলিম। এসে একটি মসজিদ দেখে যান, আর যেকোনো প্রশ্ন করুন।",
              ja: "観光の方、学生、学校のグループ、ムスリムの方もそうでない方も、どなたでも歓迎します。モスクを見学し、気軽に質問してください。",
              id: "Semua orang disambut: wisatawan, pelajar, rombongan sekolah, Muslim maupun non-Muslim. Datang dan lihatlah masjid, ajukan pertanyaan Anda, dan berbincanglah bersama kami.",
      ar: "الجميع مرحَّب بهم: الزوار والطلاب والمجموعات المدرسية، مسلمين وغير مسلمين. تعال لترى المسجد، واسألنا عن أي شيء.",
            })}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link to="/visit">{tx({ en: "Plan your visit", bn: "আপনার সফরের পরিকল্পনা করুন", ja: "見学案内を見る", id: "Rencanakan kunjungan", ar: "خطط لزيارتك" })}</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/learn-about-islam">{tx({ en: "Ask a question", bn: "প্রশ্ন করুন", ja: "質問する", id: "Ajukan pertanyaan", ar: "اطرح سؤالًا" })}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IslamAndPeace;
