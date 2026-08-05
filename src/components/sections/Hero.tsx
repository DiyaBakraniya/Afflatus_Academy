'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Sparkles, ArrowRight, ShieldCheck, Award, Globe, Users, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenApply: (lang?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenApply }) => {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-blue-50/30 to-white pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-red-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-blue-100 shadow-sm text-xs sm:text-sm font-semibold text-[#0B3D91]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E53935] animate-ping" />
              <span>Est. 2009 • Nagpur & Bhandara Premier Academy</span>
              <Sparkles className="w-4 h-4 text-[#E53935]" />
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              Master Foreign Languages.{' '}
              <span className="bg-gradient-to-r from-[#0B3D91] via-blue-700 to-[#E53935] bg-clip-text text-transparent">
                Unlock Global Opportunities.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Afflatus™ Autonomous Academy delivers world-class training in <strong className="text-slate-900">English, French, German, Japanese, Spanish & Italian</strong>. Certified faculty, small batch sizes, and practical CEFR international standards.
            </p>

            {/* Language Flag Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-2">
              {[
                { flag: '🇬🇧', name: 'English' },
                { flag: '🇫🇷', name: 'French' },
                { flag: '🇩🇪', name: 'German' },
                { flag: '🇯🇵', name: 'Japanese' },
                { flag: '🇪🇸', name: 'Spanish' },
                { flag: '🇮🇹', name: 'Italian' },
              ].map((lang) => (
                <span
                  key={lang.name}
                  className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg shadow-2xs flex items-center gap-1.5 hover:border-[#0B3D91] transition-all cursor-pointer"
                  onClick={() => onOpenApply(lang.name)}
                >
                  <span className="text-sm">{lang.flag}</span>
                  <span>{lang.name}</span>
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => onOpenApply()}
                className="w-full sm:w-auto px-8 py-4 bg-[#E53935] hover:bg-red-700 text-white font-extrabold text-base rounded-2xl shadow-xl shadow-red-600/25 hover:shadow-red-600/40 transition-all flex items-center justify-center gap-3 group"
              >
                <GraduationCap className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Enroll Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#courses"
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-[#0B3D91] font-bold text-base rounded-2xl border-2 border-blue-100 hover:border-[#0B3D91]/30 shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Globe className="w-5 h-5 text-[#0B3D91]" />
                Explore Courses
              </a>
            </div>

            {/* Trust Highlights */}
            <div className="pt-6 border-t border-slate-200/60 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#0B3D91]">15+ Yrs</p>
                <p className="text-xs text-slate-500 font-medium">Educational Trust</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#0B3D91]">1000+</p>
                <p className="text-xs text-slate-500 font-medium">Alumni Graduated</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#E53935]">100%</p>
                <p className="text-xs text-slate-500 font-medium">CEFR Certified</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Visual Card Container */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0B3D91] via-blue-900 to-slate-900 p-8 text-white shadow-2xl border border-blue-800/50">
                {/* Decorative Graphic Lines */}
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-red-500/20 rounded-full blur-2xl" />
                <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-blue-400/20 rounded-full blur-2xl" />

                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between border-b border-blue-800/80 pb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-red-300">
                      Afflatus Academy
                    </span>
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold rounded-full border border-emerald-500/30 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Admissions 2026
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold leading-tight">
                    International Foreign Language Programs
                  </h3>

                  <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                    Read • Write • Speak • Listen with absolute confidence across global borders. Aligned with JLPT, Goethe, DELF, and DELE exams.
                  </p>

                  <div className="space-y-3 pt-2">
                    {[
                      { icon: ShieldCheck, title: 'Certified Faculty', sub: 'Native & 15+ Yrs Experts' },
                      { icon: Users, title: 'Small Batch Learning', sub: 'Personalized 1-on-1 Attention' },
                      { icon: Award, title: 'Global Certificates', sub: 'Recognized Worldwide' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10">
                        <item.icon className="w-5 h-5 text-[#E53935] shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-white">{item.title}</p>
                          <p className="text-[11px] text-blue-200">{item.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => onOpenApply()}
                    className="w-full py-3 bg-[#E53935] hover:bg-red-600 text-white font-bold text-sm rounded-xl transition-all shadow-lg"
                  >
                    Start Your Language Journey Today →
                  </button>
                </div>
              </div>

              {/* Achievement Badges Row — positioned BELOW the card */}
              <div className="mt-4 flex items-center justify-between gap-4 hidden sm:flex">
                {/* Badge 1: JLPT & Goethe */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex-1 bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-100 text-[#E53935] flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">JLPT & Goethe</p>
                    <p className="text-[10px] text-slate-500 font-semibold">100% Exam Pass Rate</p>
                  </div>
                </motion.div>

                {/* Badge 2: 2 Branches */}
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="flex-1 bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0B3D91] flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">2 Branches</p>
                    <p className="text-[10px] text-slate-500 font-semibold">Nagpur & Bhandara</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
