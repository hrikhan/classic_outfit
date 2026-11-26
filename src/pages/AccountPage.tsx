import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Package, ShoppingBag, ArrowRight } from "lucide-react";
import { authService } from "@/services/authService";
import { orderService } from "@/services/orderService";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import type { AdminOrder, AuthUser } from "@/types";

export const AccountPage: React.FC = () => {
  const navigate = useNavigate();
  const { items, subtotal, setDrawerOpen } = useCart();
  const { formatCurrency } = useLanguage();

  const [user, setUser] = useState<AuthUser | null>(null);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"orders" | "cart">("orders");

  useEffect(() => {
    let active = true;
    authService
      .getSessionUser()
      .then(async (sessionUser) => {
        if (!active) return;
        if (!sessionUser) {
          navigate("/login", { replace: true });
          return;
        }
        if (sessionUser.role === "admin") {
          navigate("/admin", { replace: true });
          return;
        }
        setUser(sessionUser);
        const myOrders = await orderService.getMyOrders();
        if (active) setOrders(myOrders);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-9 h-9 border-3 border-brand-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="py-8 sm:py-12 bg-brand-surface/40 min-h-[70vh]">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 space-y-6">
        <div className="bg-white rounded-3xl border border-gray-200 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary truncate">
              {user.fullName || "My Account"}
            </h1>
            <p className="text-xs text-brand-muted truncate">{user.email}</p>
          </div>

          <button
            type="button"
            onClick={() => authService.signOut().then(() => navigate("/", { replace: true }))}
            className="inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold px-4 py-2.5 rounded-xl min-h-[42px] shrink-0"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("orders")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold min-h-[42px] ${
              tab === "orders" ? "bg-brand-primary text-white" : "bg-white border border-gray-200 text-gray-700"
            }`}
          >
            <Package className="w-4 h-4" />
            <span>My Orders ({orders.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("cart")}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold min-h-[42px] ${
              tab === "cart" ? "bg-brand-primary text-white" : "bg-white border border-gray-200 text-gray-700"
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart ({items.reduce((s, i) => s + i.quantity, 0)})</span>
          </button>
        </div>

        {tab === "orders" ? (
          orders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-8 text-center space-y-3">
              <p className="text-sm text-brand-muted">You haven&apos;t placed an order yet.</p>
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-accent hover:underline"
              >
                Shop Collections <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                    <div>
                      <p className="font-mono text-sm font-bold text-brand-primary">
                        {order.orderNumber}
                      </p>
                      <p className="text-[11px] text-brand-muted">
                        {new Date(order.createdAt).toLocaleString()}
                      </p>
                    </div>
                    <span className="text-xs font-bold uppercase px-2.5 py-1 rounded-full bg-brand-accent-soft text-brand-accent">
                      {order.status}
                    </span>
                  </div>

                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs">
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="w-10 h-12 rounded-lg object-cover bg-brand-surface shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 truncate">{item.productName}</p>
                        <p className="text-brand-muted">
                          Qty {item.quantity}
                          {item.size ? ` • ${item.size}` : ""}
                        </p>
                      </div>
                      <span className="font-bold">{formatCurrency(item.lineTotal)}</span>
                    </div>
                  ))}

                  <div className="pt-2 border-t border-gray-100 flex justify-between text-sm font-bold">
                    <span>Total (COD)</span>
                    <span className="text-brand-accent">{formatCurrency(order.totalAmount)}</span>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
            {items.length === 0 ? (
              <p className="text-sm text-brand-muted text-center py-6">Your cart is empty.</p>
            ) : (
              <>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.key} className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-14 rounded-lg object-cover bg-brand-surface shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm font-semibold truncate">{item.name}</p>
                        <p className="text-[11px] text-brand-muted">
                          Qty {item.quantity}
                          {item.size ? ` • ${item.size}` : ""}
                        </p>
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-brand-accent">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row gap-2.5 justify-between sm:items-center">
                  <p className="text-sm font-bold">Subtotal: {formatCurrency(subtotal)}</p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(true)}
                      className="px-4 py-2.5 rounded-xl border border-gray-200 text-xs font-bold min-h-[42px]"
                    >
                      Edit Cart
                    </button>
                    <Link
                      to="/checkout"
                      className="px-5 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-accent text-white text-xs font-bold flex items-center gap-1.5 min-h-[42px]"
                    >
                      Checkout <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
