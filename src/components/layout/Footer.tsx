import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, MessageCircle, Heart, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  BRAND_PHONE_DISPLAY,
  BRAND_WHATSAPP_URL,
  BRAND_EMAIL,
  BRAND_FULL_ADDRESS,
  BRAND_LOCATION,
} from "@/constants";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111111] text-white pt-12 sm:pt-16 pb-24 lg:pb-8 border-t border-neutral-800">
      {/* Trust Badges Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mb-12 border-b border-neutral-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-center gap-3.5 bg-neutral-900/50 p-4 rounded-2xl border border-neutral-800">
            <div className="w-10 h-10 rounded-xl bg-brand-accent/20 flex items-center justify-center text-brand-accent-soft shrink-0">
              <ShieldCheck className="w-5 h-5 text-brand-accent-soft" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">100% Authentic Quality</h4>
              <p className="text-xs text-neutral-400">Authentic Tangail fabrics & embroidery</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-neutral-900/50 p-4 rounded-2xl border border-neutral-800">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Instant WhatsApp Order</h4>
              <p className="text-xs text-neutral-400">Direct assistance & order confirmation</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-neutral-900/50 p-4 rounded-2xl border border-neutral-800">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Nationwide Delivery</h4>
              <p className="text-xs text-neutral-400">Fast delivery in Tangail & all districts</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-neutral-900/50 p-4 rounded-2xl border border-neutral-800">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Checking on Delivery</h4>
              <p className="text-xs text-neutral-400">Inspect fabric before accepting parcel</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Column 1 & 2: Brand Information */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo size="md" inverted={true} />
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              {BRAND_TAGLINE}. Located in the heart of Nagurpur, Tangail, bringing authentic handloom sarees, designer three pieces, kurtis, and traditional men's wear directly to your doorstep.
            </p>

            <div className="space-y-2.5 pt-2">
              <div className="flex items-start gap-2.5 text-xs text-neutral-300">
                <MapPin className="w-4 h-4 text-brand-accent-soft shrink-0 mt-0.5" />
                <span>{BRAND_FULL_ADDRESS}</span>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                <Phone className="w-4 h-4 text-brand-accent-soft shrink-0" />
                <a href="tel:8801779799197" className="hover:text-white transition-colors">
                  {BRAND_PHONE_DISPLAY}
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={BRAND_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                >
                  WhatsApp: {BRAND_PHONE_DISPLAY}
                </a>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-neutral-300">
                <Mail className="w-4 h-4 text-brand-accent-soft shrink-0" />
                <a href={`mailto:${BRAND_EMAIL}`} className="hover:text-white transition-colors">
                  {BRAND_EMAIL}
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Ladies Categories (Prioritized) */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Ladies Fashion
            </h3>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link to="/category/three-piece" className="hover:text-white transition-colors">
                  Three Piece Collection
                </Link>
              </li>
              <li>
                <Link to="/category/salwar-kameez" className="hover:text-white transition-colors">
                  Salwar Kameez
                </Link>
              </li>
              <li>
                <Link to="/category/kurti" className="hover:text-white transition-colors">
                  Kurti & Tunics
                </Link>
              </li>
              <li>
                <Link to="/category/saree" className="hover:text-white transition-colors">
                  Tangail Saree & Jamdani
                </Link>
              </li>
              <li>
                <Link to="/category/one-piece" className="hover:text-white transition-colors">
                  One Piece Gowns
                </Link>
              </li>
              <li>
                <Link to="/category/casual-wear" className="hover:text-white transition-colors">
                  Ladies Casual Wear
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Men's Wear & Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Men's Wear
            </h3>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <Link to="/category/lungi" className="hover:text-white transition-colors">
                  Tangail Cotton Lungi
                </Link>
              </li>
              <li>
                <Link to="/category/shirt" className="hover:text-white transition-colors">
                  Executive Formal Shirts
                </Link>
              </li>
              <li>
                <Link to="/category/formal-pant" className="hover:text-white transition-colors">
                  Formal Pants & Trousers
                </Link>
              </li>
              <li>
                <Link to="/products?gender=men" className="hover:text-white transition-colors">
                  All Men's Collection
                </Link>
              </li>
            </ul>

            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mt-6 mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About CLASSIC OUTFIT
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Store Contact & Map
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Admin Panel
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Store Hours & Direct Order Box */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Store & WhatsApp Support
            </h3>
            <div className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 space-y-2 text-xs text-neutral-300">
              <p className="font-semibold text-white">Opening Hours:</p>
              <p>Saturday – Thursday: 9:00 AM – 10:00 PM</p>
              <p>Friday: 2:30 PM – 10:00 PM</p>
              <p className="text-brand-accent-soft pt-1 font-medium">
                Online WhatsApp ordering active 24/7
              </p>
            </div>

            <a
              href={BRAND_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20BA5A] text-white py-2.5 px-4 rounded-xl font-semibold text-xs transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Copyright & Location Statement */}
        <div className="pt-10 mt-10 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} {BRAND_NAME} — {BRAND_LOCATION}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-current" /> for Bangladeshi fashion lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};
