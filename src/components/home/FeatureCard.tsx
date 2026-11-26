import React from "react";
import { ShieldCheck, MessageCircle, Truck, RefreshCw } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export const FeatureCard: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: ShieldCheck,
      title: t("why1Title"),
      description: t("why1Desc"),
      color: "text-brand-accent bg-brand-accent-soft",
    },
    {
      icon: MessageCircle,
      title: t("why2Title"),
      description: t("why2Desc"),
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      icon: Truck,
      title: t("why3Title"),
      description: t("why3Desc"),
      color: "text-blue-600 bg-blue-50",
    },
    {
      icon: RefreshCw,
      title: t("why4Title"),
      description: t("why4Desc"),
      color: "text-amber-600 bg-amber-50",
    },
  ];

  return (
    <section className="py-8 sm:py-12 bg-brand-surface border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary text-center mb-6">
          {t("whyShopWithUsTitle")}
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-100 flex flex-col gap-2.5"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-xs sm:text-sm text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-brand-muted mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
