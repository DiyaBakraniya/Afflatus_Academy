'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Globe,
  Award,
  Clock,
  MessageSquareText,
  UserCheck,
  BookOpen,
  Tv,
  Library,
  Briefcase,
  Sparkles,
  HeartHandshake,
} from 'lucide-react';
import { FEATURES_DATA } from '../../data/academyData';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  Globe,
  Award,
  Clock,
  MessageSquareText,
  UserCheck,
  BookOpen,
  Tv,
  Library,
  Briefcase,
  Sparkles,
  HeartHandshake,
};

export const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3.5 py-1.5 bg-red-50 text-[#E53935] font-extrabold text-xs rounded-full uppercase tracking-wider border border-red-100">
            Why Choose Afflatus
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            12 Pillars of Excellence That Set Us Apart
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Designed for real-world fluency, institutional trust, and personalized learner growth.
          </p>
        </div>

        {/* 12 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {FEATURES_DATA.map((feat, idx) => {
            const IconComponent = iconMap[feat.iconName] || Sparkles;

            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-lg hover:border-[#0B3D91]/30 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0B3D91] group-hover:bg-[#0B3D91] group-hover:text-white flex items-center justify-center mb-4 transition-all shadow-2xs">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-[#0B3D91] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
