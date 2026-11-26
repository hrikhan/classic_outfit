import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, MessageCircle, ArrowRight } from "lucide-react";
import { BRAND_PHONE_DISPLAY, BRAND_WHATSAPP_URL } from "@/constants";

export const PromoBanner: React.FC = () => {
  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-linear-to-r from-[#8B3A4A] to-[#602330] text-white shadow-xl">
          {/* Subtle background art elements */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 -mb-12 w-48 h-48 rounded-full bg-black/15 blur-xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-6 sm:p-10 lg:p-12 relative z-10">
            {/* Text details */}
            <div className="md:col-span-8 space-y-3 sm:space-y-4 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-neutral-100">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Special Festive & Wedding Offer</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-4xl font-bold leading-tight">
                Authentic Tangail Handloom Sarees & Premium Three Piece Sets
              </h3>

              <p className="text-sm sm:text-base text-neutral-200 max-w-xl">
                Get up to 20% off on selected handloom Jamdani sarees and party-wear three pieces. Order directly via WhatsApp for instant confirmation and parcel tracking.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 pt-2">
                <Link
                  to="/category/three-piece"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-brand-accent hover:bg-neutral-100 font-bold px-5 py-3 rounded-xl text-sm transition-colors min-h-[44px]"
                >
                  <span>Shop Three Piece</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={BRAND_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold px-5 py-3 rounded-xl text-sm transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>WhatsApp: {BRAND_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>

            {/* Visual Callout */}
            <div className="md:col-span-4 flex justify-center md:justify-end">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl text-center max-w-xs w-full">
                <p className="text-xs uppercase tracking-widest text-neutral-300">Fast Shipping</p>
                <p className="font-serif text-2xl sm:text-3xl font-bold my-1 text-amber-300">
                  Nagurpur & Tangail
                </p>
                <p className="text-xs text-neutral-200">
                  Same-day or next-day delivery in local areas; 2-3 days nationwide delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
