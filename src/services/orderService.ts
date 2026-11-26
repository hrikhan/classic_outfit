import { getBackendAdapter } from "@/services/providerRegistry";
import type {
  AdminOrder,
  PlaceOrderInput,
  PlaceOrderResult,
  TrackedOrder,
} from "@/types";

export const orderService = {
  placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
    return getBackendAdapter().orders.placeOrder(input);
  },

  trackOrdersByPhone(phone: string): Promise<TrackedOrder[]> {
    return getBackendAdapter().orders.trackOrdersByPhone(phone);
  },

  getMyOrders(): Promise<AdminOrder[]> {
    return getBackendAdapter().orders.getMyOrders();
  },
};
