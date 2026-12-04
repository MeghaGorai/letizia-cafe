import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Mail, Instagram, Facebook, Send, Navigation } from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { CAFE_INFO } from '../data/cafeInfo';

export default function Footer() {
  const { addToast } = useCafe();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    addToast('Welcome to the La Letizia Journal! Check your inbox soon.');
    setEmail('');
  };

  return (
    <footer className="bg-[#2C1E16] text-[#FAF6F0] pt-16 pb-10 border-t border-[#4A3525]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#FAF6F0]/10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#FAF6F0] p-1 flex items-center justify-center shrink-0">
                <img
                  src="/images/logo.png"
                  alt="La Letizia Cafe & Restro"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-serif text-xl font-semibold">{CAFE_INFO.name}</span>
            </div>
            <p className="text-sm text-[#FAF6F0]/75 leading-relaxed">
              An artisanal European-inspired coffeehouse and patisserie celebrating slow mornings,
              single-origin roasts, and laminated pastries baked at dawn.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  addToast('Follow @laletiziacafe on Instagram', 'info');
                }}
                className="w-9 h-9 rounded-full bg-[#4A3525]/70 hover:bg-[#C86D51] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                onClick={(e) => {
                  e.preventDefault();
                  addToast('Connect with La Letizia Café on Facebook', 'info');
                }}
                className="w-9 h-9 rounded-full bg-[#4A3525]/70 hover:bg-[#C86D51] flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Visit & Hours */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-medium text-[#FAF6F0]">Visit Us</h4>
            <ul className="space-y-2.5 text-sm text-[#FAF6F0]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C86D51] shrink-0 mt-0.5" />
                <span>{CAFE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C86D51] shrink-0" />
                <a
                  href={CAFE_INFO.phoneHref}
                  className="hover:text-[#C86D51] transition-colors"
                >
                  {CAFE_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C86D51] shrink-0" />
                <span>{CAFE_INFO.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#C86D51] shrink-0 mt-0.5" />
                <span>{CAFE_INFO.hours}<br />Rooftop, Outdoor &amp; Indoor Dining</span>
              </li>
              <li className="pt-1">
                <a
                  href={CAFE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C86D51] hover:underline"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get directions
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-medium text-[#FAF6F0]">Explore</h4>
            <ul className="space-y-2 text-sm text-[#FAF6F0]/75">
              <li>
                <Link to="/menu" className="hover:text-[#C86D51] transition-colors">
                  Interactive Menu &amp; Ordering
                </Link>
              </li>
              <li>
                <Link to="/reserve" className="hover:text-[#C86D51] transition-colors">
                  Reserve a Table
                </Link>
              </li>
              <li>
                <Link to="/track" className="hover:text-[#C86D51] transition-colors">
                  Live Order &amp; Booking Tracker
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[#C86D51] transition-colors">
                  Staff &amp; Barista Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-medium text-[#FAF6F0]">
              Seasonal Pastry Notes
            </h4>
            <p className="text-sm text-[#FAF6F0]/75">
              Receive monthly single-origin roast drops and weekend viennoiserie specials.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 min-w-0 px-3.5 py-2 rounded-lg bg-[#4A3525]/70 border border-[#FAF6F0]/15 text-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/40 focus:outline-none focus:border-[#C86D51]"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-lg bg-[#C86D51] hover:bg-[#b55e43] text-white text-sm font-medium transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Subscribe"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6F0]/55">
          <p>© {new Date().getFullYear()} La Letizia Café. Crafted with warmth.</p>
          <p>Artisanal Coffeehouse &amp; European Patisserie</p>
        </div>
      </div>
    </footer>
  );
}
