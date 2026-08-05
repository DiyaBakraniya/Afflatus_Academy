'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Award, MapPin } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data/academyData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-3.5 py-1.5 bg-blue-50 text-[#0B3D91] font-extrabold text-xs rounded-full uppercase tracking-wider border border-blue-100">
            Student Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Hear From Our Proud Graduates
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Discover how Afflatus Academy helped students achieve international certifications, job placements, and study abroad visas.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between relative group"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-slate-100 group-hover:text-blue-100 transition-colors pointer-events-none" />

              <div className="space-y-4 relative z-10">
                {/* Rating & Language Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="px-3 py-1 bg-blue-50 text-[#0B3D91] font-extrabold text-xs rounded-full border border-blue-100">
                    {t.language}
                  </span>
                </div>

                <p className="text-slate-700 text-sm italic leading-relaxed">
                  "{t.quote}"
                </p>

                {/* Achievement Badge */}
                <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>{t.achievement}</span>
                </div>
              </div>

              {/* Student Profile Row */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-100 mt-6">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#0B3D91]"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                  <p className="text-xs text-slate-500">{t.role}</p>
                  <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#E53935]" /> {t.branch} Branch
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
