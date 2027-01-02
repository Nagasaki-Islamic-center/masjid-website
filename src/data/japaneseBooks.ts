import type { Localized } from "@/i18n/LanguageProvider";

/**
 * Free Japanese Qur'an and Islamic books, published by other organisations.
 * We only link to them (no copies are kept on this site), because their publishers
 * hold the rights. To add a book, copy one object into the right group.
 */
export type JapaneseBook = {
  /** Title as printed, in Japanese. */
  title: string;
  /** What the book is, in the site's languages. */
  about: Localized;
  publisher: Localized;
  /** Link to the PDF itself, or to the publisher's page for it. */
  url: string;
  /** true when url opens the PDF directly. */
  pdf: boolean;
};

export type BookGroup = { id: string; title: Localized; books: JapaneseBook[] };

const TOKYO_CAMII: Localized = {
  en: "Tokyo Camii Publishing", bn: "টোকিও জামি প্রকাশনা",
  ja: "東京ジャーミイ出版会", id: "Penerbit Tokyo Camii", ar: "منشورات جامع طوكيو",
};
const DIYANET: Localized = {
  en: "Presidency of Religious Affairs of Türkiye (Diyanet)", bn: "তুরস্কের ধর্ম বিষয়ক অধিদপ্তর (দিয়ানেত)",
  ja: "トルコ共和国宗務庁（ディヤーナト）", id: "Kepresidenan Urusan Agama Turki (Diyanet)", ar: "رئاسة الشؤون الدينية التركية (ديانت)",
};
const DIYANET_TOKYO: Localized = {
  en: "Diyanet, Japanese edition by Tokyo Camii Publishing", bn: "দিয়ানেত, জাপানি সংস্করণ টোকিও জামি প্রকাশনা",
  ja: "トルコ共和国宗務庁、日本語版：東京ジャーミイ出版会", id: "Diyanet, edisi Jepang oleh Penerbit Tokyo Camii", ar: "ديانت، والطبعة اليابانية من منشورات جامع طوكيو",
};

const TC_PUBLICATIONS = "https://tokyocamii.org/publications/";

