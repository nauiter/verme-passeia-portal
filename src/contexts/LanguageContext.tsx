import { createContext, useContext, useState, ReactNode, useCallback } from "react";
import { translations } from "@/i18n/translations";

export type Language = "pt" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Idioma: ?lang=en na URL tem prioridade (endereço próprio para o Google);
// sem parâmetro, usa a preferência salva; padrão é português.
const detectLanguage = (): Language => {
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "en" || param === "pt") return param;
  const saved = localStorage.getItem("preferredLanguage");
  if (saved === "pt" || saved === "en") return saved;
  return "pt";
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(detectLanguage);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("preferredLanguage", lang);
    const url = new URL(window.location.href);
    if (lang === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    window.history.replaceState(window.history.state, "", url.toString());
  }, []);

  const t = useCallback(
    (key: string): string => {
      return translations[language]?.[key] || translations["pt"]?.[key] || key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
