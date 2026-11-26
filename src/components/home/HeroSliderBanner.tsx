import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, MessageCircle, ArrowRight, Zap, ShieldCheck } from "lucide-react";
import { BRAND_WHATSAPP_URL } from "@/constants";
import { useLanguage } from "@/context/LanguageContext";

export const HeroSliderBanner: React.FC = () => {
  const { t, language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slides = [
    {
      id: "slide-flash-sale",
      badge: t("bannerFlashBadge"),
      title: t("bannerFlashTitle"),
      subtitle: t("bannerFlashSub"),
      image: "/images/three_piece_detail.jpg",
      link: "/category/three-piece",
      linkText: t("bannerFlashCta"),
      tag: language === "bn" ? "সীমিত স্টক" : "Limited Stock",
      isFlashSale: true,
    },
    {
      id: "slide-tangail-saree",
      badge: t("bannerHeritageBadge"),
      title: t("bannerHeritageTitle"),
      subtitle: t("bannerHeritageSub"),
      image: "/images/banner_tangail_saree_clean.jpg",
      link: "/category/saree",
      linkText: t("bannerHeritageCta"),
      tag: language === "bn" ? "ফ্ল্যাট ২০% ছাড়" : "Flat 20% Off",
    },
    {
      id: "slide-three-piece-drop",
      badge: t("bannerNewBadge"),
      title: t("bannerNewTitle"),
      subtitle: t("bannerNewSub"),
      image: "/images/three_piece_beige.jpg",
      link: "/category/three-piece",
      linkText: t("bannerNewCta"),
      tag: language === "bn" ? "শুরু ২,২৫০৳ থেকে" : "Starting ৳2,250",
    },
  ];

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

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
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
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
      {/* Slides Viewport */}
      <div
        className="flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="w-full shrink-0 relative aspect-4/3 sm:aspect-21/9 min-h-[300px] sm:min-h-[380px] max-h-[500px]"
          >
            {/* Banner Garment Photograph (Pure dress, zero printed text) */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center sm:object-right-center"
            />

            {/* Left & Bottom Contrast Gradient for crystal clear text readability */}
            <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/55 to-black/20 sm:from-black/85 sm:via-black/45 sm:to-transparent" />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/20 sm:hidden" />

            {/* Content Overlay */}
            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-xl text-white space-y-2 sm:space-y-3">
                  {/* Badge & Flash Sale pill */}
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 bg-amber-400 text-black text-[10px] sm:text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-md">
                      {slide.isFlashSale ? <Zap className="w-3 h-3 fill-current" /> : null}
                      {slide.badge}
                    </span>
                    {slide.tag && (
                      <span className="inline-block bg-white/20 backdrop-blur-xs text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full border border-white/30">
                        {slide.tag}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h2 className="font-serif text-lg sm:text-3xl md:text-4xl font-black leading-tight drop-shadow-lg text-white">
                    {slide.title}
                  </h2>

                  {/* Subtitle */}
                  <p className="text-xs sm:text-sm md:text-base text-neutral-200 line-clamp-2 max-w-md drop-shadow-md">
                    {slide.subtitle}
                  </p>

                  {/* Call to action buttons */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 sm:pt-2">
                    <Link
                      to={slide.link}
                      className="inline-flex items-center justify-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-black font-extrabold px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition-all active:scale-95 min-h-[38px] sm:min-h-[42px]"
                    >
                      <span>{slide.linkText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={BRAND_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition-all active:scale-95 min-h-[38px] sm:min-h-[42px]"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-current" />
                      <span>{language === "bn" ? "হোয়াটসঅ্যাপ অর্ডার" : "WhatsApp Order"}</span>
                    </a>
                  </div>

                  {/* COD Guarantee */}
                  <div className="hidden sm:flex items-center gap-2 text-[11px] text-neutral-300 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>
                      {language === "bn"
                        ? "টাঙ্গাইল ও দেশব্যাপী ক্যাশ অন ডেলিভারি • পার্সেল দেখে পরিশোধ করুন"
                        : "Cash on Delivery in Tangail & Nationwide • Inspect parcel before payment"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Navigation Arrows */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous banner"
        className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-xs items-center justify-center border border-white/20 transition-all z-20"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Next banner"
        className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-xs items-center justify-center border border-white/20 transition-all z-20"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slide Pagination Dots */}
      <div className="absolute bottom-2.5 inset-x-0 flex justify-center items-center gap-1.5 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              currentSlide === index ? "w-6 bg-amber-400" : "w-1.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
