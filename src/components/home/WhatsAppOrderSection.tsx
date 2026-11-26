import React from "react";
import { MessageCircle, CheckCircle, ArrowRight } from "lucide-react";
import { BRAND_PHONE_DISPLAY, BRAND_WHATSAPP_URL } from "@/constants";

export const WhatsAppOrderSection: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Choose Your Outfit",
      desc: "Browse our ladies three piece, sarees, kurtis, or men's wear and choose your favorite.",
    },
    {
      number: "02",
      title: "Select Size & Color",
      desc: "Pick your preferred size (M, L, XL, etc.) and color variation directly on the product page.",
    },
    {
      number: "03",
      title: "Tap 'Order via WhatsApp'",
      desc: "A pre-filled order message is automatically generated with product details, link, and price.",
    },
    {
      number: "04",
      title: "Receive Parcel with COD",
      desc: "We confirm your address and dispatch. Pay via Cash on Delivery when the parcel arrives.",
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                How It Works
              </span>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                Order in 60 Seconds on WhatsApp
              </h2>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                No complicated account registration, passwords, or cart checkouts. Speak directly with our store team in Nagurpur for personal assistance, custom sizing questions, and instant parcel confirmation.
              </p>

              <div className="pt-2">
                <a
                  href={BRAND_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20BA5A] text-white px-6 py-3.5 rounded-2xl font-bold text-sm shadow-md hover:shadow-lg transition-all min-h-[46px]"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Chat With Us: {BRAND_PHONE_DISPLAY}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Steps Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-2xs hover:shadow-xs transition-shadow"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-serif text-2xl font-bold text-emerald-600">
                      {step.number}
                    </span>
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  </div>
                  <h4 className="font-semibold text-sm text-gray-900 mb-1">{step.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
