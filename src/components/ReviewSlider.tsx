/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, PenTool, CheckCircle, MessageSquare } from 'lucide-react';
import { Review } from '../types';
import { StorageService } from '../lib/storage';

export default function ReviewSlider() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Form Fields
  const [formName, setFormName] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [formText, setFormText] = useState('');

  // Load reviews
  useEffect(() => {
    const loadReviews = () => {
      setReviews(StorageService.getReviews().filter(r => r.isApproved));
    };
    loadReviews();
    window.addEventListener('reviews_updated', loadReviews);
    return () => window.removeEventListener('reviews_updated', loadReviews);
  }, []);

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formText) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      name: formName,
      rating: formRating,
      text: formText,
      date: new Date().toISOString().split('T')[0],
      isApproved: true // approved automatically for rich local demonstration!
    };

    const currentReviews = StorageService.getReviews();
    const updated = [newReview, ...currentReviews];
    StorageService.saveReviews(updated);
    
    // Trigger update
    setReviews(updated.filter(r => r.isApproved));
    setCurrentIdx(0);
    setSubmitSuccess(true);
    
    // Reset Form
    setFormName('');
    setFormRating(5);
    setFormText('');

    // Custom Event for Admin Pane sync
    window.dispatchEvent(new Event('reviews_updated'));

    setTimeout(() => {
      setSubmitSuccess(false);
      setShowForm(false);
    }, 3000);
  };

  return (
    <section id="reviews" className="py-24 bg-[#161616] border-t border-white/5 relative overflow-hidden">
      {/* Decorative ambient blur */}
      <div className="absolute top-[30%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#6F4E37]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37] block mb-3 font-mono">
            PEOPLE AND SMILES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Blissful Customer Reviews
          </h2>
          <p className="text-gray-400 text-sm">
            We are humbled by the immense love, beautiful stories, and feedback shared by our amazing families, students, and guests.
          </p>
          <div className="h-0.5 w-16 bg-[#C69C6D] mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Google Rating Badge (Large widget) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 bg-[#1E1E1E] border border-[#C69C6D]/20 p-8 rounded-3xl text-center space-y-6 shadow-xl relative gold-glow"
          >
            {/* Top Brand Tag */}
            <div className="text-xs text-gray-500 uppercase font-mono tracking-widest">Google Business Profile</div>
            
            <div className="space-y-2">
              <span className="text-6xl sm:text-7xl font-serif font-extrabold text-[#D4AF37] block">4.3</span>
              
              {/* Stars */}
              <div className="flex items-center justify-center space-x-1">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#D4AF37] fill-current" />
                ))}
                {/* 1 partial/hollow star */}
                <Star className="w-5 h-5 text-gray-600 fill-current" />
              </div>
              
              <span className="text-gray-400 text-xs block font-medium">Based on 284+ Google Reviews</span>
            </div>

            <div className="h-px bg-white/5 w-full" />

            {/* Sub-ratings */}
            <div className="space-y-3 text-left">
              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Food Quality</span>
                  <span className="text-[#D4AF37] font-semibold">4.5 / 5</span>
                </div>
                <div className="h-1.5 w-full bg-black rounded-full overflow-hidden">
                  <div className="h-full bg-[#D4AF37]" style={{ width: '90%' }} />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Cozy Ambience</span>
                  <span className="text-[#C69C6D] font-semibold">4.6 / 5</span>
                </div>
                <div className="h-1.5 w-full bg-black rounded-full overflow-hidden">
                  <div className="h-full bg-[#C69C6D]" style={{ width: '92%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>Customer Service</span>
                  <span className="text-[#D4AF37] font-semibold">4.4 / 5</span>
                </div>
                <div className="h-1.5 w-full bg-black rounded-full overflow-hidden">
                  <div className="h-full bg-[#D4AF37]" style={{ width: '88%' }} />
                </div>
              </div>
            </div>

            {/* Toggle Inline Review Form */}
            <button
              onClick={() => {
                setShowForm(!showForm);
                setSubmitSuccess(false);
              }}
              className="w-full py-3 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] hover:from-[#C69C6D] hover:to-[#6F4E37] text-white font-semibold text-xs rounded-xl shadow-md transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <PenTool className="w-4 h-4" />
              <span>Write Your Review</span>
            </button>
          </motion.div>

          {/* Column 2: Testimonial Slider OR Add Review Form */}
          <div className="lg:col-span-8 min-h-[360px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              
              {!showForm ? (
                /* Slider View */
                reviews.length > 0 && (
                  <motion.div
                    key="slider"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-8 bg-[#1A1A1A]/80 border border-white/5 p-8 sm:p-12 rounded-3xl backdrop-blur-md shadow-2xl relative"
                  >
                    {/* Big Quote Accent */}
                    <span className="absolute top-4 right-8 font-serif text-8xl text-[#6F4E37]/15 select-none pointer-events-none font-bold">
                      “
                    </span>

                    {/* Active Testimonial Card */}
                    <div className="space-y-6">
                      
                      {/* Rating stars */}
                      <div className="flex space-x-1 text-[#D4AF37]">
                        {Array.from({ length: reviews[currentIdx].rating }).map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" />
                        ))}
                      </div>

                      {/* Main Comment */}
                      <p className="text-white text-base sm:text-lg leading-relaxed italic font-light font-sans">
                        "{reviews[currentIdx].text}"
                      </p>

                      {/* Author Info */}
                      <div className="flex items-center justify-between pt-4 border-t border-white/5">
                        <div>
                          <span className="font-serif text-white font-bold text-sm block">
                            {reviews[currentIdx].name}
                          </span>
                          <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">
                            Verified Guest • {reviews[currentIdx].date}
                          </span>
                        </div>

                        {/* Interactive Nav Arrows */}
                        <div className="flex space-x-2 shrink-0">
                          <button
                            onClick={handlePrev}
                            className="p-2.5 rounded-full bg-black/40 text-gray-400 hover:text-white hover:bg-[#6F4E37] border border-white/5 hover:border-[#C69C6D]/30 transition-all focus:outline-none cursor-pointer"
                            aria-label="Previous Review"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          
                          <button
                            onClick={handleNext}
                            className="p-2.5 rounded-full bg-black/40 text-gray-400 hover:text-white hover:bg-[#6F4E37] border border-white/5 hover:border-[#C69C6D]/30 transition-all focus:outline-none cursor-pointer"
                            aria-label="Next Review"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )
              ) : (
                /* Write a Review Form View */
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#1A1A1A] border border-[#C69C6D]/20 p-8 rounded-3xl space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <h3 className="font-serif text-xl font-bold text-white flex items-center space-x-2">
                      <MessageSquare className="w-5 h-5 text-[#D4AF37]" />
                      <span>Share Your Blissful Experience</span>
                    </h3>
                    <button
                      onClick={() => setShowForm(false)}
                      className="text-xs text-gray-400 hover:text-[#D4AF37] focus:outline-none underline"
                    >
                      Back to reviews
                    </button>
                  </div>

                  {submitSuccess ? (
                    <div className="py-12 text-center space-y-3">
                      <CheckCircle className="w-12 h-12 text-[#D4AF37] mx-auto animate-bounce" />
                      <h4 className="text-white text-base font-bold font-serif">Review Posted!</h4>
                      <p className="text-gray-400 text-xs">
                        Thank you for sharing your feedback with the Cafe Bliss family. Your review is now live!
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitReview} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        {/* Name Input */}
                        <div>
                          <label className="text-xs text-gray-400 block mb-1.5 font-medium">Your Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Ch. Naveed"
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            className="w-full bg-[#111111] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-[#C69C6D]"
                          />
                        </div>

                        {/* Star Rating select */}
                        <div>
                          <label className="text-xs text-gray-400 block mb-1.5 font-medium">Bliss Rating *</label>
                          <div className="flex items-center space-x-2 h-9">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setFormRating(star)}
                                className="focus:outline-none cursor-pointer text-2xl transition-transform active:scale-125"
                              >
                                <span className={star <= formRating ? 'text-[#D4AF37]' : 'text-gray-600'}>★</span>
                              </button>
                            ))}
                          </div>
                        </div>

                      </div>

                      {/* Review Comment Textarea */}
                      <div>
                        <label className="text-xs text-gray-400 block mb-1.5 font-medium">Your Review Comment *</label>
                        <textarea
                          required
                          rows={4}
                          placeholder="How was the food, coffee taste, seating comfort, or staff greeting?"
                          value={formText}
                          onChange={(e) => setFormText(e.target.value)}
                          className="w-full bg-[#111111] border border-white/10 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-[#C69C6D]"
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-gradient-to-r from-[#6F4E37] to-[#C69C6D] hover:from-[#C69C6D] hover:to-[#6F4E37] text-white font-semibold text-xs rounded-xl shadow-md transition-all cursor-pointer"
                      >
                        Submit Review
                      </button>

                    </form>
                  )}
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
