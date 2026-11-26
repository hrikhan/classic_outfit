import React from "react";
import { MessageCircle } from "lucide-react";
import { BRAND_PHONE_DISPLAY, BRAND_WHATSAPP_URL } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";

export const WhatsAppOrderSection: React.FC = () => {
  const { t } = useLanguage();

  const steps = [
    { number: "01", title: t("step1Title"), desc: t("step1Desc") },
    { number: "02", title: t("step2Title"), desc: t("step2Desc") },
    { number: "03", title: t("step3Title"), desc: t("step3Desc") },
    { number: "04", title: t("step4Title"), desc: t("step4Desc") },
  ];

  return (
    <section className="py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-3xl p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="inline-flex items-center gap-1.5 bg-[#25D366] text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                <MessageCircle className="w-3 h-3 fill-current" />
                {t("howItWorksTag")}
              </span>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                {t("howItWorksTitle")}
              </h2>

              <p className="text-xs sm:text-sm text-gray-600">{t("howItWorksSub")}</p>

              <div className="pt-1">
                <a
                  href={BRAND_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-colors min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>{BRAND_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="bg-white p-3.5 sm:p-4 rounded-2xl border border-emerald-100"
                >
                  <span className="font-serif text-lg sm:text-xl font-bold text-emerald-600 block mb-1">
                    {step.number}
                  </span>
                  <h4 className="font-semibold text-xs sm:text-sm text-gray-900">
                    {step.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
