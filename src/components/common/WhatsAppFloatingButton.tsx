import React, { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { BRAND_PHONE_DISPLAY, BRAND_WHATSAPP_URL } from "@/constants";

export const WhatsAppFloatingButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-18 right-3.5 sm:bottom-20 sm:right-5 lg:bottom-6 lg:right-6 z-30 flex flex-col items-end gap-2 group">
      {/* Mini Tooltip Popover (Desktop) */}
      {showTooltip && (
        <div className="hidden sm:flex relative bg-white text-brand-primary text-xs px-3.5 py-2 rounded-2xl shadow-xl border border-gray-100 items-center gap-2 max-w-[220px]">
          <button
            onClick={() => setShowTooltip(false)}
            aria-label="Close tooltip"
            className="text-gray-400 hover:text-gray-600 p-0.5"
          >
            <X className="w-3 h-3" />
          </button>
          <div>
            <p className="font-semibold text-gray-800">Need assistance?</p>
            <p className="text-[11px] text-brand-muted">Chat on WhatsApp: {BRAND_PHONE_DISPLAY}</p>
          </div>
          {/* Arrow */}
          <div className="absolute -bottom-1 right-6 w-2 h-2 bg-white border-r border-b border-gray-100 rotate-45"></div>
        </div>
      )}

      {/* Floating Action Button (Desktop priority, clean on mobile) */}
      <a
        href={BRAND_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with CLASSIC OUTFIT"
        className="hidden lg:flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20BA5A] text-white px-4 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 min-h-[48px] min-w-[48px]"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="font-semibold text-sm tracking-wide">
          Order via WhatsApp
        </span>
      </a>
    </div>
  );
};
