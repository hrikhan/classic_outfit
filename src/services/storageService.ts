import type { UploadImageResult } from "@/services/contracts";
import { getBackendAdapter } from "@/services/providerRegistry";

/**
 * Service abstraction for Product & Banner Media Storage.
 */
export const storageService = {
  getPublicImageUrl(pathOrUrl: string): string {
    return getBackendAdapter().storage.getPublicImageUrl(pathOrUrl);
  },

  uploadProductImage(file: File, folder?: string): Promise<UploadImageResult> {
    return getBackendAdapter().storage.uploadProductImage(file, folder);
  },

  deleteProductImage(pathOrUrl: string): Promise<void> {
    return getBackendAdapter().storage.deleteProductImage(pathOrUrl);
  },

  uploadBannerMedia(file: File, folder?: string): Promise<UploadImageResult> {
    return getBackendAdapter().storage.uploadBannerMedia(file, folder);
  },

  deleteBannerMedia(pathOrUrl: string): Promise<void> {
    return getBackendAdapter().storage.deleteBannerMedia(pathOrUrl);
  },
};
