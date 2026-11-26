import { getBackendAdapter } from "@/services/providerRegistry";
import type { CustomerReview } from "@/types";

/**
 * Service abstraction for Customer Reviews.
 * Delegates to the active backend adapter (Supabase now, custom REST API later).
 */
export const reviewService = {
  getReviews(): Promise<CustomerReview[]> {
    return getBackendAdapter().reviews.getReviews();
  },
};
