/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Coffee, Facebook, Instagram, Phone, MessageSquare, Heart, Shield, FileText, Send, CheckCircle } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (id: string) => void;
  onOpenAdmin: () => void;
}

export default function Footer({ onScrollToSection, onOpenAdmin }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Simulate successful luxury email capture
    setTimeout(() => {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }, 800);
  };

  return (
    <footer className="bg-[#0B0B0B] border-t border-white/5 pt-20 pb-12 relative overflow-hidden">
      
      {/* Footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Column 1: Brand details */}
        <div className="space-y-6">
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); onScrollToSection('home'); }}
            className="flex items-center space-x-2 focus:outline-none"
            aria-label="Cafe Bliss Home"
          >
            <div className="p-2.5 bg-[#6F4E37] rounded-xl text-white">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight bg-gradient-to-r from-white via-[#C69C6D] to-[#D4AF37] bg-clip-text text-transparent">
                Cafe Bliss
              </span>
              <span className="block text-[9px] uppercase tracking-widest text-[#C69C6D] -mt-1">
                Minchinabad
              </span>
            </div>
          </a>

          <p className="text-gray-400 text-xs leading-relaxed">
            Every bite brings absolute bliss. Indulge in premium-grade artisan coffee blends, wood-fired-style pizzas, flame-grilled burgers, and custom chocolate desserts crafted lovingly in Minchinabad, Pakistan.
          </p>

          {/* Social Icons */}
          <div className="flex items-center space-x-3.5">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37] hover:bg-black/30 transition-all cursor-pointer"
              aria-label="Visit Cafe Bliss on Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-[#D4AF37] hover:border-[#D4AF37] hover:bg-black/30 transition-all cursor-pointer"
              aria-label="Visit Cafe Bliss on Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <a 
              href="https://wa.me/923137376793" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-green-500 hover:border-green-500 hover:bg-black/30 transition-all cursor-pointer"
              aria-label="Chat with Cafe Bliss on WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>

            <a 
              href="tel:+923137376793" 
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-blue-500 hover:border-blue-500 hover:bg-black/30 transition-all cursor-pointer"
              aria-label="Call Cafe Bliss Customer Service"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-6">
          <h4 className="font-serif text-white font-bold text-sm uppercase tracking-widest border-l-2 border-[#C69C6D] pl-3">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-xs text-gray-400">
            {['home', 'menu', 'about', 'gallery', 'reviews', 'reservations', 'contact'].map((section) => (
              <li key={section}>
                <button
                  onClick={() => onScrollToSection(section)}
                  className="hover:text-[#D4AF37] transition-colors focus:outline-none uppercase tracking-wider text-[11px] cursor-pointer"
                >
                  {section}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={onOpenAdmin}
                className="hover:text-[#D4AF37] text-gray-500 transition-colors focus:outline-none uppercase tracking-wider text-[11px] font-semibold cursor-pointer"
              >
                🔒 Staff Portal
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Details & Opening Hours */}
        <div className="space-y-6">
          <h4 className="font-serif text-white font-bold text-sm uppercase tracking-widest border-l-2 border-[#C69C6D] pl-3">
            Information
          </h4>
          <div className="space-y-4 text-xs text-gray-400 leading-relaxed">
            <div>
              <strong className="block text-white text-xs uppercase tracking-wider mb-1">Our Location</strong>
              <span>Adjacent to KIPS College, Minchinabad, Punjab 62230, Pakistan</span>
            </div>

            <div>
              <strong className="block text-white text-xs uppercase tracking-wider mb-1">Opening Hours</strong>
              <span>Daily: 10:00 AM – 12:00 AM (Midnight)</span>
              <span className="block text-[10px] text-[#C69C6D] mt-0.5">Dine-In & Takeaway Available</span>
            </div>

            <div>
              <strong className="block text-white text-xs uppercase tracking-wider mb-1">Direct Call Support</strong>
              <a href="tel:+923137376793" className="hover:text-[#D4AF37] text-white font-bold font-sans">
                +92 313 7376793
              </a>
            </div>
          </div>
        </div>

        {/* Column 4: Newsletter Box */}
        <div className="space-y-6">
          <h4 className="font-serif text-white font-bold text-sm uppercase tracking-widest border-l-2 border-[#C69C6D] pl-3">
            Newsletter
          </h4>
          <p className="text-gray-400 text-xs leading-relaxed">
            Subscribe to receive sweet discount codes, midnight deals, and alerts about special desserts.
          </p>

          <div className="relative">
            {subscribed ? (
              <div className="flex items-center space-x-2 text-xs text-[#D4AF37] bg-white/5 border border-[#D4AF37]/30 p-3.5 rounded-xl animate-fade-in">
                <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
                <span>Subscribed! Check your email shortly.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl py-3 pl-4 pr-12 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#C69C6D]"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-[#6F4E37] text-white rounded-lg hover:bg-[#C69C6D] transition-colors cursor-pointer flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Sub-footer copyright section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 text-center font-mono select-none">
        <div>
          © 2026 Cafe Bliss Minchinabad. All Rights Reserved.
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="hover:text-white transition-colors flex items-center space-x-1">
            <Shield className="w-3.5 h-3.5" />
            <span>Privacy Policy</span>
          </button>
          
          <span>•</span>
          
          <button className="hover:text-white transition-colors flex items-center space-x-1">
            <FileText className="w-3.5 h-3.5" />
            <span>Terms of Service</span>
          </button>
        </div>

        <div className="flex items-center space-x-1 text-[11px]">
          <span>Handcrafted with</span>
          <Heart className="w-3.5 h-3.5 text-red-600 fill-current" />
          <span>in Pakistan</span>
        </div>
      </div>

    </footer>
  );
}
