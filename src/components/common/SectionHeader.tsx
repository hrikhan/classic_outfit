import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  tag?: string;
  viewAllLink?: string;
  viewAllText?: string;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  tag,
  viewAllLink,
  viewAllText = "See All",
  centered = false,
}) => {
  if (centered) {
    return (
      <div className="mb-6 sm:mb-8 text-center max-w-xl mx-auto">
        {tag && (
          <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-brand-accent bg-brand-accent-soft px-2.5 py-0.5 rounded-full mb-2">
            {tag}
          </span>
        )}
        <h2 className="font-serif text-xl sm:text-3xl font-bold tracking-tight text-brand-primary">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-xs sm:text-sm text-brand-muted">{subtitle}</p>
        )}
      </div>
    );
  }

  return (
    <div className="mb-5 sm:mb-7 flex items-end justify-between gap-3">
      <div className="min-w-0">
        <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-brand-primary truncate">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-xs sm:text-sm text-brand-muted line-clamp-1">
            {subtitle}
          </p>
        )}
      </div>

      {viewAllLink && (
        <Link
          to={viewAllLink}
          className="group inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-brand-accent hover:text-brand-accent-hover transition-colors shrink-0 min-h-[36px]"
        >
          <span>{viewAllText}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
};
