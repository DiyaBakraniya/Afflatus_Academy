'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GALLERY_DATA } from '../../data/academyData';
import { GalleryItem } from '../../types';
import { X, Eye } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Classroom', 'Events', 'Workshops', 'Cultural Activities', 'Certificates'];

  const filteredItems = selectedCategory === 'All'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-24 bg-[#FAF8F5] relative overflow-hidden border-b border-[#C5A880]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B89047] block">
            LIFE AT AFFLATUS
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#0C1E36] tracking-wide">
            Academy Gallery & Activities Showcase
          </h2>
          <p className="text-slate-600 font-sans font-light text-sm sm:text-base">
            Take a glimpse into our smart classrooms, cultural events, workshops, and graduation ceremonies.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-sm text-xs font-sans font-bold uppercase tracking-wider transition-all border cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0C1E36] text-white border-[#0C1E36]'
                  : 'bg-white text-slate-600 border-[#C5A880]/30 hover:bg-[#F4F0E6]/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-sm overflow-hidden border border-[#C5A880]/20 cursor-pointer bg-slate-900 h-64 shadow-xs"
                onClick={() => setActiveItem(item)}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1E36]/90 via-[#0C1E36]/20 to-transparent p-5 flex flex-col justify-end text-white">
                  <span className="text-[9px] font-sans font-bold uppercase tracking-wider bg-[#B89047] px-2.5 py-0.5 rounded-sm w-max mb-1.5">
                    {item.category}
                  </span>
                  <h3 className="font-serif font-medium text-base text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity line-clamp-1 mt-1 font-sans font-light">
                    {item.caption}
                  </p>
                </div>
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/20 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <div
            className="fixed inset-0 z-50 bg-[#0C1E36]/95 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="relative max-w-3xl w-full bg-[#0C1E36] rounded-sm overflow-hidden shadow-2xl border border-[#C5A880]/20"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-10 p-2 text-white bg-black/40 hover:bg-black/60 rounded-full transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="w-full max-h-[70vh] object-cover"
              />
              <div className="p-6 text-white bg-[#0C1E36]">
                <span className="text-[10px] font-sans font-bold text-[#B89047] uppercase tracking-wider">
                  {activeItem.category}
                </span>
                <h3 className="text-xl font-serif font-medium text-white mt-1">{activeItem.title}</h3>
                <p className="text-xs text-slate-300 font-sans font-light mt-2 leading-relaxed">{activeItem.caption}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
