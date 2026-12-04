import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  MapPin,
  Sparkles,
  Coffee,
  Croissant,
  Sun,
  Plus,
  Phone,
  Navigation,
  Armchair,
  Mic,
  Flame,
  Wifi,
  Trees,
  ParkingSquare,
  Users,
  Baby,
  Car,
} from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { SEATING_ZONES } from '../../data/seedData';
import { CAFE_INFO } from '../../data/cafeInfo';
import { formatCurrency } from '../../utils/formatters';
import MenuImage from '../../components/MenuImage';
import VegBadge from '../../components/VegBadge';

const FACILITY_ICONS = {
  Armchair,
  Mic,
  Flame,
  Wifi,
  Trees,
  ParkingSquare,
  Users,
  Sun,
  Baby,
  Car,
};

export default function HomePage() {
  const { menuItems, addToCart } = useCafe();
  const [heroVideoFailed, setHeroVideoFailed] = useState(false);
  const featuredItems = menuItems.filter((item) => item.featured).slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#2C1E16] text-[#FAF6F0]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage: "url('/images/menu/hero-cafe.jpg')",
          }}
        />
        {!heroVideoFailed && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/videos/la-letizia-intro.mp4"
            poster="/images/menu/hero-cafe.jpg"
            autoPlay
            loop
            muted
            playsInline
            onError={() => setHeroVideoFailed(true)}
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C1E16]/90 via-[#2C1E16]/70 to-[#2C1E16]/45" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4A3525]/80 border border-[#B8860B]/40 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF6F0]">
              <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
              {CAFE_INFO.name} • Ballygunge, Kolkata
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              {CAFE_INFO.name}
            </h1>

            <p className="text-xl sm:text-2xl font-semibold text-[#FAF6F0] leading-snug">
              Crafted Coffee, Fresh Viennoiserie &amp; Warm Moments
            </p>

            <p className="text-base sm:text-lg text-[#FAF6F0]/80 leading-relaxed max-w-xl">
              Step into {CAFE_INFO.name}—where artisanal cold coffees and charcoal-grilled
              kebabs meet rooftop cabanas, open mic nights, and unhurried conversation.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C86D51] hover:bg-[#b55e43] text-white font-semibold text-sm shadow-lg transition-all"
              >
                Order Online
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/reserve"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FAF6F0]/10 hover:bg-[#FAF6F0]/20 text-[#FAF6F0] border border-[#FAF6F0]/25 font-semibold text-sm backdrop-blur-sm transition-all"
              >
                Reserve a Table
              </Link>
            </div>

            {/* Hours & Location Strip */}
            <div className="pt-6 flex flex-wrap gap-6 text-xs sm:text-sm text-[#FAF6F0]/75 border-t border-[#FAF6F0]/15">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#B8860B]" />
                <span>{CAFE_INFO.hours} (Late-Night Rooftop)</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C86D51]" />
                <span>{CAFE_INFO.address}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C86D51] font-semibold mb-1.5">
              House Favorites
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1E16]">
              Signature Highlights
            </h2>
          </div>
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A3525] hover:text-[#C86D51] transition-colors"
          >
            Explore Full Menu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredItems.map((item) => {
            const available = item.isAvailable ?? item.available ?? true;
            return (
              <div
                key={item.id}
                className="group bg-white rounded-2xl border border-[#4A3525]/10 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-[#F2EAE0]">
                  <MenuImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {!available && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#2C1E16]/85 text-[#FAF6F0]">
                      Sold Out
                    </span>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        <VegBadge isVeg={item.isVeg} className="mt-1" />
                        <h3 className="font-serif text-lg font-semibold text-[#2C1E16] leading-snug">
                          {item.name}
                        </h3>
                      </div>
                      <span className="font-semibold text-sm text-[#C86D51] shrink-0">
                        {formatCurrency(item.price)}
                      </span>
                    </div>
                    <p className="text-xs text-[#4A3525]/75 mt-2 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <button
                    onClick={() => addToCart(item)}
                    disabled={!available}
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                      available
                        ? 'bg-[#F2EAE0] hover:bg-[#2C1E16] text-[#2C1E16] hover:text-[#FAF6F0] cursor-pointer'
                        : 'bg-[#F2EAE0]/50 text-[#4A3525]/40 cursor-not-allowed'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {available ? 'Add to Order' : 'Sold Out'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Café Experience & Ambiance */}
      <section className="bg-[#F2EAE0] border-y border-[#4A3525]/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C86D51] font-semibold">
                The La Letizia Experience
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1E16] leading-tight">
                A Rooftop &amp; Indoor Haven in Ballygunge
              </h2>
              <p className="text-sm sm:text-base text-[#4A3525]/85 leading-relaxed">
                Located opposite Quest Mall Gate 5, {CAFE_INFO.name} brings together cozy
                indoor booths, breezy outdoor seating, and a starlit rooftop lounge—perfect
                for afternoon coffee, open mic evenings, and late-night bites.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-[#FAF6F0] p-4 rounded-xl border border-[#4A3525]/10">
                  <Coffee className="w-5 h-5 text-[#C86D51] mb-2" />
                  <p className="font-serif font-semibold text-sm">Signature Brews</p>
                  <p className="text-xs text-[#4A3525]/70 mt-0.5">
                    Cold coffees, lattes &amp; teas
                  </p>
                </div>
                <div className="bg-[#FAF6F0] p-4 rounded-xl border border-[#4A3525]/10">
                  <Croissant className="w-5 h-5 text-[#B8860B] mb-2" />
                  <p className="font-serif font-semibold text-sm">Multi-Cuisine Kitchen</p>
                  <p className="text-xs text-[#4A3525]/70 mt-0.5">
                    Kebabs, pizzas, pastas &amp; more
                  </p>
                </div>
              </div>
            </div>

            {/* Seating Zones Preview */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SEATING_ZONES.map((zone) => (
                <div
                  key={zone.id}
                  className="bg-[#FAF6F0] rounded-2xl p-5 border border-[#4A3525]/10 flex flex-col justify-between space-y-3 hover:border-[#C86D51]/40 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C86D51]">
                        <Sun className="w-3.5 h-3.5" />
                        Up to {zone.capacity} guests
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#2C1E16]">
                      {zone.label}
                    </h3>
                    <p className="text-xs text-[#4A3525]/80 leading-relaxed">
                      {zone.description}
                    </p>
                  </div>
                  <Link
                    to={`/reserve?zone=${encodeURIComponent(zone.id)}`}
                    className="text-xs font-semibold text-[#2C1E16] hover:text-[#C86D51] inline-flex items-center gap-1 pt-1"
                  >
                    Reserve this space <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Available Facilities & Amenities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C86D51] font-semibold">
            Guest Comforts
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1E16]">
            Available Facilities &amp; Amenities
          </h2>
          <p className="text-sm text-[#4A3525]/80">
            Designed for workdays, family outings, group hangouts, and late-night drives.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {CAFE_INFO.facilities.map((facility) => {
            const Icon = FACILITY_ICONS[facility.icon] || Sparkles;
            return (
              <div
                key={facility.id}
                className="bg-white rounded-2xl border border-[#4A3525]/10 p-4 flex flex-col items-center text-center gap-2.5 shadow-xs hover:border-[#C86D51]/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F2EAE0] text-[#C86D51] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#2C1E16]">
                  {facility.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Location & Contact Map Section */}
      <section className="bg-[#F2EAE0]/70 border-t border-[#4A3525]/10 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-white rounded-3xl border border-[#4A3525]/10 p-7 sm:p-8 flex flex-col justify-between space-y-6 shadow-xs">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C86D51] font-semibold">
                  Find Us
                </p>
                <h2 className="font-serif text-3xl font-bold text-[#2C1E16]">
                  Location &amp; Contact
                </h2>
                <p className="text-sm text-[#4A3525]/80 leading-relaxed">
                  Visit {CAFE_INFO.name} right across from Quest Mall Gate 5 for indoor,
                  outdoor, or rooftop dining.
                </p>

                <div className="space-y-3 pt-2 text-sm text-[#2C1E16]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#C86D51] shrink-0 mt-1" />
                    <span>{CAFE_INFO.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#C86D51] shrink-0" />
                    <a
                      href={CAFE_INFO.phoneHref}
                      className="font-semibold hover:text-[#C86D51] transition-colors"
                    >
                      {CAFE_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-[#B8860B] shrink-0" />
                    <span>{CAFE_INFO.hours}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={CAFE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#2C1E16] hover:bg-[#C86D51] text-[#FAF6F0] text-sm font-semibold transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Get directions
                </a>
                <a
                  href={CAFE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F2EAE0] hover:bg-[#e5dacb] text-[#2C1E16] text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C86D51]" />
                  Call Café
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#4A3525]/10 overflow-hidden shadow-xs min-h-[320px] flex flex-col">
              <div className="px-5 py-3.5 border-b border-[#4A3525]/10 flex items-center justify-between bg-[#FAF6F0]">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4A3525]">
                  Restaurant Location Map
                </span>
                <a
                  href={CAFE_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#C86D51] hover:underline inline-flex items-center gap-1"
                >
                  Open in Google Maps <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <iframe
                title="La Letizia Cafe & Restro Location Map"
                src={CAFE_INFO.mapEmbedUrl}
                className="w-full flex-1 min-h-[280px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
