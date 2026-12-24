export type Lang = "en" | "ja" | "id";

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
  { code: "id", label: "Bahasa Indonesia" },
];

const en = {
  // Navigation
  "nav.home": "Home",
  "nav.about": "About",
  "nav.prayerTimes": "Prayer Times",
  "nav.events": "Events",
  "nav.gallery": "Gallery",
  "nav.boycott": "Boycott",
  "nav.donations": "Donations",
  "nav.resources": "Resources",
  "nav.contact": "Contact",
  "nav.learn": "About Islam",
  "nav.prayerButton": "Prayer Times",
  "nav.peace": "Islam & Peace",
  "nav.visit": "Visit Us",
  "nav.khutba": "Friday Khutba",
  "nav.more": "More",
  "lang.label": "Language",
  "lang.switchTo": "日本語",
  "lang.switchLabel": "Switch to Japanese",

  // Footer
  "footer.quickLinks": "Quick Links",
  "footer.contactInfo": "Contact Info",
  "footer.todaysPrayers": "Today's Prayers",

  // Prayer times
  "prayer.title": "Prayer Times",
  "prayer.subtitle": "Stay connected with Allah through timely prayers",
  "prayer.next": "Next Prayer",
  "prayer.calcNote":
    "Calculated every day for Nagasaki (Muslim World League method). Times are Japan time.",

  // Opening times
  "opening.title": "Masjid Opening Times",
  "opening.tz": "Japan time (Nagasaki)",
  "opening.fajr": "Fajr (every day)",
  "opening.fajrNote": "Opens at Fajr time for 30 minutes; the time changes daily",
  "opening.isha": "Isha (every day)",
  "opening.ishaNote": "Fixed time",
  "opening.jumuah": "Jumu'ah (Friday)",
  "opening.jumuahNote": "Friday khutba and prayer",
  "opening.notice":
    "We don't have a regular imam at the moment, so the masjid is closed outside these times. We are sorry for the inconvenience.",

  // Welcome
  "welcome.title": "Everyone Is Welcome",
  "welcome.body":
    "Our masjid is open to everyone, Muslims and non-Muslims alike. Whether you want to pray, learn about Islam, or simply see a mosque for the first time, you are warmly welcome.",
  "welcome.schools":
    "Schools and groups are welcome to visit. Please contact us in advance and we will arrange a time for you.",
  "welcome.programs":
    "You are also welcome to join any of our programs. Feel free to ask us anything.",
  "welcome.contactBtn": "Arrange a visit",

  // Free Qur'an
  "quran.title": "Free Japanese Copy of the Qur'an",
  "quran.body":
    "Would you like to read the Qur'an in Japanese? Ask us for your own copy. It is free of charge.",
  "quran.donate":
    "If you wish, you can support us with a donation so we can give copies to more people.",
  "quran.requestBtn": "Request a copy",
  "quran.donateBtn": "Donate (optional)",

  // Youth program
  "programs.title": "Saturday Classes",
  "programs.list": "Arabic · Qur'an for men · Qur'an for women · Children",
  "programs.youth": "Saturdays 16:00 – 17:30",
  "programs.contactFirst": "Contacting us before your first class is recommended.",

  // Q&A
  "qa.title": "Questions & Answers",
  "qa.subtitle":
    "You are welcome to ask us any question. Here are some we are often asked.",
  "qa.askBtn": "Ask a question",
  "qa.emailBtn": "Email us",
  "qa.q1": "Can non-Muslims visit the masjid?",
  "qa.a1":
    "Yes, everyone is welcome. Please come during our opening times, or contact us first so someone can welcome you.",
  "qa.q2": "Is there an entrance fee?",
  "qa.a2": "No. Visiting the masjid is free.",
  "qa.q3": "What should I wear?",
  "qa.a3":
    "Please wear modest clothing that covers the shoulders and knees. Women are kindly asked to cover their hair in the prayer hall. Shoes are taken off before entering the prayer area.",
  "qa.q4": "Can schools or groups visit?",
  "qa.a4":
    "Yes. Please contact us in advance by email or Facebook message so we can arrange a date and time.",
  "qa.q5": "Can I take photos?",
  "qa.a5":
    "Please ask first, and avoid taking photos of people while they are praying.",

  // Learn about Islam
  "learn.title": "Want to Know About Islam?",
  "learn.subtitle":
    "A simple introduction for anyone who is curious about Islam.",
  "learn.body":
    "We are preparing this section with clear, simple explanations of what Muslims believe and how they live. Until it is ready, you are welcome to visit us or send us your questions.",
  "learn.soon": "More content is coming soon.",
  "learn.homeTitle": "Curious About Islam?",
  "learn.homeBody":
    "Find simple answers about what Muslims believe and how they live, or ask us directly.",
  "learn.homeBtn": "Learn about Islam",
};

