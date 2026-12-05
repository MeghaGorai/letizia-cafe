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
    addToast(
      'Thanks for your interest in La Letizia Cafe & Restro updates. Call +918478052003 for current menu and event details.'
    );
    setEmail('');
  };

  return (
    <footer className="bg-[#FAF6F0] text-[#2C1E16] pt-20 pb-12 border-t border-[#B8860B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-14 pb-14 border-b border-[#2C1E16]/10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#F2EAE0] p-1 flex items-center justify-center shrink-0">
                <img
                  src="/images/logo.png"
                  alt="La Letizia Cafe & Restro"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-serif text-xl font-semibold">{CAFE_INFO.name}</span>
            </div>
            <p className="text-sm text-[#2C1E16]/75 leading-relaxed">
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
                className="w-9 h-9 rounded-full bg-[#F2EAE0]/70 hover:bg-[#C86D51] flex items-center justify-center transition-colors"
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
                className="w-9 h-9 rounded-full bg-[#F2EAE0]/70 hover:bg-[#C86D51] flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Visit & Hours */}
          <div className="space-y-3">
            <h4 className="footer-heading font-serif text-lg font-medium text-[#2C1E16]">Visit Us</h4>
            <ul className="space-y-2.5 text-sm text-[#2C1E16]/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#2C1E16] shrink-0 mt-0.5" />
                <span>{CAFE_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#2C1E16] shrink-0" />
                <a
                  href={CAFE_INFO.phoneHref}
                  className="hover:text-[#2C1E16] transition-colors"
                >
                  {CAFE_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#2C1E16] shrink-0" />
                <span>{CAFE_INFO.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#2C1E16] shrink-0 mt-0.5" />
                <span>{CAFE_INFO.hours}<br />Rooftop, Outdoor &amp; Indoor Dining</span>
              </li>
              <li className="pt-1">
                <a
                  href={CAFE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2C1E16] hover:underline"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get directions
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="footer-heading font-serif text-lg font-medium text-[#2C1E16]">Explore</h4>
            <ul className="space-y-2 text-sm text-[#2C1E16]/75">
              <li>
                <Link to="/menu" className="hover:text-[#2C1E16] transition-colors">
                  Tea, Coffee &amp; Mocktails
                </Link>
              </li>
              <li>
                <Link to="/reserve" className="hover:text-[#2C1E16] transition-colors">
                  Rooftop &amp; Outdoor Seating
                </Link>
              </li>
              <li>
                <Link to="/#facilities" className="hover:text-[#2C1E16] transition-colors">
                  Open Mic &amp; Drive-Through
                </Link>
              </li>
              <li>
                <Link to="/#location" className="hover:text-[#2C1E16] transition-colors">
                  Ballygunge Café Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-3">
            <h4 className="footer-heading font-serif text-lg font-medium text-[#2C1E16]">
              La Letizia Café Updates
            </h4>
            <p className="text-sm text-[#2C1E16]/75">
              Explore tea, coffee, milkshakes and mocktails, alongside kebabs, pizzas and
              desserts. Join us for rooftop seating and open mic nights at{' '}
              <a
                href={CAFE_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2C1E16] transition-colors"
              >
                {CAFE_INFO.address}
              </a>
              . Call{' '}
              <a
                href={CAFE_INFO.phoneHref}
                className="hover:text-[#2C1E16] transition-colors"
              >
                {CAFE_INFO.phone}
              </a>{' '}
              for current menu and café updates.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for café updates"
                className="flex-1 min-w-0 px-3.5 py-2 rounded-lg bg-[#F2EAE0]/70 border border-[#2C1E16]/15 text-sm text-[#2C1E16] placeholder:text-[#4A3525]/70 focus:outline-none focus:border-[#C86D51]"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-lg bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] text-sm font-medium transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Subscribe"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#2C1E16]/70">
          <p>© {new Date().getFullYear()} La Letizia Café. Crafted with warmth.</p>
          <p>Artisanal Coffeehouse &amp; European Patisserie</p>
        </div>
      </div>
    </footer>
  );
}
