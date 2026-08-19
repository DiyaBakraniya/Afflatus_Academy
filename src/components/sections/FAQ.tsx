'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, HelpCircle } from 'lucide-react';
import { FAQ_DATA } from '../../data/academyData';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string>('f1');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleAcc = (id: string) => {
    setOpenId(openId === id ? '' : id);
  };

  const filteredFaqs = FAQ_DATA.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 bg-[#FAF8F5] relative overflow-hidden border-b border-[#C5A880]/15">
      <div className="max-w-4xl mx-auto px-4 3xl:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-lg font-bold tracking-[0.25em] uppercase text-[#B89047] block">
            FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#0C1E36] tracking-wide">
            Got Questions? We Have Answers.
          </h2>
          <p className="text-slate-600 font-sans font-light text-sm sm:text-base">
            Find everything you need to know about our courses, certifications, and admission process.
          </p>

          {/* Search bar */}
          <div className="relative max-w-md mx-auto pt-4">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-7" />
            <input
              type="text"
              placeholder="Search questions (e.g. online, fees, JLPT, Goethe)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white rounded-sm border border-[#C5A880]/30 focus:border-[#B89047] outline-none text-slate-700 text-xs font-sans font-light transition-all"
            />
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs font-sans font-light">
              No questions found matching "{searchTerm}". Please feel free to contact us directly!
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-sm border border-[#C5A880]/20 overflow-hidden transition-all shadow-xs"
                >
                  <button
                    onClick={() => toggleAcc(faq.id)}
                    className="w-full p-4 4xl:p-10 text-left flex items-center justify-between gap-4 font-serif font-medium text-[#0C1E36] text-base hover:text-[#B89047] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-[#B89047] shrink-0 stroke-[1.5]" />
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#B89047]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-6 pb-6 pt-2 text-slate-500 font-sans font-light text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
