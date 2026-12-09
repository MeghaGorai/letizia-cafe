import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  X,
  CalendarCheck,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../../data/galleryData';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [failedImages, setFailedImages] = useState({});
  const [visibleCards, setVisibleCards] = useState({});
  const cardRefs = useRef([]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Staggered 60fps IntersectionObserver reveal
  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, filteredItems.length);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-gallery-id');
            if (id) {
              setVisibleCards((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filteredItems]);

  const handleImageError = useCallback((id) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const getImageSrc = (item) =>
    failedImages[item.id] && item.fallbackImage ? item.fallbackImage : item.imageUrl;

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <div
      className="min-h-screen bg-[#FAF6F0]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 12% 8%, rgba(184, 134, 11, 0.08) 0%, transparent 42%), radial-gradient(circle at 88% 18%, rgba(44, 30, 22, 0.05) 0%, transparent 40%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {/* Editorial Hero Header */}
        <section className="relative rounded-3xl bg-[#F2EAE0]/75 border border-[#B8860B]/25 p-6 sm:p-10 shadow-[0_14px_40px_rgba(44,30,22,0.06)] overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#2C1E16] font-semibold">
                <Camera className="w-3.5 h-3.5 text-[#B8860B]" />
                <span>La Letizia Café &amp; Restro</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1E16] tracking-tight">
                Moments &amp; Atmosphere
              </h1>
              {/* Ornamental Antique-Gold Divider */}
              <div className="flex items-center gap-3 pt-0.5">
                <span className="h-px w-12 bg-[#B8860B]/60" />
                <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
                <span className="h-px w-24 bg-[#B8860B]/30" />
              </div>
              <p className="text-sm sm:text-base text-[#4A3525]/85 leading-relaxed pt-1">
                Explore our dual rooftop sky garden and glasshouse indoor lounge—open late
                for unhurried conversations, group hangouts, and memorable evenings in Ballygunge.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4">
              <Link
                to="/reserve"
                className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2C1E16] text-[#FAF6F0] text-xs sm:text-sm font-semibold overflow-hidden shadow-[0_8px_22px_rgba(44,30,22,0.18)] hover:shadow-[0_10px_28px_rgba(184,134,11,0.28)] transition-all duration-300 active:scale-95"
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#B8860B]/30 to-transparent" />
                <CalendarCheck className="w-4 h-4 text-[#B8860B] relative z-10" />
                <span className="relative z-10">Reserve a Table</span>
              </Link>
              <span className="text-xs uppercase tracking-[0.18em] text-[#4A3525]/70 font-semibold">
                {filteredItems.length} {filteredItems.length === 1 ? 'Moment' : 'Moments'}
              </span>
            </div>
          </div>

          {/* Frosted-Glass Highlight Strip */}
          <div className="mt-7 pt-5 border-t border-[#B8860B]/20 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-medium text-[#2C1E16]/85">
            <span className="px-3 py-1 rounded-full bg-[#FAF6F0]/80 border border-[#B8860B]/20 backdrop-blur-xs">
              Rooftop Sky Garden
            </span>
            <span className="text-[#B8860B]">•</span>
            <span className="px-3 py-1 rounded-full bg-[#FAF6F0]/80 border border-[#B8860B]/20 backdrop-blur-xs">
              Emerald Neon Lounge
            </span>
            <span className="text-[#B8860B]">•</span>
            <span className="px-3 py-1 rounded-full bg-[#FAF6F0]/80 border border-[#B8860B]/20 backdrop-blur-xs">
              Open Till 5:00 AM
            </span>
            <span className="text-[#B8860B]">•</span>
            <span className="px-3 py-1 rounded-full bg-[#FAF6F0]/80 border border-[#B8860B]/20 backdrop-blur-xs">
              Ballygunge
            </span>
          </div>
        </section>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                aria-pressed={isActive}
                className={`menu-category-pill px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap border cursor-pointer transition-all duration-300 active:scale-95 ${
                  isActive
                    ? 'is-active text-[#2C1E16] border-[#B8860B]/50 shadow-[0_4px_14px_rgba(184,134,11,0.16)]'
                    : 'bg-[#F2EAE0]/75 text-[#4A3525] border-[#B8860B]/20 hover:bg-[#FAF6F0] hover:border-[#B8860B]/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredItems.map((item, idx) => {
            const isVisible = !!visibleCards[item.id];
            return (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-gallery-id={item.id}
                style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
                onClick={() => openLightbox(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(idx);
                  }
                }}
                className={`gallery-card-reveal ${
                  isVisible ? 'is-visible' : ''
                } group bg-[#F2EAE0] rounded-2xl border border-[#B8860B]/25 overflow-hidden shadow-[0_8px_26px_rgba(44,30,22,0.06)] hover:shadow-[0_18px_40px_rgba(44,30,22,0.12)] hover:border-[#B8860B]/55 hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer flex flex-col`}
              >
                <div className="relative aspect-[4/3] bg-[#FAF6F0] overflow-hidden flex items-center justify-center p-2.5">
                  <img
                    src={getImageSrc(item)}
                    alt={item.title}
                    decoding="async"
                    loading="lazy"
                    onError={() => handleImageError(item.id)}
                    className="w-full h-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FAF6F0]/92 text-[#2C1E16] border border-[#B8860B]/25 backdrop-blur-xs shadow-xs">
                    {item.category}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#2C1E16]/85 text-[#FAF6F0] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    View Moment
                    <ArrowUpRight className="w-3 h-3 text-[#B8860B]" />
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#2C1E16] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#4A3525]/85 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Smooth Animated Lightbox Modal */}
        {activeItem && (
          <div
            className="gallery-lightbox-backdrop fixed inset-0 z-50 bg-[#2C1E16]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <div
              className="gallery-lightbox-panel relative w-full max-w-4xl bg-[#FAF6F0] rounded-3xl border border-[#B8860B]/35 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FAF6F0]/92 text-[#2C1E16] border border-[#B8860B]/30 flex items-center justify-center hover:bg-[#F2EAE0] transition-colors cursor-pointer active:scale-95"
              >
                <X className="w-5 h-5" />
              </button>

              <div
                key={activeItem.id}
                className="gallery-slide-swap grid grid-cols-1 md:grid-cols-5"
              >
                <div className="md:col-span-3 bg-[#F2EAE0] relative aspect-[4/3] md:aspect-auto md:min-h-[420px] flex items-center justify-center p-3">
                  <img
                    src={getImageSrc(activeItem)}
                    alt={activeItem.title}
                    decoding="async"
                    onError={() => handleImageError(activeItem.id)}
                    className="w-full h-full max-h-[75vh] object-contain"
                  />
                </div>

                <div className="md:col-span-2 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-[#F2EAE0] text-[#2C1E16] border border-[#B8860B]/25">
                      {activeItem.category}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#2C1E16] leading-snug">
                      {activeItem.title}
                    </h3>
                    <p className="text-sm text-[#4A3525]/90 leading-relaxed">
                      {activeItem.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#B8860B]/20">
                    <span className="text-xs font-semibold text-[#4A3525]/70">
                      {lightboxIndex + 1} of {filteredItems.length}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={showPrev}
                        aria-label="Previous photo"
                        className="w-9 h-9 rounded-full bg-[#F2EAE0] text-[#2C1E16] border border-[#B8860B]/25 flex items-center justify-center hover:bg-[#C86D51]/15 transition-colors cursor-pointer active:scale-95"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={showNext}
                        aria-label="Next photo"
                        className="w-9 h-9 rounded-full bg-[#F2EAE0] text-[#2C1E16] border border-[#B8860B]/25 flex items-center justify-center hover:bg-[#C86D51]/15 transition-colors cursor-pointer active:scale-95"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
