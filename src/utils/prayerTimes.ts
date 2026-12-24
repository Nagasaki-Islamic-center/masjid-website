import {
  CalculationMethod,
  Coordinates,
  Madhab,
  PrayerTimes as AdhanPrayerTimes,
} from "adhan";

/**
 * Prayer times for Nagasaki, calculated every day in the browser
 * (Muslim World League method, standard Asr), always shown in Japan time.
 */

// Position of the masjid (Kawaguchi-machi, Nagasaki)
export const NAGASAKI = { latitude: 32.7686, longitude: 129.863 };
export const TIME_ZONE = "Asia/Tokyo";

export interface PrayerTime {
  name: string;
  time: string; // "HH:MM" in Japan time
  arabic: string;
}

export interface DailyPrayerTimes {
  date: string;
  prayers: PrayerTime[];
}

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export const formatJapanTime = (date: Date): string =>
  timeFormatter.format(date);

/** Today's calendar date in Japan, as a Date at local noon (safe for adhan). */
const japanToday = (now: Date = new Date()): Date => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now); // YYYY-MM-DD
  const [y, m, d] = parts.split("-").map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
};

const calculate = (day: Date) => {
  const params = CalculationMethod.MuslimWorldLeague();
  params.madhab = Madhab.Shafi;
  return new AdhanPrayerTimes(
    new Coordinates(NAGASAKI.latitude, NAGASAKI.longitude),
    day,
    params
  );
};

/** Raw times for today in Japan (Date objects). */
export const getTodayAdhanTimes = (now: Date = new Date()) =>
  calculate(japanToday(now));

export const getPrayerTimes = (now: Date = new Date()): DailyPrayerTimes => {
  const t = getTodayAdhanTimes(now);
  const date = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(now);

  const prayers: PrayerTime[] = [
    { name: "Fajr", time: formatJapanTime(t.fajr), arabic: "الفجر" },
    { name: "Shuruq", time: formatJapanTime(t.sunrise), arabic: "الشروق" },
    { name: "Dhuhr", time: formatJapanTime(t.dhuhr), arabic: "الظهر" },
    { name: "Asr", time: formatJapanTime(t.asr), arabic: "العصر" },
    { name: "Maghrib", time: formatJapanTime(t.maghrib), arabic: "المغرب" },
    { name: "Isha", time: formatJapanTime(t.isha), arabic: "العشاء" },
  ];

  return { date, prayers };
};

/** The next prayer (Shuruq is skipped), using the real current time. */
export const getNextPrayer = (now: Date = new Date()): PrayerTime | null => {
  const t = getTodayAdhanTimes(now);
  const order: [string, string, Date][] = [
    ["Fajr", "الفجر", t.fajr],
    ["Dhuhr", "الظهر", t.dhuhr],
    ["Asr", "العصر", t.asr],
    ["Maghrib", "المغرب", t.maghrib],
    ["Isha", "العشاء", t.isha],
  ];
  const next = order.find(([, , time]) => time.getTime() > now.getTime());
  if (next) {
    return { name: next[0], arabic: next[1], time: formatJapanTime(next[2]) };
  }
  // After Isha: tomorrow's Fajr
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const tf = getTodayAdhanTimes(tomorrow).fajr;
  return { name: "Fajr", arabic: "الفجر", time: formatJapanTime(tf) };
};

/** Fajr opening window: from Fajr time for 30 minutes. */
export const getFajrOpening = (now: Date = new Date()) => {
  const fajr = getTodayAdhanTimes(now).fajr;
  const end = new Date(fajr.getTime() + 30 * 60 * 1000);
  return { start: formatJapanTime(fajr), end: formatJapanTime(end) };
};
