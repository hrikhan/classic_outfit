import { getBackendAdapter } from "@/services/providerRegistry";
import type { HeroBanner } from "@/types";

export const bannerService = {
  getActiveBanners(): Promise<HeroBanner[]> {
    return getBackendAdapter().banners.getActiveBanners();
  },
};
