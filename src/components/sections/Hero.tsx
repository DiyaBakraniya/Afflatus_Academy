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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="bg-[#0C1E36] rounded-lg p-6 sm:p-7 text-white shadow-2xl">

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    {/* Card header */}
                    <div className="pb-4 border-b border-white/10">
                      <h3 className="text-lg font-serif font-semibold text-white leading-snug">
                        Book a Free Consultation
                      </h3>
                      <p className="text-xs text-slate-300 font-sans font-light mt-1.5 leading-relaxed">
                        Talk to our expert and start your language journey today.
      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-3">
                      {/* Name */}
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#1a3050] border border-white/10 rounded text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#B89047]/70 transition-all font-sans"
                      />

                      {/* Phone */}
                      <input
                        type="tel"
                        required
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#1a3050] border border-white/10 rounded text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#B89047]/70 transition-all font-sans"
                      />

                      {/* Email */}
                      <input
                        type="email"
                        required
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 bg-[#1a3050] border border-white/10 rounded text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#B89047]/70 transition-all font-sans"
                      />

                      {/* Preferred Language */}
                      <div className="relative">
                        <select
                          value={formData.language}
                          onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#1a3050] border border-white/10 rounded text-sm text-white focus:outline-none focus:border-[#B89047]/70 transition-all font-sans appearance-none cursor-pointer"
                        >
                          <option value="" disabled className="text-slate-400 bg-[#0C1E36]">Preferred Language</option>
                          <option value="English" className="bg-[#0C1E36]">English</option>
                          <option value="French" className="bg-[#0C1E36]">French</option>
                          <option value="German" className="bg-[#0C1E36]">German</option>
                          <option value="Japanese" className="bg-[#0C1E36]">Japanese</option>
                          <option value="Spanish" className="bg-[#0C1E36]">Spanish</option>
                          <option value="Italian" className="bg-[#0C1E36]">Italian</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>

                      {/* Your Goal */}
                      <div className="relative">
                        <select
                          value={formData.goal}
                          onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                          className="w-full px-4 py-2.5 bg-[#1a3050] border border-white/10 rounded text-sm text-white focus:outline-none focus:border-[#B89047]/70 transition-all font-sans appearance-none cursor-pointer"
                        >
                          <option value="" disabled className="text-slate-400 bg-[#0C1E36]">Your Goal</option>
                          <option value="Career" className="bg-[#0C1E36]">Career Advancement</option>
                          <option value="Study" className="bg-[#0C1E36]">Study Abroad</option>
                          <option value="Hobby" className="bg-[#0C1E36]">Hobby / Travel</option>
                          <option value="Exam" className="bg-[#0C1E36]">Exam Preparation</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        className="w-full py-3 bg-[#B89047] hover:bg-[#C5A880] text-[#0C1E36] font-sans font-bold text-sm rounded shadow-lg transition-all mt-1 cursor-pointer tracking-wide"
                      >
                        Book My Free Class
                      </button>
                    </form>

                    <p className="text-center text-[11px] text-slate-400 font-sans tracking-wide pt-1">
                      No commitment. 100% Free.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center space-y-4 flex flex-col items-center"
                  >
                    <CheckCircle2 className="w-14 h-14 text-[#B89047] stroke-[1.5]" />
                    <h3 className="text-xl font-serif text-white">Consultation Booked!</h3>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed max-w-xs">
                      Thank you, <strong className="text-white">{formData.name}</strong>. Our counselor will contact you shortly on{' '}
                      <span className="text-[#B89047] font-semibold">{formData.phone}</span>.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', phone: '', email: '', language: '', goal: '' });
                      }}
                      className="px-6 py-2 border border-slate-600 hover:border-white text-xs uppercase tracking-wider rounded transition-all cursor-pointer"
                    >
                      Fill Another Form
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
