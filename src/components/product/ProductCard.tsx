import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Eye, Heart, Star, Check } from "lucide-react";
import type { Product } from "@/types";
import { calculateDiscount } from "@/utils/currency";
import { createWhatsAppOrderUrl } from "@/utils/whatsapp";
import { useLanguage } from "@/context/LanguageContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { formatCurrency, t, language } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const discount = calculateDiscount(product.price, product.oldPrice);

  const secondImage = product.images && product.images.length > 1 ? product.images[1] : null;

  const handleWhatsAppQuickOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = createWhatsAppOrderUrl({
      productName: product.name,
      size: product.sizes?.[0],
      color: product.colors?.[0],
      quantity: 1,
      price: product.price,
      productUrl: window.location.origin + `/product/${product.slug}`,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleToggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
  };

  return (
    <div
      className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Area */}
      <Link
        to={`/product/${product.slug}`}
        className="relative aspect-3/4 w-full bg-[#f8f8f8] overflow-hidden block"
      >
        {/* Main Garment Image */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full object-cover object-center transition-all duration-500 group-hover:scale-105 ${
            isHovered && secondImage ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Alternate Angle / Fabric Detail on Hover */}
        {secondImage && (
          <img
            src={secondImage}
            alt={`${product.name} fabric detail`}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
              isHovered ? "opacity-100 scale-105" : "opacity-0"
            }`}
          />
        )}

        {/* Top Badges (Discount, New, Hot) */}
        <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
          {discount > 0 && (
            <span className="bg-red-600 text-white text-[10px] sm:text-xs font-extrabold px-2 py-0.5 rounded-md shadow-xs">
              -{discount}%
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-brand-primary text-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-md tracking-wider uppercase">
              NEW
            </span>
          )}
          {product.bestSeller && !product.isNewArrival && (
            <span className="bg-amber-600 text-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 rounded-md tracking-wider uppercase">
              BESTSELLER
            </span>
          )}
        </div>

        {/* Wishlist / Save Heart Button */}
        <button
          type="button"
          onClick={handleToggleSave}
          aria-label="Save to favorites"
          className={`absolute top-2 right-2 p-1.5 rounded-full backdrop-blur-xs transition-all z-10 ${
            isSaved
              ? "bg-red-50 text-red-500"
              : "bg-white/80 hover:bg-white text-gray-500 hover:text-red-500 shadow-2xs"
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
        </button>

        {/* Out of Stock Overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center z-20">
            <span className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 px-3 py-1 rounded-full uppercase tracking-wider">
              Out of Stock
            </span>
          </div>
        )}

        {/* Quick View Desktop Overlay */}
        <div className="hidden sm:flex absolute inset-x-3 bottom-3 justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 z-10">
          <span className="bg-white/95 hover:bg-white text-gray-800 text-xs font-bold py-2 px-3.5 rounded-xl shadow-md flex items-center gap-1.5 transition-transform group-hover:translate-y-0 translate-y-2">
            <Eye className="w-3.5 h-3.5 text-brand-accent" /> View Details
          </span>
        </div>
      </Link>

      {/* Product Content Details */}
      <div className="p-2.5 sm:p-4 flex flex-col flex-1">
        {/* Category & Tangail Fabric Tag */}
        <div className="flex items-center justify-between gap-1 mb-1">
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-brand-accent truncate">
            {product.category}
          </span>
          <div className="flex items-center gap-0.5 text-amber-500 shrink-0 text-[10px]">
            <Star className="w-3 h-3 fill-current" />
            <span className="font-semibold text-gray-700">4.9</span>
          </div>
        </div>

        {/* Title */}
        <Link
          to={`/product/${product.slug}`}
          className="font-medium text-xs sm:text-sm text-gray-900 group-hover:text-brand-accent transition-colors line-clamp-2 min-h-[32px] sm:min-h-[40px] leading-snug"
          title={product.name}
        >
          {product.name}
        </Link>

        {/* Pricing */}
        <div className="mt-1.5 sm:mt-2.5 flex items-baseline gap-1.5 sm:gap-2">
          <span className="font-extrabold text-sm sm:text-base text-brand-primary">
            {formatCurrency(product.price)}
          </span>
          {product.oldPrice && product.oldPrice > product.price && (
            <span className="text-[11px] sm:text-xs text-brand-muted line-through">
              {formatCurrency(product.oldPrice)}
            </span>
          )}
        </div>

        {/* Key Feature Chip */}
        <div className="mt-1.5 flex items-center gap-1 text-[10px] text-emerald-700 font-medium">
          <Check className="w-3 h-3 text-emerald-600 shrink-0" />
          <span className="truncate">{t("cashOnDelivery")}</span>
        </div>

        {/* WhatsApp Fast Order Action */}
        <div className="mt-2.5 sm:mt-3 pt-2 sm:pt-2.5 border-t border-gray-100 flex items-center">
          <button
            type="button"
            onClick={handleWhatsAppQuickOrder}
            aria-label={`Order ${product.name} via WhatsApp`}
            className="w-full flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20BA5A] text-white py-2 sm:py-2.5 px-2 rounded-xl text-xs font-bold transition-all duration-200 min-h-[38px] shadow-2xs hover:shadow-xs active:scale-95"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current shrink-0" />
            <span className="truncate">{language === "bn" ? "অর্ডার করুন" : "WhatsApp Order"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
