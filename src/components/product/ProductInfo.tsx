import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice, calculateDiscount } from "@/utils/currency";
import { BRAND_LOCATION } from "@/constants";

interface ProductInfoProps {
  product: Product;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
  const discount = calculateDiscount(product.price, product.oldPrice);

  return (
    <div className="space-y-4">
      {/* Category & Stock Tag */}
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
              <CheckCircle2 className="w-3.5 h-3.5" /> In Stock & Ready to Ship
            </span>
          ) : (
            <span className="flex items-center gap-1 text-red-600 font-medium">
              <AlertCircle className="w-3.5 h-3.5" /> Currently Out of Stock
            </span>
          )}
        </div>
      </div>

      {/* Product Title */}
      <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-primary leading-tight">
        {product.name}
      </h1>

      {/* Price Section */}
      <div className="flex items-baseline gap-3 pt-1">
        <span className="text-2xl sm:text-3xl font-extrabold text-brand-primary">
          {formatPrice(product.price)}
        </span>
        {product.oldPrice && product.oldPrice > product.price && (
          <>
            <span className="text-base sm:text-lg text-brand-muted line-through">
              {formatPrice(product.oldPrice)}
            </span>
            <span className="text-xs font-bold text-brand-accent bg-brand-accent-soft px-2.5 py-1 rounded-md">
              Save {discount}%
            </span>
          </>
        )}
      </div>

      {/* Description */}
      <div className="prose prose-sm text-gray-600 pt-1 leading-relaxed">
        <p>{product.description}</p>
      </div>

      {/* Fabric & Craftsmanship Details Box */}
      <div className="bg-brand-surface rounded-2xl p-4 border border-gray-100 space-y-2 text-xs sm:text-sm">
        <div className="flex items-center gap-1.5 text-brand-accent font-semibold">
          <Sparkles className="w-4 h-4" />
          <span>Product Specifications</span>
        </div>
        {product.fabric && (
          <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 py-1.5 border-b border-gray-200/60">
            <span className="text-brand-muted shrink-0">Fabric / Material:</span>
            <span className="font-medium text-gray-800 sm:text-right">{product.fabric}</span>
          </div>
        )}
        {product.work && (
          <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 py-1.5 border-b border-gray-200/60">
            <span className="text-brand-muted shrink-0">Work / Embellishment:</span>
            <span className="font-medium text-gray-800 sm:text-right">{product.work}</span>
          </div>
        )}
        <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 py-1.5">
          <span className="text-brand-muted shrink-0">Dispatched From:</span>
          <span className="font-medium text-gray-800 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-brand-accent shrink-0" />
            {BRAND_LOCATION}
          </span>
        </div>
      </div>
    </div>
  );
};
