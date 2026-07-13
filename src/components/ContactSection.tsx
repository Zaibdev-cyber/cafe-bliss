/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle, MessageSquare } from 'lucide-react';
import { StorageService } from '../lib/storage';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;

    setLoading(true);

    setTimeout(() => {
      const messages = StorageService.getMessages();
      const newMsg = {
        id: `msg-${Date.now()}`,
        name: formData.name,
        email: formData.email || 'anonymous@guest.com',
        phone: formData.phone || 'N/A',
        message: formData.message,
        date: new Date().toISOString().split('T')[0],
        isRead: false
      };

      StorageService.saveMessages([newMsg, ...messages]);

      // Trigger custom event for admin pane sync
      window.dispatchEvent(new Event('messages_updated'));

      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });

      setTimeout(() => setSubmitted(false), 3000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-[#161616] border-t border-white/5 relative overflow-hidden">
      {/* Decorative ambient color */}
      <div className="absolute bottom-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#6F4E37]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block mb-3 font-mono">
            GET IN TOUCH
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Contact & Directions
          </h2>
          <p className="text-gray-400 text-sm">
            Have questions about group bookings, special discounts, or catering? Drop us a line or visit us adjacent to KIPS College.
          </p>
          <div className="h-0.5 w-16 bg-[#C69C6D] mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Contact Details & Quick Maps */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-white">Cafe Bliss Minchinabad</h3>
              
              <div className="space-y-4">
                {/* Location */}
                <div className="flex items-start space-x-3.5 text-xs text-gray-300">
                  <div className="p-2.5 bg-[#6F4E37]/30 text-[#D4AF37] border border-[#D4AF37]/20 rounded-xl">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-white text-sm">Our Location</strong>
                    <span>Adjacent to KIPS College, Minchinabad, Punjab 62230, Pakistan</span>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start space-x-3.5 text-xs text-gray-300">
                  <div className="p-2.5 bg-[#6F4E37]/30 text-[#C69C6D] border border-[#C69C6D]/20 rounded-xl">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-white text-sm">Contact Number</strong>
                    <a href="tel:+923137376793" className="hover:text-[#D4AF37] hover:underline font-bold transition-all">
                      +92 313 7376793
                    </a>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start space-x-3.5 text-xs text-gray-300">
                  <div className="p-2.5 bg-[#6F4E37]/30 text-[#D4AF37] border border-[#D4AF37]/20 rounded-xl">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="block text-white text-sm">Opening Hours</strong>
                    <span>Daily: 10:00 AM – 12:00 AM (Midnight)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Interactive Map with Directions Button */}
            <div className="bg-[#1E1E1E] border border-white/5 p-4 rounded-3xl space-y-4 shadow-xl">
              <div className="h-44 w-full rounded-2xl overflow-hidden relative border border-white/10 group">
                {/* Static Maps visual backup with golden coordinates */}
                <div className="absolute inset-0 bg-neutral-950 flex flex-col items-center justify-center p-4 text-center">
                  {/* Subtle map pattern */}
                  <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px]" />
                  
                  <div className="z-10 p-2.5 bg-[#6F4E37]/80 rounded-full border border-[#D4AF37]/40 text-white mb-2 animate-bounce">
                    <MapPin className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <span className="z-10 text-white font-serif text-sm font-bold">Cafe Bliss Minchinabad</span>
                  <span className="z-10 text-gray-500 text-[10px] uppercase tracking-wider mt-0.5">30.1634° N, 73.5678° E</span>
                </div>
                {/* Overlay details */}
                <div className="absolute bottom-3 left-3 z-10 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-lg border border-white/10 text-[9px] text-[#D4AF37] font-semibold tracking-wider font-mono">
                  Adjacent to KIPS College
                </div>
              </div>

              <div className="flex gap-2">
                <a
                  href="https://maps.google.com/?q=Cafe+Bliss+Minchinabad+KIPS+College"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] hover:from-[#C69C6D] hover:to-[#6F4E37] text-white text-center font-semibold text-xs rounded-xl shadow-md transition-all flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <span>Google Directions</span>
                </a>
                <a
                  href="tel:+923137376793"
                  className="px-4 py-2.5 bg-[#111111] hover:bg-[#1A1A1A] text-[#D4AF37] text-xs font-semibold rounded-xl border border-[#C69C6D]/40 text-center transition-colors flex items-center justify-center"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Column 2: Modern Contact Form */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="bg-[#1E1E1E] border border-[#C69C6D]/20 p-8 rounded-3xl shadow-2xl flex-1 flex flex-col justify-between space-y-6 relative gold-glow">
              
              <div className="space-y-2 border-b border-white/5 pb-4">
                <h3 className="font-serif text-xl font-bold text-white flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5 text-[#D4AF37]" />
                  <span>Send Us A Direct Message</span>
                </h3>
                <p className="text-gray-400 text-xs">
                  We reply instantly to your inquiries, suggestions, and feedback.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="msg-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-16 text-center space-y-3"
                  >
                    <CheckCircle className="w-12 h-12 text-[#D4AF37] mx-auto animate-bounce" />
                    <h4 className="text-white text-base font-bold font-serif">Message Sent Successfully!</h4>
                    <p className="text-gray-400 text-xs">
                      Thank you! Our customer experience desk will review your submission and contact you shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleMessageSubmit} className="space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name */}
                        <div>
                          <label className="text-xs text-gray-400 block mb-1.5 font-medium">Your Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Hammad Ch"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#C69C6D] placeholder-gray-500"
                          />
                        </div>

                        {/* Email */}
                        <div>
                          <label className="text-xs text-gray-400 block mb-1.5 font-medium">Your Email Address</label>
                          <input
                            type="email"
                            placeholder="e.g. hammad@domain.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#C69C6D] placeholder-gray-500"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="text-xs text-gray-400 block mb-1.5 font-medium">WhatsApp / Phone Number</label>
                        <input
                          type="tel"
                          placeholder="e.g. +92 313 7376793"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-[#111111] border border-white/10 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#C69C6D] placeholder-gray-500"
                        />
                      </div>

                      {/* Message Box */}
                      <div>
                        <label className="text-xs text-gray-400 block mb-1.5 font-medium">Your Detailed Message *</label>
                        <textarea
                          required
                          rows={4}
                          placeholder="What can we help you with? (Event menus, private lounge rental, menu availability, catering plans...)"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full bg-[#111111] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-[#C69C6D] placeholder-gray-500"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3.5 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] hover:from-[#C69C6D] hover:to-[#6F4E37] text-white font-bold text-sm rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50 mt-4"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Blissful Inquiry</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
