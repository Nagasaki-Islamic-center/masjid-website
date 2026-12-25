/*
 * Basic facts about the masjid, used across the site.
 * Fill in `address` and `nearestStop` and the Visit page shows them with a map.
 * Leave them empty ("") and the page asks visitors to contact us for directions.
 */
export const site = {
  name: "Nagasaki Islamic Center",
  email: "nagasakiislamiccenter@gmail.com",
  facebookPage: "https://www.facebook.com/profile.php?id=61598031383115",
  facebookGroup: "https://www.facebook.com/groups/1406226049644745",
  instagram: "https://www.instagram.com/nagasakiislamiccenter/",
  url: "https://nagasakiislamiccenter.com",

  address: {
    en: "7-9 Kawaguchi-machi, Nagasaki 852-8108", bn: "7-9 Kawaguchi-machi, Nagasaki 852-8108, জাপান",
    ja: "〒852-8108 長崎県長崎市川口町7-9",
    id: "7-9 Kawaguchi-machi, Nagasaki 852-8108",
    ar: "7-9 كاواغوتشي-ماتشي، ناغاساكي 852-8108",
  },
  nearestStop: {
    en: "Nearest tram stop: Daigaku-byoin (University Hospital)", bn: "নিকটতম ট্রাম স্টপ: দাইগাকু-বিয়োইন (বিশ্ববিদ্যালয় হাসপাতাল)",
    ja: "最寄りの電停：大学病院",
    id: "Halte trem terdekat: Daigaku-byoin (Rumah Sakit Universitas)",
    ar: "أقرب محطة ترام: دايغاكو-بيوئين (مستشفى الجامعة)",
  },
  /** Exact position of the masjid (from its Google Maps listing). */
  location: { latitude: 32.7685658, longitude: 129.8629823 },
  /** Embedded map on the Visit page. */
  mapEmbed: "https://www.google.com/maps?q=32.7685658,129.8629823&z=17&output=embed",
  /** Opens the masjid's place in Google Maps (directions, photos, reviews). */
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Nagasaki%20masjid&query_place_id=ChIJLzYSWwCtajURUZCvFpuBUM4",
};
