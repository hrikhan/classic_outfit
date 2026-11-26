import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Sparkles, Heart, ShieldCheck, ArrowRight, MessageCircle } from "lucide-react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BRAND_NAME, BRAND_LOCATION, BRAND_WHATSAPP_URL, BRAND_PHONE_DISPLAY } from "@/constants";

export const AboutPage: React.FC = () => {
  const breadcrumbs = [
    { label: "About Us" },
  ];

  return (
    <div className="py-6 sm:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={breadcrumbs} />

        {/* Hero Story Banner */}
        <div className="mt-4 mb-16 relative rounded-3xl overflow-hidden bg-brand-surface border border-gray-200 p-8 sm:p-12 lg:p-16">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-accent bg-brand-accent-soft px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-3.5 h-3.5" /> Tangail Craftsmanship & Modern Style
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-brand-primary leading-tight">
              About {BRAND_NAME}
            </h1>
            <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
              Rooted in the renowned handloom heartland of <strong>{BRAND_LOCATION}</strong>, CLASSIC OUTFIT was created with a singular focus: to make genuine Bangladeshi elegance, artisan handloom textiles, and breathtaking ladies fashion accessible without middlemen or inflated markups.
            </p>
          </div>
        </div>

        {/* The Heritage & Vision Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary">
              Why Ladies Fashion Comes First
            </h2>
            <p>
              At CLASSIC OUTFIT, women’s attire is our core passion. Bangladeshi ladies have an exquisite eye for delicate zari, comfortable voile cottons, flowing dupattas, and graceful silhouettes.
            </p>
            <p>
              We curate exclusive <strong>Three Piece sets</strong>, lightweight <strong>Kurtis</strong>, festive <strong>Salwar Kameez</strong>, and celebrated <strong>Tangail Jamdani Sarees</strong> crafted by master weavers right here in Tangail. Every single piece is hand-selected to ensure color-fastness, supreme stitch durability, and breathability for our local climate.
            </p>
            <p>
              Simultaneously, we maintain a dedicated men’s line celebrating traditional <strong>Tangail Handloom Lungis</strong>, crisp Egyptian cotton formal shirts, and versatile formal trousers.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-4/3 rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <img
                src="/images/banner_tangail_saree_clean.jpg"
                alt="Tangail handloom weaving and ladies three piece collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Pillars / Values Grid */}
        <div className="bg-brand-surface rounded-3xl p-8 sm:p-12 border border-gray-100 mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary">
              Our Core Principles
            </h3>
            <p className="text-sm text-brand-muted mt-2">
              Everything we do is guided by honesty, quality, and respect for our customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-brand-accent-soft text-brand-accent flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="font-semibold text-base text-gray-900 mb-2">Authentic Tangail Heritage</h4>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                Direct partnerships with artisan weaving clusters in Tangail ensures authenticity, fair pricing, and heritage preservation.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <Heart className="w-5 h-5" />
              </div>
              <h4 className="font-semibold text-base text-gray-900 mb-2">Customer First Always</h4>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                We believe in human-to-human shopping. Talk with our real team in Nagurpur over WhatsApp or phone anytime.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-semibold text-base text-gray-900 mb-2">Honest Pricing</h4>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                No hidden costs or deceptive imagery. What you see on our website is exactly what arrives in your parcel.
              </p>
            </div>
          </div>
        </div>

        {/* Visit & Connect CTA */}
        <div className="text-center bg-linear-to-r from-brand-primary to-neutral-900 text-white rounded-3xl p-8 sm:p-12 space-y-4">
          <div className="flex items-center justify-center gap-1 text-xs text-brand-accent-soft font-semibold">
            <MapPin className="w-4 h-4" />
            <span>Showroom: Nagurpur, Tangail, Bangladesh</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-4xl font-bold">
            Experience CLASSIC OUTFIT Today
          </h3>
          <p className="text-sm sm:text-base text-neutral-300 max-w-xl mx-auto">
            Browse our catalog online, or message us on WhatsApp with any styling or order query.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/products"
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <span>Explore The Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={BRAND_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white px-6 py-3 rounded-xl font-bold text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp Us: {BRAND_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
