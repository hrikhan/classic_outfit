import { getBackendAdapter } from "@/services/providerRegistry";
import type {
  AdminCategory,
  AdminProduct,
  AdminReview,
  CategoryInput,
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
};
