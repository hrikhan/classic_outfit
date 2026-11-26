import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Sparkles } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { useLanguage } from "@/context/LanguageContext";

export const DesktopNavigation: React.FC = () => {
  const { t } = useLanguage();
  const { categories } = useCategories();
  const [ladiesOpen, setLadiesOpen] = useState(false);
  const [mensOpen, setMensOpen] = useState(false);
  const location = useLocation();

  const ladiesCategories = categories.filter((c) => c.gender === "women");
  const mensCategories = categories.filter((c) => c.gender === "men");

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
      <Link
        to="/"
        className={`px-3 py-2 text-sm font-medium transition-colors rounded-lg ${
          isActive("/") ? "text-brand-accent font-semibold" : "text-gray-700 hover:text-brand-accent"
        }`}
      >
        {t("home")}
      </Link>

      {/* Ladies Collection Menu with Dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setLadiesOpen(true)}
        onMouseLeave={() => setLadiesOpen(false)}
      >
        <Link
          to="/products?gender=women"
          className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded-lg ${
            isActive("/products") && location.search.includes("women")
              ? "text-brand-accent font-semibold"
              : "text-gray-700 hover:text-brand-accent"
          }`}
        >
          <span>{t("ladiesCollection")}</span>
          <span className="text-[10px] bg-brand-accent-soft text-brand-accent font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
            Primary
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              ladiesOpen ? "rotate-180 text-brand-accent" : "text-gray-400"
            }`}
          />
        </Link>

        {/* Dropdown Menu */}
        {ladiesOpen && (
          <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="px-4 pb-2 border-b border-gray-100 mb-1">
              <p className="text-xs font-semibold text-brand-accent uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> {t("ladiesCollection")}
              </p>
            </div>
            <div className="space-y-0.5 px-2">
              {ladiesCategories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  className="flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:text-brand-accent hover:bg-brand-surface rounded-xl transition-colors"
                >
                  <span className="font-medium">{cat.name}</span>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">
                    {cat.tagline || `${cat.itemCount} items`}
                  </span>
                </Link>
              ))}
              <div className="pt-2 mt-1 border-t border-gray-100">
                <Link
                  to="/products?gender=women"
                  className="block px-3 py-1.5 text-xs font-bold text-center text-brand-accent hover:underline"
                >
                  {t("seeAll")}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Direct link for Three Piece (Top priority) */}
      <Link
        to="/category/three-piece"
        className={`px-3 py-2 text-sm font-medium transition-colors rounded-lg ${
          location.pathname === "/category/three-piece"
            ? "text-brand-accent font-semibold"
            : "text-gray-700 hover:text-brand-accent"
        }`}
      >
        {t("threePiece")}
      </Link>

      <Link
        to="/category/saree"
        className={`px-3 py-2 text-sm font-medium transition-colors rounded-lg ${
          location.pathname === "/category/saree"
            ? "text-brand-accent font-semibold"
            : "text-gray-700 hover:text-brand-accent"
        }`}
      >
        {t("saree")}
      </Link>

      {/* Men's Collection Dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setMensOpen(true)}
        onMouseLeave={() => setMensOpen(false)}
      >
        <Link
          to="/products?gender=men"
          className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors rounded-lg ${
            isActive("/products") && location.search.includes("men")
              ? "text-brand-accent font-semibold"
              : "text-gray-700 hover:text-brand-accent"
          }`}
        >
          <span>{t("mensCollection")}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              mensOpen ? "rotate-180 text-brand-accent" : "text-gray-400"
            }`}
          />
        </Link>

        {mensOpen && (
          <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="px-4 pb-2 border-b border-gray-100 mb-1">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {t("mensCollection")}
              </p>
            </div>
            <div className="space-y-0.5 px-2">
              {mensCategories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/category/${cat.slug}`}
                  className="flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:text-brand-accent hover:bg-brand-surface rounded-xl transition-colors"
                >
                  <span className="font-medium">{cat.name}</span>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">
                    {cat.tagline || "Available"}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <Link
        to="/about"
        className={`px-3 py-2 text-sm font-medium transition-colors rounded-lg ${
          isActive("/about") ? "text-brand-accent font-semibold" : "text-gray-700 hover:text-brand-accent"
        }`}
      >
        {t("aboutUs")}
      </Link>

      <Link
        to="/contact"
        className={`px-3 py-2 text-sm font-medium transition-colors rounded-lg ${
          isActive("/contact") ? "text-brand-accent font-semibold" : "text-gray-700 hover:text-brand-accent"
        }`}
      >
        {t("contact")}
      </Link>
    </nav>
  );
};