export const bookGroups: BookGroup[] = [
  {
    id: "quran",
    title: { en: "The Qur'an: meanings and recitation", bn: "কুরআন: অর্থের অনুবাদ ও তিলাওয়াত", ja: "クルアーン：意味の日本語訳と読誦", id: "Al-Qur'an: terjemahan makna dan tilawah", ar: "القرآن الكريم: ترجمة المعاني والتلاوة" },
    books: [
      {
        title: "クルアーン 日本語読解",
        about: {
          en: "The meanings of the Qur'an in plain, simple Japanese, for native speakers and learners of Japanese. All 114 surahs.",
          bn: "সহজ ও সরল জাপানি ভাষায় কুরআনের অর্থ, জাপানিভাষী ও জাপানি শিক্ষার্থীদের জন্য। ১১৪টি সূরাই আছে।",
          ja: "やさしく簡潔な日本語によるクルアーンの意味。日本語を母語とする方にも、学習中の方にも読みやすく書かれています。全114章。",
          id: "Makna Al-Qur'an dalam bahasa Jepang yang mudah dan sederhana, untuk penutur asli dan pelajar bahasa Jepang. Lengkap 114 surah.",
          ar: "معاني القرآن الكريم بلغة يابانية سهلة وبسيطة، لمن لغته اليابانية ولمن يتعلمها. بسوره الـ١١٤ كاملة.",
        },
        publisher: TOKYO_CAMII,
        url: "https://institute.tokyocamii.org/wp-content/uploads/2024/09/QuranNihongoDokkai_edition01_03.pdf",
        pdf: true,
      },
      {
        title: "聖クルアーン 意味の日本語訳（サイード佐藤 訳）",
        about: {
          en: "A Japanese translation of the meanings of the Qur'an by Saeed Sato. Read online or download the PDF.",
          bn: "সাঈদ সাতোর করা কুরআনের অর্থের জাপানি অনুবাদ। অনলাইনে পড়ুন বা পিডিএফ ডাউনলোড করুন।",
          ja: "サイード佐藤氏によるクルアーンの意味の日本語訳です。オンラインで読むことも、PDFをダウンロードすることもできます。",
          id: "Terjemahan makna Al-Qur'an dalam bahasa Jepang oleh Saeed Sato. Baca daring atau unduh PDF-nya.",
          ar: "ترجمة معاني القرآن الكريم إلى اليابانية لسعيد ساتو. اقرأها على الموقع أو حمّلها PDF.",
        },
        publisher: {
          en: "QuranEnc, Encyclopedia of the Translations of the Meanings of the Qur'an", bn: "QuranEnc, কুরআনের অর্থের অনুবাদ বিশ্বকোষ",
          ja: "QuranEnc（クルアーンの意味の翻訳百科）", id: "QuranEnc, Ensiklopedia Terjemahan Makna Al-Qur'an", ar: "QuranEnc، موسوعة ترجمات معاني القرآن الكريم",
        },
        url: "https://quranenc.com/en/browse/japanese_saeedsato/1",
        pdf: false,
      },
      {
        title: "クルアーンの朗読学習",
        about: {
          en: "A textbook of tajwid, the rules for reciting the Qur'an. It is made for lessons with a teacher.",
          bn: "তাজবিদের (কুরআন তিলাওয়াতের নিয়ম) একটি পাঠ্যবই। এটি শিক্ষকের সাথে পড়ার জন্য তৈরি।",
          ja: "クルアーン読誦の規則（タジュウィード）を学ぶ教科書です。先生について学ぶ授業用に作られています。",
          id: "Buku pelajaran tentang tajwid, kaidah membaca Al-Qur'an. Dibuat untuk belajar bersama guru.",
          ar: "كتاب في التجويد، أي أحكام تلاوة القرآن الكريم، مُعَدّ للتعلّم مع معلّم.",
        },
        publisher: DIYANET_TOKYO,
        url: "https://institute.tokyocamii.org/wp-content/uploads/2024/09/220312_Quran-no-Roudoku-Gakushuu_edition01_compressed.pdf",
        pdf: true,
      },
    ],
  },
  {
    id: "intro",
    title: { en: "Getting to know Islam", bn: "ইসলামকে জানা", ja: "イスラームを知る", id: "Mengenal Islam", ar: "تعرّف على الإسلام" },
    books: [
      {
        title: "イスラムとは何か",
        about: {
          en: "An introduction to Islam for everyone: the meaning of Islam, the Prophet Muhammad ﷺ, the Qur'an and Sunnah, the pillars of faith, the five pillars, the mosque and the call to prayer.",
          bn: "সবার জন্য ইসলামের পরিচিতি: ইসলামের অর্থ, নবী মুহাম্মাদ ﷺ, কুরআন ও সুন্নাহ, ঈমানের রুকন, ইসলামের পাঁচ স্তম্ভ, মসজিদ ও আজান।",
          ja: "どなたにも分かるイスラーム入門。イスラームの意味、預言者ムハンマドﷺ、クルアーンとスンナ、六信、五行、モスクとアザーンについて。",
          id: "Pengantar Islam untuk semua orang: makna Islam, Nabi Muhammad ﷺ, Al-Qur'an dan Sunnah, rukun iman, rukun Islam, masjid dan azan.",
          ar: "مدخل إلى الإسلام للجميع: معنى الإسلام، والنبي محمد ﷺ، والقرآن والسنة، وأركان الإيمان، وأركان الإسلام الخمسة، والمسجد والأذان.",
        },
        publisher: DIYANET,
        url: "https://diniyayinlar.diyanet.gov.tr/Documents/Islam-Nedir-Japonca.pdf",
        pdf: true,
      },
      {
        title: "クルアーン、最後の啓示",
        about: {
          en: "What the Qur'an is: how it was revealed to the Prophet Muhammad ﷺ and how it was preserved.",
          bn: "কুরআন কী: কীভাবে তা নবী মুহাম্মাদ ﷺ-এর প্রতি নাজিল হয়েছে এবং কীভাবে সংরক্ষিত হয়েছে।",
          ja: "クルアーンとは何か。預言者ムハンマドﷺへの啓示と、その保存について。",
          id: "Apa itu Al-Qur'an: bagaimana ia diwahyukan kepada Nabi Muhammad ﷺ dan bagaimana ia dijaga.",
          ar: "ما هو القرآن: كيف نزل على النبي محمد ﷺ، وكيف حُفظ.",
        },
        publisher: DIYANET,
        url: "https://diniyayinlar.diyanet.gov.tr/Documents/Kuran-Son-Vahiy-Japonca.pdf",
        pdf: true,
      },
    ],
  },
  {
    id: "duas",
    title: { en: "Du'as", bn: "দোয়া", ja: "ドゥアー（祈願）", id: "Doa", ar: "الأدعية" },
    books: [
      {
        title: "選集 預言者のドゥアー",
        about: {
          en: "Du'as of the Prophet Muhammad ﷺ, in Arabic with transliteration, the Japanese meaning and the hadith source.",
          bn: "নবী মুহাম্মাদ ﷺ-এর দোয়া, আরবিতে, উচ্চারণ, জাপানি অর্থ ও হাদিসের উৎসসহ।",
          ja: "預言者ムハンマドﷺのドゥアー。アラビア語、ローマ字読み、日本語の意味、ハディースの出典付き。",
          id: "Doa-doa Nabi Muhammad ﷺ dalam bahasa Arab dengan transliterasi, makna bahasa Jepang dan sumber hadisnya.",
          ar: "أدعية النبي ﷺ بالعربية مع النطق بالحروف اللاتينية ومعناها باليابانية ومصدر الحديث.",
        },
        publisher: TOKYO_CAMII,
        url: "https://tokyocamii.org/wp-content/uploads/2026/10/Peygamberimizin-dilinden-Dualar.pdf",
        pdf: true,
      },
      {
        title: "聖クルアーン40のドウア",
        about: {
          en: "40 du'as from the Qur'an, for gratitude, for one's needs and for forgiveness, in Arabic with Japanese meaning.",
          bn: "কুরআন থেকে ৪০টি দোয়া, কৃতজ্ঞতা, প্রার্থনা ও ক্ষমা চাওয়ার জন্য, আরবিতে জাপানি অর্থসহ।",
          ja: "感謝・願い・赦しを求めるクルアーンの40のドゥアー。アラビア語と日本語の意味付き。",
          id: "40 doa dari Al-Qur'an, untuk bersyukur, memohon dan meminta ampun, dalam bahasa Arab dengan makna bahasa Jepang.",
          ar: "٤٠ دعاءً من القرآن الكريم في الشكر والسؤال والاستغفار، بالعربية مع معناها باليابانية.",
        },
        publisher: TOKYO_CAMII,
        url: "https://tokyocamii.org/wp-content/uploads/2026/10/KURANDAN-KIRK-DUA.pdf",
        pdf: true,
      },
    ],
  },
  {
    id: "children",
    title: { en: "For children", bn: "শিশুদের জন্য", ja: "子ども向け", id: "Untuk anak-anak", ar: "للأطفال" },
    books: [
      {
        title: "わたしのすてきな言葉4：アッラーフアクバル",
        about: {
          en: "Picture book: a child learns what \"Allahu Akbar\" means in everyday family life. With activities for parents and children.",
          bn: "ছবির বই: পরিবারের দৈনন্দিন জীবনে একটি শিশু \"আল্লাহু আকবার\"-এর অর্থ শেখে। বাবা-মা ও শিশুর জন্য কার্যকলাপসহ।",
          ja: "絵本：家族との毎日の中で「アッラーフアクバル」の意味を学びます。親子で楽しめるアクティビティ付き。",
          id: "Buku bergambar: seorang anak belajar makna \"Allahu Akbar\" dalam kehidupan keluarga sehari-hari. Dengan kegiatan untuk orang tua dan anak.",
          ar: "كتاب مصوّر: طفل يتعلّم معنى «الله أكبر» في حياته اليومية مع أسرته، مع أنشطة للآباء والأطفال.",
        },
        publisher: DIYANET_TOKYO,
        url: TC_PUBLICATIONS,
        pdf: false,
      },
      {
        title: "わたしのすてきな言葉5：マーシャアッラー",
        about: {
          en: "Picture book: a child learns to say \"Masha'Allah\" when seeing something good. With activities for parents and children.",
          bn: "ছবির বই: ভালো কিছু দেখলে একটি শিশু \"মাশাআল্লাহ\" বলতে শেখে। বাবা-মা ও শিশুর জন্য কার্যকলাপসহ।",
          ja: "絵本：良いことに出会ったとき「マーシャアッラー」と言うことを学びます。親子で楽しめるアクティビティ付き。",
          id: "Buku bergambar: seorang anak belajar mengucapkan \"Masya Allah\" saat melihat hal yang baik. Dengan kegiatan untuk orang tua dan anak.",
          ar: "كتاب مصوّر: طفل يتعلّم أن يقول «ما شاء الله» حين يرى خيرًا، مع أنشطة للآباء والأطفال.",
        },
        publisher: DIYANET_TOKYO,
        url: "https://tokyocamii.org/wp-content/uploads/2026/10/Mashllah.pdf",
        pdf: true,
      },
      {
        title: "わたしのすてきな言葉6：インシャアッラー",
        about: {
          en: "Picture book: a child learns to say \"Insha'Allah\" about plans for the future. With activities for parents and children.",
          bn: "ছবির বই: ভবিষ্যতের পরিকল্পনার কথা বলার সময় একটি শিশু \"ইনশাআল্লাহ\" বলতে শেখে। বাবা-মা ও শিশুর জন্য কার্যকলাপসহ।",
          ja: "絵本：これからの予定を話すとき「インシャアッラー」と言うことを学びます。親子で楽しめるアクティビティ付き。",
          id: "Buku bergambar: seorang anak belajar mengucapkan \"Insya Allah\" saat membicarakan rencana. Dengan kegiatan untuk orang tua dan anak.",
          ar: "كتاب مصوّر: طفل يتعلّم أن يقول «إن شاء الله» حين يتحدث عن خططه، مع أنشطة للآباء والأطفال.",
        },
        publisher: DIYANET_TOKYO,
        url: TC_PUBLICATIONS,
        pdf: false,
      },
    ],
  },
];
