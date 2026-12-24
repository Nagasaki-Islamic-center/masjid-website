import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { TranslationKey } from "@/i18n/translations";

const TITLES: Record<string, TranslationKey> = {
  "/about": "nav.about",
  "/islam-and-peace": "nav.peace",
  "/learn-about-islam": "nav.learn",
  "/prayer-times": "nav.prayerTimes",
  "/khutba": "nav.khutba",
  "/events": "nav.events",
  "/visit": "nav.visit",
  "/gallery": "nav.gallery",
  "/resources": "nav.resources",
  "/donations": "nav.donations",
  "/contact": "nav.contact",
};

/** Sets the browser tab title for each page, in the chosen language. */
const PageTitle = () => {
  const { pathname } = useLocation();
  const { t, lang } = useLanguage();

  useEffect(() => {
    const site = lang === "ja" ? "長崎イスラミックセンター" : lang === "ar" ? "المركز الإسلامي في ناغاساكي" : "Nagasaki Islamic Center";
    const key = TITLES[pathname];
    document.title = key ? `${t(key)} | ${site}` : `${site}`;
  }, [pathname, lang, t]);

  return null;
};

export default PageTitle;
