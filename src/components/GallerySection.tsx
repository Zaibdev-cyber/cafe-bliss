/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Eye, Sparkles } from 'lucide-react';
import { GalleryItem } from '../types';
import { StorageService } from '../lib/storage';

export default function GallerySection() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Load gallery items
  useEffect(() => {
    const loadGallery = () => {
      const stored = StorageService.getGallery();
      setItems(stored);
      
      const cats = ['All', ...Array.from(new Set(stored.map(item => item.category)))];
      setCategories(cats);
    };

    loadGallery();
    window.addEventListener('gallery_updated', loadGallery);
    return () => window.removeEventListener('gallery_updated', loadGallery);
  }, []);

  const filteredItems = items.filter(
    item => selectedCategory === 'All' || item.category === selectedCategory
  );

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#111111] relative overflow-hidden">
      {/* Soft background glow */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#6F4E37]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block mb-3 font-mono">
            A VISUAL FEAST
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Our Aesthetic Gallery
          </h2>
          <p className="text-gray-400 text-sm">
            Take a visual tour through our luxury seating, handcrafted cups of coffee, sizzling hot stone pizzas, and sweet celebration cakes.
          </p>
          <div className="h-0.5 w-16 bg-[#C69C6D] mx-auto mt-6 rounded-full" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 transform active:scale-95 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#6F4E37] text-white border border-[#C69C6D]/40 shadow-lg'
                  : 'bg-[#1A1A1A] text-gray-400 border border-white/5 hover:bg-[#222222] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Layout with animated entry */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxIndex(idx)}
                className="group relative h-72 rounded-2xl overflow-hidden border border-white/5 hover:border-[#C69C6D]/50 transition-all duration-300 shadow-xl cursor-pointer"
              >
                {/* Image */}
                <img 
                  src={item.url} 
                  alt={item.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />

                {/* Ambient Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

                {/* Hover details */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-right">
                    <span className="bg-[#6F4E37] text-white border border-[#C69C6D]/30 text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md inline-flex items-center space-x-1">
                      <Sparkles className="w-2.5 h-2.5 text-[#D4AF37] fill-current" />
                      <span>{item.category}</span>
                    </span>
                  </div>

                  <div className="flex items-end justify-between">
                    <div>
                      <h4 className="font-serif text-white text-base font-semibold tracking-wide">
                        {item.title}
                      </h4>
                      <p className="text-gray-400 text-[11px] uppercase tracking-widest font-mono mt-0.5">
                        Cafe Bliss
                      </p>
                    </div>

                    <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md border border-white/20 text-white transform translate-y-2 group-hover:translate-y-0 transition-all">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 text-white/75 hover:text-white bg-white/5 hover:bg-white/10 rounded-full border border-white/10 focus:outline-none cursor-pointer z-55 transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Nav Button */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 p-3 text-white/75 hover:text-white bg-white/5 hover:bg-white/10 rounded-full border border-white/10 focus:outline-none cursor-pointer z-55 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[80vh] w-full flex flex-col items-center"
            >
              <img 
                src={filteredItems[lightboxIndex].url} 
                alt={filteredItems[lightboxIndex].title} 
                className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl border border-white/10"
                referrerPolicy="no-referrer"
              />
              
              {/* Image Info Title */}
              <div className="mt-4 text-center">
                <span className="text-[10px] text-[#D4AF37] uppercase tracking-widest font-mono font-bold block mb-1">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h3 className="font-serif text-white text-lg font-bold">
                  {filteredItems[lightboxIndex].title}
                </h3>
              </div>
            </motion.div>

            {/* Right Nav Button */}
            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 p-3 text-white/75 hover:text-white bg-white/5 hover:bg-white/10 rounded-full border border-white/10 focus:outline-none cursor-pointer z-55 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
