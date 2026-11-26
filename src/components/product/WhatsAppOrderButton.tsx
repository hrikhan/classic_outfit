import React from "react";
import { MessageCircle } from "lucide-react";
import { createWhatsAppOrderUrl } from "@/utils/whatsapp";
import { useLanguage } from "@/context/LanguageContext";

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
  const { t, formatCurrency } = useLanguage();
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
    <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-3.5 sm:p-4 space-y-2.5">
      <div className="flex items-center justify-between text-xs text-emerald-900">
        <span className="font-medium truncate pr-2">
          {[size, color].filter(Boolean).join(" • ") || productName}
        </span>
        <span className="font-extrabold text-sm shrink-0">{formatCurrency(totalPrice)}</span>
      </div>

      <button
        type="button"
        onClick={handleOrder}
        disabled={!inStock}
        className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1EB856] text-white py-3.5 px-5 rounded-xl font-bold text-sm sm:text-base shadow-sm hover:shadow-md transition-all active:scale-[0.99] disabled:bg-gray-300 disabled:cursor-not-allowed min-h-[48px]"
      >
        <MessageCircle className="w-5 h-5 fill-current shrink-0" />
        <span>{t("orderWhatsAppPrice")}</span>
      </button>

      <p className="text-center text-[11px] text-emerald-800 font-medium">
        {t("cashOnDelivery")}
      </p>
    </div>
  );
};
