import { getTodayISO, getTomorrowISO } from '../utils/formatters';
export {
  MENU_CATEGORIES,
  DIETARY_FILTERS,
  REAL_MENU_ITEMS as INITIAL_MENU_ITEMS,
} from './menuData';

export const TIME_SLOTS = [
  { id: 'Morning', label: 'Morning', hours: '11:00 AM – 1:00 PM' },
  { id: 'Brunch', label: 'Afternoon', hours: '1:00 PM – 4:30 PM' },
  { id: 'Afternoon', label: 'Evening', hours: '5:00 PM – 8:30 PM' },
  { id: 'Evening', label: 'Late Night', hours: '9:00 PM – 2:00 AM' },
];

export const SEATING_ZONES = [
  {
    id: 'Sunlit Window',
    label: 'Rooftop seating',
    description: 'Breezy open-air rooftop cabanas overlooking Ballygunge & Quest Mall.',
    capacity: 6,
  },
  {
    id: 'Garden Patio',
    label: 'Outdoor seating',
    description: 'Warm string lights, greenery, smoking area & relaxed lounge seating.',
    capacity: 6,
  },
  {
    id: 'Cozy Indoor Booth',
    label: 'Indoor seating',
    description: 'Air-conditioned plush booths with Wi-Fi & open mic stage view.',
    capacity: 8,
  },
  {
    id: 'Espresso Bar',
    label: 'Coffee & Dessert Bar',
    description: 'Front-row counter seats beside our cold coffee & dessert bar.',
    capacity: 2,
  },
];

export const STAFF_ROLES = [
  'Head Barista',
  'Pastry Chef',
  'Café Manager',
  'Server',
];

export const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const SHIFT_TYPES = ['Morning', 'Afternoon', 'Evening'];

export const INITIAL_STAFF = [
  {
    id: 'staff-1',
    name: 'Aarav Sen',
    role: 'Café Manager',
    phone: '+91 98300 41201',
    email: 'aarav@laletiziacafe.com',
    hourlyRate: 450,
    status: 'Active',
  },
  {
    id: 'staff-2',
    name: 'Riya Chatterjee',
    role: 'Head Barista',
    phone: '+91 98300 41202',
    email: 'riya@laletiziacafe.com',
    hourlyRate: 350,
    status: 'Active',
  },
  {
    id: 'staff-3',
    name: 'Kabir Mukherjee',
    role: 'Pastry Chef',
    phone: '+91 98300 41203',
    email: 'kabir@laletiziacafe.com',
    hourlyRate: 380,
    status: 'Active',
  },
  {
    id: 'staff-4',
    name: 'Ananya Roy',
    role: 'Server',
    phone: '+91 98300 41204',
    email: 'ananya@laletiziacafe.com',
    hourlyRate: 260,
    status: 'Active',
  },
  {
    id: 'staff-5',
    name: 'Vikram Das',
    role: 'Server',
    phone: '+91 98300 41205',
    email: 'vikram@laletiziacafe.com',
    hourlyRate: 260,
    status: 'On Leave',
  },
];

export const INITIAL_SHIFTS = {
  Mon: { Morning: 'staff-2', Afternoon: 'staff-1', Evening: 'staff-4' },
  Tue: { Morning: 'staff-3', Afternoon: 'staff-2', Evening: 'staff-1' },
  Wed: { Morning: 'staff-2', Afternoon: 'staff-3', Evening: 'staff-4' },
  Thu: { Morning: 'staff-1', Afternoon: 'staff-2', Evening: 'staff-4' },
  Fri: { Morning: 'staff-3', Afternoon: 'staff-1', Evening: 'staff-2' },
  Sat: { Morning: 'staff-2', Afternoon: 'staff-3', Evening: 'staff-1' },
  Sun: { Morning: 'staff-3', Afternoon: 'staff-4', Evening: 'staff-2' },
};

const now = Date.now();

