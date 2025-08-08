import { createContext, useContext, useMemo, useState, ReactNode } from "react";

export type Language = "en" | "am";

type Dictionary = Record<string, Record<Language, string>>;

const dictionary: Dictionary = {
  nav_home: { en: "Home", am: "መነሻ" },
  nav_about: { en: "About", am: "ስለ እኛ" },
  nav_services: { en: "Services", am: "አገልግሎቶች" },
  nav_blog: { en: "Blog", am: "ብሎግ" },
  nav_reviews: { en: "Reviews", am: "አስተያየቶች" },
  nav_faq: { en: "FAQ", am: "ጥያቄዎች" },
  nav_contact: { en: "Contact", am: "አግኙን" },
  nav_shop: { en: "Shop", am: "መሸጫ" },
  nav_portal: { en: "Portal", am: "ፖርታል" },
  cta_book_now: { en: "Book Now", am: "አሁን ይያዙ" },
  hero_title: { en: "Relieve Stress & Improve Health with Professional Foot Reflexology", am: "በባለሙያ የእግር ሪፍሌክሶሎጂ ጭንቀትን ያስወግዱ እና ጤናን ያበረክቱ" },
  hero_learn_more: { en: "Learn More", am: "የበለጠ ይማሩ" },
};

interface I18nContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof typeof dictionary) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>((localStorage.getItem("lang") as Language) || "en");

  const t = (key: keyof typeof dictionary) => dictionary[key][lang] || dictionary[key].en;

  const value = useMemo(() => ({ lang, setLang: (l: Language) => { localStorage.setItem("lang", l); setLang(l); }, t }), [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
} 