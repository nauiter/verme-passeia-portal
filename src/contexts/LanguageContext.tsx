import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from "react";

type Language = "pt" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Lazy import translations to keep context lean
let translations: Record<string, Record<string, string>> | null = null;
const getTranslations = async () => {
  if (!translations) {
    const mod = await import("@/i18n/translations");
    translations = mod.translations;
  }
  return translations;
};

// Synchronous fallback — loaded on first render
import { translations as syncTranslations } from "@/i18n/translations";

const detectLanguage = (): Language => {
  const saved = localStorage.getItem("preferredLanguage");
  if (saved === "pt" || saved === "en") return saved;
  const browserLang = navigator.language || "";
  return browserLang.startsWith("en") ? "en" : "pt";
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(detectLanguage);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("preferredLanguage", lang);
  }, []);

  const t = useCallback(
    (key: string): string => {
      return syncTranslations[language]?.[key] || syncTranslations["pt"]?.[key] || key;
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
