import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  Coffee,
  CheckCircle2,
  Clock,
  ChefHat,
  CalendarClock,
  Sparkles,
} from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import {
  formatCurrency,
  formatDateReadable,
  formatTimeShort,
} from '../../utils/formatters';

const ORDER_STEPS = ['Pending', 'Preparing', 'Ready', 'Completed'];

export default function TrackPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { orders, reservations } = useCafe();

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

  const matchedOrder = orders.find(
    (o) => o.id.toUpperCase() === activeId.toUpperCase()
  );
  const matchedReservation = reservations.find(
    (r) => r.id.toUpperCase() === activeId.toUpperCase()
  );

  const demoOrderIds = orders.slice(0, 3).map((o) => o.id);
  const demoResIds = reservations.slice(0, 3).map((r) => r.id);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-[#C86D51] font-semibold">
          Real-Time Updates
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1E16]">
          Live Order &amp; Booking Tracker
        </h1>
        <p className="text-sm text-[#4A3525]/80">
          Enter your Order ID (e.g., <span className="font-semibold">LL-1042</span>) or
          Reservation Code (e.g., <span className="font-semibold">RES-884</span>).
        </p>
      </div>

      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className="max-w-xl mx-auto flex gap-2.5 bg-white p-2 rounded-2xl border border-[#4A3525]/15 shadow-xs"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#4A3525]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter LL-1042 or RES-884..."
            className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-transparent text-sm font-medium focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-[#2C1E16] hover:bg-[#4A3525] text-[#FAF6F0] text-sm font-semibold transition-colors cursor-pointer"
        >
          Track
        </button>
      </form>

      {/* Quick-Click Demo IDs */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="text-[#4A3525]/70 font-medium">Recent IDs:</span>
        {demoOrderIds.map((id) => (
          <button
            key={id}
            onClick={() => quickSelect(id)}
            className={`px-3 py-1 rounded-full font-semibold border transition-colors cursor-pointer ${
              activeId.toUpperCase() === id
                ? 'bg-[#C86D51] text-white border-[#C86D51]'
                : 'bg-white text-[#2C1E16] border-[#4A3525]/15 hover:bg-[#F2EAE0]'
            }`}
          >
            {id}
          </button>
        ))}
        {demoResIds.map((id) => (
          <button
            key={id}
            onClick={() => quickSelect(id)}
            className={`px-3 py-1 rounded-full font-semibold border transition-colors cursor-pointer ${
              activeId.toUpperCase() === id
                ? 'bg-[#B8860B] text-white border-[#B8860B]'
                : 'bg-white text-[#2C1E16] border-[#4A3525]/15 hover:bg-[#F2EAE0]'
            }`}
          >
            {id}
          </button>
        ))}
      </div>

      {/* Result Area */}
      {activeId && !matchedOrder && !matchedReservation && (
        <div className="bg-white rounded-3xl border border-[#4A3525]/10 p-10 text-center space-y-2">
          <p className="font-serif text-xl font-semibold text-[#2C1E16]">
            No record found for &ldquo;{activeId}&rdquo;
          </p>
          <p className="text-sm text-[#4A3525]/70">
            Double-check your reference code or select one of the recent IDs above.
          </p>
        </div>
      )}

      {matchedOrder && (
        <div className="bg-white rounded-3xl border border-[#4A3525]/10 p-6 sm:p-8 shadow-sm space-y-8">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#4A3525]/10">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#C86D51] font-semibold">
                Café Order
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#2C1E16] mt-0.5">
                {matchedOrder.id}
              </h2>
              <p className="text-sm text-[#4A3525]/80 mt-1">
                Guest: <span className="font-semibold">{matchedOrder.customerName}</span> •{' '}
                {matchedOrder.diningMode}
                {matchedOrder.tableNumber ? ` (${matchedOrder.tableNumber})` : ''} • Placed at{' '}
                {formatTimeShort(matchedOrder.createdAt)}
              </p>
            </div>
            <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F2EAE0] text-[#2C1E16] border border-[#B8860B]/30">
              {matchedOrder.status === 'Ready'
                ? 'Ready for Pickup'
                : matchedOrder.status}
            </span>
          </div>

          {/* Progress Stepper */}
          <div className="grid grid-cols-4 gap-2 sm:gap-4">
            {ORDER_STEPS.map((step, idx) => {
              const currentIdx = ORDER_STEPS.indexOf(matchedOrder.status);
              const isDone = idx <= currentIdx;
              const isCurrent = idx === currentIdx;
              const Icon =
                step === 'Pending'
                  ? Clock
                  : step === 'Preparing'
                  ? ChefHat
                  : step === 'Ready'
                  ? Coffee
                  : CheckCircle2;
              return (
                <div key={step} className="text-center space-y-2">
                  <div
                    className={`w-11 h-11 rounded-full mx-auto flex items-center justify-center border-2 transition-all ${
                      isDone
                        ? 'bg-[#2C1E16] border-[#2C1E16] text-[#B8860B]'
                        : 'bg-[#FAF6F0] border-[#4A3525]/20 text-[#4A3525]/40'
                    } ${isCurrent ? 'ring-4 ring-[#C86D51]/25' : ''}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <p
                    className={`text-xs font-semibold ${
                      isDone ? 'text-[#2C1E16]' : 'text-[#4A3525]/45'
                    }`}
                  >
                    {step === 'Ready' ? 'Ready for Pickup' : step}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Order Items */}
          <div className="bg-[#FAF6F0] rounded-2xl p-5 border border-[#4A3525]/10 space-y-3">
            <h3 className="font-serif font-semibold text-base text-[#2C1E16]">
              Order Details
            </h3>
            <div className="divide-y divide-[#4A3525]/10">
              {matchedOrder.items.map((item) => (
                <div key={item.itemId} className="py-2.5 flex justify-between text-sm">
                  <div>
                    <p className="font-medium">
                      {item.quantity}× {item.name}
                    </p>
                    {item.notes && (
                      <p className="text-xs text-[#4A3525]/70 italic">
                        Note: {item.notes}
                      </p>
                    )}
                  </div>
                  <span className="font-semibold">
                    {formatCurrency(item.priceAtOrder * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-[#4A3525]/15 flex justify-between font-bold text-base">
              <span>Total Paid</span>
              <span>{formatCurrency(matchedOrder.total)}</span>
            </div>
          </div>
        </div>
      )}

      {matchedReservation && (
        <div className="bg-white rounded-3xl border border-[#4A3525]/10 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#4A3525]/10">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F2EAE0] flex items-center justify-center text-[#B8860B]">
                <CalendarClock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-[#B8860B] font-semibold">
                  Table Reservation
                </span>
                <h2 className="font-serif text-3xl font-bold text-[#2C1E16]">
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

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#FAF6F0] rounded-2xl p-5 border border-[#4A3525]/10 text-sm">
            <div>
              <p className="text-xs text-[#4A3525]/65">Guest</p>
              <p className="font-semibold">{matchedReservation.guestName}</p>
            </div>
            <div>
              <p className="text-xs text-[#4A3525]/65">Date</p>
              <p className="font-semibold">{formatDateReadable(matchedReservation.date)}</p>
            </div>
            <div>
              <p className="text-xs text-[#4A3525]/65">Time Slot</p>
              <p className="font-semibold">{matchedReservation.timeSlot}</p>
            </div>
            <div>
              <p className="text-xs text-[#4A3525]/65">Seating Zone</p>
              <p className="font-semibold">
                {matchedReservation.seatingZone} ({matchedReservation.partySize} guests)
              </p>
            </div>
          </div>

          {matchedReservation.occasion && (
            <div className="flex items-center gap-2 text-sm text-[#4A3525] bg-[#F2EAE0]/50 px-4 py-3 rounded-xl">
              <Sparkles className="w-4 h-4 text-[#B8860B]" />
              <span>Special Note: {matchedReservation.occasion}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
