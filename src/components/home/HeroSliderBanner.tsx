import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, MessageCircle, ArrowRight } from "lucide-react";
import { BRAND_WHATSAPP_URL } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";
import { bannerService } from "@/services/bannerService";
import type { HeroBanner } from "@/types";

export const HeroSliderBanner: React.FC = () => {
  const { language } = useLanguage();
  const [cmsBanners, setCmsBanners] = useState<HeroBanner[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    bannerService
      .getActiveBanners()
      .then((items) => {
        if (active) {
          setCmsBanners(items);
          setCurrentSlide(0);
        }
      })
      .catch((err) => {
        console.error("Failed to load hero banners:", err);
      });
    return () => {
      active = false;
    };
  }, []);

  const slides = cmsBanners.map((b) => ({
    id: b.id,
    badge: b.badge?.trim() || "",
    title: b.title.trim(),
    subtitle: b.subtitle?.trim() || "",
    image: b.image,
    mediaType: b.mediaType,
    link: b.ctaLink.trim() || "/products",
    linkText: b.ctaText.trim(),
  }));

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const safeIndex = currentSlide % slides.length;

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || slides.length <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) handleNext();
    else if (diff < -45) handlePrev();
    touchStartX.current = null;
  };

  return (
    <div
      className="relative w-full overflow-hidden bg-[#111111] select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${safeIndex * 100}%)` }}
      >
        {slides.map((slide) => {
          const hasOverlay = Boolean(
            slide.badge || slide.title || slide.subtitle || slide.linkText
          );

          const mediaElement =
            slide.mediaType === "video" ? (
              <video
                src={slide.image}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={slide.title || "Hero banner video"}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <img
                src={slide.image}
                alt={slide.title || "Hero banner"}
                className="w-full h-full object-cover object-center"
              />
            );

          return (
            <div
              key={slide.id}
              className="w-full shrink-0 relative aspect-4/3 sm:aspect-21/9 min-h-[260px] sm:min-h-[380px] max-h-[480px]"
            >
              {hasOverlay ? (
                mediaElement
              ) : (
                <Link to={slide.link} className="block w-full h-full">
                  {mediaElement}
                </Link>
              )}

              {hasOverlay && (
                <>
                  <div className="absolute inset-0 bg-linear-to-r from-black/75 via-black/40 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-transparent sm:hidden pointer-events-none" />

                  <div className="absolute inset-0 flex items-center">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                      <div className="max-w-lg text-white space-y-2.5 sm:space-y-3.5">
                        {slide.badge && (
                          <span className="inline-block bg-amber-400 text-black text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                            {slide.badge}
                          </span>
                        )}

                        {slide.title && (
                          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white">
                            {slide.title}
                          </h2>
                        )}

                        {slide.subtitle && (
                          <p className="text-xs sm:text-base text-neutral-200 line-clamp-1 sm:line-clamp-2">
                            {slide.subtitle}
                          </p>
                        )}

                        {slide.linkText && (
                          <div className="flex flex-wrap items-center gap-2.5 pt-1">
                            <Link
                              to={slide.link}
                              className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-neutral-100 text-brand-primary font-bold px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-colors min-h-[42px]"
                            >
                              <span>{slide.linkText}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>

                            <a
                              href={BRAND_WHATSAPP_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-colors min-h-[42px]"
                            >
                              <MessageCircle className="w-3.5 h-3.5 fill-current" />
                              <span>{language === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}</span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous banner"
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white items-center justify-center border border-white/20 transition-all z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next banner"
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white items-center justify-center border border-white/20 transition-all z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-3 inset-x-0 flex justify-center items-center gap-1.5 z-20">
            {slides.map((s, index) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  safeIndex === index ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
