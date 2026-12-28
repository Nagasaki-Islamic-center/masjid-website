import type { Localized } from "@/i18n/LanguageProvider";
import { paradise } from "./paradise";

/*
 * "Learn about Islam" topics.
 * Verses: Arabic (Uthmani) + English (Saheeh International, newer revision) + Indonesian
 * (Kemenag) from quran.com, Arabic cross-checked on alquran.cloud.
 * Hadith: Sahih al-Bukhari / Sahih Muslim only, Arabic from sunnah.com; English is a plain,
 * faithful wording based on sunnah.com.
 * Japanese verse text is word for word from 『クルアーン やさしい和訳』 (from Mohamed's page photos).
 * To add a topic, copy one object and give it a new slug.
 */

export type Evidence = {
  kind: "quran" | "hadith";
  ar: string;
  meaning: Localized;
  ref: Localized;
  link: string;
};

export type Topic = {
  slug: string;
  icon: "book" | "utensils" | "heart" | "baby" | "rings" | "hijab" | "parents" | "elderly" | "paradise";
  title: Localized;
  summary: Localized;
  points: Localized[];
  evidence: Evidence[];
  /** Optional extra sections with their own heading, points and evidence (used by long topics). */
  sections?: { title: Localized; points: Localized[]; evidence?: Evidence[] }[];
  extra?: { title: Localized; items: Localized[] };
};

