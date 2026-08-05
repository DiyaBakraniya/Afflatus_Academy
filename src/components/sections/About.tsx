'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Award, CheckCircle2, Users, BookOpen, Clock, ShieldCheck } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3.5 py-1.5 bg-blue-50 text-[#0B3D91] font-extrabold text-xs rounded-full uppercase tracking-wider border border-blue-100">
            About Afflatus Academy
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            15+ Years of Delivering World-Class Foreign Language Education
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Established in 2009, <strong className="text-slate-900">Afflatus™ Autonomous Academy of Foreign Languages (AAFL)</strong> has built a strong foundation in delivering result-oriented language training across Nagpur & Bhandara.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Vision */}
          <motion.div
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50/50 border border-blue-100/80 shadow-sm relative overflow-hidden"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#0B3D91] text-white flex items-center justify-center mb-6 shadow-md">
              <Compass className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Our Vision</h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              To eliminate language barriers and empower learners to become globally confident communicators through flexible, interactive, and highly effective foreign language training.
            </p>
          </motion.div>

          {/* Mission */}
          <motion.div
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl bg-gradient-to-br from-red-50 to-rose-50/50 border border-red-100/80 shadow-sm relative overflow-hidden"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#E53935] text-white flex items-center justify-center mb-6 shadow-md">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Our Mission</h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              To provide high-quality language education through personalized guidance, small batch learning, practical communication, and internationally benchmarked teaching methodologies.
            </p>
          </motion.div>
        </div>

        {/* Core Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Users,
              title: 'Small Batch Sizes',
              desc: 'Maximum 10–12 learners per batch ensuring individual feedback and personalized pacing.',
            },
            {
              icon: ShieldCheck,
              title: 'Certified Faculty',
              desc: 'Learn directly from certified native-level linguists with 15+ years of combined experience.',
            },
            {
              icon: BookOpen,
              title: 'CEFR Standards',
              desc: 'Curriculum structured according to Common European Framework (A1 to C2) & JLPT standards.',
            },
            {
              icon: Award,
              title: 'Career & Visa Guidance',
              desc: 'Comprehensive support for overseas university admissions, TEF Canada, and embassy interviews.',
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:shadow-md hover:border-[#0B3D91]/30 transition-all space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#0B3D91] flex items-center justify-center font-bold">
                <item.icon className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-base">{item.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
