import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Category } from "@/types";
import { useLanguage } from "@/context/LanguageContext";

interface CategoryScrollerProps {
  categories: Category[];
}

export const CategoryScroller: React.FC<CategoryScrollerProps> = ({ categories }) => {
  const { t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);

  if (categories.length === 0) return null;

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -240 : 240;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-6 sm:py-9 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-4 sm:mb-5">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand-primary">
            {t("popularCategories")}
          </h2>

          <div className="flex items-center gap-2">
            <Link
              to="/products"
              className="text-xs sm:text-sm font-semibold text-brand-accent hover:text-brand-accent-hover py-1 px-2"
            >
              {t("seeAll")}
            </Link>

            <div className="hidden sm:flex items-center gap-1">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Scroll left"
                className="p-1.5 rounded-full border border-gray-200 hover:border-brand-accent hover:text-brand-accent transition-colors bg-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Scroll right"
                className="p-1.5 rounded-full border border-gray-200 hover:border-brand-accent hover:text-brand-accent transition-colors bg-white"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex sm:grid sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-9 gap-3 sm:gap-4 overflow-x-auto pb-1 sm:pb-0 no-scrollbar snap-x snap-mandatory"
        >
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.slug}`}
              className="group flex flex-col items-center text-center shrink-0 w-20 sm:w-auto snap-start"
            >
              <div className="relative aspect-square w-18 sm:w-full rounded-2xl overflow-hidden bg-brand-surface border border-gray-100 group-hover:border-brand-accent transition-all duration-300">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <span className="mt-1.5 text-[11px] sm:text-xs font-medium text-gray-800 group-hover:text-brand-accent transition-colors truncate max-w-[78px] sm:max-w-full">
                {category.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
