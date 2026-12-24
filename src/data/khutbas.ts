import type { Localized } from "@/i18n/LanguageProvider";

/*
 * Weekly Friday khutba summaries. Newest first.
 * To add a week, copy one entry to the top and change the text.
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
