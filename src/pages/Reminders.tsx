import { Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import PostersSection from "@/components/features/PostersSection";
import { site } from "@/config/site";

const Reminders = () => {
  const { tr, tx } = useLanguage();
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-islamic text-white py-16 px-4">
        <div className="container mx-auto max-w-3xl text-center space-y-4">
          <Sparkles className="h-12 w-12 mx-auto text-secondary" />
          <h1 className="text-4xl md:text-5xl font-bold">{tr("Reminders")}</h1>
          <p className="text-lg text-white/90">
            {tr("Short reminders from the Qur'an and the authentic Sunnah, in Arabic, English, Indonesian and Japanese.")}
          </p>
          <p className="text-white/80">
            {tx({
              en: "A new reminder every few days. Tap a poster to see it full size or download it, and feel free to share it.", bn: "প্রতি কয়েক দিনে একটি নতুন স্মরণিকা। পূর্ণ আকারে দেখতে বা ডাউনলোড করতে পোস্টারে ট্যাপ করুন, এবং নির্দ্বিধায় শেয়ার করুন।",
              ja: "数日ごとに新しいリマインダーを掲載します。ポスターをタップすると拡大・ダウンロードできます。ご自由にシェアしてください。",
              id: "Pengingat baru setiap beberapa hari. Ketuk poster untuk melihat ukuran penuh atau mengunduhnya, dan silakan bagikan.",
              ar: "تذكير جديد كل بضعة أيام. اضغط على الملصق لعرضه بالحجم الكامل أو تحميله، وشاركه إن شئت.",
            })}{" "}
            <a href={site.facebookPage} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Facebook
            </a>
            {" · "}
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              Instagram
            </a>
          </p>
        </div>
      </section>
      <PostersSection limit={1000} showAllLink={false} hideHeading />
    </div>
  );
};

export default Reminders;
