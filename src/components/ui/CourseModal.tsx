'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Award, BookOpen, Clock, Briefcase, ArrowRight } from 'lucide-react';
import { LanguageCourse } from '../../types';

interface CourseModalProps {
  course: LanguageCourse | null;
  onClose: () => void;
  onApplyNow: (languageName: string) => void;
}

export const CourseModal: React.FC<CourseModalProps> = ({
  course,
  onClose,
  onApplyNow,
}) => {
  if (!course) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden my-8 border border-slate-100 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0B3D91] via-blue-900 to-slate-900 p-6 sm:p-8 text-white relative shrink-0">
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2.5 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-all"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-4xl">{course.flag}</span>
              <div>
                <span className="text-xs font-semibold px-2.5 py-1 bg-red-600/90 text-white rounded-full uppercase tracking-wider">
                  {course.badge}
                </span>
                <p className="text-xs text-blue-200 mt-1 font-medium">{course.nativeName}</p>
              </div>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {course.name} Language Program
            </h2>
            <p className="text-blue-100 text-sm sm:text-base mt-2 max-w-2xl">
              {course.fullDescription}
            </p>
          </div>

          {/* Body Content - Scrollable */}
          <div className="p-6 sm:p-8 space-y-8 overflow-y-auto flex-1">
            {/* Levels Ribbon */}
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#0B3D91]" /> Levels Available
              </h3>
              <div className="flex flex-wrap gap-2">
                {course.levelsOffered.map((lvl, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-blue-50 text-[#0B3D91] font-bold text-xs sm:text-sm rounded-xl border border-blue-100"
                  >
                    {lvl}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Highlights & Career Opportunities */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0B3D91] mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#E53935]" /> Key Program Highlights
                </h3>
                <ul className="space-y-2">
                  {course.keyHighlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0B3D91] mb-3 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#E53935]" /> Career & Global Prospects
                </h3>
                <ul className="space-y-2">
                  {course.careerProspects.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <ArrowRight className="w-4 h-4 text-[#0B3D91] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Detailed Level-by-Level Syllabus */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#E53935]" /> Course Curriculum Breakdown
              </h3>
              <div className="space-y-4">
                {course.syllabus.map((syll, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#0B3D91]/30 transition-all"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-[#0B3D91] text-white text-xs font-bold rounded-lg">
                          {syll.level}
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                          {syll.name}
                        </h4>
                      </div>
                      <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                        ⏱ {syll.duration}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mb-3">{syll.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {syll.topics.map((t, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md"
                        >
                          • {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Exam Preparation Badges */}
            {course.examPrep && course.examPrep.length > 0 && (
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-2">
                  Official Exam Preparation Included:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {course.examPrep.map((exam, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-emerald-600 text-white font-bold text-xs rounded-lg"
                    >
                      ✓ {exam}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer CTA */}
          <div className="p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
            <div>
              <p className="text-xs font-medium text-slate-500">Ready to begin this course?</p>
              <p className="text-sm font-bold text-slate-900">Batches starting this Monday at Nagpur & Bhandara</p>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="flex-1 sm:flex-initial px-5 py-3 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-200 transition-all border border-slate-300"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onClose();
                  onApplyNow(course.name);
                }}
                className="flex-1 sm:flex-initial px-6 py-3 bg-[#E53935] hover:bg-red-700 text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                Enroll in {course.name}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
