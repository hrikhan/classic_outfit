import React from "react";
import { MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { createWhatsAppOrderUrl } from "@/utils/whatsapp";
import { formatPrice } from "@/utils/currency";
import { BRAND_PHONE_DISPLAY } from "@/constants";

interface WhatsAppOrderButtonProps {
  productName: string;
  size?: string;
  color?: string;
  quantity: number;
  price: number;
  inStock?: boolean;
}

export const WhatsAppOrderButton: React.FC<WhatsAppOrderButtonProps> = ({
  productName,
  size,
  color,
  quantity,
  price,
  inStock = true,
}) => {
  const totalPrice = price * quantity;

  const handleOrder = () => {
    const url = createWhatsAppOrderUrl({
      productName,
      size,
      color,
      quantity,
      price,
      productUrl: window.location.href,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-3">
      {/* Primary WhatsApp Order CTA */}
      <button
        type="button"
        onClick={handleOrder}
        disabled={!inStock}
        className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20BA5A] text-white py-4 px-6 rounded-2xl font-bold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-200 active:scale-[0.99] disabled:bg-gray-300 disabled:cursor-not-allowed min-h-[52px]"
      >
        <MessageCircle className="w-6 h-6 fill-current shrink-0" />
        <span>Order on WhatsApp • {formatPrice(totalPrice)}</span>
      </button>

      {/* Reassurances below button */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-brand-muted pt-1">
        <span className="flex items-center gap-1.5">
          <Truck className="w-4 h-4 text-brand-accent" />
          Cash on delivery in Tangail & Bangladesh
        </span>
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Direct support: {BRAND_PHONE_DISPLAY}
        </span>
      </div>
    </div>
  );
};
