export type Lang = "en" | "ja" | "id" | "ar" | "bn";

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
  { code: "id", label: "Bahasa Indonesia" },
  { code: "ar", label: "العربية" },
  { code: "bn", label: "বাংলা" },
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
  "nav.reminders": "Reminders",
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
    "We apologize that the masjid is not open all day: we don't have an imam right now. We are collecting donations to hire a new imam, in sha' Allah. Until then, the masjid is closed outside these times.",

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
    "Yes, you are welcome to take photos. Please ask for permission before photographing people's faces.",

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
  "nav.reminders": "リマインダー",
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
    "現在イマームが不在のため、終日開館できず申し訳ありません。新しいイマームを迎えるため、現在ご寄付を募っております（インシャーアッラー）。それまでの間、上記以外の時間はモスクを閉めております。",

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
    "はい、写真撮影は自由です。ただし、人の顔を撮影する場合は、事前にご本人の許可を得てください。",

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
  "nav.reminders": "Pengingat",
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
    "Mohon maaf, masjid belum dapat buka sepanjang hari karena saat ini kami belum memiliki imam. Kami sedang mengumpulkan donasi untuk merekrut imam baru, insya Allah. Sampai saat itu, masjid ditutup di luar waktu-waktu ini.",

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
    "Ya, Anda boleh mengambil foto. Mohon minta izin terlebih dahulu sebelum memotret wajah orang.",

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

const ar: Record<TranslationKey, string> = {
  "nav.home": "الرئيسية",
  "nav.about": "من نحن",
  "nav.prayerTimes": "مواقيت الصلاة",
  "nav.events": "الفعاليات",
  "nav.gallery": "معرض الصور",
  "nav.boycott": "المقاطعة",
  "nav.donations": "التبرعات",
  "nav.resources": "مصادر",
  "nav.contact": "اتصل بنا",
  "nav.learn": "عن الإسلام",
  "nav.reminders": "تذكيرات",
  "nav.prayerButton": "مواقيت الصلاة",
  "nav.peace": "الإسلام والسلام",
  "nav.visit": "زيارة المسجد",
  "nav.khutba": "خطبة الجمعة",
  "nav.more": "المزيد",
  "lang.label": "اللغة",
  "lang.switchTo": "English",
  "lang.switchLabel": "تغيير اللغة",
  "footer.quickLinks": "روابط",
  "footer.contactInfo": "معلومات التواصل",
  "footer.todaysPrayers": "مواقيت صلاة اليوم",
  "prayer.title": "مواقيت الصلاة",
  "prayer.subtitle": "حافظ على صلتك بالله بأداء الصلاة في وقتها",
  "prayer.next": "الصلاة القادمة",
  "prayer.calcNote": "تُحسب يوميًا لمدينة ناغاساكي (طريقة رابطة العالم الإسلامي). الأوقات بتوقيت اليابان.",
  "opening.title": "مواعيد فتح المسجد",
  "opening.tz": "بتوقيت اليابان (ناغاساكي)",
  "opening.fajr": "الفجر (يوميًا)",
  "opening.fajrNote": "يُفتح وقت الفجر لمدة ٣٠ دقيقة، ويتغير الوقت يوميًا",
  "opening.isha": "العشاء (يوميًا)",
  "opening.ishaNote": "وقت ثابت",
  "opening.jumuah": "الجمعة",
  "opening.jumuahNote": "خطبة الجمعة والصلاة",
  "opening.notice": "نعتذر لأن المسجد لا يُفتح طوال اليوم، فليس لدينا إمام حاليًا، ونحن نجمع التبرعات لتعيين إمام جديد إن شاء الله. وحتى ذلك الحين يكون المسجد مغلقًا في غير هذه الأوقات.",
  "welcome.title": "الجميع مرحَّب بهم",
  "welcome.body": "مسجدنا مفتوح للجميع، مسلمين وغير مسلمين. سواء أردت الصلاة، أو التعرف على الإسلام، أو رؤية مسجد لأول مرة، فأنت على الرحب والسعة.",
  "welcome.schools": "نرحب بزيارة المدارس والمجموعات. يُرجى التواصل معنا مسبقًا لنرتب لكم موعدًا.",
  "welcome.programs": "ونرحب بمشاركتك في أي من برامجنا. لا تتردد في سؤالنا عن أي شيء.",
  "welcome.contactBtn": "رتّب زيارة",
  "quran.title": "نسخة مجانية من ترجمة القرآن باليابانية",
  "quran.body": "هل تود قراءة القرآن باللغة اليابانية؟ اطلب نسختك منا مجانًا.",
  "quran.donate": "إن شئت، يمكنك دعمنا بتبرع لنتمكن من إهداء النسخ لمزيد من الناس.",
  "quran.requestBtn": "اطلب نسخة",
  "quran.donateBtn": "تبرّع (اختياري)",
  "programs.title": "دروس يوم السبت",
  "programs.list": "اللغة العربية · القرآن للرجال · القرآن للنساء · الأطفال",
  "programs.youth": "كل سبت ١٦:٠٠ – ١٧:٣٠",
  "programs.contactFirst": "يُستحسن التواصل معنا قبل حضور الدرس الأول.",
  "qa.title": "أسئلة وأجوبة",
  "qa.subtitle": "يسعدنا أن تسألنا عن أي شيء. إليك بعض الأسئلة الشائعة.",
  "qa.askBtn": "اطرح سؤالًا",
  "qa.emailBtn": "راسلنا بالبريد",
  "qa.q1": "هل يمكن لغير المسلمين زيارة المسجد؟",
  "qa.a1": "نعم، الجميع مرحَّب بهم. تفضّل في أوقات الفتح، أو تواصل معنا مسبقًا ليستقبلك أحدنا.",
  "qa.q2": "هل هناك رسوم دخول؟",
  "qa.a2": "لا، زيارة المسجد مجانية.",
  "qa.q3": "ماذا ألبس؟",
  "qa.a3": "يُرجى ارتداء ملابس محتشمة تغطي الكتفين والركبتين. ونرجو من النساء تغطية الشعر في قاعة الصلاة. وتُخلع الأحذية قبل دخول مكان الصلاة.",
  "qa.q4": "هل يمكن للمدارس أو المجموعات الزيارة؟",
  "qa.a4": "نعم. يُرجى التواصل معنا مسبقًا عبر البريد الإلكتروني أو رسائل فيسبوك لنحدد موعدًا.",
  "qa.q5": "هل يمكنني التقاط الصور؟",
  "qa.a5": "نعم، يمكنك التقاط الصور. لكن يُرجى استئذان الأشخاص قبل تصوير وجوههم.",
  "learn.title": "هل تود التعرف على الإسلام؟",
  "learn.subtitle": "مدخل مبسّط لكل من يرغب في معرفة الإسلام.",
  "learn.body": "نعمل على إعداد هذا القسم بشرح واضح وبسيط لما يؤمن به المسلمون وكيف يعيشون. وإلى أن يكتمل، يسعدنا أن تزورنا أو ترسل إلينا أسئلتك.",
  "learn.soon": "سيُضاف مزيد من المحتوى قريبًا.",
  "learn.homeTitle": "فضولي تجاه الإسلام؟",
  "learn.homeBody": "إجابات بسيطة عن عقيدة المسلمين وحياتهم، أو اسألنا مباشرة.",
  "learn.homeBtn": "تعرّف على الإسلام",
};

