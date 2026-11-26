import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight } from "lucide-react";
import { BRAND_WHATSAPP_URL } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";

export const PromoBanner: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section className="py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-linear-to-r from-[#8B3A4A] to-[#602330] text-white p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-xl">
            <span className="inline-block bg-white/15 px-3 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider text-amber-200">
              {t("promoTag")}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
              {t("promoTitle")}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-200">{t("promoSub")}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <Link
              to="/category/three-piece"
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-accent hover:bg-neutral-100 font-bold px-5 py-3 rounded-xl text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <span>{t("promoCta")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={BRAND_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm transition-colors min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>{language === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
