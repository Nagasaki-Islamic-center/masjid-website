import { useEffect, useState, type FormEvent } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/i18n/LanguageProvider";
import { site } from "@/config/site";

/*
 * Netlify Forms: messages arrive in Netlify > Project > Forms > "contact",
 * and Netlify can email each one (Forms > Form notifications).
 * The matching hidden form in index.html lets Netlify detect the fields at deploy time.
 */
export const TOPICS = {
  question: { en: "A question about Islam", bn: "ইসলাম সম্পর্কে একটি প্রশ্ন", ja: "イスラームについての質問", id: "Pertanyaan tentang Islam", ar: "سؤال عن الإسلام" },
  visit: { en: "Visiting the masjid (individual or group / school)", bn: "মসজিদ পরিদর্শন (ব্যক্তিগত বা দল / স্কুল)", ja: "モスク見学（個人・団体・学校）", id: "Kunjungan ke masjid (pribadi atau rombongan / sekolah)", ar: "زيارة المسجد (فرد أو مجموعة / مدرسة)" },
  quran: { en: "Free copy of the Qur'an (Japanese meaning)", bn: "বিনামূল্যে কুরআনের কপি (জাপানি অর্থসহ)", ja: "クルアーン（日本語訳）の無料配布", id: "Mushaf Al-Qur'an gratis (terjemahan Jepang)", ar: "نسخة مجانية من القرآن (ترجمة يابانية)" },
  classes: { en: "Saturday classes", bn: "শনিবারের ক্লাস", ja: "土曜日のクラス", id: "Kelas hari Sabtu", ar: "دروس يوم السبت" },
  donation: { en: "Donation (to help hire an imam)", bn: "অনুদান (ইমাম নিয়োগে সাহায্য)", ja: "ご寄付（イマーム招へいのため）", id: "Donasi (untuk merekrut imam)", ar: "تبرع (للمساعدة في تعيين إمام)" },
  other: { en: "Something else", bn: "অন্য কিছু", ja: "その他", id: "Lainnya", ar: "أمر آخر" },
} as const;
type TopicKey = keyof typeof TOPICS;

const encode = (data: Record<string, string>) =>
  Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");

const ContactForm = () => {
  const { tr, tx } = useLanguage();
  const [params] = useSearchParams();
  const initial = (params.get("topic") as TopicKey) in TOPICS ? (params.get("topic") as TopicKey) : "question";
  const [topic, setTopic] = useState<TopicKey>(initial);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === "#form") setTimeout(() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" }), 300);
  }, [hash]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data: Record<string, string> = { "form-name": "contact" };
    fd.forEach((v, k) => (data[k] = String(v)));
    data.topic = TOPICS[topic].en;
    setState("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className="text-center space-y-3 py-8">
        <CheckCircle2 className="h-12 w-12 text-primary mx-auto" />
        <p className="text-lg font-semibold">
          {tx({ en: "Thank you! Your message was sent.", bn: "ধন্যবাদ! আপনার বার্তা পাঠানো হয়েছে।", ja: "ありがとうございます。メッセージを送信しました。", id: "Terima kasih! Pesan Anda telah terkirim.", ar: "شكرًا لك! تم إرسال رسالتك." })}
        </p>
        <p className="text-muted-foreground">
          {tx({ en: "We will reply by email as soon as we can.", bn: "আমরা যত দ্রুত সম্ভব ইমেইলে উত্তর দেব।", ja: "できるだけ早くメールでお返事します。", id: "Kami akan membalas lewat email secepatnya.", ar: "سنرد عليك بالبريد الإلكتروني في أقرب وقت." })}
        </p>
      </div>
    );
  }

  return (
    <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit} className="space-y-4">
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don't fill this out: <input name="bot-field" />
        </label>
      </p>

      <div className="space-y-2">
        <Label htmlFor="topic">{tx({ en: "What is it about?", bn: "কোন বিষয়ে?", ja: "ご用件", id: "Tentang apa?", ar: "ما موضوع رسالتك؟" })}</Label>
        <select
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value as TopicKey)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          {(Object.keys(TOPICS) as TopicKey[]).map((k) => (
            <option key={k} value={k}>
              {tx(TOPICS[k])}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">{tx({ en: "Name", bn: "নাম", ja: "お名前", id: "Nama", ar: "الاسم" })}</Label>
          <Input id="name" name="name" autoComplete="name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{tr("Email")}</Label>
          <Input id="email" type="email" name="email" autoComplete="email" placeholder="your.email@example.com" required />
        </div>
      </div>

      {topic === "visit" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="date">{tx({ en: "Preferred date and time", bn: "পছন্দের তারিখ ও সময়", ja: "ご希望の日時", id: "Tanggal dan jam yang diinginkan", ar: "الموعد المفضل" })}</Label>
            <Input id="date" name="preferred_date" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="people">{tx({ en: "Number of people", bn: "মানুষের সংখ্যা", ja: "人数", id: "Jumlah orang", ar: "عدد الأشخاص" })}</Label>
            <Input id="people" name="people" inputMode="numeric" />
          </div>
        </div>
      )}

      {topic === "quran" && (
        <div className="space-y-2">
          <Label htmlFor="address">
            {tx({ en: "Postal address (if you want it posted), or write that you will pick it up", bn: "ডাকযোগে চাইলে আপনার ঠিকানা লিখুন, অথবা লিখুন যে আপনি নিজে এসে নেবেন", ja: "郵送をご希望の場合はご住所、または受け取りに来られる旨をご記入ください", id: "Alamat pos (bila ingin dikirim), atau tulis bahwa Anda akan mengambilnya", ar: "العنوان البريدي (إن أردت الإرسال)، أو اكتب أنك ستستلمه بنفسك" })}
          </Label>
          <Textarea id="address" name="address" className="min-h-[70px]" />
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="message">{tr("Message")}</Label>
        <Textarea id="message" name="message" placeholder={tr("Tell us how we can help you...")} className="min-h-[120px]" required />
      </div>

      <Button type="submit" disabled={state === "sending"} className="w-full bg-primary hover:bg-primary-light transition-smooth">
        {state === "sending" ? "…" : tr("Send Message")}
      </Button>

      {state === "error" && (
        <p className="text-sm text-destructive flex items-center gap-2">
          <Mail className="h-4 w-4" />
          {tx({ en: "Sorry, the message could not be sent. Please email us at", bn: "দুঃখিত, বার্তাটি পাঠানো যায়নি। অনুগ্রহ করে এই ঠিকানায় ইমেইল করুন", ja: "送信できませんでした。こちらへメールしてください：", id: "Maaf, pesan tidak terkirim. Silakan email kami di", ar: "عذرًا، لم تُرسل الرسالة. راسلنا على" })}{" "}
          <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      )}
    </form>
  );
};

export default ContactForm;
