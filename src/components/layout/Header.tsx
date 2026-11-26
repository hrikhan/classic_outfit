import React, { useState, useEffect } from "react";
import { Menu, Search, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";
import { SearchBar } from "./SearchBar";
import { MobileBottomNav } from "./MobileBottomNav";
import { BRAND_WHATSAPP_URL, BRAND_PHONE_DISPLAY } from "@/constants";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b border-gray-100 ${
          isScrolled ? "shadow-xs" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-2.5 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-18 gap-2">
            {/* --- LEFT SECTION --- */}
            {/* Mobile / Tablet Menu & Search controls */}
            <div className="flex items-center lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="p-1.5 sm:p-2 text-gray-700 hover:text-brand-accent rounded-xl hover:bg-gray-100 min-h-[40px] min-w-[40px] flex items-center justify-center transition-colors"
              >
                <Menu className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search outfits"
                className="p-1.5 sm:p-2 text-gray-700 hover:text-brand-accent rounded-xl hover:bg-gray-100 min-h-[40px] min-w-[40px] flex items-center justify-center transition-colors"
              >
                <Search className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              </button>
            </div>

            {/* Desktop Brand Logo on Left */}
            <div className="hidden lg:flex items-center shrink-0">
              <BrandLogo size="md" />
            </div>

            {/* --- CENTER SECTION --- */}
            {/* Mobile / Tablet Centered Logo */}
            <div className="flex-1 flex justify-center items-center lg:hidden min-w-0 px-1">
              <BrandLogo size="sm" />
            </div>

            {/* Desktop Center Navigation */}
            <div className="hidden lg:flex items-center justify-center flex-1 px-4">
              <DesktopNavigation />
            </div>

            {/* --- RIGHT SECTION --- */}
            <div className="flex items-center justify-end shrink-0 gap-1.5 sm:gap-2">
              {/* Desktop Search Button */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search catalog"
                className="hidden xl:flex items-center gap-2 text-xs text-gray-500 hover:text-brand-accent bg-brand-surface hover:bg-gray-100 border border-gray-200 px-3 py-1.5 rounded-full transition-all"
              >
                <Search className="w-3.5 h-3.5 text-gray-400" />
                <span>Search...</span>
                <kbd className="bg-white text-gray-400 text-[10px] px-1.5 py-0.5 rounded border border-gray-200">
                  /
                </kbd>
              </button>

              {/* Language Switcher at Header Top Right (sm+ only; mobile uses AnnouncementBar switcher) */}
              <LanguageSwitcher className="hidden sm:inline-flex" />

              {/* Responsive WhatsApp Button */}
              <a
                href={BRAND_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on WhatsApp"
                className="flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20BA5A] text-white px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full font-bold transition-all shadow-2xs hover:shadow-xs active:scale-95 min-h-[40px] shrink-0"
              >
                <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                <span className="hidden md:inline text-xs">
                  WhatsApp: {BRAND_PHONE_DISPLAY}
                </span>
                <span className="hidden sm:inline md:hidden text-xs">
                  WhatsApp
                </span>
                <span className="sm:hidden text-[11px]">
                  Order
                </span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Search Bar Modal */}
      <SearchBar
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      {/* Mobile Native App Bottom Navigation */}
      <MobileBottomNav
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMenu={() => setMobileMenuOpen(true)}
      />
    </>
  );
};
