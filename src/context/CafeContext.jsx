import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_RESERVATIONS,
  SEATING_ZONES,
} from '../data/seedData'
import { generateReservationId } from '../utils/formatters';

const CafeContext = createContext(null);

const STORAGE_KEYS = {
  MENU: 'la_letizia_menu_v13',
  RESERVATIONS: 'la_letizia_reservations_v5',
};

const LEGACY_ORDERING_STORAGE_KEYS = [
  'la_letizia_orders_v5',
  'la_letizia_cart_v5',
];

const CURRENT_RICE_AND_NOODLES_IMAGES = new Map(
  INITIAL_MENU_ITEMS
    .filter((item) => item.category === 'Rice' || item.category === 'Noodles')
    .map((item) => [item.id, item.image])
);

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
  const [menuItems, setMenuItems] = useState(() => {
    const storedMenuItems = readStorage(STORAGE_KEYS.MENU, INITIAL_MENU_ITEMS);
    return storedMenuItems.map((item) => {
      if (item.category !== 'Rice' && item.category !== 'Noodles') return item;
      const currentImage = CURRENT_RICE_AND_NOODLES_IMAGES.get(item.id);
      return currentImage && item.image !== currentImage
        ? { ...item, image: currentImage }
        : item;
    });
  });
  const [reservations, setReservations] = useState(() =>
    readStorage(STORAGE_KEYS.RESERVATIONS, INITIAL_RESERVATIONS)
  );
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    LEGACY_ORDERING_STORAGE_KEYS.forEach((key) => {
      try {
        localStorage.removeItem(key);
      } catch (error) {
        console.warn('Unable to clear legacy ordering data from localStorage.', error);
      }
    });
  }, []);

  // Persist changes to localStorage
  useEffect(() => writeStorage(STORAGE_KEYS.MENU, menuItems), [menuItems]);
  useEffect(() => writeStorage(STORAGE_KEYS.RESERVATIONS, reservations), [reservations]);

  // Sync across browser tabs instantaneously
  useEffect(() => {
    const handleStorage = (e) => {
      if (!e.newValue) return;
      try {
        const parsed = JSON.parse(e.newValue);
        if (e.key === STORAGE_KEYS.MENU) setMenuItems(parsed);
        if (e.key === STORAGE_KEYS.RESERVATIONS) setReservations(parsed);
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

  // Reservation conflict prevention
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

  const value = {
    menuItems,
    reservations,
    toasts,
    addToast,
    dismissToast,
    hasReservationConflict,
    getAlternativeZones,
    createReservation,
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
