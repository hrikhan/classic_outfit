import React, { useRef, useState } from "react";
import { Upload, X, Star, Link as LinkIcon, Loader2 } from "lucide-react";
import { storageService } from "@/services/storageService";

interface ImageUploaderProps {
  label: string;
  folder: string;
  images: string[];
  primaryImage: string;
  multiple?: boolean;
  onChange: (nextImages: string[], nextPrimary: string) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  label,
  folder,
  images,
  primaryImage,
  multiple = true,
  onChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    setUploading(true);
    setError(null);
    try {
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const result = await storageService.uploadProductImage(file, folder);
        uploadedUrls.push(result.url);
      }

      if (multiple) {
        const merged = [...images, ...uploadedUrls];
        onChange(merged, primaryImage || merged[0] || "");
      } else {
        const latest = uploadedUrls[0] || primaryImage;
        onChange(latest ? [latest] : [], latest);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleAddExternalUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setError(null);

    if (multiple) {
      const merged = images.includes(trimmed) ? images : [...images, trimmed];
      onChange(merged, primaryImage || merged[0] || trimmed);
    } else {
      onChange([trimmed], trimmed);
    }
    setUrlInput("");
  };

  const handleRemove = async (targetUrl: string) => {
    setError(null);
    const remaining = images.filter((img) => img !== targetUrl);
    const nextPrimary =
      primaryImage === targetUrl ? remaining[0] ?? "" : primaryImage;
    onChange(remaining, nextPrimary);

    try {
      await storageService.deleteProductImage(targetUrl);
    } catch (err) {
      console.error("Failed to remove image from storage:", err);
    }
  };

  const gallery =
    images.length > 0 ? images : primaryImage ? [primaryImage] : [];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700">
          {label}
        </label>
        <span className="text-[11px] text-brand-muted">
          JPEG, PNG, WebP, AVIF • Max 5 MB
        </span>
      </div>

      {/* Upload Drop/Tap Box */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple={multiple}
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex-1 inline-flex items-center justify-center gap-2 border-2 border-dashed border-brand-accent/40 hover:border-brand-accent bg-brand-accent-soft/30 hover:bg-brand-accent-soft/60 text-brand-accent font-semibold text-xs sm:text-sm py-3 px-4 rounded-xl transition-colors min-h-[48px] disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Uploading to Supabase Storage...</span>
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" />
              <span>{multiple ? "Upload Photo(s)" : "Upload Photo"}</span>
            </>
          )}
        </button>
      </div>

      {/* Optional Direct Image URL Input */}
      <div className="flex flex-col xs:flex-row sm:flex-row gap-2">
        <div className="relative flex-1 min-w-0">
          <LinkIcon className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Or paste image URL (https://...)"
            className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-none focus:border-brand-accent min-h-[44px]"
          />
        </div>
        <button
          type="button"
          onClick={handleAddExternalUrl}
          className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold min-h-[44px] shrink-0"
        >
          Add URL
        </button>
      </div>

      {error && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-2.5">
          {error}
        </p>
      )}

      {/* Thumbnails Preview */}
      {gallery.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {gallery.map((imgUrl, idx) => {
            const isPrimary = (primaryImage || gallery[0]) === imgUrl;
            return (
              <div
                key={`${imgUrl}-${idx}`}
                className={`relative rounded-xl overflow-hidden border-2 bg-brand-surface aspect-square ${
                  isPrimary ? "border-brand-accent" : "border-gray-200"
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`Uploaded ${idx + 1}`}
                  className="w-full h-full object-cover"
                />

                {multiple && (
                  <button
                    type="button"
                    onClick={() => onChange(gallery, imgUrl)}
                    className={`absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold shadow-xs ${
                      isPrimary
                        ? "bg-brand-accent text-white"
                        : "bg-white/90 text-gray-800 hover:bg-white"
                    }`}
                  >
                    <Star className={`w-3 h-3 ${isPrimary ? "fill-current" : ""}`} />
                    <span>{isPrimary ? "Cover" : "Set Cover"}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleRemove(imgUrl)}
                  aria-label="Remove image"
                  className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full bg-black/70 hover:bg-red-600 text-white flex items-center justify-center"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
