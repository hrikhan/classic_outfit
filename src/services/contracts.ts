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

export interface UploadImageResult {
  path: string;
  url: string;
}

export interface SignUpResult {
  user: AuthUser | null;
  needsEmailConfirmation: boolean;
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

export interface BannerRepository {
  getActiveBanners(): Promise<HeroBanner[]>;
}

export interface OrderRepository {
  placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult>;
  trackOrdersByPhone(phone: string): Promise<TrackedOrder[]>;
  getMyOrders(): Promise<AdminOrder[]>;
}

export interface StorageRepository {
  getPublicImageUrl(pathOrUrl: string): string;
  uploadProductImage(file: File, folder?: string): Promise<UploadImageResult>;
  deleteProductImage(pathOrUrl: string): Promise<void>;
  uploadBannerMedia(file: File, folder?: string): Promise<UploadImageResult>;
  deleteBannerMedia(pathOrUrl: string): Promise<void>;
}

export interface AuthRepository {
  getSessionUser(): Promise<AuthUser | null>;
  refreshSessionUser(): Promise<AuthUser | null>;
  onAuthStateChange(callback: (user: AuthUser | null) => void): () => void;
  signInWithPassword(email: string, password: string): Promise<AuthUser>;
  signUp(email: string, password: string, fullName?: string): Promise<SignUpResult>;
  signOut(): Promise<void>;
}

export interface AdminRepository {
  getAllCategories(): Promise<AdminCategory[]>;
  saveCategory(input: CategoryInput, id?: string): Promise<AdminCategory>;
  deleteCategory(id: string): Promise<void>;
  getAllProducts(): Promise<AdminProduct[]>;
  saveProduct(input: ProductInput, id?: string): Promise<AdminProduct>;
  deleteProduct(id: string): Promise<void>;
  getAllReviews(): Promise<AdminReview[]>;
  saveReview(input: ReviewInput, id?: string): Promise<AdminReview>;
  deleteReview(id: string): Promise<void>;
  getAllBanners(): Promise<HeroBanner[]>;
  saveBanner(input: BannerInput, id?: string): Promise<HeroBanner>;
  deleteBanner(id: string): Promise<void>;
  getAllOrders(): Promise<AdminOrder[]>;
  updateOrderStatus(orderId: string, status: OrderStatus): Promise<void>;
  deleteOrder(orderId: string): Promise<void>;
  clearDummyProductsAndReviews(): Promise<void>;
  clearCatalogData(): Promise<void>;
}

export interface BackendAdapter {
  readonly name: "supabase" | "custom";
  readonly catalog: CatalogRepository;
  readonly reviews: ReviewRepository;
  readonly banners: BannerRepository;
  readonly orders: OrderRepository;
  readonly storage: StorageRepository;
  readonly auth: AuthRepository;
  readonly admin: AdminRepository;
}
