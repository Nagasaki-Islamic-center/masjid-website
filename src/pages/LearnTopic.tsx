import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, Lightbulb } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";
import EvidenceCard from "@/components/learn/EvidenceCard";
import TopicIcon from "@/components/learn/TopicIcon";
import { topics } from "@/data/learn";
import NotFound from "./NotFound";

const LearnTopic = () => {
  const { slug } = useParams();
  const { tx, t } = useLanguage();
  const topic = topics.find((x) => x.slug === slug);
  if (!topic) return <NotFound />;
  const others = topics.filter((x) => x.slug !== topic.slug);

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-islamic text-white py-16 px-4">
        <div className="container mx-auto max-w-3xl text-center space-y-4">
          <TopicIcon icon={topic.icon} className="h-12 w-12 mx-auto text-secondary" />
          <h1 className="text-4xl md:text-5xl font-bold">{tx(topic.title)}</h1>
          <p className="text-lg text-white/90">{tx(topic.summary)}</p>
        </div>
      </section>

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-3xl space-y-10">
          <Link to="/learn-about-islam" className="inline-flex items-center gap-1 text-primary hover:underline">
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            {t("nav.learn")}
          </Link>

          <ul className="space-y-4">
            {topic.points.map((p, i) => (
              <li key={i} className="flex gap-3 text-lg leading-relaxed">
                <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-1" />
                <span>{tx(p)}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-5">
            <h2 className="text-2xl font-bold">
              {tx({ en: "From the Qur'an and the Sunnah", bn: "কুরআন ও সুন্নাহ থেকে", ja: "クルアーンとスンナより", id: "Dari Al-Qur'an dan Sunnah", ar: "من القرآن والسنة" })}
            </h2>
            {topic.evidence.map((e) => (
              <EvidenceCard key={e.link + e.ar.slice(0, 10)} item={e} />
            ))}
          </div>

          {topic.sections?.map((sec, si) => (
            <div key={si} className="space-y-5 border-t pt-8">
              <h2 className="text-2xl font-bold text-primary">{tx(sec.title)}</h2>
              <ul className="space-y-4">
                {sec.points.map((p, i) => (
                  <li key={i} className="flex gap-3 text-lg leading-relaxed">
                    <CheckCircle2 className="h-6 w-6 text-primary shrink-0 mt-1" />
                    <span>{tx(p)}</span>
                  </li>
                ))}
              </ul>
              {sec.evidence?.map((e) => (
                <EvidenceCard key={e.link + e.ar.slice(0, 10)} item={e} />
              ))}
            </div>
          ))}

          {topic.extra && (
            <Card className="bg-secondary/5 border-secondary/30">
              <CardContent className="p-6 space-y-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-secondary" />
                  {tx(topic.extra.title)}
                </h2>
                <ul className="space-y-3 list-disc ps-5">
                  {topic.extra.items.map((it, i) => (
                    <li key={i} className="leading-relaxed">{tx(it)}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          <div className="space-y-3">
            <h2 className="text-xl font-bold">
              {tx({ en: "More topics", bn: "আরও বিষয়", ja: "ほかのテーマ", id: "Topik lainnya", ar: "موضوعات أخرى" })}
            </h2>
            <div className="flex flex-wrap gap-2">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  to={`/learn-about-islam/${o.slug}`}
                  className="px-4 py-2 rounded-full border hover:border-primary hover:text-primary transition-smooth"
                >
                  {tx(o.title)}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LearnTopic;
