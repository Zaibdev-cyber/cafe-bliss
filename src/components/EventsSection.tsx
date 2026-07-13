/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Gift, Sparkles, Star, PartyPopper, ArrowUpRight } from 'lucide-react';
import { EventItem } from '../types';
import { StorageService } from '../lib/storage';

export default function EventsSection() {
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    const loadEvents = () => {
      setEvents(StorageService.getEvents());
    };
    loadEvents();
    window.addEventListener('events_updated', loadEvents);
    return () => window.removeEventListener('events_updated', loadEvents);
  }, []);

  const handleBookEvent = () => {
    const el = document.getElementById('reservations');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Dynamic light glows */}
      <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] rounded-full bg-[#6F4E37]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block mb-3 font-mono">
            EXCLUSIVE MEMORIES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Private Events & Gatherings
          </h2>
          <p className="text-gray-400 text-sm">
            From elegant, high-energy birthday bashes and corporate brainstorming sessions to comfortable, premium family lunches. Let us curate your special day!
          </p>
          <div className="h-0.5 w-16 bg-[#C69C6D] mx-auto mt-6 rounded-full" />
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((evt, idx) => (
            <motion.div
              key={evt.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative h-[380px] rounded-3xl overflow-hidden border border-white/5 hover:border-[#C69C6D]/40 transition-all duration-300 shadow-2xl flex flex-col justify-end"
            >
              
              {/* Background Cover Image */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={evt.image} 
                  alt={evt.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Vignette Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-85 group-hover:opacity-90 transition-opacity" />
              </div>

              {/* Discount Tag Top Right */}
              {evt.discount && (
                <div className="absolute top-4 right-4 z-10 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] text-white border border-[#D4AF37]/30 py-1.5 px-3.5 rounded-xl text-[10px] font-bold tracking-wide uppercase flex items-center space-x-1.5 shadow-lg">
                  <Gift className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{evt.discount}</span>
                </div>
              )}

              {/* Event Text Content inside overlay */}
              <div className="p-8 relative z-10 space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] text-[#D4AF37] uppercase tracking-widest font-mono font-bold flex items-center space-x-1">
                    <PartyPopper className="w-3.5 h-3.5" />
                    <span>Exclusive Bookings</span>
                  </span>
                  
                  <h3 className="font-serif text-2xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                    {evt.title}
                  </h3>

                  <p className="text-gray-300 text-xs leading-relaxed max-w-xl group-hover:text-gray-200 transition-colors line-clamp-3">
                    {evt.description}
                  </p>
                </div>

                {/* Event Footer Info */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase text-gray-400 block font-mono">Price Range</span>
                    <span className="text-white text-xs font-semibold">
                      {evt.priceRange || 'Custom Planning'}
                    </span>
                  </div>

                  <button
                    onClick={handleBookEvent}
                    className="flex items-center space-x-1.5 text-xs text-[#D4AF37] hover:text-white font-semibold transition-colors focus:outline-none cursor-pointer"
                  >
                    <span>Instant Inquiry</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
