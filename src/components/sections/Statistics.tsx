'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Counter } from '../ui/Counter';
import { Calendar, Users, Globe, MapPin, Smile } from 'lucide-react';

export const Statistics: React.FC = () => {
  const stats = [
    { end: 15, suffix: '+', label: 'Years Experience', sub: 'Est. 2009', icon: Calendar },
    { end: 1000, suffix: '+', label: 'Students Trained', sub: 'Fluency Guaranteed', icon: Users },
    { end: 6, suffix: '+', label: 'Global Languages', sub: 'CEFR Standardized', icon: Globe },
    { end: 2, suffix: '', label: 'Academy Branches', sub: 'Nagpur & Bhandara', icon: MapPin },
    { end: 98, suffix: '%', label: 'Student Satisfaction', sub: 'Verified Feedback', icon: Smile },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-[#0B3D91] via-blue-900 to-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8 text-center">
          {stats.map((st, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="p-4 sm:p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all flex flex-col items-center justify-center space-y-2"
            >
              <div className="w-10 h-10 rounded-xl bg-[#E53935] text-white flex items-center justify-center shadow-md">
                <st.icon className="w-5 h-5" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white">
                <Counter end={st.end} suffix={st.suffix} />
              </div>
              <p className="text-xs sm:text-sm font-bold text-blue-100">{st.label}</p>
              <p className="text-[10px] text-blue-200/80 font-medium">{st.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
