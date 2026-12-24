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

  // TODO: add the masjid's address and nearest tram stop / station
  address: { en: "", ja: "", id: "" },
  nearestStop: { en: "", ja: "", id: "" },
  /** Text searched on Google Maps for the embedded map (e.g. the Japanese address). */
  mapQuery: "",
};
