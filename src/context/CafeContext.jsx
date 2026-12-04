import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_ORDERS,
  INITIAL_RESERVATIONS,
  INITIAL_SHIFTS,
  INITIAL_STAFF,
  SEATING_ZONES,
} from '../data/seedData'
import {
  TAX_RATE,
  generateOrderId,
  generateReservationId,
} from '../utils/formatters';

const CafeContext = createContext(null);

const STORAGE_KEYS = {
  MENU: 'la_letizia_menu_v6',
  ORDERS: 'la_letizia_orders_v5',
  RESERVATIONS: 'la_letizia_reservations_v5',
  STAFF: 'la_letizia_staff_v5',
  SHIFTS: 'la_letizia_shifts_v5',
  CART: 'la_letizia_cart_v5',
  ROLE: 'la_letizia_staff_role_v5',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function CafeProvider({ children }) {
  const [menuItems, setMenuItems] = useState(() =>
    readStorage(STORAGE_KEYS.MENU, INITIAL_MENU_ITEMS)
  );
  const [orders, setOrders] = useState(() =>
    readStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS)
  );
  const [reservations, setReservations] = useState(() =>
    readStorage(STORAGE_KEYS.RESERVATIONS, INITIAL_RESERVATIONS)
  );
  const [staff, setStaff] = useState(() =>
    readStorage(STORAGE_KEYS.STAFF, INITIAL_STAFF)
  );
  const [shifts, setShifts] = useState(() =>
    readStorage(STORAGE_KEYS.SHIFTS, INITIAL_SHIFTS)
  );
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.CART, []));
  const [staffRole, setStaffRole] = useState(() =>
    readStorage(STORAGE_KEYS.ROLE, null)
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Persist changes to localStorage
  useEffect(() => writeStorage(STORAGE_KEYS.MENU, menuItems), [menuItems]);
  useEffect(() => writeStorage(STORAGE_KEYS.ORDERS, orders), [orders]);
  useEffect(() => writeStorage(STORAGE_KEYS.RESERVATIONS, reservations), [reservations]);
  useEffect(() => writeStorage(STORAGE_KEYS.STAFF, staff), [staff]);
  useEffect(() => writeStorage(STORAGE_KEYS.SHIFTS, shifts), [shifts]);
  useEffect(() => writeStorage(STORAGE_KEYS.CART, cart), [cart]);
  useEffect(() => writeStorage(STORAGE_KEYS.ROLE, staffRole), [staffRole]);

  // Sync across browser tabs instantaneously
  useEffect(() => {
    const handleStorage = (e) => {
      if (!e.newValue) return;
      try {
        const parsed = JSON.parse(e.newValue);
        if (e.key === STORAGE_KEYS.MENU) setMenuItems(parsed);
        if (e.key === STORAGE_KEYS.ORDERS) setOrders(parsed);
        if (e.key === STORAGE_KEYS.RESERVATIONS) setReservations(parsed);
        if (e.key === STORAGE_KEYS.STAFF) setStaff(parsed);
        if (e.key === STORAGE_KEYS.SHIFTS) setShifts(parsed);
        if (e.key === STORAGE_KEYS.CART) setCart(parsed);
      } catch {
        // ignore parse errors
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  // Cart Actions
  const addToCart = useCallback(
    (menuItem) => {
      const available = menuItem.isAvailable ?? menuItem.available ?? true;
      if (!available) {
        addToast(`${menuItem.name} is currently sold out.`, 'error');
        return;
      }
      setCart((prev) => {
        const existing = prev.find((c) => c.itemId === menuItem.id);
        if (existing) {
          return prev.map((c) =>
            c.itemId === menuItem.id ? { ...c, quantity: c.quantity + 1 } : c
          );
        }
        return [
          ...prev,
          {
            itemId: menuItem.id,
            name: menuItem.name,
            price: menuItem.price,
            image: menuItem.image,
            quantity: 1,
            notes: '',
          },
        ];
      });
      addToast(`Added ${menuItem.name} to your order`);
    },
    [addToast]
  );

  const updateCartQuantity = useCallback((itemId, delta) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.itemId === itemId ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const updateCartNote = useCallback((itemId, notes) => {
    setCart((prev) =>
      prev.map((c) => (c.itemId === itemId ? { ...c, notes } : c))
    );
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => prev.filter((c) => c.itemId !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  // Place Order with Price Snapshot
  const placeOrder = useCallback(
    ({ customerName, diningMode, tableNumber }) => {
      if (cart.length === 0) return null;

      // Always snapshot current price from menuItems (or cart item price)
      const orderItems = cart.map((cartItem) => {
        const currentMenuItem = menuItems.find((m) => m.id === cartItem.itemId);
        const unitPrice = currentMenuItem ? currentMenuItem.price : cartItem.price;
        return {
          itemId: cartItem.itemId,
          name: cartItem.name,
          priceAtOrder: Number(unitPrice),
          quantity: cartItem.quantity,
          notes: cartItem.notes.trim(),
        };
      });

      const subtotal = Number(
        orderItems
          .reduce((sum, item) => sum + item.priceAtOrder * item.quantity, 0)
          .toFixed(2)
      );
      const tax = Number((subtotal * TAX_RATE).toFixed(2));
      const total = Number((subtotal + tax).toFixed(2));

      const newOrder = {
        id: generateOrderId(orders),
        customerName: customerName.trim() || 'Guest',
        diningMode,
        tableNumber: diningMode === 'Dine-In' ? tableNumber.trim() : '',
        status: 'Pending',
        createdAt: new Date().toISOString(),
        items: orderItems,
        subtotal,
        tax,
        total,
      };

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      addToast(`Order ${newOrder.id} placed! Thank you, ${newOrder.customerName}.`);
      return newOrder;
    },
    [cart, menuItems, orders, addToast]
  );

  const advanceOrderStatus = useCallback(
    (orderId, nextStatus) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
      );
      addToast(`Order ${orderId} moved to ${nextStatus}`);
    },
    [addToast]
  );

  // Menu Management
  const toggleItemAvailability = useCallback(
    (itemId) => {
      setMenuItems((prev) =>
        prev.map((item) => {
          if (item.id === itemId) {
            const current = item.isAvailable ?? item.available ?? true;
            const next = !current;
            addToast(
              `${item.name} marked as ${next ? 'Available' : 'Sold Out'}`,
              next ? 'success' : 'info'
            );
            return { ...item, isAvailable: next };
          }
          return item;
        })
      );
    },
    [addToast]
  );

  const addMenuItem = useCallback(
    (newItem) => {
      const created = {
        ...newItem,
        id: `ll-${Date.now()}`,
        price: Number(newItem.price),
        isVeg: Boolean(newItem.isVeg),
        dietaryTags: newItem.dietaryTags || [newItem.isVeg ? 'Veg' : 'Non-Veg'],
        isAvailable: true,
        featured: Boolean(newItem.featured),
      };
      setMenuItems((prev) => [created, ...prev]);
      addToast(`Added "${created.name}" to the menu`);
      return created;
    },
    [addToast]
  );

  const updateMenuItem = useCallback(
    (itemId, updates) => {
      setMenuItems((prev) =>
        prev.map((item) =>
          item.id === itemId
            ? { ...item, ...updates, price: Number(updates.price ?? item.price) }
            : item
        )
      );
      addToast('Menu item updated');
    },
    [addToast]
  );

  const deleteMenuItem = useCallback(
    (itemId) => {
      setMenuItems((prev) => prev.filter((item) => item.id !== itemId));
      addToast('Menu item removed', 'info');
    },
    [addToast]
  );

  // Reservation Management & Conflict Prevention
  const hasReservationConflict = useCallback(
    (date, timeSlot, seatingZone) => {
      return reservations.some(
        (r) =>
          r.date === date &&
          r.timeSlot === timeSlot &&
          r.seatingZone === seatingZone &&
          r.status !== 'Cancelled' &&
          r.status !== 'Completed'
      );
    },
    [reservations]
  );

  const getAlternativeZones = useCallback(
    (date, timeSlot) => {
      return SEATING_ZONES.filter(
        (zone) => !hasReservationConflict(date, timeSlot, zone.id)
      );
    },
    [hasReservationConflict]
  );

  const createReservation = useCallback(
    (payload) => {
      const conflict = hasReservationConflict(
        payload.date,
        payload.timeSlot,
        payload.seatingZone
      );
      if (conflict) {
        addToast(
          `${payload.seatingZone} is already booked for ${payload.timeSlot} on ${payload.date}.`,
          'error'
        );
        return { error: 'CONFLICT' };
      }

      const newRes = {
        id: generateReservationId(reservations),
        guestName: payload.guestName.trim(),
        phone: payload.phone.trim(),
        date: payload.date,
        timeSlot: payload.timeSlot,
        partySize: Number(payload.partySize),
        seatingZone: payload.seatingZone,
        occasion: payload.occasion?.trim() || '',
        status: payload.status || 'Confirmed',
        createdAt: new Date().toISOString(),
      };

      setReservations((prev) => [newRes, ...prev]);
      addToast(`Reservation ${newRes.id} confirmed for ${newRes.guestName}`);
      return { reservation: newRes };
    },
    [hasReservationConflict, reservations, addToast]
  );

  const updateReservationStatus = useCallback(
    (resId, status) => {
      setReservations((prev) =>
        prev.map((r) => (r.id === resId ? { ...r, status } : r))
      );
      addToast(`Reservation ${resId} updated to ${status}`);
    },
    [addToast]
  );

  // Staff & Shifts
  const addStaffMember = useCallback(
    (member) => {
      const created = {
        ...member,
        id: `staff-${Date.now()}`,
        hourlyRate: Number(member.hourlyRate),
      };
      setStaff((prev) => [...prev, created]);
      addToast(`${created.name} added to staff directory`);
    },
    [addToast]
  );

  const updateStaffMember = useCallback(
    (staffId, updates) => {
      setStaff((prev) =>
        prev.map((s) =>
          s.id === staffId
            ? { ...s, ...updates, hourlyRate: Number(updates.hourlyRate ?? s.hourlyRate) }
            : s
        )
      );
      addToast('Staff profile updated');
    },
    [addToast]
  );

  const deleteStaffMember = useCallback(
    (staffId) => {
      setStaff((prev) => prev.filter((s) => s.id !== staffId));
      addToast('Staff member removed', 'info');
    },
    [addToast]
  );

  const assignShift = useCallback(
    (day, shiftType, staffId) => {
      setShifts((prev) => ({
        ...prev,
        [day]: {
          ...prev[day],
          [shiftType]: staffId,
        },
      }));
      addToast(`Updated ${day} ${shiftType} shift`);
    },
    [addToast]
  );

  const resetDemoData = useCallback(() => {
    setMenuItems(INITIAL_MENU_ITEMS);
    setOrders(INITIAL_ORDERS);
    setReservations(INITIAL_RESERVATIONS);
    setStaff(INITIAL_STAFF);
    setShifts(INITIAL_SHIFTS);
    setCart([]);
    addToast('Demo data restored to defaults', 'info');
  }, [addToast]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const value = {
    menuItems,
    orders,
    reservations,
    staff,
    shifts,
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    staffRole,
    setStaffRole,
    toasts,
    addToast,
    dismissToast,
    addToCart,
    updateCartQuantity,
    updateCartNote,
    removeFromCart,
    clearCart,
    placeOrder,
    advanceOrderStatus,
    toggleItemAvailability,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    hasReservationConflict,
    getAlternativeZones,
    createReservation,
    updateReservationStatus,
    addStaffMember,
    updateStaffMember,
    deleteStaffMember,
    assignShift,
    resetDemoData,
  };

  return <CafeContext.Provider value={value}>{children}</CafeContext.Provider>;
}

export function useCafe() {
  const ctx = useContext(CafeContext);
  if (!ctx) {
    throw new Error('useCafe must be used within a CafeProvider');
  }
  return ctx;
}
