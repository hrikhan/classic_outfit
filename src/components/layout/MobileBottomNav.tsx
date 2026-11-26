import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Grid, Search, MessageCircle, Phone } from "lucide-react";
import { BRAND_PHONE_DISPLAY, BRAND_WHATSAPP_URL } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";

interface MobileBottomNavProps {
  onOpenSearch: () => void;
  onOpenMenu: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  onOpenSearch,
  onOpenMenu,
}) => {
  const location = useLocation();
  const { t, language } = useLanguage();
  const isHome = location.pathname === "/";

  return (
    <nav aria-label="Mobile Navigation" className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 lg:hidden shadow-[0_-4px_12px_rgba(0,0,0,0.06)] pb-safe">
      <div className="grid grid-cols-5 h-14 items-center">
        {/* Home */}
        <Link
          to="/"
          className={`flex flex-col items-center justify-center h-full transition-colors ${
            isHome ? "text-brand-accent font-bold" : "text-gray-600 hover:text-brand-accent"
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">{t("home")}</span>
        </Link>

        {/* Categories Drawer Trigger */}
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Browse Categories"
          className="flex flex-col items-center justify-center h-full text-gray-600 hover:text-brand-accent transition-colors"
        >
          <Grid className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">{t("categories")}</span>
        </button>

        {/* Search Modal Trigger */}
        <button
          type="button"
          onClick={onOpenSearch}
          aria-label="Search outfits"
          className="flex flex-col items-center justify-center h-full text-gray-600 hover:text-brand-accent transition-colors"
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">{t("searchButton")}</span>
        </button>

        {/* WhatsApp Direct */}
        <a
          href={BRAND_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex flex-col items-center justify-center h-full text-emerald-600 font-semibold"
        >
          <div className="relative">
            <MessageCircle className="w-5 h-5 fill-current" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>
          <span className="text-[10px] mt-0.5 text-emerald-700 font-bold">
            {language === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}
          </span>
        </a>

        {/* Direct Call */}
        <a
          href="tel:8801779799197"
          aria-label={`Call ${BRAND_PHONE_DISPLAY}`}
          className="flex flex-col items-center justify-center h-full text-gray-600 hover:text-brand-accent transition-colors"
        >
          <Phone className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">{t("call")}</span>
        </a>
      </div>
    </nav>
  );
};
