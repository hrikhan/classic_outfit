import React, { useEffect, useState } from "react";
import type { Product } from "@/types";
import { productService } from "@/services/productService";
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
    <section className="mt-16 sm:mt-24 pt-12 border-t border-gray-100">
      <SectionHeader
        title="You May Also Like"
        subtitle="Complementary designs and similar silhouettes from our collection"
        viewAllLink={`/category/${categorySlug}`}
        viewAllText="View Similar"
      />
      <ProductGrid products={related} />
    </section>
  );
};
