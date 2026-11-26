import React from "react";
import { Link } from "react-router-dom";
import type { Category } from "@/types";

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group relative flex flex-col items-center text-center shrink-0 w-36 sm:w-44 md:w-auto"
    >
      <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-brand-surface border border-gray-200 shadow-2xs group-hover:shadow-md group-hover:border-brand-accent transition-all duration-300">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

        {category.tagline && (
          <span className="absolute top-2 left-2 text-[10px] font-bold text-brand-accent bg-white/95 backdrop-blur-xs px-2 py-0.5 rounded-md shadow-xs">
            {category.tagline}
          </span>
        )}

        <div className="absolute bottom-3 inset-x-2 text-white">
          <p className="font-serif text-sm sm:text-base font-bold leading-tight drop-shadow-xs">
            {category.name}
          </p>
          <span className="text-[11px] text-neutral-200 font-medium">
            {category.itemCount} items
          </span>
        </div>
      </div>
    </Link>
  );
};
