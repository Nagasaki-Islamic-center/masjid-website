import { Link } from "react-router-dom";
import { DoorOpen, Info } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getFajrOpening } from "@/utils/prayerTimes";
import { useLanguage } from "@/i18n/LanguageProvider";

interface OpeningTimesProps {
  className?: string;
}

const OpeningTimes = ({ className = "" }: OpeningTimesProps) => {
  const fajr = getFajrOpening();
  const { t, tx } = useLanguage();

  const rows = [
    {
      label: t("opening.fajr"),
      time: `${fajr.start} – ${fajr.end}`,
      note: t("opening.fajrNote"),
    },
    {
      label: t("opening.isha"),
      time: "20:00 – 20:30",
      note: t("opening.ishaNote"),
    },
    {
      label: t("opening.jumuah"),
      time: "12:00 – 13:30",
      note: t("opening.jumuahNote"),
    },
  ];

  return (
    <Card className={`hover:shadow-islamic transition-smooth ${className}`}>
      <CardHeader>
        <CardTitle className="flex items-center space-x-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <DoorOpen className="h-6 w-6 text-primary" />
          </div>
          <span>{t("opening.title")}</span>
        </CardTitle>
        <CardDescription>{t("opening.tz")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-3 last:border-0"
          >
            <div>
              <p className="font-semibold text-foreground">{row.label}</p>
              <p className="text-sm text-muted-foreground">{row.note}</p>
            </div>
            <span className="text-lg font-bold text-primary tabular-nums">
              {row.time}
            </span>
          </div>
        ))}
        <div className="flex items-start gap-3 rounded-lg bg-muted p-4 text-sm text-muted-foreground">
          <Info className="h-5 w-5 shrink-0 text-secondary mt-0.5" />
          <div className="space-y-2">
            <p>{t("opening.notice")}</p>
            <Link to="/donations#contact-section" className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4">
              {tx({ en: "Help us hire an imam", ja: "イマーム招へいのご寄付はこちら", id: "Bantu kami merekrut imam", ar: "ساعدنا في تعيين إمام", bn: "ইমাম নিয়োগে আমাদের সাহায্য করুন" })} →
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default OpeningTimes;