const bn: Partial<Record<TranslationKey, string>> = {
  "nav.home": "হোম",
  "nav.about": "আমাদের সম্পর্কে",
  "nav.prayerTimes": "নামাজের সময়",
  "nav.events": "অনুষ্ঠান",
  "nav.gallery": "গ্যালারি",
  "nav.boycott": "বয়কট",
  "nav.donations": "দান",
  "nav.resources": "উপকরণ",
  "nav.contact": "যোগাযোগ",
  "nav.learn": "ইসলাম সম্পর্কে",
  "nav.reminders": "স্মরণিকা",
  "nav.prayerButton": "নামাজের সময়",
  "nav.peace": "ইসলাম ও শান্তি",
  "nav.visit": "আমাদের কাছে আসুন",
  "nav.khutba": "জুমার খুতবা",
  "nav.more": "আরও",
  "lang.label": "ভাষা",
  "lang.switchTo": "日本語",
  "lang.switchLabel": "জাপানি ভাষায় দেখুন",
  "footer.quickLinks": "দ্রুত লিংক",
  "footer.contactInfo": "যোগাযোগের তথ্য",
  "footer.todaysPrayers": "আজকের নামাজ",
  "prayer.title": "নামাজের সময়",
  "prayer.subtitle": "সময়মতো নামাজের মাধ্যমে আল্লাহর সাথে সংযুক্ত থাকুন",
  "prayer.next": "পরবর্তী নামাজ",
  "prayer.calcNote": "নাগাসাকির জন্য প্রতিদিন হিসাব করা হয় (মুসলিম ওয়ার্ল্ড লীগ পদ্ধতি)। সময় জাপানের সময় অনুযায়ী।",
  "opening.title": "মসজিদ খোলার সময়",
  "opening.tz": "জাপানের সময় (নাগাসাকি)",
  "opening.fajr": "ফজর (প্রতিদিন)",
  "opening.fajrNote": "ফজরের সময় ৩০ মিনিটের জন্য খোলা থাকে; সময় প্রতিদিন বদলায়",
  "opening.isha": "ইশা (প্রতিদিন)",
  "opening.ishaNote": "নির্দিষ্ট সময়",
  "opening.jumuah": "জুমা (শুক্রবার)",
  "opening.jumuahNote": "জুমার খুতবা ও নামাজ",
  "opening.notice": "আমরা দুঃখিত যে মসজিদ সারাদিন খোলা রাখা যাচ্ছে না, কারণ এই মুহূর্তে আমাদের কোনো ইমাম নেই। ইনশাআল্লাহ, নতুন ইমাম নিয়োগের জন্য আমরা অনুদান সংগ্রহ করছি। ততদিন পর্যন্ত এই সময়গুলোর বাইরে মসজিদ বন্ধ থাকবে।",
  "welcome.title": "সবাইকে স্বাগতম",
  "welcome.body": "আমাদের মসজিদ মুসলিম ও অমুসলিম সবার জন্য খোলা। আপনি নামাজ পড়তে চান, ইসলাম সম্পর্কে জানতে চান, কিংবা প্রথমবার একটি মসজিদ দেখতে চান — আপনাকে আন্তরিক স্বাগতম।",
  "welcome.schools": "স্কুল ও দলগুলোকে পরিদর্শনে স্বাগতম। অনুগ্রহ করে আগে থেকে যোগাযোগ করুন, আমরা আপনার জন্য সময় ঠিক করে দেব।",
  "welcome.programs": "আমাদের যেকোনো কার্যক্রমে যোগ দিতেও আপনাকে স্বাগতম। যেকোনো প্রশ্ন নির্দ্বিধায় করুন।",
  "welcome.contactBtn": "পরিদর্শনের ব্যবস্থা করুন",
  "quran.title": "বিনামূল্যে জাপানি ভাষার কুরআন",
  "quran.body": "আপনি কি জাপানি ভাষায় কুরআন পড়তে চান? আপনার নিজের একটি কপি চেয়ে নিন। এটি সম্পূর্ণ বিনামূল্যে।",
  "quran.donate": "আপনি চাইলে দান করে আমাদের সহায়তা করতে পারেন, যাতে আমরা আরও বেশি মানুষকে কপি দিতে পারি।",
  "quran.requestBtn": "একটি কপি চান",
  "quran.donateBtn": "দান করুন (ঐচ্ছিক)",
  "programs.title": "শনিবারের ক্লাস",
  "programs.list": "আরবি · পুরুষদের কুরআন · নারীদের কুরআন · শিশুদের ক্লাস",
  "programs.youth": "শনিবার ১৬:০০ – ১৭:৩০",
  "programs.contactFirst": "প্রথম ক্লাসের আগে আমাদের সাথে যোগাযোগ করার পরামর্শ দেওয়া হচ্ছে।",
  "qa.title": "প্রশ্ন ও উত্তর",
  "qa.subtitle": "আমাদের যেকোনো প্রশ্ন করতে পারেন। এখানে কিছু প্রশ্ন দেওয়া হলো যা আমাদের প্রায়ই করা হয়।",
  "qa.askBtn": "প্রশ্ন করুন",
  "qa.emailBtn": "আমাদের ইমেইল করুন",
  "qa.q1": "অমুসলিমরা কি মসজিদে আসতে পারেন?",
  "qa.a1": "হ্যাঁ, সবাইকে স্বাগতম। আমাদের খোলার সময়ে আসুন, অথবা আগে যোগাযোগ করুন যাতে কেউ আপনাকে স্বাগত জানাতে পারে।",
  "qa.q2": "প্রবেশ ফি আছে কি?",
  "qa.a2": "না। মসজিদ পরিদর্শন বিনামূল্যে।",
  "qa.q3": "কী পরে আসব?",
  "qa.a3": "কাঁধ ও হাঁটু ঢাকা শালীন পোশাক পরে আসুন। নারীদের নামাজের হলে চুল ঢেকে রাখার জন্য অনুরোধ করা হচ্ছে। নামাজের জায়গায় প্রবেশের আগে জুতা খুলে রাখতে হয়।",
  "qa.q4": "স্কুল বা দল কি পরিদর্শনে আসতে পারে?",
  "qa.a4": "হ্যাঁ। তারিখ ও সময় ঠিক করার জন্য অনুগ্রহ করে আগে থেকে ইমেইল বা ফেসবুক মেসেজে যোগাযোগ করুন।",
  "qa.q5": "আমি কি ছবি তুলতে পারি?",
  "qa.a5": "হ্যাঁ, ছবি তুলতে পারেন। মানুষের মুখের ছবি তোলার আগে অনুগ্রহ করে অনুমতি নিন।",
  "learn.title": "ইসলাম সম্পর্কে জানতে চান?",
  "learn.subtitle": "ইসলাম সম্পর্কে আগ্রহী সবার জন্য একটি সহজ পরিচিতি।",
  "learn.body": "মুসলিমরা কী বিশ্বাস করে এবং কীভাবে জীবনযাপন করে, তার সহজ ও স্পষ্ট ব্যাখ্যা নিয়ে আমরা এই অংশটি তৈরি করছি। ততক্ষণ আপনি আমাদের কাছে আসতে পারেন অথবা প্রশ্ন পাঠাতে পারেন।",
  "learn.soon": "শীঘ্রই আরও বিষয় আসছে।",
  "learn.homeTitle": "ইসলাম সম্পর্কে জানতে আগ্রহী?",
  "learn.homeBody": "মুসলিমরা কী বিশ্বাস করে এবং কীভাবে জীবনযাপন করে, তার সহজ উত্তর খুঁজুন, অথবা সরাসরি আমাদের জিজ্ঞাসা করুন।",
  "learn.homeBtn": "ইসলাম সম্পর্কে জানুন",
};

export const translations: Record<Lang, Partial<Record<TranslationKey, string>>> = {
  en,
  ja,
  id,
  ar,
  bn,
};
