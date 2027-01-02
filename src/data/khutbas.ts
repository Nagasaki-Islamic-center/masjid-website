import type { Localized } from "@/i18n/LanguageProvider";

/*
 * Weekly Friday khutba summaries. Newest first.
 * To add a week, copy one entry to the top and change the text.
 * An entry dated in the future stays hidden until that Friday (Japan time),
 * so a summary can be added before the khutba is delivered.
 * Only verified evidence (Qur'an checked on quran.com, hadith sahih on
 * sunnah.com and dorar.net) goes in `evidence`.
 */
export type Khutba = {
  date: string; // YYYY-MM-DD
  hijri: Localized;
  title: Localized;
  arabicTitle?: string;
  message: Localized;
  points: Localized[];
  action: Localized;
  arabicDhikr?: string;
  evidence: { label: string; link: string }[];
};

export const khutbas: Khutba[] = [
  {
    date: "2027-01-01",
    hijri: { en: "Rajab 1448", bn: "রজব ১৪৪৮", ja: "ヒジュラ暦1448年 ラジャブ月", id: "Rajab 1448", ar: "رجب ١٤٤٨هـ" },
    title: {
      en: "Ash-Shakur: the Most Appreciative", bn: "আশ-শাকূর: পরম গুণগ্রাহী",
      ja: "アッ・シャクール：わずかな善行にも厚く報いるお方",
      id: "Asy-Syakur: Yang Maha Mensyukuri",
      ar: "الشكور",
    },
    arabicTitle: "الشكور",
    message: {
      en: "Allah accepts the little we do and rewards it greatly. Thanking Him keeps His blessings and brings more, and after faith, the greatest thanks is the prayer.", bn: "আল্লাহ আমাদের সামান্য আমলও কবুল করেন এবং এর জন্য বিরাট প্রতিদান দেন। শোকর নিয়ামতকে রক্ষা করে ও বাড়িয়ে দেয়, আর ঈমানের পর সবচেয়ে বড় শোকর হলো সালাত।",
      ja: "アッラーは私たちのわずかな善行も受け入れ、大きな報奨で報いてくださいます。感謝は恵みを守り、さらに増やします。そして信仰の次に最大の感謝は礼拝です。",
      id: "Allah menerima amal kita yang sedikit dan membalasnya dengan pahala yang besar. Syukur menjaga nikmat dan menambahnya, dan setelah iman, syukur terbesar adalah shalat.",
      ar: "الشكور يقبل من عباده اليسيرَ من العمل، ويجازيهم عليه الكثيرَ من الأجر. والشكر يحفظ النعم ويزيدها، وأعظم الشكر بعد الإيمان الصلاة.",
    },
    points: [
      {
        en: "Ash-Shakur accepts even a small deed from His servants and rewards it with a great reward (al-Sa‘di). A man moved a thorny branch off the road; Allah appreciated it and forgave him (Qur'an 35:30; 64:17; Bukhari 652).", bn: "আশ-শাকূর তাঁর বান্দাদের সামান্য আমলও কবুল করেন এবং এর জন্য বিরাট প্রতিদান দেন (সা‘দী)। এক ব্যক্তি রাস্তা থেকে একটি কাঁটাযুক্ত ডাল সরিয়ে দিয়েছিল; আল্লাহ তার এ কাজের কদর করলেন এবং তাকে ক্ষমা করে দিলেন (কুরআন ৩৫:৩০; ৬৪:১৭; বুখারি ৬৫২)।",
        ja: "アッ・シャクールは、しもべのわずかな善行も受け入れ、大きな報奨で報いてくださるお方です（サアディー）。道からとげのある枝をどけた男がいました。アッラーはその行いを嘉し（よみし）、彼を赦されました（クルアーン 35:30、64:17、ブハーリー 652）。",
        id: "Asy-Syakur menerima amal yang sedikit dari hamba-hamba-Nya dan membalasnya dengan pahala yang besar (as-Sa‘di). Seorang lelaki menyingkirkan dahan berduri dari jalan; Allah menghargainya lalu mengampuninya (QS 35:30; 64:17; Bukhari 652).",
        ar: "الشكور: يقبل من عباده اليسيرَ من العمل، ويجازيهم عليه الكثيرَ من الأجر؛ رجلٌ أزاح غصنَ شوكٍ عن الطريق فشكر اللهُ له فغفر له (فاطر ٣٠؛ التغابن ١٧؛ البخاري ٦٥٢).",
      },
      {
        en: "True thanks: the heart admits the blessing is from Allah, the tongue praises Him, the body obeys Him, and we never use His blessings to disobey Him (al-Sa‘di on 2:152 and 34:13).", bn: "প্রকৃত শোকর: অন্তর স্বীকার করে যে নিয়ামত আল্লাহর পক্ষ থেকে, জিহ্বা তাঁর প্রশংসা করে, দেহ তাঁর আনুগত্য করে, আর আমরা কখনো তাঁর নিয়ামত দিয়ে তাঁর অবাধ্যতা করি না (সা‘দী, ২:১৫২ ও ৩৪:১৩)।",
        ja: "本当の感謝とは、恵みはアッラーからのものだと心で認め、舌でかれを讃え、体でかれに従い、その恵みを罪に使わないことです（サアディー、2:152・34:13）。",
        id: "Syukur sejati: hati mengakui nikmat itu dari Allah, lisan memuji-Nya, anggota badan menaati-Nya, dan nikmat-Nya tidak dipakai untuk bermaksiat (as-Sa‘di, 2:152 dan 34:13).",
        ar: "الشكر: أن يُقِرَّ القلبُ بأن النعمة من الله، ويُثنيَ اللسان، وتُطيعَ الجوارح، وألّا يُستعانَ بنِعَمِه على معصيته (السعدي على البقرة ١٥٢ وسبأ ١٣).",
      },
      {
        en: "Allah tells us few of His servants are grateful (34:13). When many forget Him, be among the few who thank Him; glad tidings to the strangers (Muslim 145).", bn: "আল্লাহ জানিয়েছেন, কৃতজ্ঞ বান্দার সংখ্যা কম (৩৪:১৩)। যখন অনেকে তাঁকে ভুলে যায়, তখন সেই অল্প কয়েকজনের মধ্যে থাকুন যারা তাঁর শোকর করে; অপরিচিতদের জন্য সুসংবাদ (মুসলিম ১৪৫)।",
        ja: "アッラーは、感謝するしもべは少ないと告げておられます（34:13）。多くの人がかれを忘れる時こそ、感謝する少数の一人になりましょう。「よそ者たちに幸いあれ」（ムスリム 145）。",
        id: "Allah memberitakan bahwa sedikit hamba-Nya yang bersyukur (34:13). Saat banyak orang lupa kepada-Nya, jadilah bagian dari yang sedikit itu; beruntunglah orang-orang yang asing (Muslim 145).",
        ar: "﴿وَقَلِيلٌ مِّنْ عِبَادِىَ ٱلشَّكُورُ﴾: كُن من القِلّةِ الشاكرين حين ينسى الكثيرون، ولا تستوحش من الغُربة؛ «فَطُوبَى لِلْغُرَبَاءِ» (مسلم ١٤٥).",
      },
      {
        en: "After faith, prayer is the greatest thanks. He ﷺ prayed at night until his feet cracked; when asked why, he said: “Shouldn’t I love to be a thankful slave (of Allah)?” (Bukhari 4837)", bn: "ঈমানের পর সালাতই সবচেয়ে বড় শোকর। নবী ﷺ রাতে এত দীর্ঘ সালাত আদায় করতেন যে তাঁর পা ফেটে যেত; কারণ জিজ্ঞেস করা হলে তিনি বললেন: “আমি কি কৃতজ্ঞ বান্দা হতে ভালোবাসব না?” (বুখারি ৪৮৩৭)",
        ja: "信仰の次に、礼拝こそ最大の感謝です。預言者ﷺは足がひび割れるほど夜の礼拝に立ち、理由を問われて「感謝するしもべでありたいと思わないことがあろうか」と言われました（ブハーリー 4837）。",
        id: "Setelah iman, shalat adalah syukur terbesar. Beliau ﷺ shalat malam hingga kedua kaki beliau pecah-pecah; ketika ditanya, beliau bersabda: “Tidakkah aku suka menjadi hamba yang bersyukur?” (Bukhari 4837)",
        ar: "الصلاة أعظم الشكر بعد الإيمان: قام ﷺ الليلَ حتى تفطّرت قدماه، فلمّا سُئل قال: «أَفَلاَ أُحِبُّ أَنْ أَكُونَ عَبْدًا شَكُورًا» (البخاري ٤٨٣٧).",
      },
      {
        en: "Prayer is the first deed we will be asked about: “Indeed the first deed by which a servant will be called to account on the Day of Resurrection is his Salat.” (Tirmidhi 413)", bn: "সালাতই প্রথম আমল, যার হিসাব নেওয়া হবে: “কিয়ামতের দিন বান্দার আমলের মধ্যে সর্বপ্রথম তার সালাতের হিসাব নেওয়া হবে।” (তিরমিযি ৪১৩)",
        ja: "礼拝は最初に問われる行いです。「審判の日に、しもべが行いの中で最初に清算されるのは、その礼拝です」（ティルミズィー 413）。",
        id: "Shalat adalah amal pertama yang akan dihisab: “Sesungguhnya amal seorang hamba yang pertama kali dihisab pada hari kiamat adalah shalatnya.” (Tirmidzi 413)",
        ar: "أوّلُ ما يُحاسَب عليه العبد صلاتُه: «إِنَّ أَوَّلَ مَا يُحَاسَبُ بِهِ الْعَبْدُ يَوْمَ الْقِيَامَةِ مِنْ عَمَلِهِ صَلاَتُهُ» (الترمذي ٤١٣).",
      },
      {
        en: "The five prayers are like a river at your door in which you bathe five times a day: “That is the example of the five prayers with which Allah blots out (annuls) evil deeds.” (Bukhari 528)", bn: "পাঁচ ওয়াক্ত সালাত যেন ঘরের দরজার সামনে একটি নদী, যেখানে কেউ দিনে পাঁচবার গোসল করে: “এটাই পাঁচ ওয়াক্ত সালাতের উদাহরণ; এর মাধ্যমে আল্লাহ গুনাহসমূহ মুছে দেন।” (বুখারি ৫২৮)",
        ja: "五回の礼拝は、家の戸口を流れる川で一日五回体を洗うようなものです。「それが五回の礼拝のたとえです。アッラーはそれによって罪を消し去られます」（ブハーリー 528）。",
        id: "Shalat lima waktu seperti sungai di depan pintu rumah, tempat seseorang mandi lima kali sehari: “Itulah perumpamaan shalat lima waktu; dengannya Allah menghapus kesalahan-kesalahan.” (Bukhari 528)",
        ar: "الصلوات الخمس كنهرٍ على باب أحدكم يغتسل فيه كلَّ يومٍ خمسًا: «فَذَلِكَ مِثْلُ الصَّلَوَاتِ الْخَمْسِ، يَمْحُو اللَّهُ بِهَا الْخَطَايَا» (البخاري ٥٢٨).",
      },
    ],
    action: {
      en: "Pray all five prayers on time this week: at work, in the lab, at school or on a trip, find a quiet corner and pray. If there is one prayer you usually miss, start the year with that one. Each night, say alhamdulillah for one blessing from your day.", bn: "এই সপ্তাহে পাঁচ ওয়াক্ত সালাত সময়মতো আদায় করুন: কর্মস্থলে, ল্যাবে, স্কুলে বা সফরে, একটি নিরিবিলি কোণ খুঁজে সালাত পড়ুন। যদি এমন কোনো সালাত থাকে যা সাধারণত ছুটে যায়, তবে নতুন বছর সেটি দিয়েই শুরু করুন। আর প্রতি রাতে দিনের একটি নিয়ামতের জন্য বলুন “আলহামদুলিল্লাহ”।",
      ja: "今週は五回の礼拝を時間通りに行いましょう。職場でも研究室でも学校でも旅先でも、静かな場所を見つけて礼拝しましょう。いつも逃しがちな礼拝があれば、新年はその礼拝から始めましょう。毎晩、その日の恵みを一つ思い出して「アルハムドゥリッラー」と言いましょう。",
      id: "Pekan ini, tunaikan shalat lima waktu tepat waktu: di tempat kerja, di laboratorium, di sekolah, atau dalam perjalanan, carilah sudut yang tenang dan shalatlah. Jika ada satu shalat yang biasanya terlewat, mulailah tahun ini dengan shalat itu. Setiap malam, ucapkan alhamdulillah atas satu nikmat hari itu.",
      ar: "صلِّ الصلوات الخمس في وقتها هذا الأسبوع: في العمل أو المختبر أو المدرسة أو السفر، ابحث عن مكان هادئ وصلِّ. وإن كانت هناك صلاة تفوتك عادةً فابدأ العام بها. وقل كل ليلة «الحمد لله» على نعمة واحدة من يومك.",
    },
    arabicDhikr: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    evidence: [
      { label: "Qur'an 14:7", link: "https://quran.com/14/7" },
      { label: "Qur'an 35:30", link: "https://quran.com/35/30" },
      { label: "Qur'an 64:17", link: "https://quran.com/64/17" },
      { label: "Qur'an 2:152", link: "https://quran.com/2/152" },
      { label: "Qur'an 34:13", link: "https://quran.com/34/13" },
      { label: "Bukhari 652", link: "https://sunnah.com/bukhari:652" },
      { label: "Muslim 145", link: "https://sunnah.com/muslim:145" },
      { label: "Bukhari 4837", link: "https://sunnah.com/bukhari:4837" },
      { label: "Tirmidhi 413", link: "https://sunnah.com/tirmidhi:413" },
      { label: "Bukhari 528", link: "https://sunnah.com/bukhari:528" },
      { label: "Abu Dawud 1522", link: "https://sunnah.com/abudawud:1522" },
    ],
  },
  {
    date: "2026-12-25",
    hijri: { en: "Rajab 1448", bn: "রজব ১৪৪৮", ja: "ヒジュラ暦1448年 ラジャブ月", id: "Rajab 1448", ar: "رجب ١٤٤٨هـ" },
    title: {
      en: "Al-Mu'min, Al-Muhaymin, Al-Jabbar: the Giver of Safety, the Overseer, the One who mends", bn: "আল-মুমিন, আল-মুহাইমিন, আল-জাব্বার: নিরাপত্তাদাতা, তত্ত্বাবধায়ক, যিনি ভাঙা হৃদয় জোড়া লাগান",
      ja: "アル・ムウミン、アル・ムハイミン、アル・ジャッバール：安全を与えるお方、見守るお方、壊れたものを癒やすお方",
      id: "Al-Mu'min, Al-Muhaimin, Al-Jabbar: Pemberi Rasa Aman, Yang Maha Mengawasi, Yang Memperbaiki",
      ar: "المؤمن المهيمن الجبار",
    },
    arabicTitle: "المؤمن المهيمن الجبار",
    message: {
      en: "Every safety in this world can end in a moment. Lasting safety comes from Allah: He gives safety, He watches over everything, and He mends what is broken.", bn: "দুনিয়ার প্রতিটি নিরাপত্তা এক মুহূর্তে শেষ হয়ে যেতে পারে। স্থায়ী নিরাপত্তা আসে আল্লাহর কাছ থেকে: তিনি নিরাপত্তা দেন, সবকিছুর তত্ত্বাবধান করেন, এবং ভাঙা জিনিস জোড়া লাগান।",
      ja: "この世の安全は一瞬で終わることがあります。終わることのない安心はアッラーから来ます。アッラーは安全を与え、すべてを見守り、壊れたものを癒やされます。",
      id: "Setiap rasa aman di dunia bisa hilang dalam sekejap. Rasa aman yang abadi datang dari Allah: Dia memberi rasa aman, mengawasi segala sesuatu, dan memperbaiki yang rusak.",
      ar: "كل أمن في الدنيا قد يزول في لحظة، والأمن الدائم من الله: فهو يؤمِّن عباده، ويهيمن على كل شيء، ويجبر كل كسير.",
    },
    points: [
      {
        en: "Al-Mu'min: Allah confirms the truth and never breaks His promise, and He gives safety. Full safety is for those who do not mix their faith with shirk (Qur'an 6:82; Bukhari 3429).", bn: "আল-মুমিন: আল্লাহ সত্যকে সত্যায়ন করেন, কখনো ওয়াদা ভঙ্গ করেন না, এবং নিরাপত্তা দেন। পূর্ণ নিরাপত্তা তাদের জন্য, যারা নিজেদের ঈমানকে শিরকের সাথে মিশ্রিত করে না (কুরআন ৬:৮২; বুখারি ৩৪২৯)।",
        ja: "アル・ムウミン：アッラーは真実を確証し、約束を決して破らず、安全を与えるお方です。完全な安心は、信仰に多神崇拝（シルク）を混ぜない人々のためにあります（クルアーン 6:82、ブハーリー 3429）。",
        id: "Al-Mu'min: Allah membenarkan kebenaran, tidak pernah mengingkari janji, dan memberi rasa aman. Rasa aman yang sempurna bagi orang yang tidak mencampuri imannya dengan syirik (QS 6:82; Bukhari 3429).",
        ar: "المؤمن: يصدِّق الحق ولا يخلف وعده، ويمنح الأمن. والأمن التام لمن لم يلبسوا إيمانهم بشرك (الأنعام ٨٢؛ البخاري ٣٤٢٩).",
      },
      {
        en: "Al-Muhaymin: Allah is the Witness over every deed. This comforts us when we are afraid, and makes us shy before Him when we are alone (ihsan, Bukhari 50).", bn: "আল-মুহাইমিন: আল্লাহ প্রতিটি কাজের সাক্ষী। ভয়ের সময় এটি আমাদের সান্ত্বনা দেয়, আর একা থাকার সময় তাঁর সামনে লজ্জাবোধ জাগায় (ইহসান, বুখারি ৫০)।",
        ja: "アル・ムハイミン：アッラーはすべての行いの証人です。怖いときには心の支えとなり、一人のときにはアッラーの前で恥じらう心を育てます（イフサーン、ブハーリー 50）。",
        id: "Al-Muhaimin: Allah menyaksikan setiap perbuatan. Ini menenangkan kita saat takut, dan membuat kita malu kepada-Nya saat sendirian (ihsan, Bukhari 50).",
        ar: "المهيمن: الشاهد على كل عمل؛ فهذا يطمئننا عند الخوف، ويورثنا الحياء منه في الخلوة (الإحسان، البخاري ٥٠).",
      },
      {
        en: "Al-Jabbar: the arrogant have no place before Him, and the broken have a door that never closes. Musa's du'a in Madyan and the story of Umm Sulaym show how Allah mends.", bn: "আল-জাব্বার: অহংকারীদের জন্য তাঁর সামনে কোনো স্থান নেই, আর ভগ্নহৃদয়দের জন্য রয়েছে এমন এক দরজা যা কখনো বন্ধ হয় না। মাদইয়ানে মুসা (আ.)-এর দোয়া ও উম্মে সুলাইমের ঘটনা দেখায় কীভাবে আল্লাহ জোড়া লাগান।",
        ja: "アル・ジャッバール：傲慢な者にはアッラーの前に居場所がなく、心が傷ついた人には決して閉じない扉があります。マドヤンでのムーサーの祈りや、ウンム・スライムの話が、アッラーの癒やしを教えてくれます。",
        id: "Al-Jabbar: orang sombong tidak punya tempat di hadapan-Nya, dan orang yang hancur hatinya punya pintu yang tidak pernah tertutup. Doa Musa di Madyan dan kisah Ummu Sulaim menunjukkan cara Allah memperbaiki.",
        ar: "الجبار: لا مكان للمتكبرين بين يديه، وللمنكسرين باب لا يُغلق. ودعاء موسى في مدين وقصة أم سليم يبيّنان كيف يجبر الله.",
      },
      {
        en: "Living with these Names: let our neighbours feel safe from us, and help mend the hearts around us.", bn: "এই নামগুলো নিয়ে জীবনযাপন: আমাদের প্রতিবেশীরা যেন আমাদের থেকে নিরাপদ থাকে, এবং আমাদের চারপাশের হৃদয়গুলো জোড়া লাগাতে সাহায্য করি।",
        ja: "これらの御名とともに生きる：隣人が私たちから安心していられるようにし、周りの人の心を癒やす手助けをしましょう。",
        id: "Hidup dengan nama-nama ini: buat tetangga merasa aman dari kita, dan bantu memperbaiki hati orang-orang di sekitar kita.",
        ar: "العيش بهذه الأسماء: أن يأمن جيراننا من أذانا، وأن نجبر القلوب من حولنا.",
      },
    ],
    action: {
      en: "This week, help one person with a need: a call, a visit or a meal. “Whoever fulfils the needs of his brother, Allah will fulfil his needs.” (Bukhari 2442)", bn: "এই সপ্তাহে প্রয়োজনে থাকা একজন মানুষকে সাহায্য করুন: একটি ফোন, একটি সাক্ষাৎ বা একবেলা খাবার। “যে তার ভাইয়ের প্রয়োজন পূরণে থাকে, আল্লাহ তার প্রয়োজন পূরণে থাকেন।” (বুখারি ২৪৪২)",
      ja: "今週、困っている人を一人助けましょう。電話一本、訪問、食事一回でも構いません。「兄弟の必要を満たす者は、アッラーがその人の必要を満たされる。」（ブハーリー 2442）",
      id: "Pekan ini, bantu satu orang yang membutuhkan: telepon, kunjungan, atau sepiring makanan. “Siapa yang memenuhi kebutuhan saudaranya, Allah akan memenuhi kebutuhannya.” (Bukhari 2442)",
      ar: "هذا الأسبوع، أعن شخصًا واحدًا في حاجته: باتصال أو زيارة أو وجبة. «ومن كان في حاجة أخيه كان الله في حاجته» (البخاري ٢٤٤٢).",
    },
    arabicDhikr: "رَبِّ إِنِّى لِمَآ أَنزَلْتَ إِلَىَّ مِنْ خَيْرٍ فَقِيرٌ",
    evidence: [
      { label: "Qur'an 59:23", link: "https://quran.com/59/23" },
      { label: "Qur'an 6:82", link: "https://quran.com/6/82" },
      { label: "Qur'an 20:46", link: "https://quran.com/20/46" },
      { label: "Qur'an 28:24", link: "https://quran.com/28/24" },
      { label: "Bukhari 3429", link: "https://sunnah.com/bukhari:3429" },
      { label: "Bukhari 50", link: "https://sunnah.com/bukhari:50" },
      { label: "Muslim 2788", link: "https://sunnah.com/muslim:2788a" },
      { label: "Bukhari 6016", link: "https://sunnah.com/bukhari:6016" },
      { label: "Bukhari 2442", link: "https://sunnah.com/bukhari:2442" },
    ],
  },
  {
    date: "2026-12-18",
    hijri: { en: "Rajab 1448", bn: "রজব ১৪৪৮", ja: "ヒジュラ暦1448年 ラジャブ月", id: "Rajab 1448", ar: "رجب ١٤٤٨هـ" },
    title: {
      en: "Al-Quddus and As-Salam: the Pure, the Source of Peace", bn: "আল-কুদ্দুস ও আস-সালাম: পবিত্র, শান্তির উৎস",
      ja: "アル・クッドゥースとアッ・サラーム：清らかなお方、平安の源",
      id: "Al-Quddus dan As-Salam: Yang Mahasuci, Sumber Kedamaian",
      ar: "القدوس السلام",
    },
    arabicTitle: "القدوس السلام",
    message: {
      en: "Allah is free of every fault, and all peace comes from Him. So we purify ourselves for Him, and we let people be safe from our tongue and our hand.", bn: "আল্লাহ সব ত্রুটি থেকে মুক্ত, আর সব শান্তি তাঁর কাছ থেকে আসে। তাই আমরা তাঁর জন্য নিজেদের পবিত্র করি, এবং মানুষকে আমাদের জিহ্বা ও হাত থেকে নিরাপদ রাখি।",
      ja: "アッラーにはどんな欠点もなく、すべての平安はアッラーから来ます。だから私たちはアッラーのために自分を清め、周りの人々が私たちの言葉と行いから安心していられるようにします。",
      id: "Allah bebas dari segala kekurangan, dan semua kedamaian berasal dari-Nya. Karena itu kita menyucikan diri untuk-Nya, dan menjaga agar orang lain selamat dari lisan dan tangan kita.",
      ar: "الله منزَّه عن كل عيب، ومنه وحده السلام. فلنطهّر أنفسنا له، وليسلم الناس من ألسنتنا وأيدينا.",
    },
    points: [
      {
        en: "Al-Quddus: Allah is pure of every fault and weakness. He does nothing without wisdom, so we think well of Him when plans fail.", bn: "আল-কুদ্দুস: আল্লাহ সব ত্রুটি ও দুর্বলতা থেকে পবিত্র। তিনি হিকমত ছাড়া কিছুই করেন না, তাই পরিকল্পনা ব্যর্থ হলেও আমরা তাঁর প্রতি সুধারণা রাখি।",
        ja: "アル・クッドゥース：アッラーはあらゆる欠点や弱さから清らかなお方です。英知なしに何かをなさることはないので、計画がうまくいかないときもアッラーを良く思います。",
        id: "Al-Quddus: Allah suci dari segala kekurangan dan kelemahan. Dia tidak berbuat tanpa hikmah, maka kita berbaik sangka kepada-Nya ketika rencana tidak berjalan.",
      ar: "القدوس: الله منزَّه عن كل عيب ونقص، لا يفعل شيئًا إلا لحكمة، فنحسن الظن به حين لا تسير الأمور كما نريد.",
      },
      {
        en: "The Pure One loves purity: pure earnings, pure food, pure words and a pure heart. We wash away sins with repentance.", bn: "পবিত্র সত্তা পবিত্রতা ভালোবাসেন: পবিত্র উপার্জন, পবিত্র খাবার, পবিত্র কথা ও পবিত্র হৃদয়। আমরা তওবার মাধ্যমে গুনাহ ধুয়ে ফেলি।",
        ja: "清らかなお方は清らかなものを愛されます。清い収入、清い食べ物、清い言葉、清い心。罪は悔い改めによって洗い流します。",
        id: "Yang Mahasuci mencintai kesucian: rezeki yang halal, makanan yang baik, ucapan yang baik, dan hati yang bersih. Kita membersihkan dosa dengan tobat.",
      ar: "الطيّب يحب الطيب: كسب طيب، وطعام طيب، وكلام طيب، وقلب طاهر. ونغسل الذنوب بالتوبة.",
      },
      {
        en: "As-Salam: Allah is the Peace, and peace comes from Him. A Muslim is the one others are safe from, in words, actions and online.", bn: "আস-সালাম: আল্লাহ শান্তি, আর শান্তি তাঁর কাছ থেকেই আসে। মুসলিম সেই ব্যক্তি, যার কথা, কাজ ও অনলাইন আচরণ থেকে অন্যরা নিরাপদ থাকে।",
        ja: "アッ・サラーム：アッラーは平安そのものであり、平安はアッラーから来ます。ムスリムとは、言葉や行い、そしてネット上でも、周りの人が安心できる人のことです。",
        id: "As-Salam: Allah adalah Yang Maha Sejahtera, dan kedamaian berasal dari-Nya. Seorang Muslim adalah orang yang membuat orang lain aman dari ucapan, perbuatan, dan tulisannya di internet.",
      ar: "السلام: الله هو السلام ومنه السلام. والمسلم من سلم الناس من قوله وفعله، وحتى مما يكتبه على الإنترنت.",
      },
      {
        en: "Spread the salam to those we know and those we don't. The road ends at Dar as-Salam, the Home of Peace.", bn: "পরিচিত ও অপরিচিত সবাইকে সালাম দিন। এই পথের শেষ দারুস সালাম, শান্তির আবাস।",
        ja: "知っている人にも知らない人にもサラームを広めましょう。その道の終わりには、ダール・アッサラーム（平安の住まい）があります。",
        id: "Sebarkan salam kepada orang yang kita kenal maupun yang tidak. Ujung jalan ini adalah Dar as-Salam, negeri keselamatan.",
      ar: "أفشوا السلام على من عرفتم ومن لم تعرفوا، فنهاية الطريق دار السلام.",
      },
    ],
    action: {
      en: "After every prayer, say “Allahumma anta as-salam wa minka as-salam” with your heart present, and give salam to everyone you meet.", bn: "প্রতি নামাজের পর মনোযোগ দিয়ে বলুন “আল্লাহুম্মা আনতাস সালাম ওয়া মিনকাস সালাম”, এবং যার সাথে দেখা হয় তাকে সালাম দিন।",
      ja: "毎回の礼拝の後に、心を込めて「アッラーフンマ・アンタ・アッサラーム・ワ・ミンカ・アッサラーム」と唱え、出会う人みんなにサラームのあいさつをしましょう。",
      id: "Setiap selesai salat, ucapkan “Allahumma anta as-salam wa minka as-salam” dengan hati yang hadir, dan ucapkan salam kepada setiap orang yang Anda temui.",
      ar: "قل بعد كل صلاة بقلب حاضر: «اللهم أنت السلام ومنك السلام»، وألقِ السلام على كل من تلقاه.",
    },
    arabicDhikr: "اللَّهُمَّ أَنْتَ السَّلاَمُ وَمِنْكَ السَّلاَمُ تَبَارَكْتَ ذَا الْجَلاَلِ وَالإِكْرَامِ",
    evidence: [
      { label: "Qur'an 59:23", link: "https://quran.com/59/23" },
      { label: "Qur'an 62:1", link: "https://quran.com/62/1" },
      { label: "Qur'an 10:25", link: "https://quran.com/10/25" },
      { label: "Muslim 591", link: "https://sunnah.com/muslim:591" },
      { label: "Bukhari 6230", link: "https://sunnah.com/bukhari:6230" },
      { label: "Bukhari 10", link: "https://sunnah.com/bukhari:10" },
      { label: "Muslim 54", link: "https://sunnah.com/muslim:54a" },
    ],
  },
];

const todayInJapan = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" }).format(new Date());
/** Summaries already delivered (date today or earlier, Japan time), newest first. */
export const publishedKhutbas = () =>
  khutbas.filter((k) => k.date <= todayInJapan()).sort((a, b) => b.date.localeCompare(a.date));
