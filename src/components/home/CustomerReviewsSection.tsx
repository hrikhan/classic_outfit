import React, { useEffect, useState } from "react";
import { Star, Quote, MapPin } from "lucide-react";
import { reviewService } from "@/services/reviewService";
import type { CustomerReview } from "@/types";
import { SectionHeader } from "../common/SectionHeader";

export const CustomerReviewsSection: React.FC = () => {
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
    <section className="py-12 sm:py-16 bg-brand-surface border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          tag="Customer Love"
          title="What Our Customers Say"
          subtitle="Real reviews from our valued patrons across Nagurpur, Tangail and Bangladesh"
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  {/* Star Rating */}
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-gray-200" />
                </div>

                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic mb-4">
                  "{review.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <p className="font-semibold text-xs text-brand-primary">{review.author}</p>
                <div className="flex items-center gap-1 text-[11px] text-brand-muted mt-0.5">
                  <MapPin className="w-3 h-3 text-brand-accent" />
                  <span>{review.location}</span>
                </div>
                <p className="text-[10px] text-brand-accent font-medium mt-1 truncate">
                  Ordered: {review.productName}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
