import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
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

  const toggleDietary = (tag) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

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
      return matchesCategory && matchesDietary && matchesSearch;
    });
  }, [menuItems, selectedCategory, selectedDietary, searchQuery]);

  const groupedSections = useMemo(() => {
    const categoriesToRender =
      selectedCategory === 'All'
        ? MENU_CATEGORIES.filter((c) => c !== 'All')
        : [selectedCategory];

    return categoriesToRender
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((item) => item.category === cat),
      }))
      .filter((section) => section.items.length > 0);
  }, [filteredItems, selectedCategory]);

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
        <div className="menu-category-tabs flex items-center gap-2 overflow-x-auto pb-1">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`menu-category-pill px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap border border-transparent cursor-pointer ${
                selectedCategory === category
                  ? 'is-active text-[#2C1E16]'
                  : 'text-[#4A3525] hover:bg-[#FAF6F0]/70'
              }`}
            >
              {category}
            </button>
          ))}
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
            }}
            className="px-4 py-2 rounded-full bg-[#FAF6F0] text-[#2C1E16] text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-14">
          {groupedSections.map((section) => (
            <section
              key={section.category}
              data-scroll-reveal
              className="space-y-5"
            >
              <div className="flex items-center justify-between border-b border-[#B8860B]/40 pb-4">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C1E16]">
                  {section.category}
                </h2>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F2EAE0] text-[#4A3525] border border-[#B8860B]/15">
                  {section.items.length}{' '}
                  {section.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {section.items.map((item) => {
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
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
