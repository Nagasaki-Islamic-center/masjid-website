import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { translations, Lang, TranslationKey } from "./translations";
import { phrases } from "./phrases";

export type Localized = { en: string; ja?: string; id?: string; ar?: string; bn?: string };

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
  /** Pick the current language from an inline {en, ja, id} object (falls back to English). */
  tx: (text: Localized) => string;
  /** Translate fixed English text from the phrase list (unknown text stays as it is). */
  tr: <T>(text: T) => T;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "nic-language";

const initialLang = (): Lang => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ja" || saved === "id" || saved === "ar" || saved === "bn") return saved;
  } catch {
    /* storage unavailable */
  }
  const browser =
    typeof navigator !== "undefined" ? navigator.language?.toLowerCase() ?? "" : "";
  if (browser.startsWith("ja")) return "ja";
  if (browser.startsWith("id") || browser.startsWith("in")) return "id";
  if (browser.startsWith("ar")) return "ar";
  if (browser.startsWith("bn")) return "bn";
  return "en";
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
  };

  const t = (key: TranslationKey) =>
    translations[lang][key] ?? translations.en[key] ?? key;

  const tx = (text: Localized) => text[lang] || text.en;
  const tr = <T,>(text: T): T => {
    if (lang === "en" || typeof text !== "string") return text;
    const entry = phrases[text.trim()];
    return ((entry as Record<string, string | undefined> | undefined)?.[lang] ?? text) as T;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, tx, tr }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
};
