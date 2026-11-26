import React, { useEffect, useState } from "react";
import { productService } from "@/services/productService";
import type { Product, Category } from "@/types";
import { HeroSliderBanner } from "@/components/home/HeroSliderBanner";
import { CategoryScroller } from "@/components/home/CategoryScroller";
import { PromoBanner } from "@/components/home/PromoBanner";
import { FeatureCard } from "@/components/home/FeatureCard";
import { WhatsAppOrderSection } from "@/components/home/WhatsAppOrderSection";
import { CustomerReviewsSection } from "@/components/home/CustomerReviewsSection";
import { LocationContactSection } from "@/components/home/LocationContactSection";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductGrid } from "@/components/product/ProductGrid";
import { useLanguage } from "@/context/LanguageContext";

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const [categories, setCategories] = useState<Category[]>([]);
  const [ladiesNewArrivals, setLadiesNewArrivals] = useState<Product[]>([]);
  const [threePieceList, setThreePieceList] = useState<Product[]>([]);
  const [kurtiAndGowns, setKurtiAndGowns] = useState<Product[]>([]);
  const [mensEssentials, setMensEssentials] = useState<Product[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [cats, allProducts] = await Promise.all([
          productService.getCategories(),
          productService.getProducts(),
        ]);

        setCategories(cats);

        // Ladies New Arrivals (Ladies products with isNewArrival)
        const ladiesNew = allProducts.filter(
          (p) => p.gender === "women" && p.isNewArrival
        );
        setLadiesNewArrivals(ladiesNew.slice(0, 4));

        // Three Piece Collection
        const threePiece = allProducts.filter(
          (p) => p.categorySlug === "three-piece"
        );
        setThreePieceList(threePiece.slice(0, 4));

        // One Piece / Kurti Collection
        const kurtis = allProducts.filter(
          (p) => p.categorySlug === "kurti" || p.categorySlug === "one-piece"
        );
        setKurtiAndGowns(kurtis.slice(0, 4));

        // Men's Essentials (Lungi, Shirt, Pants)
        const men = allProducts.filter((p) => p.gender === "men");
        setMensEssentials(men.slice(0, 4));

        // Best Sellers
        const best = allProducts.filter((p) => p.bestSeller);
        setBestSellers(best.slice(0, 4));
      } catch (err) {
        console.error("Failed to load storefront data:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-brand-accent border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-semibold text-brand-muted tracking-wider uppercase">
            Loading CLASSIC OUTFIT Collections...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* 1. Hero Slider Banner with short marketing copy & touch swipe */}
      <HeroSliderBanner />

      {/* 2. Shop by Category (Immediate high-density scroller) */}
      <CategoryScroller categories={categories} />

      {/* 3. Products: Ladies New Arrivals */}
      <section className="py-8 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            tag={t("freshInStore")}
            title={t("ladiesNewArrivals")}
            subtitle={t("ladiesNewArrivalsSub")}
            viewAllLink="/products?gender=women&sortBy=newest"
            viewAllText={t("seeAll")}
          />
          <ProductGrid products={ladiesNewArrivals} />
        </div>
      </section>

      {/* 4. Three Piece Collection (Top Priority Highlight) */}
      <section className="py-8 sm:py-14 bg-brand-surface border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            tag={t("topPriority")}
            title={t("threePieceTitle")}
            subtitle={t("threePieceSub")}
            viewAllLink="/category/three-piece"
            viewAllText={t("seeAll")}
          />
          <ProductGrid products={threePieceList} />
        </div>
      </section>

      {/* 5. Promotional Banner */}
      <PromoBanner />

      {/* 6. One Piece & Kurti Collection */}
      <section className="py-8 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            tag={t("everydayParty")}
            title={t("kurtiTitle")}
            subtitle={t("kurtiSub")}
            viewAllLink="/category/kurti"
            viewAllText={t("seeAll")}
          />
          <ProductGrid products={kurtiAndGowns} />
        </div>
      </section>

      {/* 7. Men's Essentials (Tangail Lungi, Shirts, Formal Pants) */}
      <section className="py-8 sm:py-14 bg-brand-surface border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            tag={t("tangailHeritage")}
            title={t("mensEssentialsTitle")}
            subtitle={t("mensEssentialsSub")}
            viewAllLink="/products?gender=men"
            viewAllText={t("seeAll")}
          />
          <ProductGrid products={mensEssentials} />
        </div>
      </section>

      {/* 8. Best Sellers */}
      <section className="py-8 sm:py-14 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <SectionHeader
            tag={t("topPriority")}
            title={t("bestSellersTitle")}
            subtitle={t("bestSellersSub")}
            viewAllLink="/products?sortBy=featured"
            viewAllText={t("seeAll")}
          />
          <ProductGrid products={bestSellers} />
        </div>
      </section>

      {/* 9. Why Shop With Us */}
      <FeatureCard />

      {/* 10. WhatsApp Ordering Section */}
      <WhatsAppOrderSection />

      {/* 11. Customer Reviews */}
      <CustomerReviewsSection />

      {/* 12. Showroom Location & Contact */}
      <LocationContactSection />
    </div>
  );
};
