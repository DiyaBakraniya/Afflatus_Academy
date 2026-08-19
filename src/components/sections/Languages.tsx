'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LANGUAGES_DATA } from '../../data/academyData';
import { LanguageCourse } from '../../types';
// using provided /public/images/* stamp assets directly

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


  const levelLabels = ['A1', 'A2', 'B1', 'B2'];

  // Desired reference order
  const order = ['french', 'german', 'italian', 'spanish', 'japanese', 'english'];

  const orderedCourses = order.map((id) => LANGUAGES_DATA.find((c) => c.id === id)).filter(Boolean) as LanguageCourse[];

  // sample progress map (preserves data; visual only). Adjust if you want dynamic progress from data.
  const progress: Record<string, string[]> = {
    french: ['A1', 'A2'],
    german: ['A1', 'A2'],
    italian: ['A1', 'A2'],
    spanish: ['A1', 'A2'],
    japanese: ['A1'],
    english: ['A1', 'A2']
  };

  const stampMap: Record<string, string> = {
    french: 'france',
    german: 'germany',
    italian: 'italy',
    spanish: 'spain',
    japanese: 'japan',
    english: 'england'
  };
  return (
    <section id="courses" className="py-6 bg-[#F5F0E7] relative overflow-hidden">
      {/* Full-bleed navy banner */}
      <div className="w-full bg-[#081C35]">
        <div className="mx-auto px-4 sm:px-6 lg:px-8" style={{ maxWidth: 'calc(100% - 80px)' }}>
          <div className="w-full rounded-[12px] shadow-sm border border-black/5 overflow-hidden px-8" style={{ boxShadow: '0 8px 26px rgba(4,10,25,0.28)' }}>
            <div className="flex flex-col lg:flex-row items-stretch h-[460px]">
              {/* Left Passport Intro */}
              <div className="w-fit lg:w-[550px] min-h-[420px] p-1 relative text-white flex items-center">
                <div className="flex items-center gap-0">
                  {/* Passport visual - provided image asset */}
                  <img
                    src="/images/passport_images.png"
                    alt="Passport cover"
                    className="relative w-[300px] h-[400px] flex-shrink-0 rounded-sm transform -rotate-6 shadow-lg opacity-70"
                    style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.45)' }}
                  />

                  <div className="relative">
                    <span className="block text-xs font-bold tracking-widest uppercase text-[#C49A45]"></span>
                    <h3 className="mt-2 text-2xl font-serif font-medium leading-tight">Your Journey.<br />Your Progress.</h3>
                    <p className="mt-2 text-sm font-sans text-[#E6E6E6] max-w-[260px]">Collect stamps, complete levels and unlock new opportunities.</p>
                    <div className="mt-4">
                      <button
                        onClick={() => onOpenApply('English')}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-[#C49A45] text-[#C49A45] bg-transparent hover:bg-[#C49A45]/10 transition-all text-sm font-bold"
                      >
                        View My Progress
                        <span className="ml-1">+</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: tight horizontal passport cards */}
              <div className="w-full lg:flex-1 p-4 overflow-hidden flex items-center">
                <div className="w-full" style={{ overflow: 'hidden' }}>
                  <div className="mx-auto" style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 150px)', gap: 70, justifyContent: 'start', alignItems: 'start' }}>
                    {orderedCourses.map((course, idx) => (
                      <motion.button
                        key={course.id}
                        onClick={() => onSelectCourse(course)}
                        whileHover={{ translateY: -6 }}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.03 }}
                        className="relative w-[200px] h-[420px] bg-[#F7F1E7] border border-[#E8DDD1] rounded-[10px] flex flex-col items-center text-center px-3 py-4 cursor-pointer hover:shadow-lg transition-all"
                      >
                        <div className="text-[20px] font-serif text-[#0C1E36] tracking-widest mb-1">{course.name.toUpperCase()}</div>

                        <div className="flex items-center justify-center">
                          <div className="w-[85%] h-[240px] bg-transparent flex items-center justify-center overflow-hidden">
                            {/* Use provided stamp image assets from /public/images with explicit filename mapping */}
                            <img
                              src={`/images/${stampMap[course.id] ?? course.id}.png`}
                              alt={`${course.name} stamp`}
                              className="max-w-full max-h-full object-contain"
                            />
                          </div>
                        </div>

                        {/* decorative line */}
                        <div className="mt-3 mb-1 flex items-center justify-center gap-2">
                          <span className="block h-px w-8 bg-[#C49A45]" />
                          <span className="text-[#C49A45] text-sm">●</span>
                          <span className="block h-px w-8 bg-[#C49A45]" />
                        </div>

                        <div className="mt-auto w-full pb-2">
                          <div className="flex items-center justify-center gap-6 mb-1">
                            {['A1', 'A2'].map((lvl) => (
                              <div key={lvl} className="flex items-center gap-1">
                                <div className="text-sm font-serif text-[#0C1E36]">{lvl}</div>
                                <div style={{ color: progress[course.id]?.includes(lvl) ? '#C49A45' : '#9AA3AD' }}>{progress[course.id]?.includes(lvl) ? '✓' : '○'}</div>
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-center gap-6">
                            {['B1', 'B2'].map((lvl) => (
                              <div key={lvl} className="flex items-center gap-1">
                                <div className="text-sm font-serif text-[#0C1E36]">{lvl}</div>
                                <div className="text-slate-400">○</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
