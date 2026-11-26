import { getBackendAdapter } from "@/services/providerRegistry";
import type {
  AdminCategory,
  AdminOrder,
  AdminProduct,
  AdminReview,
  BannerInput,
  CategoryInput,
  HeroBanner,
  OrderStatus,
  ProductInput,
  ReviewInput,
} from "@/types";

export const adminService = {
  getAllCategories(): Promise<AdminCategory[]> {
    return getBackendAdapter().admin.getAllCategories();
  },

  saveCategory(input: CategoryInput, id?: string): Promise<AdminCategory> {
    return getBackendAdapter().admin.saveCategory(input, id);
  },

  deleteCategory(id: string): Promise<void> {
    return getBackendAdapter().admin.deleteCategory(id);
  },

  getAllProducts(): Promise<AdminProduct[]> {
    return getBackendAdapter().admin.getAllProducts();
  },

  saveProduct(input: ProductInput, id?: string): Promise<AdminProduct> {
    return getBackendAdapter().admin.saveProduct(input, id);
  },

  deleteProduct(id: string): Promise<void> {
    return getBackendAdapter().admin.deleteProduct(id);
  },

  getAllReviews(): Promise<AdminReview[]> {
    return getBackendAdapter().admin.getAllReviews();
  },

  saveReview(input: ReviewInput, id?: string): Promise<AdminReview> {
    return getBackendAdapter().admin.saveReview(input, id);
  },

  deleteReview(id: string): Promise<void> {
    return getBackendAdapter().admin.deleteReview(id);
  },

  getAllBanners(): Promise<HeroBanner[]> {
    return getBackendAdapter().admin.getAllBanners();
  },

  saveBanner(input: BannerInput, id?: string): Promise<HeroBanner> {
    return getBackendAdapter().admin.saveBanner(input, id);
  },

  deleteBanner(id: string): Promise<void> {
    return getBackendAdapter().admin.deleteBanner(id);
  },

  getAllOrders(): Promise<AdminOrder[]> {
    return getBackendAdapter().admin.getAllOrders();
  },

  updateOrderStatus(orderId: string, status: OrderStatus): Promise<void> {
    return getBackendAdapter().admin.updateOrderStatus(orderId, status);
  },

  deleteOrder(orderId: string): Promise<void> {
    return getBackendAdapter().admin.deleteOrder(orderId);
  },

  clearDummyProductsAndReviews(): Promise<void> {
    return getBackendAdapter().admin.clearDummyProductsAndReviews();
  },

  clearCatalogData(): Promise<void> {
    return getBackendAdapter().admin.clearCatalogData();
  },
};
