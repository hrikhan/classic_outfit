import React, { useState, useEffect } from "react";
import { Phone, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { BRAND_PHONE_DISPLAY, BRAND_LOCATION } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";

export const AnnouncementBar: React.FC = () => {
  const { t, language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  const messages: readonly string[] = t("announcements") || [];

  useEffect(() => {
    if (!messages.length) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [messages.length]);

  const handlePrev = () => {
    if (!messages.length) return;
    setCurrentIndex((prev) => (prev - 1 + messages.length) % messages.length);
  };

  const handleNext = () => {
    if (!messages.length) return;
    setCurrentIndex((prev) => (prev + 1) % messages.length);
  };

  return (
    <aside
      aria-label="Announcement"
      className="bg-brand-primary text-white text-[11px] sm:text-xs py-1.5 px-2.5 sm:px-4 border-b border-neutral-800 select-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Left: Location (Desktop) */}
        <div className="hidden lg:flex items-center gap-1.5 text-neutral-300 shrink-0">
          <MapPin className="w-3.5 h-3.5 text-brand-accent-soft" />
          <span>{language === "bn" ? "নাগরপুর, টাঙ্গাইল" : BRAND_LOCATION}</span>
        </div>

        {/* Center: Dynamic Announcement */}
        <div className="flex-1 flex items-center justify-start sm:justify-center gap-1 sm:gap-2 overflow-hidden min-w-0">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous announcement"
            className="p-0.5 hover:text-brand-accent-soft transition-colors text-neutral-400 hidden sm:block shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <div className="text-left sm:text-center font-medium tracking-wide px-0.5 truncate text-[11px] sm:text-xs">
            {messages[currentIndex] || messages[0]}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next announcement"
            className="p-0.5 hover:text-brand-accent-soft transition-colors text-neutral-400 hidden sm:block shrink-0"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right: Phone (md+) + Bangla/English Switcher (all viewports) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden md:flex items-center gap-1.5 text-neutral-300">
            <Phone className="w-3 h-3 text-emerald-400" />
            <a
              href="tel:8801779799197"
              className="font-semibold text-white hover:text-emerald-400 transition-colors text-[11px]"
            >
              {BRAND_PHONE_DISPLAY}
            </a>
          </div>

          <LanguageSwitcher variant="announcement" />
        </div>
      </div>
    </aside>
  );
};
