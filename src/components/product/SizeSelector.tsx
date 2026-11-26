import React from "react";
import { useLanguage } from "@/context/LanguageContext";

interface SizeSelectorProps {
  sizes: string[];
  selectedSize: string;
  onSelectSize: (size: string) => void;
}

export const SizeSelector: React.FC<SizeSelectorProps> = ({
  sizes,
  selectedSize,
  onSelectSize,
}) => {
  const { t } = useLanguage();
  if (!sizes || sizes.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
          {t("selectSize")}
        </label>
        <span className="text-xs text-brand-accent font-semibold">{selectedSize}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const isSelected = selectedSize === size;
          return (
            <button
              key={size}
              type="button"
              onClick={() => onSelectSize(size)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-all min-h-[42px] min-w-[44px] flex items-center justify-center ${
                isSelected
                  ? "border-brand-accent bg-brand-accent-soft text-brand-accent font-bold shadow-xs"
                  : "border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
};
