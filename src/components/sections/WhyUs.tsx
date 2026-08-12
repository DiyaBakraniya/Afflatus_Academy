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
    <section id="why-us" className="py-24 bg-[#FAF8F5] relative overflow-hidden border-b border-[#C5A880]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B89047] block">
            WHY CHOOSE AFFLATUS
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#0C1E36] tracking-wide">
            12 Pillars of Academic & Cultural Excellence
          </h2>
          <p className="text-slate-600 font-sans font-light text-sm sm:text-base">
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
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                className="bg-white p-6 rounded-sm border border-[#C5A880]/20 transition-all duration-300 flex flex-col justify-between group hover:shadow-md hover:border-[#B89047]/40"
              >
                <div>
                  <div className="w-12 h-12 rounded-sm bg-[#F4F0E6] text-[#B89047] group-hover:bg-[#B89047] group-hover:text-white flex items-center justify-center mb-4 transition-all duration-300">
                    <IconComponent className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif font-medium text-[#0C1E36] text-base mb-2 group-hover:text-[#B89047] transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-sans font-light leading-relaxed">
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