export type TranslationKey = keyof typeof en;

const ja: Record<TranslationKey, string> = {
  "nav.home": "ホーム",
  "nav.about": "紹介",
  "nav.prayerTimes": "礼拝時間",
  "nav.events": "イベント",
  "nav.gallery": "ギャラリー",
  "nav.boycott": "ボイコット",
  "nav.donations": "寄付",
  "nav.resources": "資料",
  "nav.contact": "お問い合わせ",
  "nav.learn": "イスラームについて",
  "nav.prayerButton": "礼拝時間",
  "nav.peace": "イスラームと平和",
  "nav.visit": "見学案内",
  "nav.khutba": "金曜説教",
  "nav.more": "その他",
  "lang.label": "言語",
  "lang.switchTo": "English",
  "lang.switchLabel": "英語に切り替える",

  "footer.quickLinks": "リンク",
  "footer.contactInfo": "連絡先",
  "footer.todaysPrayers": "今日の礼拝時間",

  "prayer.title": "礼拝時間",
  "prayer.subtitle": "毎日の礼拝でアッラーとのつながりを",
  "prayer.next": "次の礼拝",
  "prayer.calcNote":
    "長崎の礼拝時間を毎日自動で計算しています（ムスリム世界連盟方式）。時刻は日本時間です。",

  "opening.title": "モスクの開館時間",
  "opening.tz": "日本時間（長崎）",
  "opening.fajr": "ファジュル（毎日）",
  "opening.fajrNote": "ファジュルの時刻から30分間。時刻は毎日変わります",
  "opening.isha": "イシャー（毎日）",
  "opening.ishaNote": "固定時間",
  "opening.jumuah": "金曜礼拝（ジュムア）",
  "opening.jumuahNote": "金曜日の説教と礼拝",
  "opening.notice":
    "現在、常駐のイマームがいないため、上記以外の時間はモスクを閉めております。ご不便をおかけして申し訳ありません。",

  "welcome.title": "どなたでも歓迎します",
  "welcome.body":
    "当モスクは、ムスリムの方もそうでない方も、どなたにも開かれています。礼拝をしたい方、イスラームについて知りたい方、初めてモスクを見てみたい方、皆さまを心から歓迎します。",
  "welcome.schools":
    "学校や団体の見学も歓迎します。事前にご連絡いただければ、日時を調整いたします。",
  "welcome.programs":
    "各種プログラムへのご参加も大歓迎です。どんなことでもお気軽にお尋ねください。",
  "welcome.contactBtn": "見学を申し込む",

  "quran.title": "日本語訳クルアーンを無料で差し上げます",
  "quran.body":
    "クルアーンを日本語で読んでみませんか。ご希望の方には日本語訳のクルアーンを無料でお渡しします。",
  "quran.donate":
    "よろしければ、より多くの方にお届けできるよう、寄付によるご支援もお願いしております。",
  "quran.requestBtn": "申し込む",
  "quran.donateBtn": "寄付する（任意）",

  "programs.title": "土曜日のクラス",
  "programs.list": "アラビア語・男性のクルアーン・女性のクルアーン・子ども",
  "programs.youth": "毎週土曜日 16:00 – 17:30",
  "programs.contactFirst": "初めての方は、事前にご連絡いただくことをおすすめします。",

  "qa.title": "よくある質問",
  "qa.subtitle":
    "どんなご質問でもお気軽にどうぞ。よくいただく質問をご紹介します。",
  "qa.askBtn": "質問する",
  "qa.emailBtn": "メールで問い合わせる",
  "qa.q1": "ムスリムでなくてもモスクを訪問できますか？",
  "qa.a1":
    "はい、どなたでも歓迎します。開館時間にお越しいただくか、事前にご連絡いただければ担当者がご案内します。",
  "qa.q2": "入場料はかかりますか？",
  "qa.a2": "いいえ、見学は無料です。",
  "qa.q3": "どのような服装で行けばよいですか？",
  "qa.a3":
    "肩と膝が隠れる控えめな服装でお願いします。女性の方は礼拝室で髪を覆っていただくようお願いしています。礼拝スペースに入る前に靴を脱いでください。",
  "qa.q4": "学校や団体で見学できますか？",
  "qa.a4":
    "はい。日時を調整しますので、事前にメールまたはFacebookのメッセージでご連絡ください。",
  "qa.q5": "写真を撮ってもいいですか？",
  "qa.a5":
    "撮影の前にお声がけください。また、礼拝中の方の撮影はご遠慮ください。",

  "learn.title": "イスラームについて知りたい方へ",
  "learn.subtitle": "イスラームに興味のある方のための、やさしい入門",
  "learn.body":
    "ムスリムが何を信じ、どのように暮らしているのかを分かりやすく紹介するページを準備中です。準備ができるまでは、どうぞモスクへお越しいただくか、ご質問をお寄せください。",
  "learn.soon": "内容は順次追加していきます。",
  "learn.homeTitle": "イスラームに興味がありますか？",
  "learn.homeBody":
    "ムスリムの信仰や暮らしについて、やさしく紹介しています。直接ご質問いただくこともできます。",
  "learn.homeBtn": "イスラームについて",
};


