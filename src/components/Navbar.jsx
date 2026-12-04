import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Menu, X, ShieldCheck } from 'lucide-react';
import { useCafe } from '../context/CafeContext';

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCafe();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu & Order' },
    { to: '/reserve', label: 'Reserve a Table' },
    { to: '/track', label: 'Track Order' },
  ];

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-[#C86D51] font-semibold'
        : 'text-[#2C1E16]/80 hover:text-[#2C1E16]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#FAF6F0]/85 border-b border-[#4A3525]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="w-10 h-10 rounded-xl bg-white/90 border border-[#4A3525]/10 p-1 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <img
              src="/images/logo.png"
              alt="La Letizia Cafe & Restro"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <span className="font-serif text-xl font-semibold tracking-tight text-[#2C1E16] block leading-none">
              La Letizia Café
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#4A3525]/70 font-medium">
              Coffeehouse &amp; Patisserie
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full border border-[#4A3525]/20 text-[#4A3525] hover:bg-[#F2EAE0] transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#B8860B]" />
            Staff Portal
          </Link>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2C1E16] text-[#FAF6F0] text-sm font-medium hover:bg-[#4A3525] transition-colors shadow-sm cursor-pointer"
            aria-label="Open order bag"
          >
            <ShoppingBag className="w-4 h-4 text-[#FAF6F0]" />
            <span className="hidden sm:inline">Order</span>
            {cartCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold rounded-full bg-[#C86D51] text-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-[#2C1E16] hover:bg-[#F2EAE0] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF6F0] border-b border-[#4A3525]/10 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-[#F2EAE0] text-[#C86D51] font-semibold'
                    : 'text-[#2C1E16] hover:bg-[#F2EAE0]/60'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-[#4A3525] bg-[#F2EAE0]/70"
          >
            <ShieldCheck className="w-4 h-4 text-[#B8860B]" />
            Staff Portal
          </Link>
        </div>
      )}
    </header>
  );
}
