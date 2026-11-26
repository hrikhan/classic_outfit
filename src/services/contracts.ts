import type { Category, CustomerReview, FilterState, Gender, Product } from "@/types";

export interface UploadImageResult {
  path: string;
  url: string;
}

export interface CatalogRepository {
  getProducts(filter?: FilterState): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  getProductsByCategory(categorySlug: string): Promise<Product[]>;
  getLadiesProducts(): Promise<Product[]>;
  getMensProducts(): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  getBestSellers(): Promise<Product[]>;
  getNewArrivals(limit?: number): Promise<Product[]>;
  getCategories(gender?: Gender): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  getRelatedProducts(
    currentSlug: string,
    categorySlug: string,
    limit?: number
  ): Promise<Product[]>;
}

export interface ReviewRepository {
  getReviews(): Promise<CustomerReview[]>;
}

export interface StorageRepository {
  getPublicImageUrl(pathOrUrl: string): string;
  uploadProductImage(file: File, folder?: string): Promise<UploadImageResult>;
  deleteProductImage(path: string): Promise<void>;
}

export interface BackendAdapter {
  readonly name: "supabase" | "custom" | "mock";
  readonly catalog: CatalogRepository;
  readonly reviews: ReviewRepository;
  readonly storage: StorageRepository;
}
