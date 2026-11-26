import React from "react";
import { ShieldCheck, MessageCircle, Truck, RefreshCw } from "lucide-react";

export const FeatureCard: React.FC = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: "Handpicked Premium Fabrics",
      description: "Every three piece, kurti, and lungi is inspected for stitch precision and fabric longevity.",
      color: "text-brand-accent bg-brand-accent-soft",
    },
    {
      icon: MessageCircle,
      title: "Frictionless WhatsApp Ordering",
      description: "No long checkout forms. Just select size and color, click order, and we confirm instantly on WhatsApp.",
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      icon: Truck,
      title: "Tangail Local & Nationwide Delivery",
      description: "Super-fast delivery across Nagurpur and Tangail district, plus reliable courier to all 64 districts.",
      color: "text-blue-600 bg-blue-50",
    },
    {
      icon: RefreshCw,
      title: "Check Before Payment",
      description: "Cash on delivery available. Check your outfit before completing payment to the courier rider.",
      color: "text-amber-600 bg-amber-50",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-brand-surface border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent bg-brand-accent-soft px-3 py-1 rounded-full">
            The Classic Outfit Promise
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-primary mt-3">
            Why Shop With Us?
          </h2>
          <p className="text-sm sm:text-base text-brand-muted mt-2">
            Bringing the authentic taste of Tangail's famous fashion culture with modern convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs hover:shadow-md transition-shadow duration-300"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-base text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
