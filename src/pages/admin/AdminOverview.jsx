import React from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ClipboardList,
  CalendarClock,
  Users,
  ArrowRight,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import {
  formatCurrency,
  formatDateReadable,
  formatTimeShort,
  getTodayISO,
} from '../../utils/formatters';

export default function AdminOverview() {
  const {
    orders,
    reservations,
    staff,
    advanceOrderStatus,
    updateReservationStatus,
  } = useCafe();

  const today = getTodayISO();
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const activeOrders = orders.filter((o) => o.status !== 'Completed');
  const upcomingReservations = reservations.filter(
    (r) => r.date >= today && (r.status === 'Confirmed' || r.status === 'Seated')
  );
  const activeStaff = staff.filter((s) => s.status === 'Active');

  const kpis = [
    {
      label: "Today's Revenue",
      value: formatCurrency(totalRevenue),
      sub: `${orders.length} total orders`,
      icon: DollarSign,
      accent: 'text-[#B8860B] bg-[#B8860B]/10',
    },
    {
      label: 'Active Orders',
      value: activeOrders.length,
      sub: `${orders.filter((o) => o.status === 'Pending').length} pending`,
      icon: ClipboardList,
      accent: 'text-[#C86D51] bg-[#C86D51]/10',
    },
    {
      label: 'Upcoming Tables',
      value: upcomingReservations.length,
      sub: 'Confirmed & Seated',
      icon: CalendarClock,
      accent: 'text-[#2C1E16] bg-[#2C1E16]/10',
    },
    {
      label: 'Staff On Duty',
      value: activeStaff.length,
      sub: `${staff.length} total team`,
      icon: Users,
      accent: 'text-emerald-700 bg-emerald-100',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#C86D51] font-semibold">
          Café Operations
        </p>
        <h1 className="font-serif text-3xl font-bold text-[#2C1E16] mt-0.5">
          Dashboard Overview
        </h1>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-white rounded-2xl border border-[#4A3525]/10 p-5 shadow-xs flex items-start justify-between"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3525]/65">
                  {kpi.label}
                </p>
                <p className="font-serif text-3xl font-bold text-[#2C1E16] mt-1.5">
                  {kpi.value}
                </p>
                <p className="text-xs text-[#4A3525]/70 mt-1">{kpi.sub}</p>
              </div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${kpi.accent}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Action Feeds */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-2xl border border-[#4A3525]/10 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-[#2C1E16]">
              Live Order Feed
            </h2>
            <Link
              to="/admin/orders"
              className="text-xs font-semibold text-[#C86D51] hover:underline inline-flex items-center gap-1"
            >
              Open Queue <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#4A3525]/10">
            {orders.slice(0, 5).map((order) => {
              const nextMap = {
                Pending: 'Preparing',
                Preparing: 'Ready',
                Ready: 'Completed',
              };
              const nextStatus = nextMap[order.status];
              return (
                <div
                  key={order.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-[#2C1E16]">
                        {order.id}
                      </span>
                      <span className="text-xs text-[#4A3525]/70 truncate">
                        • {order.customerName} ({order.diningMode})
                      </span>
                    </div>
                    <p className="text-xs text-[#4A3525]/65 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      {formatTimeShort(order.createdAt)} • {formatCurrency(order.total)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F2EAE0] text-[#2C1E16]">
                      {order.status}
                    </span>
                    {nextStatus && (
                      <button
                        onClick={() => advanceOrderStatus(order.id, nextStatus)}
                        className="px-2.5 py-1 rounded-lg bg-[#2C1E16] hover:bg-[#C86D51] text-[#FAF6F0] text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        → {nextStatus}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Reservations */}
        <div className="bg-white rounded-2xl border border-[#4A3525]/10 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-[#2C1E16]">
              Upcoming Arrivals
            </h2>
            <Link
              to="/admin/reservations"
              className="text-xs font-semibold text-[#C86D51] hover:underline inline-flex items-center gap-1"
            >
              Manage Tables <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#4A3525]/10">
            {reservations.slice(0, 5).map((res) => (
              <div
                key={res.id}
                className="py-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-[#2C1E16]">
                      {res.guestName}
                    </span>
                    <span className="text-xs text-[#4A3525]/70">
                      ({res.partySize} guests)
                    </span>
                  </div>
                  <p className="text-xs text-[#4A3525]/65 mt-0.5">
                    {formatDateReadable(res.date)} • {res.timeSlot} • {res.seatingZone}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                      res.status === 'Seated'
                        ? 'bg-emerald-100 text-emerald-800'
                        : res.status === 'Cancelled'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-[#F2EAE0] text-[#2C1E16]'
                    }`}
                  >
                    {res.status}
                  </span>
                  {res.status === 'Confirmed' && (
                    <button
                      onClick={() => updateReservationStatus(res.id, 'Seated')}
                      className="px-2.5 py-1 rounded-lg bg-[#2C1E16] hover:bg-[#C86D51] text-[#FAF6F0] text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      Seat
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
