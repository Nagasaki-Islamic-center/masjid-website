import { Calendar, Moon, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/i18n/LanguageProvider";
import { formatHijri, getIslamicInfoSync } from "@/utils/hijriDate";

const LOCALE = { en: "en-GB", bn: "bn-BD", ja: "ja-JP", id: "id-ID", ar: "ar" } as const;

const HijriCalendar = () => {
  const { lang, tx } = useLanguage();
  const now = new Date();
  const info = getIslamicInfoSync(now);
  const gregorian = new Intl.DateTimeFormat(LOCALE[lang], {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Tokyo",
  }).format(now);

  const specialNote = info.isRamadan
    ? tx({ en: "Month of Fasting", bn: "রোজার মাস", ja: "断食の月", id: "Bulan Puasa", ar: "شهر الصيام" })
    : info.isHajjSeason
      ? tx({ en: "Month of Hajj", bn: "হজের মাস", ja: "巡礼の月", id: "Bulan Haji", ar: "شهر الحج" })
      : null;

  return (
    <Card className="hover-lift bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center space-x-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Calendar className="h-5 w-5 text-primary" />
          </div>
          <span>{tx({ en: "Islamic Calendar", bn: "ইসলামি ক্যালেন্ডার", ja: "イスラーム暦", id: "Kalender Hijriah", ar: "التقويم الهجري" })}</span>
          {(info.isRamadan || info.isHajjSeason) && (
            <div className="animate-pulse-slow">
              <Star className="h-5 w-5 text-secondary" />
            </div>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="text-center space-y-2">
          <div className="text-3xl font-bold text-primary animate-text-glow">
            {formatHijri(now, lang)}
          </div>
          <div className="text-xs text-muted-foreground">{gregorian}</div>
        </div>

        {specialNote && (
          <div className="text-center">
            <Badge variant="secondary" className="animate-glow text-secondary-foreground">
              <Moon className="h-3 w-3 mr-1" />
              {specialNote}
            </Badge>
          </div>
        )}

        {info.isSacredMonth && (
          <div className="text-center text-xs text-primary font-medium">
            ✦ {tx({ en: "Sacred Month", bn: "পবিত্র মাস", ja: "聖なる月", id: "Bulan Haram", ar: "شهر حرام" })} ✦
          </div>
        )}

        <p className="text-center text-[11px] text-muted-foreground">
          {tx({
            en: "Umm al-Qura estimate. Ramadan and Eid follow the local announcement.", bn: "উম্মুল কুরা অনুযায়ী আনুমানিক। রমজান ও ঈদ স্থানীয় ঘোষণা অনুযায়ী।",
            ja: "ウンム・アルクラー暦による目安です。ラマダーンとイードは地元の発表に従います。",
            id: "Perkiraan kalender Ummul Qura. Ramadan dan Id mengikuti pengumuman setempat.",
      ar: "تقدير حسب تقويم أم القرى. بداية رمضان والعيد تتبع الإعلان المحلي.",
          })}
        </p>
      </CardContent>
    </Card>
  );
};

export default HijriCalendar;
