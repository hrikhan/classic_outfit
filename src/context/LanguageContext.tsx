import React, { createContext, useContext, useState, useEffect } from "react";
import type { Language } from "@/data/translations";
import { TRANSLATIONS, toBengaliNumber } from "@/data/translations";
import { CURRENCY_SYMBOL } from "@/constants";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: <K extends keyof typeof TRANSLATIONS.en>(key: K) => (typeof TRANSLATIONS.en)[K];
  formatCurrency: (amount: number) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("classic_outfit_lang") as Language | null;
      if (saved === "en" || saved === "bn") return saved;
    }
    return "bn"; // Default to Bangla for authentic local experience or selectable
  });

  useEffect(() => {
    localStorage.setItem("classic_outfit_lang", language);
    if (language === "bn") {
      document.documentElement.lang = "bn";
      document.body.classList.add("font-bengali");
    } else {
      document.documentElement.lang = "en";
      document.body.classList.remove("font-bengali");
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === "en" ? "bn" : "en"));
  };

  const t = <K extends keyof typeof TRANSLATIONS.en>(key: K): (typeof TRANSLATIONS.en)[K] => {
    return (TRANSLATIONS[language][key] ?? TRANSLATIONS.en[key]) as (typeof TRANSLATIONS.en)[K];
  };

  const formatCurrency = (amount: number): string => {
    const formattedNum = amount.toLocaleString("en-BD");
    if (language === "bn") {
      return `${CURRENCY_SYMBOL}${toBengaliNumber(formattedNum)}`;
    }
    return `${CURRENCY_SYMBOL}${formattedNum}`;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        formatCurrency,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
