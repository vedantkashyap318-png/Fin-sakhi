import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X, Sparkles, QrCode } from 'lucide-react';
import { BookSlide, BookId } from '../types';
import { BookThemeTokens } from '../data/books';

interface BookSliderProps {
  bookId: BookId;
  slides: BookSlide[];
  theme: BookThemeTokens;
  onPayNowClick: () => void;
  orderTotal?: number;
}

export const BookSlider: React.FC<BookSliderProps> = ({
  bookId,
  slides,
  theme,
  onPayNowClick,
  orderTotal = 505,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isStageHovered, setIsStageHovered] = useState(false);
  const [isCoverHovered, setIsCoverHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    setCurrentIndex(0);
    setLightboxOpen(false);
    setIsStageHovered(false);
    setIsCoverHovered(false);
    setMousePosition({ x: 0, y: 0 });
  }, [bookId]);

  const safeIndex = currentIndex < slides.length ? currentIndex : 0;
  const activeSlide = slides[safeIndex] || slides[0];

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [lightboxOpen, handleNext, handlePrev]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const y = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    setMousePosition({ x, y });
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion) return;
    setIsStageHovered(true);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    setIsStageHovered(false);
    setIsCoverHovered(false);
    setMousePosition({ x: 0, y: 0 });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length === 0) return;

    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const tiltEnabled = isStageHovered && !prefersReducedMotion;
  const rotateY = tiltEnabled ? mousePosition.x * 16 : 0;
  const rotateX = tiltEnabled ? -mousePosition.y * 16 : 0;
  const sheenX = 50 + mousePosition.x * 60;
  const sheenY = 50 + mousePosition.y * 60;

  const thumbnailGridClass =
    slides.length === 3
      ? 'grid-cols-3'
      : slides.length === 4
      ? 'grid-cols-4'
      : 'grid-cols-5';

  return (
    <div id="book-preview" className="relative flex flex-col gap-3.5">
      {/* Top Banner Tag */}
      <div className="flex items-center justify-between text-xs text-slate-700 font-medium px-1">
        <div className="flex items-center gap-1.5">
          <Sparkles className={`w-3.5 h-3.5 ${theme.kickerIcon}`} />
          <span>चित्र पर स्वाइप या स्लाइड करें</span>
          <span className="text-slate-300">·</span>
          <span>Slide to explore all views</span>
        </div>
        <span
          className={`font-mono tabular-nums px-2 py-0.5 rounded text-xs ${theme.softBtn}`}
        >
          {safeIndex + 1} / {slides.length}
        </span>
      </div>

      {/* Main Interactive Stage */}
      <div
        ref={containerRef}
        tabIndex={0}
        onKeyDown={handleStageKeyDown}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-roledescription="carousel"
        aria-label="Book cover gallery"
        className={`relative group w-full ${theme.sliderStageBg} rounded-2xl p-4 sm:p-6 lg:p-8 border shadow-inner overflow-hidden flex items-center justify-center min-h-[420px] sm:min-h-[500px] touch-pan-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400`}
        style={{ perspective: 1200 }}
      >
        {/* Decorative background glow circles */}
        <div
          className={`absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full ${theme.sliderGlowTop} blur-3xl pointer-events-none -top-12 -left-12`}
        />
        <div
          className={`absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full ${theme.sliderGlowBottom} blur-3xl pointer-events-none -bottom-12 -right-12`}
        />

        {/* 3D Tilt Wrapper */}
        <div
          className={`relative z-10 w-full flex items-center justify-center will-change-transform ${
            prefersReducedMotion
              ? ''
              : 'transition-transform duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
          }`}
          style={{
            transform: `rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(
              2
            )}deg) scale3d(1, 1, 1)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Crossfade Slide Stack */}
          <div className="relative w-full h-[360px] sm:h-[440px] flex items-center justify-center">
            {slides.map((slide, idx) => {
              const isActive = idx === safeIndex;
              const zoomActive = isActive && isCoverHovered && !prefersReducedMotion;

              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 flex items-center justify-center ${
                    prefersReducedMotion
                      ? ''
                      : 'transition-[opacity,transform] duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
                  } ${
                    isActive
                      ? 'opacity-100 scale-100 z-10 pointer-events-auto'
                      : 'opacity-0 scale-[0.985] z-0 pointer-events-none'
                  }`}
                >
                  <div
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse' && !prefersReducedMotion) {
                        setIsCoverHovered(true);
                      }
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === 'mouse') {
                        setIsCoverHovered(false);
                      }
                    }}
                    className={`relative rounded-xl overflow-hidden bg-white border ${
                      theme.cardBorderStrong
                    } max-h-full max-w-full flex items-center justify-center ${
                      zoomActive
                        ? 'shadow-[0_24px_48px_-12px_rgba(15,23,42,0.28)]'
                        : 'shadow-2xl'
                    }`}
                  >
                    <img
                      src={slide.imageUrl}
                      alt={slide.title}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onClick={() => isActive && setLightboxOpen(true)}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      className={`w-auto h-auto max-h-[360px] sm:max-h-[440px] max-w-full object-contain cursor-zoom-in select-none will-change-transform ${
                        prefersReducedMotion
                          ? ''
                          : 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
                      } ${zoomActive ? 'scale-[1.06]' : 'scale-100'}`}
                    />

                    {/* Subtle specular sheen overlay during 3D hover */}
                    {!prefersReducedMotion && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                        style={{
                          opacity: zoomActive ? 0.22 : 0,
                          background: `radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.85), transparent 60%)`,
                        }}
                      />
                    )}

                    {/* Quick Zoom Trigger Button */}
                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setLightboxOpen(true)}
                      aria-label={`Zoom ${slide.title}`}
                      className="absolute top-3 right-3 p-2 bg-black/60 hover:bg-black/80 text-white rounded-lg backdrop-blur-xs opacity-80 sm:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer shadow-sm"
                      title="Click to view full image"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>

                    {/* Slide Badge */}
                    <div
                      className={`absolute bottom-3 left-3 px-2.5 py-1 ${theme.sliderBadgeBg} text-xs font-medium rounded backdrop-blur-xs shadow-xs pointer-events-none`}
                    >
                      {slide.badge}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous image"
          className={`absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white/90 hover:bg-white shadow-md border z-20 cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 ${theme.sliderArrowText}`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next image"
          className={`absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 rounded-full bg-white/90 hover:bg-white shadow-md border z-20 cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 ${theme.sliderArrowText}`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Synced Dot Indicators */}
      <div
        className="flex items-center justify-center gap-1.5"
        role="tablist"
        aria-label="Slide indicators"
      >
        {slides.map((slide, idx) => {
          const isSelected = idx === safeIndex;
          return (
            <button
              key={`dot-${slide.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-label={`View slide ${idx + 1}: ${slide.title}`}
              onClick={() => setCurrentIndex(idx)}
              className="h-7 px-1.5 flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
            >
              <span
                className={`block w-2.5 h-2.5 rounded-full transition-[transform,opacity,background-color] duration-200 ${
                  isSelected
                    ? `${theme.sliderDotActive} scale-125 opacity-100 shadow-xs`
                    : `${theme.sliderDotInactive} scale-90 opacity-75`
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Slide Caption & Description */}
      <div
        className={`bg-white rounded-xl p-3.5 sm:p-4 border ${theme.cardBorder} shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-semibold text-slate-900 text-sm sm:text-base">
              {activeSlide.title}
            </h3>
            <span className="text-slate-300">·</span>
            <span className={`text-xs ${theme.kickerText} font-devanagari font-medium`}>
              {activeSlide.hindiTitle}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5 line-clamp-1 sm:line-clamp-none">
            {activeSlide.description}
          </p>
        </div>

        <button
          type="button"
          onClick={onPayNowClick}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer shrink-0 ${theme.softBtn}`}
        >
          <QrCode className={`w-3.5 h-3.5 ${theme.kickerIcon}`} />
          <span className="tabular-nums">Pay ₹{orderTotal} via QR</span>
        </button>
      </div>

      {/* Slider Thumbnails Bar */}
      <div className={`grid ${thumbnailGridClass} gap-2 pt-0.5`}>
        {slides.map((slide, idx) => {
          const isSelected = idx === safeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-current={isSelected ? 'true' : undefined}
              aria-label={`Select ${slide.title}`}
              className={`group/thumb relative flex flex-col items-center gap-1.5 p-1 sm:p-1.5 rounded-xl border text-center transition-[transform,opacity,background-color,border-color] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
                isSelected
                  ? `${theme.sliderThumbActive} shadow-xs -translate-y-0.5`
                  : `border-slate-200/80 bg-white opacity-85 hover:opacity-100 ${theme.sliderThumbHover}`
              }`}
            >
              <div className="w-full aspect-square rounded-lg overflow-hidden bg-slate-50 flex items-center justify-center border border-slate-100">
                <img
                  src={slide.imageUrl}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isSelected
                      ? 'scale-[1.04]'
                      : 'group-hover/thumb:scale-[1.06]'
                  }`}
                />
              </div>
              <span
                className={`text-[10px] sm:text-xs font-medium leading-tight truncate w-full px-0.5 ${
                  isSelected ? theme.sliderThumbActiveText : 'text-slate-600'
                }`}
              >
                {slide.title.split(' ')[0]}
              </span>
              <span
                aria-hidden="true"
                className={`h-0.5 w-7 rounded-full transition-[transform,opacity] duration-200 ${
                  theme.sliderThumbIndicator
                } ${isSelected ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}`}
              />
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSlide.title} full image preview`}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close image viewer"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer z-50"
            title="Close viewer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous image in viewer"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer z-50"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-4xl max-h-[90vh] flex flex-col items-center px-10"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeSlide.imageUrl}
              alt={activeSlide.title}
              referrerPolicy="no-referrer"
              className="max-h-[80vh] w-auto max-w-full object-contain rounded-lg shadow-2xl"
            />
            <div className="mt-3 text-center text-white">
              <p className="font-semibold text-sm sm:text-base">{activeSlide.title}</p>
              <p className="text-xs text-slate-200 mt-0.5 font-devanagari">
                {activeSlide.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next image in viewer"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer z-50"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};

