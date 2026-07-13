/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, CheckCircle, XCircle, Trash2, Edit, Plus, FileSpreadsheet, 
  Settings, Search, BarChart3, ListCollapse, Coffee, MessageSquare, 
  Star, Image as ImageIcon, Sparkles, AlertCircle, Eye, RefreshCw, X, Calendar, Globe
} from 'lucide-react';
import { MenuItem, Reservation, Review, ContactMessage, SpecialOffer, GalleryItem, EventItem, SEOData } from '../types';
import { StorageService, WebsiteSettings } from '../lib/storage';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminDashboard({ isOpen, onClose }: AdminDashboardProps) {
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  
  // Tab control
  const [activeTab, setActiveTab] = useState<'analytics' | 'reservations' | 'menu' | 'reviews' | 'messages' | 'settings'>('analytics');

  // Database States
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [specials, setSpecials] = useState<SpecialOffer[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [seo, setSeo] = useState<SEOData>({ metaTitle: '', metaDescription: '', keywords: '' });
  const [settings, setSettings] = useState<WebsiteSettings>({ name: '', tagline: '', location: '', phone: '', hours: '', priceRange: '', rating: 4.3 });

  // Filter/Search States
  const [resFilter, setResFilter] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');
  const [resSearch, setResSearch] = useState('');
  const [menuSearch, setMenuSearch] = useState('');

  // Add/Edit Menu Item Modal
  const [showMenuForm, setShowMenuForm] = useState(false);
  const [editingMenuItem, setEditingMenuItem] = useState<MenuItem | null>(null);
  const [menuFormData, setMenuFormData] = useState({
    name: '',
    description: '',
    category: 'Pizza',
    price: 1500,
    image: '',
    calories: 500,
    spicyLevel: 0,
    isPopular: false,
    isChefRecommended: false
  });

  // Load all data
  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  const loadData = () => {
    setReservations(StorageService.getReservations());
    setMenuItems(StorageService.getMenu());
    setReviews(StorageService.getReviews());
    setMessages(StorageService.getMessages());
    setSpecials(StorageService.getSpecials());
    setGallery(StorageService.getGallery());
    setEvents(StorageService.getEvents());
    setSeo(StorageService.getSEO());
    setSettings(StorageService.getSettings());
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'bliss123' || passcode === 'admin') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Incorrect Passcode. Try: bliss123');
    }
  };

  // Reservation Status toggles
  const updateReservationStatus = (id: string, status: 'confirmed' | 'cancelled') => {
    const updated = reservations.map(r => r.id === id ? { ...r, status } : r);
    setReservations(updated);
    StorageService.saveReservations(updated);
    window.dispatchEvent(new Event('reservations_updated'));
  };

  const deleteReservation = (id: string) => {
    if (!window.confirm('Delete this reservation?')) return;
    const updated = reservations.filter(r => r.id !== id);
    setReservations(updated);
    StorageService.saveReservations(updated);
    window.dispatchEvent(new Event('reservations_updated'));
  };

  // CSV Exporter for Reservations
  const exportReservationsToCSV = () => {
    const headers = ['ID', 'Customer', 'Phone', 'Email', 'Guests', 'Date', 'Time', 'Special Requests', 'Status', 'Created At'];
    const rows = reservations.map(r => [
      r.id,
      r.name.replace(/,/g, ' '),
      r.phone,
      r.email,
      r.guests,
      r.date,
      r.time,
      (r.specialRequest || '').replace(/,/g, ' '),
      r.status,
      r.createdAt
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Cafe_Bliss_Reservations_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Menu Handlers
  const handleOpenMenuForm = (item?: MenuItem) => {
    if (item) {
      setEditingMenuItem(item);
      setMenuFormData({
        name: item.name,
        description: item.description,
        category: item.category,
        price: item.price,
        image: item.image,
        calories: item.calories || 400,
        spicyLevel: item.spicyLevel || 0,
        isPopular: !!item.isPopular,
        isChefRecommended: !!item.isChefRecommended
      });
    } else {
      setEditingMenuItem(null);
      setMenuFormData({
        name: '',
        description: '',
        category: 'Pizza',
        price: 1500,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600',
        calories: 600,
        spicyLevel: 0,
        isPopular: false,
        isChefRecommended: false
      });
    }
    setShowMenuForm(true);
  };

  const handleSaveMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!menuFormData.name || !menuFormData.price) return;

    let updatedList: MenuItem[] = [];

    if (editingMenuItem) {
      // Edit
      updatedList = menuItems.map(item => item.id === editingMenuItem.id ? {
        ...item,
        name: menuFormData.name,
        description: menuFormData.description,
        category: menuFormData.category,
        price: Number(menuFormData.price),
        image: menuFormData.image,
        calories: Number(menuFormData.calories),
        spicyLevel: Number(menuFormData.spicyLevel),
        isPopular: menuFormData.isPopular,
        isChefRecommended: menuFormData.isChefRecommended
      } : item);
    } else {
      // Add
      const newItem: MenuItem = {
        id: `menu-custom-${Date.now()}`,
        name: menuFormData.name,
        description: menuFormData.description,
        category: menuFormData.category,
        price: Number(menuFormData.price),
        image: menuFormData.image || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600',
        calories: Number(menuFormData.calories),
        spicyLevel: Number(menuFormData.spicyLevel),
        isPopular: menuFormData.isPopular,
        isChefRecommended: menuFormData.isChefRecommended
      };
      updatedList = [newItem, ...menuItems];
    }

    setMenuItems(updatedList);
    StorageService.saveMenu(updatedList);
    setShowMenuForm(false);
    
    // Trigger update across app
    window.dispatchEvent(new Event('menu_updated'));
  };

  const handleDeleteMenuItem = (id: string) => {
    if (!window.confirm('Are you sure you want to delete this menu item?')) return;
    const updated = menuItems.filter(item => item.id !== id);
    setMenuItems(updated);
    StorageService.saveMenu(updated);
    window.dispatchEvent(new Event('menu_updated'));
  };

  // Review Handlers
  const approveReview = (id: string) => {
    const updated = reviews.map(r => r.id === id ? { ...r, isApproved: true } : r);
    setReviews(updated);
    StorageService.saveReviews(updated);
    window.dispatchEvent(new Event('reviews_updated'));
  };

  const deleteReview = (id: string) => {
    if (!window.confirm('Delete this review?')) return;
    const updated = reviews.filter(r => r.id !== id);
    setReviews(updated);
    StorageService.saveReviews(updated);
    window.dispatchEvent(new Event('reviews_updated'));
  };

  // Message Handlers
  const markMessageRead = (id: string) => {
    const updated = messages.map(m => m.id === id ? { ...m, isRead: true } : m);
    setMessages(updated);
    StorageService.saveMessages(updated);
    window.dispatchEvent(new Event('messages_updated'));
  };

  const deleteMessage = (id: string) => {
    if (!window.confirm('Delete this message?')) return;
    const updated = messages.filter(m => m.id !== id);
    setMessages(updated);
    StorageService.saveMessages(updated);
    window.dispatchEvent(new Event('messages_updated'));
  };

  // Save Website Brand & SEO configuration
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    StorageService.saveSettings(settings);
    StorageService.saveSEO(seo);
    alert('Settings and SEO rules updated successfully!');
    window.dispatchEvent(new Event('settings_updated'));
  };

  // Filter lists
  const filteredReservations = reservations
    .filter(r => resFilter === 'all' || r.status === resFilter)
    .filter(r => r.name.toLowerCase().includes(resSearch.toLowerCase()) || r.phone.includes(resSearch));

  const filteredMenuItems = menuItems
    .filter(item => item.name.toLowerCase().includes(menuSearch.toLowerCase()) || item.category.toLowerCase().includes(menuSearch.toLowerCase()));

  // Analytics stats
  const totalRes = reservations.length;
  const pendingRes = reservations.filter(r => r.status === 'pending').length;
  const totalMsgs = messages.filter(m => !m.isRead).length;
  const avgRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : '4.3';

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0B0B]/98 backdrop-blur-md overflow-y-auto flex flex-col">
      
      {/* Header bar */}
      <div className="bg-[#161616] border-b border-[#C69C6D]/20 px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-[#6F4E37] rounded-xl text-white">
            <Coffee className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif text-lg font-bold text-white tracking-wide">
              Cafe Bliss Admin Panel
            </span>
            <span className="block text-[9px] uppercase tracking-widest text-[#C69C6D] -mt-0.5">
              Staff Portal • Minchinabad
            </span>
          </div>
        </div>

        {/* Close Admin Dashboard */}
        <button
          onClick={onClose}
          className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37] focus:outline-none transition-colors cursor-pointer"
          aria-label="Close Staff Portal"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {!isAuthenticated ? (
        /* Lockscreen portal passcode check */
        <div className="flex-1 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#1E1E1E] border border-[#C69C6D]/30 p-8 rounded-3xl max-w-sm w-full space-y-6 text-center shadow-2xl relative gold-glow"
          >
            <div className="w-14 h-14 bg-[#6F4E37]/30 border border-[#C69C6D]/50 text-[#D4AF37] rounded-full flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="font-serif text-white text-lg font-bold">Staff Port Lockscreen</h3>
              <p className="text-gray-400 text-xs">
                Access is restricted to Cafe Bliss team members only.
              </p>
            </div>

            {authError && (
              <div className="p-3 bg-red-950/40 border border-red-500/40 rounded-xl text-xs text-red-400 flex items-center space-x-2 justify-center">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5 text-left">
                <label className="text-xs text-gray-400 font-medium">Enter Portal Passcode</label>
                <input
                  type="password"
                  placeholder="Password (Try: bliss123)"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full bg-[#111111] border border-white/15 rounded-xl py-2.5 px-4 text-sm text-center text-white placeholder-gray-600 focus:outline-none focus:border-[#C69C6D]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] text-white rounded-xl font-bold text-xs shadow-md uppercase tracking-wider transition-all transform active:scale-95 cursor-pointer"
              >
                Access Portal
              </button>
            </form>

            <p className="text-[10px] text-gray-500 font-mono">
              Demo Access Mode enabled. Try "bliss123" or "admin" to manage menu and reservations.
            </p>
          </motion.div>
        </div>
      ) : (
        /* Actual Authenticated Staff Panel Dashboard Layout */
        <div className="flex-1 flex flex-col lg:flex-row min-h-0">
          
          {/* Dashboard Sidebar navigation */}
          <div className="lg:w-64 bg-[#161616] border-b lg:border-b-0 lg:border-r border-white/5 p-4 flex flex-col gap-1.5 shrink-0">
            {[
              { id: 'analytics', label: 'Analytics & Overview', icon: BarChart3 },
              { id: 'reservations', label: 'Manage Reservations', icon: Calendar, badge: pendingRes },
              { id: 'menu', label: 'Manage Food Menu', icon: Coffee },
              { id: 'reviews', label: 'Moderation & Reviews', icon: Star },
              { id: 'messages', label: 'Customer Mailbox', icon: MessageSquare, badge: totalMsgs },
              { id: 'settings', label: 'SEO & Brand Settings', icon: Globe }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full py-3 px-4 rounded-xl text-left text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#6F4E37] text-white border-l-4 border-[#D4AF37]'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <tab.icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </div>
                {!!tab.badge && (
                  <span className="bg-[#D4AF37] text-black text-[9px] font-bold px-2 py-0.5 rounded-full">
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}

            <div className="mt-auto pt-6 border-t border-white/5 text-center text-[10px] text-gray-600 font-mono">
              Connected: bliss-cloud-run <br />
              Secure Token: OK
            </div>
          </div>

          {/* Dynamic Content view column */}
          <div className="flex-1 p-6 lg:p-10 min-w-0">
            
            {/* Tab: ANALYTICS OVERVIEW */}
            {activeTab === 'analytics' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white">Analytics Dashboard</h3>
                  <p className="text-gray-400 text-xs">Real-time stats from customer bookings, reviews, and menu entries.</p>
                </div>

                {/* Stat Cards Bento Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  
                  {/* Card 1 */}
                  <div className="bg-[#1E1E1E] border border-white/5 p-6 rounded-2xl relative overflow-hidden">
                    <span className="text-gray-500 uppercase font-mono text-[9px] tracking-widest block">Total Bookings</span>
                    <span className="text-white text-3xl font-serif font-extrabold mt-1 block">{totalRes}</span>
                    <span className="text-emerald-500 text-[10px] block mt-1">● Live Local Connection</span>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-[#1E1E1E] border border-white/5 p-6 rounded-2xl relative overflow-hidden">
                    <span className="text-gray-500 uppercase font-mono text-[9px] tracking-widest block">Pending Approval</span>
                    <span className="text-[#D4AF37] text-3xl font-serif font-extrabold mt-1 block">{pendingRes}</span>
                    <span className="text-gray-400 text-[10px] block mt-1">Requires check</span>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-[#1E1E1E] border border-white/5 p-6 rounded-2xl relative overflow-hidden">
                    <span className="text-gray-500 uppercase font-mono text-[9px] tracking-widest block">Customer Reviews</span>
                    <span className="text-white text-3xl font-serif font-extrabold mt-1 block">{reviews.length}</span>
                    <span className="text-[#D4AF37] text-[10px] block mt-1">⭐ Avg: {avgRating} / 5.0</span>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-[#1E1E1E] border border-white/5 p-6 rounded-2xl relative overflow-hidden">
                    <span className="text-gray-500 uppercase font-mono text-[9px] tracking-widest block">Unread Messages</span>
                    <span className="text-white text-3xl font-serif font-extrabold mt-1 block">{totalMsgs}</span>
                    <span className="text-cyan-400 text-[10px] block mt-1">Contact inquiries</span>
                  </div>

                </div>

                {/* Graph mock / visual report list */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Recent Reservation schedule list */}
                  <div className="bg-[#1E1E1E] border border-white/5 p-6 rounded-3xl space-y-4">
                    <h4 className="font-serif text-sm font-bold text-white">Upcoming Seatings</h4>
                    <div className="space-y-3">
                      {reservations.slice(0, 3).map((res) => (
                        <div key={res.id} className="flex justify-between items-center text-xs p-3 bg-black/40 rounded-xl">
                          <div>
                            <span className="text-white font-semibold block">{res.name}</span>
                            <span className="text-gray-500">{res.date} @ {res.time} • {res.guests} seats</span>
                          </div>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            res.status === 'confirmed' ? 'bg-green-950 text-green-400' : 'bg-amber-950 text-amber-400'
                          }`}>
                            {res.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick System Tools */}
                  <div className="bg-[#1E1E1E] border border-white/5 p-6 rounded-3xl space-y-4">
                    <h4 className="font-serif text-sm font-bold text-white">Quick Staff Actions</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={exportReservationsToCSV}
                        className="p-3 bg-black/40 hover:bg-[#6F4E37]/30 border border-white/5 hover:border-[#C69C6D]/40 text-left rounded-xl transition-all cursor-pointer"
                      >
                        <FileSpreadsheet className="w-5 h-5 text-emerald-400 mb-2" />
                        <span className="text-xs text-white block font-bold">Export Excel/CSV</span>
                        <span className="text-[10px] text-gray-500 block">Reservations log</span>
                      </button>

                      <button
                        onClick={loadData}
                        className="p-3 bg-black/40 hover:bg-[#6F4E37]/30 border border-white/5 hover:border-[#C69C6D]/40 text-left rounded-xl transition-all cursor-pointer"
                      >
                        <RefreshCw className="w-5 h-5 text-blue-400 mb-2" />
                        <span className="text-xs text-white block font-bold">Refresh Server</span>
                        <span className="text-[10px] text-gray-500 block">Force sync local storage</span>
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* Tab: RESERVATIONS MANAGER */}
            {activeTab === 'reservations' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-white">Reservations Manager</h3>
                    <p className="text-gray-400 text-xs">Verify guest numbers, confirm seats, or filter incoming table bookings.</p>
                  </div>

                  {/* CSV Export Button */}
                  <button
                    onClick={exportReservationsToCSV}
                    className="py-2.5 px-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold text-xs rounded-xl shadow-md flex items-center space-x-2 cursor-pointer self-start sm:self-auto"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Download XLS/CSV</span>
                  </button>
                </div>

                {/* Filters Row */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  {/* Search input */}
                  <div className="sm:col-span-8 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Search bookings by customer name or phone..."
                      value={resSearch}
                      onChange={(e) => setResSearch(e.target.value)}
                      className="w-full bg-[#1E1E1E] border border-white/10 rounded-xl py-2 pl-9 pr-3 text-xs text-white focus:outline-none"
                    />
                  </div>

                  {/* Filter select */}
                  <div className="sm:col-span-4">
                    <select
                      value={resFilter}
                      onChange={(e) => setResFilter(e.target.value as any)}
                      className="w-full bg-[#1E1E1E] border border-white/10 rounded-xl py-2 px-3 text-xs text-gray-300 focus:outline-none"
                    >
                      <option value="all">All Booking States</option>
                      <option value="pending">Pending Review Only</option>
                      <option value="confirmed">Confirmed Only</option>
                      <option value="cancelled">Cancelled Only</option>
                    </select>
                  </div>
                </div>

                {/* Reservations List */}
                <div className="space-y-4">
                  {filteredReservations.map((res) => (
                    <div 
                      key={res.id}
                      className="bg-[#1E1E1E] border border-white/5 p-6 rounded-2xl flex flex-col md:flex-row justify-between md:items-center gap-6"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center space-x-3">
                          <span className="font-serif text-white font-bold text-sm block">
                            {res.name}
                          </span>
                          <span className="text-[10px] text-gray-500 font-mono">ID: {res.id}</span>
                          <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold ${
                            res.status === 'confirmed' ? 'bg-green-950 text-green-400' :
                            res.status === 'cancelled' ? 'bg-red-950 text-red-400' : 'bg-amber-950 text-amber-400'
                          }`}>
                            {res.status}
                          </span>
                        </div>

                        <div className="text-xs text-gray-400 grid grid-cols-2 sm:grid-cols-4 gap-2">
                          <div>📅 {res.date}</div>
                          <div>🕒 {res.time}</div>
                          <div>👥 {res.guests} Guests</div>
                          <div>📞 {res.phone}</div>
                        </div>

                        {res.specialRequest && (
                          <div className="text-[11px] text-gray-500 italic font-sans bg-black/20 p-2.5 rounded-xl">
                            <strong>Request:</strong> "{res.specialRequest}"
                          </div>
                        )}
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center space-x-2 shrink-0">
                        {res.status === 'pending' && (
                          <button
                            onClick={() => updateReservationStatus(res.id, 'confirmed')}
                            className="p-2 bg-green-950 text-green-400 border border-green-500/20 hover:bg-green-900 rounded-xl text-xs flex items-center space-x-1.5 cursor-pointer"
                            title="Confirm Seating Slot"
                          >
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-[10px] font-bold">Approve</span>
                          </button>
                        )}
                        
                        {res.status !== 'cancelled' && (
                          <button
                            onClick={() => updateReservationStatus(res.id, 'cancelled')}
                            className="p-2 bg-red-950/40 text-red-400 border border-red-500/20 hover:bg-red-950 rounded-xl text-xs flex items-center space-x-1.5 cursor-pointer"
                            title="Cancel Reservation"
                          >
                            <XCircle className="w-4 h-4" />
                            <span className="text-[10px] font-bold">Reject</span>
                          </button>
                        )}

                        <button
                          onClick={() => deleteReservation(res.id)}
                          className="p-2 bg-white/5 text-gray-400 hover:text-red-500 hover:bg-red-950/20 rounded-xl focus:outline-none cursor-pointer"
                          title="Delete Record"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      </div>

                    </div>
                  ))}

                  {filteredReservations.length === 0 && (
                    <div className="py-12 text-center text-gray-500 text-xs">
                      No matching reservations found.
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* Tab: MANAGE FOOD MENU */}
            {activeTab === 'menu' && (
              <div className="space-y-6 animate-fade-in">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-white">Food Menu Customizer</h3>
                    <p className="text-gray-400 text-xs">Add new food items, update pricing, or toggle chef specials.</p>
                  </div>

                  <button
                    onClick={() => handleOpenMenuForm()}
                    className="py-2.5 px-4 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] text-white font-semibold text-xs rounded-xl shadow-md flex items-center space-x-2 cursor-pointer self-start sm:self-auto"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Food/Drink</span>
                  </button>
                </div>

                {/* Search Menu Input */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    placeholder="Filter menu by name or category..."
                    value={menuSearch}
                    onChange={(e) => setMenuSearch(e.target.value)}
                    className="w-full bg-[#1E1E1E] border border-white/10 rounded-xl py-2 pl-9 pr-3 text-xs text-white focus:outline-none"
                  />
                </div>

                {/* Form Overlay Modal inside Admin */}
                {showMenuForm && (
                  <div className="bg-[#161616] border border-[#C69C6D]/30 p-6 rounded-3xl space-y-4">
                    <h4 className="font-serif text-white font-bold text-base flex items-center space-x-2 border-b border-white/5 pb-3">
                      <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                      <span>{editingMenuItem ? `Edit: ${editingMenuItem.name}` : 'Add New Food / Beverage Item'}</span>
                    </h4>

                    <form onSubmit={handleSaveMenuItem} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        {/* Name */}
                        <div>
                          <label className="text-xs text-gray-400 block mb-1">Item Title *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Bliss Spicy Alfredo"
                            value={menuFormData.name}
                            onChange={(e) => setMenuFormData({ ...menuFormData, name: e.target.value })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                          />
                        </div>

                        {/* Category */}
                        <div>
                          <label className="text-xs text-gray-400 block mb-1">Category *</label>
                          <select
                            value={menuFormData.category}
                            onChange={(e) => setMenuFormData({ ...menuFormData, category: e.target.value })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                          >
                            {['Pizza', 'Burger', 'Steak', 'Pasta', 'BBQ', 'Chinese', 'Sandwiches', 'Coffee', 'Tea', 'Mocktails', 'Fresh Juices', 'Desserts', 'Ice Cream', 'Cakes'].map(c => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        </div>

                        {/* Price */}
                        <div>
                          <label className="text-xs text-gray-400 block mb-1">Price (PKR Rs.) *</label>
                          <input
                            type="number"
                            required
                            value={menuFormData.price}
                            onChange={(e) => setMenuFormData({ ...menuFormData, price: Number(e.target.value) })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                          />
                        </div>

                        {/* Calories */}
                        <div>
                          <label className="text-xs text-gray-400 block mb-1">Calories (kcal)</label>
                          <input
                            type="number"
                            value={menuFormData.calories}
                            onChange={(e) => setMenuFormData({ ...menuFormData, calories: Number(e.target.value) })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                          />
                        </div>

                        {/* Image URL */}
                        <div className="sm:col-span-2">
                          <label className="text-xs text-gray-400 block mb-1">Image Asset URL (Unsplash or local link) *</label>
                          <input
                            type="text"
                            required
                            placeholder="https://images.unsplash.com/photo-..."
                            value={menuFormData.image}
                            onChange={(e) => setMenuFormData({ ...menuFormData, image: e.target.value })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                          />
                        </div>

                        {/* Description */}
                        <div className="sm:col-span-2">
                          <label className="text-xs text-gray-400 block mb-1">Ingredient Details / Description</label>
                          <textarea
                            rows={3}
                            placeholder="Describe how the dish is cooked or its premium toppings..."
                            value={menuFormData.description}
                            onChange={(e) => setMenuFormData({ ...menuFormData, description: e.target.value })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                          />
                        </div>

                        {/* Spicy Level */}
                        <div>
                          <label className="text-xs text-gray-400 block mb-1">Spicy Heat Level (0 to 3)</label>
                          <select
                            value={menuFormData.spicyLevel}
                            onChange={(e) => setMenuFormData({ ...menuFormData, spicyLevel: Number(e.target.value) })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none"
                          >
                            <option value={0}>Not Spicy (0)</option>
                            <option value={1}>Mild (1)</option>
                            <option value={2}>Medium Hot (2)</option>
                            <option value={3}>Super Fiery (3)</option>
                          </select>
                        </div>

                        {/* Flags */}
                        <div className="flex flex-col space-y-2 justify-center pt-4">
                          <label className="flex items-center space-x-2 text-xs text-gray-300">
                            <input
                              type="checkbox"
                              checked={menuFormData.isPopular}
                              onChange={(e) => setMenuFormData({ ...menuFormData, isPopular: e.target.checked })}
                              className="rounded bg-black border-white/10"
                            />
                            <span>Mark as 🔥 Popular Badge</span>
                          </label>

                          <label className="flex items-center space-x-2 text-xs text-gray-300">
                            <input
                              type="checkbox"
                              checked={menuFormData.isChefRecommended}
                              onChange={(e) => setMenuFormData({ ...menuFormData, isChefRecommended: e.target.checked })}
                              className="rounded bg-black border-white/10"
                            />
                            <span>Mark as Chef Recommended</span>
                          </label>
                        </div>

                      </div>

                      <div className="flex justify-end space-x-2 pt-4">
                        <button
                          type="button"
                          onClick={() => setShowMenuForm(false)}
                          className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs text-gray-300 focus:outline-none"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-2 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] hover:from-[#C69C6D] hover:to-[#6F4E37] text-white font-bold text-xs rounded-xl shadow-md"
                        >
                          Save Changes
                        </button>
                      </div>

                    </form>
                  </div>
                )}

                {/* Menu List Table */}
                <div className="space-y-3">
                  {filteredMenuItems.map((item) => (
                    <div 
                      key={item.id}
                      className="bg-[#1E1E1E] border border-white/5 p-4 rounded-xl flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-neutral-900">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <div>
                          <span className="font-serif text-white font-bold text-sm block leading-tight">{item.name}</span>
                          <span className="text-[10px] text-[#C69C6D] font-medium">{item.category} • Rs. {item.price.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleOpenMenuForm(item)}
                          className="p-2 bg-white/5 text-gray-400 hover:text-[#D4AF37] hover:bg-white/10 rounded-lg cursor-pointer"
                          title="Edit Item"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteMenuItem(item.id)}
                          className="p-2 bg-white/5 text-gray-400 hover:text-red-500 hover:bg-red-950/20 rounded-lg cursor-pointer"
                          title="Delete Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {filteredMenuItems.length === 0 && (
                    <div className="py-12 text-center text-gray-500 text-xs animate-pulse">
                      No matching food items found. Add a new dish!
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* Tab: REVIEWS MODERATION */}
            {activeTab === 'reviews' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white">Reviews Moderation Desk</h3>
                  <p className="text-gray-400 text-xs">Approve guest-written testimonials or delete inappropriate entries.</p>
                </div>

                <div className="space-y-4">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="bg-[#1E1E1E] border border-white/5 p-6 rounded-2xl space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-white font-serif font-bold text-sm block">{rev.name}</span>
                          <span className="text-[10px] text-gray-500 font-mono">Date Submitted: {rev.date}</span>
                        </div>

                        {/* Stars */}
                        <div className="flex space-x-0.5 text-[#D4AF37]">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                      </div>

                      <p className="text-xs text-gray-300 leading-relaxed italic">
                        "{rev.text}"
                      </p>

                      <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                        <span className={`text-[9px] uppercase font-bold tracking-wider ${rev.isApproved ? 'text-green-400' : 'text-amber-400'}`}>
                          {rev.isApproved ? '● Active in Slider' : '● Pending Approval'}
                        </span>

                        <div className="flex space-x-2">
                          {!rev.isApproved && (
                            <button
                              onClick={() => approveReview(rev.id)}
                              className="px-3 py-1 bg-green-950 text-green-400 border border-green-500/20 hover:bg-green-900 rounded-lg text-[10px] font-bold cursor-pointer"
                            >
                              Approve
                            </button>
                          )}
                          <button
                            onClick={() => deleteReview(rev.id)}
                            className="p-1.5 bg-white/5 text-gray-400 hover:text-red-500 hover:bg-red-950/20 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab: CUSTOMER MAILBOX */}
            {activeTab === 'messages' && (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white">Customer Mailbox Inbox</h3>
                  <p className="text-gray-400 text-xs">Read inquiries about birthdays, corporate events, and general feedback.</p>
                </div>

                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={`bg-[#1E1E1E] border p-6 rounded-2xl space-y-4 transition-all ${
                        msg.isRead ? 'border-white/5 opacity-75' : 'border-[#C69C6D]/40'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-white font-serif font-bold text-sm block">{msg.name}</span>
                            {!msg.isRead && (
                              <span className="bg-[#D4AF37] text-black text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md">New</span>
                            )}
                          </div>
                          <span className="text-[10px] text-gray-500 font-mono">Date: {msg.date} • Phone: {msg.phone} • Email: {msg.email}</span>
                        </div>

                        <div className="flex space-x-2">
                          {!msg.isRead && (
                            <button
                              onClick={() => markMessageRead(msg.id)}
                              className="px-3 py-1 bg-blue-950 text-blue-400 border border-blue-500/20 hover:bg-blue-900 rounded-lg text-[10px] font-bold cursor-pointer"
                            >
                              Mark Read
                            </button>
                          )}
                          <button
                            onClick={() => deleteMessage(msg.id)}
                            className="p-1.5 bg-white/5 text-gray-400 hover:text-red-500 hover:bg-red-950/20 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-gray-300 leading-relaxed font-sans">
                        {msg.message}
                      </p>
                    </div>
                  ))}

                  {messages.length === 0 && (
                    <div className="py-12 text-center text-gray-500 text-xs">
                      Mailbox is empty.
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* Tab: SEO & WEBSITE BRAND SETTINGS */}
            {activeTab === 'settings' && (
              <form onSubmit={handleSaveSettings} className="space-y-6 animate-fade-in max-w-2xl">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white">Brand & SEO settings</h3>
                  <p className="text-gray-400 text-xs">Modify meta keywords, schema taglines, and hours directly.</p>
                </div>

                <div className="bg-[#1E1E1E] p-6 rounded-2xl border border-white/5 space-y-4">
                  <h4 className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider font-mono">Website Brand Info</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="text-gray-400 block mb-1">Cafe Name</label>
                      <input
                        type="text"
                        value={settings.name}
                        onChange={(e) => setSettings({ ...settings, name: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-gray-400 block mb-1">Tagline</label>
                      <input
                        type="text"
                        value={settings.tagline}
                        onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-gray-400 block mb-1">Address Location</label>
                      <input
                        type="text"
                        value={settings.location}
                        onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-gray-400 block mb-1">Contact Phone</label>
                      <input
                        type="text"
                        value={settings.phone}
                        onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-gray-400 block mb-1">Opening Hours</label>
                      <input
                        type="text"
                        value={settings.hours}
                        onChange={(e) => setSettings({ ...settings, hours: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-[#1E1E1E] p-6 rounded-2xl border border-white/5 space-y-4">
                  <h4 className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider font-mono">Google Crawl SEO Metadata</h4>
                  
                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="text-gray-400 block mb-1">Meta Title</label>
                      <input
                        type="text"
                        value={seo.metaTitle}
                        onChange={(e) => setSeo({ ...seo, metaTitle: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-gray-400 block mb-1">Meta Description</label>
                      <textarea
                        rows={3}
                        value={seo.metaDescription}
                        onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-gray-400 block mb-1">SEO Search Keywords</label>
                      <input
                        type="text"
                        value={seo.keywords}
                        onChange={(e) => setSeo({ ...seo, keywords: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded-xl py-2 px-3 text-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] hover:from-[#C69C6D] hover:to-[#6F4E37] text-white font-bold text-xs rounded-xl shadow-lg uppercase tracking-wider transition-all cursor-pointer"
                >
                  Save Settings & SEO
                </button>
              </form>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
