import { DoorOpen, Info } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getFajrOpening } from "@/utils/prayerTimes";

interface OpeningTimesProps {
  className?: string;
}

const OpeningTimes = ({ className = "" }: OpeningTimesProps) => {
  const fajr = getFajrOpening();

  const rows = [
    {
      label: "Fajr (every day)",
      time: `${fajr.start} – ${fajr.end}`,
      note: "Opens at Fajr time for 30 minutes; the time changes daily",
    },
    {
      label: "Isha (every day)",
      time: "20:00 – 20:30",
      note: "Fixed time",
    },
    {
      label: "Jumu'ah (Friday)",
      time: "12:00 – 13:30",
      note: "Friday khutba and prayer",
    },
  ];

  return (
    <Card className={`hover:shadow-islamic transition-smooth ${className}`}>
      <CardHeader>
        <CardTitle className="flex items-center space-x-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <DoorOpen className="h-6 w-6 text-primary" />
          </div>
          <span>Masjid Opening Times</span>
        </CardTitle>
        <CardDescription>Japan time (Nagasaki)</CardDescription>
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
          <p>
            We don't have a regular imam at the moment, so the masjid is closed
            outside these times. We are sorry for the inconvenience.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default OpeningTimes;
