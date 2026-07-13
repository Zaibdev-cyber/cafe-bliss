/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number; // in PKR (Rs)
  image: string;
  calories?: number;
  spicyLevel?: number; // 0 to 3
  isPopular?: boolean;
  isChefRecommended?: boolean;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  specialRequest?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number; // 1 to 5
  text: string;
  date: string;
  isApproved: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
  isRead: boolean;
}

export interface SpecialOffer {
  id: string;
  title: string;
  description: string;
  badge: string;
  code: string;
  discountVal: string;
  active: boolean;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'Food' | 'Coffee' | 'Desserts' | 'Interior' | 'Events';
  title: string;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  image: string;
  priceRange?: string;
  discount?: string;
}

export interface SEOData {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
}
