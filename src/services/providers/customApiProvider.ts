import { backendConfig } from "@/services/config";
import type { BackendAdapter, UploadImageResult } from "@/services/contracts";
import type { Category, CustomerReview, FilterState, Gender, Product } from "@/types";

async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const baseUrl = backendConfig.customApiBaseUrl;
  if (!baseUrl) {
    throw new Error("VITE_API_BASE_URL is required when VITE_BACKEND_PROVIDER=custom.");
  }

  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      ...(init?.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Custom API request failed (${response.status} ${response.statusText})`);
  }

  return (await response.json()) as T;
}

function buildProductQuery(filter?: FilterState): string {
  if (!filter) return "";
  const params = new URLSearchParams();
  if (filter.gender && filter.gender !== "all") params.set("gender", filter.gender);
  if (filter.category) params.set("category", filter.category);
  if (filter.minPrice !== undefined) params.set("minPrice", String(filter.minPrice));
  if (filter.maxPrice !== undefined && filter.maxPrice > 0) {
    params.set("maxPrice", String(filter.maxPrice));
  }
  if (filter.sortBy) params.set("sortBy", filter.sortBy);
  if (filter.searchQuery?.trim()) params.set("q", filter.searchQuery.trim());

  const query = params.toString();
  return query ? `?${query}` : "";
}

/**
 * Custom REST API adapter for future Node/Python/Laravel/Go backend.
 * Activate by setting VITE_BACKEND_PROVIDER=custom and VITE_API_BASE_URL in .env.local.
 */
export const customApiProvider: BackendAdapter = {
  name: "custom",
  catalog: {
    async getProducts(filter?: FilterState): Promise<Product[]> {
      return apiRequest<Product[]>(`/products${buildProductQuery(filter)}`);
    },

    async getProductBySlug(slug: string): Promise<Product | undefined> {
      try {
        return await apiRequest<Product>(`/products/${encodeURIComponent(slug)}`);
      } catch {
        return undefined;
      }
    },

    async getProductsByCategory(categorySlug: string): Promise<Product[]> {
      return apiRequest<Product[]>(`/products${buildProductQuery({ category: categorySlug })}`);
    },

    async getLadiesProducts(): Promise<Product[]> {
      return apiRequest<Product[]>(`/products${buildProductQuery({ gender: "women" })}`);
    },

    async getMensProducts(): Promise<Product[]> {
      return apiRequest<Product[]>(`/products${buildProductQuery({ gender: "men" })}`);
    },

    async getFeaturedProducts(): Promise<Product[]> {
      return apiRequest<Product[]>("/products?featured=true");
    },

    async getBestSellers(): Promise<Product[]> {
      return apiRequest<Product[]>("/products?bestSeller=true");
    },

    async getNewArrivals(limit?: number): Promise<Product[]> {
      const query = limit ? `?sortBy=newest&limit=${limit}` : "?sortBy=newest";
      return apiRequest<Product[]>(`/products${query}`);
    },

    async getCategories(gender?: Gender): Promise<Category[]> {
      const query = gender ? `?gender=${encodeURIComponent(gender)}` : "";
      return apiRequest<Category[]>(`/categories${query}`);
    },

    async getCategoryBySlug(slug: string): Promise<Category | undefined> {
      try {
        return await apiRequest<Category>(`/categories/${encodeURIComponent(slug)}`);
      } catch {
        return undefined;
      }
    },

    async getRelatedProducts(
      currentSlug: string,
      categorySlug: string,
      limit = 4
    ): Promise<Product[]> {
      const params = new URLSearchParams({
        category: categorySlug,
        excludeSlug: currentSlug,
        limit: String(limit),
      });
      return apiRequest<Product[]>(`/products?${params.toString()}`);
    },
  },

  reviews: {
    async getReviews(): Promise<CustomerReview[]> {
      return apiRequest<CustomerReview[]>("/reviews");
    },
  },

  storage: {
    getPublicImageUrl(pathOrUrl: string): string {
      if (
        !pathOrUrl ||
        pathOrUrl.startsWith("http://") ||
        pathOrUrl.startsWith("https://") ||
        pathOrUrl.startsWith("/") ||
        pathOrUrl.startsWith("data:")
      ) {
        return pathOrUrl;
      }
      const baseUrl = backendConfig.customApiBaseUrl;
      return baseUrl ? `${baseUrl}/storage/${pathOrUrl.replace(/^\/+/, "")}` : pathOrUrl;
    },

    async uploadProductImage(file: File, folder = "products"): Promise<UploadImageResult> {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      return apiRequest<UploadImageResult>("/storage/upload", {
        method: "POST",
        body: formData,
      });
    },

    async deleteProductImage(path: string): Promise<void> {
      await apiRequest<void>(`/storage/${encodeURIComponent(path)}`, {
        method: "DELETE",
      });
    },
  },
};
