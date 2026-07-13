/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Phone, Mail, User, Users, Clock, Coffee, Check, ClipboardList, Sparkles } from 'lucide-react';
import { StorageService } from '../lib/storage';
import { Reservation } from '../types';

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    guests: 2,
    date: '',
    time: '',
    specialRequest: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticket, setTicket] = useState<Reservation | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time) return;

    setLoading(true);

    // Simulate luxury API response / booking confirmation
    setTimeout(() => {
      const newReservation: Reservation = {
        id: `BLISS-${Math.floor(1000 + Math.random() * 9000)}`,
        name: formData.name,
        phone: formData.phone,
        email: formData.email || 'guest@bliss.com',
        guests: Number(formData.guests),
        date: formData.date,
        time: formData.time,
        specialRequest: formData.specialRequest,
        status: 'pending', // pending staff approval in admin panel
        createdAt: new Date().toISOString()
      };

      const existing = StorageService.getReservations();
      StorageService.saveReservations([newReservation, ...existing]);

      // Dispatch event to refresh admin dashboards
      window.dispatchEvent(new Event('reservations_updated'));

      setTicket(newReservation);
      setLoading(false);
      setSubmitted(true);

      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        guests: 2,
        date: '',
        time: '',
        specialRequest: ''
      });
    }, 1500);
  };

  return (
    <section id="reservations" className="py-24 bg-[#111111] relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-[20%] left-[-15%] w-[400px] h-[400px] rounded-full bg-[#6F4E37]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[350px] h-[350px] rounded-full bg-[#D4AF37]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Copywriting and Seating Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block mb-3 font-mono">
                RESERVE YOUR TABLE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
                Reserve A Blissful Lounge Spot
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Skip the lines! Secure your luxury sofa or premium window seat adjacent to KIPS College. Perfect for families, couple dinner dates, student meetups, or serious business discussions.
              </p>
            </div>

            {/* Quick specifications */}
            <div className="space-y-4 bg-[#1E1E1E]/50 border border-white/5 p-6 rounded-2xl backdrop-blur-md">
              <div className="flex items-start space-x-3 text-xs text-gray-300">
                <Users className="w-4 h-4 text-[#D4AF37] mt-0.5" />
                <div>
                  <span className="font-semibold block text-white text-sm">Flexible Seating Plan</span>
                  <span>Accommodates single coffee-goers, 2-person dates, or 20+ person private birthday parties.</span>
                </div>
              </div>
              
              <div className="flex items-start space-x-3 text-xs text-gray-300">
                <Clock className="w-4 h-4 text-[#C69C6D] mt-0.5" />
                <div>
                  <span className="font-semibold block text-white text-sm">Priority Holding Slot</span>
                  <span>We hold your selected table for up to 20 minutes past your reserved time.</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs text-gray-300">
                <Coffee className="w-4 h-4 text-[#D4AF37] mt-0.5" />
                <div>
                  <span className="font-semibold block text-white text-sm">Complimentary Appetizer</span>
                  <span>Bookings for 4+ guests receive a complimentary signature cookie or welcome mocktail platter!</span>
                </div>
              </div>
            </div>

            {/* Urgent Phone booking */}
            <div className="text-sm text-gray-400 flex items-center space-x-2">
              <span>Prefer immediate call booking? Call: </span>
              <a href="tel:+923137376793" className="text-[#D4AF37] font-bold hover:underline">
                +92 313 7376793
              </a>
            </div>
          </motion.div>

          {/* Column 2: Booking Form Or Dynamic Ticket Receipt */}
          <div className="lg:col-span-7 min-h-[480px]">
            <AnimatePresence mode="wait">
              
              {!submitted ? (
                /* Reservation Form view */
                <motion.div
                  key="form-block"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-[#1E1E1E] border border-[#C69C6D]/20 p-8 rounded-3xl shadow-2xl relative gold-glow"
                >
                  <div className="absolute top-4 right-4 text-[#D4AF37]/10 pointer-events-none select-none font-serif text-6xl">
                    Bliss
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h3 className="font-serif text-white text-xl font-bold border-b border-white/5 pb-4">
                      Instant Seating Inquiry Form
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Name */}
                      <div className="relative">
                        <label className="text-xs text-gray-400 block mb-1.5 font-medium">Full Name *</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C69C6D]" />
                          <input
                            type="text"
                            required
                            placeholder="e.g. Zain-ul-Abideen"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white focus:outline-none focus:border-[#C69C6D] placeholder-gray-500"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="relative">
                        <label className="text-xs text-gray-400 block mb-1.5 font-medium">WhatsApp / Phone *</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C69C6D]" />
                          <input
                            type="tel"
                            required
                            placeholder="e.g. +92 313 7376793"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white focus:outline-none focus:border-[#C69C6D] placeholder-gray-500"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div className="relative">
                        <label className="text-xs text-gray-400 block mb-1.5 font-medium">Email Address (Optional)</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C69C6D]" />
                          <input
                            type="email"
                            placeholder="e.g. zaibu760@gmail.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white focus:outline-none focus:border-[#C69C6D] placeholder-gray-500"
                          />
                        </div>
                      </div>

                      {/* Guests number */}
                      <div className="relative">
                        <label className="text-xs text-gray-400 block mb-1.5 font-medium">Number of Guests *</label>
                        <div className="relative">
                          <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C69C6D]" />
                          <select
                            value={formData.guests}
                            onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white focus:outline-none focus:border-[#C69C6D]"
                          >
                            <option value={1}>1 Person</option>
                            <option value={2}>2 Guests (Standard)</option>
                            <option value={3}>3 Guests</option>
                            <option value={4}>4 Guests (Family Table)</option>
                            <option value={6}>6 Guests (Premium Sofa)</option>
                            <option value={10}>10+ Guests (Event Lounge)</option>
                          </select>
                        </div>
                      </div>

                      {/* Date */}
                      <div className="relative">
                        <label className="text-xs text-gray-400 block mb-1.5 font-medium">Reservation Date *</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C69C6D]" />
                          <input
                            type="date"
                            required
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white focus:outline-none focus:border-[#C69C6D]"
                          />
                        </div>
                      </div>

                      {/* Time */}
                      <div className="relative">
                        <label className="text-xs text-gray-400 block mb-1.5 font-medium">Reservation Time *</label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C69C6D]" />
                          <input
                            type="time"
                            required
                            value={formData.time}
                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2.5 pl-10 pr-3 text-xs text-white focus:outline-none focus:border-[#C69C6D]"
                          />
                        </div>
                      </div>

                    </div>

                    {/* Special Request */}
                    <div>
                      <label className="text-xs text-gray-400 block mb-1.5 font-medium">Special Requests (Optional)</label>
                      <textarea
                        rows={3}
                        placeholder="e.g. I need balloons for a birthday, child chairs, quiet workspace, or window view table..."
                        value={formData.specialRequest}
                        onChange={(e) => setFormData({ ...formData, specialRequest: e.target.value })}
                        className="w-full bg-[#111111] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-[#C69C6D]"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] hover:from-[#C69C6D] hover:to-[#6F4E37] text-white font-bold text-sm rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <ClipboardList className="w-5 h-5" />
                          <span>Reserve My Bliss Table</span>
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                /* Ticket Receipt view */
                <motion.div
                  key="ticket-block"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-[#1E1E1E] border-2 border-[#D4AF37]/40 p-8 rounded-3xl shadow-2xl relative text-center space-y-6"
                >
                  <div className="w-16 h-16 bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37] rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <Check className="w-8 h-8" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl font-bold text-white">Reservation Submitted!</h3>
                    <p className="text-xs text-gray-400">
                      We have generated your premium bliss table pass ticket.
                    </p>
                  </div>

                  {/* Real visual receipt layout */}
                  {ticket && (
                    <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 text-left space-y-4 font-mono text-xs relative overflow-hidden">
                      {/* Ticket side cutouts */}
                      <div className="absolute left-[-8px] top-1/2 -translate-y-1/2 w-4 h-4 bg-[#1E1E1E] rounded-full" />
                      <div className="absolute right-[-8px] top-1/2 -translate-y-1/2 w-4 h-4 bg-[#1E1E1E] rounded-full" />

                      <div className="flex justify-between items-center border-b border-dashed border-white/10 pb-3">
                        <span className="text-[#C69C6D] font-bold tracking-widest text-sm">CAFE BLISS PASS</span>
                        <span className="text-gray-500">{ticket.id}</span>
                      </div>

                      <div className="space-y-2 text-gray-300">
                        <div className="flex justify-between">
                          <span>Guest:</span>
                          <span className="text-white font-bold font-sans">{ticket.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Phone:</span>
                          <span className="text-white font-sans">{ticket.phone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Guests Count:</span>
                          <span className="text-[#D4AF37] font-bold">{ticket.guests} Seats</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Date & Time:</span>
                          <span className="text-white font-sans">{ticket.date} @ {ticket.time}</span>
                        </div>
                        {ticket.specialRequest && (
                          <div className="border-t border-dashed border-white/10 pt-2 text-[10px] text-gray-400">
                            <strong>Note:</strong> "{ticket.specialRequest}"
                          </div>
                        )}
                      </div>

                      <div className="border-t border-dashed border-white/10 pt-3 text-center text-[10px] text-gray-500 font-sans">
                        📧 An email & SMS confirmation placeholder has been created. Staff will call you shortly to confirm.
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setTicket(null);
                    }}
                    className="px-6 py-2.5 bg-white/5 hover:bg-[#6F4E37] hover:text-white rounded-xl text-xs text-gray-300 border border-white/10 transition-colors cursor-pointer"
                  >
                    Make Another Booking
                  </button>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
