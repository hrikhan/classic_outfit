import React, { useEffect, useState } from "react";
import type { Product } from "@/types";
import { productService } from "@/services/productService";
import { useLanguage } from "@/context/LanguageContext";
import { ProductGrid } from "./ProductGrid";
import { SectionHeader } from "../common/SectionHeader";

interface RelatedProductsProps {
  currentProductSlug: string;
  categorySlug: string;
}

export const RelatedProducts: React.FC<RelatedProductsProps> = ({
  currentProductSlug,
  categorySlug,
}) => {
  const { t } = useLanguage();
  const [related, setRelated] = useState<Product[]>([]);

  useEffect(() => {
    let active = true;
    productService
      .getRelatedProducts(currentProductSlug, categorySlug, 4)
      .then((items) => {
        if (active) setRelated(items);
      })
      .catch((err) => {
        console.error("Failed to load related products:", err);
        if (active) setRelated([]);
      });
    return () => {
      active = false;
    };
  }, [currentProductSlug, categorySlug]);

  if (related.length === 0) return null;

  return (
    <section className="mt-12 sm:mt-16 pt-10 border-t border-gray-100">
      <SectionHeader
        title={t("youMayAlsoLike")}
        viewAllLink={`/category/${categorySlug}`}
        viewAllText={t("seeAll")}
      />
      <ProductGrid products={related} />
    </section>
  );
};
