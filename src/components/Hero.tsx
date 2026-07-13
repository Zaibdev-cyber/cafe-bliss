/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDown, Calendar, Coffee, Sparkles } from 'lucide-react';

interface HeroProps {
  onScrollToSection: (id: string) => void;
}

const HERO_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=1600',
    title: 'Aroma & Gold Dust Lattes',
    tag: 'Premium Roasted Coffee'
  },
  {
    url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1600',
    title: 'Artisan Bliss Wood-Fired Pizza',
    tag: 'Melted Cheese & Gourmet Toppings'
  },
  {
    url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1600',
    title: 'Prime Black Angus Ribeye Steak',
    tag: 'Sizzling Sensation & Hand-Cut Cuts'
  },
  {
    url: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1600',
    title: 'Cherished Family Dinners',
    tag: 'Luxurious Comfort & Warm Ambience'
  }
];

export default function Hero({ onScrollToSection }: HeroProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [subheadingIdx, setSubheadingIdx] = useState(0);
  
  const SUBHEADINGS = [
    'Fresh Culinary Delights',
    'Award-Winning Premium Coffee',
    'Gourmet Sizzling Pizza & Burgers',
    'Elegant & Cosy Family Ambience'
  ];

  useEffect(() => {
    // Cycle background images
    const imageInterval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);

    // Cycle subheadings
    const textInterval = setInterval(() => {
      setSubheadingIdx((prev) => (prev + 1) % SUBHEADINGS.length);
    }, 2500);

    return () => {
      clearInterval(imageInterval);
      clearInterval(textInterval);
    };
  }, []);

  return (
    <section 
      id="home" 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Slideshow with crossfade transition */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.55, scale: 1.02 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full"
          >
            <img 
              src={HERO_IMAGES[currentIdx].url} 
              alt={HERO_IMAGES[currentIdx].title} 
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
        
        {/* Dynamic Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-black/40 to-black/60 z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#111111_95%)] opacity-80 z-10" />
      </div>

      {/* Floating Sparkles in Background */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute top-[25%] left-[15%] animate-pulse text-[#D4AF37] opacity-60">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="absolute bottom-[30%] right-[12%] animate-pulse text-[#C69C6D] opacity-40">
          <Coffee className="w-8 h-8" />
        </div>
      </div>

      {/* Content Center */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 text-center">
        {/* Top welcome bubble */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#C69C6D] font-medium tracking-widest uppercase mb-8 backdrop-blur-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Minchinabad’s Most Luxurious Food Destination</span>
        </motion.div>

        {/* Large Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.1] mb-6"
        >
          Experience the <br />
          <span className="bg-gradient-to-r from-[#D4AF37] via-[#C69C6D] to-white bg-clip-text text-transparent">
            Taste of Bliss
          </span>
        </motion.h1>

        {/* Dynamic Rotating Subheading */}
        <div className="h-8 mb-12 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={subheadingIdx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="text-lg sm:text-2xl text-gray-300 font-sans tracking-wide font-light flex items-center space-x-2"
            >
              <span>{SUBHEADINGS[subheadingIdx]}</span>
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Responsive Dual Action Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          {/* Menu Button */}
          <button
            onClick={() => onScrollToSection('menu')}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] hover:from-[#C69C6D] hover:to-[#6F4E37] text-white font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-1 gold-glow hover:shadow-[#D4AF37]/35 cursor-pointer flex items-center justify-center space-x-2"
          >
            <span>Explore Menu</span>
          </button>

          {/* Booking Button */}
          <button
            onClick={() => onScrollToSection('reservations')}
            className="w-full sm:w-auto px-8 py-4 bg-[#111111]/80 hover:bg-[#1E1E1E]/90 border border-[#C69C6D]/50 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] font-semibold rounded-full shadow-md transition-all duration-300 transform hover:-translate-y-1 backdrop-blur-sm cursor-pointer flex items-center justify-center space-x-2"
          >
            <Calendar className="w-4 h-4 text-[#D4AF37]" />
            <span>Book A Table</span>
          </button>
        </motion.div>

        {/* Ambient status footer overlay in hero */}
        <div className="absolute right-6 bottom-16 hidden md:block text-right pointer-events-none text-[10px] uppercase tracking-widest text-[#C69C6D]/70 font-serif">
           
        </div>
      </div>

      {/* Elegant Scrolling Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
        <motion.span 
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-[10px] text-gray-500 uppercase tracking-widest mb-2 font-mono"
        >
          Scroll to explore
        </motion.span>
        <motion.button
          onClick={() => onScrollToSection('about')}
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="p-2.5 rounded-full border border-[#C69C6D]/30 bg-black/40 text-[#C69C6D] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors focus:outline-none cursor-pointer"
          aria-label="Scroll down to About Section"
        >
          <ArrowDown className="w-4 h-4" />
        </motion.button>
      </div>
    </section>
  );
}
