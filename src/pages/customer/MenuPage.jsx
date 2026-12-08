import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { MENU_CATEGORIES, DIETARY_FILTERS } from '../../data/seedData';
import { formatCurrency } from '../../utils/formatters';
import MenuImage from '../../components/MenuImage';
import VegBadge from '../../components/VegBadge';

const MENU_ITEMS_PER_PAGE = 4;

function MenuBookBrand() {
  return (
    <div className="book-menu-brand">
      <img src="/images/logo.png" alt="" decoding="async" />
      <span>La Letizia Café</span>
    </div>
  );
}

function MenuBookPage({ page, side, isLeaf = false }) {
  if (page.isCover) {
    return (
      <aside className={`book-cover-page book-page-${side}`} aria-label="Menu book cover">
        <MenuBookBrand />
        <div className="book-left-page-frame">
          <span className="book-left-page-crest">
            <BookOpen className="w-7 h-7" />
          </span>
          <span className="book-left-page-rule" />
          <span className="book-left-page-tagline">CAFE AND RESTRO</span>
        </div>
      </aside>
    );
  }

  return (
    <section
      className={`${isLeaf ? 'book-leaf-sheet' : 'magazine-page book-menu-page book-page-' + side}`}
      aria-label={`Menu page ${page.pageNumber}: ${page.category}`}
    >
      <header className="book-menu-page-heading">
        <MenuBookBrand />
        <h2 className="magazine-page-heading font-serif font-bold text-[#2C1E16]">
          {page.category}
        </h2>
      </header>

      <div className="book-items-grid">
        {page.items.map((item) => {
          const available = item.isAvailable ?? item.available ?? true;
          const tags = (item.dietaryTags || item.dietary || []).filter(
            (tag) => tag !== 'Veg' && tag !== 'Non-Veg'
          );
          return (
            <div
              key={item.id}
              className={`group menu-item-card bg-[#F2EAE0] rounded-xl border border-[#B8860B]/15 overflow-hidden shadow-[0_4px_12px_rgba(44,30,22,0.04)] flex flex-row ${
                !available ? 'opacity-80' : 'menu-item-available'
              }`}
            >
              <div className="menu-card-thumbnail relative w-12 h-12 sm:w-[84px] sm:h-[84px] shrink-0 bg-[#F2EAE0] overflow-hidden">
                <MenuImage
                  src={item.image}
                  alt={item.name}
                  loading="eager"
                  className={`menu-card-image w-full h-full object-cover ${
                    available ? 'group-hover:scale-[1.04]' : 'grayscale-[40%]'
                  }`}
                />
                <span className="absolute top-1 left-1 max-w-[42px] sm:max-w-[76px] truncate px-1 py-0.5 rounded-full text-[8px] sm:text-[9px] leading-tight font-semibold bg-[#FAF6F0]/90 text-[#2C1E16] backdrop-blur-xs">
                  {item.category}
                </span>
                {!available && (
                  <span className="absolute bottom-1 left-1 px-1 py-0.5 rounded-full text-[8px] leading-tight font-semibold bg-[#FAF6F0]/90 text-[#2C1E16]">
                    Sold Out
                  </span>
                )}
              </div>

              <div className="menu-card-copy min-w-0 flex-1 p-1 sm:p-3">
                <div className="menu-card-content space-y-1">
                  <div className="menu-card-title-row flex w-full items-start gap-1">
                    <div className="menu-card-title flex min-w-0 flex-1 items-start gap-1">
                      <VegBadge isVeg={item.isVeg} className="mt-0.5" />
                      <h3 className="min-w-0 font-serif text-[10px] sm:text-base font-semibold text-[#2C1E16] leading-tight">
                        {item.name}
                      </h3>
                    </div>
                    <span className="menu-card-price ml-auto whitespace-nowrap font-bold text-[9px] sm:text-sm text-[#2C1E16] shrink-0 tabular-nums">
                      {formatCurrency(item.price)}
                    </span>
                  </div>
                  <p className="menu-item-description text-[9px] sm:text-xs text-[#4A3525]/90 leading-snug">
                    {item.description}
                  </p>
                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-1 py-0.5 rounded-md text-[8px] sm:text-[10px] leading-tight font-semibold ${
                            tag === 'Signature' || tag === 'Bestseller'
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
      <footer className="book-page-number">— {page.pageNumber} —</footer>
    </section>
  );
}

export default function MenuPage() {
  const { menuItems } = useCafe();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDietary, setSelectedDietary] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentSpreadIndex, setCurrentSpreadIndex] = useState(0);
  const [turnDirection, setTurnDirection] = useState('next');
  const [pageTransition, setPageTransition] = useState(null);
  const flipTimerRef = useRef(null);
  const pageTransitionKeyRef = useRef(0);
  const currentSpreadIndexRef = useRef(0);
  const categoryTabsRef = useRef(null);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    };
  }, []);

  const completePageTransition = (key) => {
    if (pageTransitionKeyRef.current !== key) return;
    if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
    flipTimerRef.current = null;
    setPageTransition(null);
  };

  const toggleDietary = (tag) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
    setCurrentSpreadIndex(0);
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

  const bookPages = useMemo(
    () =>
      groupedSections.flatMap((section) => {
        const pageCount = Math.ceil(section.items.length / MENU_ITEMS_PER_PAGE);
        return Array.from({ length: pageCount }, (_, pageIndex) => ({
          category: section.category,
          items: section.items.slice(
            pageIndex * MENU_ITEMS_PER_PAGE,
            (pageIndex + 1) * MENU_ITEMS_PER_PAGE
          ),
        }));
      }),
    [groupedSections]
  );

  const numberedBookPages = useMemo(
    () => bookPages.map((page, index) => ({ ...page, pageNumber: index + 1 })),
    [bookPages]
  );
  const spreadOffset = numberedBookPages.length % 2;
  const bookSpreads = useMemo(() => {
    const pages = spreadOffset
      ? [{ isCover: true }, ...numberedBookPages]
      : numberedBookPages;
    return Array.from({ length: pages.length / 2 }, (_, index) => ({
      leftPage: pages[index * 2],
      rightPage: pages[index * 2 + 1],
    }));
  }, [numberedBookPages, spreadOffset]);

  const totalPages = bookPages.length;
  const totalSpreads = bookSpreads.length;
  const safeSpreadIndex =
    totalSpreads > 0 ? Math.min(currentSpreadIndex, totalSpreads - 1) : 0;
  const activeSpread = totalSpreads > 0 ? bookSpreads[safeSpreadIndex] : null;
  const spreadCategories = [activeSpread?.leftPage, activeSpread?.rightPage].filter(Boolean);
  const visibleLeftPage =
    pageTransition && turnDirection === 'next'
      ? pageTransition.fromSpread.leftPage
      : activeSpread?.leftPage;
  const visibleRightPage =
    pageTransition && turnDirection === 'prev'
      ? pageTransition.fromSpread.rightPage
      : activeSpread?.rightPage;
  const leafFrontPage = pageTransition
    ? turnDirection === 'next'
      ? pageTransition.fromSpread.rightPage
      : pageTransition.fromSpread.leftPage
    : null;
  const leafBackPage = pageTransition
    ? turnDirection === 'next'
      ? pageTransition.toSpread.leftPage
      : pageTransition.toSpread.rightPage
    : null;
  currentSpreadIndexRef.current = safeSpreadIndex;

  useEffect(() => {
    const activePill = categoryTabsRef.current?.querySelector(
      '.menu-category-pill[aria-pressed="true"]'
    );
    activePill?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [selectedCategory, activeSpread?.leftPage?.category, activeSpread?.rightPage?.category]);

  const goToSpread = (targetIndex, nextCategory) => {
    if (totalSpreads === 0) return;
    const clamped = Math.max(0, Math.min(targetIndex, totalSpreads - 1));
    if (clamped !== safeSpreadIndex) {
      if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        pageTransitionKeyRef.current += 1;
        setPageTransition(null);
      } else {
        const previousIndex = currentSpreadIndexRef.current;
        const transitionKey = pageTransitionKeyRef.current + 1;
        pageTransitionKeyRef.current = transitionKey;
        setPageTransition({
          fromSpread: bookSpreads[previousIndex],
          toSpread: bookSpreads[clamped],
          key: transitionKey,
        });
        flipTimerRef.current = setTimeout(() => {
          completePageTransition(transitionKey);
        }, 550);
        setTurnDirection(clamped > safeSpreadIndex ? 'next' : 'prev');
      }
      currentSpreadIndexRef.current = clamped;
      setCurrentSpreadIndex(clamped);
    }
    if (nextCategory !== undefined) {
      setSelectedCategory(nextCategory);
    } else if (bookSpreads[clamped]) {
      const spread = bookSpreads[clamped];
      setSelectedCategory(
        spread.rightPage?.category || spread.leftPage?.category || 'All'
      );
    }
  };

  const handleCategoryClick = (category, event) => {
    event.currentTarget.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
    if (category === 'All') {
      goToSpread(0, 'All');
      return;
    }
    const idx = bookPages.findIndex((page) => page.category === category);
    if (idx !== -1) {
      goToSpread(Math.floor((idx + spreadOffset) / 2), category);
    } else {
      setSelectedCategory(category);
    }
  };

  const handlePrevSpread = () => {
    if (safeSpreadIndex > 0) {
      goToSpread(safeSpreadIndex - 1);
    }
  };

  const handleNextSpread = () => {
    if (safeSpreadIndex < totalSpreads - 1) {
      goToSpread(safeSpreadIndex + 1);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12 sm:pb-16 space-y-8">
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
                : spreadCategories.some((page) => page.category === category) ||
                  selectedCategory === category;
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
              setCurrentSpreadIndex(0);
            }}
            className="px-4 py-2 rounded-full bg-[#FAF6F0] text-[#2C1E16] text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="book-spread-layout">
          <div className="book-spread-navigation">
            <p className="text-xs uppercase tracking-[0.18em] text-[#4A3525]/75 font-semibold">
              Spread {safeSpreadIndex + 1} of {totalSpreads}
            </p>
            <div className="book-page-navigation flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevSpread}
                disabled={safeSpreadIndex === 0}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                  safeSpreadIndex === 0
                    ? 'bg-[#F2EAE0]/60 text-[#4A3525]/40 border-[#B8860B]/10 cursor-not-allowed'
                    : 'bg-[#F2EAE0] text-[#2C1E16] border-[#B8860B]/25 hover:bg-[#C86D51]/15 cursor-pointer'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                Previous Page
              </button>
              <button
                type="button"
                onClick={handleNextSpread}
                disabled={safeSpreadIndex >= totalSpreads - 1}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                  safeSpreadIndex >= totalSpreads - 1
                    ? 'bg-[#F2EAE0]/60 text-[#4A3525]/40 border-[#B8860B]/10 cursor-not-allowed'
                    : 'bg-[#F2EAE0] text-[#2C1E16] border-[#B8860B]/25 hover:bg-[#C86D51]/15 cursor-pointer'
                }`}
              >
                Next Page
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div
            className="magazine-stage book-spread"
            aria-label={`Spread ${safeSpreadIndex + 1} of ${totalSpreads}`}
          >
            <MenuBookPage page={visibleLeftPage} side="left" />
            <MenuBookPage page={visibleRightPage} side="right" />
            {pageTransition && (
              <div
                key={`leaf-${pageTransition.key}`}
                className={`book-page-leaf book-page-leaf-${turnDirection}`}
                onAnimationEnd={() => completePageTransition(pageTransition.key)}
                aria-hidden="true"
              >
                <div className={`book-leaf-face book-leaf-front book-leaf-front-${turnDirection}`}>
                  <MenuBookPage
                    page={leafFrontPage}
                    side={turnDirection === 'next' ? 'right' : 'left'}
                    isLeaf
                  />
                </div>
                <div className={`book-leaf-face book-leaf-back book-leaf-back-${turnDirection}`}>
                  <MenuBookPage
                    page={leafBackPage}
                    side={turnDirection === 'next' ? 'left' : 'right'}
                    isLeaf
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
