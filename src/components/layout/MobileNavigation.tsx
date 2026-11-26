import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { X, ChevronRight, Phone, MessageCircle, MapPin, Sparkles, ChevronDown } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { BrandLogo } from "@/components/common/BrandLogo";
import { BRAND_PHONE_DISPLAY, BRAND_WHATSAPP_URL, BRAND_LOCATION } from "@/constants";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({ isOpen, onClose }) => {
  const { categories } = useCategories();
  const [ladiesExpanded, setLadiesExpanded] = useState(true);
  const [mensExpanded, setMensExpanded] = useState(false);
  const location = useLocation();

  const ladiesCategories = categories.filter((c) => c.gender === "women");
  const mensCategories = categories.filter((c) => c.gender === "men");

  if (!isOpen) return null;

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 w-[85%] max-w-sm bg-white shadow-2xl flex flex-col z-50 animate-in slide-in-from-left duration-300">
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-3.5 border-b border-gray-100 bg-brand-surface">
          <BrandLogo size="sm" />
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="p-2 text-gray-500 hover:text-brand-accent rounded-full hover:bg-gray-200/50 min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Navigation Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Main Links */}
          <div className="space-y-1">
            <Link
              to="/"
              onClick={handleLinkClick}
              className={`flex items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold transition-colors min-h-[44px] ${
                location.pathname === "/" ? "bg-brand-accent-soft text-brand-accent" : "text-gray-800 hover:bg-gray-50"
              }`}
            >
              <span>Home</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </Link>

            <Link
              to="/products"
              onClick={handleLinkClick}
              className={`flex items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold transition-colors min-h-[44px] ${
                location.pathname === "/products" && !location.search
                  ? "bg-brand-accent-soft text-brand-accent"
                  : "text-gray-800 hover:bg-gray-50"
              }`}
            >
              <span>All Collections</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </Link>
          </div>

          {/* Ladies Category Accordion (Top Priority) */}
          <div className="border border-brand-accent/20 rounded-2xl p-2 bg-brand-accent-soft/30">
            <button
              onClick={() => setLadiesExpanded(!ladiesExpanded)}
              className="w-full flex items-center justify-between px-2 py-2.5 text-sm font-bold text-brand-accent min-h-[44px]"
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Ladies Collection (Primary)
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  ladiesExpanded ? "rotate-180" : ""
                }`}
              />
            </button>

            {ladiesExpanded && (
              <div className="mt-1 space-y-1 pl-2 border-l-2 border-brand-accent/20 ml-2">
                {ladiesCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.slug}`}
                    onClick={handleLinkClick}
                    className="flex items-center justify-between px-3 py-2.5 text-xs font-medium text-gray-700 hover:text-brand-accent rounded-lg min-h-[44px]"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-brand-accent bg-white px-2 py-0.5 rounded-full border border-brand-accent/20">
                      {cat.tagline || "Shop"}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Men's Category Accordion */}
          <div className="border border-gray-200 rounded-2xl p-2">
            <button
              onClick={() => setMensExpanded(!mensExpanded)}
              className="w-full flex items-center justify-between px-2 py-2.5 text-sm font-bold text-gray-800 min-h-[44px]"
            >
              <span>Men's Collection</span>
              <ChevronDown
                className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                  mensExpanded ? "rotate-180" : ""
                }`}
              />
            </button>

            {mensExpanded && (
              <div className="mt-1 space-y-1 pl-2 border-l-2 border-gray-200 ml-2">
                {mensCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.slug}`}
                    onClick={handleLinkClick}
                    className="flex items-center justify-between px-3 py-2.5 text-xs font-medium text-gray-700 hover:text-brand-accent rounded-lg min-h-[44px]"
                  >
                    <span>{cat.name}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Static Pages */}
          <div className="space-y-1 pt-2 border-t border-gray-100">
            <Link
              to="/about"
              onClick={handleLinkClick}
              className="block px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-brand-accent rounded-lg min-h-[44px] flex items-center"
            >
              About Our Store
            </Link>
            <Link
              to="/track-order"
              onClick={handleLinkClick}
              className="px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-brand-accent rounded-lg min-h-[44px] flex items-center"
            >
              Track Order
            </Link>
            <Link
              to="/login"
              onClick={handleLinkClick}
              className="px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-brand-accent rounded-lg min-h-[44px] flex items-center"
            >
              Login / My Orders
            </Link>
            <Link
              to="/contact"
              onClick={handleLinkClick}
              className="px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-brand-accent rounded-lg min-h-[44px] flex items-center"
            >
              Contact & Store Location
            </Link>
          </div>
        </div>

        {/* Drawer Footer Contact Bar */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 space-y-2.5">
          <div className="flex items-center gap-2 text-xs text-brand-muted">
            <MapPin className="w-3.5 h-3.5 text-brand-accent shrink-0" />
            <span className="truncate">{BRAND_LOCATION}</span>
          </div>

          <a
            href={BRAND_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20BA5A] text-white py-3 px-4 rounded-xl font-semibold text-xs transition-colors min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Order via WhatsApp ({BRAND_PHONE_DISPLAY})</span>
          </a>

          <a
            href={`tel:8801779799197`}
            className="flex items-center justify-center gap-2 w-full bg-white border border-gray-300 text-gray-700 py-2.5 px-4 rounded-xl font-medium text-xs hover:bg-gray-100 transition-colors min-h-[44px]"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call: {BRAND_PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
