import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, Search, MessageCircle, LogIn, User, ShieldCheck, ShoppingBag } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";
import { SearchBar } from "./SearchBar";
import { MobileBottomNav } from "./MobileBottomNav";
import { BRAND_WHATSAPP_URL } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";
import { authService } from "@/services/authService";
import type { AuthUser } from "@/types";

export const Header: React.FC = () => {
  const { t } = useLanguage();
  const { itemCount, setDrawerOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let active = true;
    authService
      .getSessionUser()
      .then((sessionUser) => {
        if (active) setUser(sessionUser);
      })
      .catch(() => {});

    const unsubscribe = authService.onAuthStateChange((nextUser) => {
      if (active) setUser(nextUser);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const isAdmin = user?.role === "admin";
  const accountLink = isAdmin ? "/admin" : user ? "/account" : "/login";
  const accountLabel = isAdmin ? t("admin") : user ? t("account") : t("login");

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b border-gray-100 ${
          isScrolled ? "shadow-xs" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8">
          {/* Overlap-proof 3-zone grid below lg, clean flex on lg+ */}
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] lg:flex lg:items-center lg:justify-between h-14 sm:h-16 gap-1.5 sm:gap-3">
            {/* Left: Mobile Menu & Search OR Desktop Logo */}
            <div className="flex items-center lg:hidden shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="w-9 h-9 sm:w-10 sm:h-10 text-gray-700 hover:text-brand-accent rounded-xl hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search outfits"
                className="w-9 h-9 sm:w-10 sm:h-10 text-gray-700 hover:text-brand-accent rounded-xl hover:bg-gray-100 flex items-center justify-center transition-colors"
              >
                <Search className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="hidden lg:flex items-center shrink-0">
              <BrandLogo size="md" />
            </div>

            {/* Center: Mobile Centered Logo OR Desktop Navigation */}
            <div className="flex justify-center items-center lg:hidden min-w-0 overflow-hidden px-1">
              <BrandLogo size="sm" />
            </div>

            <div className="hidden lg:flex items-center justify-center flex-1 min-w-0 px-2">
              <DesktopNavigation />
            </div>

            {/* Right Controls */}
            <div className="flex items-center justify-end shrink-0 gap-1 sm:gap-2">
              {/* Compact Search on lg (1024-1279px) */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search catalog"
                className="hidden lg:flex xl:hidden items-center justify-center w-9 h-9 text-gray-600 hover:text-brand-accent bg-brand-surface hover:bg-gray-100 border border-gray-200 rounded-full transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Full Search Pill on xl+ */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search catalog"
                className="hidden xl:flex items-center gap-2 text-xs text-gray-500 hover:text-brand-accent bg-brand-surface hover:bg-gray-100 border border-gray-200 px-3 py-1.5 rounded-full transition-all"
              >
                <Search className="w-3.5 h-3.5 text-gray-400" />
                <span>{t("searchButton")}</span>
              </button>

              {/* Cart Drawer Trigger */}
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label={t("cart")}
                className="relative inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:px-3 sm:py-1.5 rounded-full text-xs font-semibold border border-gray-200 bg-brand-surface hover:border-brand-accent hover:text-brand-accent text-gray-800 transition-colors shrink-0"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                <span className="hidden md:inline">{t("cart")}</span>
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 sm:static min-w-[18px] h-[18px] px-1 rounded-full bg-brand-accent text-white text-[10px] font-bold flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>

              {/* Unified Login / Customer Account (Admin button only visible after admin login) */}
              <Link
                to={accountLink}
                aria-label={accountLabel}
                className={`inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:px-3 sm:py-1.5 rounded-full text-xs font-semibold border transition-colors shrink-0 ${
                  isAdmin
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                    : user
                      ? "bg-brand-accent-soft border-brand-accent/30 text-brand-accent"
                      : "bg-brand-surface border-gray-200 text-gray-800 hover:border-brand-accent hover:text-brand-accent"
                }`}
              >
                {isAdmin ? (
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                ) : user ? (
                  <User className="w-4 h-4 shrink-0" />
                ) : (
                  <LogIn className="w-4 h-4 shrink-0" />
                )}
                <span className="hidden sm:inline">{accountLabel}</span>
              </Link>

              {/* WhatsApp Button (sm+ in top bar; <sm uses bottom thumb nav so header never overlaps) */}
              <a
                href={BRAND_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on WhatsApp"
                className="hidden sm:inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20BA5A] text-white px-3 py-1.5 rounded-full font-bold transition-colors min-h-[36px] shrink-0"
              >
                <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                <span className="hidden xl:inline text-xs">{t("whatsappOrder")}</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <MobileBottomNav
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMenu={() => setMobileMenuOpen(true)}
      />
    </>
  );
};
