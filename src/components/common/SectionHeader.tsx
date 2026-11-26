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
  viewAllText = "View All",
  centered = false,
}) => {
  return (
    <div
      className={`mb-8 sm:mb-10 flex flex-col ${
        centered ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className={centered ? "max-w-2xl" : "max-w-xl"}>
        {tag && (
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-brand-accent bg-brand-accent-soft px-3 py-1 rounded-full mb-2">
            {tag}
          </span>
        )}
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-brand-primary">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm sm:text-base text-brand-muted font-normal">
            {subtitle}
          </p>
        )}
      </div>

      {viewAllLink && (
        <div className="mt-4 sm:mt-0 flex items-center">
          <Link
            to={viewAllLink}
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:text-brand-accent-hover transition-colors py-2"
          >
            <span>{viewAllText}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      )}
    </div>
  );
};
