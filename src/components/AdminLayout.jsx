import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardList,
  BookOpen,
  CalendarClock,
  Users,
  ChevronLeft,
  ChevronRight,
  LogOut,
  ArrowLeft,
  ShieldCheck,
  UserCheck,
  RotateCcw,
} from 'lucide-react';
import { useCafe } from '../context/CafeContext';

export default function AdminLayout() {
  const { staffRole, setStaffRole, resetDemoData, addToast } = useCafe();
  const [collapsed, setCollapsed] = useState(false);

  // Role-switcher / Demo Login Guard
  if (!staffRole) {
    return (
      <div className="min-h-screen bg-[#FAF6F0] flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-[#4A3525]/10 p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-[#FAF6F0] border border-[#4A3525]/10 p-1.5 flex items-center justify-center mx-auto">
              <img
                src="/images/logo.png"
                alt="La Letizia Cafe & Restro"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C86D51] font-semibold">
              La Letizia Café
            </p>
            <h1 className="font-serif text-3xl font-bold text-[#2C1E16]">
              Staff &amp; Admin Portal
            </h1>
            <p className="text-sm text-[#4A3525]/80">
              Select a workspace role to access the live kitchen queue, menu inventory,
              reservations, and shift roster.
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => {
                setStaffRole('Manager');
                addToast('Signed in as Café Manager');
              }}
              className="w-full p-4 rounded-2xl bg-[#2C1E16] hover:bg-[#4A3525] text-[#FAF6F0] flex items-center gap-4 transition-colors text-left cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-[#4A3525] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#B8860B]" />
              </div>
              <div>
                <p className="font-semibold text-base">Manager</p>
                <p className="text-xs text-[#FAF6F0]/70">
                  Full access: KPIs, orders, menu pricing, reservations &amp; staff shifts
                </p>
              </div>
            </button>

            <button
              onClick={() => {
                setStaffRole('Barista / Staff');
                addToast('Signed in as Barista / Staff');
              }}
              className="w-full p-4 rounded-2xl bg-[#F2EAE0] hover:bg-[#e6dacb] text-[#2C1E16] border border-[#4A3525]/15 flex items-center gap-4 transition-colors text-left cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5 text-[#C86D51]" />
              </div>
              <div>
                <p className="font-semibold text-base">Barista / Staff</p>
                <p className="text-xs text-[#4A3525]/75">
                  Live order queue, 86/Sold-Out toggles, and guest check-ins
                </p>
              </div>
            </button>
          </div>

          <div className="pt-4 border-t border-[#4A3525]/10 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A3525] hover:text-[#C86D51] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Customer Storefront
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/orders', label: 'Order Queue', icon: ClipboardList },
    { to: '/admin/menu', label: 'Menu & Inventory', icon: BookOpen },
    { to: '/admin/reservations', label: 'Reservations', icon: CalendarClock },
    { to: '/admin/staff', label: 'Staff & Shifts', icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside
        className={`bg-[#2C1E16] text-[#FAF6F0] flex flex-col transition-all duration-300 shrink-0 ${
          collapsed ? 'md:w-20' : 'md:w-64'
        }`}
      >
        {/* Top brand */}
        <div className="h-18 px-4 flex items-center justify-between border-b border-[#FAF6F0]/10">
          <Link to="/admin" className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-[#FAF6F0] p-1 flex items-center justify-center shrink-0">
              <img
                src="/images/logo.png"
                alt="La Letizia Cafe & Restro"
                className="w-full h-full object-contain"
              />
            </div>
            {!collapsed && (
              <div className="truncate">
                <span className="font-serif text-base font-semibold block leading-tight">
                  La Letizia
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#B8860B]">
                  {staffRole}
                </span>
              </div>
            )}
          </Link>

          <button
            onClick={() => setCollapsed((c) => !c)}
            className="hidden md:flex p-1.5 rounded-lg hover:bg-[#4A3525] text-[#FAF6F0]/70 hover:text-[#FAF6F0] cursor-pointer"
            aria-label="Toggle sidebar"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 flex md:flex-col gap-1.5 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#C86D51] text-white shadow-sm'
                      : 'text-[#FAF6F0]/75 hover:bg-[#4A3525]/80 hover:text-[#FAF6F0]'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-[#FAF6F0]/10 space-y-1.5 hidden md:block">
          <button
            onClick={resetDemoData}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-[#FAF6F0]/70 hover:bg-[#4A3525] hover:text-[#FAF6F0] transition-colors cursor-pointer"
            title="Reset demo data"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Reset Demo Data</span>}
          </button>

          <Link
            to="/"
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-[#FAF6F0]/70 hover:bg-[#4A3525] hover:text-[#FAF6F0] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Storefront</span>}
          </Link>

          <button
            onClick={() => setStaffRole(null)}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-[#C86D51] hover:bg-[#4A3525] transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Switch Role</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar (Mobile role switch + storefront link) */}
        <header className="h-16 bg-white/70 backdrop-blur-sm border-b border-[#4A3525]/10 px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F2EAE0] text-[#2C1E16]">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              {staffRole}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-xs font-semibold text-[#4A3525] hover:text-[#C86D51] transition-colors"
            >
              View Customer Site →
            </Link>
            <button
              onClick={() => setStaffRole(null)}
              className="md:hidden text-xs font-semibold text-[#C86D51] px-2.5 py-1 rounded-lg bg-[#F2EAE0]"
            >
              Switch Role
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
