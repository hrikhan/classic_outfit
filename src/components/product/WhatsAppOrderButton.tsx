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
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleOrder}
        disabled={!inStock}
        className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20BA5A] text-white py-3.5 px-5 rounded-2xl font-bold text-sm sm:text-base shadow-md transition-all active:scale-[0.99] disabled:bg-gray-300 disabled:cursor-not-allowed min-h-[48px]"
      >
        <MessageCircle className="w-5 h-5 fill-current shrink-0" />
        <span>
          {t("orderWhatsAppPrice")} • {formatCurrency(totalPrice)}
        </span>
      </button>
      <p className="text-center text-xs text-brand-muted">{t("cashOnDelivery")}</p>
    </div>
  );
};
