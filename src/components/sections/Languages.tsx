'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LANGUAGES_DATA } from '../../data/academyData';
import { LanguageCourse } from '../../types';

interface LanguagesProps {
  onSelectCourse: (course: LanguageCourse) => void;
  onOpenApply: (langName: string) => void;
}

const languageMeta: Record<string, { image: string; tagline: string; levels: string }> = {
  english: {
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80',
    tagline: 'Speak to the world',
    levels: 'A1 – C2'
  },
  french: {
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
    tagline: 'Parlez avec confiance',
    levels: 'A1 – C2'
  },
  german: {
    image: 'https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=600&q=80',
    tagline: 'Lernen. Verstehen. Sprechen.',
    levels: 'A1 – C2'
  },
  japanese: {
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
    tagline: '日本語を学ぼう',
    levels: 'N5 – N2'
  },
  spanish: {
    image: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=600&q=80',
    tagline: 'Habla sin fronteras',
    levels: 'A1 – C2'
  },
  italian: {
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80',
    tagline: 'Impara con passione',
    levels: 'A1 – C2'
  }
};

export const Languages: React.FC<LanguagesProps> = ({
  onSelectCourse,
  onOpenApply,
}) => {
  return (
    <section id="courses" className="py-24 bg-[#F4F0E6] relative overflow-hidden border-b border-[#C5A880]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B89047] block">
            EXPLORE OUR WORLD-CLASS LANGUAGE COURSES
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#0C1E36] tracking-wide">
            Language Programs Aligned with Global Standards
          </h2>
          <p className="text-slate-600 font-sans font-light text-sm sm:text-base max-w-xl mx-auto">
            Choose your destination program and prepare for internationally recognized certifications under expert counselors.
          </p>
        </div>

        {/* 6 uniform rectangular cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
          {LANGUAGES_DATA.map((course, idx) => {
            const meta = languageMeta[course.id] || {
              image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
              tagline: 'Speak with confidence',
              levels: 'A1 – C2'
            };

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                onClick={() => onSelectCourse(course)}
                className="bg-white border border-[#C5A880]/30 rounded-sm overflow-hidden flex flex-col justify-between group cursor-pointer hover:shadow-xl hover:border-[#B89047]/60 transition-all duration-300"
              >
                {/* Top Image of Monument */}
                <div className="relative h-44 overflow-hidden shrink-0">
                  <img
                    src={meta.image}
                    alt={`${course.name} Landmark`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 text-2xl drop-shadow-md select-none">{course.flag}</span>
                </div>

                {/* Bottom Text Content */}
                <div className="p-4 flex-1 flex flex-col justify-between bg-white space-y-4">
                  <div>
                    <h3 className="font-serif font-medium text-lg text-[#0C1E36] leading-snug">
                      {course.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-serif italic mt-0.5 tracking-wide">
                      {meta.tagline}
                    </p>
                  </div>

                  {/* Level & Arrow row */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[10px] font-sans font-bold text-[#B89047] uppercase tracking-wider">
                      {meta.levels}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#B89047] transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Courses Action */}
        <div className="text-center mt-12">
          <button
            onClick={() => onOpenApply('English')}
            className="px-8 py-3 bg-transparent hover:bg-[#B89047]/5 text-[#B89047] border border-[#C5A880] font-sans font-bold text-xs uppercase tracking-wider rounded-sm transition-all"
          >
            View All Courses
          </button>
        </div>

      </div>
    </section>
  );
};
