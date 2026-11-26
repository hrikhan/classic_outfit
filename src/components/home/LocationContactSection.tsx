import React from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from "lucide-react";
import {
  BRAND_NAME,
  BRAND_LOCATION,
  BRAND_PHONE_DISPLAY,
  BRAND_WHATSAPP_URL,
  BRAND_EMAIL,
} from "@/constants";
import { useLanguage } from "@/context/LanguageContext";

export const LocationContactSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="bg-brand-surface rounded-3xl p-5 sm:p-8 border border-gray-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-accent bg-brand-accent-soft px-2.5 py-0.5 rounded-full">
                  {t("visitTag")}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary mt-2.5">
                  {t("visitTitle")}
                </h2>
                <p className="text-xs sm:text-sm text-brand-muted mt-1">
                  {t("visitSub")}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white p-3.5 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-1.5 text-brand-accent mb-1 font-semibold text-[11px] uppercase">
                    <MapPin className="w-3.5 h-3.5" /> {t("storeLocationLabel")}
                  </div>
                  <p className="text-xs font-medium text-gray-800">
                    {t("tangailStoreLocation")}
                  </p>
                </div>

                <div className="bg-white p-3.5 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-1.5 text-brand-accent mb-1 font-semibold text-[11px] uppercase">
                    <Clock className="w-3.5 h-3.5" /> {t("hoursLabel")}
                  </div>
                  <p className="text-xs font-medium text-gray-800">
                    {t("satThuHours")}
                    <br />
                    {t("friHours")}
                  </p>
                </div>

                <div className="bg-white p-3.5 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-1.5 text-emerald-600 mb-1 font-semibold text-[11px] uppercase">
                    <Phone className="w-3.5 h-3.5" /> {t("phoneLabel")}
                  </div>
                  <a
                    href="tel:8801779799197"
                    className="text-sm font-bold text-gray-900 hover:text-brand-accent transition-colors"
                  >
                    {BRAND_PHONE_DISPLAY}
                  </a>
                </div>

                <div className="bg-white p-3.5 rounded-2xl border border-gray-100 min-w-0">
                  <div className="flex items-center gap-1.5 text-brand-accent mb-1 font-semibold text-[11px] uppercase">
                    <Mail className="w-3.5 h-3.5" /> {t("emailLabel")}
                  </div>
                  <a
                    href={`mailto:${BRAND_EMAIL}`}
                    className="text-xs font-semibold text-gray-900 hover:text-brand-accent transition-colors truncate block"
                  >
                    {BRAND_EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={BRAND_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white px-5 py-3 rounded-xl font-bold text-xs transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>{t("whatsappOrder")}</span>
                </a>

                <a
                  href="https://maps.google.com/?q=Nagurpur+Tangail+Bangladesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 px-5 py-3 rounded-xl font-semibold text-xs transition-colors min-h-[44px]"
                >
                  <Navigation className="w-4 h-4 text-brand-accent" />
                  <span>{t("mapsLabel")}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-4/3 rounded-2xl overflow-hidden border-2 border-white bg-gray-200">
                <img
                  src="/images/banner_three_piece_royal_clean.jpg"
                  alt="CLASSIC OUTFIT Nagurpur Showroom"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/65 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-serif text-lg font-bold">
                    {BRAND_NAME} — {BRAND_LOCATION}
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
