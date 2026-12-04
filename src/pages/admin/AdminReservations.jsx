import React, { useState, useMemo } from 'react';
import { Plus, X, Calendar } from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { SEATING_ZONES, TIME_SLOTS } from '../../data/seedData';
import { formatDateReadable, getTodayISO } from '../../utils/formatters';

const STATUS_OPTIONS = ['All', 'Confirmed', 'Seated', 'Completed', 'Cancelled'];

export default function AdminReservations() {
  const { reservations, updateReservationStatus, createReservation } = useCafe();

  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [walkInOpen, setWalkInOpen] = useState(false);

  const [walkInForm, setWalkInForm] = useState({
    guestName: '',
    phone: '',
    date: getTodayISO(),
    timeSlot: TIME_SLOTS[1].id,
    partySize: 2,
    seatingZone: SEATING_ZONES[0].id,
    occasion: 'Walk-in guest',
  });

  const filtered = useMemo(() => {
    return reservations.filter((r) => {
      const matchStatus = statusFilter === 'All' || r.status === statusFilter;
      const matchDate = !dateFilter || r.date === dateFilter;
      return matchStatus && matchDate;
    });
  }, [reservations, statusFilter, dateFilter]);

  const handleWalkInSubmit = (e) => {
    e.preventDefault();
    const res = createReservation({ ...walkInForm, status: 'Seated' });
    if (res.reservation) {
      setWalkInOpen(false);
      setWalkInForm({
        guestName: '',
        phone: '',
        date: getTodayISO(),
        timeSlot: TIME_SLOTS[1].id,
        partySize: 2,
        seatingZone: SEATING_ZONES[0].id,
        occasion: 'Walk-in guest',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#C86D51] font-semibold">
            Host Stand
          </p>
          <h1 className="font-serif text-3xl font-bold text-[#2C1E16] mt-0.5">
            Table Reservation Manager
          </h1>
        </div>
        <button
          onClick={() => setWalkInOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2C1E16] hover:bg-[#C86D51] text-[#FAF6F0] text-sm font-semibold transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Walk-In Reservation
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-[#4A3525]/10 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {STATUS_OPTIONS.map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter === st
                  ? 'bg-[#2C1E16] text-[#FAF6F0]'
                  : 'bg-[#F2EAE0] text-[#4A3525] hover:bg-[#e5dacb]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#4A3525]/60" />
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#4A3525]/15 text-xs font-medium focus:outline-none focus:border-[#C86D51]"
          />
          {dateFilter && (
            <button
              onClick={() => setDateFilter('')}
              className="text-xs font-semibold text-[#C86D51] hover:underline cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Reservations Table */}
      <div className="bg-white rounded-2xl border border-[#4A3525]/10 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F2EAE0]/70 border-b border-[#4A3525]/10 text-xs uppercase tracking-wider text-[#4A3525]">
                <th className="py-3.5 px-4 font-semibold">Ref</th>
                <th className="py-3.5 px-4 font-semibold">Guest</th>
                <th className="py-3.5 px-4 font-semibold">Date &amp; Slot</th>
                <th className="py-3.5 px-4 font-semibold">Zone &amp; Party</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#4A3525]/10 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-[#4A3525]/65">
                    No reservations match the selected filters.
                  </td>
                </tr>
              ) : (
                filtered.map((res) => (
                  <tr key={res.id} className="hover:bg-[#FAF6F0]/60">
                    <td className="py-3.5 px-4 font-bold text-[#2C1E16]">{res.id}</td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#2C1E16]">{res.guestName}</p>
                      <p className="text-xs text-[#4A3525]/70">{res.phone}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      <p className="font-semibold text-[#2C1E16]">
                        {formatDateReadable(res.date)}
                      </p>
                      <p className="text-[#4A3525]/70">{res.timeSlot}</p>
                    </td>
                    <td className="py-3.5 px-4 text-xs">
                      <p className="font-semibold text-[#2C1E16]">{res.seatingZone}</p>
                      <p className="text-[#4A3525]/70">{res.partySize} guests</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          res.status === 'Seated'
                            ? 'bg-emerald-100 text-emerald-800'
                            : res.status === 'Cancelled'
                            ? 'bg-red-100 text-red-800'
                            : res.status === 'Completed'
                            ? 'bg-slate-100 text-slate-700'
                            : 'bg-[#F2EAE0] text-[#2C1E16]'
                        }`}
                      >
                        {res.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <select
                        value={res.status}
                        onChange={(e) => updateReservationStatus(res.id, e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#FAF6F0] border border-[#4A3525]/20 text-xs font-semibold focus:outline-none focus:border-[#C86D51]"
                      >
                        <option value="Confirmed">Confirmed</option>
                        <option value="Seated">Seated</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Walk-In Modal */}
      {walkInOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C1E16]/50 backdrop-blur-xs">
          <div className="bg-[#FAF6F0] rounded-3xl border border-[#4A3525]/15 max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-[#2C1E16]">
                Add Walk-In Table
              </h2>
              <button
                onClick={() => setWalkInOpen(false)}
                className="p-1.5 rounded-full hover:bg-[#4A3525]/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleWalkInSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                  Guest Name *
                </label>
                <input
                  type="text"
                  required
                  value={walkInForm.guestName}
                  onChange={(e) =>
                    setWalkInForm({ ...walkInForm, guestName: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    required
                    value={walkInForm.phone}
                    onChange={(e) =>
                      setWalkInForm({ ...walkInForm, phone: e.target.value })
                    }
                    placeholder="(415) 555-0100"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                    Party Size
                  </label>
                  <select
                    value={walkInForm.partySize}
                    onChange={(e) =>
                      setWalkInForm({
                        ...walkInForm,
                        partySize: Number(e.target.value),
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>
                        {n} Guests
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                    Time Slot
                  </label>
                  <select
                    value={walkInForm.timeSlot}
                    onChange={(e) =>
                      setWalkInForm({ ...walkInForm, timeSlot: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm"
                  >
                    {TIME_SLOTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                    Seating Zone
                  </label>
                  <select
                    value={walkInForm.seatingZone}
                    onChange={(e) =>
                      setWalkInForm({ ...walkInForm, seatingZone: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm"
                  >
                    {SEATING_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setWalkInOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-[#F2EAE0] text-sm font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#2C1E16] hover:bg-[#C86D51] text-[#FAF6F0] text-sm font-semibold cursor-pointer"
                >
                  Seat Walk-In
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
