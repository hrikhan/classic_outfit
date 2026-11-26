import { backendConfig } from "@/services/config";
import type { BackendAdapter, SignUpResult, UploadImageResult } from "@/services/contracts";
import type {
  AdminCategory,
  AdminOrder,
  AdminProduct,
  AdminReview,
  AuthUser,
  BannerInput,
  Category,
  CategoryInput,
  CustomerReview,
  FilterState,
  Gender,
  HeroBanner,
  OrderStatus,
  PlaceOrderInput,
  PlaceOrderResult,
  Product,
  ProductInput,
  ReviewInput,
  TrackedOrder,
} from "@/types";

async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const baseUrl = backendConfig.customApiBaseUrl;
  if (!baseUrl) {
    throw new Error("VITE_API_BASE_URL is required when VITE_BACKEND_PROVIDER=custom.");
  }

  const response = await fetch(`${baseUrl}${path}`, {
    credentials: "include",
    ...init,
    headers: {
      ...(init?.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`Custom API request failed (${response.status} ${response.statusText})`);
  }

  if (response.status === 204) {
    return undefined as T;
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
 * Activate by setting VITE_BACKEND_PROVIDER=custom and VITE_API_BASE_URL.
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

  banners: {
    async getActiveBanners(): Promise<HeroBanner[]> {
      return apiRequest<HeroBanner[]>("/banners");
    },
  },

  orders: {
    async placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
      return apiRequest<PlaceOrderResult>("/orders", {
        method: "POST",
        body: JSON.stringify(input),
      });
    },

    async trackOrdersByPhone(phone: string): Promise<TrackedOrder[]> {
      return apiRequest<TrackedOrder[]>(
        `/orders/track?phone=${encodeURIComponent(phone)}`
      );
    },

    async getMyOrders(): Promise<AdminOrder[]> {
      return apiRequest<AdminOrder[]>("/orders/me");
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

    async deleteProductImage(pathOrUrl: string): Promise<void> {
      await apiRequest<void>(`/storage/${encodeURIComponent(pathOrUrl)}`, {
        method: "DELETE",
      });
    },

    async uploadBannerMedia(file: File, folder = "banners"): Promise<UploadImageResult> {
      return this.uploadProductImage(file, folder);
    },

    async deleteBannerMedia(pathOrUrl: string): Promise<void> {
      return this.deleteProductImage(pathOrUrl);
    },
  },

  auth: {
    async getSessionUser(): Promise<AuthUser | null> {
      try {
        return await apiRequest<AuthUser>("/auth/me");
      } catch {
        return null;
      }
    },

    async refreshSessionUser(): Promise<AuthUser | null> {
      return this.getSessionUser();
    },

    onAuthStateChange(): () => void {
      return () => {};
    },

    async signInWithPassword(email: string, password: string): Promise<AuthUser> {
      return apiRequest<AuthUser>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
    },

    async signUp(
      email: string,
      password: string,
      fullName?: string
    ): Promise<SignUpResult> {
      return apiRequest<SignUpResult>("/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password, fullName }),
      });
    },

    async signOut(): Promise<void> {
      await apiRequest<void>("/auth/logout", { method: "POST" });
    },
  },

  admin: {
    async getAllCategories(): Promise<AdminCategory[]> {
      return apiRequest<AdminCategory[]>("/admin/categories");
    },

    async saveCategory(input: CategoryInput, id?: string): Promise<AdminCategory> {
      const path = id ? `/admin/categories/${encodeURIComponent(id)}` : "/admin/categories";
      return apiRequest<AdminCategory>(path, {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(input),
      });
    },

    async deleteCategory(id: string): Promise<void> {
      await apiRequest<void>(`/admin/categories/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    },

    async getAllProducts(): Promise<AdminProduct[]> {
      return apiRequest<AdminProduct[]>("/admin/products");
    },

    async saveProduct(input: ProductInput, id?: string): Promise<AdminProduct> {
      const path = id ? `/admin/products/${encodeURIComponent(id)}` : "/admin/products";
      return apiRequest<AdminProduct>(path, {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(input),
      });
    },

    async deleteProduct(id: string): Promise<void> {
      await apiRequest<void>(`/admin/products/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    },

    async getAllReviews(): Promise<AdminReview[]> {
      return apiRequest<AdminReview[]>("/admin/reviews");
    },

    async saveReview(input: ReviewInput, id?: string): Promise<AdminReview> {
      const path = id ? `/admin/reviews/${encodeURIComponent(id)}` : "/admin/reviews";
      return apiRequest<AdminReview>(path, {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(input),
      });
    },

    async deleteReview(id: string): Promise<void> {
      await apiRequest<void>(`/admin/reviews/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    },

    async getAllBanners(): Promise<HeroBanner[]> {
      return apiRequest<HeroBanner[]>("/admin/banners");
    },

    async saveBanner(input: BannerInput, id?: string): Promise<HeroBanner> {
      const path = id ? `/admin/banners/${encodeURIComponent(id)}` : "/admin/banners";
      return apiRequest<HeroBanner>(path, {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(input),
      });
    },

    async deleteBanner(id: string): Promise<void> {
      await apiRequest<void>(`/admin/banners/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
    },

    async getAllOrders(): Promise<AdminOrder[]> {
      return apiRequest<AdminOrder[]>("/admin/orders");
    },

    async updateOrderStatus(orderId: string, status: OrderStatus): Promise<void> {
      await apiRequest<void>(`/admin/orders/${encodeURIComponent(orderId)}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
    },

    async deleteOrder(orderId: string): Promise<void> {
      await apiRequest<void>(`/admin/orders/${encodeURIComponent(orderId)}`, {
        method: "DELETE",
      });
    },

    async clearDummyProductsAndReviews(): Promise<void> {
      await apiRequest<void>("/admin/catalog/clear-products", { method: "DELETE" });
    },

    async clearCatalogData(): Promise<void> {
      await apiRequest<void>("/admin/catalog/clear", { method: "DELETE" });
    },
  },
};
