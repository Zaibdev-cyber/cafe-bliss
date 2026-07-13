/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Clock, Compass, ArrowRight, Tag } from 'lucide-react';

export default function FeaturedSpecials() {
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 34, seconds: 56 });

  // Simulate countdown clock for "Limited Time Specials"
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { hours: prev.hours, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset to 6 hours
          return { hours: 6, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const featured = [
    {
      id: 'pizza-1',
      title: 'Crown Bliss Signature Crust Pizza',
      tag: 'Chef Choice',
      price: 'Rs. 2,450',
      oldPrice: 'Rs. 2,800',
      desc: 'Our ultra-premium signature pizza with cheese burst crust pockets, garlic-infused chicken chunks, bell peppers, fresh basil, and secret white creamy crown sauce.',
      img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
      badge: '20% off'
    },
    {
      id: 'steak-1',
      title: 'Truffle-Glazed Prime Angus Ribeye',
      tag: 'Luxury Cut',
      price: 'Rs. 4,950',
      oldPrice: 'Rs. 5,600',
      desc: 'Richly marbled prime black angus ribeye steak, seasoned with hand-harvested sea salt, pan-seared with rosemary and garlic, served with truffle butter and mashed potatoes.',
      img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
      badge: 'Highly Requested'
    },
    {
      id: 'coffee-1',
      title: 'Gold Dust Cafe Latte Royale',
      tag: 'Signature Drink',
      price: 'Rs. 850',
      oldPrice: 'Rs. 1,000',
      desc: 'A luxurious single-estate double espresso shot balanced with smooth steamed oat milk, complete with a beautiful gold-dusted design and a side of hazelnut wafer.',
      img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800',
      badge: 'Edible 24k Gold'
    },
    {
      id: 'dessert-1',
      title: 'Belgian Fondant Chocolate Lava Cake',
      tag: 'Decadent Dessert',
      price: 'Rs. 950',
      oldPrice: 'Rs. 1,200',
      desc: 'Baked to slow perfection with rich dark Callebaut chocolate. Crack open the outer soft crumb to release a warm oozing chocolate core. Served with vanilla gelato.',
      img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800',
      badge: 'Free Gelato scoop'
    }
  ];

  return (
    <section id="specials" className="py-24 bg-[#161616] border-y border-white/5 relative">
      <div className="absolute top-[10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-[#6F4E37]/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Promo Countdown */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block mb-3 font-mono">
              PREMIUM EXPERIENCE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Chef’s Featured Specials
            </h2>
            <p className="text-gray-400 text-sm">
              We present our highly requested, award-winning signature dishes crafted by our executive chefs for an unforgettable sensory journey.
            </p>
          </div>

          {/* Limited Time Offer Timer Box */}
          <div className="bg-[#1E1E1E]/80 border border-[#C69C6D]/30 p-4 rounded-2xl flex items-center space-x-6 shrink-0 backdrop-blur-md gold-glow">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-[#6F4E37]/30 text-[#D4AF37] rounded-xl border border-[#D4AF37]/20">
                <Clock className="w-5 h-5 animate-spin" style={{ animationDuration: '8s' }} />
              </div>
              <div>
                <span className="text-xs text-[#D4AF37] font-semibold block uppercase tracking-wider">Limited Deals</span>
                <span className="text-[10px] text-gray-500 font-mono block">Resets in</span>
              </div>
            </div>

            {/* Countdown elements */}
            <div className="flex space-x-2 text-white font-mono font-bold text-lg select-none">
              <div className="text-center">
                <span className="bg-black/40 px-2 py-1 rounded-lg border border-white/5 block min-w-[34px]">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-gray-500 font-mono">hr</span>
              </div>
              <span className="pt-1 text-[#D4AF37] animate-pulse">:</span>
              <div className="text-center">
                <span className="bg-black/40 px-2 py-1 rounded-lg border border-white/5 block min-w-[34px]">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-gray-500 font-mono">min</span>
              </div>
              <span className="pt-1 text-[#D4AF37] animate-pulse">:</span>
              <div className="text-center">
                <span className="bg-black/40 px-2 py-1 rounded-lg border border-white/5 block min-w-[34px]">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[9px] uppercase tracking-wider text-gray-500 font-mono">sec</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards Grid (Two-column layout with detailed showcase cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {featured.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group bg-[#1E1E1E] rounded-3xl border border-white/5 hover:border-[#C69C6D]/40 transition-all duration-300 overflow-hidden shadow-2xl flex flex-col md:flex-row h-auto md:h-72 gold-glow-hover"
            >
              
              {/* Left Image Column */}
              <div className="w-full md:w-5/12 h-52 md:h-full overflow-hidden relative shrink-0 bg-neutral-900">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                {/* Promo Badge on top */}
                <div className="absolute top-4 left-4 bg-[#6F4E37]/90 text-white backdrop-blur-md border border-[#C69C6D]/30 py-1 px-3 rounded-lg text-[9px] uppercase tracking-widest font-bold font-mono">
                  {item.badge}
                </div>
              </div>

              {/* Right Content Column */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider text-[#C69C6D] font-mono">
                      {item.tag}
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  </div>

                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-3">
                    {item.desc}
                  </p>
                </div>

                {/* Pricing & CTA Row */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-gray-500 line-through text-xs mr-2 font-serif">
                      {item.oldPrice}
                    </span>
                    <span className="text-white text-base font-serif font-bold group-hover:text-[#D4AF37] transition-colors">
                      {item.price}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      const el = document.getElementById('reservations');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="p-2 rounded-full bg-white/5 text-gray-300 hover:bg-[#6F4E37] hover:text-white transition-all transform group-hover:translate-x-1 cursor-pointer border border-white/5 hover:border-[#C69C6D]/40"
                    title="Reserve table and try this special!"
                    aria-label="Book Table Now"
                  >
                    <ArrowRight className="w-4 h-4" />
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
