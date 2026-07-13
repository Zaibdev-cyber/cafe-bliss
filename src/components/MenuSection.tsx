/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Flame, Sparkles, Filter, ChevronRight, SlidersHorizontal, HelpCircle } from 'lucide-react';
import { MenuItem } from '../types';
import { StorageService } from '../lib/storage';

export default function MenuSection() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlySpecials, setOnlySpecials] = useState(false);
  const [sortBy, setSortBy] = useState<'default' | 'priceLow' | 'priceHigh' | 'calories'>('default');

  // Load menu items (from local storage or seed data)
  useEffect(() => {
    const loadMenu = () => {
      const items = StorageService.getMenu();
      setMenuItems(items);
      
      // Extract unique categories and sort them cleanly
      const uniqueCats = ['All', ...Array.from(new Set(items.map(i => i.category)))];
      setCategories(uniqueCats);
    };

    loadMenu();
    
    // Listen for custom event when admin edits menu
    window.addEventListener('menu_updated', loadMenu);
    return () => window.removeEventListener('menu_updated', loadMenu);
  }, []);

  // Filter and sort items
  const filteredItems = menuItems
    .filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSpecials = !onlySpecials || item.isPopular || item.isChefRecommended;
      return matchesCategory && matchesSearch && matchesSpecials;
    })
    .sort((a, b) => {
      if (sortBy === 'priceLow') return a.price - b.price;
      if (sortBy === 'priceHigh') return b.price - a.price;
      if (sortBy === 'calories') return (a.calories || 0) - (b.calories || 0);
      return 0; // default order
    });

  // Render spicy indicator
  const renderSpicy = (level?: number) => {
    if (!level || level === 0) return null;
    return (
      <div className="flex items-center space-x-0.5 text-red-500" title={`Spicy Level: ${level}`}>
        {Array.from({ length: level }).map((_, i) => (
          <Flame key={i} className="w-3.5 h-3.5 fill-current" />
        ))}
      </div>
    );
  };

  return (
    <section id="menu" className="py-24 bg-[#161616] border-t border-white/5 relative">
      {/* Background ambient accents */}
      <div className="absolute top-[30%] left-[-15%] w-[400px] h-[400px] rounded-full bg-[#6F4E37]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] rounded-full bg-[#D4AF37]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block mb-3 font-mono">
            DISCOVER THE FLAVOURS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Explore Our Blessed Menu
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            From sizzling Prime Ribeye steaks and hot cheesy stone-fired pizzas to our signature Gold Dust lattes, explore our masterfully curated treats.
          </p>
          <div className="h-0.5 w-16 bg-[#C69C6D] mx-auto mt-6 rounded-full" />
        </div>

        {/* Controls: Search, Sort and Category pills */}
        <div className="space-y-6 mb-12">
          
          {/* Top Row: Search and Sort controls */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center bg-[#1E1E1E]/50 p-4 rounded-2xl border border-white/5 backdrop-blur-sm shadow-inner">
            
            {/* Search Input */}
            <div className="relative md:col-span-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search food, coffee, steaks, mocktails..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#111111] border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#C69C6D]/80 transition-all focus:ring-1 focus:ring-[#C69C6D]/30"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="relative md:col-span-3 flex items-center">
              <span className="text-xs text-gray-500 font-medium mr-2 shrink-0">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-[#111111] border border-white/10 rounded-xl py-2.5 px-3 text-xs text-gray-300 focus:outline-none focus:border-[#C69C6D] transition-colors"
              >
                <option value="default">Chef’s Default</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="calories">Lowest Calories</option>
              </select>
            </div>

            {/* Chef Specials Toggle */}
            <div className="md:col-span-3 flex items-center justify-end">
              <button
                onClick={() => setOnlySpecials(!onlySpecials)}
                className={`py-2 px-4 rounded-xl border text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                  onlySpecials 
                    ? 'bg-[#6F4E37]/30 border-[#D4AF37] text-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.1)]' 
                    : 'bg-[#111111] border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Chef Specials & Popular</span>
              </button>
            </div>

          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 items-center justify-center py-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-300 transform active:scale-95 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#6F4E37] text-white border border-[#C69C6D]/40 shadow-md scale-105'
                    : 'bg-[#1A1A1A] text-gray-400 border border-white/5 hover:border-gray-800 hover:bg-[#222222] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Dynamic Menu Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group bg-[#1E1E1E]/80 rounded-2xl border border-white/5 hover:border-[#C69C6D]/30 transition-all duration-300 overflow-hidden flex flex-col gold-glow-hover"
              >
                
                {/* Image Section */}
                <div className="h-48 overflow-hidden relative bg-neutral-900 shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  {/* Glass overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Badges Container */}
                  <div className="absolute top-3 left-3 flex flex-col space-y-1.5 z-10">
                    {item.isChefRecommended && (
                      <div className="bg-[#6F4E37]/90 backdrop-blur-md text-white border border-[#C69C6D]/30 text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md flex items-center space-x-1">
                        <Sparkles className="w-2.5 h-2.5 text-[#D4AF37] fill-current" />
                        <span>Chef Rec</span>
                      </div>
                    )}
                    {item.isPopular && (
                      <div className="bg-[#D4AF37] text-black text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md">
                        🔥 Popular
                      </div>
                    )}
                  </div>

                  {/* Category badge right bottom */}
                  <div className="absolute bottom-3 right-3 z-10 bg-black/70 backdrop-blur-sm border border-white/10 px-2 py-0.5 rounded text-[10px] text-gray-400">
                    {item.category}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  
                  {/* Title and stats */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-start space-x-2">
                      <h3 className="text-white font-serif text-base font-semibold group-hover:text-[#D4AF37] transition-colors leading-tight">
                        {item.name}
                      </h3>
                      {renderSpicy(item.spicyLevel)}
                    </div>
                    
                    <p className="text-gray-400 text-xs line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Price and Calories footer */}
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase text-gray-500 block font-mono">Price</span>
                      <span className="text-[#D4AF37] text-base font-serif font-bold">
                        Rs. {item.price.toLocaleString()}
                      </span>
                    </div>

                    {item.calories ? (
                      <div className="text-right">
                        <span className="text-[10px] uppercase text-gray-500 block font-mono">Calories</span>
                        <span className="text-gray-400 text-xs font-medium">
                          {item.calories} kcal
                        </span>
                      </div>
                    ) : (
                      <div className="text-right">
                        <span className="text-[10px] uppercase text-gray-500 block font-mono">Prep Time</span>
                        <span className="text-gray-400 text-xs font-medium">Freshly Cooked</span>
                      </div>
                    )}
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>

          {/* No results placeholder */}
          {filteredItems.length === 0 && (
            <div className="col-span-full py-16 text-center space-y-4">
              <HelpCircle className="w-12 h-12 text-[#C69C6D] mx-auto opacity-40" />
              <h3 className="text-white font-serif text-lg font-medium">No items matched your filters</h3>
              <p className="text-gray-400 text-sm max-w-md mx-auto">
                Try clearing your search query or choosing another category like Pizza, BBQ, or Hot Coffee!
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setOnlySpecials(false);
                }}
                className="mt-2 text-xs font-semibold text-[#D4AF37] underline underline-offset-4 hover:text-white transition-colors cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          )}
        </motion.div>

      </div>
    </section>
  );
}
