/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Sparkles } from 'lucide-react';

// Storage initialization
import { initializeStorage } from './lib/storage';

// Child components
import SEOManager from './components/SEOManager';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MenuSection from './components/MenuSection';
import FeaturedSpecials from './components/FeaturedSpecials';
import WhyChooseUs from './components/WhyChooseUs';
import GallerySection from './components/GallerySection';
import EventsSection from './components/EventsSection';
import ReviewSlider from './components/ReviewSlider';
import ReservationForm from './components/ReservationForm';
import ContactSection from './components/ContactSection';
import AdminDashboard from './components/AdminDashboard';
import MobileBottomNav from './components/MobileBottomNav';
import Footer from './components/Footer';

export default function App() {
  const [preloaderActive, setPreloaderActive] = useState(true);
  const [adminOpen, setAdminOpen] = useState(false);
  const [amberMode, setAmberMode] = useState(false);

  useEffect(() => {
    // Initialize standard mock DB on load
    initializeStorage();

    // Fake preloader holding
    const timer = setTimeout(() => {
      setPreloaderActive(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  const handleScrollTo = (id: string) => {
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

  return (
    <>
      {/* Search Engine Optimization schema scripts & document headers injection */}
      <SEOManager />

      <AnimatePresence mode="wait">
        {preloaderActive ? (
          /* Luxury Preloader */
          <motion.div
            key="preloader"
            className="fixed inset-0 z-50 bg-[#111111] flex flex-col items-center justify-center space-y-6"
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <div className="relative">
              {/* Spinning luxury outline */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }}
                className="w-20 h-20 rounded-full border-2 border-dashed border-[#C69C6D] border-t-transparent"
              />
              
              {/* Core golden cup icon */}
              <div className="absolute inset-0 flex items-center justify-center text-[#D4AF37]">
                <Coffee className="w-8 h-8 animate-pulse" />
              </div>
            </div>

            <div className="text-center space-y-1">
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-serif text-2xl font-bold tracking-tight bg-gradient-to-r from-white via-[#C69C6D] to-[#D4AF37] bg-clip-text text-transparent"
              >
                Cafe Bliss
              </motion.h1>
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.6 }}
                className="text-[10px] uppercase tracking-widest text-[#C69C6D] block"
              >
                Every Bite Brings Bliss
              </motion.span>
            </div>
          </motion.div>
        ) : (
          /* Real website layout container */
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className={`min-h-screen transition-colors duration-1000 overflow-x-hidden ${
              amberMode ? 'bg-[#150E09] selection:bg-[#6F4E37] selection:text-white' : 'bg-[#111111] selection:bg-[#C69C6D]'
            }`}
          >
            {/* Header Sticky Navigation */}
            <Navbar 
              onOpenAdmin={() => setAdminOpen(true)} 
              amberMode={amberMode} 
              setAmberMode={setAmberMode} 
            />

            {/* Main Sections */}
            <main>
              <Hero onScrollToSection={handleScrollTo} />
              
              <div id="about-container">
                <About />
              </div>

              <div id="menu-container">
                <MenuSection />
              </div>

              <FeaturedSpecials />
              
              <WhyChooseUs />

              <div id="gallery-container">
                <GallerySection />
              </div>

              <EventsSection />

              <div id="reviews-container">
                <ReviewSlider />
              </div>

              <div id="reservations-container">
                <ReservationForm />
              </div>

              <div id="contact-container">
                <ContactSection />
              </div>
            </main>

            {/* Footer */}
            <Footer 
              onScrollToSection={handleScrollTo} 
              onOpenAdmin={() => setAdminOpen(true)} 
            />

            {/* Mobile-First Sticky Action Bar Dock */}
            <MobileBottomNav 
              onScrollToSection={handleScrollTo} 
              onOpenAdmin={() => setAdminOpen(true)} 
            />

            {/* Full-Screen Staff Authentication / Admin Dashboard Overlay */}
            <AdminDashboard 
              isOpen={adminOpen} 
              onClose={() => setAdminOpen(false)} 
            />

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

