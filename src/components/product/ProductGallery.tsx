import React, { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ images, productName }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const displayImages = images && images.length > 0 ? images : ["/placeholder.jpg"];

  return (
    <div className="flex flex-col gap-4">
      {/* Primary Hero Image */}
      <div className="relative aspect-3/4 sm:aspect-4/5 w-full bg-brand-surface rounded-2xl overflow-hidden border border-gray-100 shadow-xs">
        <img
          src={displayImages[selectedIndex]}
          alt={`${productName} view ${selectedIndex + 1}`}
          className="w-full h-full object-cover object-center transition-all duration-300"
        />
      </div>

      {/* Thumbnails Row (if more than 1 image) */}
      {displayImages.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
          {displayImages.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View image ${idx + 1}`}
              className={`relative aspect-square w-16 sm:w-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                selectedIndex === idx
                  ? "border-brand-accent ring-2 ring-brand-accent/20 scale-105"
                  : "border-gray-200 opacity-70 hover:opacity-100"
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover object-center" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
