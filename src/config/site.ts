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

  // The street address can be added here later; the map then shows the masjid itself.
  address: {
    en: "Nagasaki City, near Nagasaki University Hospital",
    ja: "長崎市（長崎大学病院の近く）",
    id: "Kota Nagasaki, dekat Rumah Sakit Universitas Nagasaki",
  },
  nearestStop: {
    en: "Nearest tram stop: Daigaku-byoin (University Hospital). Contact us for the exact directions.",
    ja: "最寄りの電停：大学病院。詳しい行き方はお問い合わせください。",
    id: "Halte trem terdekat: Daigaku-byoin (Rumah Sakit Universitas). Hubungi kami untuk petunjuk arah yang tepat.",
  },
  /** Text searched on Google Maps for the embedded map (now the tram stop). */
  mapQuery: "大学病院電停 長崎",
};
