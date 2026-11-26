import React from "react";
import { Link } from "react-router-dom";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { BRAND_WHATSAPP_NUMBER } from "@/constants";

export const CartDrawer: React.FC = () => {
  const { items, subtotal, drawerOpen, setDrawerOpen, updateQuantity, removeItem } = useCart();
  const { t, formatCurrency } = useLanguage();

  if (!drawerOpen) return null;

  const handleCartWhatsApp = () => {
    const lines = [
      "Hi CLASSIC OUTFIT,",
      "I want to order:",
      ...items.map(
        (item, idx) =>
          `${idx + 1}. ${item.name}${item.size ? ` (${item.size})` : ""}${
            item.color ? ` [${item.color}]` : ""
          } x ${item.quantity} = ${formatCurrency(item.price * item.quantity)}`
      ),
      `Subtotal: ${formatCurrency(subtotal)}`,
    ];
    const url = `https://wa.me/${BRAND_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        onClick={() => setDrawerOpen(false)}
      />

      <aside className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col z-50">
        <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-brand-accent" />
            <h2 className="font-serif text-lg font-bold text-brand-primary">
              {t("cart")} ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close cart"
            className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-gray-300 mx-auto" />
              <p className="text-sm text-brand-muted">{t("emptyCart")}</p>
              <Link
                to="/products"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-accent hover:underline"
              >
                {t("continueShopping")} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-3 p-3 rounded-2xl border border-gray-100 bg-brand-surface/40"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-20 rounded-xl object-cover shrink-0 bg-white"
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="font-semibold text-xs sm:text-sm text-gray-900 line-clamp-1 hover:text-brand-accent"
                    >
                      {item.name}
                    </Link>
                    {(item.size || item.color) && (
                      <p className="text-[11px] text-brand-muted mt-0.5 truncate">
                        {[item.size, item.color].filter(Boolean).join(" • ")}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2">
                    <span className="font-bold text-sm text-brand-accent">
                      {formatCurrency(item.price * item.quantity)}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <div className="inline-flex items-center border border-gray-200 rounded-lg bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-brand-accent"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-brand-accent"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label="Remove item"
                        className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-red-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-white space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-brand-muted font-medium">{t("subtotal")}</span>
              <span className="font-extrabold text-lg text-brand-primary">
                {formatCurrency(subtotal)}
              </span>
            </div>

            <Link
              to="/checkout"
              onClick={() => setDrawerOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-accent text-white font-bold text-sm py-3 px-4 rounded-xl transition-colors min-h-[44px]"
            >
              <span>{t("proceedCheckout")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={handleCartWhatsApp}
              className="w-full flex items-center justify-center gap-2 bg-[#25D366]/15 hover:bg-[#25D366] text-[#15803D] hover:text-white border border-[#25D366]/30 font-bold text-xs py-2.5 px-4 rounded-xl transition-colors min-h-[42px]"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>{t("orderWhatsAppPrice")}</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
