import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import type { Category } from "@/types";
import { useLanguage } from "@/context/LanguageContext";

interface CategoryScrollerProps {
  categories: Category[];
}

export const CategoryScroller: React.FC<CategoryScrollerProps> = ({ categories }) => {
  const { t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -240 : 240;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  if (categories.length === 0) return null;

  return (
    <section className="py-6 sm:py-10 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-accent">
              <Sparkles className="w-3 h-3" />
              <span>{t("exploreCategories")}</span>
            </div>
            <h2 className="font-serif text-lg sm:text-2xl font-bold text-brand-primary">
              {t("popularCategories")}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/products"
              className="text-xs font-semibold text-brand-accent hover:text-brand-accent-hover py-1 px-2"
            >
              {t("seeAll")}
            </Link>

            {/* Desktop Arrows */}
            <div className="hidden sm:flex items-center gap-1">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Scroll left"
                className="p-1.5 rounded-full border border-gray-200 hover:border-brand-accent hover:text-brand-accent transition-colors bg-white shadow-2xs"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Scroll right"
                className="p-1.5 rounded-full border border-gray-200 hover:border-brand-accent hover:text-brand-accent transition-colors bg-white shadow-2xs"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile App-Style Horizontal Circular / Card Scroller */}
        <div
          ref={scrollRef}
          className="flex sm:grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9 gap-3 sm:gap-4 overflow-x-auto pb-2 sm:pb-0 no-scrollbar snap-x snap-mandatory"
        >
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="group flex flex-col items-center text-center shrink-0 w-20 sm:w-28 md:w-auto snap-start"
            >
              {/* Circular / Rounded Avatar for Mobile */}
              <div className="relative aspect-square w-18 sm:w-24 md:w-full rounded-2xl sm:rounded-2xl overflow-hidden bg-brand-surface border-2 border-gray-100 group-hover:border-brand-accent shadow-2xs group-hover:shadow-md transition-all duration-300">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {category.tagline && (
                  <span className="hidden sm:inline absolute top-1 left-1 text-[9px] font-bold text-brand-accent bg-white/95 px-1.5 py-0.5 rounded shadow-2xs">
                    {category.tagline}
                  </span>
                )}
              </div>

              {/* Title under image */}
              <span className="mt-1.5 text-[11px] sm:text-xs font-semibold text-gray-800 group-hover:text-brand-accent transition-colors truncate max-w-[80px] sm:max-w-full">
                {category.name}
              </span>
              <span className="hidden sm:inline text-[10px] text-gray-400">
                {category.itemCount} items
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
