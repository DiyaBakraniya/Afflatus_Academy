'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  const pillars = [
    {
      title: 'Expert Trainers',
      desc: 'Learn from certified native speaking professionals.',
      // Gold line art university/cap icon
      icon: (
        <svg className="w-10 h-10 text-[#B89047]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.25">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14v7" />
        </svg>
      )
    },
    {
      title: 'Proven Methodology',
      desc: 'Practical & immersive learning for real-life conversations.',
      // Gold line art book icon
      icon: (
        <svg className="w-10 h-10 text-[#B89047]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.25">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    {
      title: 'Global Community',
      desc: 'Join a diverse community of language learners.',
      // Gold line art globe icon
      icon: (
        <svg className="w-10 h-10 text-[#B89047]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.25">
          <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.6 9h16.8M3.6 15h16.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11.5 3a17 17 0 0 0 0 18M12.5 3a17 17 0 0 1 0 18" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: 'Certified Courses',
      desc: 'Recognized certifications to boost your career.',
      // Gold line art certificate icon
      icon: (
        <svg className="w-10 h-10 text-[#B89047]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.25">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    }
  ];

  return (
    <section id="about" className="py-20 bg-[#FAF8F5] relative overflow-hidden border-b border-[#C5A880]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B89047] block">
            ABOUT AFFLATUS ACADEMY
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#0C1E36] tracking-wide">
            15+ Years of Delivering Excellence in Language Education
          </h2>
          <p className="text-slate-600 font-sans font-light text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            We blend European teaching standards with modern learning techniques to help you communicate with confidence anywhere in the world.
          </p>
        </div>

        {/* 4 Pillars Aligned in a Row with Dividers */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-y-12 md:gap-y-0 relative">
          {pillars.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center px-6 relative group"
            >
              {/* Divider lines on desktop */}
              {idx > 0 && (
                <div className="hidden md:block absolute left-0 top-4 bottom-4 w-px bg-[#C5A880]/20" />
              )}

              {/* Icon Container */}
              <div className="mb-5 transition-transform group-hover:scale-105 duration-300">
                {item.icon}
              </div>

              {/* Heading */}
              <h3 className="font-serif font-medium text-lg text-[#0C1E36] mb-2 tracking-wide">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs text-slate-500 font-sans font-light leading-relaxed max-w-[200px]">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
