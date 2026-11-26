import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, MessageCircle, ShoppingBag, Truck, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { authService } from "@/services/authService";
import { orderService } from "@/services/orderService";
import { BRAND_WHATSAPP_NUMBER } from "@/constants";
import type { DeliveryArea, PlaceOrderResult } from "@/types";

export const CheckoutPage: React.FC = () => {
  const { items, subtotal, clearCart } = useCart();
  const { formatCurrency, language } = useLanguage();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryArea, setDeliveryArea] = useState<DeliveryArea>("tangail");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<PlaceOrderResult | null>(null);
  const [confirmedItemsSnapshot, setConfirmedItemsSnapshot] = useState(items);

  useEffect(() => {
    authService
      .getSessionUser()
      .then((user) => {
        if (!user) return;
        if (user.fullName) setCustomerName((prev) => prev || user.fullName || "");
        if (user.phone) setCustomerPhone((prev) => prev || user.phone || "");
      })
      .catch(() => {});
  }, []);

  const deliveryCharge = deliveryArea === "tangail" ? 60 : 120;
  const totalAmount = subtotal + deliveryCharge;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setSubmitting(true);
    setError(null);
    try {
      const snapshot = [...items];
      const result = await orderService.placeOrder({
        customerName,
        customerPhone,
        deliveryArea,
        deliveryAddress,
        customerNote,
        items: items.map((item) => ({
          productId: item.productId,
          size: item.size,
          color: item.color,
          quantity: item.quantity,
        })),
      });
      setConfirmedItemsSnapshot(snapshot);
      setConfirmedOrder(result);
      clearCart();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not place order. Please check your details."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    const waLines = [
      `Hi CLASSIC OUTFIT,`,
      `I placed an order (${confirmedOrder.orderNumber}):`,
      ...confirmedItemsSnapshot.map(
        (i, idx) =>
          `${idx + 1}. ${i.name}${i.size ? ` (${i.size})` : ""}${
            i.color ? ` [${i.color}]` : ""
          } x ${i.quantity}`
      ),
      `Total (with delivery): ${formatCurrency(confirmedOrder.totalAmount)}`,
      `Phone: ${customerPhone}`,
      `Address: ${deliveryAddress}`,
    ];
    const waUrl = `https://wa.me/${BRAND_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      waLines.join("\n")
    )}`;

    return (
      <div className="max-w-xl mx-auto px-4 py-12 sm:py-16">
        <div className="bg-white rounded-3xl border border-emerald-200 p-6 sm:p-8 text-center space-y-5 shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary">
              {language === "bn" ? "অর্ডার সম্পন্ন হয়েছে!" : "Order Confirmed!"}
            </h1>
            <p className="text-xs sm:text-sm text-brand-muted">
              {language === "bn"
                ? "আপনার অর্ডার নম্বর সংরক্ষণ করুন এবং মোবাইল নম্বর দিয়ে ট্র্যাক করুন।"
                : "Save your order number. You can track it anytime using your mobile number."}
            </p>
          </div>

          <div className="bg-brand-surface rounded-2xl p-4 border border-gray-200 space-y-1.5">
            <p className="text-[11px] uppercase tracking-wider text-brand-muted font-semibold">
              Order Number
            </p>
            <p className="font-mono text-xl font-extrabold text-brand-accent">
              {confirmedOrder.orderNumber}
            </p>
            <p className="text-sm font-bold text-brand-primary">
              Total (COD): {formatCurrency(confirmedOrder.totalAmount)}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <Link
              to={`/track-order?phone=${encodeURIComponent(customerPhone)}`}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-accent text-white font-bold text-sm py-3 px-4 rounded-xl min-h-[44px]"
            >
              <span>{language === "bn" ? "অর্ডার ট্র্যাক করুন" : "Track Order"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold text-sm py-3 px-4 rounded-xl min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp Copy</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
        <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto" />
        <h1 className="font-serif text-2xl font-bold text-brand-primary">
          {language === "bn" ? "আপনার কার্ট খালি" : "Your Cart Is Empty"}
        </h1>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-accent text-white font-semibold text-sm px-6 py-3 rounded-xl min-h-[44px]"
        >
          <span>{language === "bn" ? "পোশাক দেখুন" : "Browse Collection"}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="py-6 sm:py-10 bg-brand-surface/50">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-brand-primary">
            {language === "bn" ? "চেকআউট (লগইন ছাড়াই অর্ডার)" : "Checkout — Cash on Delivery"}
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted mt-1">
            {language === "bn"
              ? "নাম ও মোবাইল নম্বর দিয়ে সহজেই অর্ডার করুন।"
              : "No account required. Just enter your name, mobile number, and delivery address."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white rounded-3xl border border-gray-200 p-5 sm:p-7 space-y-4 shadow-2xs"
          >
            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your full name"
                  required
                  minLength={2}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Delivery Area
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { id: "tangail", label: "Nagurpur / Tangail", fee: 60 },
                  { id: "outside", label: "Outside Tangail (All BD)", fee: 120 },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDeliveryArea(opt.id as DeliveryArea)}
                    className={`flex items-center justify-between px-3.5 py-3 rounded-xl border text-xs font-semibold min-h-[44px] transition-colors ${
                      deliveryArea === opt.id
                        ? "border-brand-accent bg-brand-accent-soft text-brand-accent"
                        : "border-gray-200 bg-white text-gray-700"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span>{formatCurrency(opt.fee)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Full Delivery Address
              </label>
              <textarea
                rows={3}
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder="House/Village, Bazar, Thana, District..."
                required
                minLength={5}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Order Note (Optional)
              </label>
              <input
                type="text"
                value={customerNote}
                onChange={(e) => setCustomerNote(e.target.value)}
                placeholder="Any delivery instruction..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 rounded-xl">
              <Truck className="w-4 h-4 shrink-0" />
              <span>Payment Method: Cash on Delivery (Inspect parcel before paying)</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-brand-primary hover:bg-brand-accent text-white font-bold text-sm sm:text-base py-3.5 px-5 rounded-xl transition-colors min-h-[48px] disabled:opacity-60"
            >
              {submitting
                ? "Confirming Order..."
                : `Confirm Order • ${formatCurrency(totalAmount)}`}
            </button>
          </form>

          {/* Right Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-gray-200 p-5 sm:p-6 space-y-4 sticky top-24">
              <h2 className="font-serif text-lg font-bold text-brand-primary">
                Order Summary ({items.reduce((s, i) => s + i.quantity, 0)})
              </h2>

              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.key} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-14 rounded-lg object-cover shrink-0 bg-brand-surface"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-900 truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-brand-muted">
                        Qty {item.quantity}
                        {item.size ? ` • ${item.size}` : ""}
                        {item.color ? ` • ${item.color}` : ""}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-brand-primary shrink-0">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-gray-100 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between text-brand-muted">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-brand-muted">
                  <span>Delivery Charge</span>
                  <span>{formatCurrency(deliveryCharge)}</span>
                </div>
                <div className="flex justify-between font-extrabold text-base text-brand-primary pt-2 border-t border-gray-100">
                  <span>Total (COD)</span>
                  <span className="text-brand-accent">{formatCurrency(totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
