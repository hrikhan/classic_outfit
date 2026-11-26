import React from "react";
import { Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface LanguageSwitcherProps {
  className?: string;
  variant?: "header" | "compact" | "announcement";
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className = "",
  variant = "header",
}) => {
  const { language, setLanguage } = useLanguage();

  if (variant === "announcement") {
    return (
      <div className={`inline-flex items-center gap-1.5 bg-neutral-900 border border-neutral-700 px-2 py-0.5 rounded-full text-[11px] ${className}`}>
        <Globe className="w-3 h-3 text-amber-400" />
        <button
          type="button"
          onClick={() => setLanguage("en")}
          className={`px-1 rounded font-semibold transition-colors ${
            language === "en" ? "text-amber-400 font-bold" : "text-neutral-400 hover:text-white"
          }`}
        >
          EN
        </button>
        <span className="text-neutral-600">|</span>
        <button
          type="button"
          onClick={() => setLanguage("bn")}
          className={`px-1 rounded font-semibold transition-colors ${
            language === "bn" ? "text-amber-400 font-bold" : "text-neutral-400 hover:text-white"
          }`}
        >
          বাং
        </button>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center p-0.5 rounded-full border bg-brand-surface border-gray-200 shadow-2xs select-none ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-label="Switch to English"
        className={`px-2 py-1 rounded-full text-xs font-bold transition-all ${
          language === "en"
            ? "bg-brand-accent text-white shadow-xs"
            : "text-gray-600 hover:text-brand-accent"
        }`}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => setLanguage("bn")}
        aria-label="বাংলা ভাষায় পরিবর্তন করুন"
        className={`px-2 py-1 rounded-full text-xs font-bold transition-all ${
          language === "bn"
            ? "bg-brand-accent text-white shadow-xs font-bengali"
            : "text-gray-600 hover:text-brand-accent font-bengali"
        }`}
      >
        বাংলা
      </button>
    </div>
  );
};
