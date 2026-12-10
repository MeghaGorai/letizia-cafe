import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_SECTIONS, GALLERY_ITEMS } from '../../data/galleryData';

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
      className="relative min-h-screen overflow-x-clip"
      style={{
        background: 'linear-gradient(180deg, #F8F1E7 0%, #EFE4D4 50%, #F7EFE4 100%)',
      }}
    >
      {/* Subtle Paper/Linen Grain & Slow-Drifting Ambient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'radial-gradient(#2C1E16 0.6px, transparent 0.6px)',
          backgroundSize: '18px 18px',
        }}
      />
      <div
        aria-hidden="true"
        className="gallery-ambient-orb pointer-events-none fixed -top-24 -left-24 w-[420px] h-[420px] rounded-full z-0 blur-3xl"
        style={{ background: 'rgba(184, 134, 11, 0.12)' }}
      />
      <div
        aria-hidden="true"
        className="gallery-ambient-orb pointer-events-none fixed top-1/3 -right-28 w-[460px] h-[460px] rounded-full z-0 blur-3xl"
        style={{
          background: 'rgba(92, 58, 33, 0.08)',
          animationDelay: '-7s',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12 sm:pb-16 space-y-10">
        {/* Frosted-Parchment Category Filter Bar */}
        <div className="inline-flex flex-wrap items-center gap-2 p-2 rounded-2xl bg-[#FAF5ED]/80 backdrop-blur-md border border-[#B8860B]/25 shadow-sm">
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
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer transition-all duration-300 active:scale-95 ${
                  isActive
                    ? 'bg-[#2C1E16] text-[#FAF6F0] border border-[#B8860B]/50 shadow-[0_4px_14px_rgba(44,30,22,0.22)]'
                    : 'text-[#4A3525] hover:bg-[#EFE4D4]/70 hover:text-[#2C1E16] border border-transparent'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Photo Sections */}
        <div className="space-y-14">
          {GALLERY_SECTIONS.filter(
            (sec) => selectedCategory === 'All' || sec.category === selectedCategory
          ).map((sec) => {
            const sectionItems = filteredItems.filter(
              (item) => item.category === sec.category
            );
            if (sectionItems.length === 0) return null;

            return (
              <section key={sec.category} className="space-y-6">
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4">
                  <div className="space-y-1.5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C1E16]">
                      {sec.category}
                    </h2>
                    <div className="flex items-center gap-2.5">
                      <span className="h-px w-10 bg-[#B8860B]/70" />
                      <span className="w-1.5 h-1.5 rotate-45 bg-[#B8860B]" />
                      <span className="h-px w-28 bg-[#B8860B]/30" />
                    </div>
                    <p className="text-sm text-[#4A3525]/80">{sec.subtitle}</p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] text-[#4A3525]/70 font-semibold shrink-0">
                    {sectionItems.length}{' '}
                    {sectionItems.length === 1 ? 'Photo' : 'Photos'}
                  </span>
                </div>

                {/* Section Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-stretch">
                  {sectionItems.map((item, localIdx) => {
                    const globalIdx = filteredItems.findIndex((f) => f.id === item.id);
                    const isVisible = !!visibleCards[item.id];
                    return (
                      <div
                        key={item.id}
                        ref={(el) => {
                          if (globalIdx !== -1) cardRefs.current[globalIdx] = el;
                        }}
                        data-gallery-id={item.id}
                        style={{ transitionDelay: `${(localIdx % 3) * 70}ms` }}
                        onClick={() => openLightbox(globalIdx)}
                        role="button"
                        tabIndex={0}
                        aria-label={item.title}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            openLightbox(globalIdx);
                          }
                        }}
                        className={`gallery-card-reveal ${
                          isVisible ? 'is-visible' : ''
                        } aspect-[4/3] bg-[#E8DAC6]/45 backdrop-blur-[2px] overflow-hidden cursor-pointer group flex items-center justify-center transition-shadow duration-500 hover:shadow-[0_18px_38px_-12px_rgba(44,30,22,0.28)]`}
                      >
                        <img
                          src={getImageSrc(item)}
                          alt={item.title}
                          decoding="async"
                          loading="lazy"
                          onError={() => handleImageError(item.id)}
                          className="w-full h-full object-contain block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Smooth Animated Photo-Focused Lightbox Modal */}
        {activeItem && (
          <div
            className="gallery-lightbox-backdrop fixed inset-0 z-50 bg-[#1A110B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <div
              className="gallery-lightbox-panel relative max-w-5xl w-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#FAF6F0]/92 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-2 sm:left-4 z-20 w-10 h-10 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div key={activeItem.id} className="gallery-slide-swap flex items-center justify-center">
                <img
                  src={getImageSrc(activeItem)}
                  alt={activeItem.title}
                  decoding="async"
                  onError={() => handleImageError(activeItem.id)}
                  className="max-h-[85vh] max-w-full w-auto h-auto object-contain block"
                />
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-2 sm:right-4 z-20 w-10 h-10 rounded-full bg-[#FAF6F0]/90 text-[#2C1E16] flex items-center justify-center hover:bg-[#FAF6F0] transition-colors cursor-pointer active:scale-95 shadow-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