const id: Record<TranslationKey, string> = {
  "nav.home": "Beranda",
  "nav.about": "Tentang Kami",
  "nav.prayerTimes": "Jadwal Salat",
  "nav.events": "Kegiatan",
  "nav.gallery": "Galeri",
  "nav.boycott": "Boikot",
  "nav.donations": "Donasi",
  "nav.resources": "Sumber Belajar",
  "nav.contact": "Kontak",
  "nav.learn": "Tentang Islam",
  "nav.prayerButton": "Jadwal Salat",
  "nav.peace": "Islam & Perdamaian",
  "nav.visit": "Kunjungan",
  "nav.khutba": "Khutbah Jumat",
  "nav.more": "Lainnya",
  "lang.label": "Bahasa",
  "lang.switchTo": "English",
  "lang.switchLabel": "Ganti bahasa",

  "footer.quickLinks": "Tautan",
  "footer.contactInfo": "Kontak",
  "footer.todaysPrayers": "Jadwal Salat Hari Ini",

  "prayer.title": "Jadwal Salat",
  "prayer.subtitle": "Tetap terhubung dengan Allah melalui salat tepat waktu",
  "prayer.next": "Salat Berikutnya",
  "prayer.calcNote":
    "Dihitung setiap hari untuk Nagasaki (metode Liga Muslim Dunia). Waktu dalam waktu Jepang.",

  "opening.title": "Jam Buka Masjid",
  "opening.tz": "Waktu Jepang (Nagasaki)",
  "opening.fajr": "Subuh (setiap hari)",
  "opening.fajrNote": "Buka saat waktu Subuh selama 30 menit; waktunya berubah setiap hari",
  "opening.isha": "Isya (setiap hari)",
  "opening.ishaNote": "Waktu tetap",
  "opening.jumuah": "Salat Jumat",
  "opening.jumuahNote": "Khutbah dan salat Jumat",
  "opening.notice":
    "Saat ini kami belum memiliki imam tetap, sehingga masjid ditutup di luar waktu-waktu ini. Mohon maaf atas ketidaknyamanannya.",

  "welcome.title": "Semua Orang Disambut",
  "welcome.body":
    "Masjid kami terbuka untuk semua orang, Muslim maupun non-Muslim. Baik Anda ingin salat, belajar tentang Islam, atau sekadar melihat masjid untuk pertama kalinya, Anda disambut dengan hangat.",
  "welcome.schools":
    "Sekolah dan rombongan dipersilakan berkunjung. Silakan hubungi kami terlebih dahulu dan kami akan mengatur waktunya.",
  "welcome.programs":
    "Anda juga dipersilakan mengikuti program kami mana pun. Jangan ragu untuk bertanya apa saja.",
  "welcome.contactBtn": "Atur kunjungan",

  "quran.title": "Al-Qur'an Terjemahan Jepang Gratis",
  "quran.body":
    "Ingin membaca Al-Qur'an dalam bahasa Jepang? Mintalah salinan Anda sendiri kepada kami. Gratis.",
  "quran.donate":
    "Jika berkenan, Anda dapat mendukung kami dengan donasi agar kami bisa memberikan salinan kepada lebih banyak orang.",
  "quran.requestBtn": "Minta salinan",
  "quran.donateBtn": "Donasi (opsional)",

  "programs.title": "Kelas Hari Sabtu",
  "programs.list": "Bahasa Arab · Al-Qur'an laki-laki · Al-Qur'an perempuan · Anak-anak",
  "programs.youth": "Setiap Sabtu 16.00 – 17.30",
  "programs.contactFirst": "Disarankan menghubungi kami sebelum kelas pertama.",

  "qa.title": "Tanya Jawab",
  "qa.subtitle":
    "Silakan ajukan pertanyaan apa pun. Berikut beberapa pertanyaan yang sering kami terima.",
  "qa.askBtn": "Ajukan pertanyaan",
  "qa.emailBtn": "Kirim email",
  "qa.q1": "Apakah non-Muslim boleh mengunjungi masjid?",
  "qa.a1":
    "Ya, semua orang disambut. Silakan datang pada jam buka, atau hubungi kami terlebih dahulu agar ada yang menyambut Anda.",
  "qa.q2": "Apakah ada biaya masuk?",
  "qa.a2": "Tidak. Berkunjung ke masjid gratis.",
  "qa.q3": "Pakaian apa yang sebaiknya saya kenakan?",
  "qa.a3":
    "Mohon kenakan pakaian sopan yang menutupi bahu dan lutut. Perempuan dimohon menutup rambut di ruang salat. Alas kaki dilepas sebelum memasuki area salat.",
  "qa.q4": "Apakah sekolah atau rombongan boleh berkunjung?",
  "qa.a4":
    "Ya. Mohon hubungi kami terlebih dahulu melalui email atau pesan Facebook agar kami bisa mengatur tanggal dan waktunya.",
  "qa.q5": "Bolehkah saya mengambil foto?",
  "qa.a5":
    "Mohon minta izin terlebih dahulu, dan hindari memotret orang yang sedang salat.",

  "learn.title": "Ingin Mengenal Islam?",
  "learn.subtitle": "Pengantar sederhana bagi siapa saja yang ingin tahu tentang Islam.",
  "learn.body":
    "Kami sedang menyiapkan bagian ini dengan penjelasan yang jelas dan sederhana tentang apa yang diyakini umat Islam dan bagaimana mereka hidup. Sampai bagian ini siap, Anda dipersilakan berkunjung atau mengirimkan pertanyaan kepada kami.",
  "learn.soon": "Konten lainnya segera hadir.",
  "learn.homeTitle": "Penasaran tentang Islam?",
  "learn.homeBody":
    "Temukan jawaban sederhana tentang keyakinan dan kehidupan umat Islam, atau tanyakan langsung kepada kami.",
  "learn.homeBtn": "Mengenal Islam",
};

export const translations: Record<Lang, Record<TranslationKey, string>> = {
  en,
  ja,
  id,
};
