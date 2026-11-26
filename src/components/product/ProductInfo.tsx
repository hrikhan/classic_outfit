import React from "react";
import { Link } from "react-router-dom";
import { MapPin, CheckCircle2, AlertCircle } from "lucide-react";
import type { Product } from "@/types";
import { calculateDiscount } from "@/utils/currency";
import { BRAND_LOCATION } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";

interface ProductInfoProps {
  product: Product;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
  const { t, formatCurrency } = useLanguage();
  const discount = calculateDiscount(product.price, product.oldPrice);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <Link
          to={`/category/${product.categorySlug}`}
          className="text-xs font-bold uppercase tracking-wider text-brand-accent bg-brand-accent-soft px-3 py-1 rounded-full hover:bg-brand-accent hover:text-white transition-colors"
        >
          {product.category}
        </Link>

        <div className="flex items-center gap-1.5 text-xs">
          {product.inStock ? (
            <span className="flex items-center gap-1 text-emerald-700 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" /> {t("inStock")}
            </span>
          ) : (
            <span className="flex items-center gap-1 text-red-600 font-medium">
              <AlertCircle className="w-3.5 h-3.5" /> {t("outOfStock")}
            </span>
          )}
        </div>
      </div>

      <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-primary leading-tight">
        {product.name}
      </h1>

      {/* Highlighted Price Card */}
      <div className="inline-flex items-center gap-3 flex-wrap bg-brand-accent-soft/60 border border-brand-accent/20 rounded-2xl px-4 py-2.5">
        <span className="text-2xl sm:text-3xl font-extrabold text-brand-accent">
          {formatCurrency(product.price)}
        </span>
        {product.oldPrice && product.oldPrice > product.price && (
          <>
            <span className="text-base text-brand-muted line-through">
              {formatCurrency(product.oldPrice)}
            </span>
            <span className="text-xs font-bold text-emerald-700 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200">
              -{discount}%
            </span>
          </>
        )}
      </div>

      <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>

      <div className="bg-brand-surface rounded-2xl p-4 border border-gray-100 space-y-2 text-xs sm:text-sm">
        {product.fabric && (
          <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 py-1 border-b border-gray-200/60">
            <span className="text-brand-muted shrink-0">{t("fabric")}:</span>
            <span className="font-medium text-gray-800 sm:text-right">{product.fabric}</span>
          </div>
        )}
        {product.work && (
          <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 py-1 border-b border-gray-200/60">
            <span className="text-brand-muted shrink-0">{t("work")}:</span>
            <span className="font-medium text-gray-800 sm:text-right">{product.work}</span>
          </div>
        )}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 py-1">
          <span className="text-brand-muted shrink-0">{t("dispatchedFrom")}:</span>
          <span className="font-medium text-gray-800 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-brand-accent shrink-0" />
            {BRAND_LOCATION}
          </span>
        </div>
      </div>
    </div>
  );
};
