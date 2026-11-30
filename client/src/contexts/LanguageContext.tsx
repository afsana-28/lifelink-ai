import { createContext, useContext, useMemo, useState } from "react";

type LanguageContextValue = { lang: "EN" | "தமிழ்"; tamil: boolean; toggleLanguage: () => void };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<"EN" | "தமிழ்">(() => (localStorage.getItem("lifelink-language") as "EN" | "தமிழ்") || "EN");
  const toggleLanguage = () => setLang(current => { const next = current === "EN" ? "தமிழ்" : "EN"; localStorage.setItem("lifelink-language", next); return next; });
  const value = useMemo(() => ({ lang, tamil: lang === "தமிழ்", toggleLanguage }), [lang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() { const context = useContext(LanguageContext); if (!context) throw new Error("useLanguage must be used inside LanguageProvider"); return context; }
