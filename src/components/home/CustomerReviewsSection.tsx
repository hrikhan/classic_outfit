import React, { useEffect, useState } from "react";
import { Star, MapPin } from "lucide-react";
import { reviewService } from "@/services/reviewService";
import { useLanguage } from "@/context/LanguageContext";
import type { CustomerReview } from "@/types";
import { SectionHeader } from "../common/SectionHeader";

export const CustomerReviewsSection: React.FC = () => {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState<CustomerReview[]>([]);

  useEffect(() => {
    let active = true;
    reviewService
      .getReviews()
      .then((items) => {
        if (active) setReviews(items);
      })
      .catch((err) => {
        console.error("Failed to load customer reviews:", err);
      });
    return () => {
      active = false;
    };
  }, []);

  if (reviews.length === 0) return null;

  return (
    <section className="py-8 sm:py-12 bg-brand-surface border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeader tag={t("reviewsTag")} title={t("reviewsTitle")} centered />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-100 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed line-clamp-3">
                  "{review.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-gray-100">
                <p className="font-semibold text-xs text-brand-primary">{review.author}</p>
                <div className="flex items-center gap-1 text-[11px] text-brand-muted mt-0.5">
                  <MapPin className="w-3 h-3 text-brand-accent shrink-0" />
                  <span className="truncate">{review.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
