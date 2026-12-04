import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  CheckCircle2,
  Store,
  Utensils,
  ArrowRight,
} from 'lucide-react';
import { useCafe } from '../context/CafeContext';
import { formatCurrency, TAX_RATE } from '../utils/formatters';
import MenuImage from './MenuImage';

export default function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    updateCartNote,
    removeFromCart,
    placeOrder,
  } = useCafe();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState('');
  const [diningMode, setDiningMode] = useState('Pickup');
  const [tableNumber, setTableNumber] = useState('');
  const [receipt, setReceipt] = useState(null);

  if (!isCartOpen) return null;

  const tax = Number((cartSubtotal * TAX_RATE).toFixed(2));
  const total = Number((cartSubtotal + tax).toFixed(2));

  const handleCheckout = (e) => {
    e.preventDefault();
    const order = placeOrder({ customerName, diningMode, tableNumber });
    if (order) {
      setReceipt(order);
      setCustomerName('');
      setTableNumber('');
    }
  };

  const handleClose = () => {
    setIsCartOpen(false);
    setReceipt(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#2C1E16]/50 backdrop-blur-xs transition-opacity"
        onClick={handleClose}
      />

      {/* Drawer Panel */}
      <aside className="relative w-full max-w-md bg-[#FAF6F0] text-[#2C1E16] h-full shadow-2xl flex flex-col z-10 border-l border-[#4A3525]/15">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#4A3525]/10 flex items-center justify-between bg-[#F2EAE0]/60">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C86D51]" />
            <h2 className="font-serif text-xl font-semibold">
              {receipt ? 'Order Receipt' : 'Your Order'}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-full hover:bg-[#4A3525]/10 transition-colors cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {receipt ? (
            <div className="space-y-6">
              <div className="bg-[#F2EAE0] border border-[#B8860B]/30 rounded-2xl p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#2C1E16] text-[#B8860B] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#4A3525]/70 font-semibold">
                  Order Confirmed
                </p>
                <h3 className="font-serif text-3xl font-bold text-[#2C1E16]">
                  {receipt.id}
                </h3>
                <p className="text-sm text-[#4A3525]">
                  Thank you, <span className="font-semibold">{receipt.customerName}</span>! Your{' '}
                  {receipt.diningMode === 'Dine-In'
                    ? `Dine-In order (${receipt.tableNumber || 'Table Service'})`
                    : 'Pickup order'}{' '}
                  has been sent to our baristas.
                </p>
              </div>

              <div className="bg-white/70 rounded-xl border border-[#4A3525]/10 p-4 space-y-3">
                <h4 className="font-serif font-semibold text-sm uppercase tracking-wider text-[#4A3525]">
                  Itemized Summary
                </h4>
                <div className="divide-y divide-[#4A3525]/10">
                  {receipt.items.map((item) => (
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
                      <span className="font-medium">
                        {formatCurrency(item.priceAtOrder * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-[#4A3525]/15 space-y-1 text-sm">
                  <div className="flex justify-between text-[#4A3525]/80">
                    <span>Subtotal</span>
                    <span>{formatCurrency(receipt.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#4A3525]/80">
                    <span>GST (5%)</span>
                    <span>{formatCurrency(receipt.tax)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-base pt-1 text-[#2C1E16]">
                    <span>Total</span>
                    <span>{formatCurrency(receipt.total)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  const id = receipt.id;
                  handleClose();
                  navigate(`/track?id=${id}`);
                }}
                className="w-full py-3 rounded-xl bg-[#2C1E16] hover:bg-[#4A3525] text-[#FAF6F0] font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Track Live Order Progress
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F2EAE0] flex items-center justify-center text-[#4A3525]/50">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="font-serif text-lg font-semibold">Your bag is empty</p>
                <p className="text-sm text-[#4A3525]/70 max-w-xs">
                  Explore our single-origin espressos, warm viennoiserie, and all-day brunch.
                </p>
              </div>
              <button
                onClick={() => {
                  handleClose();
                  navigate('/menu');
                }}
                className="px-5 py-2.5 rounded-full bg-[#2C1E16] text-[#FAF6F0] text-sm font-medium hover:bg-[#4A3525] transition-colors cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckout} className="space-y-6">
              {/* Cart Items */}
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.itemId}
                    className="bg-white/80 rounded-xl p-3.5 border border-[#4A3525]/10 space-y-3"
                  >
                    <div className="flex gap-3">
                      <MenuImage
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover bg-[#F2EAE0] shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-medium text-sm leading-snug text-[#2C1E16]">
                            {item.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.itemId)}
                            className="text-[#4A3525]/50 hover:text-[#C86D51] transition-colors cursor-pointer"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-sm font-semibold text-[#C86D51] mt-0.5">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.itemId, -1)}
                            className="w-7 h-7 rounded-full border border-[#4A3525]/20 flex items-center justify-center hover:bg-[#F2EAE0] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-sm font-semibold w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.itemId, 1)}
                            className="w-7 h-7 rounded-full border border-[#4A3525]/20 flex items-center justify-center hover:bg-[#F2EAE0] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <input
                      type="text"
                      value={item.notes}
                      onChange={(e) => updateCartNote(item.itemId, e.target.value)}
                      placeholder="Customization note (e.g., Oat milk, extra hot)"
                      className="w-full px-3 py-1.5 rounded-lg bg-[#FAF6F0] border border-[#4A3525]/15 text-xs text-[#2C1E16] placeholder:text-[#4A3525]/45 focus:outline-none focus:border-[#C86D51]"
                    />
                  </div>
                ))}
              </div>

              {/* Dining Mode Toggle */}
              <div className="space-y-2.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#4A3525]">
                  Dining Option
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDiningMode('Pickup')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-medium border transition-all cursor-pointer ${
                      diningMode === 'Pickup'
                        ? 'bg-[#2C1E16] text-[#FAF6F0] border-[#2C1E16]'
                        : 'bg-white/70 text-[#4A3525] border-[#4A3525]/15 hover:bg-[#F2EAE0]'
                    }`}
                  >
                    <Store className="w-4 h-4" />
                    Pickup
                  </button>
                  <button
                    type="button"
                    onClick={() => setDiningMode('Dine-In')}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-sm font-medium border transition-all cursor-pointer ${
                      diningMode === 'Dine-In'
                        ? 'bg-[#2C1E16] text-[#FAF6F0] border-[#2C1E16]'
                        : 'bg-white/70 text-[#4A3525] border-[#4A3525]/15 hover:bg-[#F2EAE0]'
                    }`}
                  >
                    <Utensils className="w-4 h-4" />
                    Dine-In
                  </button>
                </div>
              </div>

              {/* Guest Details */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Rohan Sen"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm focus:outline-none focus:border-[#C86D51]"
                  />
                </div>

                {diningMode === 'Dine-In' && (
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#4A3525] mb-1">
                      Table / Zone
                    </label>
                    <input
                      type="text"
                      required
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      placeholder="e.g., Window Table 3 or Patio 1"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#4A3525]/15 text-sm focus:outline-none focus:border-[#C86D51]"
                    />
                  </div>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Footer Totals */}
        {!receipt && cart.length > 0 && (
          <div className="p-6 border-t border-[#4A3525]/10 bg-[#F2EAE0]/70 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#4A3525]">
                <span>Subtotal</span>
                <span>{formatCurrency(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#4A3525]">
                <span>Estimated GST (5%)</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <div className="flex justify-between font-bold text-base text-[#2C1E16] pt-1.5 border-t border-[#4A3525]/10">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 rounded-xl bg-[#C86D51] hover:bg-[#b55e43] text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
            >
              Place Order • {formatCurrency(total)}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
