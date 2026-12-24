import { Link } from "react-router-dom";
import { MessageCircle, Mail, ArrowRight, Bird } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";
import QASection from "@/components/features/QASection";
import TopicIcon from "@/components/learn/TopicIcon";
import { topics } from "@/data/learn";
import { site } from "@/config/site";

const LearnAboutIslam = () => {
  const { t, tx } = useLanguage();
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-islamic text-white py-20 px-4 pattern-islamic">
        <div className="container mx-auto text-center space-y-6 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold">{t("learn.title")}</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">{t("learn.subtitle")}</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl space-y-8">
          <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto">
            {tx({
              en: "Short, simple pages with evidence from the Qur'an and the authentic Sunnah. Choose a topic.",
              ja: "クルアーンと真正なスンナを根拠にした、短くやさしい解説です。テーマを選んでください。",
              id: "Halaman singkat dan sederhana dengan dalil dari Al-Qur'an dan Sunnah yang sahih. Pilih topik.",
              ar: "صفحات قصيرة وبسيطة بأدلة من القرآن والسنة الصحيحة. اختر موضوعًا.",
            })}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic) => (
              <Link key={topic.slug} to={`/learn-about-islam/${topic.slug}`} className="group">
                <Card className="h-full hover-lift group-hover:border-primary/50 transition-smooth">
                  <CardContent className="p-6 space-y-3">
                    <TopicIcon icon={topic.icon} className="h-8 w-8 text-secondary" />
                    <h2 className="text-xl font-bold">{tx(topic.title)}</h2>
                    <p className="text-muted-foreground">{tx(topic.summary)}</p>
                    <span className="inline-flex items-center gap-1 text-primary font-medium">
                      {tx({ en: "Read", ja: "読む", id: "Baca", ar: "اقرأ" })}
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
            <Link to="/islam-and-peace" className="group">
              <Card className="h-full hover-lift group-hover:border-primary/50 transition-smooth">
                <CardContent className="p-6 space-y-3">
                  <Bird className="h-8 w-8 text-secondary" />
                  <h2 className="text-xl font-bold">{t("nav.peace")}</h2>
                  <p className="text-muted-foreground">
                    {tx({
                      en: "What salam means, and Nagasaki, the City of Peace.",
                      ja: "「サラーム」の意味と、平和の街・長崎。",
                      id: "Makna salam, dan Nagasaki, Kota Perdamaian.",
                      ar: "معنى السلام، وناغاساكي مدينة السلام.",
                    })}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary font-medium">
                    {tx({ en: "Read", ja: "読む", id: "Baca", ar: "اقرأ" })}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          </div>

          <Card className="bg-secondary/5 border-secondary/30">
            <CardContent className="p-6 flex flex-col md:flex-row items-center gap-4 justify-between text-center md:text-start">
              <p className="text-lg">
                {tx({
                  en: "Have a question that is not answered here? We are happy to help.",
                  ja: "ここにない質問はありますか？お気軽にどうぞ。",
                  id: "Punya pertanyaan yang belum terjawab di sini? Kami senang membantu.",
                  ar: "هل لديك سؤال لم تجد جوابه هنا؟ يسعدنا مساعدتك.",
                })}
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button asChild>
                  <Link to="/contact?topic=question#form">
                    <MessageCircle className="me-2 h-4 w-4" />
                    {t("qa.askBtn")}
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <a href={`mailto:${site.email}`}>
                    <Mail className="me-2 h-4 w-4" />
                    {t("qa.emailBtn")}
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <QASection />
    </div>
  );
};

export default LearnAboutIslam;
