import { INITIAL_CARS } from '../data/cars.js';

export const STORAGE_KEYS = {
  USERS: 'avtoijara_users',
  CURRENT_USER: 'avtoijara_current_user',
  CARS: 'avtoijara_cars',
  ADMIN_ADDED_CARS: 'avtoijara_admin_added_cars',
  REQUESTS: 'avtoijara_requests',
  CART: 'avtoijara_cart',
  PREFERENCES: 'avtoijara_preferences',
  NOTIFICATIONS: 'avtoijara_notifications',
  CONTACTS: 'avtoijara_contacts',
};

export const DEFAULT_PREFERENCES = {
  snowfallEnabled: true,
  festiveGlow: true,
  favorites: [],
  compactAdminTables: false,
};

const SEED_USERS = [
  {
    id: 'admin-allsher',
    name: 'Allsher',
    email: 'allsher@gmail.com',
    phone: '+998 90 123 45 67',
    password: '123456789',
    role: 'admin',
    createdAt: '2026-12-01T08:00:00.000Z',
  },
  {
    id: 'user-demo-1',
    name: 'Sardorbek Karimov',
    email: 'sardor@example.uz',
    phone: '+998 93 555 12 34',
    password: 'user12345',
    role: 'user',
    createdAt: '2026-12-10T10:30:00.000Z',
  },
];

const SEED_REQUESTS = [
  {
    id: 'REQ-2041',
    type: 'rental',
    customerName: 'Sardorbek Karimov',
    customerEmail: 'sardor@example.uz',
    phone: '+998 93 555 12 34',
    items: [
      {
        carId: 'car-kia-k5',
        carName: 'Kia K5',
        carImage: '/src/assets/images/car_kia_k5_1797525792557.jpg',
        dailyPrice: 790000,
        days: 3,
        totalPrice: 2370000,
        year: 2023,
        category: 'Sedan',
      },
    ],
    carName: 'Kia K5',
    carImage: '/src/assets/images/car_kia_k5_1797525792557.jpg',
    year: 2023,
    dailyPrice: 790000,
    days: 3,
    totalAmount: 2370000,
    description: '3 kunlik qishki shahar safari uchun ijara buyurtmasi.',
    createdAt: '2026-12-14T09:15:00.000Z',
    status: 'Approved',
  },
  {
    id: 'REQ-2042',
    type: 'car_submission',
    customerName: 'Jasur Toshmatov',
    customerEmail: 'jasur@example.uz',
    phone: '+998 97 777 88 99',
    carName: 'Chevrolet Onix Premier',
    carImage: '/src/assets/images/car_chevrolet_cobalt.svg',
    year: 2024,
    dailyPrice: 480000,
    category: 'Sedan',
    description: "2024-yilgi yangi Onix Premier, qishki shinalar o'rnatilgan, toza holatda.",
    createdAt: '2026-12-16T14:20:00.000Z',
    status: 'Pending',
  },
];

const SEED_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Qishki mavsum tayyor!',
    message: "Barcha avtomobillar qishki shinalar va texnik ko'rikdan o'tkazildi.",
    target: 'all',
    read: false,
    createdAt: '2026-12-15T08:00:00.000Z',
  },
  {
    id: 'notif-2',
    title: 'Yangi avtomobil taklifi',
    message: 'Jasur Toshmatov Chevrolet Onix Premier avtomobilini taklif qildi.',
    target: 'admin',
    read: false,
    createdAt: '2026-12-16T14:20:00.000Z',
  },
];

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null || raw === undefined) {
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (error) {
    console.warn(`[AvtoIjara Storage] JSON parse xatoligi (${key}):`, error);
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`[AvtoIjara Storage] Saqlash xatoligi (${key}):`, error);
    return false;
  }
}

export function removeStorage(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.warn(`[AvtoIjara Storage] O'chirish xatoligi (${key}):`, error);
    return false;
  }
}

export function initializeAppStorage() {
  const existingUsers = readStorage(STORAGE_KEYS.USERS, null);
  if (!Array.isArray(existingUsers) || existingUsers.length === 0) {
    writeStorage(STORAGE_KEYS.USERS, SEED_USERS);
  } else {
    // Ensure admin account always exists
    const hasAdmin = existingUsers.some(
      (u) => u.email?.toLowerCase() === 'allsher@gmail.com'
    );
    if (!hasAdmin) {
      writeStorage(STORAGE_KEYS.USERS, [SEED_USERS[0], ...existingUsers]);
    }
  }

  const existingCars = readStorage(STORAGE_KEYS.CARS, null);
  if (!Array.isArray(existingCars) || existingCars.length === 0) {
    writeStorage(STORAGE_KEYS.CARS, INITIAL_CARS);
  }

  const existingAdminCars = readStorage(STORAGE_KEYS.ADMIN_ADDED_CARS, null);
  if (!Array.isArray(existingAdminCars)) {
    writeStorage(STORAGE_KEYS.ADMIN_ADDED_CARS, []);
  }

  const existingRequests = readStorage(STORAGE_KEYS.REQUESTS, null);
  if (!Array.isArray(existingRequests)) {
    writeStorage(STORAGE_KEYS.REQUESTS, SEED_REQUESTS);
  }

  const existingCart = readStorage(STORAGE_KEYS.CART, null);
  if (!Array.isArray(existingCart)) {
    writeStorage(STORAGE_KEYS.CART, []);
  }

  const existingPrefs = readStorage(STORAGE_KEYS.PREFERENCES, null);
  if (!existingPrefs || typeof existingPrefs !== 'object') {
    writeStorage(STORAGE_KEYS.PREFERENCES, DEFAULT_PREFERENCES);
  }

  const existingNotifs = readStorage(STORAGE_KEYS.NOTIFICATIONS, null);
  if (!Array.isArray(existingNotifs)) {
    writeStorage(STORAGE_KEYS.NOTIFICATIONS, SEED_NOTIFICATIONS);
  }

  const existingContacts = readStorage(STORAGE_KEYS.CONTACTS, null);
  if (!Array.isArray(existingContacts)) {
    writeStorage(STORAGE_KEYS.CONTACTS, []);
  }
}

export function resetAllDemoData() {
  writeStorage(STORAGE_KEYS.USERS, SEED_USERS);
  writeStorage(STORAGE_KEYS.CARS, INITIAL_CARS);
  writeStorage(STORAGE_KEYS.ADMIN_ADDED_CARS, []);
  writeStorage(STORAGE_KEYS.REQUESTS, SEED_REQUESTS);
  writeStorage(STORAGE_KEYS.CART, []);
  writeStorage(STORAGE_KEYS.PREFERENCES, DEFAULT_PREFERENCES);
  writeStorage(STORAGE_KEYS.NOTIFICATIONS, SEED_NOTIFICATIONS);
  writeStorage(STORAGE_KEYS.CONTACTS, []);
}
