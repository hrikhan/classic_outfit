import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { productService } from "@/services/productService";
import type { Product } from "@/types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfo } from "@/components/product/ProductInfo";
import { SizeSelector } from "@/components/product/SizeSelector";
import { ColorSelector } from "@/components/product/ColorSelector";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { WhatsAppOrderButton } from "@/components/product/WhatsAppOrderButton";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { ArrowLeft, MessageCircle, HelpCircle, ShoppingBag, Zap } from "lucide-react";
import { BRAND_WHATSAPP_URL } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";
import { useCart } from "@/context/CartContext";

export const ProductDetailPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    let active = true;
    async function loadProduct() {
      if (!slug) {
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const found = await productService.getProductBySlug(slug);
        if (!active) return;
        setProduct(found || null);
        if (found) {
          setSelectedSize(found.sizes?.[0] || "");
          setSelectedColor(found.colors?.[0] || "");
          setQuantity(1);
        }
      } catch (err) {
        console.error("Failed to load product details:", err);
        if (active) setProduct(null);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProduct();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-brand-accent border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-semibold text-brand-muted tracking-wider uppercase">
            Loading Product Details...
          </p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-3xl font-bold text-brand-primary">Outfit Not Found</h2>
        <p className="text-sm text-brand-muted">
          The item you are looking for may have been updated or is currently not in our catalog.
        </p>
        <div className="pt-4">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-accent text-white px-6 py-3 rounded-xl text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Browse All Collections</span>
          </Link>
        </div>
      </div>
    );
  }

  const breadcrumbs = [
    { label: "Products", path: "/products" },
    { label: product.category, path: `/category/${product.categorySlug}` },
    { label: product.name },
  ];

  return (
    <div className="py-6 sm:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <Breadcrumb items={breadcrumbs} />

        {/* Back Link on Mobile */}
        <div className="mb-4 sm:hidden">
          <Link
            to={`/category/${product.categorySlug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to {product.category}</span>
          </Link>
        </div>

        {/* Product Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 mt-2">
          {/* Left Column: Gallery (6 cols) */}
          <div className="lg:col-span-6">
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* Right Column: Information & WhatsApp Actions (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              {/* Core Information */}
              <ProductInfo product={product} />

              {/* Size Selector */}
              {product.sizes && product.sizes.length > 0 && (
                <SizeSelector
                  sizes={product.sizes}
                  selectedSize={selectedSize}
                  onSelectSize={setSelectedSize}
                />
              )}

              {/* Color Selector */}
              {product.colors && product.colors.length > 0 && (
                <ColorSelector
                  colors={product.colors}
                  selectedColor={selectedColor}
                  onSelectColor={setSelectedColor}
                />
              )}

              {/* Quantity Counter */}
              <QuantitySelector
                quantity={quantity}
                onChange={setQuantity}
              />
            </div>

            {/* Cart, Guest Checkout & WhatsApp Direct Ordering Block */}
            <div className="pt-4 border-t border-gray-100 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() =>
                    addItem(product, {
                      size: selectedSize,
                      color: selectedColor,
                      quantity,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 bg-brand-surface hover:bg-gray-200 text-brand-primary border border-gray-200 disabled:opacity-50 font-bold text-sm py-3.5 px-4 rounded-xl transition-colors min-h-[48px]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{t("addToCart")}</span>
                </button>

                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={() => {
                    addItem(product, {
                      size: selectedSize,
                      color: selectedColor,
                      quantity,
                      openDrawer: false,
                    });
                    navigate("/checkout");
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-accent text-white disabled:opacity-50 font-bold text-sm py-3.5 px-4 rounded-xl transition-colors min-h-[48px]"
                >
                  <Zap className="w-4 h-4" />
                  <span>
                    {language === "bn"
                      ? "লগইন ছাড়াই অর্ডার করুন"
                      : "Order Now (No Login)"}
                  </span>
                </button>
              </div>

              <WhatsAppOrderButton
                productName={product.name}
                size={selectedSize}
                color={selectedColor}
                quantity={quantity}
                price={product.price}
                inStock={product.inStock}
              />

              {/* Quick Inquiry on WhatsApp */}
              <div className="bg-brand-surface rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border border-gray-100">
                <div className="flex items-center gap-2 text-xs text-gray-700">
                  <HelpCircle className="w-4 h-4 text-brand-accent shrink-0" />
                  <span>{t("askOnWhatsApp")}</span>
                </div>
                <a
                  href={`${BRAND_WHATSAPP_URL}?text=${encodeURIComponent(
                    `Hi CLASSIC OUTFIT, I have a question about: ${product.name} (${window.location.href})`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>{t("chatWhatsApp")}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products from same category */}
        <RelatedProducts
          currentProductSlug={product.slug}
          categorySlug={product.categorySlug}
        />
      </div>
    </div>
  );
};