export const INITIAL_ORDERS = [
  {
    id: 'LL-1042',
    customerName: 'Soham Banerjee',
    diningMode: 'Pickup',
    tableNumber: '',
    status: 'Pending',
    createdAt: new Date(now - 6 * 60000).toISOString(),
    items: [
      {
        itemId: 'll-008',
        name: 'Cold Coffee',
        priceAtOrder: 219,
        quantity: 2,
        notes: 'Less sugar, extra froth',
      },
      {
        itemId: 'll-072',
        name: 'French Fries',
        priceAtOrder: 199,
        quantity: 1,
        notes: 'Extra dip',
      },
    ],
    subtotal: 637,
    tax: 31.85,
    total: 668.85,
  },
  {
    id: 'LL-1041',
    customerName: 'Meher Kapoor',
    diningMode: 'Dine-In',
    tableNumber: 'Cabana 3',
    status: 'Preparing',
    createdAt: new Date(now - 14 * 60000).toISOString(),
    items: [
      {
        itemId: 'll-233',
        name: 'Alfredo Pasta (Veg)',
        priceAtOrder: 349,
        quantity: 1,
        notes: 'Extra oregano & chilli flakes',
      },
      {
        itemId: 'll-141',
        name: 'Murg Banjara Kebab',
        priceAtOrder: 379,
        quantity: 1,
        notes: '',
      },
    ],
    subtotal: 728,
    tax: 36.4,
    total: 764.4,
  },
  {
    id: 'LL-1040',
    customerName: 'Ishaan Verma',
    diningMode: 'Pickup',
    tableNumber: '',
    status: 'Ready',
    createdAt: new Date(now - 24 * 60000).toISOString(),
    items: [
      {
        itemId: 'll-223',
        name: 'Peri Peri Chicken Pizza',
        priceAtOrder: 399,
        quantity: 1,
        notes: 'Well-done crust',
      },
      {
        itemId: 'll-007',
        name: 'Ice Tea (Lemon / Peach)',
        priceAtOrder: 199,
        quantity: 2,
        notes: 'Peach flavour',
      },
    ],
    subtotal: 797,
    tax: 39.85,
    total: 836.85,
  },
  {
    id: 'LL-1039',
    customerName: 'Tanya Sen',
    diningMode: 'Dine-In',
    tableNumber: 'Booth 2',
    status: 'Completed',
    createdAt: new Date(now - 75 * 60000).toISOString(),
    items: [
      {
        itemId: 'll-225',
        name: 'La Letizia Special Pizza',
        priceAtOrder: 459,
        quantity: 1,
        notes: '',
      },
      {
        itemId: 'll-249',
        name: 'Brownie with Ice Cream',
        priceAtOrder: 229,
        quantity: 1,
        notes: '',
      },
    ],
    subtotal: 688,
    tax: 34.4,
    total: 722.4,
  },
];

export const INITIAL_RESERVATIONS = [
  {
    id: 'RES-884',
    guestName: 'Zoya Merchant',
    phone: '+91 98311 20411',
    date: getTodayISO(),
    timeSlot: 'Afternoon',
    partySize: 2,
    seatingZone: 'Sunlit Window',
    occasion: 'Evening coffee & pasta',
    status: 'Confirmed',
    createdAt: new Date(now - 120 * 60000).toISOString(),
  },
  {
    id: 'RES-883',
    guestName: 'Rohan Malhotra',
    phone: '+91 98311 20488',
    date: getTodayISO(),
    timeSlot: 'Brunch',
    partySize: 4,
    seatingZone: 'Garden Patio',
    occasion: 'Birthday celebration',
    status: 'Seated',
    createdAt: new Date(now - 200 * 60000).toISOString(),
  },
  {
    id: 'RES-882',
    guestName: 'Priya Nair',
    phone: '+91 98311 20455',
    date: getTodayISO(),
    timeSlot: 'Evening',
    partySize: 6,
    seatingZone: 'Cozy Indoor Booth',
    occasion: 'College reunion',
    status: 'Confirmed',
    createdAt: new Date(now - 310 * 60000).toISOString(),
  },
  {
    id: 'RES-881',
    guestName: 'Arjun & Diya',
    phone: '+91 98311 20499',
    date: getTomorrowISO(),
    timeSlot: 'Morning',
    partySize: 2,
    seatingZone: 'Espresso Bar',
    occasion: 'Coffee date',
    status: 'Confirmed',
    createdAt: new Date(now - 400 * 60000).toISOString(),
  },
];
