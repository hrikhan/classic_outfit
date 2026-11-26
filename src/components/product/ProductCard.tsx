import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { calculateDiscount } from "@/utils/currency";
import { createWhatsAppOrderUrl } from "@/utils/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { formatCurrency, t, language } = useLanguage();
  const { addItem } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const discount = calculateDiscount(product.price, product.oldPrice);

  const secondImage =
    product.images && product.images.length > 1 ? product.images[1] : null;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    addItem(product, {
      size: product.sizes?.[0],
      color: product.colors?.[0],
      quantity: 1,
    });
  };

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
    setIsSaved((prev) => !prev);
  };

  return (
    <article
      className="group relative flex flex-col bg-white rounded-[20px] border border-gray-100 shadow-[0_2px_12px_-4px_rgba(17,17,17,0.06)] hover:shadow-[0_16px_32px_-12px_rgba(139,58,74,0.18)] hover:border-brand-accent/20 hover:-translate-y-0.5 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Inset Fashion Photo Frame */}
      <Link
        to={`/product/${product.slug}`}
        className="relative m-1.5 sm:m-2 mb-0 aspect-3/4 rounded-2xl bg-brand-surface overflow-hidden block"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.06] ${
            isHovered && secondImage ? "opacity-0" : "opacity-100"
          }`}
        />

        {secondImage && (
          <img
            src={secondImage}
            alt={`${product.name} alternate view`}
            loading="lazy"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
              isHovered ? "opacity-100 scale-[1.06]" : "opacity-0"
            }`}
          />
        )}

        <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Single Clean Badge */}
        {(discount > 0 || product.isNewArrival) && (
          <div className="absolute top-2 left-2 z-10">
            {discount > 0 ? (
              <span className="inline-block bg-brand-accent text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full tracking-wide shadow-xs">
                -{discount}%
              </span>
            ) : (
              <span className="inline-block bg-black/75 backdrop-blur-md text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {language === "bn" ? "নতুন" : "New"}
              </span>
            )}
          </div>
        )}

        {/* Frosted Wishlist Button */}
        <button
          type="button"
          onClick={handleToggleSave}
          aria-label="Save to favorites"
          className={`absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full backdrop-blur-md shadow-xs transition-all duration-200 z-10 hover:scale-105 ${
            isSaved
              ? "bg-white text-red-500"
              : "bg-white/80 hover:bg-white text-gray-600 hover:text-red-500"
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${isSaved ? "fill-current" : ""}`} />
        </button>

        {/* Subtle Size Count / Quick View Hint on Hover (Desktop) */}
        {product.inStock && product.sizes && product.sizes.length > 0 && (
          <div className="hidden sm:flex absolute inset-x-2.5 bottom-2.5 justify-center opacity-0 group-hover:opacity-100 translate-y-1.5 group-hover:translate-y-0 transition-all duration-200 z-10 pointer-events-none">
            <span className="bg-white/90 backdrop-blur-md text-brand-primary text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm">
              {t("viewDetails")}
            </span>
          </div>
        )}

        {!product.inStock && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center z-20">
            <span className="text-[11px] font-bold text-red-600 bg-red-50 border border-red-200 px-3 py-1 rounded-full uppercase tracking-wide">
              {t("outOfStock")}
            </span>
          </div>
        )}
      </Link>

      {/* Minimal Boutique Card Body */}
      <div className="p-2.5 sm:p-3.5 flex flex-col flex-1 gap-2">
        <div className="space-y-0.5">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-muted truncate">
            {product.category}
          </span>

          <Link
            to={`/product/${product.slug}`}
            className="block font-semibold text-[13px] sm:text-sm text-brand-primary group-hover:text-brand-accent transition-colors line-clamp-1 leading-snug"
            title={product.name}
          >
            {product.name}
          </Link>
        </div>

        {/* Highlighted Price Pill */}
        <div className="inline-flex items-baseline gap-1.5 flex-wrap bg-brand-accent-soft/75 border border-brand-accent/15 px-2.5 py-1 rounded-xl w-fit max-w-full">
          <span className="font-extrabold text-sm sm:text-base text-brand-accent tracking-tight">
            {formatCurrency(product.price)}
          </span>
          {product.oldPrice && product.oldPrice > product.price && (
            <span className="text-[11px] text-gray-400 line-through">
              {formatCurrency(product.oldPrice)}
            </span>
          )}
        </div>

        {/* Add to Cart + Quick WhatsApp Row */}
        <div className="mt-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            aria-label={`Add ${product.name} to cart`}
            className="flex-1 min-w-0 flex items-center justify-center gap-1.5 bg-brand-primary hover:bg-brand-accent text-white disabled:bg-gray-200 disabled:text-gray-400 py-2 px-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition-colors active:scale-[0.98] min-h-[38px]"
          >
            <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{t("addToCart")}</span>
          </button>

          <button
            type="button"
            onClick={handleWhatsAppQuickOrder}
            disabled={!product.inStock}
            title={t("orderWhatsAppPrice")}
            aria-label={`Order ${product.name} via WhatsApp`}
            className="shrink-0 inline-flex items-center justify-center bg-[#25D366]/12 hover:bg-[#25D366] text-[#15803D] hover:text-white border border-[#25D366]/30 hover:border-[#25D366] disabled:bg-gray-100 disabled:border-gray-200 disabled:text-gray-400 w-[38px] h-[38px] rounded-xl transition-all duration-200 active:scale-[0.98]"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>
    </article>
  );
};
