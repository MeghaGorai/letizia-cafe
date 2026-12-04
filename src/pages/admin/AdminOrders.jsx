import React from 'react';
import { Clock, Utensils, Store, ArrowRight } from 'lucide-react';
import { useCafe } from '../../context/CafeContext';
import { formatCurrency, formatTimeShort } from '../../utils/formatters';

const COLUMNS = [
  { status: 'Pending', label: 'Pending', next: 'Preparing', nextLabel: 'Start Preparing' },
  { status: 'Preparing', label: 'Preparing', next: 'Ready', nextLabel: 'Mark Ready' },
  { status: 'Ready', label: 'Ready', next: 'Completed', nextLabel: 'Complete Order' },
  { status: 'Completed', label: 'Completed', next: null, nextLabel: null },
];

export default function AdminOrders() {
  const { orders, advanceOrderStatus } = useCafe();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#C86D51] font-semibold">
          Barista &amp; Kitchen Display
        </p>
        <h1 className="font-serif text-3xl font-bold text-[#2C1E16] mt-0.5">
          Live Order Queue
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-start">
        {COLUMNS.map((col) => {
          const colOrders = orders.filter((o) => o.status === col.status);
          return (
            <div
              key={col.status}
              className="bg-[#F2EAE0]/70 rounded-2xl border border-[#4A3525]/10 p-4 space-y-3"
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#4A3525]/10">
                <h2 className="font-serif text-lg font-semibold text-[#2C1E16]">
                  {col.label}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#2C1E16] text-[#FAF6F0]">
                  {colOrders.length}
                </span>
              </div>

              {colOrders.length === 0 ? (
                <p className="text-xs text-[#4A3525]/60 py-8 text-center">
                  No {col.label.toLowerCase()} orders
                </p>
              ) : (
                <div className="space-y-3">
                  {colOrders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white rounded-xl border border-[#4A3525]/10 p-4 shadow-xs space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-bold text-sm text-[#2C1E16]">
                            {order.id}
                          </span>
                          <p className="text-xs font-medium text-[#4A3525]">
                            {order.customerName}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#FAF6F0] border border-[#4A3525]/15 text-[#4A3525]">
                          {order.diningMode === 'Dine-In' ? (
                            <Utensils className="w-3 h-3 text-[#C86D51]" />
                          ) : (
                            <Store className="w-3 h-3 text-[#B8860B]" />
                          )}
                          {order.diningMode}
                        </span>
                      </div>

                      {order.tableNumber && (
                        <p className="text-xs font-semibold text-[#C86D51]">
                          {order.tableNumber}
                        </p>
                      )}

                      <div className="space-y-1.5 pt-1 border-t border-[#4A3525]/10">
                        {order.items.map((item) => (
                          <div key={item.itemId} className="text-xs">
                            <p className="font-medium text-[#2C1E16]">
                              {item.quantity}× {item.name}
                            </p>
                            {item.notes && (
                              <p className="text-[11px] italic text-[#C86D51]">
                                “{item.notes}”
                              </p>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-[#4A3525]/70 pt-1">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatTimeShort(order.createdAt)}
                        </span>
                        <span className="font-semibold text-[#2C1E16]">
                          {formatCurrency(order.total)}
                        </span>
                      </div>

                      {col.next && (
                        <button
                          onClick={() => advanceOrderStatus(order.id, col.next)}
                          className="w-full py-2 rounded-lg bg-[#2C1E16] hover:bg-[#C86D51] text-[#FAF6F0] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          {col.nextLabel}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
