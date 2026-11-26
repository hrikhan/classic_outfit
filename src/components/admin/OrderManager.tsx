import React, { useState } from "react";
import { Phone, MapPin, MessageCircle, Trash2 } from "lucide-react";
import { adminService } from "@/services/adminService";
import { formatPrice } from "@/utils/currency";
import type { AdminOrder, OrderStatus } from "@/types";

interface OrderManagerProps {
  orders: AdminOrder[];
  onRefresh: () => Promise<void>;
}

const ORDER_STATUSES: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];

export const OrderManager: React.FC<OrderManagerProps> = ({ orders, onRefresh }) => {
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const visibleOrders =
    filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const handleStatusChange = async (orderId: string, nextStatus: OrderStatus) => {
    setBusyId(orderId);
    setError(null);
    try {
      await adminService.updateOrderStatus(orderId, nextStatus);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update order status.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (order: AdminOrder) => {
    if (!window.confirm(`Delete order ${order.orderNumber}?`)) return;
    setBusyId(order.id);
    setError(null);
    try {
      await adminService.deleteOrder(order.id);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete order.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary">
            Orders ({orders.length})
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted">
            Manage guest &amp; customer Cash on Delivery orders.
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {(["all", ...ORDER_STATUSES] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize shrink-0 min-h-[36px] ${
                filter === status
                  ? "bg-brand-primary text-white"
                  : "bg-white border border-gray-200 text-gray-700"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}

      {visibleOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-8 text-center text-sm text-brand-muted">
          No orders in this status yet.
        </div>
      ) : (
        <div className="space-y-4">
          {visibleOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 space-y-3 shadow-2xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-sm font-extrabold text-brand-primary">
                      {order.orderNumber}
                    </span>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-brand-surface text-gray-700">
                      {order.userId ? "Registered" : "Guest"}
                    </span>
                  </div>
                  <p className="text-[11px] text-brand-muted">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={order.status}
                    disabled={busyId === order.id}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value as OrderStatus)
                    }
                    className="px-3 py-2 rounded-xl border border-gray-200 text-xs font-bold capitalize bg-brand-surface min-h-[38px]"
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDelete(order)}
                    disabled={busyId === order.id}
                    aria-label="Delete order"
                    className="p-2 rounded-xl text-red-600 hover:bg-red-50 min-h-[38px] min-w-[38px] flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <p className="font-bold text-gray-900">{order.customerName}</p>
                  <div className="flex items-center gap-3 flex-wrap">
                    <a
                      href={`tel:88${order.customerPhone}`}
                      className="inline-flex items-center gap-1 text-brand-accent font-semibold"
                    >
                      <Phone className="w-3.5 h-3.5" /> {order.customerPhone}
                    </a>
                    <a
                      href={`https://wa.me/88${order.customerPhone}?text=${encodeURIComponent(
                        `Hello ${order.customerName}, your CLASSIC OUTFIT order ${order.orderNumber} status is: ${order.status}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-700 font-semibold"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                    </a>
                  </div>
                  <p className="text-brand-muted flex items-start gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-brand-accent" />
                    <span>
                      {order.deliveryAddress} (
                      {order.deliveryArea === "tangail" ? "Tangail" : "Outside Tangail"})
                    </span>
                  </p>
                  {order.customerNote && (
                    <p className="text-[11px] text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
                      Note: {order.customerNote}
                    </p>
                  )}
                </div>

                <div className="space-y-2 bg-brand-surface/60 p-3 rounded-xl">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2">
                      <span className="truncate">
                        {item.productName} × {item.quantity}
                        {item.size ? ` (${item.size})` : ""}
                      </span>
                      <span className="font-bold shrink-0">
                        {formatPrice(item.lineTotal)}
                      </span>
                    </div>
                  ))}
                  <div className="pt-1.5 border-t border-gray-200 flex justify-between font-extrabold text-brand-primary">
                    <span>Total (incl. delivery)</span>
                    <span className="text-brand-accent">
                      {formatPrice(order.totalAmount)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
