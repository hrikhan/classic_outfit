import { getBackendAdapter } from "@/services/providerRegistry";
import type { Category, FilterState, Gender, Product } from "@/types";

/**
 * Service abstraction for Product & Category data.
 * Delegates to the active backend adapter (Supabase now, custom REST API later).
 */
export const productService = {
  getProducts(filter?: FilterState): Promise<Product[]> {
    return getBackendAdapter().catalog.getProducts(filter);
  },

  getProductBySlug(slug: string): Promise<Product | undefined> {
    return getBackendAdapter().catalog.getProductBySlug(slug);
  },

  getProductsByCategory(categorySlug: string): Promise<Product[]> {
    return getBackendAdapter().catalog.getProductsByCategory(categorySlug);
  },

  getLadiesProducts(): Promise<Product[]> {
    return getBackendAdapter().catalog.getLadiesProducts();
  },

  getMensProducts(): Promise<Product[]> {
    return getBackendAdapter().catalog.getMensProducts();
  },

  getFeaturedProducts(): Promise<Product[]> {
    return getBackendAdapter().catalog.getFeaturedProducts();
  },

  getBestSellers(): Promise<Product[]> {
    return getBackendAdapter().catalog.getBestSellers();
  },

  getNewArrivals(limit?: number): Promise<Product[]> {
    return getBackendAdapter().catalog.getNewArrivals(limit);
  },

  getCategories(gender?: Gender): Promise<Category[]> {
    return getBackendAdapter().catalog.getCategories(gender);
  },

  getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return getBackendAdapter().catalog.getCategoryBySlug(slug);
  },

  getRelatedProducts(
    currentSlug: string,
    categorySlug: string,
    limit = 4
  ): Promise<Product[]> {
    return getBackendAdapter().catalog.getRelatedProducts(
      currentSlug,
      categorySlug,
      limit
    );
  },
};
