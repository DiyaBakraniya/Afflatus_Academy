'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronDown } from 'lucide-react';

interface HeroProps {
  onOpenApply: (lang?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenApply }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    language: '',
    goal: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setIsSubmitted(true);
    }
  };

  return (
    <section id="home" className="relative overflow-hidden" style={{ minHeight: '760px' }}>

      {/* ── Full-bleed Paris background photo ── */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-bg.jpeg')",
          backgroundPosition: 'center 30%',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat'
        }}
      />

      {/* ── Left-side overlay only for text readability; keep image rich on right side ── */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 bg-gradient-to-r from-slate-950/30 via-slate-950/10 to-transparent pointer-events-none" />

      {/* ── Bottom fade: very subtle edge softening only ── */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-950/5 to-transparent pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24" style={{ transform: 'translateX(100px)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* ──────────── Left Column ──────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Main Headline — large, dark navy serif */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-[#0C1E36] leading-[1.12] tracking-tight">
              Master Foreign<br />
              Languages.<br />
              Unlock Global<br />
              Opportunities.
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-700 max-w-sm leading-relaxed font-sans">
              Experience world-class language learning inspired by European excellence. Learn, speak, connect – beyond borders.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#courses"
                className="px-7 py-3 bg-[#0C1E36] hover:bg-slate-800 text-white font-sans font-bold text-sm rounded-sm shadow-md transition-all text-center"
              >
                Explore Courses
              </a>

              <button
                onClick={() => onOpenApply()}
                className="px-7 py-3 bg-white/80 hover:bg-white text-[#0C1E36] font-sans font-bold text-sm rounded-sm border border-[#0C1E36]/30 hover:border-[#0C1E36] transition-all backdrop-blur-sm"
              >
                Book a Free Demo Class
              </button>
            </div>

            {/* Statistics row */}
            <div className="pt-6 border-t border-[#0C1E36]/15 flex flex-wrap items-center gap-x-10 gap-y-3">
              <div>
                <p className="text-2xl font-serif font-bold text-[#0C1E36]">15+</p>
                <p className="text-[11px] text-slate-600 uppercase tracking-wider font-sans font-semibold mt-0.5">Years of Excellence</p>
              </div>
              <div className="w-px h-8 bg-[#0C1E36]/20 hidden sm:block" />
              <div>
                <p className="text-2xl font-serif font-bold text-[#0C1E36]">20+</p>
                <p className="text-[11px] text-slate-600 uppercase tracking-wider font-sans font-semibold mt-0.5">Languages</p>
              </div>
              <div className="w-px h-8 bg-[#0C1E36]/20 hidden sm:block" />
              <div>
                <p className="text-2xl font-serif font-bold text-[#0C1E36]">50K+</p>
                <p className="text-[11px] text-slate-600 uppercase tracking-wider font-sans font-semibold mt-0.5">Students Worldwide</p>
              </div>
            </div>
          </motion.div>



          {/* ──────────── Right Column: Consultation Card ──────────── */}
         

         

        </div>
      </div>
    </section>
  );
};
