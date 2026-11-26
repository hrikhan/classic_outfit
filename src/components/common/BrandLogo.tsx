import React from "react";
import { Link } from "react-router-dom";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = "",
  size = "md",
  inverted = false,
}) => {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-1.5 sm:gap-2.5 group select-none shrink-0 ${className}`}
    >
      <div
        className={`relative shrink-0 rounded-full overflow-hidden border shadow-2xs ${
          inverted ? "border-amber-300/40" : "border-[#D9C7B8]"
        } ${
          size === "sm"
            ? "w-8 h-8 sm:w-9 sm:h-9"
            : size === "lg"
              ? "w-11 h-11 sm:w-12 sm:h-12"
              : "w-9 h-9 sm:w-10 sm:h-10"
        }`}
      >
        <img
          src="/images/brand-logo.jpg"
          alt="CLASSIC OUTFIT"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col min-w-0">
        <span
          className={`font-serif font-black uppercase leading-none whitespace-nowrap bg-linear-to-r ${
            inverted
              ? "text-amber-200 from-amber-200 via-rose-200 to-amber-400"
              : "text-[#701E2E] from-[#701E2E] via-[#94384B] to-[#B3723E]"
          } bg-clip-text text-transparent group-hover:opacity-90 transition-opacity ${
            size === "sm"
              ? "text-[13px] sm:text-lg tracking-normal sm:tracking-wider"
              : size === "lg"
                ? "text-2xl sm:text-3xl tracking-wider"
                : "text-base lg:text-lg xl:text-2xl tracking-wider"
          }`}
        >
          CLASSIC OUTFIT
        </span>

        <span
          className={`font-sans font-bold uppercase tracking-[0.12em] sm:tracking-[0.2em] items-center gap-1 mt-0.5 sm:mt-1 ${
            inverted ? "text-neutral-400" : "text-amber-700"
          } ${size === "sm" ? "hidden sm:flex text-[8px]" : "flex text-[8px] sm:text-[9.5px]"}`}
        >
          <span className="w-1.5 h-px bg-amber-600 inline-block" />
          <span>Nagurpur • Tangail</span>
          <span className="w-1.5 h-px bg-amber-600 inline-block" />
        </span>
      </div>
    </Link>
  );
};
