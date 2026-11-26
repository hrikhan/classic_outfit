import React, { useEffect, useState, useMemo } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { productService } from "@/services/productService";
import type { Product, Category, Gender } from "@/types";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SlidersHorizontal, X, ArrowUpDown, Sparkles } from "lucide-react";

export const ProductsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Derive filters directly from URL (Single Source of Truth)
  const selectedGender = (searchParams.get("gender") as Gender | null) || "all";
  const searchQuery = searchParams.get("q") || "";
  const selectedSort = (searchParams.get("sortBy") as "featured" | "price-asc" | "price-desc" | "newest") || "featured";

  useEffect(() => {
    let active = true;
    async function loadData() {
      setLoading(true);
      try {
        const [cats, allProducts] = await Promise.all([
          productService.getCategories(),
          productService.getProducts(),
        ]);

        if (!active) return;
        setCategories(cats);

        if (slug) {
          const cat = cats.find((c) => c.slug === slug);
          setCurrentCategory(cat || null);
        } else {
          setCurrentCategory(null);
        }

        setProducts(allProducts);
      } catch (err) {
        console.error("Failed to load products:", err);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadData();
    return () => {
      active = false;
    };
  }, [slug]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category slug if in route `/category/:slug`
    if (slug) {
      result = result.filter((p) => p.categorySlug.toLowerCase() === slug.toLowerCase());
    }

    // Filter by gender
    if (selectedGender !== "all") {
      result = result.filter((p) => p.gender === selectedGender);
    }

    // Search query
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.fabric && p.fabric.toLowerCase().includes(q))
      );
    }

    // Sorting
    switch (selectedSort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      case "featured":
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [products, slug, selectedGender, searchQuery, selectedSort]);

  const handleGenderChange = (gender: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (gender === "all") {
      newParams.delete("gender");
    } else {
      newParams.set("gender", gender);
    }
    setSearchParams(newParams);
  };

  const handleSortChange = (sortBy: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (sortBy === "featured") {
      newParams.delete("sortBy");
    } else {
      newParams.set("sortBy", sortBy);
    }
    setSearchParams(newParams);
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const breadcrumbs = [
    { label: "Products", path: "/products" },
    ...(currentCategory ? [{ label: currentCategory.name }] : []),
    ...(searchQuery ? [{ label: `Search: "${searchQuery}"` }] : []),
  ];

  return (
    <div className="py-6 sm:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={breadcrumbs} />

        {/* Page Title & Category Header */}
        <div className="mt-2 mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              {currentCategory ? (
                <>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-accent bg-brand-accent-soft px-3 py-1 rounded-full">
                    {currentCategory.gender === "women" ? "Ladies Collection" : "Men's Collection"}
                  </span>
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary mt-2">
                    {currentCategory.name}
                  </h1>
                  {currentCategory.description && (
                    <p className="text-sm text-brand-muted mt-2 max-w-2xl">
                      {currentCategory.description}
                    </p>
                  )}
                </>
              ) : searchQuery ? (
                <>
                  <span className="text-xs font-semibold text-brand-muted uppercase tracking-wider">
                    Search Results
                  </span>
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary mt-1">
                    Results for "{searchQuery}"
                  </h1>
                </>
              ) : (
                <>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-accent bg-brand-accent-soft px-3 py-1 rounded-full inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Full Catalog
                  </span>
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-primary mt-2">
                    All Clothing Collections
                  </h1>
                  <p className="text-sm text-brand-muted mt-1">
                    Authentic Tangail fabrics, embroidered sets, handloom sarees & men's essentials
                  </p>
                </>
              )}
            </div>

            {/* Filter Toggle on Mobile & Sort Selector */}
            <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-brand-surface border border-gray-200 px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-800 min-h-[44px]"
              >
                <SlidersHorizontal className="w-4 h-4 text-brand-accent" />
                <span>Filters</span>
              </button>

              {/* Sort Dropdown */}
              <div className="flex-1 sm:flex-initial flex items-center gap-2 bg-brand-surface border border-gray-200 px-3 py-2 rounded-xl min-h-[44px]">
                <ArrowUpDown className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                <label htmlFor="sort-select" className="sr-only">Sort by</label>
                <select
                  id="sort-select"
                  value={selectedSort}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="w-full bg-transparent text-xs font-semibold text-gray-800 focus:outline-none cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="newest">Sort: New Arrivals</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Main Products Layout with Sidebar Filter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Filter Sidebar (3 cols) */}
          <aside aria-label="Filters" className="hidden lg:block lg:col-span-3 space-y-6">
            <div className="bg-brand-surface rounded-2xl p-5 border border-gray-100 space-y-6 sticky top-24">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                <h3 className="font-semibold text-sm text-gray-900 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-brand-accent" />
                  <span>Filter Catalog</span>
                </h3>
                {(selectedGender !== "all" || searchQuery) && (
                  <button
                    onClick={clearAllFilters}
                    className="text-xs text-brand-accent hover:underline font-medium"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Gender Filter */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                  Department
                </p>
                <div className="space-y-1.5">
                  {[
                    { id: "all", label: "All Products" },
                    { id: "women", label: "Ladies Collection (Primary)" },
                    { id: "men", label: "Men's Collection" },
                  ].map((g) => (
                    <button
                      key={g.id}
                      onClick={() => handleGenderChange(g.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                        selectedGender === g.id
                          ? "bg-brand-accent text-white font-bold"
                          : "text-gray-700 hover:bg-white"
                      }`}
                    >
                      <span>{g.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories Navigation */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                  Categories
                </p>
                <div className="space-y-1 max-h-72 overflow-y-auto pr-1">
                  <Link
                    to="/products"
                    className={`block px-3 py-2 rounded-xl text-xs transition-colors ${
                      !slug
                        ? "bg-white font-bold text-brand-accent shadow-2xs"
                        : "text-gray-700 hover:bg-white"
                    }`}
                  >
                    All Categories
                  </Link>
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      to={`/category/${c.slug}`}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                        slug === c.slug
                          ? "bg-white font-bold text-brand-accent shadow-2xs border-l-3 border-brand-accent"
                          : "text-gray-700 hover:bg-white"
                      }`}
                    >
                      <span>{c.name}</span>
                      <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                        {c.itemCount}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Tangail Heritage notice */}
              <div className="p-3 bg-white rounded-xl border border-gray-200 text-xs text-brand-muted">
                <p className="font-semibold text-gray-800">Tangail Local Dispatch</p>
                <p className="text-[11px] mt-0.5">
                  Direct delivery from Nagurpur. Check items upon receipt with cash on delivery.
                </p>
              </div>
            </div>
          </aside>

          {/* Product Grid Area (9 cols) */}
          <main className="lg:col-span-9">
            {loading ? (
              <div className="py-20 flex justify-center">
                <div className="w-8 h-8 border-3 border-brand-accent border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs text-brand-muted mb-4 pb-2 border-b border-gray-100">
                  <span>Showing {filteredProducts.length} items</span>
                  {searchQuery && (
                    <span className="text-brand-accent">
                      Filtered by "{searchQuery}"
                    </span>
                  )}
                </div>

                <ProductGrid
                  products={filteredProducts}
                  emptyMessage="No products match your current filter selections. Try resetting the filters."
                />
              </>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-80 max-w-full bg-white shadow-2xl p-6 flex flex-col z-50 animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h3 className="font-bold text-base text-gray-900">Filters</h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-2 text-gray-500 hover:text-gray-800 min-h-[44px] min-w-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-6">
              {/* Gender */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                  Department
                </p>
                <div className="space-y-1.5">
                  {[
                    { id: "all", label: "All Products" },
                    { id: "women", label: "Ladies Collection (Primary)" },
                    { id: "men", label: "Men's Collection" },
                  ].map((g) => (
                    <button
                      key={g.id}
                      onClick={() => {
                        handleGenderChange(g.id);
                        setMobileFilterOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold min-h-[44px] flex items-center justify-between ${
                        selectedGender === g.id
                          ? "bg-brand-accent text-white"
                          : "bg-gray-50 text-gray-800"
                      }`}
                    >
                      <span>{g.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                  Categories
                </p>
                <div className="space-y-1">
                  <Link
                    to="/products"
                    onClick={() => setMobileFilterOpen(false)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-medium min-h-[44px] flex items-center ${
                      !slug ? "bg-brand-accent-soft text-brand-accent font-bold" : "text-gray-700"
                    }`}
                  >
                    All Categories
                  </Link>
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      to={`/category/${c.slug}`}
                      onClick={() => setMobileFilterOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium min-h-[44px] ${
                        slug === c.slug
                          ? "bg-brand-accent-soft text-brand-accent font-bold"
                          : "text-gray-700"
                      }`}
                    >
                      <span>{c.name}</span>
                      <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                        {c.itemCount}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex gap-2">
              <button
                onClick={() => {
                  clearAllFilters();
                  setMobileFilterOpen(false);
                }}
                className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl text-xs font-bold min-h-[44px]"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-3 bg-brand-primary text-white rounded-xl text-xs font-bold min-h-[44px]"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
