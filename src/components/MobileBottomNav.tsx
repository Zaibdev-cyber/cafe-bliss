/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Phone, Calendar, MessageCircleCode, User, Coffee } from 'lucide-react';

interface MobileBottomNavProps {
  onScrollToSection: (id: string) => void;
  onOpenAdmin: () => void;
}

export default function MobileBottomNav({ onScrollToSection, onOpenAdmin }: MobileBottomNavProps) {
  return (
    <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40">
      
      {/* Premium rounded glassmorphism dock */}
      <div className="bg-black/85 backdrop-blur-md border border-[#C69C6D]/30 py-3 px-6 rounded-2xl flex items-center justify-between shadow-2xl">
        
        {/* Navigation Link: Menu */}
        <button
          onClick={() => onScrollToSection('menu')}
          className="flex flex-col items-center justify-center space-y-1 text-gray-400 hover:text-[#D4AF37] focus:outline-none transition-colors cursor-pointer"
          aria-label="View Menu"
        >
          <Coffee className="w-5 h-5 text-[#C69C6D]" />
          <span className="text-[9px] uppercase tracking-wider font-semibold font-mono">Menu</span>
        </button>

        {/* Quick Contact: Call Now */}
        <a
          href="tel:+923137376793"
          className="flex flex-col items-center justify-center space-y-1 text-gray-400 hover:text-blue-500 focus:outline-none transition-colors"
          aria-label="Call Cafe Bliss"
        >
          <Phone className="w-5 h-5 text-[#C69C6D]" />
          <span className="text-[9px] uppercase tracking-wider font-semibold font-mono font-sans">Call</span>
        </a>

        {/* Center Prime Call-to-Action: Reserve Table */}
        <button
          onClick={() => onScrollToSection('reservations')}
          className="p-3.5 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] text-white rounded-full shadow-lg transform -translate-y-6 border-2 border-black focus:outline-none transition-transform active:scale-95 cursor-pointer flex items-center justify-center"
          aria-label="Reserve Table"
        >
          <Calendar className="w-5 h-5 text-white animate-pulse" />
        </button>

        {/* Quick Contact: WhatsApp Chat */}
        <a
          href="https://wa.me/923137376793"
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center space-y-1 text-gray-400 hover:text-green-500 focus:outline-none transition-colors"
          aria-label="Chat with Cafe Bliss on WhatsApp"
        >
          <MessageCircleCode className="w-5 h-5 text-green-500" />
          <span className="text-[9px] uppercase tracking-wider font-semibold font-mono">WhatsApp</span>
        </a>

        {/* Admin Dashboard Access */}
        <button
          onClick={onOpenAdmin}
          className="flex flex-col items-center justify-center space-y-1 text-gray-400 hover:text-[#D4AF37] focus:outline-none transition-colors cursor-pointer"
          aria-label="Staff Portal"
        >
          <User className="w-5 h-5 text-[#C69C6D]" />
          <span className="text-[9px] uppercase tracking-wider font-semibold font-mono">Staff</span>
        </button>

      </div>

    </div>
  );
}
