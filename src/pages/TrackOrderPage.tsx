import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, PackageCheck, Clock, Truck, CheckCircle2, XCircle } from "lucide-react";
import { orderService } from "@/services/orderService";
import { useLanguage } from "@/context/LanguageContext";
import type { OrderStatus, TrackedOrder } from "@/types";

const STATUS_STYLE: Record<OrderStatus, { label: string; badge: string }> = {
  pending: { label: "Pending", badge: "bg-amber-50 text-amber-700 border-amber-200" },
  confirmed: { label: "Confirmed", badge: "bg-blue-50 text-blue-700 border-blue-200" },
  shipped: { label: "Shipped", badge: "bg-purple-50 text-purple-700 border-purple-200" },
  delivered: { label: "Delivered", badge: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  cancelled: { label: "Cancelled", badge: "bg-red-50 text-red-700 border-red-200" },
};

const StatusIcon: React.FC<{ status: OrderStatus }> = ({ status }) => {
  if (status === "delivered") return <CheckCircle2 className="w-4 h-4 text-emerald-600" />;
  if (status === "cancelled") return <XCircle className="w-4 h-4 text-red-600" />;
  if (status === "shipped") return <Truck className="w-4 h-4 text-purple-600" />;
  if (status === "confirmed") return <PackageCheck className="w-4 h-4 text-blue-600" />;
  return <Clock className="w-4 h-4 text-amber-600" />;
};

export const TrackOrderPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { formatCurrency, language } = useLanguage();

  const initialPhone = searchParams.get("phone") || "";
  const [phone, setPhone] = useState(initialPhone);
  const [orders, setOrders] = useState<TrackedOrder[]>([]);
  const [searched, setSearched] = useState(false);
  const [manualLoading, setManualLoading] = useState(false);
  const [loadedPhone, setLoadedPhone] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const runLookup = async (targetPhone: string) => {
    const trimmed = targetPhone.trim();
    if (!trimmed) return;
    setManualLoading(true);
    setError(null);
    try {
      const list = await orderService.trackOrdersByPhone(trimmed);
      setOrders(list);
      setSearched(true);
      setLoadedPhone(trimmed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not find orders.");
      setOrders([]);
    } finally {
      setManualLoading(false);
    }
  };

  useEffect(() => {
    const trimmed = initialPhone.trim();
    if (!trimmed) return;
    let active = true;

    orderService
      .trackOrdersByPhone(trimmed)
      .then((list) => {
        if (!active) return;
        setOrders(list);
        setSearched(true);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Could not find orders.");
        setOrders([]);
      })
      .finally(() => {
        if (active) setLoadedPhone(trimmed);
      });

    return () => {
      active = false;
    };
  }, [initialPhone]);

  const loading =
    manualLoading ||
    (Boolean(initialPhone.trim()) && loadedPhone !== initialPhone.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = phone.trim();
    if (!trimmed) return;
    if (trimmed === initialPhone.trim()) {
      void runLookup(trimmed);
    } else {
      setSearchParams({ phone: trimmed });
    }
  };

  return (
    <div className="py-8 sm:py-12 bg-brand-surface/40 min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-3 sm:px-6 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-brand-primary">
            {language === "bn" ? "অর্ডার ট্র্যাক করুন" : "Track Your Order"}
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted">
            {language === "bn"
              ? "লগইন ছাড়াই আপনার মোবাইল নম্বর দিয়ে অর্ডারের অবস্থা দেখুন।"
              : "Enter your mobile number used during checkout — no login required."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-3 sm:p-4 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row gap-2.5"
        >
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="017XXXXXXXX"
            required
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brand-accent min-h-[44px]"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-accent text-white font-bold text-sm px-5 py-2.5 rounded-xl min-h-[44px] disabled:opacity-60"
          >
            <Search className="w-4 h-4" />
            <span>{loading ? "Checking..." : "Track Order"}</span>
          </button>
        </form>

        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        {searched && !loading && !error && orders.length === 0 && (
          <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-8 text-center text-sm text-brand-muted">
            No orders found for <strong>{phone}</strong>.
          </div>
        )}

        <div className="space-y-4">
          {orders.map((order) => {
            const st = STATUS_STYLE[order.status] ?? STATUS_STYLE.pending;
            return (
              <div
                key={order.orderNumber}
                className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 space-y-4 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
                  <div>
                    <p className="font-mono text-sm sm:text-base font-extrabold text-brand-primary">
                      {order.orderNumber}
                    </p>
                    <p className="text-[11px] text-brand-muted">
                      {new Date(order.createdAt).toLocaleString()} •{" "}
                      {order.deliveryArea === "tangail" ? "Tangail" : "Outside Tangail"}
                    </p>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${st.badge}`}
                  >
                    <StatusIcon status={order.status} />
                    <span>{st.label}</span>
                  </span>
                </div>

                <div className="space-y-2.5">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="w-12 h-14 rounded-lg object-cover bg-brand-surface shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-gray-900 truncate">
                          {item.productName}
                        </p>
                        <p className="text-[11px] text-brand-muted">
                          Qty {item.quantity}
                          {item.size ? ` • ${item.size}` : ""}
                          {item.color ? ` • ${item.color}` : ""}
                        </p>
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-gray-900 shrink-0">
                        {formatCurrency(item.lineTotal)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-sm font-bold">
                  <span className="text-brand-muted text-xs">Total (Cash on Delivery)</span>
                  <span className="text-brand-accent">{formatCurrency(order.totalAmount)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
