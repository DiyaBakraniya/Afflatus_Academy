'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Check, Layers, ChevronRight } from 'lucide-react';

export const CourseLevels: React.FC = () => {
  const [activeTab, setActiveTab] = useState('a1');

  const levels = [
    {
      id: 'jr',
      level: 'Jr. Level',
      sub: 'Ages 7–12',
      title: 'Young Explorers Foundation',
      duration: '2 Months',
      desc: 'Fun, story-driven basic reading, writing, pronunciation, and everyday communication for kids.',
      skills: [
        'Phonics, alphabet & correct pronunciation',
        'Basic vocabulary & picture recognition',
        'Simple greetings & self-introductions',
        'Confidence building in public speaking'
      ]
    },
    {
      id: 'a1',
      level: 'A1 Level',
      sub: 'Beginner',
      title: 'Breakthrough & Daily Basics',
      duration: '2 to 2.5 Months',
      desc: 'Understanding and using familiar everyday expressions and very basic phrases for immediate needs.',
      skills: [
        'Introduce yourself and ask basic questions about personal details',
        'Understand simple spoken sentences at slow speeds',
        'Read basic signs, menus, and short notices',
        'Form simple past and present sentences'
      ]
    },
    {
      id: 'a2',
      level: 'A2 Level',
      sub: 'Elementary',
      title: 'Routine Social Interactions',
      duration: '2.5 Months',
      desc: 'Improved fluency with the ability to express ideas and understand general content on familiar topics.',
      skills: [
        'Communicate in simple, routine tasks requiring direct exchange of information',
        'Describe family, immediate environment, shopping, and work background',
        'Write short personal emails and thank-you notes',
        'Handle basic travel situations independently'
      ]
    },
    {
      id: 'b1',
      level: 'B1 Level',
      sub: 'Intermediate',
      title: 'Independent Communicator',
      duration: '3 to 3.5 Months',
      desc: 'Confident communication in everyday, travel, and professional work situations.',
      skills: [
        'Understand main points of clear standard speech on work or school topics',
        'Deal with most situations likely to arise while traveling in target country',
        'Produce connected text on topics of personal interest or professional domain',
        'Describe experiences, dreams, hopes, and briefly give reasons for opinions'
      ]
    },
    {
      id: 'b2',
      level: 'B2 Level',
      sub: 'Upper-Intermediate',
      title: 'Vantage & Corporate Fluency',
      duration: '3.5 to 4 Months',
      desc: 'Advanced fluency with strong reading, writing, and analytical speaking skills for jobs & degrees.',
      skills: [
        'Understand main ideas of complex texts on both concrete and abstract topics',
        'Interact with native speakers with a degree of fluency and spontaneity without strain',
        'Produce clear, detailed text on a wide range of subjects',
        'Explain a viewpoint on a topical issue giving advantages and disadvantages'
      ]
    },
    {
      id: 'c1',
      level: 'C1 & C2 Level',
      sub: 'Advanced Mastery',
      title: 'Near-Native Professional Expertise',
      duration: '4 Months',
      desc: 'Near-native proficiency required for academic research, executive leadership, and publishing.',
      skills: [
        'Understand a wide range of demanding, longer texts and recognize implicit meaning',
        'Express ideas fluently and spontaneously without much obvious searching for expressions',
        'Use language flexibly and effectively for social, academic, and professional purposes',
        'Produce clear, well-structured, detailed text on complex subjects'
      ]
    }
  ];

  return (
    <section id="levels" className="py-20 bg-white relative overflow-hidden border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3.5 py-1.5 bg-blue-50 text-[#0B3D91] font-extrabold text-xs rounded-full uppercase tracking-wider border border-blue-100">
            CEFR International Framework
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Structured Language Progression (A1 to C2)
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Track your journey from complete beginner to near-native fluency with clear milestone outcomes.
          </p>
        </div>

        {/* Level Progression Tabs Header */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {levels.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all whitespace-nowrap border flex items-center gap-2 shrink-0 ${
                  isActive
                    ? 'bg-[#0B3D91] text-white border-[#0B3D91] shadow-md'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{item.level}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded ${isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'}`}>
                  {item.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Level Card Display */}
        {levels.map((item) => {
          if (item.id !== activeTab) return null;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-gradient-to-br from-slate-50 to-blue-50/40 p-8 sm:p-10 rounded-3xl border border-blue-100/80 shadow-md max-w-4xl mx-auto"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-200/80">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-3 py-1 bg-[#E53935] text-white text-xs font-extrabold rounded-lg">
                      {item.level}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{item.sub}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                </div>
                <div className="px-4 py-2 bg-white rounded-xl border border-slate-200 shadow-2xs text-xs font-bold text-[#0B3D91]">
                  ⏱ Duration: {item.duration}
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                {item.desc}
              </p>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0B3D91] mb-4">
                  Target Competencies & Outcome Skills:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {item.skills.map((skill, i) => (
                    <div
                      key={i}
                      className="p-3 bg-white rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 flex items-start gap-2.5 shadow-2xs"
                    >
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
