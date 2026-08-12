'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { User, MessageCircle, BookOpen, Headphones, Award, Globe } from 'lucide-react';

export const LearningProcess: React.FC = () => {
  const steps = [
    {
      num: '1',
      title: 'Assess',
      desc: 'We evaluate your current level',
      icon: User
    },
    {
      num: '2',
      title: 'Learn',
      desc: 'Engage with interactive lessons',
      icon: MessageCircle
    },
    {
      num: '3',
      title: 'Practice',
      desc: 'Real conversations & exercises',
      icon: BookOpen
    },
    {
      num: '4',
      title: 'Immerse',
      desc: 'Experience cultural immersion',
      icon: Headphones
    },
    {
      num: '5',
      title: 'Certify',
      desc: 'Achieve recognized certifications',
      icon: Award
    },
    {
      num: '6',
      title: 'Achieve',
      desc: 'Unlock global opportunities',
      icon: Globe
    }
  ];

  return (
    <section id="levels" className="py-24 bg-[#FAF8F5] relative overflow-hidden border-b border-[#C5A880]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-3">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B89047] block">
            YOUR 6-STEP PATH TO GLOBAL LANGUAGE MASTERY
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#0C1E36] tracking-wide">
            A Proven Roadmap from First Lesson to Full Fluency
          </h2>
          <p className="text-slate-600 font-sans font-light text-sm sm:text-base">
            Our structured method ensures you absorb language naturally through cultural and conversational pathways.
          </p>
        </div>

        {/* 6 Steps Timeline (Horizontal on desktop, Vertical on mobile) */}
        <div className="relative">
          
          {/* Horizontal Line (Desktop) */}
          <div className="hidden lg:block absolute left-[8%] right-[8%] top-8 h-[2px] bg-[#C5A880]/30 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-y-12 lg:gap-y-0 gap-x-6 relative z-10">
            {steps.map((step, idx) => {
              const IconComponent = step.icon;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                  className="flex flex-col items-center text-center group"
                >
                  {/* Step Circle with Icon */}
                  <div className="w-16 h-16 rounded-full border border-[#C5A880] bg-[#FAF8F5] flex items-center justify-center text-[#B89047] shadow-xs group-hover:bg-[#B89047] group-hover:text-white transition-all duration-300 relative z-10">
                    <IconComponent className="w-6 h-6 stroke-[1.25]" />
                  </div>

                  {/* Text Details */}
                  <div className="mt-5 space-y-1.5 px-2">
                    <h3 className="font-serif font-medium text-base text-[#0C1E36] tracking-wide">
                      {step.num}. {step.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-sans font-light leading-relaxed max-w-[150px] mx-auto">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
