import type { UploadImageResult } from "@/services/contracts";
import { getBackendAdapter } from "@/services/providerRegistry";

/**
 * Service abstraction for Product Image Storage.
 * Uses Supabase Storage ("product-images" bucket) now and swaps cleanly for a custom backend later.
 */
export const storageService = {
  getPublicImageUrl(pathOrUrl: string): string {
    return getBackendAdapter().storage.getPublicImageUrl(pathOrUrl);
  },

  uploadProductImage(file: File, folder?: string): Promise<UploadImageResult> {
    return getBackendAdapter().storage.uploadProductImage(file, folder);
  },

  deleteProductImage(path: string): Promise<void> {
    return getBackendAdapter().storage.deleteProductImage(path);
  },
};
