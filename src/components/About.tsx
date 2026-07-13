/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { Check, Star, Users, Utensils, Award, Clock } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  // Custom simple count up hook/state
  const [counts, setCounts] = useState({ customers: 0, orders: 0, items: 0, years: 0 });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 50;
      const stepTime = duration / steps;
      let step = 0;

      const timer = setInterval(() => {
        step++;
        setCounts({
          customers: Math.floor((12800 / steps) * step),
          orders: Math.floor((450 / steps) * step),
          items: Math.floor((75 / steps) * step),
          years: Math.min(5, Math.ceil((5 / steps) * step))
        });

        if (step >= steps) {
          setCounts({ customers: 12800, orders: 450, items: 75, years: 5 });
          clearInterval(timer);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView]);

  const highlights = [
    { title: 'Professional & Courteous Staff', desc: 'Trained chefs and hostesses ensuring gold-standard hospitality.' },
    { title: 'Comfortable Luxury Sitting Area', desc: 'Plush couches, elegant lights, and air-conditioned cozy lounges.' },
    { title: 'Premium Organic Ingredients', desc: '100% fresh meat, premium mozzarella, and freshly imported coffee beans.' },
    { title: 'Uncompromising Signature Taste', desc: 'Every single plate is crafted to spark joy and pure culinary bliss.' },
    { title: 'Affordable International Luxury', desc: 'Experience 5-star quality and plating at budget-friendly prices.' }
  ];

  return (
    <section 
      id="about" 
      className="py-24 relative overflow-hidden bg-[#111111]"
      ref={ref}
    >
      {/* Decorative ambient background blur */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-[#6F4E37]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[300px] h-[300px] rounded-full bg-[#D4AF37]/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block mb-3 font-mono"
          >
            OUR STORIES & VALUES
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6"
          >
            The Epicentre of Premium Taste <br />
            <span className="text-[#C69C6D]">In Minchinabad</span>
          </motion.h2>
          <div className="h-0.5 w-24 bg-[#C69C6D] mx-auto rounded-full" />
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Column 1: Storytelling and Highlight List */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Cafe Bliss is one of Minchinabad’s most beloved premium culinary spots, adjacent to KIPS College. We offer an exquisite variety of hand-crafted woodfired pizza, juicy burgers, premium certified steaks, premium roasted coffee blends, custom milkshakes, mocktails, and luxurious sweet desserts. 
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Whether you are holding a serious corporate meeting, throwing an energetic birthday party, having a family weekend dinner, or studying with classmates from KIPS, our dual-floor lounges offer the perfect air-conditioned and comfortable environment coupled with warm hospitality.
              </p>
            </div>

            {/* List */}
            <div className="space-y-4">
              {highlights.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start space-x-3.5 group"
                >
                  <div className="mt-1 p-1 bg-[#6F4E37]/30 text-[#D4AF37] border border-[#D4AF37]/20 rounded-lg group-hover:bg-[#6F4E37] transition-all">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm tracking-wide group-hover:text-[#D4AF37] transition-colors">{item.title}</h4>
                    <p className="text-gray-400 text-xs mt-0.5">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Column 2: Gorgeous Bento Grid Mockups & Counters */}
          <div className="space-y-12">
            
            {/* Visual Bento Image Grid */}
            <div className="grid grid-cols-12 gap-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="col-span-8 h-[240px] rounded-3xl overflow-hidden shadow-2xl relative border border-white/5 group"
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300 z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600" 
                  alt="Cafe Bliss Interior Lounges"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 z-20 bg-black/70 backdrop-blur-md border border-white/10 py-1.5 px-3 rounded-xl text-[11px] text-[#D4AF37] font-semibold tracking-widest uppercase">
                  Cozy Lounge View
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="col-span-4 h-[240px] rounded-3xl overflow-hidden shadow-2xl relative border border-white/5 group"
              >
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300 z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600" 
                  alt="Artisanal Espresso"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 z-20 bg-[#6F4E37]/95 text-white p-2 rounded-xl">
                  <Star className="w-4 h-4 fill-current text-[#D4AF37]" />
                </div>
              </motion.div>
            </div>

            {/* Counters Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 bg-[#1E1E1E]/40 border border-[#C69C6D]/15 p-8 rounded-3xl backdrop-blur-md">
              
              {/* Counter 1 */}
              <div className="text-center space-y-1">
                <div className="flex items-center justify-center space-x-1 text-[#D4AF37]">
                  <Users className="w-4 h-4" />
                </div>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                  {counts.customers.toLocaleString()}+
                </div>
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-mono">
                  Happy Clients
                </div>
              </div>

              {/* Counter 2 */}
              <div className="text-center space-y-1">
                <div className="flex items-center justify-center space-x-1 text-[#C69C6D]">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                  {counts.orders}+
                </div>
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-mono">
                  Daily Orders
                </div>
              </div>

              {/* Counter 3 */}
              <div className="text-center space-y-1">
                <div className="flex items-center justify-center space-x-1 text-[#D4AF37]">
                  <Utensils className="w-4 h-4" />
                </div>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                  {counts.items}+
                </div>
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-mono">
                  Menu Items
                </div>
              </div>

              {/* Counter 4 */}
              <div className="text-center space-y-1">
                <div className="flex items-center justify-center space-x-1 text-[#C69C6D]">
                  <Award className="w-4 h-4" />
                </div>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                  {counts.years}+
                </div>
                <div className="text-[10px] uppercase tracking-widest text-gray-400 font-mono">
                  Years Serving
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
