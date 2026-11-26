import React, { useState } from "react";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";
import { adminService } from "@/services/adminService";
import { storageService } from "@/services/storageService";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { formatPrice } from "@/utils/currency";
import { toSlug } from "@/utils/slug";
import type { AdminCategory, AdminProduct, Gender, ProductInput } from "@/types";

interface ProductManagerProps {
  products: AdminProduct[];
  categories: AdminCategory[];
  onRefresh: () => Promise<void>;
}

const PRESET_SIZES = [
  "Unstitched (Free Size)",
  "36 (S)",
  "38 (M)",
  "40 (L)",
  "42 (XL)",
  "44 (XXL)",
  "Standard 12 Haat",
];

function createEmptyProduct(categories: AdminCategory[]): ProductInput {
  const firstCat = categories[0];
  return {
    name: "",
    slug: "",
    categoryId: firstCat?.id ?? "",
    gender: firstCat?.gender ?? "women",
    price: 0,
    oldPrice: undefined,
    image: "",
    images: [],
    description: "",
    fabric: "",
    work: "",
    sizes: [],
    colors: [],
    featured: false,
    bestSeller: false,
    isNewArrival: true,
    inStock: true,
    isActive: true,
  };
}

export const ProductManager: React.FC<ProductManagerProps> = ({
  products,
  categories,
  onRefresh,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<ProductInput>(() => createEmptyProduct(categories));
  const [sizeInput, setSizeInput] = useState("");
  const [colorInput, setColorInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(createEmptyProduct(categories));
    setSizeInput("");
    setColorInput("");
    setError(null);
    setFormOpen(true);
  };

  const openEdit = (prod: AdminProduct) => {
    setEditingId(prod.id);
    setForm({
      name: prod.name,
      slug: prod.slug,
      categoryId: prod.categoryId,
      gender: prod.gender,
      price: prod.price,
      oldPrice: prod.oldPrice,
      image: prod.image,
      images: prod.images,
      description: prod.description,
      fabric: prod.fabric ?? "",
      work: prod.work ?? "",
      sizes: prod.sizes ?? [],
      colors: prod.colors ?? [],
      featured: Boolean(prod.featured),
      bestSeller: Boolean(prod.bestSeller),
      isNewArrival: Boolean(prod.isNewArrival),
      inStock: prod.inStock,
      isActive: prod.isActive,
    });
    setSizeInput("");
    setColorInput("");
    setError(null);
    setFormOpen(true);
  };

  const toggleSize = (size: string) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const addCustomSize = () => {
    const trimmed = sizeInput.trim();
    if (!trimmed) return;
    if (!form.sizes.includes(trimmed)) {
      setForm((prev) => ({ ...prev, sizes: [...prev.sizes, trimmed] }));
    }
    setSizeInput("");
  };

  const addColor = () => {
    const trimmed = colorInput.trim();
    if (!trimmed) return;
    if (!form.colors.includes(trimmed)) {
      setForm((prev) => ({ ...prev, colors: [...prev.colors, trimmed] }));
    }
    setColorInput("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.categoryId) {
      setError("Please create and select a category first.");
      return;
    }
    if (!form.image.trim() && form.images.length === 0) {
      setError("Please upload at least one outfit photo.");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const slug = form.slug.trim() || toSlug(form.name);
      await adminService.saveProduct({ ...form, slug }, editingId ?? undefined);
      await onRefresh();
      setFormOpen(false);
      setEditingId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save product.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (prod: AdminProduct) => {
    if (!window.confirm(`Delete "${prod.name}"?`)) return;
    setError(null);
    try {
      await adminService.deleteProduct(prod.id);
      const uniqueImages = Array.from(new Set([prod.image, ...prod.images].filter(Boolean)));
      await Promise.allSettled(
        uniqueImages.map((img) => storageService.deleteProductImage(img))
      );
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete product.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary">
            Products ({products.length})
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted">
            Upload real outfit pictures, prices, sizes, and stock status.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          disabled={categories.length === 0}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl min-h-[44px] disabled:opacity-50"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      {categories.length === 0 && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
          Create at least one category in the <strong>Categories</strong> tab before adding products.
        </div>
      )}

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 space-y-5 shadow-xs"
        >
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="font-serif text-lg font-bold text-brand-primary">
              {editingId ? "Edit Outfit" : "New Outfit"}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="p-2 text-gray-500 hover:text-gray-800 min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Outfit Name
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => {
                  const name = e.target.value;
                  setForm((prev) => ({
                    ...prev,
                    name,
                    slug: editingId ? prev.slug : toSlug(name),
                  }));
                }}
                placeholder="e.g. Premium Cotton Three Piece"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                URL Slug
              </label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: toSlug(e.target.value) })}
                placeholder="premium-cotton-three-piece"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Category
              </label>
              <select
                value={form.categoryId}
                onChange={(e) => {
                  const selected = categories.find((c) => c.id === e.target.value);
                  setForm((prev) => ({
                    ...prev,
                    categoryId: e.target.value,
                    gender: selected?.gender ?? prev.gender,
                  }));
                }}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white min-h-[44px]"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.gender === "women" ? "Ladies" : "Men"})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Department
              </label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value as Gender })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white min-h-[44px]"
              >
                <option value="women">Ladies (Women)</option>
                <option value="men">Men&apos;s Wear</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Price (BDT ৳)
              </label>
              <input
                type="number"
                min={0}
                step="1"
                value={form.price || ""}
                onChange={(e) => setForm({ ...form, price: Number(e.target.value) || 0 })}
                placeholder="2450"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Old Price (Optional ৳)
              </label>
              <input
                type="number"
                min={0}
                step="1"
                value={form.oldPrice ?? ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    oldPrice: e.target.value ? Number(e.target.value) : undefined,
                  })
                }
                placeholder="2950"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Fabric / Material
              </label>
              <input
                type="text"
                value={form.fabric ?? ""}
                onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                placeholder="e.g. 100% Combed Cotton & Chiffon Dupatta"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Work / Embellishment
              </label>
              <input
                type="text"
                value={form.work ?? ""}
                onChange={(e) => setForm({ ...form, work: e.target.value })}
                placeholder="e.g. Zari & Resham Embroidery"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
              Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the fabric, kameez/trouser/dupatta details, and fit..."
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          {/* Picture Upload */}
          <ImageUploader
            label="Outfit Pictures (First / Cover image shows on cards)"
            folder="products"
            multiple={true}
            images={form.images}
            primaryImage={form.image}
            onChange={(imgs, primary) =>
              setForm((prev) => ({
                ...prev,
                images: imgs,
                image: primary || imgs[0] || "",
              }))
            }
          />

          {/* Sizes Selector */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700">
              Available Sizes
            </label>
            <div className="flex flex-wrap gap-2">
              {PRESET_SIZES.map((sz) => {
                const selected = form.sizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleSize(sz)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border min-h-[38px] ${
                      selected
                        ? "bg-brand-accent-soft border-brand-accent text-brand-accent"
                        : "bg-white border-gray-200 text-gray-700"
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={sizeInput}
                onChange={(e) => setSizeInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomSize();
                  }
                }}
                placeholder="Add custom size (e.g. 32, Free Size)"
                className="flex-1 min-w-0 px-3.5 py-2 rounded-xl border border-gray-200 text-xs min-h-[42px]"
              />
              <button
                type="button"
                onClick={addCustomSize}
                className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold min-h-[42px]"
              >
                Add
              </button>
            </div>
            {form.sizes.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {form.sizes.map((sz) => (
                  <span
                    key={sz}
                    className="inline-flex items-center gap-1 bg-gray-100 text-gray-800 text-xs px-2.5 py-1 rounded-full"
                  >
                    {sz}
                    <button
                      type="button"
                      onClick={() => toggleSize(sz)}
                      className="text-gray-500 hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Colors Selector */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700">
              Color Options
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={colorInput}
                onChange={(e) => setColorInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addColor();
                  }
                }}
                placeholder="e.g. Maroon, Emerald Green"
                className="flex-1 min-w-0 px-3.5 py-2 rounded-xl border border-gray-200 text-xs min-h-[42px]"
              />
              <button
                type="button"
                onClick={addColor}
                className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold min-h-[42px]"
              >
                Add
              </button>
            </div>
            {form.colors.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {form.colors.map((col) => (
                  <span
                    key={col}
                    className="inline-flex items-center gap-1 bg-brand-accent-soft text-brand-accent text-xs font-medium px-2.5 py-1 rounded-full"
                  >
                    {col}
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          colors: prev.colors.filter((c) => c !== col),
                        }))
                      }
                      className="hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Flags */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
            {[
              { key: "inStock", label: "In Stock" },
              { key: "isActive", label: "Visible" },
              { key: "isNewArrival", label: "New Arrival" },
              { key: "featured", label: "Featured" },
              { key: "bestSeller", label: "Best Seller" },
            ].map((flag) => (
              <label
                key={flag.key}
                className="inline-flex items-center gap-2 bg-brand-surface px-3 py-2.5 rounded-xl border border-gray-200 cursor-pointer text-xs font-semibold text-gray-800 min-h-[44px]"
              >
                <input
                  type="checkbox"
                  checked={Boolean(form[flag.key as keyof ProductInput])}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, [flag.key]: e.target.checked }))
                  }
                  className="w-4 h-4 accent-brand-accent rounded"
                />
                <span>{flag.label}</span>
              </label>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold min-h-[44px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-accent text-white text-sm font-bold min-h-[44px] disabled:opacity-60"
            >
              <Check className="w-4 h-4" />
              <span>{saving ? "Saving..." : editingId ? "Update Outfit" : "Publish Outfit"}</span>
            </button>
          </div>
        </form>
      )}

      {products.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-8 text-center text-sm text-brand-muted">
          No outfits published yet. Add your first outfit and upload pictures above.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((prod) => (
            <div
              key={prod.id}
              className="bg-white rounded-2xl border border-gray-200 p-4 flex gap-3.5 items-start shadow-2xs"
            >
              <img
                src={prod.image}
                alt={prod.name}
                className="w-20 h-24 rounded-xl object-cover shrink-0 bg-brand-surface border border-gray-100"
              />
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-brand-accent-soft text-brand-accent">
                    {prod.category}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      prod.inStock
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {prod.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                  {!prod.isActive && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                      Hidden
                    </span>
                  )}
                </div>

                <h3 className="font-semibold text-sm text-gray-900 line-clamp-1">
                  {prod.name}
                </h3>

                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-sm text-brand-primary">
                    {formatPrice(prod.price)}
                  </span>
                  {prod.oldPrice && prod.oldPrice > prod.price && (
                    <span className="text-xs text-gray-400 line-through">
                      {formatPrice(prod.oldPrice)}
                    </span>
                  )}
                  <span className="text-[11px] text-gray-400">
                    • {prod.images.length} photo(s)
                  </span>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => openEdit(prod)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-gray-700 hover:text-brand-accent bg-gray-100 px-2.5 py-1.5 rounded-lg min-h-[36px]"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(prod)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:bg-red-50 bg-red-50/50 px-2.5 py-1.5 rounded-lg min-h-[36px]"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
