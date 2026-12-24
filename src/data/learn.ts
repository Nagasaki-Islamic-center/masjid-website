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
  icon: "book" | "utensils" | "heart" | "baby" | "rings";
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
        en: "Islam means submitting to the One God, Allah, with love and trust. A Muslim is a person who does this.",
        ja: "イスラームとは、唯一の神アッラーに、愛と信頼をもって身をゆだねることです。そうする人をムスリムと呼びます。",
        id: "Islam berarti berserah diri kepada Tuhan Yang Esa, Allah, dengan cinta dan kepercayaan. Muslim adalah orang yang melakukannya.",
        ar: "الإسلام هو الاستسلام لله الواحد محبةً وثقةً، والمسلم هو من يفعل ذلك.",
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
        en: "Halal means “permitted”. Most food is halal: vegetables, fruit, grains, rice, eggs, milk and fish. Allah asks us to eat what is lawful and good.",
        ja: "ハラールとは「許されたもの」という意味です。野菜、果物、穀物、米、卵、牛乳、魚など、ほとんどの食べ物はハラールです。アッラーは、合法で良いものを食べるよう命じています。",
        id: "Halal berarti “dibolehkan”. Sebagian besar makanan halal: sayuran, buah, biji-bijian, nasi, telur, susu, dan ikan. Allah memerintahkan kita makan yang halal dan baik.",
        ar: "الحلال هو المباح. وأكثر الطعام حلال: الخضار والفواكه والحبوب والأرز والبيض والحليب والسمك. وقد أمرنا الله أن نأكل الحلال الطيب.",
      },
      {
        en: "Haram means “forbidden”. Muslims do not eat pork or anything made from pigs, blood, or animals that died by themselves, and they do not drink alcohol or anything that intoxicates.",
        ja: "ハラームとは「禁じられたもの」という意味です。ムスリムは、豚肉や豚から作られたもの、血、自然死した動物を食べず、お酒など酔わせるものを飲みません。",
        id: "Haram berarti “dilarang”. Umat Islam tidak makan babi atau apa pun yang berasal dari babi, darah, atau bangkai, dan tidak minum minuman keras atau apa pun yang memabukkan.",
        ar: "الحرام هو الممنوع. لا يأكل المسلمون لحم الخنزير ولا ما يُصنع منه، ولا الدم ولا الميتة، ولا يشربون الخمر ولا كل مسكر.",
      },
      {
        en: "Meat such as beef and chicken is halal when the animal is slaughtered in the name of Allah. Many Muslims look for halal-certified meat. Scholars differ on some details, so Muslims follow what they have learned; please ask us if you are unsure.",
        ja: "牛肉や鶏肉などは、アッラーの御名を唱えて屠畜されたものであればハラールです。多くのムスリムはハラール認証の肉を選びます。細かな点では学者の間で意見が分かれることもあるので、分からないときはお気軽にお尋ねください。",
        id: "Daging seperti sapi dan ayam halal bila disembelih dengan menyebut nama Allah. Banyak Muslim mencari daging bersertifikat halal. Para ulama berbeda pendapat dalam beberapa rincian; silakan tanyakan kepada kami bila ragu.",
        ar: "اللحوم كلحم البقر والدجاج حلال إذا ذُبحت باسم الله، ويبحث كثير من المسلمين عن اللحم الحلال المعتمد. وللعلماء خلاف في بعض التفاصيل، فاسألنا إن لم تكن متأكدًا.",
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
          en: "Many Japanese seasonings contain alcohol: 酒, 料理酒, みりん (mirin) and 洋酒. Many Muslims avoid them, so ask before using them in a dish.",
          ja: "日本の調味料には、酒・料理酒・みりん・洋酒などアルコールを含むものが多くあります。避けるムスリムが多いので、料理に使う前に確認してください。",
          id: "Banyak bumbu Jepang mengandung alkohol: 酒, 料理酒, みりん (mirin), dan 洋酒. Banyak Muslim menghindarinya, jadi tanyakan dulu sebelum memakainya dalam masakan.",
          ar: "كثير من التوابل اليابانية فيها كحول: 酒 و 料理酒 و みりん (ميرين) و 洋酒، ويتجنبها كثير من المسلمين، فاسأل قبل استعمالها في الطبخ.",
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
        en: "Men and women are equal before Allah in faith, worship and reward. Each will be rewarded for their own good deeds.",
        ja: "男性と女性は、信仰・崇拝・報奨においてアッラーの前で平等です。それぞれが自分の善い行いに対して報われます。",
        id: "Laki-laki dan perempuan setara di hadapan Allah dalam iman, ibadah, dan pahala. Masing-masing diberi balasan atas amal baiknya.",
        ar: "الرجل والمرأة سواء عند الله في الإيمان والعبادة والجزاء، وكلٌّ يُجزى بعمله الصالح.",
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
        en: "Marriage needs the free consent of the woman. No one may force her.",
        ja: "結婚には女性本人の自由な同意が必要で、誰も彼女に強制することはできません。",
        id: "Pernikahan memerlukan persetujuan bebas dari perempuan. Tidak seorang pun boleh memaksanya.",
        ar: "لا بد في الزواج من رضا المرأة، ولا يجوز إكراهها.",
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
        ar: "اختر شريك حياتك لدينه وخلقه، وكان النبي ﷺ في بيته يكون في مهنة أهله.",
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
          en: "The Prophet ﷺ said: “A woman is married for four things: her wealth, her family, her beauty and her religion. So choose the one with religion, and you will prosper.”",
          ja: "預言者ﷺは言いました。「女性は四つのことで妻に選ばれる。財産、家柄、美しさ、そして信仰である。信仰のある人を選びなさい。そうすれば幸せになるだろう。」",
          id: "Nabi ﷺ bersabda: “Perempuan dinikahi karena empat hal: hartanya, keturunannya, kecantikannya, dan agamanya. Pilihlah yang beragama, niscaya engkau beruntung.”",
          ar: "",
        },
        ref: { en: "Sahih al-Bukhari 5090", ja: "サヒーフ・ブハーリー 5090", id: "Shahih al-Bukhari 5090", ar: "صحيح البخاري ٥٠٩٠" },
        link: "https://sunnah.com/bukhari:5090",
      },
      {
        kind: "hadith",
        ar: "كَانَ يَكُونُ فِي مِهْنَةِ أَهْلِهِ، فَإِذَا حَضَرَتِ الصَّلاَةُ خَرَجَ إِلَى الصَّلاَةِ",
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
];
