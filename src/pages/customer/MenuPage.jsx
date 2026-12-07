import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { MENU_CATEGORIES, DIETARY_FILTERS } from '../../data/seedData';
import { formatCurrency } from '../../utils/formatters';
import MenuImage from '../../components/MenuImage';
import VegBadge from '../../components/VegBadge';

export default function MenuPage() {
  const { menuItems } = useCafe();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDietary, setSelectedDietary] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [turnDirection, setTurnDirection] = useState('next');
  const [pageTurnKey, setPageTurnKey] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const flipTimerRef = useRef(null);
  const categoryTabsRef = useRef(null);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    };
  }, []);

  const toggleDietary = (tag) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
    setCurrentPageIndex(0);
  };

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const tags = item.dietaryTags || item.dietary || [];
      const matchesDietary =
        selectedDietary.length === 0 ||
        selectedDietary.every((tag) => {
          if (tag === 'Veg') return item.isVeg === true;
          if (tag === 'Non-Veg') return item.isVeg === false;
          return tags.includes(tag);
        });

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesDietary && matchesSearch;
    });
  }, [menuItems, selectedDietary, searchQuery]);

  const groupedSections = useMemo(() => {
    return MENU_CATEGORIES.filter((c) => c !== 'All')
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((item) => item.category === cat),
      }))
      .filter((section) => section.items.length > 0);
  }, [filteredItems]);

  const totalPages = groupedSections.length;
  const safePageIndex = totalPages > 0 ? Math.min(currentPageIndex, totalPages - 1) : 0;
  const activeSection = totalPages > 0 ? groupedSections[safePageIndex] : null;

  useEffect(() => {
    const activePill = categoryTabsRef.current?.querySelector(
      '.menu-category-pill[aria-pressed="true"]'
    );
    activePill?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [selectedCategory, activeSection?.category]);

  const goToPage = (targetIndex, nextCategory) => {
    if (totalPages === 0 || isFlipping) return;
    const clamped = Math.max(0, Math.min(targetIndex, totalPages - 1));
    if (clamped !== safePageIndex) {
      setIsFlipping(true);
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
      flipTimerRef.current = setTimeout(() => {
        setIsFlipping(false);
      }, 700);
      setTurnDirection(clamped > safePageIndex ? 'next' : 'prev');
      setPageTurnKey((k) => k + 1);
      setCurrentPageIndex(clamped);
    }
    if (nextCategory !== undefined) {
      setSelectedCategory(nextCategory);
    } else if (groupedSections[clamped]) {
      setSelectedCategory(groupedSections[clamped].category);
    }
  };

  const handleCategoryClick = (category, event) => {
    event.currentTarget.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
    if (category === 'All') {
      goToPage(0, 'All');
      return;
    }
    const idx = groupedSections.findIndex((s) => s.category === category);
    if (idx !== -1) {
      goToPage(idx, category);
    } else {
      setSelectedCategory(category);
    }
  };

  const handlePrevPage = () => {
    if (safePageIndex > 0) {
      goToPage(safePageIndex - 1);
    }
  };

  const handleNextPage = () => {
    if (safePageIndex < totalPages - 1) {
      goToPage(safePageIndex + 1);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Header */}
      <div
        data-scroll-reveal
        className="flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <p className="editorial-kicker text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold mb-1">
            La Letizia Café &amp; Restro
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1E16]">
            Digital Menu
          </h1>
          <p className="text-sm text-[#4A3525]/80 mt-1">
            Cold coffees, charcoal-grilled kebabs, wood-fired pizzas, pastas &amp; desserts.
          </p>
        </div>
      </div>

      {/* Filters & Search */}
      <div
        data-scroll-reveal
        className="bg-[#F2EAE0]/75 rounded-2xl border border-[#B8860B]/15 p-5 sm:p-6 space-y-5 shadow-[0_8px_24px_rgba(44,30,22,0.04)]"
      >
        {/* Category Tabs */}
          <div
            ref={categoryTabsRef}
            className="menu-category-tabs flex flex-nowrap items-center gap-2 overflow-x-auto pb-2"
          >
          {MENU_CATEGORIES.map((category) => {
            const isActive =
              category === 'All'
                ? selectedCategory === 'All'
                : activeSection?.category === category || selectedCategory === category;
            return (
              <button
                type="button"
                key={category}
                onClick={(event) => handleCategoryClick(category, event)}
                aria-pressed={isActive}
                className={`menu-category-pill shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-transparent cursor-pointer ${
                  isActive
                    ? 'is-active text-[#2C1E16]'
                    : 'text-[#4A3525] hover:bg-[#FAF6F0]/70'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search + Dietary Pills */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between pt-2 border-t border-[#B8860B]/10">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#4A3525]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cold coffee, kebab, pasta, pizza..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#FAF6F0] border border-[#B8860B]/15 text-sm focus:outline-none focus:border-[#C86D51]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A3525]/75 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filter:
            </span>
            {DIETARY_FILTERS.map((tag) => {
              const active = selectedDietary.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => toggleDietary(tag)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#C86D51] text-[#2C1E16] border-[#C86D51]'
                      : 'bg-[#F2EAE0] text-[#4A3525] border-[#B8860B]/20 hover:bg-[#F2EAE0]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Grid Grouped by Category */}
      {groupedSections.length === 0 ? (
        <div className="bg-[#F2EAE0]/60 rounded-2xl border border-[#B8860B]/10 p-12 text-center space-y-3">
          <p className="font-serif text-xl font-semibold text-[#2C1E16]">
            No matching items found
          </p>
          <p className="text-sm text-[#4A3525]/75">
            Try clearing your dietary filters or searching for another dish.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSelectedDietary([]);
              setSearchQuery('');
              setCurrentPageIndex(0);
            }}
            className="px-4 py-2 rounded-full bg-[#FAF6F0] text-[#2C1E16] text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="magazine-stage">
          <section
            key={`${activeSection.category}-${pageTurnKey}`}
            className={`magazine-page magazine-page-turn-${turnDirection} bg-[#FAF6F0] rounded-3xl border border-[#B8860B]/20 shadow-[0_16px_44px_rgba(44,30,22,0.07)] p-5 sm:p-8 lg:p-10 space-y-8`}
          >
            {/* Magazine Page Header & Top Navigation */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#B8860B]/30 pb-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#4A3525]/75 font-semibold">
                  <BookOpen className="w-3.5 h-3.5 text-[#C86D51]" />
                  <span>
                    Page {safePageIndex + 1} of {totalPages}
                  </span>
                  <span className="text-[#B8860B]/50">•</span>
                  <span>
                    {activeSection.items.length}{' '}
                    {activeSection.items.length === 1 ? 'item' : 'items'}
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2C1E16]">
                  {activeSection.category}
                </h2>
              </div>

              <div className="flex items-center gap-2.5 self-start sm:self-end">
                <button
                  type="button"
                  onClick={handlePrevPage}
                  disabled={safePageIndex === 0}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                    safePageIndex === 0
                      ? 'bg-[#F2EAE0]/60 text-[#4A3525]/40 border-[#B8860B]/10 cursor-not-allowed'
                      : 'bg-[#F2EAE0] text-[#2C1E16] border-[#B8860B]/25 hover:bg-[#C86D51]/15 cursor-pointer'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous Page
                </button>
                <button
                  type="button"
                  onClick={handleNextPage}
                  disabled={safePageIndex >= totalPages - 1}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                    safePageIndex >= totalPages - 1
                      ? 'bg-[#F2EAE0]/60 text-[#4A3525]/40 border-[#B8860B]/10 cursor-not-allowed'
                      : 'bg-[#F2EAE0] text-[#2C1E16] border-[#B8860B]/25 hover:bg-[#C86D51]/15 cursor-pointer'
                  }`}
                >
                  Next Page
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Menu Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {activeSection.items.map((item) => {
                const available = item.isAvailable ?? item.available ?? true;
                const tags = (item.dietaryTags || item.dietary || []).filter(
                  (t) => t !== 'Veg' && t !== 'Non-Veg'
                );
                return (
                  <div
                    key={item.id}
                    className={`group menu-item-card bg-[#F2EAE0] rounded-2xl border border-[#B8860B]/15 overflow-hidden shadow-[0_6px_20px_rgba(44,30,22,0.04)] flex flex-col ${
                      !available
                        ? 'opacity-80'
                        : 'menu-item-available'
                    }`}
                  >
                    <div className="relative aspect-[16/9] bg-[#F2EAE0] overflow-hidden">
                      <MenuImage
                        src={item.image}
                        alt={item.name}
                        className={`menu-card-image w-full h-full object-cover ${
                          available ? 'group-hover:scale-[1.04]' : 'grayscale-[40%]'
                        }`}
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FAF6F0]/90 text-[#2C1E16] backdrop-blur-xs">
                        {item.category}
                      </span>
                      {!available && (
                        <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-[#FAF6F0]/85 text-[#2C1E16]">
                          Sold Out
                        </span>
                      )}
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2">
                            <VegBadge isVeg={item.isVeg} className="mt-1" />
                            <h3 className="font-serif text-lg font-semibold text-[#2C1E16] leading-snug">
                              {item.name}
                            </h3>
                          </div>
                          <span className="font-bold text-base text-[#2C1E16] shrink-0 tabular-nums">
                            {formatCurrency(item.price)}
                          </span>
                        </div>
                        <p className="text-sm text-[#4A3525]/90 leading-relaxed">
                          {item.description}
                        </p>
                        {tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {tags.map((tag) => (
                              <span
                                key={tag}
                                className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                                  tag === 'Signature'
                                    ? 'bg-[#C86D51]/20 text-[#2C1E16] border border-[#2C1E16]/20'
                                    : tag === 'Bestseller'
                                    ? 'bg-[#C86D51]/20 text-[#2C1E16] border border-[#2C1E16]/20'
                                    : 'bg-[#F2EAE0] text-[#4A3525]'
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Magazine Page Footer Navigation */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-[#B8860B]/25">
              <p className="text-xs uppercase tracking-[0.18em] text-[#4A3525]/70 font-semibold">
                Page {safePageIndex + 1} of {totalPages} — {activeSection.category}
              </p>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrevPage}
                  disabled={safePageIndex === 0}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                    safePageIndex === 0
                      ? 'bg-[#F2EAE0]/60 text-[#4A3525]/40 border-[#B8860B]/10 cursor-not-allowed'
                      : 'bg-[#F2EAE0] text-[#2C1E16] border-[#B8860B]/25 hover:bg-[#C86D51]/15 cursor-pointer'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous Page
                </button>
                <button
                  type="button"
                  onClick={handleNextPage}
                  disabled={safePageIndex >= totalPages - 1}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                    safePageIndex >= totalPages - 1
                      ? 'bg-[#F2EAE0]/60 text-[#4A3525]/40 border-[#B8860B]/10 cursor-not-allowed'
                      : 'bg-[#F2EAE0] text-[#2C1E16] border-[#B8860B]/25 hover:bg-[#C86D51]/15 cursor-pointer'
                  }`}
                >
                  Next Page
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
