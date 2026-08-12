'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Counter } from '../ui/Counter';

export const Statistics: React.FC = () => {
  const stats = [
    { end: 15, suffix: '+', label: 'Years of Excellence' },
    { end: 1000, suffix: '+', label: 'Expert Trainers & Alumni' },
    { end: 20, suffix: '+', label: 'Active Language Batches' },
    { end: 50, suffix: 'K+', label: 'Happy Learners' },
  ];

  return (
    <section className="pt-20 pb-8 bg-[#0C1E36] text-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#B89047]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 lg:gap-y-0 gap-x-6 text-center">
          {stats.map((st, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="space-y-1 relative"
            >
              {/* Divider lines between items on desktop */}
              {idx > 0 && (
                <div className="hidden lg:block absolute left-0 top-2 bottom-2 w-px bg-slate-700/40" />
              )}
              
              <div className="text-4xl sm:text-5xl font-serif font-light text-[#C5A880]">
                <Counter end={st.end} suffix={st.suffix} />
              </div>
              <p className="text-xs sm:text-sm font-sans font-light text-slate-300 tracking-wider">
                {st.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
