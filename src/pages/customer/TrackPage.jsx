import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  CalendarClock,
  Sparkles,
} from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { formatDateReadable } from '../../utils/formatters';

export default function TrackPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { reservations } = useCafe();

  const initialQuery = searchParams.get('id') || '';
  const [query, setQuery] = useState(initialQuery);
  const [activeId, setActiveId] = useState(initialQuery);

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setQuery(paramId);
      setActiveId(paramId);
    }
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    const cleaned = query.trim().toUpperCase();
    setActiveId(cleaned);
    if (cleaned) {
      setSearchParams({ id: cleaned });
    }
  };

  const quickSelect = (id) => {
    setQuery(id);
    setActiveId(id);
    setSearchParams({ id });
  };

  const matchedReservation = reservations.find(
    (r) => r.id.toUpperCase() === activeId.toUpperCase()
  );

  const demoResIds = reservations.slice(0, 3).map((r) => r.id);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-[#2C1E16] font-semibold">
          Reservation Details
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1E16]">
          Table Reservation Lookup
        </h1>
        <p className="text-sm text-[#4A3525]/80">
          Enter your Reservation Reference Code (e.g.,{' '}
          <span className="font-semibold">RES-884</span>).
        </p>
      </div>

      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className="max-w-xl mx-auto flex gap-2.5 bg-[#F2EAE0] p-2 rounded-2xl border border-[#B8860B]/20 shadow-[0_8px_24px_rgba(44,30,22,0.05)]"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#4A3525]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter RES-884..."
            className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-transparent text-sm font-medium focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-[#C86D51] hover:bg-[#B8860B] text-[#2C1E16] text-sm font-semibold transition-colors duration-300 cursor-pointer"
        >
          Find Reservation
        </button>
      </form>

      {/* Recent Reservation Reference Codes */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="text-[#4A3525]/75 font-medium">Recent references:</span>
        {demoResIds.map((id) => (
          <button
            key={id}
            onClick={() => quickSelect(id)}
            className={`px-3 py-1 rounded-full font-semibold border transition-colors cursor-pointer ${
              activeId.toUpperCase() === id
                ? 'bg-[#C86D51] text-[#2C1E16] border-[#2C1E16]'
                : 'bg-[#F2EAE0] text-[#2C1E16] border-[#B8860B]/15 hover:bg-[#F2EAE0]'
            }`}
          >
            {id}
          </button>
        ))}
      </div>

      {/* Reservation Result */}
      {activeId && !matchedReservation && (
        <div className="bg-[#F2EAE0] rounded-3xl border border-[#B8860B]/15 p-10 text-center space-y-3 shadow-sm">
          <p className="font-serif text-xl font-semibold text-[#2C1E16]">
            No reservation found for &ldquo;{activeId}&rdquo;
          </p>
          <p className="text-sm text-[#4A3525]/75">
            Double-check the reference code or select one of the recent references above.
          </p>
        </div>
      )}

      {matchedReservation && (
        <div className="ticket-card bg-[#F2EAE0] rounded-3xl border border-[#B8860B]/30 p-7 sm:p-9 shadow-sm space-y-7">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 ticket-divider">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F2EAE0] flex items-center justify-center text-[#2C1E16]">
                <CalendarClock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-[#2C1E16] font-semibold">
                  Table Reservation
                </span>
                <h2 className="ticket-id font-serif text-3xl font-bold text-[#2C1E16]">
                  {matchedReservation.id}
                </h2>
              </div>
            </div>
            <span
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                matchedReservation.status === 'Cancelled'
                  ? 'bg-red-100 text-red-800'
                  : matchedReservation.status === 'Seated'
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-[#F2EAE0] text-[#2C1E16]'
              }`}
            >
              {matchedReservation.status}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#FAF6F0] rounded-2xl p-5 border border-[#B8860B]/10 text-sm">
            <div>
              <p className="text-xs text-[#4A3525]/75">Guest</p>
              <p className="font-semibold">{matchedReservation.guestName}</p>
            </div>
            <div>
              <p className="text-xs text-[#4A3525]/75">Date</p>
              <p className="font-semibold">{formatDateReadable(matchedReservation.date)}</p>
            </div>
            <div>
              <p className="text-xs text-[#4A3525]/75">Time Slot</p>
              <p className="font-semibold">{matchedReservation.timeSlot}</p>
            </div>
            <div>
              <p className="text-xs text-[#4A3525]/75">Seating Zone</p>
              <p className="font-semibold">
                {matchedReservation.seatingZone} ({matchedReservation.partySize} guests)
              </p>
            </div>
          </div>

          {matchedReservation.occasion && (
            <div className="flex items-center gap-2 text-sm text-[#4A3525] bg-[#F2EAE0]/50 px-4 py-3 rounded-xl">
              <Sparkles className="w-4 h-4 text-[#2C1E16]" />
              <span>Special Note: {matchedReservation.occasion}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
