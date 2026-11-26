import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutGrid,
  Package,
  MessageSquareQuote,
  LogOut,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { authService } from "@/services/authService";
import { adminService } from "@/services/adminService";
import { AdminAuthView } from "@/components/admin/AdminAuthView";
import { CategoryManager } from "@/components/admin/CategoryManager";
import { ProductManager } from "@/components/admin/ProductManager";
import { ReviewManager } from "@/components/admin/ReviewManager";
import type { AdminCategory, AdminProduct, AdminReview, AuthUser } from "@/types";

type AdminTab = "products" | "categories" | "reviews";

export const AdminPage: React.FC = () => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>("products");

  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadAdminData = useCallback(async () => {
    setLoadError(null);
    try {
      const [cats, prods, revs] = await Promise.all([
        adminService.getAllCategories(),
        adminService.getAllProducts(),
        adminService.getAllReviews(),
      ]);
      setCategories(cats);
      setProducts(prods);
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
      adminService.getAllCategories(),
      adminService.getAllProducts(),
      adminService.getAllReviews(),
    ])
      .then(([cats, prods, revs]) => {
        if (!active) return;
        setCategories(cats);
        setProducts(prods);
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

  return (
    <div className="min-h-screen bg-brand-surface flex flex-col">
      {/* Sticky Mobile-Friendly Admin Top Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
                <ShieldCheck className="w-3 h-3" /> Admin
              </span>
              <h1 className="font-serif text-base sm:text-xl font-bold text-brand-primary truncate">
                CLASSIC OUTFIT
              </h1>
            </div>
            <p className="text-[11px] text-brand-muted truncate">{user.email}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 min-h-[40px]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Store</span>
            </Link>
            <button
              type="button"
              onClick={() => authService.signOut().then(() => setUser(null))}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800 min-h-[40px]"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Scrollable Mobile Tabs */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: "products", label: `Products (${products.length})`, icon: Package },
              { id: "categories", label: `Categories (${categories.length})`, icon: LayoutGrid },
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
        ) : activeTab === "products" ? (
          <ProductManager
            products={products}
            categories={categories}
            onRefresh={loadAdminData}
          />
        ) : activeTab === "categories" ? (
          <CategoryManager categories={categories} onRefresh={loadAdminData} />
        ) : (
          <ReviewManager reviews={reviews} onRefresh={loadAdminData} />
        )}
      </main>
    </div>
  );
};
