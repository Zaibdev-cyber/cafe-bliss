/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, GalleryItem, EventItem, SpecialOffer, Review, Reservation, ContactMessage, SEOData } from '../types';
import { 
  INITIAL_MENU_ITEMS, 
  INITIAL_GALLERY_ITEMS, 
  INITIAL_EVENT_ITEMS, 
  INITIAL_SPECIAL_OFFERS, 
  INITIAL_REVIEWS 
} from '../data';

const KEYS = {
  MENU: 'bliss_menu',
  GALLERY: 'bliss_gallery',
  EVENTS: 'bliss_events',
  SPECIALS: 'bliss_specials',
  REVIEWS: 'bliss_reviews',
  RESERVATIONS: 'bliss_reservations',
  MESSAGES: 'bliss_messages',
  SEO: 'bliss_seo',
  SETTINGS: 'bliss_settings'
};

export interface WebsiteSettings {
  name: string;
  tagline: string;
  location: string;
  phone: string;
  hours: string;
  priceRange: string;
  rating: number;
}

const DEFAULT_SETTINGS: WebsiteSettings = {
  name: 'Cafe Bliss',
  tagline: 'Every Bite Brings Bliss',
  location: 'Adjacent to KIPS College, Minchinabad, Punjab 62230, Pakistan',
  phone: '+92 313 7376793',
  hours: 'Daily: 10:00 AM – 12:00 AM',
  priceRange: 'Rs 1,000 – Rs 6,000',
  rating: 4.3
};

const DEFAULT_SEO: SEOData = {
  metaTitle: 'Cafe Bliss | Premium Luxury Cafe in Minchinabad',
  metaDescription: 'Experience the ultimate luxury dining at Cafe Bliss in Minchinabad, Pakistan. Serving premium coffee, artisan pizzas, sizzling steaks, and exquisite desserts in a cozy family-friendly environment.',
  keywords: 'Cafe Bliss, Minchinabad, KIPS College, Cafe in Minchinabad, Best Pizza Minchinabad, Steak Minchinabad, Pakistan Cafe, Premium Coffee'
};

export function initializeStorage() {
  if (typeof window === 'undefined') return;
  
  if (!localStorage.getItem(KEYS.MENU)) {
    localStorage.setItem(KEYS.MENU, JSON.stringify(INITIAL_MENU_ITEMS));
  }
  if (!localStorage.getItem(KEYS.GALLERY)) {
    localStorage.setItem(KEYS.GALLERY, JSON.stringify(INITIAL_GALLERY_ITEMS));
  }
  if (!localStorage.getItem(KEYS.EVENTS)) {
    localStorage.setItem(KEYS.EVENTS, JSON.stringify(INITIAL_EVENT_ITEMS));
  }
  if (!localStorage.getItem(KEYS.SPECIALS)) {
    localStorage.setItem(KEYS.SPECIALS, JSON.stringify(INITIAL_SPECIAL_OFFERS));
  }
  if (!localStorage.getItem(KEYS.REVIEWS)) {
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify(INITIAL_REVIEWS));
  }
  if (!localStorage.getItem(KEYS.RESERVATIONS)) {
    localStorage.setItem(KEYS.RESERVATIONS, JSON.stringify([
      {
        id: 'res-seed-1',
        name: 'Mian Saqib',
        phone: '+92 300 1234567',
        email: 'saqib@gmail.com',
        guests: 4,
        date: '2026-07-15',
        time: '19:30',
        specialRequest: 'Need a comfortable corner seat for a birthday celebration.',
        status: 'confirmed',
        createdAt: new Date().toISOString()
      },
      {
        id: 'res-seed-2',
        name: 'Aisha Malik',
        phone: '+92 312 9876543',
        email: 'aisha@outlook.com',
        guests: 2,
        date: '2026-07-16',
        time: '20:00',
        specialRequest: 'Window seat if possible.',
        status: 'pending',
        createdAt: new Date().toISOString()
      }
    ]));
  }
  if (!localStorage.getItem(KEYS.MESSAGES)) {
    localStorage.setItem(KEYS.MESSAGES, JSON.stringify([
      {
        id: 'msg-seed-1',
        name: 'Haris Khan',
        email: 'haris@gmail.com',
        phone: '+92 333 4455667',
        message: 'Do you offer catering services for private outdoor university events or graduation dinners?',
        date: '2026-07-11',
        isRead: false
      }
    ]));
  }
  if (!localStorage.getItem(KEYS.SEO)) {
    localStorage.setItem(KEYS.SEO, JSON.stringify(DEFAULT_SEO));
  }
  if (!localStorage.getItem(KEYS.SETTINGS)) {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(DEFAULT_SETTINGS));
  }
}

// Getters and Setters
export function getStoredData<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
}

export function setStoredData<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

export const StorageService = {
  getMenu: () => getStoredData<MenuItem[]>(KEYS.MENU, INITIAL_MENU_ITEMS),
  saveMenu: (items: MenuItem[]) => setStoredData(KEYS.MENU, items),

  getGallery: () => getStoredData<GalleryItem[]>(KEYS.GALLERY, INITIAL_GALLERY_ITEMS),
  saveGallery: (items: GalleryItem[]) => setStoredData(KEYS.GALLERY, items),

  getEvents: () => getStoredData<EventItem[]>(KEYS.EVENTS, INITIAL_EVENT_ITEMS),
  saveEvents: (items: EventItem[]) => setStoredData(KEYS.EVENTS, items),

  getSpecials: () => getStoredData<SpecialOffer[]>(KEYS.SPECIALS, INITIAL_SPECIAL_OFFERS),
  saveSpecials: (items: SpecialOffer[]) => setStoredData(KEYS.SPECIALS, items),

  getReviews: () => getStoredData<Review[]>(KEYS.REVIEWS, INITIAL_REVIEWS),
  saveReviews: (items: Review[]) => setStoredData(KEYS.REVIEWS, items),

  getReservations: () => getStoredData<Reservation[]>(KEYS.RESERVATIONS, []),
  saveReservations: (items: Reservation[]) => setStoredData(KEYS.RESERVATIONS, items),

  getMessages: () => getStoredData<ContactMessage[]>(KEYS.MESSAGES, []),
  saveMessages: (items: ContactMessage[]) => setStoredData(KEYS.MESSAGES, items),

  getSEO: () => getStoredData<SEOData>(KEYS.SEO, DEFAULT_SEO),
  saveSEO: (items: SEOData) => setStoredData(KEYS.SEO, items),

  getSettings: () => getStoredData<WebsiteSettings>(KEYS.SETTINGS, DEFAULT_SETTINGS),
  saveSettings: (items: WebsiteSettings) => setStoredData(KEYS.SETTINGS, items)
};
