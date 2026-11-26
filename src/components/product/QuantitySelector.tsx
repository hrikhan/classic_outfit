import React from "react";
import { Minus, Plus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface QuantitySelectorProps {
  quantity: number;
  onChange: (newQuantity: number) => void;
  max?: number;
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onChange,
  max = 10,
}) => {
  const { t } = useLanguage();
  const handleDecrement = () => {
    if (quantity > 1) onChange(quantity - 1);
  };

  const handleIncrement = () => {
    if (quantity < max) onChange(quantity + 1);
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
        {t("quantity")}
      </span>
      <div className="flex items-center border border-gray-200 rounded-xl bg-white overflow-hidden shadow-xs">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
          className="p-2.5 text-gray-600 hover:text-brand-accent hover:bg-gray-50 disabled:opacity-30 disabled:pointer-events-none min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>

        <span className="w-10 text-center text-sm font-bold text-gray-900 select-none">
          {quantity}
        </span>

        <button
          type="button"
          onClick={handleIncrement}
          disabled={quantity >= max}
          aria-label="Increase quantity"
          className="p-2.5 text-gray-600 hover:text-brand-accent hover:bg-gray-50 disabled:opacity-30 disabled:pointer-events-none min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
