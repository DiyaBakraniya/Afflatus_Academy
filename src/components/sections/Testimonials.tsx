'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data/academyData';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS_DATA[activeIndex] || TESTIMONIALS_DATA[0];

  return (
    <section id="testimonials" className="pb-24 pt-8 bg-[#0C1E36] text-white relative overflow-hidden border-b border-[#C5A880]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Divider line between Statistics and Testimonials */}
        <div className="border-t border-slate-800/80 pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            
            {/* Left side: Testimonial content */}
            <div className="lg:col-span-9 space-y-6">
              
              {/* Gold uppercase tracking label */}
              <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B89047] block">
                HEAR FROM OUR GLOBAL LEARNERS
              </span>

              {/* Large quote mark */}
              <span className="text-7xl font-serif text-[#B89047] leading-none block select-none -mb-6">
                “
              </span>

              {/* Slide container */}
              <div className="min-h-[160px] flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="space-y-6"
                  >
                    {/* Quote text */}
                    <p className="text-lg sm:text-2xl font-serif font-light text-slate-100 italic leading-relaxed max-w-4xl">
                      {current.quote}
                    </p>

                    {/* Student Info */}
                    <div className="flex items-center gap-4">
                      <img
                        src={current.image}
                        alt={current.name}
                        className="w-12 h-12 rounded-full border border-[#B89047] object-cover shrink-0"
                      />
                      <div>
                        <h4 className="font-serif font-medium text-base text-white">
                          {current.name}
                        </h4>
                        <p className="text-xs text-slate-400 font-sans mt-0.5">
                          {current.role} • {current.branch} Branch
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

            {/* Right side: Controls */}
            <div className="lg:col-span-3 flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-end gap-6 pb-2">
              
              {/* Pagination Dots */}
              <div className="flex items-center gap-2">
                {TESTIMONIALS_DATA.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex ? 'bg-[#B89047] w-4' : 'bg-slate-600'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full border border-slate-700 hover:border-[#B89047] text-slate-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full border border-slate-700 hover:border-[#B89047] text-slate-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
