'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, ArrowRight, Award, CheckCircle } from 'lucide-react';
import { LANGUAGES_DATA } from '../../data/academyData';
import { LanguageCourse } from '../../types';

interface LanguagesProps {
  onSelectCourse: (course: LanguageCourse) => void;
  onOpenApply: (langName: string) => void;
}

export const Languages: React.FC<LanguagesProps> = ({
  onSelectCourse,
  onOpenApply,
}) => {
  return (
    <section id="courses" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3.5 py-1.5 bg-red-50 text-[#E53935] font-extrabold text-xs rounded-full uppercase tracking-wider border border-red-100">
            Language Programs
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Explore Our World-Class Foreign Language Courses
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Master listening, speaking, reading, and writing under certified faculty with internationally recognized diploma preparations.
          </p>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LANGUAGES_DATA.map((course, idx) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all flex flex-col justify-between group"
            >
              {/* Card Header Banner */}
              <div className={`p-6 bg-gradient-to-br ${course.gradient} text-white relative`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-5xl">{course.flag}</span>
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-[11px] font-bold rounded-full border border-white/20">
                    {course.badge}
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold text-white">{course.name}</h3>
                <p className="text-xs text-white/80 font-medium">{course.nativeName}</p>
              </div>

              {/* Card Content */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {course.shortDescription}
                  </p>

                  {/* Level Badges */}
                  <div className="mb-4">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Levels Offered:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {course.levelsOffered.map((lvl, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-md"
                        >
                          {lvl}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Exam Prep Tag */}
                  {course.examPrep && (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>Prep for {course.examPrep.join(', ')}</span>
                    </div>
                  )}
                </div>

                {/* Card Action Buttons */}
                <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => onSelectCourse(course)}
                    className="w-full py-2.5 px-3 bg-slate-100 hover:bg-blue-50 text-[#0B3D91] font-bold text-xs rounded-xl transition-all border border-slate-200 hover:border-blue-200 text-center"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => onOpenApply(course.name)}
                    className="w-full py-2.5 px-3 bg-[#E53935] hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-1 group-hover:bg-red-600"
                  >
                    <span>Enroll Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
