import React, { useState } from "react";
import { Plus, Pencil, Trash2, Star, Check, X } from "lucide-react";
import { adminService } from "@/services/adminService";
import type { AdminReview, ReviewInput } from "@/types";

interface ReviewManagerProps {
  reviews: AdminReview[];
  onRefresh: () => Promise<void>;
}

const EMPTY_REVIEW: ReviewInput = {
  author: "",
  location: "Tangail",
  rating: 5,
  comment: "",
  productName: "",
  date: "Just now",
  isPublished: true,
};

export const ReviewManager: React.FC<ReviewManagerProps> = ({ reviews, onRefresh }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<ReviewInput>(EMPTY_REVIEW);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_REVIEW);
    setError(null);
    setFormOpen(true);
  };

  const openEdit = (rev: AdminReview) => {
    setEditingId(rev.id);
    setForm({
      author: rev.author,
      location: rev.location,
      rating: rev.rating,
      comment: rev.comment,
      productName: rev.productName,
      date: rev.date,
      productId: rev.productId,
      isPublished: rev.isPublished,
    });
    setError(null);
    setFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await adminService.saveReview(form, editingId ?? undefined);
      await onRefresh();
      setFormOpen(false);
      setEditingId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save review.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (rev: AdminReview) => {
    if (!window.confirm(`Delete review by "${rev.author}"?`)) return;
    setError(null);
    try {
      await adminService.deleteReview(rev.id);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete review.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary">
            Customer Reviews ({reviews.length})
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted">
            Publish verified buyer feedback shown on the homepage.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl min-h-[44px]"
        >
          <Plus className="w-4 h-4" />
          <span>Add Review</span>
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
              {editingId ? "Edit Review" : "New Review"}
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
                Customer Name
              </label>
              <input
                type="text"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Location
              </label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Ordered Product Name
              </label>
              <input
                type="text"
                value={form.productName}
                onChange={(e) => setForm({ ...form, productName: e.target.value })}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Rating
                </label>
                <select
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white min-h-[44px]"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} Stars
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Date Label
                </label>
                <input
                  type="text"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  placeholder="2 days ago"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
              Review Comment
            </label>
            <textarea
              rows={3}
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
              required
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm"
            />
          </div>

          <label className="inline-flex items-center gap-2.5 cursor-pointer py-1 min-h-[44px]">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
              className="w-4 h-4 accent-brand-accent rounded"
            />
            <span className="text-sm font-medium text-gray-800">
              Published on storefront
            </span>
          </label>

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
              <span>{saving ? "Saving..." : editingId ? "Update Review" : "Save Review"}</span>
            </button>
          </div>
        </form>
      )}

      {reviews.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-8 text-center text-sm text-brand-muted">
          No customer reviews yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl border border-gray-200 p-4 space-y-2.5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                {!rev.isPublished && (
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                    Hidden
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-gray-700 italic">"{rev.comment}"</p>

              <div className="text-xs text-brand-muted">
                <strong className="text-gray-900">{rev.author}</strong> • {rev.location} •{" "}
                {rev.productName}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => openEdit(rev)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-gray-700 hover:text-brand-accent bg-gray-100 px-2.5 py-1.5 rounded-lg min-h-[36px]"
                >
                  <Pencil className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(rev)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:bg-red-50 bg-red-50/50 px-2.5 py-1.5 rounded-lg min-h-[36px]"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
