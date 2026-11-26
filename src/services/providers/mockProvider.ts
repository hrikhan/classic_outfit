import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { CUSTOMER_REVIEWS } from "@/data/reviews";
import type { BackendAdapter } from "@/services/contracts";
import { applyProductFilter } from "@/services/filterUtils";
import type { Category, CustomerReview, FilterState, Gender, Product } from "@/types";

export const mockProvider: BackendAdapter = {
  name: "mock",
  catalog: {
    async getProducts(filter?: FilterState): Promise<Product[]> {
      return applyProductFilter(PRODUCTS, filter);
    },

    async getProductBySlug(slug: string): Promise<Product | undefined> {
      return PRODUCTS.find((p) => p.slug === slug);
    },

    async getProductsByCategory(categorySlug: string): Promise<Product[]> {
      return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
    },

    async getLadiesProducts(): Promise<Product[]> {
      return PRODUCTS.filter((p) => p.gender === "women");
    },

    async getMensProducts(): Promise<Product[]> {
      return PRODUCTS.filter((p) => p.gender === "men");
    },

    async getFeaturedProducts(): Promise<Product[]> {
      return PRODUCTS.filter((p) => p.featured);
    },

    async getBestSellers(): Promise<Product[]> {
      return PRODUCTS.filter((p) => p.bestSeller);
    },

    async getNewArrivals(limit?: number): Promise<Product[]> {
      const arrivals = PRODUCTS.filter((p) => p.isNewArrival);
      return limit ? arrivals.slice(0, limit) : arrivals;
    },

    async getCategories(gender?: Gender): Promise<Category[]> {
      return gender ? CATEGORIES.filter((c) => c.gender === gender) : CATEGORIES;
    },

    async getCategoryBySlug(slug: string): Promise<Category | undefined> {
      return CATEGORIES.find((c) => c.slug === slug);
    },

    async getRelatedProducts(
      currentSlug: string,
      categorySlug: string,
      limit = 4
    ): Promise<Product[]> {
      return PRODUCTS.filter(
        (p) => p.slug !== currentSlug && p.categorySlug === categorySlug
      ).slice(0, limit);
    },
  },

  reviews: {
    async getReviews(): Promise<CustomerReview[]> {
      return CUSTOMER_REVIEWS;
    },
  },

  storage: {
    getPublicImageUrl(pathOrUrl: string): string {
      return pathOrUrl;
    },

    async uploadProductImage(file: File): Promise<{ path: string; url: string }> {
      return {
        path: file.name,
        url: URL.createObjectURL(file),
      };
    },

    async deleteProductImage(): Promise<void> {
      // No-op for local mock data
    },
  },
};
