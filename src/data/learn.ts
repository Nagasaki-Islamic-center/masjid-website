import type { Localized } from "@/i18n/LanguageProvider";

/*
 * "Learn about Islam" topics.
 * Verses: Arabic (Uthmani) + English (Saheeh International, newer revision) + Indonesian
 * (Kemenag) from quran.com, Arabic cross-checked on alquran.cloud.
 * Hadith: Sahih al-Bukhari / Sahih Muslim only, Arabic from sunnah.com; English is a plain,
 * faithful wording based on sunnah.com.
 * Japanese for verses marked （意味） is an explanation of the meaning, not the printed
 * translation; replace with 『クルアーン やさしい和訳』 wording when the page photo is available.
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
  icon: "book" | "utensils" | "heart" | "baby" | "rings" | "hijab" | "parents" | "elderly";
  title: Localized;
  summary: Localized;
  points: Localized[];
  evidence: Evidence[];
  extra?: { title: Localized; items: Localized[] };
};

export const topics: Topic[] = [
  {
    slug: "basics",
    icon: "book",
    title: { en: "The basics of Islam", ja: "イスラームの基本", id: "Dasar-dasar Islam", ar: "أساسيات الإسلام" },
    summary: {
      en: "What Muslims believe and the five pillars of their worship, in a few minutes.",
      ja: "ムスリムが信じていることと、五つの柱（基本的な務め）を簡単に紹介します。",
      id: "Apa yang diyakini umat Islam dan lima rukun ibadah mereka, secara singkat.",
      ar: "ما يؤمن به المسلمون وأركان عبادتهم الخمسة باختصار.",
    },
    points: [
      {
        en: "Islam means submitting to the One God, Allah: worshipping Him alone and obeying Him, with love and trust. A Muslim is a person who does this.",
        ja: "イスラームとは、唯一の神アッラーだけを崇拝し、愛と信頼をもってかれに従い、身をゆだねることです。そうする人をムスリムと呼びます。",
        id: "Islam berarti berserah diri kepada Allah Yang Esa: menyembah-Nya semata dan menaati-Nya, dengan cinta dan kepercayaan. Muslim adalah orang yang melakukannya.",
        ar: "الإسلام هو الاستسلام لله بالتوحيد والانقياد له بالطاعة، محبةً وثقةً، والمسلم هو من يفعل ذلك.",
      },
      {
        en: "Muslims believe in Allah, His angels, His books, His messengers (including Noah, Abraham, Moses, Jesus and Muhammad, peace be upon them), the Last Day, and Allah's decree.",
        ja: "ムスリムは、アッラー、天使、啓典、使徒たち（ヌーフ〈ノア〉、イブラーヒーム〈アブラハム〉、ムーサー〈モーセ〉、イーサー〈イエス〉、ムハンマド、彼らに平安あれ）、最後の日、そしてアッラーの定めを信じます。",
        id: "Umat Islam beriman kepada Allah, malaikat-malaikat-Nya, kitab-kitab-Nya, rasul-rasul-Nya (termasuk Nuh, Ibrahim, Musa, Isa, dan Muhammad, semoga keselamatan atas mereka), hari akhir, dan takdir Allah.",
        ar: "يؤمن المسلمون بالله وملائكته وكتبه ورسله (ومنهم نوح وإبراهيم وموسى وعيسى ومحمد عليهم الصلاة والسلام) واليوم الآخر والقدر.",
      },
      {
        en: "The five pillars: the testimony of faith, the five daily prayers, zakat (giving to those in need), fasting in Ramadan, and Hajj (pilgrimage to Makkah) for those who are able.",
        ja: "五つの柱とは、信仰告白、一日五回の礼拝、ザカート（困っている人への施し）、ラマダーン月の断食、そして可能な人のハッジ（マッカ巡礼）です。",
        id: "Lima rukun Islam: syahadat, salat lima waktu, zakat (memberi kepada yang membutuhkan), puasa Ramadan, dan haji ke Makkah bagi yang mampu.",
        ar: "أركان الإسلام: الشهادتان، والصلوات الخمس، والزكاة، وصوم رمضان، والحج لمن استطاع.",
      },
      {
        en: "Islam is a way of life: honesty, kindness to parents and neighbours, mercy to animals and care for the earth are all part of worship.",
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
          en: "Say, “He is Allah, [who is] One, Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.”",
          ja: "（意味）言いなさい。「かれはアッラー、唯一なるお方。アッラーは、すべてのものが頼るお方。産みもせず、産まれもしない。かれに並ぶものは何一つない。」",
          id: "Katakanlah (Muhammad), “Dialah Allah, Yang Maha Esa. Allah tempat meminta segala sesuatu. (Allah) tidak beranak dan tidak pula diperanakkan. Dan tidak ada sesuatu yang setara dengan Dia.”",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Ikhlas 112:1–4", ja: "クルアーン 純正章 112:1〜4", id: "QS Al-Ikhlas 112:1–4", ar: "سورة الإخلاص ١–٤" },
        link: "https://quran.com/112",
      },
      {
        kind: "hadith",
        ar: "بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ",
        meaning: {
          en: "The Prophet ﷺ said: “Islam is built on five: testifying that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, giving zakat, Hajj, and fasting Ramadan.”",
          ja: "預言者ﷺは言いました。「イスラームは五つの上に建てられている。アッラーの他に神はなく、ムハンマドはアッラーの使徒であると証言すること、礼拝を守ること、ザカートを納めること、ハッジ、そしてラマダーンの断食である。」",
          id: "Nabi ﷺ bersabda: “Islam dibangun di atas lima perkara: bersaksi bahwa tidak ada tuhan selain Allah dan Muhammad adalah utusan Allah, mendirikan salat, menunaikan zakat, haji, dan puasa Ramadan.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 8", ja: "サヒーフ・ブハーリー 8", id: "Shahih al-Bukhari 8", ar: "صحيح البخاري ٨" },
        link: "https://sunnah.com/bukhari:8",
      },
      {
        kind: "hadith",
        ar: "أَنْ تُؤْمِنَ بِاللَّهِ وَمَلاَئِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الآخِرِ وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ",
        meaning: {
          en: "Asked about faith (iman), the Prophet ﷺ said: “That you believe in Allah, His angels, His books, His messengers and the Last Day, and that you believe in the decree, its good and its bad.”",
          ja: "信仰（イーマーン）について尋ねられた預言者ﷺは言いました。「アッラー、その天使、啓典、使徒たち、最後の日を信じ、そして良いことも悪いことも含めた定めを信じることである。」",
          id: "Ketika ditanya tentang iman, Nabi ﷺ bersabda: “Engkau beriman kepada Allah, malaikat-malaikat-Nya, kitab-kitab-Nya, rasul-rasul-Nya, hari akhir, dan engkau beriman kepada takdir, yang baik maupun yang buruk.”",
          ar: "",
        },
        ref: { en: "Sahih Muslim 8 (the hadith of Jibril)", ja: "サヒーフ・ムスリム 8（ジブリールのハディース）", id: "Shahih Muslim 8 (hadis Jibril)", ar: "صحيح مسلم ٨ (حديث جبريل)" },
        link: "https://sunnah.com/muslim:8a",
      },
    ],
  },
  {
    slug: "halal-food",
    icon: "utensils",
    title: { en: "Halal and food", ja: "ハラールと食べ物", id: "Halal dan makanan", ar: "الحلال والطعام" },
    summary: {
      en: "What halal means, what Muslims do not eat or drink, and simple tips for food in Japan.",
      ja: "ハラールの意味、ムスリムが口にしないもの、そして日本での食事のヒント。",
      id: "Arti halal, apa yang tidak dimakan dan diminum umat Islam, dan tips sederhana soal makanan di Jepang.",
      ar: "معنى الحلال، وما لا يأكله المسلمون ولا يشربونه، ونصائح بسيطة للطعام في اليابان.",
    },
    points: [
      {
        en: "Halal means “permitted”, and haram means “not permitted” (Japan Halal Association).",
        ja: "ハラールとはイスラーム法で許された（合法な）もの、ハラームとは許されていない（非合法な）ものという意味です（日本ハラール協会）。",
        id: "Halal berarti “dibolehkan”, dan haram berarti “tidak dibolehkan” (Japan Halal Association).",
        ar: "الحلال هو المباح، والحرام هو الممنوع.",
      },
      {
        en: "Muslims can eat almost everything: vegetables, fruit, rice, bread, fish and seafood, eggs and milk.",
        ja: "ムスリムはほとんどのものを食べられます。野菜、果物、ご飯、パン、魚介類、卵、牛乳などです。",
        id: "Umat Islam boleh makan hampir semua makanan: sayuran, buah, nasi, roti, ikan dan makanan laut, telur, dan susu.",
        ar: "يأكل المسلمون كل شيء تقريبًا: الخضار والفواكه والأرز والخبز والسمك والمأكولات البحرية والبيض والحليب.",
      },
      {
        en: "What Muslims do not eat or drink: pork and anything made from pigs, alcohol, and blood.",
        ja: "ムスリムが口にしないもの：豚肉と豚から作られたもの、お酒（アルコール）、そして血です。",
        id: "Yang tidak dimakan dan diminum umat Islam: babi dan apa pun yang berasal dari babi, minuman beralkohol, dan darah.",
        ar: "ما لا يأكله المسلمون ولا يشربونه: لحم الخنزير وكل ما يُصنع منه، والخمر، والدم.",
      },
      {
        en: "Meat and chicken: Muslims eat only halal meat and chicken, from animals slaughtered in the name of Allah.",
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
          en: "“O mankind, eat from whatever is on earth [that is] lawful and good and do not follow the footsteps of Satan. Indeed, he is to you a clear enemy.”",
          ja: "（意味）人々よ、地上にあるもののうち、合法で良いものを食べなさい。悪魔の足跡に従ってはならない。まことに悪魔は、あなたがたの明白な敵である。",
          id: "“Wahai manusia! Makanlah dari (makanan) yang halal dan baik yang terdapat di bumi, dan janganlah kamu mengikuti langkah-langkah setan. Sungguh, setan itu musuh yang nyata bagimu.”",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Baqarah 2:168", ja: "クルアーン 雌牛章 2:168", id: "QS Al-Baqarah 2:168", ar: "سورة البقرة ١٦٨" },
        link: "https://quran.com/2/168",
      },
      {
        kind: "quran",
        ar: "إِنَّمَا حَرَّمَ عَلَيْكُمُ ٱلْمَيْتَةَ وَٱلدَّمَ وَلَحْمَ ٱلْخِنزِيرِ وَمَآ أُهِلَّ بِهِۦ لِغَيْرِ ٱللَّهِ ۖ فَمَنِ ٱضْطُرَّ غَيْرَ بَاغٍ وَلَا عَادٍ فَلَآ إِثْمَ عَلَيْهِ ۚ إِنَّ ٱللَّهَ غَفُورٌ رَّحِيمٌ",
        meaning: {
          en: "“He has only forbidden to you dead animals, blood, the flesh of swine, and that which has been dedicated to other than Allah. But whoever is forced [by necessity], neither desiring [it] nor transgressing [its limit], there is no sin upon him. Indeed, Allah is Forgiving and Merciful.”",
          ja: "（意味）アッラーがあなたがたに禁じたのは、死んだ動物、血、豚の肉、そしてアッラー以外の名を唱えて捧げられたものだけである。しかし、望んだり限度を越えたりすることなく、やむを得ず食べた者には罪はない。まことにアッラーは寛容で慈悲深いお方である。",
          id: "“Sesungguhnya Dia hanya mengharamkan atasmu bangkai, darah, daging babi, dan (daging) hewan yang disembelih dengan (menyebut nama) selain Allah. Tetapi barang siapa terpaksa (memakannya), bukan karena menginginkannya dan tidak (pula) melampaui batas, maka tidak ada dosa baginya. Sungguh, Allah Maha Pengampun, Maha Penyayang.”",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Baqarah 2:173", ja: "クルアーン 雌牛章 2:173", id: "QS Al-Baqarah 2:173", ar: "سورة البقرة ١٧٣" },
        link: "https://quran.com/2/173",
      },
      {
        kind: "hadith",
        ar: "كُلُّ مُسْكِرٍ خَمْرٌ وَكُلُّ مُسْكِرٍ حَرَامٌ",
        meaning: {
          en: "The Prophet ﷺ said: “Every intoxicant is khamr (wine), and every intoxicant is forbidden.”",
          ja: "預言者ﷺは言いました。「酔わせるものはすべて酒（ハムル）であり、酔わせるものはすべて禁じられている。」",
          id: "Nabi ﷺ bersabda: “Setiap yang memabukkan adalah khamar, dan setiap yang memabukkan adalah haram.”",
          ar: "",
        },
        ref: { en: "Sahih Muslim 2003", ja: "サヒーフ・ムスリム 2003", id: "Shahih Muslim 2003", ar: "صحيح مسلم ٢٠٠٣" },
        link: "https://sunnah.com/muslim:2003a",
      },
    ],
    extra: {
      title: {
        en: "Tips for food in Japan (and for hosting Muslim guests)",
        ja: "日本での食事のヒント（ムスリムのお客様をおもてなしする方へ）",
        id: "Tips makanan di Jepang (dan untuk menjamu tamu Muslim)",
        ar: "نصائح للطعام في اليابان (ولاستضافة ضيوف مسلمين)",
      },
      items: [
        {
          en: "On labels, check for pork words: 豚肉, ポーク, ポークエキス, ラード (lard), and ゼラチン (gelatin, often from pigs).",
          ja: "原材料表示で、豚肉・ポーク・ポークエキス・ラード・ゼラチン（豚由来が多い）を確認しましょう。",
          id: "Pada label, periksa kata-kata babi: 豚肉, ポーク, ポークエキス, ラード (lemak babi), dan ゼラチン (gelatin, sering dari babi).",
          ar: "اقرأ المكوّنات وابحث عن كلمات الخنزير: 豚肉 و ポーク و ポークエキス و ラード (دهن الخنزير) و ゼラチン (جيلاتين، وكثيرًا ما يكون من الخنزير).",
        },
        {
          en: "Many Japanese seasonings contain alcohol: 酒, 料理酒, みりん (mirin) and 洋酒. Please leave them out when cooking for Muslim guests, or ask first.",
          ja: "日本の調味料には、酒・料理酒・みりん・洋酒などアルコールを含むものが多くあります。ムスリムのための料理には使わないか、事前に確認してください。",
          id: "Banyak bumbu Jepang mengandung alkohol: 酒, 料理酒, みりん (mirin), dan 洋酒. Mohon jangan memakainya dalam masakan untuk tamu Muslim, atau tanyakan dulu.",
          ar: "كثير من المنكّهات اليابانية فيها كحول: 酒 و 料理酒 و みりん (ميرين) و 洋酒، فلا تستعملها في طعام الضيوف المسلمين، أو اسأل قبل ذلك.",
        },
        {
          en: "Safe and easy choices for guests: fish and seafood, vegetables, rice, tofu, fruit, and drinks without alcohol. Showing the ingredient label is always appreciated.",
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
    title: { en: "Women in Islam", ja: "イスラームにおける女性", id: "Perempuan dalam Islam", ar: "المرأة في الإسلام" },
    summary: {
      en: "Equal in faith and reward, honoured as mothers, wives and daughters.",
      ja: "信仰と報奨において平等であり、母・妻・娘として大切にされる存在です。",
      id: "Setara dalam iman dan pahala, dimuliakan sebagai ibu, istri, dan anak perempuan.",
      ar: "مساوية للرجل في الإيمان والجزاء، مكرّمة أمًّا وزوجةً وبنتًا.",
    },
    points: [
      {
        en: "Men and women are equal before Allah in human dignity and in reward: each will be rewarded for their own faith and good deeds.",
        ja: "男性と女性は、人としての尊さと報奨において、アッラーの前で平等です。それぞれが自分の信仰と善い行いに対して報われます。",
        id: "Laki-laki dan perempuan setara di hadapan Allah dalam kemuliaan dan pahala: masing-masing diberi balasan atas iman dan amal baiknya.",
        ar: "الرجل والمرأة سواء عند الله في الكرامة والجزاء، وكلٌّ يُجزى بإيمانه وعمله الصالح.",
      },
      {
        en: "The mother has a very high place: the Prophet ﷺ named her three times before the father as the person most deserving of good treatment.",
        ja: "母親はとても高い位置にあります。預言者ﷺは、最も大切に接すべき人として、父親より先に三度、母親の名を挙げました。",
        id: "Ibu memiliki kedudukan yang sangat tinggi: Nabi ﷺ menyebutnya tiga kali sebelum ayah sebagai orang yang paling berhak diperlakukan dengan baik.",
        ar: "للأم مكانة عظيمة؛ فقد ذكرها النبي ﷺ ثلاث مرات قبل الأب بوصفها أحق الناس بحسن الصحبة.",
      },
      {
        en: "Husbands are commanded to live with their wives in kindness, and the Prophet ﷺ urged everyone to treat women well.",
        ja: "夫は妻とやさしく暮らすよう命じられており、預言者ﷺは女性を大切にするよう人々に勧めました。",
        id: "Para suami diperintahkan bergaul dengan istri mereka secara baik, dan Nabi ﷺ berpesan agar semua orang memperlakukan perempuan dengan baik.",
        ar: "أُمر الأزواج بمعاشرة زوجاتهم بالمعروف، وأوصى النبي ﷺ بالنساء خيرًا.",
      },
      {
        en: "A woman's consent is needed for her marriage, and her bridal gift (mahr) belongs to her. Modesty in dress and behaviour is asked of both men and women (Qur'an 24:30–31).",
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
          en: "“Whoever does righteousness, whether male or female, while he is a believer - We will surely cause him to live a good life, and We will surely give them their reward [in the Hereafter] according to the best of what they used to do.”",
          ja: "（意味）男性であれ女性であれ、信仰して善い行いをする者には、われは必ず良い人生を送らせ、かれらが行ったことの最も良いものに応じて報いを与える。",
          id: "“Barangsiapa mengerjakan kebajikan, baik laki-laki maupun perempuan dalam keadaan beriman, maka pasti akan Kami berikan kepadanya kehidupan yang baik dan akan Kami beri balasan dengan pahala yang lebih baik dari apa yang telah mereka kerjakan.”",
          ar: "",
        },
        ref: { en: "Qur'an, An-Nahl 16:97", ja: "クルアーン 蜜蜂章 16:97", id: "QS An-Nahl 16:97", ar: "سورة النحل ٩٧" },
        link: "https://quran.com/16/97",
      },
      {
        kind: "hadith",
        ar: "يَا رَسُولَ اللَّهِ مَنْ أَحَقُّ بِحُسْنِ صَحَابَتِي؟ قَالَ: «أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «ثُمَّ أَبُوكَ»",
        meaning: {
          en: "A man asked: “O Messenger of Allah, who most deserves my good companionship?” He ﷺ said: “Your mother.” He asked: “Then who?” He said: “Your mother.” He asked: “Then who?” He said: “Your mother.” He asked: “Then who?” He said: “Then your father.”",
          ja: "ある人が尋ねました。「アッラーの使徒よ、私が最も大切に接すべき人は誰ですか。」預言者ﷺは「あなたの母です」と答えました。「その次は。」「あなたの母です。」「その次は。」「あなたの母です。」「その次は。」「それからあなたの父です。」",
          id: "Seorang laki-laki bertanya: “Wahai Rasulullah, siapa yang paling berhak aku perlakukan dengan baik?” Beliau ﷺ menjawab: “Ibumu.” Ia bertanya: “Lalu siapa?” Beliau menjawab: “Ibumu.” Ia bertanya: “Lalu siapa?” Beliau menjawab: “Ibumu.” Ia bertanya: “Lalu siapa?” Beliau menjawab: “Kemudian ayahmu.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 5971", ja: "サヒーフ・ブハーリー 5971", id: "Shahih al-Bukhari 5971", ar: "صحيح البخاري ٥٩٧١" },
        link: "https://sunnah.com/bukhari:5971",
      },
      {
        kind: "quran",
        ar: "وَعَاشِرُوهُنَّ بِٱلْمَعْرُوفِ",
        meaning: {
          en: "“...And live with them in kindness...”",
          ja: "（意味）……そして彼女たちと、やさしく、良識をもって暮らしなさい……",
          id: "“...Dan bergaullah dengan mereka menurut cara yang patut...”",
          ar: "",
        },
        ref: { en: "Qur'an, An-Nisa' 4:19 (part)", ja: "クルアーン 女性章 4:19（一部）", id: "QS An-Nisa' 4:19 (sebagian)", ar: "سورة النساء ١٩ (جزء)" },
        link: "https://quran.com/4/19",
      },
      {
        kind: "hadith",
        ar: "اسْتَوْصُوا بِالنِّسَاءِ",
        meaning: {
          en: "The Prophet ﷺ said: “Treat women well.” (He began and ended his words with this advice.)",
          ja: "預言者ﷺは言いました。「女性を大切にしなさい。」（預言者ﷺはこの言葉でお話を始め、この言葉で締めくくりました。）",
          id: "Nabi ﷺ bersabda: “Berbuat baiklah kepada perempuan.” (Beliau memulai dan menutup sabdanya dengan pesan ini.)",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 3331", ja: "サヒーフ・ブハーリー 3331", id: "Shahih al-Bukhari 3331", ar: "صحيح البخاري ٣٣٣١" },
        link: "https://sunnah.com/bukhari:3331",
      },
    ],
  },
  {
    slug: "children",
    icon: "baby",
    title: { en: "Children in Islam", ja: "イスラームにおける子ども", id: "Anak dalam Islam", ar: "الطفل في الإسلام" },
    summary: {
      en: "Children are a gift and a trust: they deserve mercy, fairness and a good upbringing.",
      ja: "子どもはアッラーからの贈り物であり、預かりものです。慈しみ、公平さ、良い教育を受ける権利があります。",
      id: "Anak adalah anugerah dan amanah: mereka berhak mendapat kasih sayang, keadilan, dan pendidikan yang baik.",
      ar: "الأبناء نعمة وأمانة، لهم حق الرحمة والعدل وحسن التربية.",
    },
    points: [
      {
        en: "Children are a joy and a beauty of this life, and a trust from Allah that parents will be asked about.",
        ja: "子どもはこの世の喜びであり飾りです。そして、親が責任を問われる、アッラーからの預かりものでもあります。",
        id: "Anak adalah kebahagiaan dan perhiasan hidup dunia, sekaligus amanah dari Allah yang akan ditanyakan kepada orang tua.",
        ar: "الأبناء زينة الحياة الدنيا وبهجتها، وأمانة من الله يُسأل عنها الوالدان.",
      },
      {
        en: "Mercy and affection are part of faith: the Prophet ﷺ kissed and played with his grandchildren.",
        ja: "慈しみと愛情は信仰の一部です。預言者ﷺは孫たちにキスをし、一緒に遊びました。",
        id: "Kasih sayang adalah bagian dari iman: Nabi ﷺ mencium dan bermain dengan cucu-cucunya.",
        ar: "الرحمة والحنان من الإيمان؛ فقد كان النبي ﷺ يقبّل أحفاده ويلاعبهم.",
      },
      {
        en: "Parents must be fair between their children, sons and daughters alike.",
        ja: "親は、息子にも娘にも、子どもたちを公平に扱わなければなりません。",
        id: "Orang tua wajib adil di antara anak-anaknya, baik laki-laki maupun perempuan.",
        ar: "يجب على الوالدين العدل بين الأبناء، ذكورًا وإناثًا.",
      },
      {
        en: "A good upbringing — teaching children faith, good manners and kindness — is one of the best things parents can give. Our Saturday children's classes help with this.",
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
          en: "“Wealth and children are [but] adornment of the worldly life. But the enduring good deeds are better to your Lord for reward and better for [one's] hope.”",
          ja: "（意味）財産と子どもは、この世の生活の飾りである。しかし永く残る善い行いこそ、主のもとで報いにおいても希望においても、より良いものである。",
          id: "“Harta dan anak-anak adalah perhiasan kehidupan dunia tetapi amal kebajikan yang terus menerus adalah lebih baik pahalanya di sisi Tuhanmu serta lebih baik untuk menjadi harapan.”",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Kahf 18:46", ja: "クルアーン 洞窟章 18:46", id: "QS Al-Kahf 18:46", ar: "سورة الكهف ٤٦" },
        link: "https://quran.com/18/46",
      },
      {
        kind: "hadith",
        ar: "قَبَّلَ رَسُولُ اللَّهِ صلى الله عليه وسلم الْحَسَنَ بْنَ عَلِيٍّ ... فَقَالَ الأَقْرَعُ: إِنَّ لِي عَشَرَةً مِنَ الْوَلَدِ مَا قَبَّلْتُ مِنْهُمْ أَحَدًا. فَنَظَرَ إِلَيْهِ رَسُولُ اللَّهِ صلى الله عليه وسلم ثُمَّ قَالَ: «مَنْ لاَ يَرْحَمُ لاَ يُرْحَمُ»",
        meaning: {
          en: "The Prophet ﷺ kissed his grandson al-Hasan. Al-Aqra' said: “I have ten children and I have never kissed any of them.” The Prophet ﷺ looked at him and said: “Whoever does not show mercy will not be shown mercy.”",
          ja: "預言者ﷺが孫のハサンにキスをすると、アクラウが言いました。「私には十人の子どもがいるが、一人にもキスをしたことがない。」預言者ﷺは彼を見て言いました。「慈しまない者は、慈しまれない。」",
          id: "Nabi ﷺ mencium cucunya, al-Hasan. Al-Aqra' berkata: “Aku punya sepuluh anak dan tidak pernah mencium seorang pun dari mereka.” Nabi ﷺ memandangnya lalu bersabda: “Siapa yang tidak menyayangi, tidak akan disayangi.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 5997", ja: "サヒーフ・ブハーリー 5997", id: "Shahih al-Bukhari 5997", ar: "صحيح البخاري ٥٩٩٧" },
        link: "https://sunnah.com/bukhari:5997",
      },
      {
        kind: "hadith",
        ar: "فَاتَّقُوا اللَّهَ، وَاعْدِلُوا بَيْنَ أَوْلاَدِكُمْ",
        meaning: {
          en: "The Prophet ﷺ said: “Fear Allah, and be fair between your children.”",
          ja: "預言者ﷺは言いました。「アッラーを畏れ、子どもたちの間で公平にしなさい。」",
          id: "Nabi ﷺ bersabda: “Bertakwalah kepada Allah dan berlaku adillah di antara anak-anakmu.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 2587", ja: "サヒーフ・ブハーリー 2587", id: "Shahih al-Bukhari 2587", ar: "صحيح البخاري ٢٥٨٧" },
        link: "https://sunnah.com/bukhari:2587",
      },
      {
        kind: "quran",
        ar: "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوا۟ قُوٓا۟ أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًا",
        meaning: {
          en: "“O you who have believed, protect yourselves and your families from a Fire...”",
          ja: "（意味）信仰する者たちよ、自分自身と家族を（地獄の）火から守りなさい……",
          id: "“Wahai orang-orang yang beriman! Peliharalah dirimu dan keluargamu dari api neraka...”",
          ar: "",
        },
        ref: { en: "Qur'an, At-Tahrim 66:6 (part)", ja: "クルアーン 禁止章 66:6（一部）", id: "QS At-Tahrim 66:6 (sebagian)", ar: "سورة التحريم ٦ (جزء)" },
        link: "https://quran.com/66/6",
      },
    ],
  },
  {
    slug: "marriage",
    icon: "rings",
    title: { en: "Marriage in Islam", ja: "イスラームにおける結婚", id: "Pernikahan dalam Islam", ar: "الزواج في الإسلام" },
    summary: {
      en: "A bond of tranquility, love and mercy, built on consent, good character and kindness.",
      ja: "同意・良い人格・思いやりの上に築かれる、安らぎと愛と慈しみの絆です。",
      id: "Ikatan ketenangan, cinta, dan kasih sayang, dibangun di atas persetujuan, akhlak yang baik, dan kebaikan.",
      ar: "رباط سكينة ومودة ورحمة، يقوم على الرضا وحسن الخلق والمعاملة بالمعروف.",
    },
    points: [
      {
        en: "Allah made marriage a source of peace, love and mercy between husband and wife.",
        ja: "アッラーは結婚を、夫と妻の間の安らぎ、愛、慈しみの源とされました。",
        id: "Allah menjadikan pernikahan sebagai sumber ketenangan, cinta, dan kasih sayang antara suami dan istri.",
        ar: "جعل الله الزواج سكنًا ومودةً ورحمةً بين الزوجين.",
      },
      {
        en: "Marriage needs the woman's consent: the Prophet ﷺ said she must be asked.",
        ja: "結婚には女性本人の同意が必要です。預言者ﷺは、本人に尋ねなければならないと言いました。",
        id: "Pernikahan memerlukan persetujuan perempuan: Nabi ﷺ bersabda bahwa ia harus dimintai izin.",
        ar: "لا بد في الزواج من رضا المرأة، فقد أمر النبي ﷺ باستئذانها.",
      },
      {
        en: "The husband gives his wife a bridal gift (mahr) as a sign of respect; it is hers alone.",
        ja: "夫は敬意のしるしとして妻に婚資（マフル）を贈ります。それは妻だけのものです。",
        id: "Suami memberikan mahar kepada istri sebagai tanda penghormatan; mahar itu sepenuhnya milik istri.",
        ar: "يقدّم الزوج لزوجته المهر إكرامًا لها، وهو حقٌّ خالص لها.",
      },
      {
        en: "Choose a spouse for faith and good character. At home, the Prophet ﷺ helped his family with the housework.",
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
          en: "“And of His signs is that He created for you from yourselves mates that you may find tranquility in them; and He placed between you affection and mercy. Indeed in that are signs for a people who give thought.”",
          ja: "（意味）かれの印の一つは、あなたがた自身の中から配偶者を創り、あなたがたがその人のもとで安らぎを得られるようにし、あなたがたの間に愛情と慈しみを置かれたことである。まことにそこには、よく考える人々への印がある。",
          id: "“Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan diantaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.”",
          ar: "",
        },
        ref: { en: "Qur'an, Ar-Rum 30:21", ja: "クルアーン ビザンチン章 30:21", id: "QS Ar-Rum 30:21", ar: "سورة الروم ٢١" },
        link: "https://quran.com/30/21",
      },
      {
        kind: "hadith",
        ar: "لاَ تُنْكَحُ الأَيِّمُ حَتَّى تُسْتَأْمَرَ، وَلاَ تُنْكَحُ الْبِكْرُ حَتَّى تُسْتَأْذَنَ",
        meaning: {
          en: "The Prophet ﷺ said: “A previously married woman is not to be married until she is consulted, and a woman who has never married is not to be married until her permission is asked.”",
          ja: "預言者ﷺは言いました。「結婚歴のある女性は本人に相談するまで、結婚したことのない女性は本人の許しを得るまで、結婚させてはならない。」",
          id: "Nabi ﷺ bersabda: “Seorang janda tidak boleh dinikahkan sampai ia dimintai pendapat, dan seorang gadis tidak boleh dinikahkan sampai dimintai izinnya.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 5136", ja: "サヒーフ・ブハーリー 5136", id: "Shahih al-Bukhari 5136", ar: "صحيح البخاري ٥١٣٦" },
        link: "https://sunnah.com/bukhari:5136",
      },
      {
        kind: "quran",
        ar: "وَءَاتُوا۟ ٱلنِّسَآءَ صَدُقَـٰتِهِنَّ نِحْلَةً ۚ فَإِن طِبْنَ لَكُمْ عَن شَىْءٍ مِّنْهُ نَفْسًا فَكُلُوهُ هَنِيٓـًٔا مَّرِيٓـًٔا",
        meaning: {
          en: "“And give the women [upon marriage] their [bridal] gifts graciously. But if they give up willingly to you anything of it, then take it in satisfaction and ease.”",
          ja: "（意味）女性たちには、結婚の贈り物（マフル）を快く与えなさい。もし彼女たちが自ら進んでその一部をあなたがたに譲るなら、それを気持ちよく受け取りなさい。",
          id: "“Dan berikanlah maskawin (mahar) kepada perempuan (yang kamu nikahi) sebagai pemberian yang penuh kerelaan. Kemudian, jika mereka menyerahkan kepada kamu sebagian dari (maskawin) itu dengan senang hati, maka terimalah dan nikmatillah pemberian itu dengan senang hati.”",
          ar: "",
        },
        ref: { en: "Qur'an, An-Nisa' 4:4", ja: "クルアーン 女性章 4:4", id: "QS An-Nisa' 4:4", ar: "سورة النساء ٤" },
        link: "https://quran.com/4/4",
      },
      {
        kind: "hadith",
        ar: "تُنْكَحُ الْمَرْأَةُ لأَرْبَعٍ: لِمَالِهَا وَلِحَسَبِهَا وَجَمَالِهَا وَلِدِينِهَا، فَاظْفَرْ بِذَاتِ الدِّينِ تَرِبَتْ يَدَاكَ",
        meaning: {
          en: "The Prophet ﷺ said: “A woman is married for four things: her wealth, her family, her beauty and her religion. So be sure to choose the one with religion.”",
          ja: "預言者ﷺは言いました。「女性は四つのことで妻に選ばれる。財産、家柄、美しさ、そして信仰である。だから、必ず信仰のある人を選びなさい。」",
          id: "Nabi ﷺ bersabda: “Perempuan dinikahi karena empat hal: hartanya, keturunannya, kecantikannya, dan agamanya. Maka utamakanlah yang beragama.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 5090", ja: "サヒーフ・ブハーリー 5090", id: "Shahih al-Bukhari 5090", ar: "صحيح البخاري ٥٠٩٠" },
        link: "https://sunnah.com/bukhari:5090",
      },
      {
        kind: "hadith",
        ar: "كَانَ يَكُونُ فِي مِهْنَةِ أَهْلِهِ ... فَإِذَا حَضَرَتِ الصَّلاَةُ خَرَجَ إِلَى الصَّلاَةِ",
        meaning: {
          en: "'A'ishah was asked what the Prophet ﷺ did at home. She said: “He used to help his family with their work, and when the time for prayer came, he went out to pray.”",
          ja: "アーイシャは、預言者ﷺが家で何をしていたかと尋ねられ、こう答えました。「家族の仕事を手伝っていました。そして礼拝の時間になると、礼拝に出かけました。」",
          id: "'Aisyah ditanya apa yang dilakukan Nabi ﷺ di rumah. Ia menjawab: “Beliau biasa membantu pekerjaan keluarganya, dan bila tiba waktu salat, beliau keluar untuk salat.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 676", ja: "サヒーフ・ブハーリー 676", id: "Shahih al-Bukhari 676", ar: "صحيح البخاري ٦٧٦" },
        link: "https://sunnah.com/bukhari:676",
      },
    ],
  },
  {
    slug: "hijab",
    icon: "hijab",
    title: { en: "Hijab and modesty", ja: "ヒジャーブと慎み", id: "Hijab dan rasa malu", ar: "الحجاب والحياء" },
    summary: {
      en: "Why Muslim women cover their hair, and why modesty is asked of men too.",
      ja: "ムスリム女性が髪を覆う理由と、男性にも慎みが求められていることについて。",
      id: "Mengapa perempuan Muslim menutup rambutnya, dan mengapa laki-laki juga diminta menjaga diri.",
      ar: "لماذا تغطي المرأة المسلمة شعرها، ولماذا يُطلب الحياء من الرجال أيضًا.",
    },
    points: [
      {
        en: "Hijab means “covering”. A Muslim woman covers her hair and body in front of men other than her husband and her mahram (close male relatives she can never marry, such as her father, brothers, sons and uncles). She does this as worship, because Allah asked it.",
        ja: "ヒジャーブとは「覆うもの」という意味です。ムスリムの女性は、夫とマフラム（父・兄弟・息子・おじなど、結婚することが決してできない近親の男性）以外の男性の前では、髪と体を覆います。アッラーが命じられたことなので、崇拝として行っています。",
        id: "Hijab berarti “penutup”. Perempuan Muslim menutup rambut dan tubuhnya di hadapan laki-laki selain suami dan mahramnya (kerabat laki-laki yang tidak boleh dinikahinya selamanya, seperti ayah, saudara laki-laki, anak laki-laki, dan paman). Ia melakukannya sebagai ibadah, karena Allah memerintahkannya.",
        ar: "الحجاب هو الستر؛ تستر المرأة المسلمة شعرها وجسدها أمام الرجال من غير زوجها ومحارمها، عبادةً لله لأنه أمر بذلك.",
      },
      {
        en: "Modesty is for men too: Allah tells believing men first to lower their gaze and guard their chastity, and men also dress modestly.",
        ja: "慎みは男性にも求められています。アッラーはまず信仰する男性に、視線を下げ、貞節を守るよう命じています。男性も控えめな服装をします。",
        id: "Kesopanan juga untuk laki-laki: Allah lebih dulu memerintahkan laki-laki beriman untuk menjaga pandangan dan kehormatannya, dan laki-laki juga berpakaian sopan.",
        ar: "الحياء للرجال أيضًا؛ فقد أمر الله المؤمنين أولًا بغض البصر وحفظ الفروج، والرجال كذلك يلبسون لباسًا محتشمًا.",
      },
      {
        en: "Hijab is a sign of dignity and protection, not a sign of being less. Muslim women with hijab study, work and take part in society.",
        ja: "ヒジャーブは尊厳と守りのしるしであり、劣っているというしるしではありません。ヒジャーブを着けたムスリム女性も、学び、働き、社会で活躍しています。",
        id: "Hijab adalah tanda kehormatan dan perlindungan, bukan tanda kekurangan. Perempuan Muslim berhijab tetap belajar, bekerja, dan berperan di masyarakat.",
        ar: "الحجاب علامة كرامة وصيانة لا علامة نقص، والمسلمات المحجبات يتعلّمن ويعملن ويشاركن في المجتمع.",
      },
      {
        en: "If you meet a sister with hijab: talk to her normally and kindly. Please don't ask her to take it off for photos or events.",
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
          en: "Tell the believing men to reduce [some] of their vision and guard their private parts. That is purer for them. Indeed, Allah is [fully] Aware of what they do.",
          ja: "（意味）信仰する男性たちに言いなさい。視線を下げ、貞節を守るように。それはかれらにとって、より清いことである。まことにアッラーは、かれらの行いをよくご存じである。",
          id: "Katakanlah kepada laki-laki yang beriman, agar mereka menjaga pandangannya, dan memelihara kemaluannya; yang demikian itu lebih suci bagi mereka. Sungguh, Allah Maha Mengetahui apa yang mereka perbuat.",
          ar: "",
        },
        ref: { en: "Qur'an, An-Nur 24:30", ja: "クルアーン 御光章 24:30", id: "QS An-Nur 24:30", ar: "سورة النور ٣٠" },
        link: "https://quran.com/24/30",
      },
      {
        kind: "quran",
        ar: "وَقُل لِّلۡمُؤۡمِنَٰتِ يَغۡضُضۡنَ مِنۡ أَبۡصَٰرِهِنَّ وَيَحۡفَظۡنَ فُرُوجَهُنَّ وَلَا يُبۡدِينَ زِينَتَهُنَّ إِلَّا مَا ظَهَرَ مِنۡهَاۖ وَلۡيَضۡرِبۡنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ",
        meaning: {
          en: "And tell the believing women to reduce [some] of their vision and guard their private parts and not expose their adornment except that which [necessarily] appears thereof and to wrap [a portion of] their headcovers over their chests...",
          ja: "（意味）また信仰する女性たちに言いなさい。視線を下げ、貞節を守り、自然に表れるもの以外の飾りを見せないように。そして頭の覆い（ヒマール）を胸元まで垂らすように……",
          id: "Dan katakanlah kepada para perempuan yang beriman, agar mereka menjaga pandangannya, dan memelihara kemaluannya, dan janganlah menampakkan perhiasannya (auratnya), kecuali yang (biasa) terlihat. Dan hendaklah mereka menutupkan kain kerudung ke dadanya...",
          ar: "",
        },
        ref: { en: "Qur'an, An-Nur 24:31 (part)", ja: "クルアーン 御光章 24:31（一部）", id: "QS An-Nur 24:31 (sebagian)", ar: "سورة النور ٣١ (جزء)" },
        link: "https://quran.com/24/31",
      },
      {
        kind: "quran",
        ar: "يَـٰٓأَيُّهَا ٱلنَّبِيُّ قُل لِّأَزۡوَٰجِكَ وَبَنَاتِكَ وَنِسَآءِ ٱلۡمُؤۡمِنِينَ يُدۡنِينَ عَلَيۡهِنَّ مِن جَلَٰبِيبِهِنَّۚ ذَٰلِكَ أَدۡنَىٰٓ أَن يُعۡرَفۡنَ فَلَا يُؤۡذَيۡنَۗ وَكَانَ ٱللَّهُ غَفُورٗا رَّحِيمٗا",
        meaning: {
          en: "O Prophet, tell your wives and your daughters and the women of the believers to bring down over themselves [part] of their outer garments. That is more suitable that they will be known and not be abused. And ever is Allah Forgiving and Merciful.",
          ja: "（意味）預言者よ、あなたの妻たち、娘たち、そして信仰する女性たちに、外衣を身にまとうよう言いなさい。そうすれば（慎み深い女性だと）分かり、嫌な思いをさせられずにすむ。アッラーは寛容で慈悲深いお方である。",
          id: "Wahai Nabi! Katakanlah kepada istri-istrimu, anak-anak perempuanmu dan istri-istri orang mukmin, “Hendaklah mereka menutupkan jilbabnya ke seluruh tubuh mereka.” Yang demikian itu agar mereka lebih mudah untuk dikenali, sehingga mereka tidak diganggu. Dan Allah Maha Pengampun, Maha Penyayang.",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Ahzab 33:59", ja: "クルアーン 部族連合章 33:59", id: "QS Al-Ahzab 33:59", ar: "سورة الأحزاب ٥٩" },
        link: "https://quran.com/33/59",
      },
      {
        kind: "hadith",
        ar: "دَعْهُ فَإِنَّ الْحَيَاءَ مِنَ الإِيمَانِ",
        meaning: {
          en: "The Prophet ﷺ passed by a man of the Ansar who was admonishing his brother about his shyness, and said: “Leave him, for modesty is part of faith.”",
          ja: "預言者ﷺは、アンサールのある男性が兄弟の恥じらい深さをいさめているところを通りかかり、言いました。「放っておきなさい。慎み（ハヤー）は信仰の一部なのだから。」",
          id: "Nabi ﷺ melewati seorang laki-laki Anshar yang sedang menasihati saudaranya tentang rasa malunya, lalu bersabda: “Biarkan dia, karena rasa malu adalah bagian dari iman.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 24", ja: "サヒーフ・ブハーリー 24", id: "Shahih al-Bukhari 24", ar: "صحيح البخاري ٢٤" },
        link: "https://sunnah.com/bukhari:24",
      },
    ],
  },
  {
    slug: "parents",
    icon: "parents",
    title: { en: "Parents in Islam", ja: "イスラームにおける両親", id: "Orang tua dalam Islam", ar: "الوالدان في الإسلام" },
    summary: {
      en: "After worshipping Allah alone, kindness to parents is one of the greatest deeds.",
      ja: "アッラーだけを崇拝することに次いで、両親への孝行は最も大切な行いの一つです。",
      id: "Setelah menyembah Allah semata, berbakti kepada orang tua adalah salah satu amal terbesar.",
      ar: "بعد عبادة الله وحده، يأتي برّ الوالدين من أعظم الأعمال.",
    },
    points: [
      {
        en: "In the Qur'an, Allah often mentions kindness to parents right after the command to worship Him alone.",
        ja: "クルアーンでは、アッラーだけを崇拝せよという命令のすぐ後に、両親への孝行がよく述べられています。",
        id: "Dalam Al-Qur'an, Allah sering menyebut berbakti kepada orang tua tepat setelah perintah menyembah-Nya semata.",
        ar: "كثيرًا ما يقرن الله في القرآن الأمر بالإحسان إلى الوالدين بالأمر بعبادته وحده.",
      },
      {
        en: "The Prophet ﷺ said that, after prayer on time, kindness to parents is among the deeds Allah loves most.",
        ja: "預言者ﷺは、時間通りの礼拝に次いで、両親への孝行がアッラーの最も愛される行いの一つだと言いました。",
        id: "Nabi ﷺ bersabda bahwa setelah salat tepat waktu, berbakti kepada orang tua termasuk amal yang paling dicintai Allah.",
        ar: "أخبر النبي ﷺ أن برّ الوالدين من أحب الأعمال إلى الله بعد الصلاة على وقتها.",
      },
      {
        en: "Speak to them gently and never with anger, not even a word like “uff”. Help them, thank them, and make du'a for them.",
        ja: "両親にはやさしく話し、決して怒らないこと。「ちぇっ」といういら立ちの一言さえ言わないように。手伝い、感謝し、両親のために祈りましょう。",
        id: "Bicaralah kepada mereka dengan lembut, jangan pernah marah, bahkan berkata “ah” pun jangan. Bantu mereka, berterima kasihlah, dan doakan mereka.",
        ar: "خاطبهما بلين، ولا تغضب عليهما ولا تقل لهما «أُفّ»، وأعنهما واشكرهما وادعُ لهما.",
      },
      {
        en: "The mother is mentioned three times before the father, because of all she went through in pregnancy, birth and raising us.",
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
          en: "And your Lord has decreed that you worship not except Him, and to parents, good treatment. Whether one or both of them reach old age [while] with you, say not to them [so much as], “uff,” and do not repel them but speak to them a noble word. And lower to them the wing of humility out of mercy and say, “My Lord, have mercy upon them as they brought me up [when I was] small.”",
          ja: "（意味）あなたの主は、かれ以外の何ものも崇拝してはならないこと、そして両親に孝行することを定められた。両親のどちらか、または二人ともが、あなたのもとで老年に達しても、「ちぇっ」とも言ってはならず、きつく当たってはならない。敬意のこもった言葉をかけなさい。慈しみの心から、両親に謙虚な翼を低く垂れ、「主よ、私が幼いとき両親が私を育ててくれたように、二人を慈しんでください」と言いなさい。",
          id: "Dan Tuhanmu telah memerintahkan agar kamu jangan menyembah selain Dia dan hendaklah berbuat baik kepada ibu bapak. Jika salah seorang di antara keduanya atau kedua-duanya sampai berusia lanjut dalam pemeliharaanmu, maka sekali-kali janganlah engkau mengatakan kepada keduanya perkataan “ah” dan janganlah engkau membentak keduanya, dan ucapkanlah kepada keduanya perkataan yang baik. Dan rendahkanlah dirimu terhadap keduanya dengan penuh kasih sayang dan ucapkanlah, “Wahai Tuhanku! Sayangilah keduanya sebagaimana mereka berdua telah mendidik aku pada waktu kecil.”",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Isra' 17:23–24", ja: "クルアーン 夜の旅章 17:23〜24", id: "QS Al-Isra' 17:23–24", ar: "سورة الإسراء ٢٣–٢٤" },
        link: "https://quran.com/17/23-24",
      },
      {
        kind: "quran",
        ar: "وَوَصَّيۡنَا ٱلۡإِنسَٰنَ بِوَٰلِدَيۡهِ حَمَلَتۡهُ أُمُّهُۥ وَهۡنًا عَلَىٰ وَهۡنٖ وَفِصَٰلُهُۥ فِي عَامَيۡنِ أَنِ ٱشۡكُرۡ لِي وَلِوَٰلِدَيۡكَ إِلَيَّ ٱلۡمَصِيرُ",
        meaning: {
          en: "And We have enjoined upon man [care] for his parents. His mother carried him, [increasing her] in weakness upon weakness, and his weaning is in two years. Be grateful to Me and to your parents; to Me is the [final] destination.",
          ja: "（意味）われは人間に、両親を大切にするよう命じた。母親は弱さの上に弱さを重ねながらかれを身ごもり、二年で乳離れさせた。「われと、あなたの両親に感謝しなさい。帰り着く所はわれのもとである。」",
          id: "Dan Kami perintahkan kepada manusia (agar berbuat baik) kepada kedua orang tuanya. Ibunya telah mengandungnya dalam keadaan lemah yang bertambah-tambah, dan menyapihnya dalam usia dua tahun. Bersyukurlah kepada-Ku dan kepada kedua orang tuamu. Hanya kepada Aku kembalimu.",
          ar: "",
        },
        ref: { en: "Qur'an, Luqman 31:14", ja: "クルアーン ルクマーン章 31:14", id: "QS Luqman 31:14", ar: "سورة لقمان ١٤" },
        link: "https://quran.com/31/14",
      },
      {
        kind: "hadith",
        ar: "سَأَلْتُ النَّبِيَّ ﷺ: أَىُّ الْعَمَلِ أَحَبُّ إِلَى اللَّهِ؟ قَالَ: «الصَّلاَةُ عَلَى وَقْتِهَا». قَالَ: ثُمَّ أَىٌّ؟ قَالَ: «ثُمَّ بِرُّ الْوَالِدَيْنِ». قَالَ: ثُمَّ أَىٌّ؟ قَالَ: «الْجِهَادُ فِي سَبِيلِ اللَّهِ»",
        meaning: {
          en: "Ibn Mas'ud asked the Prophet ﷺ which deed Allah loves most. He said: “Prayer at its proper time.” He asked: “Then what?” He said: “Then kindness to parents.” He asked: “Then what?” He said: “Striving in the cause of Allah.”",
          ja: "イブン・マスウードが預言者ﷺに、アッラーが最も愛される行いは何かと尋ねると、「時間通りの礼拝」と答えました。「その次は」と聞くと「両親への孝行」、「その次は」と聞くと「アッラーの道のために努めること」と答えました。",
          id: "Ibnu Mas'ud bertanya kepada Nabi ﷺ amal apa yang paling dicintai Allah. Beliau menjawab: “Salat pada waktunya.” Ia bertanya: “Kemudian apa?” Beliau menjawab: “Kemudian berbakti kepada kedua orang tua.” Ia bertanya: “Kemudian apa?” Beliau menjawab: “Berjuang di jalan Allah.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 5970", ja: "サヒーフ・ブハーリー 5970", id: "Shahih al-Bukhari 5970", ar: "صحيح البخاري ٥٩٧٠" },
        link: "https://sunnah.com/bukhari:5970",
      },
      {
        kind: "hadith",
        ar: "رَغِمَ أَنْفُ، ثُمَّ رَغِمَ أَنْفُ، ثُمَّ رَغِمَ أَنْفُ. قِيلَ: مَنْ يَا رَسُولَ اللَّهِ؟ قَالَ: «مَنْ أَدْرَكَ أَبَوَيْهِ عِنْدَ الْكِبَرِ أَحَدَهُمَا أَوْ كِلَيْهِمَا فَلَمْ يَدْخُلِ الْجَنَّةَ»",
        meaning: {
          en: "The Prophet ﷺ said: “May he be humbled, may he be humbled, may he be humbled!” It was asked: “Who, O Messenger of Allah?” He said: “The one who sees his parents, one or both of them, in their old age, and yet does not enter Paradise (by serving them).”",
          ja: "預言者ﷺは三度「その者は卑しめられよ」と言いました。「アッラーの使徒よ、誰のことですか」と尋ねられると、「年老いた両親の一方または両方と共にいながら、（両親に尽くすことで）天国に入れなかった者だ」と答えました。",
          id: "Nabi ﷺ bersabda: “Celakalah, celakalah, celakalah!” Ditanyakan: “Siapa, wahai Rasulullah?” Beliau menjawab: “Orang yang mendapati kedua orang tuanya, salah satu atau keduanya, di usia tua, namun ia tidak masuk surga (karena tidak berbakti kepada mereka).”",
          ar: "",
        },
        ref: { en: "Sahih Muslim 2551", ja: "サヒーフ・ムスリム 2551", id: "Shahih Muslim 2551", ar: "صحيح مسلم ٢٥٥١" },
        link: "https://sunnah.com/muslim:2551a",
      },
    ],
  },
  {
    slug: "elderly",
    icon: "elderly",
    title: { en: "Elderly people in Islam", ja: "イスラームにおける高齢者", id: "Lansia dalam Islam", ar: "كبار السن في الإسلام" },
    summary: {
      en: "Respect, patience and care for the elderly are part of a Muslim's character.",
      ja: "高齢者を敬い、忍耐強く接し、大切にすることは、ムスリムの人柄の一部です。",
      id: "Menghormati, bersabar, dan merawat lansia adalah bagian dari akhlak seorang Muslim.",
      ar: "توقير الكبير والصبر عليه والعناية به من أخلاق المسلم.",
    },
    points: [
      {
        en: "Islam teaches the young to respect the old: the young greet the old first, and we listen to them and give them the first place.",
        ja: "イスラームは、若い人が年長者を敬うことを教えています。若い人から先にあいさつし、年長者の話に耳を傾け、先を譲ります。",
        id: "Islam mengajarkan yang muda menghormati yang tua: yang muda memberi salam lebih dulu, mendengarkan mereka, dan mendahulukan mereka.",
        ar: "يعلّم الإسلام الصغير أن يوقّر الكبير: يبدؤه بالسلام، ويستمع إليه، ويقدّمه.",
      },
      {
        en: "The Qur'an speaks of old age with special care: when parents grow old, our gentleness towards them must grow too.",
        ja: "クルアーンは老年期について特に気遣いをもって述べています。両親が年老いたら、私たちのやさしさも深めなければなりません。",
        id: "Al-Qur'an menyebut usia lanjut dengan perhatian khusus: ketika orang tua menua, kelembutan kita kepada mereka harus bertambah.",
        ar: "ذكر القرآن الكِبَر بعناية خاصة؛ فإذا كبر الوالدان وجب أن يزداد لينُنا معهما.",
      },
      {
        en: "Caring for an elderly parent is a great door to Paradise, not a burden to be ashamed of.",
        ja: "年老いた親の世話をすることは、天国への大きな扉であり、恥ずかしい重荷ではありません。",
        id: "Merawat orang tua yang lanjut usia adalah pintu besar menuju surga, bukan beban yang memalukan.",
        ar: "رعاية الوالد المسنّ باب عظيم إلى الجنة، لا عبء يُستحيا منه.",
      },
      {
        en: "In Japan, many neighbours are elderly. Greeting them, helping with heavy bags, and checking on those who live alone is part of our faith.",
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
          en: "The Prophet ﷺ said: “The young should greet the old, the one passing by should greet the one sitting, and the small group should greet the large group.”",
          ja: "預言者ﷺは言いました。「若い者は年長者に、通りかかる者は座っている者に、少人数は大人数に、あいさつ（サラーム）をしなさい。」",
          id: "Nabi ﷺ bersabda: “Yang muda memberi salam kepada yang tua, yang lewat kepada yang duduk, dan yang sedikit kepada yang banyak.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 6231", ja: "サヒーフ・ブハーリー 6231", id: "Shahih al-Bukhari 6231", ar: "صحيح البخاري ٦٢٣١" },
        link: "https://sunnah.com/bukhari:6231",
      },
      {
        kind: "quran",
        ar: "وَقَضَىٰ رَبُّكَ أَلَّا تَعۡبُدُوٓاْ إِلَّآ إِيَّاهُ وَبِٱلۡوَٰلِدَيۡنِ إِحۡسَٰنًاۚ إِمَّا يَبۡلُغَنَّ عِندَكَ ٱلۡكِبَرَ أَحَدُهُمَآ أَوۡ كِلَاهُمَا فَلَا تَقُل لَّهُمَآ أُفّٖ وَلَا تَنۡهَرۡهُمَا وَقُل لَّهُمَا قَوۡلٗا كَرِيمٗا",
        meaning: {
          en: "And your Lord has decreed that you worship not except Him, and to parents, good treatment. Whether one or both of them reach old age [while] with you, say not to them [so much as], “uff,” and do not repel them but speak to them a noble word.",
          ja: "（意味）あなたの主は、かれ以外の何ものも崇拝してはならないこと、そして両親に孝行することを定められた。両親のどちらか、または二人ともが、あなたのもとで老年に達しても、「ちぇっ」とも言ってはならず、きつく当たってはならない。敬意のこもった言葉をかけなさい。",
          id: "Dan Tuhanmu telah memerintahkan agar kamu jangan menyembah selain Dia dan hendaklah berbuat baik kepada ibu bapak. Jika salah seorang di antara keduanya atau kedua-duanya sampai berusia lanjut dalam pemeliharaanmu, maka sekali-kali janganlah engkau mengatakan kepada keduanya perkataan “ah” dan janganlah engkau membentak keduanya, dan ucapkanlah kepada keduanya perkataan yang baik.",
          ar: "",
        },
        ref: { en: "Qur'an, Al-Isra' 17:23", ja: "クルアーン 夜の旅章 17:23", id: "QS Al-Isra' 17:23", ar: "سورة الإسراء ٢٣" },
        link: "https://quran.com/17/23",
      },
      {
        kind: "hadith",
        ar: "رَغِمَ أَنْفُ، ثُمَّ رَغِمَ أَنْفُ، ثُمَّ رَغِمَ أَنْفُ. قِيلَ: مَنْ يَا رَسُولَ اللَّهِ؟ قَالَ: «مَنْ أَدْرَكَ أَبَوَيْهِ عِنْدَ الْكِبَرِ أَحَدَهُمَا أَوْ كِلَيْهِمَا فَلَمْ يَدْخُلِ الْجَنَّةَ»",
        meaning: {
          en: "The Prophet ﷺ said: “May he be humbled, may he be humbled, may he be humbled!” It was asked: “Who, O Messenger of Allah?” He said: “The one who sees his parents, one or both of them, in their old age, and yet does not enter Paradise (by serving them).”",
          ja: "預言者ﷺは三度「その者は卑しめられよ」と言いました。「アッラーの使徒よ、誰のことですか」と尋ねられると、「年老いた両親の一方または両方と共にいながら、（両親に尽くすことで）天国に入れなかった者だ」と答えました。",
          id: "Nabi ﷺ bersabda: “Celakalah, celakalah, celakalah!” Ditanyakan: “Siapa, wahai Rasulullah?” Beliau menjawab: “Orang yang mendapati kedua orang tuanya, salah satu atau keduanya, di usia tua, namun ia tidak masuk surga (karena tidak berbakti kepada mereka).”",
          ar: "",
        },
        ref: { en: "Sahih Muslim 2551", ja: "サヒーフ・ムスリム 2551", id: "Shahih Muslim 2551", ar: "صحيح مسلم ٢٥٥١" },
        link: "https://sunnah.com/muslim:2551a",
      },
    ],
  },
];
