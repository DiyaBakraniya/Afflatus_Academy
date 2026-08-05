'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, UserCheck, CheckSquare, Presentation, Mic, Award, ShieldCheck, Briefcase } from 'lucide-react';

export const LearningProcess: React.FC = () => {
  const steps = [
    { num: '01', title: 'Enquiry', desc: 'Submit inquiry online or visit our Nagpur / Bhandara branch.', icon: MessageSquare },
    { num: '02', title: 'Counseling', desc: 'Free 1-on-1 assessment to select the ideal language & CEFR level.', icon: UserCheck },
    { num: '03', title: 'Admission', desc: 'Enroll into morning, evening, or weekend flexible batch slots.', icon: CheckSquare },
    { num: '04', title: 'Classes', desc: 'Interactive smart classroom sessions with native-aligned faculty.', icon: Presentation },
    { num: '05', title: 'Practice', desc: '80% focus on speaking, accent, roleplay & listening exercises.', icon: Mic },
    { num: '06', title: 'Examination', desc: 'Structured internal level tests and mock JLPT/Goethe/DELF exams.', icon: Award },
    { num: '07', title: 'Certification', desc: 'Earn internationally valid Afflatus Autonomous Academy certificates.', icon: ShieldCheck },
    { num: '08', title: 'Career Support', desc: 'Resume building, visa interview prep, and overseas admission support.', icon: Briefcase },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3.5 py-1.5 bg-blue-50 text-[#0B3D91] font-extrabold text-xs rounded-full uppercase tracking-wider border border-blue-100">
            Student Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Your 8-Step Path to Global Language Mastery
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            A structured, transparent roadmap from initial inquiry to career success.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md hover:border-[#0B3D91]/30 transition-all relative group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-black text-slate-300 group-hover:text-[#E53935] transition-colors">
                  {step.num}
                </span>
                <div className="w-10 h-10 rounded-xl bg-white text-[#0B3D91] border border-slate-200 flex items-center justify-center shadow-2xs group-hover:bg-[#0B3D91] group-hover:text-white transition-all">
                  <step.icon className="w-5 h-5" />
                </div>
              </div>

              <h3 className="font-bold text-slate-900 text-base mb-1">
                {step.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
