import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, MessageCircle, ShieldCheck, MapPin } from "lucide-react";
import { BRAND_WHATSAPP_URL } from "@/constants";

export const HeroBanner: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-brand-surface py-8 sm:py-16 lg:py-20 border-b border-gray-100">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-brand-accent-soft/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-amber-50 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Text & CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-gray-200 shadow-xs">
              <Sparkles className="w-4 h-4 text-brand-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                Exclusive Ladies Collection First
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-brand-primary leading-[1.15]">
              Timeless Elegance, <br className="hidden sm:inline" />
              Crafted in <span className="text-brand-accent italic font-serif">Nagurpur, Tangail</span>
            </h1>

            <p className="text-base sm:text-lg text-brand-muted max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Explore our premium Three Piece sets, festive Salwar Kameez, designer Kurtis, and authentic Tangail handloom sarees. Fast, friendly ordering directly via WhatsApp.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <Link
                to="/products?gender=women"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-accent text-white px-6 py-3.5 rounded-2xl font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-200 min-h-[46px]"
              >
                <span>Explore Ladies Fashion</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/category/three-piece"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-brand-surface text-brand-primary border border-gray-300 px-6 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200 min-h-[46px]"
              >
                <span>Three Piece Collection</span>
              </Link>

              <a
                href={BRAND_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white px-5 py-3.5 rounded-2xl font-semibold text-sm shadow-xs transition-all duration-200 min-h-[46px]"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Order</span>
              </a>
            </div>

            {/* Micro assurances */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-brand-muted border-t border-gray-200/60">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-accent shrink-0" />
                <span>Nagurpur, Tangail Store</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Cash on Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                <span>100% Tangail Heritage</span>
              </div>
            </div>
          </div>

          {/* Right Visual Image Cards (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Primary Image */}
              <div className="relative aspect-4/5 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
                  alt="CLASSIC OUTFIT Festive Ladies Collection"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-brand-accent px-2.5 py-1 rounded-md mb-1 inline-block">
                    Featured Arrival
                  </span>
                  <p className="font-serif text-lg font-bold">Royal Hand-Embroidered Three Piece</p>
                  <p className="text-xs text-neutral-200">From ৳2,250 • Limited Eid & Wedding Stock</p>
                </div>
              </div>

              {/* Floating Small Badge Card */}
              <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-accent-soft flex items-center justify-center text-brand-accent">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-900">Tangail Handloom</p>
                  <p className="text-[11px] text-brand-muted">Pure Combed Cotton</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
