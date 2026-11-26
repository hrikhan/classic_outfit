import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutGrid,
  Package,
  ShoppingBag,
  MessageSquareQuote,
  Image as ImageIcon,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { authService } from "@/services/authService";
import { adminService } from "@/services/adminService";
import { AdminAuthView } from "@/components/admin/AdminAuthView";
import { BannerManager } from "@/components/admin/BannerManager";
import { CategoryManager } from "@/components/admin/CategoryManager";
import { OrderManager } from "@/components/admin/OrderManager";
import { ProductManager } from "@/components/admin/ProductManager";
import { ReviewManager } from "@/components/admin/ReviewManager";
import type {
  AdminCategory,
  AdminOrder,
  AdminProduct,
  AdminReview,
  AuthUser,
  HeroBanner,
} from "@/types";

type AdminTab = "orders" | "products" | "categories" | "banners" | "reviews";

export const AdminPage: React.FC = () => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("orders");

  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [banners, setBanners] = useState<HeroBanner[]>([]);
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);
  const [clearingDb, setClearingDb] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadAdminData = useCallback(async () => {
    setLoadError(null);
    try {
      const [ords, cats, prods, bans, revs] = await Promise.all([
        adminService.getAllOrders(),
        adminService.getAllCategories(),
        adminService.getAllProducts(),
        adminService.getAllBanners(),
        adminService.getAllReviews(),
      ]);
      setOrders(ords);
      setCategories(cats);
      setProducts(prods);
      setBanners(bans);
      setReviews(revs);
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : "Failed to load admin dashboard data."
      );
    }
  }, []);

  useEffect(() => {
    let active = true;
    authService
      .getSessionUser()
      .then((sessionUser) => {
        if (active) setUser(sessionUser);
      })
      .finally(() => {
        if (active) setAuthReady(true);
      });

    const unsubscribe = authService.onAuthStateChange((nextUser) => {
      if (active) setUser(nextUser);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (user?.role !== "admin") return;
    let active = true;

    Promise.all([
      adminService.getAllOrders(),
      adminService.getAllCategories(),
      adminService.getAllProducts(),
      adminService.getAllBanners(),
      adminService.getAllReviews(),
    ])
      .then(([ords, cats, prods, bans, revs]) => {
        if (!active) return;
        setOrders(ords);
        setCategories(cats);
        setProducts(prods);
        setBanners(bans);
        setReviews(revs);
        setLoadError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setLoadError(
          err instanceof Error ? err.message : "Failed to load admin dashboard data."
        );
      })
      .finally(() => {
        if (active) setLoadedUserId(user.id);
      });

    return () => {
      active = false;
    };
  }, [user]);

  const loadingData = user?.role === "admin" && loadedUserId !== user.id;

  const handleClearProductsAndReviews = async () => {
    const confirmed = window.confirm(
      "Remove all dummy products and customer reviews while keeping your categories? This cannot be undone."
    );
    if (!confirmed) return;

    setClearingDb(true);
    setLoadError(null);
    try {
      await adminService.clearDummyProductsAndReviews();
      await loadAdminData();
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Failed to clear products.");
    } finally {
      setClearingDb(false);
    }
  };

  const handleClearDatabase = async () => {
    const confirmed = window.confirm(
      "Clear all products, categories, banners, and reviews from the database? This cannot be undone."
    );
    if (!confirmed) return;

    setClearingDb(true);
    setLoadError(null);
    try {
      await adminService.clearCatalogData();
      await loadAdminData();
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Failed to clear database.");
    } finally {
      setClearingDb(false);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-brand-surface flex items-center justify-center">
        <div className="w-10 h-10 border-3 border-brand-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return <AdminAuthView user={user} onAuthenticated={setUser} />;
  }

  const hasDummyProductsOrReviews = products.length > 0 || reviews.length > 0;
  const hasAnyRows =
    products.length > 0 ||
    categories.length > 0 ||
    banners.length > 0 ||
    reviews.length > 0;

  return (
    <div className="min-h-screen bg-brand-surface flex flex-col">
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3" /> Admin CMS
              </span>
              <h1 className="font-serif text-base sm:text-xl font-bold text-brand-primary truncate">
                CLASSIC OUTFIT
              </h1>
            </div>
            <p className="text-[11px] text-brand-muted truncate">{user.email}</p>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {hasDummyProductsOrReviews && (
              <button
                type="button"
                onClick={handleClearProductsAndReviews}
                disabled={clearingDb}
                title="Remove dummy products & reviews (keep categories)"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 text-xs font-semibold text-amber-800 min-h-[40px] disabled:opacity-60"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden md:inline">
                  {clearingDb ? "Clearing..." : "Clear Products"}
                </span>
              </button>
            )}
            {hasAnyRows && (
              <button
                type="button"
                onClick={handleClearDatabase}
                disabled={clearingDb}
                title="Clear all products, categories, banners & reviews"
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-700 min-h-[40px] disabled:opacity-60"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Clear All</span>
              </button>
            )}
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 min-h-[40px]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Store</span>
            </Link>
            <button
              type="button"
              onClick={() => authService.signOut().then(() => setUser(null))}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800 min-h-[40px]"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: "orders", label: `Orders (${orders.length})`, icon: ShoppingBag },
              { id: "products", label: `Products (${products.length})`, icon: Package },
              { id: "categories", label: `Categories (${categories.length})`, icon: LayoutGrid },
              { id: "banners", label: `Banners (${banners.length})`, icon: ImageIcon },
              { id: "reviews", label: `Reviews (${reviews.length})`, icon: MessageSquareQuote },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as AdminTab)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold shrink-0 min-h-[40px] transition-colors ${
                    active
                      ? "bg-brand-primary text-white"
                      : "bg-brand-surface text-gray-700 hover:bg-gray-200/60"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-6">
        {loadError && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
            {loadError}
          </div>
        )}

        {loadingData ? (
          <div className="py-20 flex justify-center">
            <div className="w-9 h-9 border-3 border-brand-accent border-t-transparent rounded-full animate-spin" />
          </div>
        ) : activeTab === "orders" ? (
          <OrderManager orders={orders} onRefresh={loadAdminData} />
        ) : activeTab === "products" ? (
          <ProductManager
            products={products}
            categories={categories}
            onRefresh={loadAdminData}
          />
        ) : activeTab === "categories" ? (
          <CategoryManager categories={categories} onRefresh={loadAdminData} />
        ) : activeTab === "banners" ? (
          <BannerManager banners={banners} onRefresh={loadAdminData} />
        ) : (
          <ReviewManager reviews={reviews} onRefresh={loadAdminData} />
        )}
      </main>
    </div>
  );
};
