import React, { useState } from "react";
import { Plus, Pencil, Trash2, Check, X, Upload, Film, Image as ImageIcon } from "lucide-react";
import { adminService } from "@/services/adminService";
import { storageService } from "@/services/storageService";
import type { BannerInput, HeroBanner } from "@/types";

interface BannerManagerProps {
  banners: HeroBanner[];
  onRefresh: () => Promise<void>;
}

const EMPTY_BANNER: BannerInput = {
  badge: "",
  title: "",
  subtitle: "",
  image: "",
  mediaType: "image",
  ctaText: "",
  ctaLink: "/products",
  sortOrder: 0,
  isActive: true,
};

export const BannerManager: React.FC<BannerManagerProps> = ({ banners, onRefresh }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<BannerInput>(EMPTY_BANNER);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_BANNER, sortOrder: banners.length + 1 });
    setError(null);
    setFormOpen(true);
  };

  const openEdit = (banner: HeroBanner) => {
    setEditingId(banner.id);
    setForm({
      badge: banner.badge ?? "",
      title: banner.title,
      subtitle: banner.subtitle ?? "",
      image: banner.image,
      mediaType: banner.mediaType,
      ctaText: banner.ctaText,
      ctaLink: banner.ctaLink,
      sortOrder: banner.sortOrder,
      isActive: banner.isActive,
    });
    setError(null);
    setFormOpen(true);
  };

  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingMedia(true);
    setError(null);
    try {
      const previousUrl = form.image;
      const uploaded = await storageService.uploadBannerMedia(file, "banners");
      const mediaType = file.type.startsWith("video/") ? "video" : "image";
      setForm((prev) => ({
        ...prev,
        image: uploaded.url,
        mediaType,
      }));
      if (previousUrl && previousUrl !== uploaded.url) {
        await storageService.deleteBannerMedia(previousUrl).catch(() => {});
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload banner media.");
    } finally {
      setUploadingMedia(false);
      e.target.value = "";
    }
  };

  const handleClearMedia = async () => {
    const previousUrl = form.image;
    setForm((prev) => ({ ...prev, image: "", mediaType: "image" }));
    if (previousUrl) {
      await storageService.deleteBannerMedia(previousUrl).catch(() => {});
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.image.trim()) {
      setError("Please upload a banner image or video.");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      await adminService.saveBanner(form, editingId ?? undefined);
      await onRefresh();
      setFormOpen(false);
      setEditingId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save banner.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (banner: HeroBanner) => {
    if (!window.confirm(`Delete "${banner.title || "this banner"}"?`)) return;
    setError(null);
    try {
      await adminService.deleteBanner(banner.id);
      await storageService.deleteBannerMedia(banner.image).catch(() => {});
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete banner.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary">
            Hero Banners ({banners.length})
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted">
            Upload homepage slider banners and set headlines &amp; links.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl min-h-[44px]"
        >
          <Plus className="w-4 h-4" />
          <span>Add Banner</span>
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
              {editingId ? "Edit Banner" : "Upload New Banner"}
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
                Banner Title (Optional)
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Leave blank for clean photo/video only"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Badge Pill (Optional)
              </label>
              <input
                type="text"
                value={form.badge ?? ""}
                onChange={(e) => setForm({ ...form, badge: e.target.value })}
                placeholder="e.g. New Arrival"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Button Text (Optional)
              </label>
              <input
                type="text"
                value={form.ctaText}
                onChange={(e) => setForm({ ...form, ctaText: e.target.value })}
                placeholder="e.g. Shop Now (optional)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Link Destination (Optional)
              </label>
              <input
                type="text"
                value={form.ctaLink}
                onChange={(e) => setForm({ ...form, ctaLink: e.target.value })}
                placeholder="/products or /category/three-piece"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                Subtitle (Short 1 line)
              </label>
              <input
                type="text"
                value={form.subtitle ?? ""}
                onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                placeholder="Soft cotton & handloom weave"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Order
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.sortOrder}
                  onChange={(e) =>
                    setForm({ ...form, sortOrder: Number(e.target.value) || 0 })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm min-h-[44px]"
                />
              </div>

              <div className="flex items-end">
                <label className="inline-flex items-center gap-2 cursor-pointer py-2.5 min-h-[44px]">
                  <input
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    className="w-4 h-4 accent-brand-accent rounded"
                  />
                  <span className="text-xs sm:text-sm font-medium text-gray-800">Active</span>
                </label>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700">
                Banner Image or Video (16:9 wide, max 25 MB)
              </label>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-muted">
                {form.mediaType === "video" ? (
                  <>
                    <Film className="w-3.5 h-3.5 text-brand-accent" /> MP4 / WebM Video
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-3.5 h-3.5 text-brand-accent" /> Image / Video
                  </>
                )}
              </span>
            </div>

            {form.image ? (
              <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-black/95 aspect-16/9 max-h-60">
                {form.mediaType === "video" ? (
                  <video
                    src={form.image}
                    controls
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={form.image}
                    alt={form.title || "Banner preview"}
                    className="w-full h-full object-cover"
                  />
                )}
                <button
                  type="button"
                  onClick={handleClearMedia}
                  aria-label="Remove banner media"
                  className="absolute top-2 right-2 p-2 rounded-xl bg-black/75 hover:bg-red-600 text-white transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ) : null}

            <label className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl border-2 border-dashed border-gray-300 hover:border-brand-accent bg-brand-surface/50 cursor-pointer text-xs sm:text-sm font-semibold text-gray-700 transition-colors min-h-[46px]">
              <Upload className="w-4 h-4 text-brand-accent" />
              <span>
                {uploadingMedia
                  ? "Uploading media..."
                  : form.image
                  ? "Replace Image or Video"
                  : "Upload Banner Image or Video (JPG, PNG, WebP, MP4, WebM)"}
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm"
                onChange={handleMediaUpload}
                disabled={uploadingMedia}
                className="sr-only"
              />
            </label>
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
              disabled={saving || uploadingMedia}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-accent text-white text-sm font-bold min-h-[44px] disabled:opacity-60"
            >
              <Check className="w-4 h-4" />
              <span>{saving ? "Saving..." : editingId ? "Update Banner" : "Publish Banner"}</span>
            </button>
          </div>
        </form>
      )}

      {banners.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-8 text-center text-sm text-brand-muted">
          No custom banners uploaded yet. Upload a banner above to display it on the homepage slider.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {banners.map((banner) => (
            <div
              key={banner.id}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xs"
            >
              <div className="relative aspect-16/9 bg-brand-surface">
                {banner.mediaType === "video" ? (
                  <video
                    src={banner.image}
                    muted
                    loop
                    playsInline
                    controls
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={banner.image}
                    alt={banner.title || "Hero banner"}
                    className="w-full h-full object-cover"
                  />
                )}
                {banner.mediaType === "video" && (
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-black/75 text-white">
                    <Film className="w-3 h-3" /> Video
                  </span>
                )}
                {!banner.isActive && (
                  <span className="absolute top-2 right-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-black/75 text-white">
                    Hidden
                  </span>
                )}
              </div>

              <div className="p-4 space-y-2">
                {banner.badge && (
                  <span className="inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-brand-accent-soft text-brand-accent">
                    {banner.badge}
                  </span>
                )}
                <h3 className="font-semibold text-sm text-gray-900 truncate">
                  {banner.title || "Clean Media Banner"}
                </h3>
                {banner.subtitle && (
                  <p className="text-xs text-brand-muted truncate">{banner.subtitle}</p>
                )}

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => openEdit(banner)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-gray-700 hover:text-brand-accent bg-gray-100 px-2.5 py-1.5 rounded-lg min-h-[36px]"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(banner)}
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
