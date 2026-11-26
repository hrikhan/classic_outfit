import React from "react";
import { Check } from "lucide-react";

interface ColorSelectorProps {
  colors: string[];
  selectedColor: string;
  onSelectColor: (color: string) => void;
}

export const ColorSelector: React.FC<ColorSelectorProps> = ({
  colors,
  selectedColor,
  onSelectColor,
}) => {
  if (!colors || colors.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
          Color Variant
        </label>
        <span className="text-xs text-brand-muted">
          Selected: <strong className="text-brand-accent">{selectedColor}</strong>
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {colors.map((col) => {
          const isSelected = selectedColor === col;
          return (
            <button
              key={col}
              type="button"
              onClick={() => onSelectColor(col)}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-xl border transition-all min-h-[42px] ${
                isSelected
                  ? "border-brand-accent bg-brand-accent-soft text-brand-accent font-bold"
                  : "border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              {isSelected && <Check className="w-3.5 h-3.5 text-brand-accent" />}
              <span>{col}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
