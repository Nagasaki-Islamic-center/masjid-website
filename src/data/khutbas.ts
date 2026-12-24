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
    date: "2026-12-25",
    hijri: { en: "Rajab 1448", ja: "ヒジュラ暦1448年 ラジャブ月", id: "Rajab 1448", ar: "رجب ١٤٤٨هـ" },
    title: {
      en: "Al-Mu'min, Al-Muhaymin, Al-Jabbar: the Giver of Safety, the Overseer, the One who mends",
      ja: "アル・ムウミン、アル・ムハイミン、アル・ジャッバール：安全を与えるお方、見守るお方、壊れたものを癒やすお方",
      id: "Al-Mu'min, Al-Muhaimin, Al-Jabbar: Pemberi Rasa Aman, Yang Maha Mengawasi, Yang Memperbaiki",
      ar: "المؤمن المهيمن الجبار",
    },
    arabicTitle: "المؤمن المهيمن الجبار",
    message: {
      en: "Every safety in this world can end in a moment. Lasting safety comes from Allah: He gives safety, He watches over everything, and He mends what is broken.",
      ja: "この世の安全は一瞬で終わることがあります。終わることのない安心はアッラーから来ます。アッラーは安全を与え、すべてを見守り、壊れたものを癒やされます。",
      id: "Setiap rasa aman di dunia bisa hilang dalam sekejap. Rasa aman yang abadi datang dari Allah: Dia memberi rasa aman, mengawasi segala sesuatu, dan memperbaiki yang rusak.",
      ar: "كل أمن في الدنيا قد يزول في لحظة، والأمن الدائم من الله: فهو يؤمِّن عباده، ويهيمن على كل شيء، ويجبر كل كسير.",
    },
    points: [
      {
        en: "Al-Mu'min: Allah confirms the truth and never breaks His promise, and He gives safety. Full safety is for those who do not mix their faith with shirk (Qur'an 6:82; Bukhari 3429).",
        ja: "アル・ムウミン：アッラーは真実を確証し、約束を決して破らず、安全を与えるお方です。完全な安心は、信仰に多神崇拝（シルク）を混ぜない人々のためにあります（クルアーン 6:82、ブハーリー 3429）。",
        id: "Al-Mu'min: Allah membenarkan kebenaran, tidak pernah mengingkari janji, dan memberi rasa aman. Rasa aman yang sempurna bagi orang yang tidak mencampuri imannya dengan syirik (QS 6:82; Bukhari 3429).",
        ar: "المؤمن: يصدِّق الحق ولا يخلف وعده، ويمنح الأمن. والأمن التام لمن لم يلبسوا إيمانهم بشرك (الأنعام ٨٢؛ البخاري ٣٤٢٩).",
      },
      {
        en: "Al-Muhaymin: Allah is the Witness over every deed. This comforts us when we are afraid, and makes us shy before Him when we are alone (ihsan, Bukhari 50).",
        ja: "アル・ムハイミン：アッラーはすべての行いの証人です。怖いときには心の支えとなり、一人のときにはアッラーの前で恥じらう心を育てます（イフサーン、ブハーリー 50）。",
        id: "Al-Muhaimin: Allah menyaksikan setiap perbuatan. Ini menenangkan kita saat takut, dan membuat kita malu kepada-Nya saat sendirian (ihsan, Bukhari 50).",
        ar: "المهيمن: الشاهد على كل عمل؛ فهذا يطمئننا عند الخوف، ويورثنا الحياء منه في الخلوة (الإحسان، البخاري ٥٠).",
      },
      {
        en: "Al-Jabbar: the arrogant have no place before Him, and the broken have a door that never closes. Musa's du'a in Madyan and the story of Umm Sulaym show how Allah mends.",
        ja: "アル・ジャッバール：傲慢な者にはアッラーの前に居場所がなく、心が傷ついた人には決して閉じない扉があります。マドヤンでのムーサーの祈りや、ウンム・スライムの話が、アッラーの癒やしを教えてくれます。",
        id: "Al-Jabbar: orang sombong tidak punya tempat di hadapan-Nya, dan orang yang hancur hatinya punya pintu yang tidak pernah tertutup. Doa Musa di Madyan dan kisah Ummu Sulaim menunjukkan cara Allah memperbaiki.",
        ar: "الجبار: لا مكان للمتكبرين بين يديه، وللمنكسرين باب لا يُغلق. ودعاء موسى في مدين وقصة أم سليم يبيّنان كيف يجبر الله.",
      },
      {
        en: "Living with these Names: let our neighbours feel safe from us, and help mend the hearts around us.",
        ja: "これらの御名とともに生きる：隣人が私たちから安心していられるようにし、周りの人の心を癒やす手助けをしましょう。",
        id: "Hidup dengan nama-nama ini: buat tetangga merasa aman dari kita, dan bantu memperbaiki hati orang-orang di sekitar kita.",
        ar: "العيش بهذه الأسماء: أن يأمن جيراننا من أذانا، وأن نجبر القلوب من حولنا.",
      },
    ],
    action: {
      en: "This week, help one person with a need: a call, a visit or a meal. “Whoever fulfils the needs of his brother, Allah will fulfil his needs.” (Bukhari 2442)",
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
    hijri: { en: "Rajab 1448", ja: "ヒジュラ暦1448年 ラジャブ月", id: "Rajab 1448", ar: "رجب ١٤٤٨هـ" },
    title: {
      en: "Al-Quddus and As-Salam: the Pure, the Source of Peace",
      ja: "アル・クッドゥースとアッ・サラーム：清らかなお方、平安の源",
      id: "Al-Quddus dan As-Salam: Yang Mahasuci, Sumber Kedamaian",
      ar: "القدوس السلام",
    },
    arabicTitle: "القدوس السلام",
    message: {
      en: "Allah is free of every fault, and all peace comes from Him. So we purify ourselves for Him, and we let people be safe from our tongue and our hand.",
      ja: "アッラーにはどんな欠点もなく、すべての平安はアッラーから来ます。だから私たちはアッラーのために自分を清め、周りの人々が私たちの言葉と行いから安心していられるようにします。",
      id: "Allah bebas dari segala kekurangan, dan semua kedamaian berasal dari-Nya. Karena itu kita menyucikan diri untuk-Nya, dan menjaga agar orang lain selamat dari lisan dan tangan kita.",
      ar: "الله منزَّه عن كل عيب، ومنه وحده السلام. فلنطهّر أنفسنا له، وليسلم الناس من ألسنتنا وأيدينا.",
    },
    points: [
      {
        en: "Al-Quddus: Allah is pure of every fault and weakness. He does nothing without wisdom, so we think well of Him when plans fail.",
        ja: "アル・クッドゥース：アッラーはあらゆる欠点や弱さから清らかなお方です。英知なしに何かをなさることはないので、計画がうまくいかないときもアッラーを良く思います。",
        id: "Al-Quddus: Allah suci dari segala kekurangan dan kelemahan. Dia tidak berbuat tanpa hikmah, maka kita berbaik sangka kepada-Nya ketika rencana tidak berjalan.",
      ar: "القدوس: الله منزَّه عن كل عيب ونقص، لا يفعل شيئًا إلا لحكمة، فنحسن الظن به حين لا تسير الأمور كما نريد.",
      },
      {
        en: "The Pure One loves purity: pure earnings, pure food, pure words and a pure heart. We wash away sins with repentance.",
        ja: "清らかなお方は清らかなものを愛されます。清い収入、清い食べ物、清い言葉、清い心。罪は悔い改めによって洗い流します。",
        id: "Yang Mahasuci mencintai kesucian: rezeki yang halal, makanan yang baik, ucapan yang baik, dan hati yang bersih. Kita membersihkan dosa dengan tobat.",
      ar: "الطيّب يحب الطيب: كسب طيب، وطعام طيب، وكلام طيب، وقلب طاهر. ونغسل الذنوب بالتوبة.",
      },
      {
        en: "As-Salam: Allah is the Peace, and peace comes from Him. A Muslim is the one others are safe from, in words, actions and online.",
        ja: "アッ・サラーム：アッラーは平安そのものであり、平安はアッラーから来ます。ムスリムとは、言葉や行い、そしてネット上でも、周りの人が安心できる人のことです。",
        id: "As-Salam: Allah adalah Yang Maha Sejahtera, dan kedamaian berasal dari-Nya. Seorang Muslim adalah orang yang membuat orang lain aman dari ucapan, perbuatan, dan tulisannya di internet.",
      ar: "السلام: الله هو السلام ومنه السلام. والمسلم من سلم الناس من قوله وفعله، وحتى مما يكتبه على الإنترنت.",
      },
      {
        en: "Spread the salam to those we know and those we don't. The road ends at Dar as-Salam, the Home of Peace.",
        ja: "知っている人にも知らない人にもサラームを広めましょう。その道の終わりには、ダール・アッサラーム（平安の住まい）があります。",
        id: "Sebarkan salam kepada orang yang kita kenal maupun yang tidak. Ujung jalan ini adalah Dar as-Salam, negeri keselamatan.",
      ar: "أفشوا السلام على من عرفتم ومن لم تعرفوا، فنهاية الطريق دار السلام.",
      },
    ],
    action: {
      en: "After every prayer, say “Allahumma anta as-salam wa minka as-salam” with your heart present, and give salam to everyone you meet.",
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
