import React, { useState, useMemo } from 'react';
import { Search, Plus, Pencil, Trash2, X } from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { MENU_CATEGORIES, DIETARY_FILTERS } from '../../data/seedData';
import { formatCurrency } from '../../utils/formatters';
import MenuImage from '../../components/MenuImage';
import VegBadge from '../../components/VegBadge';

const EMPTY_FORM = {
  name: '',
  category: 'Tea',
  price: '',
  description: '',
  isVeg: true,
  dietaryTags: ['Veg'],
  image: '/images/menu/fallback.jpg',
  featured: false,
};

export default function AdminMenu() {
  const {
    menuItems,
    toggleItemAvailability,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
  } = useCafe();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return menuItems.filter((m) => {
      const matchCat = categoryFilter === 'All' || m.category === categoryFilter;
      const matchSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [menuItems, search, categoryFilter]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      category: item.category,
      price: String(item.price),
      description: item.description,
      isVeg: item.isVeg ?? true,
      dietaryTags: item.dietaryTags || item.dietary || [],
      image: item.image,
      featured: Boolean(item.featured),
    });
    setModalOpen(true);
  };

  const toggleFormDietary = (tag) => {
    setForm((prev) => ({
      ...prev,
      dietaryTags: prev.dietaryTags.includes(tag)
        ? prev.dietaryTags.filter((t) => t !== tag)
        : [...prev.dietaryTags, tag],
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) {
      updateMenuItem(editingId, form);
    } else {
      addMenuItem(form);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#C86D51] font-semibold">
            Catalog &amp; 86 Controls
          </p>
          <h1 className="font-serif text-3xl font-bold text-[#2C1E16] mt-0.5">
            Menu &amp; Inventory Manager
          </h1>
        </div>
        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2C1E16] hover:bg-[#C86D51] text-[#FAF6F0] text-sm font-semibold transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add New Item
        </button>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#4A3525]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search menu items or categories..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm focus:outline-none focus:border-[#C86D51]"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm font-medium text-[#2C1E16] focus:outline-none focus:border-[#C86D51]"
        >
          {MENU_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'All' ? 'All Categories' : cat}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-[#4A3525]/10 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F2EAE0]/70 border-b border-[#4A3525]/10 text-xs uppercase tracking-wider text-[#4A3525]">
                <th className="py-3.5 px-4 font-semibold">Item</th>
                <th className="py-3.5 px-4 font-semibold">Category</th>
                <th className="py-3.5 px-4 font-semibold">Price</th>
                <th className="py-3.5 px-4 font-semibold">Availability</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#4A3525]/10 text-sm">
              {filtered.map((item) => {
                const available = item.isAvailable ?? item.available ?? true;
                return (
                  <tr key={item.id} className="hover:bg-[#FAF6F0]/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <MenuImage
                          src={item.image}
                          alt={item.name}
                          className="w-11 h-11 rounded-lg object-cover bg-[#F2EAE0] shrink-0"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <VegBadge isVeg={item.isVeg} />
                            <p className="font-semibold text-[#2C1E16]">{item.name}</p>
                          </div>
                          <p className="text-xs text-[#4A3525]/65 line-clamp-1 max-w-xs mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs font-medium text-[#4A3525]">
                      {item.category}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#2C1E16]">
                      {formatCurrency(item.price)}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => toggleItemAvailability(item.id)}
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          available
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-[#2C1E16]/10 text-[#4A3525] hover:bg-[#2C1E16]/20'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            available ? 'bg-emerald-600' : 'bg-[#4A3525]/50'
                          }`}
                        />
                        {available ? 'Available' : 'Sold Out'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => openEditModal(item)}
                          className="p-2 rounded-lg hover:bg-[#F2EAE0] text-[#4A3525] transition-colors cursor-pointer"
                          aria-label={`Edit ${item.name}`}
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteMenuItem(item.id)}
                          className="p-2 rounded-lg hover:bg-red-50 text-[#C86D51] transition-colors cursor-pointer"
                          aria-label={`Delete ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C1E16]/50 backdrop-blur-xs">
          <div className="bg-[#FAF6F0] rounded-3xl border border-[#4A3525]/15 max-w-lg w-full p-6 sm:p-7 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-[#2C1E16]">
                {editingId ? 'Edit Menu Item' : 'Add New Menu Item'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#4A3525]/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                  Item Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm focus:outline-none focus:border-[#C86D51]"
                  >
                    {MENU_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                    Price (₹ INR) *
                  </label>
                  <input
                    type="number"
                    step="1"
                    min="10"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm focus:outline-none focus:border-[#C86D51]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1.5">
                  Dietary Type
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, isVeg: true })}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-2 cursor-pointer ${
                      form.isVeg
                        ? 'bg-emerald-50 border-emerald-700 text-emerald-900'
                        : 'bg-white border-[#4A3525]/15 text-[#4A3525]'
                    }`}
                  >
                    <VegBadge isVeg={true} />
                    Veg
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, isVeg: false })}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-2 cursor-pointer ${
                      !form.isVeg
                        ? 'bg-red-50 border-red-700 text-red-900'
                        : 'bg-white border-[#4A3525]/15 text-[#4A3525]'
                    }`}
                  >
                    <VegBadge isVeg={false} />
                    Non-Veg
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                  Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                  Image URL
                </label>
                <input
                  type="url"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm focus:outline-none focus:border-[#C86D51]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1.5">
                  Tags
                </label>
                <div className="flex flex-wrap gap-2">
                  {DIETARY_FILTERS.filter((t) => t !== 'Veg' && t !== 'Non-Veg').map(
                    (tag) => {
                      const active = form.dietaryTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleFormDietary(tag)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold border cursor-pointer ${
                            active
                              ? 'bg-[#C86D51] text-white border-[#C86D51]'
                              : 'bg-white text-[#4A3525] border-[#4A3525]/20'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm font-medium text-[#2C1E16] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="rounded accent-[#C86D51]"
                />
                Feature on Home Page Signature Highlights
              </label>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#F2EAE0] text-[#2C1E16] text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#2C1E16] hover:bg-[#C86D51] text-[#FAF6F0] text-sm font-semibold transition-colors cursor-pointer"
                >
                  {editingId ? 'Save Changes' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
