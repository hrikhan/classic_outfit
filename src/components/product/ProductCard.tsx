import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Heart } from "lucide-react";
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
      className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link
        to={`/product/${product.slug}`}
        className="relative aspect-3/4 w-full bg-brand-surface overflow-hidden block"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full object-cover object-center transition-all duration-500 group-hover:scale-105 ${
            isHovered && secondImage ? "opacity-0" : "opacity-100"
          }`}
        />

        {secondImage && (
          <img
            src={secondImage}
            alt={`${product.name} view 2`}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
              isHovered ? "opacity-100 scale-105" : "opacity-0"
            }`}
          />
        )}

        {(discount > 0 || product.isNewArrival) && (
          <div className="absolute top-2 left-2 z-10">
            {discount > 0 ? (
              <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                -{discount}%
              </span>
            ) : (
              <span className="bg-brand-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide">
                {language === "bn" ? "নতুন" : "New"}
              </span>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={handleToggleSave}
          aria-label="Save to favorites"
          className={`absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full backdrop-blur-xs transition-all z-10 ${
            isSaved
              ? "bg-red-50 text-red-500"
              : "bg-white/85 hover:bg-white text-gray-500 hover:text-red-500"
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
        </button>

        {!product.inStock && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center z-20">
            <span className="text-[11px] font-bold text-red-600 bg-red-50 border border-red-200 px-2.5 py-1 rounded-full uppercase">
              {t("outOfStock")}
            </span>
          </div>
        )}
      </Link>

      <div className="p-2.5 sm:p-3.5 flex flex-col flex-1 gap-1.5">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-accent truncate">
          {product.category}
        </span>

        <Link
          to={`/product/${product.slug}`}
          className="font-medium text-xs sm:text-sm text-gray-900 group-hover:text-brand-accent transition-colors line-clamp-2 leading-snug min-h-[34px] sm:min-h-[40px]"
          title={product.name}
        >
          {product.name}
        </Link>

        {/* Highlighted Price Block */}
        <div className="flex items-center justify-between gap-2 bg-brand-surface/90 border border-brand-accent/15 px-2.5 py-1.5 rounded-xl">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="font-extrabold text-sm sm:text-base text-brand-accent">
              {formatCurrency(product.price)}
            </span>
            {product.oldPrice && product.oldPrice > product.price && (
              <span className="text-[11px] text-brand-muted line-through">
                {formatCurrency(product.oldPrice)}
              </span>
            )}
          </div>
          {discount > 0 && (
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md shrink-0">
              -{discount}%
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleWhatsAppQuickOrder}
          disabled={!product.inStock}
          aria-label={`Order ${product.name} via WhatsApp`}
          className="mt-auto w-full flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1EB856] disabled:bg-gray-200 disabled:text-gray-500 text-white py-2 px-2.5 rounded-xl text-xs font-bold shadow-2xs hover:shadow-xs active:scale-[0.98] transition-all min-h-[40px]"
        >
          <MessageCircle className="w-3.5 h-3.5 fill-current shrink-0" />
          <span className="truncate">{t("orderWhatsAppPrice")}</span>
        </button>
      </div>
    </div>
  );
};
