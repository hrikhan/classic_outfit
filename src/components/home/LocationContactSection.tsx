import React from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from "lucide-react";
import {
  BRAND_NAME,
  BRAND_LOCATION,
  BRAND_FULL_ADDRESS,
  BRAND_PHONE_DISPLAY,
  BRAND_WHATSAPP_URL,
  BRAND_EMAIL,
} from "@/constants";

export const LocationContactSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-surface rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info & Contact Cards */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent bg-brand-accent-soft px-3 py-1 rounded-full">
                  Visit Or Call Us
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-primary mt-3">
                  Located in the Heart of Nagurpur, Tangail
                </h2>
                <p className="text-sm text-brand-muted mt-2">
                  Feel free to visit our local showroom in Nagurpur or get immediate assistance through phone and WhatsApp.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
                  <div className="flex items-center gap-2 text-brand-accent mb-1.5 font-semibold text-xs uppercase tracking-wider">
                    <MapPin className="w-4 h-4" /> Store Location
                  </div>
                  <p className="text-xs font-medium text-gray-800 leading-relaxed">
                    {BRAND_FULL_ADDRESS}
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
                  <div className="flex items-center gap-2 text-brand-accent mb-1.5 font-semibold text-xs uppercase tracking-wider">
                    <Clock className="w-4 h-4" /> Business Hours
                  </div>
                  <p className="text-xs font-medium text-gray-800">
                    Sat - Thu: 9:00 AM - 10:00 PM <br />
                    Friday: 2:30 PM - 10:00 PM
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
                  <div className="flex items-center gap-2 text-emerald-600 mb-1.5 font-semibold text-xs uppercase tracking-wider">
                    <Phone className="w-4 h-4" /> Direct Phone
                  </div>
                  <a
                    href={`tel:8801779799197`}
                    className="text-sm font-bold text-gray-900 hover:text-brand-accent transition-colors"
                  >
                    {BRAND_PHONE_DISPLAY}
                  </a>
                  <p className="text-[11px] text-gray-400 mt-0.5">Call for urgent inquiries</p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-2xs">
                  <div className="flex items-center gap-2 text-brand-accent mb-1.5 font-semibold text-xs uppercase tracking-wider">
                    <Mail className="w-4 h-4" /> Official Email
                  </div>
                  <a
                    href={`mailto:${BRAND_EMAIL}`}
                    className="text-xs font-bold text-gray-900 hover:text-brand-accent transition-colors truncate block"
                  >
                    {BRAND_EMAIL}
                  </a>
                  <p className="text-[11px] text-gray-400 mt-0.5">Wholesale & collaborations</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                <a
                  href={BRAND_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white px-5 py-3 rounded-xl font-bold text-xs shadow-xs transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href="https://maps.google.com/?q=Nagurpur+Tangail+Bangladesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 px-5 py-3 rounded-xl font-semibold text-xs transition-colors min-h-[44px]"
                >
                  <Navigation className="w-4 h-4 text-brand-accent" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>

            {/* Right Map/Showroom Visual Box */}
            <div className="lg:col-span-6">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden shadow-md border-2 border-white bg-gray-200">
                <img
                  src="/images/banner_three_piece_royal_clean.jpg"
                  alt="CLASSIC OUTFIT Storefront Nagurpur"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-1.5 text-xs text-brand-accent-soft font-semibold mb-1">
                    <MapPin className="w-4 h-4" />
                    <span>Tangail District, Dhaka Division</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold">
                    {BRAND_NAME} — {BRAND_LOCATION}
                  </h3>
                  <p className="text-xs text-neutral-300">
                    Welcome to our physical showroom in Nagurpur for personal fabric inspection and trials.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
