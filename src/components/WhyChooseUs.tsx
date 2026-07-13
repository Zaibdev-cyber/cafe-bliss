/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, ChefHat, Zap, Users, Wifi, Wind, 
  Paintbrush, Coffee, Moon, Coins 
} from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      title: 'Premium Ingredients',
      desc: '100% certified fresh meat, imported cheese, and organic seasonal veggies.',
      icon: Sparkles,
      color: 'text-[#D4AF37]',
      bg: 'bg-[#D4AF37]/10'
    },
    {
      title: 'Professional Chefs',
      desc: 'Masterfully trained culinary experts crafting world-class textures and plating.',
      icon: ChefHat,
      color: 'text-[#C69C6D]',
      bg: 'bg-[#C69C6D]/10'
    },
    {
      title: 'Lightning Fast Service',
      desc: 'Optimized hot kitchen workflow to serve fresh plates with minimum wait times.',
      icon: Zap,
      color: 'text-amber-500',
      bg: 'bg-amber-500/10'
    },
    {
      title: 'Strictly Family Friendly',
      desc: 'Comfortable spaces and quiet lounges ideal for children, elders, and groups.',
      icon: Users,
      color: 'text-[#D4AF37]',
      bg: 'bg-[#D4AF37]/10'
    },
    {
      title: 'Gigabit Free WiFi',
      desc: 'Super high-speed seamless connection perfect for student studies and remote work.',
      icon: Wifi,
      color: 'text-blue-400',
      bg: 'bg-blue-400/10'
    },
    {
      title: 'Whisper-Quiet AC',
      desc: 'Fully climate-controlled interiors offering deep cooling on hot Punjab days.',
      icon: Wind,
      color: 'text-cyan-400',
      bg: 'bg-cyan-400/10'
    },
    {
      title: 'Luxurious Beautiful Interior',
      desc: 'Stunning coffee aesthetics, soft ambient lights, and picture-perfect corners.',
      icon: Paintbrush,
      color: 'text-[#C69C6D]',
      bg: 'bg-[#C69C6D]/10'
    },
    {
      title: 'Gold-Dust Coffee Bar',
      desc: 'Exquisite espresso extractions and manual drip techniques from imported blends.',
      icon: Coffee,
      color: 'text-[#6F4E37]',
      bg: 'bg-[#6F4E37]/20'
    },
    {
      title: 'Late Night Dining',
      desc: 'Satisfy late-night cravings. We serve fresh hot items until 12:00 AM daily.',
      icon: Moon,
      color: 'text-indigo-400',
      bg: 'bg-indigo-400/10'
    },
    {
      title: 'Affordable Prices',
      desc: 'True international-grade flavors priced sensibly for local families and students.',
      icon: Coins,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10'
    }
  ];

  return (
    <section className="py-24 bg-[#111111] border-t border-white/5 relative overflow-hidden">
      {/* Background soft ambient lights */}
      <div className="absolute top-[40%] right-[-15%] w-[400px] h-[400px] rounded-full bg-[#6F4E37]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-15%] w-[350px] h-[350px] rounded-full bg-[#D4AF37]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block mb-3 font-mono">
            UNCOMPROMISING STANDARDS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Why Minchinabad Loves Us
          </h2>
          <p className="text-gray-400 text-sm">
            We are dedicated to blending premium ingredients, luxury aesthetics, and heart-felt hospitality into a unique dining destination.
          </p>
          <div className="h-0.5 w-16 bg-[#C69C6D] mx-auto mt-6 rounded-full" />
        </div>

        {/* Reasons Grid (Elegant, highly polished responsive bento-like cells) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {reasons.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="bg-[#1E1E1E]/60 border border-white/5 hover:border-[#C69C6D]/30 rounded-2xl p-6 flex flex-col justify-between items-start hover:bg-[#1E1E1E] transition-all group gold-glow-hover"
            >
              <div className="space-y-4 w-full">
                {/* Icon wrapper */}
                <div className={`p-3 rounded-xl ${item.bg} ${item.color} inline-block transition-transform group-hover:scale-110 group-hover:rotate-6`}>
                  <item.icon className="w-5 h-5" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-white text-sm font-semibold tracking-wide group-hover:text-[#D4AF37] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
