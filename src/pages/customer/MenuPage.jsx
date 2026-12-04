import React, { useState, useMemo } from 'react';
import { Search, Plus, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { MENU_CATEGORIES, DIETARY_FILTERS } from '../../data/seedData';
import { formatCurrency } from '../../utils/formatters';
import MenuImage from '../../components/MenuImage';
import VegBadge from '../../components/VegBadge';

export default function MenuPage() {
  const { menuItems, addToCart, cartCount, setIsCartOpen } = useCafe();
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#C86D51] font-semibold mb-1">
            La Letizia Café &amp; Restro
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1E16]">
            Menu &amp; Online Ordering
          </h1>
          <p className="text-sm text-[#4A3525]/80 mt-1">
            Cold coffees, charcoal-grilled kebabs, wood-fired pizzas, pastas &amp; desserts.
          </p>
        </div>

        <button
          onClick={() => setIsCartOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2C1E16] hover:bg-[#4A3525] text-[#FAF6F0] text-sm font-semibold self-start md:self-auto transition-colors cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 text-[#B8860B]" />
          View Order Bag ({cartCount})
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white/75 rounded-2xl border border-[#4A3525]/10 p-4 sm:p-5 space-y-4">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#2C1E16] text-[#FAF6F0] shadow-xs'
                  : 'bg-[#F2EAE0]/70 text-[#4A3525] hover:bg-[#F2EAE0]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search + Dietary Pills */}
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between pt-2 border-t border-[#4A3525]/10">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#4A3525]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cold coffee, kebab, pasta, pizza..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#FAF6F0] border border-[#4A3525]/15 text-sm focus:outline-none focus:border-[#C86D51]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#4A3525]/70 mr-1">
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
                      ? 'bg-[#C86D51] text-white border-[#C86D51]'
                      : 'bg-white text-[#4A3525] border-[#4A3525]/20 hover:bg-[#F2EAE0]'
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
        <div className="bg-white/60 rounded-2xl border border-[#4A3525]/10 p-12 text-center space-y-3">
          <p className="font-serif text-xl font-semibold text-[#2C1E16]">
            No matching items found
          </p>
          <p className="text-sm text-[#4A3525]/70">
            Try clearing your dietary filters or searching for another dish.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSelectedDietary([]);
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-full bg-[#2C1E16] text-[#FAF6F0] text-xs font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {groupedSections.map((section) => (
            <section key={section.category} className="space-y-5">
              <div className="flex items-center justify-between border-b border-[#4A3525]/15 pb-3">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C1E16]">
                  {section.category}
                </h2>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F2EAE0] text-[#4A3525]">
                  {section.items.length}{' '}
                  {section.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.items.map((item) => {
                  const available = item.isAvailable ?? item.available ?? true;
                  const tags = (item.dietaryTags || item.dietary || []).filter(
                    (t) => t !== 'Veg' && t !== 'Non-Veg'
                  );
                  return (
                    <div
                      key={item.id}
                      className={`bg-white rounded-2xl border border-[#4A3525]/10 overflow-hidden shadow-xs flex flex-col transition-all ${
                        !available ? 'opacity-80' : 'hover:shadow-md'
                      }`}
                    >
                      <div className="relative h-52 bg-[#F2EAE0] overflow-hidden">
                        <MenuImage
                          src={item.image}
                          alt={item.name}
                          className={`w-full h-full object-cover transition-transform duration-500 ${
                            available ? 'hover:scale-105' : 'grayscale-[40%]'
                          }`}
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FAF6F0]/90 text-[#2C1E16] backdrop-blur-xs">
                          {item.category}
                        </span>
                        {!available && (
                          <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-[#2C1E16]/85 text-[#FAF6F0]">
                            Sold Out
                          </span>
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2">
                              <VegBadge isVeg={item.isVeg} className="mt-1" />
                              <h3 className="font-serif text-lg font-semibold text-[#2C1E16] leading-snug">
                                {item.name}
                              </h3>
                            </div>
                            <span className="font-bold text-base text-[#C86D51] shrink-0">
                              {formatCurrency(item.price)}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#4A3525]/80 leading-relaxed">
                            {item.description}
                          </p>
                          {tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {tags.map((tag) => (
                                <span
                                  key={tag}
                                  className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                                    tag === 'Signature'
                                      ? 'bg-[#B8860B]/15 text-[#8a6505]'
                                      : tag === 'Bestseller'
                                      ? 'bg-[#C86D51]/15 text-[#a85035]'
                                      : 'bg-[#F2EAE0] text-[#4A3525]'
                                  }`}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <button
                          onClick={() => addToCart(item)}
                          disabled={!available}
                          className={`w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                            available
                              ? 'bg-[#2C1E16] hover:bg-[#C86D51] text-[#FAF6F0] cursor-pointer'
                              : 'bg-[#F2EAE0] text-[#4A3525]/45 cursor-not-allowed'
                          }`}
                        >
                          <Plus className="w-4 h-4" />
                          {available ? 'Add to Order' : 'Sold Out'}
                        </button>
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
