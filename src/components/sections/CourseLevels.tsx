'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Circle, ArrowRight } from 'lucide-react';

/* ─── Language Passport Data ─────────────────────────────── */
const passportLanguages = [
  {
    id: 'french',
    name: 'FRANCE',
    color: '#C0392B',
    bgColor: '#FDF8F5',
    stampColor: '#C0392B',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <g opacity="0.85">
          <line x1="40" y1="12" x2="27" y2="62" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="40" y1="12" x2="53" y2="62" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="26" y1="62" x2="54" y2="62" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="31" y1="40" x2="49" y2="40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="29" y1="52" x2="51" y2="52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="38" y1="40" x2="35" y2="52" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="42" y1="40" x2="45" y2="52" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="40" y1="8" x2="40" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    ),
    completedLevels: ['A1', 'A2'],
    pendingLevels: ['B1', 'B2'],
  },
  {
    id: 'german',
    name: 'GERMANY',
    color: '#C0392B',
    bgColor: '#FDF5F5',
    stampColor: '#C0392B',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <g opacity="0.85">
          <rect x="20" y="48" width="40" height="3" rx="1" fill="currentColor" />
          <rect x="22" y="28" width="36" height="3" rx="1" fill="currentColor" />
          <rect x="22" y="45" width="4" height="17" rx="1" fill="currentColor" />
          <rect x="30" y="45" width="4" height="17" rx="1" fill="currentColor" />
          <rect x="38" y="45" width="4" height="17" rx="1" fill="currentColor" />
          <rect x="46" y="45" width="4" height="17" rx="1" fill="currentColor" />
          <rect x="54" y="45" width="4" height="17" rx="1" fill="currentColor" />
          <path d="M18 28 L40 16 L62 28" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />
          <path d="M35 62 L35 50 Q40 44 45 50 L45 62" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <circle cx="40" cy="14" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
        </g>
      </svg>
    ),
    completedLevels: ['A1', 'A2'],
    pendingLevels: ['B1', 'B2'],
  },
  {
    id: 'italian',
    name: 'ITALY',
    color: '#27AE60',
    bgColor: '#F5FBF7',
    stampColor: '#27AE60',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <g opacity="0.85">
          <path d="M15 58 Q15 35 40 35 Q65 35 65 58" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M20 58 Q20 40 40 40 Q60 40 60 58" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <line x1="15" y1="58" x2="65" y2="58" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="15" y1="50" x2="65" y2="50" stroke="currentColor" strokeWidth="1.5" />
          <line x1="15" y1="44" x2="65" y2="44" stroke="currentColor" strokeWidth="1.5" />
        </g>
      </svg>
    ),
    completedLevels: ['A1', 'A2'],
    pendingLevels: ['B1', 'B2'],
  },
  {
    id: 'spanish',
    name: 'SPAIN',
    color: '#E67E22',
    bgColor: '#FDF8F2',
    stampColor: '#E67E22',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <g opacity="0.85">
          <line x1="40" y1="10" x2="40" y2="65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="30" y1="20" x2="30" y2="65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="50" y1="20" x2="50" y2="65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="22" y1="35" x2="22" y2="65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="58" y1="35" x2="58" y2="65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M38 10 L40 5 L42 10" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
          <path d="M28 20 L30 15 L32 20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
          <path d="M48 20 L50 15 L52 20" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
          <line x1="22" y1="65" x2="58" y2="65" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M27 50 Q30 45 33 50 L33 65" stroke="currentColor" strokeWidth="1" fill="none" />
          <path d="M47 50 Q50 45 53 50 L53 65" stroke="currentColor" strokeWidth="1" fill="none" />
        </g>
      </svg>
    ),
    completedLevels: ['A1', 'A2'],
    pendingLevels: ['B1', 'B2'],
  },
  {
    id: 'japanese',
    name: 'JAPAN',
    color: '#8E44AD',
    bgColor: '#FAF5FE',
    stampColor: '#8E44AD',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <g opacity="0.85">
          <line x1="18" y1="25" x2="62" y2="25" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <line x1="22" y1="32" x2="58" y2="32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="32" x2="28" y2="65" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="52" y1="32" x2="52" y2="65" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M15 25 Q18 22 22 25" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M65 25 Q62 22 58 25" stroke="currentColor" strokeWidth="2" fill="none" />
          <line x1="28" y1="48" x2="52" y2="48" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 2" />
        </g>
      </svg>
    ),
    completedLevels: ['A1', 'A2'],
    pendingLevels: ['B1', 'B2'],
  },
  {
    id: 'english',
    name: 'ENGLAND',
    color: '#7F8C8D',
    bgColor: '#F5F5F5',
    stampColor: '#7F8C8D',
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <g opacity="0.85">
          <rect x="31" y="22" width="18" height="38" rx="1" stroke="currentColor" strokeWidth="2" fill="none" />
          <path d="M28 22 L40 10 L52 22" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
          <line x1="28" y1="60" x2="52" y2="60" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="24" y1="63" x2="56" y2="63" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="40" cy="36" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
          <line x1="40" y1="33" x2="40" y2="36" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="40" y1="36" x2="43" y2="37" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="36" y="46" width="4" height="6" rx="0.5" stroke="currentColor" strokeWidth="1" fill="none" />
          <rect x="42" y="28" width="3" height="4" rx="0.5" stroke="currentColor" strokeWidth="1" fill="none" />
          <rect x="35" y="28" width="3" height="4" rx="0.5" stroke="currentColor" strokeWidth="1" fill="none" />
        </g>
      </svg>
    ),
    completedLevels: ['A1', 'A2'],
    pendingLevels: ['B1', 'B2'],
  },
];

