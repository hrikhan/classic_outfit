import React, { useState } from "react";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";
import { adminService } from "@/services/adminService";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { toSlug } from "@/utils/slug";
import type { AdminCategory, CategoryInput, Gender } from "@/types";

interface CategoryManagerProps {
  categories: AdminCategory[];
  onRefresh: () => Promise<void>;
}

const EMPTY_FORM: CategoryInput = {
  name: "",
  slug: "",
  gender: "women",
  image: "",
  itemCount: 0,
  description: "",
  tagline: "",
  sortOrder: 0,
  isActive: true,
};

export const CategoryManager: React.FC<CategoryManagerProps> = ({
  categories,
  onRefresh,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<CategoryInput>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, sortOrder: categories.length + 1 });
    setError(null);
    setFormOpen(true);
  };

  const openEdit = (cat: AdminCategory) => {
    setEditingId(cat.id);
    setForm({
      name: cat.name,
      slug: cat.slug,
      gender: cat.gender,
      image: cat.image,
      itemCount: cat.itemCount,
      description: cat.description ?? "",
      tagline: cat.tagline ?? "",
      sortOrder: cat.sortOrder,
      isActive: cat.isActive,
    });
    setError(null);
    setFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.image.trim()) {
      setError("Please upload a category photo or paste an image URL.");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      const slug = form.slug.trim() || toSlug(form.name);
      await adminService.saveCategory({ ...form, slug }, editingId ?? undefined);
      await onRefresh();
      setFormOpen(false);
      setEditingId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save category.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat: AdminCategory) => {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    setError(null);
    try {
      await adminService.deleteCategory(cat.id);
      await onRefresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Cannot delete category while products still use it."
      );
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary">
            Categories ({categories.length})
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted">
            Add clothing categories and upload their cover photos.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl min-h-[44px]"
        >
          <Plus className="w-4 h-4" />
          <span>Add Category</span>
        </button>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-6 space-y-4 shadow-xs"
        >
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <h3 className="font-serif text-lg font-bold text-brand-primary">
              {editingId ? "Edit Category" : "New Category"}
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
                Category Name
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
                placeholder="e.g. Three Piece"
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
                placeholder="three-piece"
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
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
                Tagline Badge
              </label>
              <input
                type="text"
                value={form.tagline ?? ""}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                placeholder="e.g. Most Popular"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Sort Order
              </label>
              <input
                type="number"
                min={0}
                value={form.sortOrder ?? 0}
                onChange={(e) =>
                  setForm({ ...form, sortOrder: Number(e.target.value) || 0 })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div className="flex items-end">
              <label className="inline-flex items-center gap-2.5 cursor-pointer py-2.5 min-h-[44px]">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="w-4 h-4 accent-brand-accent rounded"
                />
                <span className="text-sm font-medium text-gray-800">
                  Visible on storefront
                </span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
              Description
            </label>
            <textarea
              rows={2}
              value={form.description ?? ""}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Short description shown on the category page..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          <ImageUploader
            label="Category Cover Photo"
            folder="categories"
            multiple={false}
            images={form.image ? [form.image] : []}
            primaryImage={form.image}
            onChange={(imgs, primary) =>
              setForm((prev) => ({ ...prev, image: primary || imgs[0] || "" }))
            }
          />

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
              <span>{saving ? "Saving..." : editingId ? "Update Category" : "Create Category"}</span>
            </button>
          </div>
        </form>
      )}

      {categories.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-8 text-center text-sm text-brand-muted">
          No categories yet. Click <strong>Add Category</strong> first before adding products.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-gray-200 p-4 flex gap-3.5 items-start shadow-2xs"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-16 h-16 rounded-xl object-cover shrink-0 bg-brand-surface border border-gray-100"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-accent-soft text-brand-accent">
                    {cat.gender === "women" ? "Ladies" : "Men"}
                  </span>
                  {!cat.isActive && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                      Hidden
                    </span>
                  )}
                </div>
                <h3 className="font-semibold text-sm text-gray-900 truncate mt-1">
                  {cat.name}
                </h3>
                <p className="text-xs text-brand-muted truncate">/{cat.slug}</p>

                <div className="flex items-center gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() => openEdit(cat)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-gray-700 hover:text-brand-accent bg-gray-100 px-2.5 py-1.5 rounded-lg min-h-[36px]"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(cat)}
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