export const topics: Topic[] = [
  {
    slug: "basics",
    icon: "book",
    title: { en: "The basics of Islam", bn: "ইসলামের মৌলিক বিষয়", ja: "イスラームの基本", id: "Dasar-dasar Islam", ar: "أساسيات الإسلام" },
    summary: {
      en: "What Muslims believe and the five pillars of their worship, in a few minutes.", bn: "মুসলিমরা কী বিশ্বাস করে এবং তাদের ইবাদতের পাঁচটি স্তম্ভ — কয়েক মিনিটে।",
      ja: "ムスリムが信じていることと、五つの柱（基本的な務め）を簡単に紹介します。",
      id: "Apa yang diyakini umat Islam dan lima rukun ibadah mereka, secara singkat.",
      ar: "ما يؤمن به المسلمون وأركان عبادتهم الخمسة باختصار.",
    },
    points: [
      {
        en: "Islam means submitting to the One God, Allah: worshipping Him alone and obeying Him, with love and trust. A Muslim is a person who does this.", bn: "ইসলাম মানে এক আল্লাহর কাছে আত্মসমর্পণ: শুধু তাঁরই ইবাদত করা ও তাঁর আনুগত্য করা, ভালোবাসা ও ভরসার সাথে। যিনি এমন করেন, তিনি মুসলিম।",
        ja: "イスラームとは、唯一の神アッラーだけを崇拝し、愛と信頼をもってかれに従い、身をゆだねることです。そうする人をムスリムと呼びます。",
        id: "Islam berarti berserah diri kepada Allah Yang Esa: menyembah-Nya semata dan menaati-Nya, dengan cinta dan kepercayaan. Muslim adalah orang yang melakukannya.",
        ar: "الإسلام هو الاستسلام لله بالتوحيد والانقياد له بالطاعة، محبةً وثقةً، والمسلم هو من يفعل ذلك.",
      },
      {
        en: "Muslims believe in Allah, His angels, His books, His messengers (including Noah, Abraham, Moses, Jesus and Muhammad, peace be upon them), the Last Day, and Allah's decree.", bn: "মুসলিমরা বিশ্বাস করে আল্লাহ, তাঁর ফেরেশতা, তাঁর কিতাবসমূহ, তাঁর রাসূলগণ (নূহ, ইবরাহিম, মুসা, ঈসা ও মুহাম্মদ — তাঁদের ওপর শান্তি বর্ষিত হোক), শেষ দিবস এবং আল্লাহর তাকদিরে।",
        ja: "ムスリムは、アッラー、天使、啓典、使徒たち（ヌーフ〈ノア〉、イブラーヒーム〈アブラハム〉、ムーサー〈モーセ〉、イーサー〈イエス〉、ムハンマド、彼らに平安あれ）、最後の日、そしてアッラーの定めを信じます。",
        id: "Umat Islam beriman kepada Allah, malaikat-malaikat-Nya, kitab-kitab-Nya, rasul-rasul-Nya (termasuk Nuh, Ibrahim, Musa, Isa, dan Muhammad, semoga keselamatan atas mereka), hari akhir, dan takdir Allah.",
        ar: "يؤمن المسلمون بالله وملائكته وكتبه ورسله (ومنهم نوح وإبراهيم وموسى وعيسى ومحمد عليهم الصلاة والسلام) واليوم الآخر والقدر.",
      },
      {
        en: "The five pillars: the testimony of faith, the five daily prayers, zakat (giving to those in need), fasting in Ramadan, and Hajj (pilgrimage to Makkah) for those who are able.", bn: "পাঁচটি স্তম্ভ: ঈমানের সাক্ষ্য, পাঁচ ওয়াক্ত নামাজ, যাকাত (অভাবীদের দান), রমজানের রোজা, এবং সামর্থ্যবানদের জন্য হজ (মক্কার পবিত্র সফর)।",
        ja: "五つの柱とは、信仰告白、一日五回の礼拝、ザカート（困っている人への施し）、ラマダーン月の断食、そして可能な人のハッジ（マッカ巡礼）です。",
        id: "Lima rukun Islam: syahadat, salat lima waktu, zakat (memberi kepada yang membutuhkan), puasa Ramadan, dan haji ke Makkah bagi yang mampu.",
        ar: "أركان الإسلام: الشهادتان، والصلوات الخمس، والزكاة، وصوم رمضان، والحج لمن استطاع.",
      },
      {
        en: "Islam is a way of life: honesty, kindness to parents and neighbours, mercy to animals and care for the earth are all part of worship.", bn: "ইসলাম একটি জীবনব্যবস্থা: সততা, পিতামাতা ও প্রতিবেশীর প্রতি সদাচরণ, প্রাণীর প্রতি দয়া এবং পৃথিবীর যত্ন — সবই ইবাদতের অংশ।",
        ja: "イスラームは生き方そのものです。正直であること、両親や隣人に親切にすること、動物へのいたわり、地球を大切にすることも、すべて崇拝の一部です。",
        id: "Islam adalah jalan hidup: kejujuran, berbuat baik kepada orang tua dan tetangga, sayang kepada hewan, dan menjaga bumi adalah bagian dari ibadah.",
        ar: "الإسلام منهج حياة: الصدق، والإحسان إلى الوالدين والجيران، والرحمة بالحيوان، والعناية بالأرض، كلها من العبادة.",
      },
    ],
    evidence: [
      {
        kind: "quran",
        ar: "قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ",
        meaning: {
          en: "Say, “He is Allah, [who is] One, Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.”", bn: "বল, ‘তিনিই আল্লাহ্, এক-অদ্বিতীয়, আল্লাহ্ কাহারও মুখাপেক্ষী নন, সকলেই তাঁহার মুখাপেক্ষী; তিনি কাহাকেও জন্ম দেন নাই এবং তাঁহাকেও জন্ম দেওয়া হয় নাই, এবং তাঁহার সমতুল্য কেহই নাই।’",
          ja: "（ムハンマドよ）言いなさい、かれ、アッラーは、唯一な方。アッラーは永遠で、産むこともなければ、産んでもらったわけでもない。かれに対等なものは、何もないのです。",
          id: "Katakanlah (Muhammad), “Dialah Allah, Yang Maha Esa. Allah tempat meminta segala sesuatu. (Allah) tidak beranak dan tidak pula diperanakkan. Dan tidak ada sesuatu yang setara dengan Dia.”",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Ikhlas 112:1–4", bn: "কুরআন, সূরা আল-ইখলাস ১১২:১–৪", ja: "クルアーン 純正章 112:1〜4（『クルアーン やさしい和訳』より）", id: "QS Al-Ikhlas 112:1–4", ar: "سورة الإخلاص ١–٤" },
        link: "https://quran.com/112",
      },
      {
        kind: "hadith",
        ar: "بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ",
        meaning: {
          en: "The Prophet ﷺ said: “Islam is built on five: testifying that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, giving zakat, Hajj, and fasting Ramadan.”", bn: "নবী ﷺ বলেছেন: “ইসলাম পাঁচটি ভিত্তির ওপর প্রতিষ্ঠিত: এই সাক্ষ্য দেওয়া যে আল্লাহ ছাড়া কোনো ইলাহ নেই এবং মুহাম্মদ আল্লাহর রাসূল, নামাজ কায়েম করা, যাকাত দেওয়া, হজ করা এবং রমজানের রোজা রাখা।”",
          ja: "預言者ﷺは言いました。「イスラームは五つの上に建てられている。アッラーの他に神はなく、ムハンマドはアッラーの使徒であると証言すること、礼拝を守ること、ザカートを納めること、ハッジ、そしてラマダーンの断食である。」",
          id: "Nabi ﷺ bersabda: “Islam dibangun di atas lima perkara: bersaksi bahwa tidak ada tuhan selain Allah dan Muhammad adalah utusan Allah, mendirikan salat, menunaikan zakat, haji, dan puasa Ramadan.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 8", bn: "সহিহ বুখারি ৮", ja: "サヒーフ・ブハーリー 8", id: "Shahih al-Bukhari 8", ar: "صحيح البخاري ٨" },
        link: "https://sunnah.com/bukhari:8",
      },
      {
        kind: "hadith",
        ar: "أَنْ تُؤْمِنَ بِاللَّهِ وَمَلاَئِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الآخِرِ وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ",
        meaning: {
          en: "Asked about faith (iman), the Prophet ﷺ said: “That you believe in Allah, His angels, His books, His messengers and the Last Day, and that you believe in the decree, its good and its bad.”", bn: "ঈমান সম্পর্কে জিজ্ঞাসা করা হলে নবী ﷺ বলেন: “তুমি বিশ্বাস করবে আল্লাহ, তাঁর ফেরেশতাগণ, তাঁর কিতাবসমূহ, তাঁর রাসূলগণ ও শেষ দিবসে, এবং বিশ্বাস করবে তাকদিরে — তার ভালো ও মন্দে।”",
          ja: "信仰（イーマーン）について尋ねられた預言者ﷺは言いました。「アッラー、その天使、啓典、使徒たち、最後の日を信じ、そして良いことも悪いことも含めた定めを信じることである。」",
          id: "Ketika ditanya tentang iman, Nabi ﷺ bersabda: “Engkau beriman kepada Allah, malaikat-malaikat-Nya, kitab-kitab-Nya, rasul-rasul-Nya, hari akhir, dan engkau beriman kepada takdir, yang baik maupun yang buruk.”",
          ar: "",
        },
        ref: { en: "Sahih Muslim 8 (the hadith of Jibril)", bn: "সহিহ মুসলিম ৮ (জিবরিলের হাদিস)", ja: "サヒーフ・ムスリム 8（ジブリールのハディース）", id: "Shahih Muslim 8 (hadis Jibril)", ar: "صحيح مسلم ٨ (حديث جبريل)" },
        link: "https://sunnah.com/muslim:8a",
      },
    ],
  },
  paradise,
  {
    slug: "halal-food",
    icon: "utensils",
    title: { en: "Halal and food", bn: "হালাল ও খাবার", ja: "ハラールと食べ物", id: "Halal dan makanan", ar: "الحلال والطعام" },
    summary: {
      en: "What halal means, what Muslims do not eat or drink, and simple tips for food in Japan.", bn: "হালাল মানে কী, মুসলিমরা কী খায় না বা পান করে না, এবং জাপানে খাবার নিয়ে সহজ পরামর্শ।",
      ja: "ハラールの意味、ムスリムが口にしないもの、そして日本での食事のヒント。",
      id: "Arti halal, apa yang tidak dimakan dan diminum umat Islam, dan tips sederhana soal makanan di Jepang.",
      ar: "معنى الحلال، وما لا يأكله المسلمون ولا يشربونه، ونصائح بسيطة للطعام في اليابان.",
    },
    points: [
      {
        en: "Halal means “permitted”, and haram means “not permitted” (Japan Halal Association).", bn: "হালাল মানে “অনুমোদিত”, আর হারাম মানে “অনুমোদিত নয়” (জাপান হালাল অ্যাসোসিয়েশন)।",
        ja: "ハラールとはイスラーム法で許された（合法な）もの、ハラームとは許されていない（非合法な）ものという意味です（日本ハラール協会）。",
        id: "Halal berarti “dibolehkan”, dan haram berarti “tidak dibolehkan” (Japan Halal Association).",
        ar: "الحلال هو المباح، والحرام هو الممنوع.",
      },
      {
        en: "Muslims can eat almost everything: vegetables, fruit, rice, bread, fish and seafood, eggs and milk.", bn: "মুসলিমরা প্রায় সবকিছুই খেতে পারে: সবজি, ফল, ভাত, রুটি, মাছ ও সামুদ্রিক খাবার, ডিম ও দুধ।",
        ja: "ムスリムはほとんどのものを食べられます。野菜、果物、ご飯、パン、魚介類、卵、牛乳などです。",
        id: "Umat Islam boleh makan hampir semua makanan: sayuran, buah, nasi, roti, ikan dan makanan laut, telur, dan susu.",
        ar: "يأكل المسلمون كل شيء تقريبًا: الخضار والفواكه والأرز والخبز والسمك والمأكولات البحرية والبيض والحليب.",
      },
      {
        en: "What Muslims do not eat or drink: pork and anything made from pigs, alcohol, and blood.", bn: "মুসলিমরা যা খায় না বা পান করে না: শূকরের মাংস ও শূকর থেকে তৈরি যেকোনো কিছু, মদ (অ্যালকোহল), এবং রক্ত।",
        ja: "ムスリムが口にしないもの：豚肉と豚から作られたもの、お酒（アルコール）、そして血です。",
        id: "Yang tidak dimakan dan diminum umat Islam: babi dan apa pun yang berasal dari babi, minuman beralkohol, dan darah.",
        ar: "ما لا يأكله المسلمون ولا يشربونه: لحم الخنزير وكل ما يُصنع منه، والخمر، والدم.",
      },
      {
        en: "Meat and chicken: Muslims eat only halal meat and chicken, from animals slaughtered in the name of Allah.", bn: "মাংস ও মুরগি: মুসলিমরা শুধু হালাল মাংস ও মুরগি খায়, যা আল্লাহর নামে জবাই করা হয়েছে।",
        ja: "肉と鶏肉：ムスリムが食べるのはハラールの肉と鶏肉だけです。アッラーの御名を唱えて屠畜された動物のものです。",
        id: "Daging dan ayam: umat Islam hanya makan daging dan ayam yang halal, yaitu yang disembelih dengan menyebut nama Allah.",
        ar: "اللحوم والدجاج: لا يأكل المسلمون إلا اللحم والدجاج الحلال، المذبوح باسم الله.",
      },
    ],
    evidence: [
      {
        kind: "quran",
        ar: "يَـٰٓأَيُّهَا ٱلنَّاسُ كُلُوا۟ مِمَّا فِى ٱلْأَرْضِ حَلَـٰلًا طَيِّبًا وَلَا تَتَّبِعُوا۟ خُطُوَٰتِ ٱلشَّيْطَـٰنِ ۚ إِنَّهُۥ لَكُمْ عَدُوٌّ مُّبِينٌ",
        meaning: {
          en: "“O mankind, eat from whatever is on earth [that is] lawful and good and do not follow the footsteps of Satan. Indeed, he is to you a clear enemy.”", bn: "হে মানবজাতি! পৃথিবীতে যাহা কিছু বৈধ ও পবিত্র খাদ্যবস্তু রহিয়াছে তাহা হইতে তোমরা আহার কর এবং শয়তানের পদাঙ্ক অনুসরণ করিও না, নিশ্চয় সে তোমাদের প্রকাশ্য শত্রু।",
          ja: "人びとよ、地上にあるものの中、合法で良いものを食べなさい。そして悪魔の歩みに従ってはいけません。本当にかれ（悪魔）は、あなた方にとって公然の敵です。",
          id: "“Wahai manusia! Makanlah dari (makanan) yang halal dan baik yang terdapat di bumi, dan janganlah kamu mengikuti langkah-langkah setan. Sungguh, setan itu musuh yang nyata bagimu.”",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Baqarah 2:168", bn: "কুরআন, সূরা আল-বাকারা ২:১৬৮", ja: "クルアーン 雌牛章 2:168（『クルアーン やさしい和訳』より）", id: "QS Al-Baqarah 2:168", ar: "سورة البقرة ١٦٨" },
        link: "https://quran.com/2/168",
      },
      {
        kind: "quran",
        ar: "إِنَّمَا حَرَّمَ عَلَيْكُمُ ٱلْمَيْتَةَ وَٱلدَّمَ وَلَحْمَ ٱلْخِنزِيرِ وَمَآ أُهِلَّ بِهِۦ لِغَيْرِ ٱللَّهِ ۖ فَمَنِ ٱضْطُرَّ غَيْرَ بَاغٍ وَلَا عَادٍ فَلَآ إِثْمَ عَلَيْهِ ۚ إِنَّ ٱللَّهَ غَفُورٌ رَّحِيمٌ",
        meaning: {
          en: "“He has only forbidden to you dead animals, blood, the flesh of swine, and that which has been dedicated to other than Allah. But whoever is forced [by necessity], neither desiring [it] nor transgressing [its limit], there is no sin upon him. Indeed, Allah is Forgiving and Merciful.”", bn: "নিশ্চয় আল্লাহ্ মৃত জন্তু, রক্ত, শূকর-মাংস এবং যাহার উপর আল্লাহ্র নাম ব্যতীত অন্যের নাম উচ্চারিত হইয়াছে তাহা তোমাদের জন্য হারাম করিয়াছেন। কিন্তু যে অনন্যোপায় অথচ নাফরমান কিংবা সীমালংঘনকারী নয় তাহার কোন পাপ হইবে না। নিশ্চয়ই আল্লাহ্ অতি ক্ষমাশীল, পরম দয়ালু।",
          ja: "かれは、あなた方に死肉、血、豚肉、そしてアッラー以外の名を唱えられ（屠畜された）ものだけを禁忌としました。ただし（生存の）必要に迫られ、（また）故意でもなく過剰でもない場合は、罪にはなりません。アッラーはよく赦すお方で、慈愛深いお方なのです。",
          id: "“Sesungguhnya Dia hanya mengharamkan atasmu bangkai, darah, daging babi, dan (daging) hewan yang disembelih dengan (menyebut nama) selain Allah. Tetapi barang siapa terpaksa (memakannya), bukan karena menginginkannya dan tidak (pula) melampaui batas, maka tidak ada dosa baginya. Sungguh, Allah Maha Pengampun, Maha Penyayang.”",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Baqarah 2:173", bn: "কুরআন, সূরা আল-বাকারা ২:১৭৩", ja: "クルアーン 雌牛章 2:173（『クルアーン やさしい和訳』より）", id: "QS Al-Baqarah 2:173", ar: "سورة البقرة ١٧٣" },
        link: "https://quran.com/2/173",
      },
      {
        kind: "hadith",
        ar: "كُلُّ مُسْكِرٍ خَمْرٌ وَكُلُّ مُسْكِرٍ حَرَامٌ",
        meaning: {
          en: "The Prophet ﷺ said: “Every intoxicant is khamr (wine), and every intoxicant is forbidden.”", bn: "নবী ﷺ বলেছেন: “প্রত্যেক নেশাদার বস্তুই খমর (মদ), আর প্রত্যেক নেশাদার বস্তুই হারাম।”",
          ja: "預言者ﷺは言いました。「酔わせるものはすべて酒（ハムル）であり、酔わせるものはすべて禁じられている。」",
          id: "Nabi ﷺ bersabda: “Setiap yang memabukkan adalah khamar, dan setiap yang memabukkan adalah haram.”",
          ar: "",
        },
        ref: { en: "Sahih Muslim 2003", bn: "সহিহ মুসলিম ২০০৩", ja: "サヒーフ・ムスリム 2003", id: "Shahih Muslim 2003", ar: "صحيح مسلم ٢٠٠٣" },
        link: "https://sunnah.com/muslim:2003a",
      },
    ],
    extra: {
      title: {
        en: "Tips for food in Japan (and for hosting Muslim guests)", bn: "জাপানে খাবার নিয়ে পরামর্শ (এবং মুসলিম অতিথি আপ্যায়নের জন্য)",
        ja: "日本での食事のヒント（ムスリムのお客様をおもてなしする方へ）",
        id: "Tips makanan di Jepang (dan untuk menjamu tamu Muslim)",
        ar: "نصائح للطعام في اليابان (ولاستضافة ضيوف مسلمين)",
      },
      items: [
        {
          en: "On labels, check for pork words: 豚肉, ポーク, ポークエキス, ラード (lard), and ゼラチン (gelatin, often from pigs).", bn: "লেবেলে শূকরের শব্দগুলো দেখুন: 豚肉, ポーク, ポークエキス, ラード (লার্ড, শূকরের চর্বি) এবং ゼラチン (জেলাটিন, প্রায়ই শূকর থেকে)।",
          ja: "原材料表示で、豚肉・ポーク・ポークエキス・ラード・ゼラチン（豚由来が多い）を確認しましょう。",
          id: "Pada label, periksa kata-kata babi: 豚肉, ポーク, ポークエキス, ラード (lemak babi), dan ゼラチン (gelatin, sering dari babi).",
          ar: "اقرأ المكوّنات وابحث عن كلمات الخنزير: 豚肉 و ポーク و ポークエキス و ラード (دهن الخنزير) و ゼラチン (جيلاتين، وكثيرًا ما يكون من الخنزير).",
        },
        {
          en: "Many Japanese seasonings contain alcohol: 酒, 料理酒, みりん (mirin) and 洋酒. Please leave them out when cooking for Muslim guests, or ask first.", bn: "অনেক জাপানি মসলায় অ্যালকোহল থাকে: 酒, 料理酒, みりん (মিরিন) ও 洋酒। মুসলিম অতিথিদের জন্য রান্নায় এগুলো ব্যবহার করবেন না, অথবা আগে জিজ্ঞাসা করুন।",
          ja: "日本の調味料には、酒・料理酒・みりん・洋酒などアルコールを含むものが多くあります。ムスリムのための料理には使わないか、事前に確認してください。",
          id: "Banyak bumbu Jepang mengandung alkohol: 酒, 料理酒, みりん (mirin), dan 洋酒. Mohon jangan memakainya dalam masakan untuk tamu Muslim, atau tanyakan dulu.",
          ar: "كثير من المنكّهات اليابانية فيها كحول: 酒 و 料理酒 و みりん (ميرين) و 洋酒، فلا تستعملها في طعام الضيوف المسلمين، أو اسأل قبل ذلك.",
        },
        {
          en: "Safe and easy choices for guests: fish and seafood, vegetables, rice, tofu, fruit, and drinks without alcohol. Showing the ingredient label is always appreciated.", bn: "অতিথিদের জন্য নিরাপদ ও সহজ খাবার: মাছ ও সামুদ্রিক খাবার, সবজি, ভাত, তোফু, ফল এবং অ্যালকোহলমুক্ত পানীয়। উপাদানের লেবেল দেখালে সবাই খুশি হয়।",
          ja: "おもてなしに安心な料理：魚介類、野菜、ご飯、豆腐、果物、ノンアルコールの飲み物。原材料表示を見せていただけると、とても喜ばれます。",
          id: "Pilihan aman dan mudah untuk tamu: ikan dan makanan laut, sayuran, nasi, tahu, buah, dan minuman tanpa alkohol. Menunjukkan label bahan selalu dihargai.",
          ar: "خيارات آمنة وسهلة للضيوف: السمك والمأكولات البحرية والخضار والأرز والتوفو والفواكه والمشروبات الخالية من الكحول. وإظهار قائمة المكوّنات أمر يُقدَّر دائمًا.",
        },
      ],
    },
  },
  {
    slug: "women",
    icon: "heart",
    title: { en: "Women in Islam", bn: "ইসলামে নারী", ja: "イスラームにおける女性", id: "Perempuan dalam Islam", ar: "المرأة في الإسلام" },
    summary: {
      en: "Equal in faith and reward, honoured as mothers, wives and daughters.", bn: "ঈমান ও প্রতিদানে সমান, মা, স্ত্রী ও কন্যা হিসেবে সম্মানিত।",
      ja: "信仰と報奨において平等であり、母・妻・娘として大切にされる存在です。",
      id: "Setara dalam iman dan pahala, dimuliakan sebagai ibu, istri, dan anak perempuan.",
      ar: "مساوية للرجل في الإيمان والجزاء، مكرّمة أمًّا وزوجةً وبنتًا.",
    },
    points: [
      {
        en: "Men and women are equal before Allah in human dignity and in reward: each will be rewarded for their own faith and good deeds.", bn: "নারী ও পুরুষ আল্লাহর কাছে মানবিক মর্যাদা ও প্রতিদানে সমান: প্রত্যেকে নিজ নিজ ঈমান ও সৎকর্মের প্রতিদান পাবে।",
        ja: "男性と女性は、人としての尊さと報奨において、アッラーの前で平等です。それぞれが自分の信仰と善い行いに対して報われます。",
        id: "Laki-laki dan perempuan setara di hadapan Allah dalam kemuliaan dan pahala: masing-masing diberi balasan atas iman dan amal baiknya.",
        ar: "الرجل والمرأة سواء عند الله في الكرامة والجزاء، وكلٌّ يُجزى بإيمانه وعمله الصالح.",
      },
      {
        en: "The mother has a very high place: the Prophet ﷺ named her three times before the father as the person most deserving of good treatment.", bn: "মায়ের মর্যাদা অনেক উঁচু: সদাচরণের সবচেয়ে বেশি হকদার হিসেবে নবী ﷺ বাবার আগে তিনবার মায়ের কথা বলেছেন।",
        ja: "母親はとても高い位置にあります。預言者ﷺは、最も大切に接すべき人として、父親より先に三度、母親の名を挙げました。",
        id: "Ibu memiliki kedudukan yang sangat tinggi: Nabi ﷺ menyebutnya tiga kali sebelum ayah sebagai orang yang paling berhak diperlakukan dengan baik.",
        ar: "للأم مكانة عظيمة؛ فقد ذكرها النبي ﷺ ثلاث مرات قبل الأب بوصفها أحق الناس بحسن الصحبة.",
      },
      {
        en: "Husbands are commanded to live with their wives in kindness, and the Prophet ﷺ urged everyone to treat women well.", bn: "স্বামীদের নির্দেশ দেওয়া হয়েছে স্ত্রীদের সাথে সদ্ভাবে জীবনযাপন করতে, আর নবী ﷺ সবাইকে নারীদের প্রতি সদাচরণের উপদেশ দিয়েছেন।",
        ja: "夫は妻とやさしく暮らすよう命じられており、預言者ﷺは女性を大切にするよう人々に勧めました。",
        id: "Para suami diperintahkan bergaul dengan istri mereka secara baik, dan Nabi ﷺ berpesan agar semua orang memperlakukan perempuan dengan baik.",
        ar: "أُمر الأزواج بمعاشرة زوجاتهم بالمعروف، وأوصى النبي ﷺ بالنساء خيرًا.",
      },
      {
        en: "A woman's consent is needed for her marriage, and her bridal gift (mahr) belongs to her. Modesty in dress and behaviour is asked of both men and women (Qur'an 24:30–31).", bn: "বিয়েতে নারীর সম্মতি প্রয়োজন, এবং তার মোহর তারই প্রাপ্য। পোশাক ও আচরণে শালীনতা নারী-পুরুষ উভয়ের কাছেই চাওয়া হয়েছে (কুরআন ২৪:৩০–৩১)।",
        ja: "女性の結婚には本人の同意が必要で、婚資（マフル）は女性本人のものです。服装や振る舞いの慎みは、男性にも女性にも求められています（クルアーン 24:30〜31）。",
        id: "Persetujuan perempuan diperlukan untuk pernikahannya, dan maharnya adalah miliknya. Kesopanan dalam pakaian dan perilaku diminta dari laki-laki maupun perempuan (QS 24:30–31).",
        ar: "لا تُزوَّج المرأة إلا برضاها، ومهرها حقٌّ خالص لها. والحشمة في اللباس والسلوك مطلوبة من الرجال والنساء جميعًا (النور: ٣٠–٣١).",
      },
    ],
    evidence: [
      {
        kind: "quran",
        ar: "مَنْ عَمِلَ صَـٰلِحًا مِّن ذَكَرٍ أَوْ أُنثَىٰ وَهُوَ مُؤْمِنٌ فَلَنُحْيِيَنَّهُۥ حَيَوٰةً طَيِّبَةً ۖ وَلَنَجْزِيَنَّهُمْ أَجْرَهُم بِأَحْسَنِ مَا كَانُوا۟ يَعْمَلُونَ",
        meaning: {
          en: "“Whoever does righteousness, whether male or female, while he is a believer - We will surely cause him to live a good life, and We will surely give them their reward [in the Hereafter] according to the best of what they used to do.”", bn: "মু'মিন হইয়া পুরুষ ও নারীর মধ্যে যে কেউ সৎকর্ম করিবে তাহাকে আমি নিশ্চয়ই পবিত্র জীবন দান করিব এবং তাহাদেরকে তাহাদের কর্মের শ্রেষ্ঠ পুরস্কার দান করিব।",
          ja: "誰でも善行の信者ならば、男でも女でも、われらは善い生活を与えます。われらは、かれらがしてきた最も優れた行ないによって報奨を与えます。",
          id: "“Barangsiapa mengerjakan kebajikan, baik laki-laki maupun perempuan dalam keadaan beriman, maka pasti akan Kami berikan kepadanya kehidupan yang baik dan akan Kami beri balasan dengan pahala yang lebih baik dari apa yang telah mereka kerjakan.”",
          ar: "",
        },
        ref: { en: "Qur'an, An-Nahl 16:97", bn: "কুরআন, সূরা আন-নাহল ১৬:৯৭", ja: "クルアーン 蜜蜂章 16:97（『クルアーン やさしい和訳』より）", id: "QS An-Nahl 16:97", ar: "سورة النحل ٩٧" },
        link: "https://quran.com/16/97",
      },
      {
        kind: "hadith",
        ar: "يَا رَسُولَ اللَّهِ مَنْ أَحَقُّ بِحُسْنِ صَحَابَتِي؟ قَالَ: «أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «ثُمَّ أَبُوكَ»",
        meaning: {
          en: "A man asked: “O Messenger of Allah, who most deserves my good companionship?” He ﷺ said: “Your mother.” He asked: “Then who?” He said: “Your mother.” He asked: “Then who?” He said: “Your mother.” He asked: “Then who?” He said: “Then your father.”", bn: "এক ব্যক্তি জিজ্ঞাসা করলেন: “হে আল্লাহর রাসূল, আমার সদাচরণের সবচেয়ে বেশি হকদার কে?” তিনি ﷺ বললেন: “তোমার মা।” তিনি জিজ্ঞাসা করলেন: “তারপর কে?” তিনি বললেন: “তোমার মা।” তিনি জিজ্ঞাসা করলেন: “তারপর কে?” তিনি বললেন: “তোমার মা।” তিনি জিজ্ঞাসা করলেন: “তারপর কে?” তিনি বললেন: “তারপর তোমার বাবা।”",
          ja: "ある人が尋ねました。「アッラーの使徒よ、私が最も大切に接すべき人は誰ですか。」預言者ﷺは「あなたの母です」と答えました。「その次は。」「あなたの母です。」「その次は。」「あなたの母です。」「その次は。」「それからあなたの父です。」",
          id: "Seorang laki-laki bertanya: “Wahai Rasulullah, siapa yang paling berhak aku perlakukan dengan baik?” Beliau ﷺ menjawab: “Ibumu.” Ia bertanya: “Lalu siapa?” Beliau menjawab: “Ibumu.” Ia bertanya: “Lalu siapa?” Beliau menjawab: “Ibumu.” Ia bertanya: “Lalu siapa?” Beliau menjawab: “Kemudian ayahmu.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 5971", bn: "সহিহ বুখারি ৫৯৭১", ja: "サヒーフ・ブハーリー 5971", id: "Shahih al-Bukhari 5971", ar: "صحيح البخاري ٥٩٧١" },
        link: "https://sunnah.com/bukhari:5971",
      },
      {
        kind: "quran",
        ar: "وَعَاشِرُوهُنَّ بِٱلْمَعْرُوفِ",
        meaning: {
          en: "“...And live with them in kindness...”", bn: "“...তাহাদের সঙ্গে সৎভাবে জীবন যাপন করিবে...”",
          ja: "“……適正にかの女たちと暮らしなさい……”",
          id: "“...Dan bergaullah dengan mereka menurut cara yang patut...”",
          ar: "",
        },
        ref: { en: "Qur'an, An-Nisa' 4:19 (part)", bn: "কুরআন, সূরা আন-নিসা ৪:১৯ (অংশ)", ja: "クルアーン 女性章 4:19（一部）（『クルアーン やさしい和訳』より）", id: "QS An-Nisa' 4:19 (sebagian)", ar: "سورة النساء ١٩ (جزء)" },
        link: "https://quran.com/4/19",
      },
      {
        kind: "hadith",
        ar: "اسْتَوْصُوا بِالنِّسَاءِ",
        meaning: {
          en: "The Prophet ﷺ said: “Treat women well.” (He began and ended his words with this advice.)", bn: "নবী ﷺ বলেছেন: “নারীদের প্রতি সদাচরণ করো।” (তিনি এই উপদেশ দিয়ে তাঁর কথা শুরু ও শেষ করেছিলেন।)",
          ja: "預言者ﷺは言いました。「女性を大切にしなさい。」（預言者ﷺはこの言葉でお話を始め、この言葉で締めくくりました。）",
          id: "Nabi ﷺ bersabda: “Berbuat baiklah kepada perempuan.” (Beliau memulai dan menutup sabdanya dengan pesan ini.)",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 3331", bn: "সহিহ বুখারি ৩৩৩১", ja: "サヒーフ・ブハーリー 3331", id: "Shahih al-Bukhari 3331", ar: "صحيح البخاري ٣٣٣١" },
        link: "https://sunnah.com/bukhari:3331",
      },
    ],
  },
  {
    slug: "children",
    icon: "baby",
    title: { en: "Children in Islam", bn: "ইসলামে শিশু", ja: "イスラームにおける子ども", id: "Anak dalam Islam", ar: "الطفل في الإسلام" },
    summary: {
      en: "Children are a gift and a trust: they deserve mercy, fairness and a good upbringing.", bn: "শিশুরা আল্লাহর দান ও আমানত: তারা দয়া, ন্যায্যতা ও উত্তম প্রতিপালনের হকদার।",
      ja: "子どもはアッラーからの贈り物であり、預かりものです。慈しみ、公平さ、良い教育を受ける権利があります。",
      id: "Anak adalah anugerah dan amanah: mereka berhak mendapat kasih sayang, keadilan, dan pendidikan yang baik.",
      ar: "الأبناء نعمة وأمانة، لهم حق الرحمة والعدل وحسن التربية.",
    },
    points: [
      {
        en: "Children are a joy and a beauty of this life, and a trust from Allah that parents will be asked about.", bn: "শিশুরা দুনিয়ার জীবনের আনন্দ ও সৌন্দর্য, এবং আল্লাহর পক্ষ থেকে এক আমানত, যে সম্পর্কে পিতামাতাকে জিজ্ঞাসা করা হবে।",
        ja: "子どもはこの世の喜びであり飾りです。そして、親が責任を問われる、アッラーからの預かりものでもあります。",
        id: "Anak adalah kebahagiaan dan perhiasan hidup dunia, sekaligus amanah dari Allah yang akan ditanyakan kepada orang tua.",
        ar: "الأبناء زينة الحياة الدنيا وبهجتها، وأمانة من الله يُسأل عنها الوالدان.",
      },
      {
        en: "Mercy and affection are part of faith: the Prophet ﷺ kissed and played with his grandchildren.", bn: "দয়া ও স্নেহ ঈমানের অংশ: নবী ﷺ তাঁর নাতিদের চুমু খেতেন ও তাদের সাথে খেলতেন।",
        ja: "慈しみと愛情は信仰の一部です。預言者ﷺは孫たちにキスをし、一緒に遊びました。",
        id: "Kasih sayang adalah bagian dari iman: Nabi ﷺ mencium dan bermain dengan cucu-cucunya.",
        ar: "الرحمة والحنان من الإيمان؛ فقد كان النبي ﷺ يقبّل أحفاده ويلاعبهم.",
      },
      {
        en: "Parents must be fair between their children, sons and daughters alike.", bn: "পিতামাতাকে ছেলে-মেয়ে সব সন্তানের মধ্যে ন্যায্য আচরণ করতে হবে।",
        ja: "親は、息子にも娘にも、子どもたちを公平に扱わなければなりません。",
        id: "Orang tua wajib adil di antara anak-anaknya, baik laki-laki maupun perempuan.",
        ar: "يجب على الوالدين العدل بين الأبناء، ذكورًا وإناثًا.",
      },
      {
        en: "A good upbringing — teaching children faith, good manners and kindness — is one of the best things parents can give. Our Saturday children's classes help with this.", bn: "উত্তম প্রতিপালন — সন্তানদের ঈমান, আদব ও দয়া শেখানো — পিতামাতার দেওয়া সবচেয়ে ভালো উপহারগুলোর একটি। আমাদের শনিবারের শিশুদের ক্লাস এতে সাহায্য করে।",
        ja: "信仰、礼儀、思いやりを教える良い子育ては、親が与えられる最良のものの一つです。土曜日の子どもクラスもその手助けをしています。",
        id: "Pendidikan yang baik — mengajarkan iman, adab, dan kebaikan — adalah salah satu pemberian terbaik orang tua. Kelas anak-anak kami setiap Sabtu membantu hal ini.",
        ar: "حسن التربية بتعليم الأبناء الإيمان والأدب والرحمة من أفضل ما يقدّمه الوالدان، ودروس الأطفال يوم السبت تعين على ذلك.",
      },
    ],
    evidence: [
      {
        kind: "quran",
        ar: "ٱلْمَالُ وَٱلْبَنُونَ زِينَةُ ٱلْحَيَوٰةِ ٱلدُّنْيَا ۖ وَٱلْبَـٰقِيَـٰتُ ٱلصَّـٰلِحَـٰتُ خَيْرٌ عِندَ رَبِّكَ ثَوَابًا وَخَيْرٌ أَمَلًا",
        meaning: {
          en: "“Wealth and children are [but] adornment of the worldly life. But the enduring good deeds are better to your Lord for reward and better for [one's] hope.”", bn: "ধনৈশ্বর্য ও সন্তান-সন্ততি পার্থিব জীবনের শোভা; এবং স্থায়ী সৎকর্ম তোমার প্রতিপালকের নিকট পুরস্কার প্রাপ্তির জন্য শ্রেষ্ঠ এবং কাঙ্ক্ষিত হিসাবেও উৎকৃষ্ট।",
          ja: "富と子供は、この世の生活の虚飾です。でも永遠に残る善行は、あなたの主の御元では、最善の報奨となり、また最善の希望となるのです。",
          id: "“Harta dan anak-anak adalah perhiasan kehidupan dunia tetapi amal kebajikan yang terus menerus adalah lebih baik pahalanya di sisi Tuhanmu serta lebih baik untuk menjadi harapan.”",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Kahf 18:46", bn: "কুরআন, সূরা আল-কাহফ ১৮:৪৬", ja: "クルアーン 洞窟章 18:46（『クルアーン やさしい和訳』より）", id: "QS Al-Kahf 18:46", ar: "سورة الكهف ٤٦" },
        link: "https://quran.com/18/46",
      },
      {
        kind: "hadith",
        ar: "قَبَّلَ رَسُولُ اللَّهِ صلى الله عليه وسلم الْحَسَنَ بْنَ عَلِيٍّ ... فَقَالَ الأَقْرَعُ: إِنَّ لِي عَشَرَةً مِنَ الْوَلَدِ مَا قَبَّلْتُ مِنْهُمْ أَحَدًا. فَنَظَرَ إِلَيْهِ رَسُولُ اللَّهِ صلى الله عليه وسلم ثُمَّ قَالَ: «مَنْ لاَ يَرْحَمُ لاَ يُرْحَمُ»",
        meaning: {
          en: "The Prophet ﷺ kissed his grandson al-Hasan. Al-Aqra' said: “I have ten children and I have never kissed any of them.” The Prophet ﷺ looked at him and said: “Whoever does not show mercy will not be shown mercy.”", bn: "নবী ﷺ তাঁর নাতি হাসানকে চুমু খেলেন। আকরা বললেন: “আমার দশটি সন্তান আছে, আমি তাদের কাউকে কখনো চুমু খাইনি।” নবী ﷺ তার দিকে তাকিয়ে বললেন: “যে দয়া করে না, তাকে দয়া করা হয় না।”",
          ja: "預言者ﷺが孫のハサンにキスをすると、アクラウが言いました。「私には十人の子どもがいるが、一人にもキスをしたことがない。」預言者ﷺは彼を見て言いました。「慈しまない者は、慈しまれない。」",
          id: "Nabi ﷺ mencium cucunya, al-Hasan. Al-Aqra' berkata: “Aku punya sepuluh anak dan tidak pernah mencium seorang pun dari mereka.” Nabi ﷺ memandangnya lalu bersabda: “Siapa yang tidak menyayangi, tidak akan disayangi.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 5997", bn: "সহিহ বুখারি ৫৯৯৭", ja: "サヒーフ・ブハーリー 5997", id: "Shahih al-Bukhari 5997", ar: "صحيح البخاري ٥٩٩٧" },
        link: "https://sunnah.com/bukhari:5997",
      },
      {
        kind: "hadith",
        ar: "فَاتَّقُوا اللَّهَ، وَاعْدِلُوا بَيْنَ أَوْلاَدِكُمْ",
        meaning: {
          en: "The Prophet ﷺ said: “Fear Allah, and be fair between your children.”", bn: "নবী ﷺ বলেছেন: “আল্লাহকে ভয় করো এবং তোমাদের সন্তানদের মধ্যে ন্যায্য আচরণ করো।”",
          ja: "預言者ﷺは言いました。「アッラーを畏れ、子どもたちの間で公平にしなさい。」",
          id: "Nabi ﷺ bersabda: “Bertakwalah kepada Allah dan berlaku adillah di antara anak-anakmu.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 2587", bn: "সহিহ বুখারি ২৫৮৭", ja: "サヒーフ・ブハーリー 2587", id: "Shahih al-Bukhari 2587", ar: "صحيح البخاري ٢٥٨٧" },
        link: "https://sunnah.com/bukhari:2587",
      },
      {
        kind: "quran",
        ar: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ قُوٓا۟ أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًا",
        meaning: {
          en: "“O you who have believed, protect yourselves and your families from a Fire...”", bn: "“হে মু'মিনগণ! তোমরা নিজেদেরকে এবং তোমাদের পরিবার-পরিজনকে রক্ষা কর দোযখ হইতে...”",
          ja: "“信仰する人たちよ、人間と石を燃料とする（地獄の）火からあなた方自身とその家族を守りなさい……”",
          id: "“Wahai orang-orang yang beriman! Peliharalah dirimu dan keluargamu dari api neraka...”",
          ar: "",
        },
        ref: { en: "Qur'an, At-Tahrim 66:6 (part)", bn: "কুরআন, সূরা আত-তাহরিম ৬৬:৬ (অংশ)", ja: "クルアーン 禁止章 66:6（一部）（『クルアーン やさしい和訳』より）", id: "QS At-Tahrim 66:6 (sebagian)", ar: "سورة التحريم ٦ (جزء)" },
        link: "https://quran.com/66/6",
      },
    ],
  },
  {
    slug: "marriage",
    icon: "rings",
    title: { en: "Marriage in Islam", bn: "ইসলামে বিয়ে", ja: "イスラームにおける結婚", id: "Pernikahan dalam Islam", ar: "الزواج في الإسلام" },
    summary: {
      en: "A bond of tranquility, love and mercy, built on consent, good character and kindness.", bn: "প্রশান্তি, ভালোবাসা ও দয়ার বন্ধন, যা সম্মতি, উত্তম চরিত্র ও সদাচরণের ওপর গড়ে ওঠে।",
      ja: "同意・良い人格・思いやりの上に築かれる、安らぎと愛と慈しみの絆です。",
      id: "Ikatan ketenangan, cinta, dan kasih sayang, dibangun di atas persetujuan, akhlak yang baik, dan kebaikan.",
      ar: "رباط سكينة ومودة ورحمة، يقوم على الرضا وحسن الخلق والمعاملة بالمعروف.",
    },
    points: [
      {
        en: "Allah made marriage a source of peace, love and mercy between husband and wife.", bn: "আল্লাহ বিয়েকে স্বামী-স্ত্রীর মধ্যে প্রশান্তি, ভালোবাসা ও দয়ার উৎস বানিয়েছেন।",
        ja: "アッラーは結婚を、夫と妻の間の安らぎ、愛、慈しみの源とされました。",
        id: "Allah menjadikan pernikahan sebagai sumber ketenangan, cinta, dan kasih sayang antara suami dan istri.",
        ar: "جعل الله الزواج سكنًا ومودةً ورحمةً بين الزوجين.",
      },
      {
        en: "Marriage needs the woman's consent: the Prophet ﷺ said she must be asked.", bn: "বিয়েতে নারীর সম্মতি প্রয়োজন: নবী ﷺ বলেছেন, তার অনুমতি নিতে হবে।",
        ja: "結婚には女性本人の同意が必要です。預言者ﷺは、本人に尋ねなければならないと言いました。",
        id: "Pernikahan memerlukan persetujuan perempuan: Nabi ﷺ bersabda bahwa ia harus dimintai izin.",
        ar: "لا بد في الزواج من رضا المرأة، فقد أمر النبي ﷺ باستئذانها.",
      },
      {
        en: "The husband gives his wife a bridal gift (mahr) as a sign of respect; it is hers alone.", bn: "স্বামী সম্মানের নিদর্শন হিসেবে স্ত্রীকে মোহর দেন; এটি শুধু স্ত্রীরই প্রাপ্য।",
        ja: "夫は敬意のしるしとして妻に婚資（マフル）を贈ります。それは妻だけのものです。",
        id: "Suami memberikan mahar kepada istri sebagai tanda penghormatan; mahar itu sepenuhnya milik istri.",
        ar: "يقدّم الزوج لزوجته المهر إكرامًا لها، وهو حقٌّ خالص لها.",
      },
      {
        en: "Choose a spouse for faith and good character. At home, the Prophet ﷺ helped his family with the housework.", bn: "দ্বীনদারি ও উত্তম চরিত্র দেখে জীবনসঙ্গী বেছে নিন। ঘরে নবী ﷺ তাঁর পরিবারের কাজে সাহায্য করতেন।",
        ja: "結婚相手は信仰と人柄で選びましょう。預言者ﷺは家では家事を手伝い、家族に尽くしていました。",
        id: "Pilihlah pasangan karena agama dan akhlaknya. Di rumah, Nabi ﷺ membantu pekerjaan rumah keluarganya.",
        ar: "اختر شريك حياتك لدينه وخلقه، وكان النبي ﷺ يعين أهله في عمل البيت.",
      },
    ],
    evidence: [
      {
        kind: "quran",
        ar: "وَمِنْ ءَايَـٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِى ذَٰلِكَ لَـَٔايَـٰتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
        meaning: {
          en: "“And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.”", bn: "আর তাঁহার নিদর্শনাবলীর মধ্যে রহিয়াছে যে, তিনি তোমাদের জন্য তোমাদের মধ্য হইতে সৃষ্টি করিয়াছেন তোমাদের সংগিনীদেরকে যাহাতে তোমরা উহাদের নিকট শান্তি পাও এবং তোমাদের মধ্যে পারস্পরিক ভালবাসা ও দয়া সৃষ্টি করিয়াছেন। চিন্তাশীল সম্প্রদায়ের জন্য ইহাতে অবশ্যই বহু নিদর্শন রহিয়াছে।",
          ja: "また、かれの印の一つは、かれがあなた方のために、あなた方自身から配偶者を創ったことです。あなた方がかの女の元で静穏を得られるように。そして、かれはあなた方の間に愛と慈しみの心をもうけました。確かに、その中には熟考する人びとへの印があるのです。",
          id: "“Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan diantaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.”",
          ar: "",
        },
        ref: { en: "Qur'an, Ar-Rum 30:21", bn: "কুরআন, সূরা আর-রুম ৩০:২১", ja: "クルアーン ビザンチン章 30:21（『クルアーン やさしい和訳』より）", id: "QS Ar-Rum 30:21", ar: "سورة الروم ٢١" },
        link: "https://quran.com/30/21",
      },
      {
        kind: "hadith",
        ar: "لاَ تُنْكَحُ الأَيِّمُ حَتَّى تُسْتَأْمَرَ، وَلاَ تُنْكَحُ الْبِكْرُ حَتَّى تُسْتَأْذَنَ",
        meaning: {
          en: "The Prophet ﷺ said: “A previously married woman is not to be married until she is consulted, and a woman who has never married is not to be married until her permission is asked.”", bn: "নবী ﷺ বলেছেন: “পূর্বে বিবাহিতা নারীকে তার পরামর্শ ছাড়া বিয়ে দেওয়া যাবে না, আর কুমারী নারীকে তার অনুমতি ছাড়া বিয়ে দেওয়া যাবে না।”",
          ja: "預言者ﷺは言いました。「結婚歴のある女性は本人に相談するまで、結婚したことのない女性は本人の許しを得るまで、結婚させてはならない。」",
          id: "Nabi ﷺ bersabda: “Seorang janda tidak boleh dinikahkan sampai ia dimintai pendapat, dan seorang gadis tidak boleh dinikahkan sampai dimintai izinnya.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 5136", bn: "সহিহ বুখারি ৫১৩৬", ja: "サヒーフ・ブハーリー 5136", id: "Shahih al-Bukhari 5136", ar: "صحيح البخاري ٥١٣٦" },
        link: "https://sunnah.com/bukhari:5136",
      },
      {
        kind: "quran",
        ar: "وَءَاتُوا۟ ٱلنِّسَآءَ صَدُقَـٰتِهِنَّ نِحْلَةً ۚ فَإِن طِبْنَ لَكُمْ عَن شَىْءٍ مِّنْهُ نَفْسًا فَكُلُوهُ هَنِيٓـًٔا مَّرِيٓـًٔا",
        meaning: {
          en: "“And give the women [upon marriage] their [bridal] gifts graciously. But if they give up willingly to you anything of it, then take it in satisfaction and ease.”", bn: "আর তোমরা নারীদেরকে তাহাদের মাহ্র স্বতঃপ্রবৃত্ত হইয়া প্রদান করিবে; সন্তুষ্টচিত্তে তাহারা মাহরের কিয়দংশ ছাড়িয়া দিলে তোমরা তাহা স্বচ্ছন্দে ভোগ করিবে।",
          ja: "そして（結婚相手の）女性には、かの女たちの結納品を気前よく与えなさい。でも、もし、かの女らがそのいくらかを快くあなた方に戻すなら、気兼ねなく受け入れなさい。",
          id: "“Dan berikanlah maskawin (mahar) kepada perempuan (yang kamu nikahi) sebagai pemberian yang penuh kerelaan. Kemudian, jika mereka menyerahkan kepada kamu sebagian dari (maskawin) itu dengan senang hati, maka terimalah dan nikmatillah pemberian itu dengan senang hati.”",
          ar: "",
        },
        ref: { en: "Qur'an, An-Nisa' 4:4", bn: "কুরআন, সূরা আন-নিসা ৪:৪", ja: "クルアーン 女性章 4:4（『クルアーン やさしい和訳』より）", id: "QS An-Nisa' 4:4", ar: "سورة النساء ٤" },
        link: "https://quran.com/4/4",
      },
      {
        kind: "hadith",
        ar: "تُنْكَحُ الْمَرْأَةُ لأَرْبَعٍ: لِمَالِهَا وَلِحَسَبِهَا وَجَمَالِهَا وَلِدِينِهَا، فَاظْفَرْ بِذَاتِ الدِّينِ تَرِبَتْ يَدَاكَ",
        meaning: {
          en: "The Prophet ﷺ said: “A woman is married for four things: her wealth, her family, her beauty and her religion. So be sure to choose the one with religion.”", bn: "নবী ﷺ বলেছেন: “চারটি কারণে নারীকে বিয়ে করা হয়: তার সম্পদ, তার বংশ, তার সৌন্দর্য ও তার দ্বীন। তাই দ্বীনদারকেই বেছে নাও।”",
          ja: "預言者ﷺは言いました。「女性は四つのことで妻に選ばれる。財産、家柄、美しさ、そして信仰である。だから、必ず信仰のある人を選びなさい。」",
          id: "Nabi ﷺ bersabda: “Perempuan dinikahi karena empat hal: hartanya, keturunannya, kecantikannya, dan agamanya. Maka utamakanlah yang beragama.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 5090", bn: "সহিহ বুখারি ৫০৯০", ja: "サヒーフ・ブハーリー 5090", id: "Shahih al-Bukhari 5090", ar: "صحيح البخاري ٥٠٩٠" },
        link: "https://sunnah.com/bukhari:5090",
      },
      {
        kind: "hadith",
        ar: "كَانَ يَكُونُ فِي مِهْنَةِ أَهْلِهِ ... فَإِذَا حَضَرَتِ الصَّلاَةُ خَرَجَ إِلَى الصَّلاَةِ",
        meaning: {
          en: "'A'ishah was asked what the Prophet ﷺ did at home. She said: “He used to help his family with their work, and when the time for prayer came, he went out to pray.”", bn: "আয়েশা (রা.)-কে জিজ্ঞাসা করা হলো, নবী ﷺ ঘরে কী করতেন। তিনি বললেন: “তিনি পরিবারের কাজে সাহায্য করতেন, আর নামাজের সময় হলে নামাজের জন্য বেরিয়ে যেতেন।”",
          ja: "アーイシャは、預言者ﷺが家で何をしていたかと尋ねられ、こう答えました。「家族の仕事を手伝っていました。そして礼拝の時間になると、礼拝に出かけました。」",
          id: "'Aisyah ditanya apa yang dilakukan Nabi ﷺ di rumah. Ia menjawab: “Beliau biasa membantu pekerjaan keluarganya, dan bila tiba waktu salat, beliau keluar untuk salat.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 676", bn: "সহিহ বুখারি ৬৭৬", ja: "サヒーフ・ブハーリー 676", id: "Shahih al-Bukhari 676", ar: "صحيح البخاري ٦٧٦" },
        link: "https://sunnah.com/bukhari:676",
      },
    ],
  },
  {
    slug: "hijab",
    icon: "hijab",
    title: { en: "Hijab and modesty", bn: "হিজাব ও শালীনতা", ja: "ヒジャーブと慎み", id: "Hijab dan rasa malu", ar: "الحجاب والحياء" },
    summary: {
      en: "Why Muslim women cover their hair, and why modesty is asked of men too.", bn: "মুসলিম নারীরা কেন চুল ঢাকেন, এবং কেন পুরুষদের কাছেও শালীনতা চাওয়া হয়েছে।",
      ja: "ムスリム女性が髪を覆う理由と、男性にも慎みが求められていることについて。",
      id: "Mengapa perempuan Muslim menutup rambutnya, dan mengapa laki-laki juga diminta menjaga diri.",
      ar: "لماذا تغطي المرأة المسلمة شعرها، ولماذا يُطلب الحياء من الرجال أيضًا.",
    },
    points: [
      {
        en: "Hijab means “covering”. A Muslim woman covers her hair and body in front of men other than her husband and her mahram (close male relatives she can never marry, such as her father, brothers, sons and uncles). She does this as worship, because Allah asked it.", bn: "হিজাব মানে “আবরণ”। একজন মুসলিম নারী তার স্বামী ও মাহরাম (যে নিকটাত্মীয় পুরুষদের সাথে কখনো বিয়ে বৈধ নয়, যেমন বাবা, ভাই, ছেলে ও চাচা-মামা) ছাড়া অন্য পুরুষদের সামনে চুল ও শরীর ঢেকে রাখেন। আল্লাহ এটি চেয়েছেন বলে তিনি ইবাদত হিসেবে এটি করেন।",
        ja: "ヒジャーブとは「覆うもの」という意味です。ムスリムの女性は、夫とマフラム（父・兄弟・息子・おじなど、結婚することが決してできない近親の男性）以外の男性の前では、髪と体を覆います。アッラーが命じられたことなので、崇拝として行っています。",
        id: "Hijab berarti “penutup”. Perempuan Muslim menutup rambut dan tubuhnya di hadapan laki-laki selain suami dan mahramnya (kerabat laki-laki yang tidak boleh dinikahinya selamanya, seperti ayah, saudara laki-laki, anak laki-laki, dan paman). Ia melakukannya sebagai ibadah, karena Allah memerintahkannya.",
        ar: "الحجاب هو الستر؛ تستر المرأة المسلمة شعرها وجسدها أمام الرجال من غير زوجها ومحارمها، عبادةً لله لأنه أمر بذلك.",
      },
      {
        en: "Modesty is for men too: Allah tells believing men first to lower their gaze and guard their chastity, and men also dress modestly.", bn: "শালীনতা পুরুষদের জন্যও: আল্লাহ প্রথমে মুমিন পুরুষদের দৃষ্টি নত রাখতে ও লজ্জাস্থান হেফাজত করতে বলেছেন, এবং পুরুষরাও শালীন পোশাক পরেন।",
        ja: "慎みは男性にも求められています。アッラーはまず信仰する男性に、視線を下げ、貞節を守るよう命じています。男性も控えめな服装をします。",
        id: "Kesopanan juga untuk laki-laki: Allah lebih dulu memerintahkan laki-laki beriman untuk menjaga pandangan dan kehormatannya, dan laki-laki juga berpakaian sopan.",
        ar: "الحياء للرجال أيضًا؛ فقد أمر الله المؤمنين أولًا بغض البصر وحفظ الفروج، والرجال كذلك يلبسون لباسًا محتشمًا.",
      },
      {
        en: "Hijab is a sign of dignity and protection, not a sign of being less. Muslim women with hijab study, work and take part in society.", bn: "হিজাব মর্যাদা ও সুরক্ষার প্রতীক, হীনতার নয়। হিজাব পরা মুসলিম নারীরা পড়াশোনা করেন, কাজ করেন এবং সমাজে অংশ নেন।",
        ja: "ヒジャーブは尊厳と守りのしるしであり、劣っているというしるしではありません。ヒジャーブを着けたムスリム女性も、学び、働き、社会で活躍しています。",
        id: "Hijab adalah tanda kehormatan dan perlindungan, bukan tanda kekurangan. Perempuan Muslim berhijab tetap belajar, bekerja, dan berperan di masyarakat.",
        ar: "الحجاب علامة كرامة وصيانة لا علامة نقص، والمسلمات المحجبات يتعلّمن ويعملن ويشاركن في المجتمع.",
      },
      {
        en: "If you meet a sister with hijab: talk to her normally and kindly. Please don't ask her to take it off for photos or events.", bn: "হিজাব পরা কোনো বোনের সাথে দেখা হলে: স্বাভাবিকভাবে ও আন্তরিকভাবে কথা বলুন। ছবি বা অনুষ্ঠানের জন্য তাকে হিজাব খুলতে বলবেন না।",
        ja: "ヒジャーブを着けた女性と会ったら、普通に親しく話してください。写真やイベントのために外すようお願いするのは控えてください。",
        id: "Jika bertemu muslimah berhijab: ajak bicara seperti biasa dengan ramah. Mohon jangan memintanya melepas hijab untuk foto atau acara.",
        ar: "إذا قابلت أختًا محجبة فتحدث معها بشكل طبيعي ولطيف، ولا تطلب منها خلع حجابها لصورة أو مناسبة.",
      },
    ],
    evidence: [
      {
        kind: "quran",
        ar: "قُل لِّلۡمُؤۡمِنِينَ يَغُضُّواْ مِنۡ أَبۡصَٰرِهِمۡ وَيَحۡفَظُواْ فُرُوجَهُمۡۚ ذَٰلِكَ أَزۡكَىٰ لَهُمۡۚ إِنَّ ٱللَّهَ خَبِيرُۢ بِمَا يَصۡنَعُونَ",
        meaning: {
          en: "Tell the believing men to reduce [some] of their vision and guard their private parts. That is purer for them. Indeed, Allah is [fully] Aware of what they do.", bn: "মু'মিনদেরকে বল, তাহারা যেন তাহাদের দৃষ্টিকে সংযত করে এবং তাহাদের লজ্জাস্থানের হিফাযত করে; ইহাই তাহাদের জন্য উত্তম। উহারা যাহা করে নিশ্চয় আল্লাহ্ সে বিষয়ে সম্যক অবহিত।",
          ja: "（ムハンマドよ）、信仰する男たちにかれらの視線を低くし（ちらちら見ないで）、貞操を守るように言いなさい。それがかれらにとっては一段と潔白です。アッラーはかれらが行なうことを熟知します。",
          id: "Katakanlah kepada laki-laki yang beriman, agar mereka menjaga pandangannya, dan memelihara kemaluannya; yang demikian itu lebih suci bagi mereka. Sungguh, Allah Maha Mengetahui apa yang mereka perbuat.",
          ar: "",
        },
        ref: { en: "Qur'an, An-Nur 24:30", bn: "কুরআন, সূরা আন-নূর ২৪:৩০", ja: "クルアーン 御光章 24:30（『クルアーン やさしい和訳』より）", id: "QS An-Nur 24:30", ar: "سورة النور ٣٠" },
        link: "https://quran.com/24/30",
      },
      {
        kind: "quran",
        ar: "وَقُل لِّلۡمُؤۡمِنَٰتِ يَغۡضُضۡنَ مِنۡ أَبۡصَٰرِهِنَّ وَيَحۡفَظۡنَ فُرُوجَهُنَّ وَلَا يُبۡدِينَ زِينَتَهُنَّ إِلَّا مَا ظَهَرَ مِنۡهَاۖ وَلۡيَضۡرِبۡنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ",
        meaning: {
          en: "And tell the believing women to reduce [some] of their vision and guard their private parts and not expose their adornment except that which [necessarily] appears thereof and to wrap [a portion of] their headcovers over their chests...", bn: "আর মু'মিন নারীদেরকে বল, তাহারা যেন তাহাদের দৃষ্টিকে সংযত করে ও তাহাদের লজ্জাস্থানের হিফাযত করে; তাহারা যেন যাহা সাধারণত প্রকাশ থাকে তাহা ব্যতীত তাহাদের আভরণ প্রদর্শন না করে, তাহাদের গ্রীবা ও বক্ষদেশ যেন মাথার কাপড় দ্বারা আবৃত করে...",
          ja: "信仰する女たちの視線を低くし、貞節を守るように言いなさい。外に表れるもの以外は、かの女たちの美を目立たせてはいけません。そして覆い布（フムル）をその胸の上に垂れて……",
          id: "Dan katakanlah kepada para perempuan yang beriman, agar mereka menjaga pandangannya, dan memelihara kemaluannya, dan janganlah menampakkan perhiasannya (auratnya), kecuali yang (biasa) terlihat. Dan hendaklah mereka menutupkan kain kerudung ke dadanya...",
          ar: "",
        },
        ref: { en: "Qur'an, An-Nur 24:31 (part)", bn: "কুরআন, সূরা আন-নূর ২৪:৩১ (অংশ)", ja: "クルアーン 御光章 24:31（一部）（『クルアーン やさしい和訳』より）", id: "QS An-Nur 24:31 (sebagian)", ar: "سورة النور ٣١ (جزء)" },
        link: "https://quran.com/24/31",
      },
      {
        kind: "quran",
        ar: "يَـٰٓأَيُّهَا ٱلنَّبِيُّ قُل لِّأَزۡوَٰجِكَ وَبَنَاتِكَ وَنِسَآءِ ٱلۡمُؤۡمِنِينَ يُدۡنِينَ عَلَيۡهِنَّ مِن جَلَٰبِيبِهِنَّۚ ذَٰلِكَ أَدۡنَىٰٓ أَن يُعۡرَفۡنَ فَلَا يُؤۡذَيۡنَۗ وَكَانَ ٱللَّهُ غَفُورٗا رَّحِيمٗا",
        meaning: {
          en: "O Prophet, tell your wives and your daughters and the women of the believers to bring down over themselves [part] of their outer garments. That is more suitable that they will be known and not be abused. And ever is Allah Forgiving and Merciful.", bn: "হে নবী! তুমি তোমার স্ত্রীগণকে, কন্যাগণকে ও মু'মিনদের নারীগণকে বল, তাহারা যেন তাহাদের চাদরের কিয়দংশ নিজেদের উপর টানিয়া দেয়। উহাতে তাহাদেরকে চেনা সহজতর হইবে, ফলে তাহাদেরকে উত্ত্যক্ত করা হইবে না। আল্লাহ্ ক্ষমাশীল, পরম দয়ালু।",
          ja: "預言者（ムハンマド）よ、あなたの妻、その娘たち、また信者の女性たちにも、長衣を下まで垂らすように言いなさい。かの女たちが（男性から）知られ、害されないためにもそれがより適切なのです。アッラーはよく赦す方であり、慈愛深いお方なのです。",
          id: "Wahai Nabi! Katakanlah kepada istri-istrimu, anak-anak perempuanmu dan istri-istri orang mukmin, “Hendaklah mereka menutupkan jilbabnya ke seluruh tubuh mereka.” Yang demikian itu agar mereka lebih mudah untuk dikenali, sehingga mereka tidak diganggu. Dan Allah Maha Pengampun, Maha Penyayang.",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Ahzab 33:59", bn: "কুরআন, সূরা আল-আহযাব ৩৩:৫৯", ja: "クルアーン 部族連合章 33:59（『クルアーン やさしい和訳』より）", id: "QS Al-Ahzab 33:59", ar: "سورة الأحزاب ٥٩" },
        link: "https://quran.com/33/59",
      },
      {
        kind: "hadith",
        ar: "دَعْهُ فَإِنَّ الْحَيَاءَ مِنَ الإِيمَانِ",
        meaning: {
          en: "The Prophet ﷺ passed by a man of the Ansar who was admonishing his brother about his shyness, and said: “Leave him, for modesty is part of faith.”", bn: "নবী ﷺ এক আনসারি ব্যক্তির পাশ দিয়ে যাচ্ছিলেন, যিনি তার ভাইকে লজ্জাশীলতার জন্য তিরস্কার করছিলেন। তিনি বললেন: “তাকে ছেড়ে দাও, কারণ লজ্জাশীলতা ঈমানের অংশ।”",
          ja: "預言者ﷺは、アンサールのある男性が兄弟の恥じらい深さをいさめているところを通りかかり、言いました。「放っておきなさい。慎み（ハヤー）は信仰の一部なのだから。」",
          id: "Nabi ﷺ melewati seorang laki-laki Anshar yang sedang menasihati saudaranya tentang rasa malunya, lalu bersabda: “Biarkan dia, karena rasa malu adalah bagian dari iman.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 24", bn: "সহিহ বুখারি ২৪", ja: "サヒーフ・ブハーリー 24", id: "Shahih al-Bukhari 24", ar: "صحيح البخاري ٢٤" },
        link: "https://sunnah.com/bukhari:24",
      },
    ],
  },
  {
    slug: "parents",
    icon: "parents",
    title: { en: "Parents in Islam", bn: "ইসলামে পিতামাতা", ja: "イスラームにおける両親", id: "Orang tua dalam Islam", ar: "الوالدان في الإسلام" },
    summary: {
      en: "After worshipping Allah alone, kindness to parents is one of the greatest deeds.", bn: "এক আল্লাহর ইবাদতের পর পিতামাতার প্রতি সদাচরণ সবচেয়ে বড় আমলগুলোর একটি।",
      ja: "アッラーだけを崇拝することに次いで、両親への孝行は最も大切な行いの一つです。",
      id: "Setelah menyembah Allah semata, berbakti kepada orang tua adalah salah satu amal terbesar.",
      ar: "بعد عبادة الله وحده، يأتي برّ الوالدين من أعظم الأعمال.",
    },
    points: [
      {
        en: "In the Qur'an, Allah often mentions kindness to parents right after the command to worship Him alone.", bn: "কুরআনে আল্লাহ প্রায়ই শুধু তাঁর ইবাদতের নির্দেশের ঠিক পরেই পিতামাতার প্রতি সদাচরণের কথা বলেছেন।",
        ja: "クルアーンでは、アッラーだけを崇拝せよという命令のすぐ後に、両親への孝行がよく述べられています。",
        id: "Dalam Al-Qur'an, Allah sering menyebut berbakti kepada orang tua tepat setelah perintah menyembah-Nya semata.",
        ar: "كثيرًا ما يقرن الله في القرآن الأمر بالإحسان إلى الوالدين بالأمر بعبادته وحده.",
      },
      {
        en: "The Prophet ﷺ said that, after prayer on time, kindness to parents is among the deeds Allah loves most.", bn: "নবী ﷺ বলেছেন, সময়মতো নামাজের পর পিতামাতার প্রতি সদাচরণ আল্লাহর কাছে সবচেয়ে প্রিয় আমলগুলোর একটি।",
        ja: "預言者ﷺは、時間通りの礼拝に次いで、両親への孝行がアッラーの最も愛される行いの一つだと言いました。",
        id: "Nabi ﷺ bersabda bahwa setelah salat tepat waktu, berbakti kepada orang tua termasuk amal yang paling dicintai Allah.",
        ar: "أخبر النبي ﷺ أن برّ الوالدين من أحب الأعمال إلى الله بعد الصلاة على وقتها.",
      },
      {
        en: "Speak to them gently and never with anger, not even a word like “uff”. Help them, thank them, and make du'a for them.", bn: "তাদের সাথে নম্রভাবে কথা বলুন, কখনো রাগ করবেন না — “উহ” শব্দটিও নয়। তাদের সাহায্য করুন, কৃতজ্ঞতা জানান এবং তাদের জন্য দোয়া করুন।",
        ja: "両親にはやさしく話し、決して怒らないこと。「ちぇっ」といういら立ちの一言さえ言わないように。手伝い、感謝し、両親のために祈りましょう。",
        id: "Bicaralah kepada mereka dengan lembut, jangan pernah marah, bahkan berkata “ah” pun jangan. Bantu mereka, berterima kasihlah, dan doakan mereka.",
        ar: "خاطبهما بلين، ولا تغضب عليهما ولا تقل لهما «أُفّ»، وأعنهما واشكرهما وادعُ لهما.",
      },
      {
        en: "The mother is mentioned three times before the father, because of all she went through in pregnancy, birth and raising us.", bn: "বাবার আগে তিনবার মায়ের কথা বলা হয়েছে, কারণ গর্ভধারণ, প্রসব ও লালনপালনে তিনি অনেক কষ্ট সয়েছেন।",
        ja: "母親は父親より先に三度挙げられています。妊娠、出産、子育てで多くの苦労をしたからです。",
        id: "Ibu disebut tiga kali sebelum ayah, karena beratnya kehamilan, melahirkan, dan membesarkan kita.",
        ar: "ذُكرت الأم ثلاث مرات قبل الأب لما تحمّلته من الحمل والولادة والتربية.",
      },
    ],
    evidence: [
      {
        kind: "quran",
        ar: "وَقَضَىٰ رَبُّكَ أَلَّا تَعۡبُدُوٓاْ إِلَّآ إِيَّاهُ وَبِٱلۡوَٰلِدَيۡنِ إِحۡسَٰنًاۚ إِمَّا يَبۡلُغَنَّ عِندَكَ ٱلۡكِبَرَ أَحَدُهُمَآ أَوۡ كِلَاهُمَا فَلَا تَقُل لَّهُمَآ أُفّٖ وَلَا تَنۡهَرۡهُمَا وَقُل لَّهُمَا قَوۡلٗا كَرِيمٗا ۝ وَٱخۡفِضۡ لَهُمَا جَنَاحَ ٱلذُّلِّ مِنَ ٱلرَّحۡمَةِ وَقُل رَّبِّ ٱرۡحَمۡهُمَا كَمَا رَبَّيَانِي صَغِيرٗا",
        meaning: {
          en: "And your Lord has decreed that you worship not except Him, and to parents, good treatment. Whether one or both of them reach old age [while] with you, say not to them [so much as], “uff,” and do not repel them but speak to them a noble word. And lower to them the wing of humility out of mercy and say, “My Lord, have mercy upon them as they brought me up [when I was] small.”", bn: "তোমার প্রতিপালক আদেশ দিয়াছেন তিনি ব্যতীত অন্য কাহারও ‘ইবাদত না করিতে ও পিতামাতার প্রতি সদ্ব্যবহার করিতে। তাহাদের একজন অথবা উভয়েই তোমার জীবদ্দশায় বার্ধক্যে উপনীত হইলে তাহাদেরকে ‘উফ্’ বলিও না এবং তাহাদেরকে ধমক দিও না; তাহাদের সঙ্গে সম্মানসূচক কথা বলিও। মমতাবশে তাহাদের প্রতি নম্রতার পক্ষপুট অবনমিত করিও এবং বলিও, ‘হে আমার প্রতিপালক! তাহাদের প্রতি দয়া কর যেভাবে শৈশবে তাহারা আমাকে প্রতিপালন করিয়াছিলেন।’",
          ja: "またあなたの主は、告げられました。かれの他に崇拝してはいけません。また親孝行（しなさい）。もしかれら（両親）の一方もしくは両方が、あなたの元にいながら高齢に達しても、かれらに（辛抱を切らして）舌打ちをせず、言葉を荒立てず、敬意を払って話しなさい。そして慈しみの心から、かれら（両親）に謙虚の翼を低く垂れて言いなさい。わたしの主よ、幼き頃、わたしを愛育してくれたように、かれらの上に慈愛をお授けくださいと。",
          id: "Dan Tuhanmu telah memerintahkan agar kamu jangan menyembah selain Dia dan hendaklah berbuat baik kepada ibu bapak. Jika salah seorang di antara keduanya atau kedua-duanya sampai berusia lanjut dalam pemeliharaanmu, maka sekali-kali janganlah engkau mengatakan kepada keduanya perkataan “ah” dan janganlah engkau membentak keduanya, dan ucapkanlah kepada keduanya perkataan yang baik. Dan rendahkanlah dirimu terhadap keduanya dengan penuh kasih sayang dan ucapkanlah, “Wahai Tuhanku! Sayangilah keduanya sebagaimana mereka berdua telah mendidik aku pada waktu kecil.”",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Isra' 17:23–24", bn: "কুরআন, সূরা আল-ইসরা ১৭:২৩–২৪", ja: "クルアーン 夜の旅章 17:23〜24（『クルアーン やさしい和訳』より）", id: "QS Al-Isra' 17:23–24", ar: "سورة الإسراء ٢٣–٢٤" },
        link: "https://quran.com/17/23-24",
      },
      {
        kind: "quran",
        ar: "وَوَصَّيۡنَا ٱلۡإِنسَٰنَ بِوَٰلِدَيۡهِ حَمَلَتۡهُ أُمُّهُۥ وَهۡنًا عَلَىٰ وَهۡنٖ وَفِصَٰلُهُۥ فِي عَامَيۡنِ أَنِ ٱشۡكُرۡ لِي وَلِوَٰلِدَيۡكَ إِلَيَّ ٱلۡمَصِيرُ",
        meaning: {
          en: "And We have enjoined upon man [care] for his parents. His mother carried him, [increasing her] in weakness upon weakness, and his weaning is in two years. Be grateful to Me and to your parents; to Me is the [final] destination.", bn: "আমি তো মানুষকে তাহার পিতামাতার প্রতি সদাচরণের নির্দেশ দিয়াছি। জননী সন্তানকে কষ্টের পর কষ্ট বরণ করিয়া গর্ভে ধারণ করে এবং তাহার দুধ ছাড়ান হয় দুই বৎসরে। সুতরাং আমার প্রতি ও তোমার পিতামাতার প্রতি কৃতজ্ঞ হও। প্রত্যাবর্তন তো আমারই নিকট।",
          ja: "そしてわれらは人々に対して、両親というものについて説きました。その母親は痛みに痛みを重ねてかれ（子）を（腹に）抱え、離乳までに２年かかります。だからわたしとあなたの両親に感謝しなさい。わたしに（最後の）帰り所があるのです。",
          id: "Dan Kami perintahkan kepada manusia (agar berbuat baik) kepada kedua orang tuanya. Ibunya telah mengandungnya dalam keadaan lemah yang bertambah-tambah, dan menyapihnya dalam usia dua tahun. Bersyukurlah kepada-Ku dan kepada kedua orang tuamu. Hanya kepada Aku kembalimu.",
          ar: "",
        },
        ref: { en: "Qur'an, Luqman 31:14", bn: "কুরআন, সূরা লুকমান ৩১:১৪", ja: "クルアーン ルクマーン章 31:14（『クルアーン やさしい和訳』より）", id: "QS Luqman 31:14", ar: "سورة لقمان ١٤" },
        link: "https://quran.com/31/14",
      },
      {
        kind: "hadith",
        ar: "سَأَلْتُ النَّبِيَّ ﷺ: أَىُّ الْعَمَلِ أَحَبُّ إِلَى اللَّهِ؟ قَالَ: «الصَّلاَةُ عَلَى وَقْتِهَا». قَالَ: ثُمَّ أَىٌّ؟ قَالَ: «ثُمَّ بِرُّ الْوَالِدَيْنِ». قَالَ: ثُمَّ أَىٌّ؟ قَالَ: «الْجِهَادُ فِي سَبِيلِ اللَّهِ»",
        meaning: {
          en: "Ibn Mas'ud asked the Prophet ﷺ which deed Allah loves most. He said: “Prayer at its proper time.” He asked: “Then what?” He said: “Then kindness to parents.” He asked: “Then what?” He said: “Striving in the cause of Allah.”", bn: "ইবনে মাসউদ (রা.) নবী ﷺ-কে জিজ্ঞাসা করলেন, আল্লাহর কাছে সবচেয়ে প্রিয় আমল কোনটি। তিনি বললেন: “সময়মতো নামাজ।” তিনি জিজ্ঞাসা করলেন: “তারপর কোনটি?” তিনি বললেন: “তারপর পিতামাতার প্রতি সদাচরণ।” তিনি জিজ্ঞাসা করলেন: “তারপর কোনটি?” তিনি বললেন: “আল্লাহর পথে জিহাদ।”",
          ja: "イブン・マスウードが預言者ﷺに、アッラーが最も愛される行いは何かと尋ねると、「時間通りの礼拝」と答えました。「その次は」と聞くと「両親への孝行」、「その次は」と聞くと「アッラーの道のために努めること」と答えました。",
          id: "Ibnu Mas'ud bertanya kepada Nabi ﷺ amal apa yang paling dicintai Allah. Beliau menjawab: “Salat pada waktunya.” Ia bertanya: “Kemudian apa?” Beliau menjawab: “Kemudian berbakti kepada kedua orang tua.” Ia bertanya: “Kemudian apa?” Beliau menjawab: “Berjuang di jalan Allah.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 5970", bn: "সহিহ বুখারি ৫৯৭০", ja: "サヒーフ・ブハーリー 5970", id: "Shahih al-Bukhari 5970", ar: "صحيح البخاري ٥٩٧٠" },
        link: "https://sunnah.com/bukhari:5970",
      },
      {
        kind: "hadith",
        ar: "رَغِمَ أَنْفُ، ثُمَّ رَغِمَ أَنْفُ، ثُمَّ رَغِمَ أَنْفُ. قِيلَ: مَنْ يَا رَسُولَ اللَّهِ؟ قَالَ: «مَنْ أَدْرَكَ أَبَوَيْهِ عِنْدَ الْكِبَرِ أَحَدَهُمَا أَوْ كِلَيْهِمَا فَلَمْ يَدْخُلِ الْجَنَّةَ»",
        meaning: {
          en: "The Prophet ﷺ said: “May he be humbled, may he be humbled, may he be humbled!” It was asked: “Who, O Messenger of Allah?” He said: “The one who sees his parents, one or both of them, in their old age, and yet does not enter Paradise (by serving them).”", bn: "নবী ﷺ বললেন: “তার নাক ধূলিমলিন হোক, তার নাক ধূলিমলিন হোক, তার নাক ধূলিমলিন হোক!” জিজ্ঞাসা করা হলো: “কে, হে আল্লাহর রাসূল?” তিনি বললেন: “যে তার পিতামাতার একজন বা উভয়কে বার্ধক্যে পেল, অথচ (তাদের সেবা করে) জান্নাতে প্রবেশ করতে পারল না।”",
          ja: "預言者ﷺは三度「その者は卑しめられよ」と言いました。「アッラーの使徒よ、誰のことですか」と尋ねられると、「年老いた両親の一方または両方と共にいながら、（両親に尽くすことで）天国に入れなかった者だ」と答えました。",
          id: "Nabi ﷺ bersabda: “Celakalah, celakalah, celakalah!” Ditanyakan: “Siapa, wahai Rasulullah?” Beliau menjawab: “Orang yang mendapati kedua orang tuanya, salah satu atau keduanya, di usia tua, namun ia tidak masuk surga (karena tidak berbakti kepada mereka).”",
          ar: "",
        },
        ref: { en: "Sahih Muslim 2551", bn: "সহিহ মুসলিম ২৫৫১", ja: "サヒーフ・ムスリム 2551", id: "Shahih Muslim 2551", ar: "صحيح مسلم ٢٥٥١" },
        link: "https://sunnah.com/muslim:2551a",
      },
    ],
  },
  {
    slug: "elderly",
    icon: "elderly",
    title: { en: "Elderly people in Islam", bn: "ইসলামে বয়স্ক মানুষ", ja: "イスラームにおける高齢者", id: "Lansia dalam Islam", ar: "كبار السن في الإسلام" },
    summary: {
      en: "Respect, patience and care for the elderly are part of a Muslim's character.", bn: "বয়স্কদের সম্মান, তাদের প্রতি ধৈর্য ও যত্ন একজন মুসলিমের চরিত্রের অংশ।",
      ja: "高齢者を敬い、忍耐強く接し、大切にすることは、ムスリムの人柄の一部です。",
      id: "Menghormati, bersabar, dan merawat lansia adalah bagian dari akhlak seorang Muslim.",
      ar: "توقير الكبير والصبر عليه والعناية به من أخلاق المسلم.",
    },
    points: [
      {
        en: "Islam teaches the young to respect the old: the young greet the old first, and we listen to them and give them the first place.", bn: "ইসলাম ছোটদের বড়দের সম্মান করতে শেখায়: ছোটরা আগে বড়দের সালাম দেয়, আমরা তাদের কথা শুনি এবং তাদের অগ্রাধিকার দিই।",
        ja: "イスラームは、若い人が年長者を敬うことを教えています。若い人から先にあいさつし、年長者の話に耳を傾け、先を譲ります。",
        id: "Islam mengajarkan yang muda menghormati yang tua: yang muda memberi salam lebih dulu, mendengarkan mereka, dan mendahulukan mereka.",
        ar: "يعلّم الإسلام الصغير أن يوقّر الكبير: يبدؤه بالسلام، ويستمع إليه، ويقدّمه.",
      },
      {
        en: "The Qur'an speaks of old age with special care: when parents grow old, our gentleness towards them must grow too.", bn: "কুরআন বার্ধক্য নিয়ে বিশেষ যত্নের সাথে কথা বলে: পিতামাতা বৃদ্ধ হলে তাদের প্রতি আমাদের নম্রতাও বাড়াতে হবে।",
        ja: "クルアーンは老年期について特に気遣いをもって述べています。両親が年老いたら、私たちのやさしさも深めなければなりません。",
        id: "Al-Qur'an menyebut usia lanjut dengan perhatian khusus: ketika orang tua menua, kelembutan kita kepada mereka harus bertambah.",
        ar: "ذكر القرآن الكِبَر بعناية خاصة؛ فإذا كبر الوالدان وجب أن يزداد لينُنا معهما.",
      },
      {
        en: "Caring for an elderly parent is a great door to Paradise, not a burden to be ashamed of.", bn: "বৃদ্ধ পিতামাতার সেবা জান্নাতের এক বড় দরজা, লজ্জার কোনো বোঝা নয়।",
        ja: "年老いた親の世話をすることは、天国への大きな扉であり、恥ずかしい重荷ではありません。",
        id: "Merawat orang tua yang lanjut usia adalah pintu besar menuju surga, bukan beban yang memalukan.",
        ar: "رعاية الوالد المسنّ باب عظيم إلى الجنة، لا عبء يُستحيا منه.",
      },
      {
        en: "In Japan, many neighbours are elderly. Greeting them, helping with heavy bags, and checking on those who live alone is part of our faith.", bn: "জাপানে অনেক প্রতিবেশী বয়স্ক। তাদের সালাম দেওয়া, ভারী ব্যাগ বহনে সাহায্য করা এবং একা থাকা মানুষের খোঁজ নেওয়া আমাদের ঈমানের অংশ।",
        ja: "日本では近所に高齢の方が多くいます。あいさつをする、重い荷物を運ぶのを手伝う、一人暮らしの方を気にかけることも、私たちの信仰の一部です。",
        id: "Di Jepang banyak tetangga yang lansia. Menyapa mereka, membantu membawa barang berat, dan menengok yang tinggal sendirian adalah bagian dari iman kita.",
        ar: "في اليابان كثير من الجيران من كبار السن؛ فإلقاء السلام عليهم، ومساعدتهم في حمل الأثقال، وتفقّد من يعيش وحده منهم، من ديننا.",
      },
    ],
    evidence: [
      {
        kind: "hadith",
        ar: "يُسَلِّمُ الصَّغِيرُ عَلَى الْكَبِيرِ، وَالْمَارُّ عَلَى الْقَاعِدِ، وَالْقَلِيلُ عَلَى الْكَثِيرِ",
        meaning: {
          en: "The Prophet ﷺ said: “The young should greet the old, the one passing by should greet the one sitting, and the small group should greet the large group.”", bn: "নবী ﷺ বলেছেন: “ছোট বড়কে সালাম দেবে, পথচারী বসে থাকা ব্যক্তিকে সালাম দেবে, এবং কমসংখ্যক লোক বেশিসংখ্যক লোককে সালাম দেবে।”",
          ja: "預言者ﷺは言いました。「若い者は年長者に、通りかかる者は座っている者に、少人数は大人数に、あいさつ（サラーム）をしなさい。」",
          id: "Nabi ﷺ bersabda: “Yang muda memberi salam kepada yang tua, yang lewat kepada yang duduk, dan yang sedikit kepada yang banyak.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 6231", bn: "সহিহ বুখারি ৬২৩১", ja: "サヒーフ・ブハーリー 6231", id: "Shahih al-Bukhari 6231", ar: "صحيح البخاري ٦٢٣١" },
        link: "https://sunnah.com/bukhari:6231",
      },
      {
        kind: "quran",
        ar: "وَقَضَىٰ رَبُّكَ أَلَّا تَعۡبُدُوٓاْ إِلَّآ إِيَّاهُ وَبِٱلۡوَٰلِدَيۡنِ إِحۡسَٰنًاۚ إِمَّا يَبۡلُغَنَّ عِندَكَ ٱلۡكِبَرَ أَحَدُهُمَآ أَوۡ كِلَاهُمَا فَلَا تَقُل لَّهُمَآ أُفّٖ وَلَا تَنۡهَرۡهُمَا وَقُل لَّهُمَا قَوۡلٗا كَرِيمٗا",
        meaning: {
          en: "And your Lord has decreed that you worship not except Him, and to parents, good treatment. Whether one or both of them reach old age [while] with you, say not to them [so much as], “uff,” and do not repel them but speak to them a noble word.", bn: "তোমার প্রতিপালক আদেশ দিয়াছেন তিনি ব্যতীত অন্য কাহারও ‘ইবাদত না করিতে ও পিতামাতার প্রতি সদ্ব্যবহার করিতে। তাহাদের একজন অথবা উভয়েই তোমার জীবদ্দশায় বার্ধক্যে উপনীত হইলে তাহাদেরকে ‘উফ্’ বলিও না এবং তাহাদেরকে ধমক দিও না; তাহাদের সঙ্গে সম্মানসূচক কথা বলিও।",
          ja: "またあなたの主は、告げられました。かれの他に崇拝してはいけません。また親孝行（しなさい）。もしかれら（両親）の一方もしくは両方が、あなたの元にいながら高齢に達しても、かれらに（辛抱を切らして）舌打ちをせず、言葉を荒立てず、敬意を払って話しなさい。",
          id: "Dan Tuhanmu telah memerintahkan agar kamu jangan menyembah selain Dia dan hendaklah berbuat baik kepada ibu bapak. Jika salah seorang di antara keduanya atau kedua-duanya sampai berusia lanjut dalam pemeliharaanmu, maka sekali-kali janganlah engkau mengatakan kepada keduanya perkataan “ah” dan janganlah engkau membentak keduanya, dan ucapkanlah kepada keduanya perkataan yang baik.",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Isra' 17:23", bn: "কুরআন, সূরা আল-ইসরা ১৭:২৩", ja: "クルアーン 夜の旅章 17:23（『クルアーン やさしい和訳』より）", id: "QS Al-Isra' 17:23", ar: "سورة الإسراء ٢٣" },
        link: "https://quran.com/17/23",
      },
      {
        kind: "hadith",
        ar: "رَغِمَ أَنْفُ، ثُمَّ رَغِمَ أَنْفُ، ثُمَّ رَغِمَ أَنْفُ. قِيلَ: مَنْ يَا رَسُولَ اللَّهِ؟ قَالَ: «مَنْ أَدْرَكَ أَبَوَيْهِ عِنْدَ الْكِبَرِ أَحَدَهُمَا أَوْ كِلَيْهِمَا فَلَمْ يَدْخُلِ الْجَنَّةَ»",
        meaning: {
          en: "The Prophet ﷺ said: “May he be humbled, may he be humbled, may he be humbled!” It was asked: “Who, O Messenger of Allah?” He said: “The one who sees his parents, one or both of them, in their old age, and yet does not enter Paradise (by serving them).”", bn: "নবী ﷺ বললেন: “তার নাক ধূলিমলিন হোক, তার নাক ধূলিমলিন হোক, তার নাক ধূলিমলিন হোক!” জিজ্ঞাসা করা হলো: “কে, হে আল্লাহর রাসূল?” তিনি বললেন: “যে তার পিতামাতার একজন বা উভয়কে বার্ধক্যে পেল, অথচ (তাদের সেবা করে) জান্নাতে প্রবেশ করতে পারল না।”",
          ja: "預言者ﷺは三度「その者は卑しめられよ」と言いました。「アッラーの使徒よ、誰のことですか」と尋ねられると、「年老いた両親の一方または両方と共にいながら、（両親に尽くすことで）天国に入れなかった者だ」と答えました。",
          id: "Nabi ﷺ bersabda: “Celakalah, celakalah, celakalah!” Ditanyakan: “Siapa, wahai Rasulullah?” Beliau menjawab: “Orang yang mendapati kedua orang tuanya, salah satu atau keduanya, di usia tua, namun ia tidak masuk surga (karena tidak berbakti kepada mereka).”",
          ar: "",
        },
        ref: { en: "Sahih Muslim 2551", bn: "সহিহ মুসলিম ২৫৫১", ja: "サヒーフ・ムスリム 2551", id: "Shahih Muslim 2551", ar: "صحيح مسلم ٢٥٥١" },
        link: "https://sunnah.com/muslim:2551a",
      },
    ],
  },
];
