/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Menu as MenuIcon, X, User, Phone, MessageSquare } from 'lucide-react';

interface NavbarProps {
  onOpenAdmin: () => void;
  amberMode: boolean;
  setAmberMode: (v: boolean) => void;
}

export default function Navbar({ onOpenAdmin, amberMode, setAmberMode }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'menu', 'about', 'gallery', 'reviews', 'reservations', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'Menu', id: 'menu' },
    { label: 'About', id: 'about' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Reviews', id: 'reviews' },
    { label: 'Reservations', id: 'reservations' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <header 
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#111111]/90 backdrop-blur-md border-b border-white/10 shadow-lg py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => { e.preventDefault(); scrollTo('home'); }}
            className="flex items-center space-x-2 group focus:outline-none"
            aria-label="Cafe Bliss Home"
          >
            <div className="w-10 h-10 bg-[#6F4E37] rounded-full flex items-center justify-center text-[#D4AF37] font-bold border border-[#D4AF37]/30 transition-all duration-300 group-hover:bg-[#C69C6D] group-hover:rotate-12">
              <Coffee className="w-5 h-5 text-white" />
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

          {/* Desktop Navigation links */}
          <nav className="hidden lg:flex items-center space-x-8" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => { e.preventDefault(); scrollTo(link.id); }}
                className={`relative py-2 text-sm font-medium tracking-wide transition-colors duration-200 focus:outline-none ${
                  activeSection === link.id ? 'text-[#D4AF37]' : 'text-gray-300 hover:text-[#C69C6D]'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div 
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            
            {/* Ambient Toggle */}
            <button
              onClick={() => setAmberMode(!amberMode)}
              className="p-2 rounded-xl border border-gray-800 bg-black/30 hover:border-[#C69C6D]/40 transition-all text-xs flex items-center space-x-2 cursor-pointer"
              title="Toggle Cozy Ambience"
              aria-label="Toggle Cozy Ambience"
            >
              <div className={`w-3 h-3 rounded-full transition-all ${amberMode ? 'bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]' : 'bg-gray-600'}`} />
              <span className="text-gray-400 select-none text-[11px]">
                {amberMode ? 'Cozy Gold' : 'Midnight Dark'}
              </span>
            </button>

            {/* Portal Button */}
            <button
              onClick={onOpenAdmin}
              className="p-2 rounded-xl text-gray-400 hover:text-[#C69C6D] hover:bg-white/5 transition-all cursor-pointer focus:outline-none"
              title="Staff Portal"
              aria-label="Staff Portal"
            >
              <User className="w-5 h-5" />
            </button>

            {/* CTA Button */}
            <button
              onClick={() => scrollTo('reservations')}
              className="px-5 py-2.5 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] hover:from-[#C69C6D] hover:to-[#6F4E37] text-white font-medium text-sm rounded-full transition-all duration-300 shadow-md gold-glow hover:shadow-[#D4AF37]/30 transform hover:-translate-y-0.5 cursor-pointer"
            >
              Reserve Table
            </button>
          </div>

          {/* Mobile Menu & Ambience Button */}
          <div className="flex items-center space-x-3 lg:hidden">
            {/* Ambient Toggle (Mobile) */}
            <button
              onClick={() => setAmberMode(!amberMode)}
              className="p-2 rounded-xl border border-gray-800 bg-black/40 text-xs flex items-center justify-center space-x-1 cursor-pointer"
              aria-label="Toggle Cozy Ambience"
            >
              <div className={`w-2 h-2 rounded-full ${amberMode ? 'bg-[#D4AF37] shadow-[0_0_6px_#D4AF37]' : 'bg-gray-600'}`} />
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg focus:outline-none transition-colors cursor-pointer"
              aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
            >
              {isOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#161616] border-b border-[#C69C6D]/20 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`py-3 text-left px-3 rounded-xl transition-all font-medium text-sm flex items-center justify-between ${
                    activeSection === link.id 
                      ? 'bg-[#6F4E37]/20 text-[#D4AF37] border-l-4 border-[#D4AF37]' 
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span className="text-[10px] text-gray-500 font-serif">0{navLinks.indexOf(link) + 1}</span>
                </button>
              ))}

              <div className="pt-4 border-t border-gray-800 flex items-center justify-between px-3">
                <button
                  onClick={onOpenAdmin}
                  className="flex items-center space-x-2 text-xs text-gray-400 hover:text-[#C69C6D]"
                >
                  <User className="w-4 h-4" />
                  <span>Staff Admin Portal</span>
                </button>

                <button
                  onClick={() => scrollTo('reservations')}
                  className="px-5 py-2.5 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] text-white font-medium text-xs rounded-full transition-all shadow-md"
                >
                  Book Instant Table
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
