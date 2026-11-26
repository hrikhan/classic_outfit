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
    <Link to="/" className={`inline-flex items-center gap-2 sm:gap-2.5 group select-none shrink-0 ${className}`}>
      {/* Bespoke Artisan Emblem / Monogram Icon */}
      <div className="relative shrink-0 flex items-center justify-center">
        <svg
          className={
            size === "sm"
              ? "w-7 h-7 sm:w-8 sm:h-8"
              : size === "lg"
              ? "w-10 h-10 sm:w-12 sm:h-12"
              : "w-8 h-8 sm:w-9 sm:h-9"
          }
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Gradient Definitions */}
          <defs>
            <linearGradient id="brandGoldWine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B3A4A" />
              <stop offset="50%" stopColor="#A84357" />
              <stop offset="100%" stopColor="#D4AF37" />
            </linearGradient>
            <linearGradient id="goldShine" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C59B27" />
              <stop offset="50%" stopColor="#F3E5AB" />
              <stop offset="100%" stopColor="#B37D14" />
            </linearGradient>
            <linearGradient id="innerGlow" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#8B3A4A" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Outer Diamond Medallion with Tangail Weave Motif */}
          <rect
            x="50"
            y="5"
            width="63.64"
            height="63.64"
            rx="12"
            transform="rotate(45 50 5)"
            stroke="url(#brandGoldWine)"
            strokeWidth="3.5"
            fill="url(#innerGlow)"
          />

          {/* Inner Accent Diamond Ring */}
          <rect
            x="50"
            y="14"
            width="50.91"
            height="50.91"
            rx="6"
            transform="rotate(45 50 14)"
            stroke="url(#goldShine)"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />

          {/* Stylized 'C' and 'O' Intertwined Letters */}
          {/* Letter C */}
          <path
            d="M 46 36 C 36 36 30 42 30 50 C 30 58 36 64 46 64 C 50 64 53 62 55 60"
            stroke="url(#brandGoldWine)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Letter O */}
          <circle
            cx="58"
            cy="50"
            r="12"
            stroke="url(#goldShine)"
            strokeWidth="4"
          />

          {/* Center Loom Needle/Shuttle Sparkle */}
          <circle cx="58" cy="50" r="2.5" fill="#D4AF37" />
          <path d="M 50 20 L 50 25 M 50 75 L 50 80 M 20 50 L 25 50 M 75 50 L 80 50" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {/* Brand Text with Luxury Gradient */}
      <div className="flex flex-col">
        <span
          className={`font-serif font-black tracking-wider uppercase leading-none bg-linear-to-r ${
            inverted
              ? "from-amber-200 via-rose-200 to-amber-400"
              : "from-[#701E2E] via-[#94384B] to-[#B3723E]"
          } bg-clip-text text-transparent group-hover:opacity-90 transition-opacity ${
            size === "sm"
              ? "text-[13px] sm:text-lg tracking-normal sm:tracking-wider"
              : size === "lg"
              ? "text-2xl sm:text-3xl"
              : "text-base lg:text-lg xl:text-2xl"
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