/* ─── CEFR Level Detail Data ─────────────────────────────── */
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
      'Confidence building in public speaking',
    ],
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
      'Form simple past and present sentences',
    ],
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
      'Handle basic travel situations independently',
    ],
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
      'Describe experiences, dreams, hopes, and briefly give reasons for opinions',
    ],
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
      'Explain a viewpoint on a topical issue giving advantages and disadvantages',
    ],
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
      'Produce clear, well-structured, detailed text on complex subjects',
    ],
  },
];

/* ─── Helper: Level Progress Pill ───────────────────────── */
const LevelPill: React.FC<{ label: string; done: boolean; color: string }> = ({ label, done, color }) => (
  <span
    className="inline-flex items-center gap-0.5 text-[10px] font-bold font-mono tracking-wide"
    style={{ color: done ? color : '#94A3B8' }}
  >
    {label}
    {done ? (
      <Check className="w-2.5 h-2.5" strokeWidth={3} />
    ) : (
      <Circle className="w-2.5 h-2.5" strokeWidth={2.5} />
    )}
  </span>
);

/* ─── Main Component ─────────────────────────────────────── */
export const CourseLevels: React.FC = () => {
  const [activeTab, setActiveTab] = useState('a1');

  return (
    <section id="levels" className="bg-[#FAF8F5] relative overflow-hidden border-b border-[#C5A880]/15">

      {/* ══════════════════════════════════════════
          PART 1 — LANGUAGE PASSPORT BANNER
         ══════════════════════════════════════════ */}
      <div className="bg-[#0D1B2A] relative overflow-hidden">
        {/* Subtle diagonal texture */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(45deg, #C5A880 0px, #C5A880 1px, transparent 1px, transparent 10px)',
          }}
        />
        {/* Gold accent line top */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#B89047] to-transparent" />
      </div>

      {/* ══════════════════════════════════════════
          PART 2 — CEFR LEVEL PROGRESSION DETAILS
         ══════════════════════════════════════════ */}
      <div id="level-tabs-section" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B89047] block font-sans">
            CEFR INTERNATIONAL FRAMEWORK
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#0C1E36] tracking-wide">
            Structured Language Progression
            <span className="text-[#B89047]"> (A1 to C2)</span>
          </h2>
          <p className="text-slate-500 font-sans font-light text-sm sm:text-base">
            Track your journey from complete beginner to near-native fluency with clear milestone outcomes.
          </p>
        </div>

        {/* Visual Progress Track */}
        <div className="relative mb-10 hidden sm:block max-w-3xl mx-auto">
          <div className="absolute top-[10px] left-8 right-8 h-0.5 bg-gradient-to-r from-[#6B7280] via-[#B89047] to-[#C0392B]" />
          <div className="relative flex justify-between items-start px-6">
            {[
              { label: 'Jr.', sublabel: 'Ages 7–12', color: '#6B7280' },
              { label: 'A1', sublabel: 'Beginner', color: '#27AE60' },
              { label: 'A2', sublabel: 'Elementary', color: '#2ECC71' },
              { label: 'B1', sublabel: 'Intermediate', color: '#F39C12' },
              { label: 'B2', sublabel: 'Upper-Int.', color: '#E67E22' },
              { label: 'C1–C2', sublabel: 'Advanced', color: '#C0392B' },
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div
                  className="w-5 h-5 rounded-full border-2 border-white shadow-md flex items-center justify-center"
                  style={{ background: step.color }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-white/70" />
                </div>
                <span className="text-[9px] font-black font-sans text-center leading-tight" style={{ color: step.color }}>
                  {step.label}
                </span>
                <span className="text-[8px] font-sans text-slate-400 text-center leading-tight whitespace-nowrap">
                  {step.sublabel}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Level Tabs */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {levels.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-5 py-3 rounded-sm font-sans font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap border flex items-center gap-2 shrink-0 cursor-pointer ${isActive
                  ? 'bg-[#0C1E36] text-white border-[#0C1E36] shadow-lg'
                  : 'bg-white text-slate-600 border-[#C5A880]/30 hover:bg-[#F4F0E6]/60 hover:border-[#B89047]/40'
                  }`}
              >
                <span>{item.level}</span>
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded-sm font-sans font-bold ${isActive ? 'bg-[#B89047] text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                >
                  {item.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Level Detail Card */}
        <AnimatePresence mode="wait">
          {levels.map((item) => {
            if (item.id !== activeTab) return null;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-[#F4F0E6]/90 to-[#EDE8DC]/60 p-8 sm:p-10 rounded-sm border border-[#C5A880]/25 max-w-4xl mx-auto shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-[#C5A880]/20">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-1 bg-[#B89047] text-white text-[10px] font-sans font-bold uppercase tracking-wider rounded-sm">
                        {item.level}
                      </span>
                      <span className="text-xs font-medium text-slate-500 font-sans">{item.sub}</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-serif font-medium text-[#0C1E36] tracking-wide">
                      {item.title}
                    </h3>
                  </div>
                  <div className="px-4 py-2.5 bg-white rounded-sm border border-[#C5A880]/25 text-xs font-bold text-[#0C1E36] font-sans shadow-sm">
                    ⏱ Duration: {item.duration}
                  </div>
                </div>

                <p className="text-sm text-slate-600 font-sans font-light leading-relaxed mb-6">
                  {item.desc}
                </p>

                <div>
                  <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#B89047] mb-4">
                    Target Competencies & Outcome Skills:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {item.skills.map((skill, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.07 }}
                        className="p-3.5 bg-white rounded-sm border border-slate-100 text-xs sm:text-sm text-slate-700 flex items-start gap-2.5 shadow-sm hover:border-[#C5A880]/40 transition-colors"
                      >
                        <Check className="w-4 h-4 text-[#B89047] shrink-0 mt-0.5" />
                        <span className="font-sans font-light">{skill}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
};
