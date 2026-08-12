'use client';

import React, { useState } from 'react';
import { Logo } from '../brand/Logo';
import { Mail, Send, Check } from 'lucide-react';
import { BRANCHES_DATA } from '../../data/academyData';

const FacebookIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.518 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#FAF8F5] text-slate-700 pt-16 pb-12 border-t border-[#C5A880]/20 relative overflow-hidden">
      
      {/* 1. Global Monuments SVG Line Art Sketch at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-0 opacity-15 md:opacity-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <svg viewBox="0 0 1200 120" className="w-full h-20 sm:h-24 text-[#C5A880] stroke-[1] fill-none" stroke="currentColor">
          {/* Ground line */}
          <line x1="0" y1="110" x2="1200" y2="110" />
          
          {/* Windmill */}
          <path d="M50 110 L65 60 H85 L100 110 M75 60 L75 45 M50 35 L100 55 M100 35 L50 55" />
          
          {/* Eiffel Tower (Paris) */}
          <path d="M180 110 L210 20 H225 L255 110 M195 110 Q218 80 240 110 M200 75 H235 M205 50 H230" />
          
          {/* Colosseum (Rome) */}
          <path d="M360 110 V75 Q360 65 410 65 T460 75 V110 M380 110 V85 H395 V110 M425 110 V85 H440 V110 M370 90 H450" />
          
          {/* Big Ben (London) */}
          <path d="M570 110 V30 H600 V110 M570 30 L585 10 L600 30 M578 45 H592 V55 H578 Z M585 38 V48 M580 43 H590" />
          
          {/* Taj Mahal */}
          <path d="M720 110 V80 H840 V110 M730 80 V90 H830 V80 M780 80 C760 80 755 55 780 55 C805 55 800 80 780 80 Z M710 110 V60 M710 60 Q710 55 712 55 M850 110 V60 M850 60 Q850 55 852 55" />
          
          {/* Pagoda */}
          <path d="M960 110 V95 M1010 110 V95 M945 95 Q985 95 1025 95 L1010 80 M960 80 L955 80 Q985 80 1015 80 L1000 65 M970 65 L965 65 Q985 65 1005 65 L995 50 M975 50 L985 35 L995 50" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#C5A880]/20">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Logo size="lg" />
            <p className="text-slate-500 font-sans font-light text-sm leading-relaxed max-w-sm">
              Premier autonomous academy of foreign languages since 2009. We offer comprehensive, CEFR-aligned training to unlock international careers and educational pathways.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif font-medium text-[#0C1E36] text-sm uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs font-sans text-slate-500 font-medium">
              <li><a href="#about" className="hover:text-[#B89047] transition-all">About Us</a></li>
              <li><a href="#courses" className="hover:text-[#B89047] transition-all">Courses</a></li>
              <li><a href="#why-us" className="hover:text-[#B89047] transition-all">Why Choose Us</a></li>
              <li><a href="#levels" className="hover:text-[#B89047] transition-all">Path to Mastery</a></li>
              <li><a href="#testimonials" className="hover:text-[#B89047] transition-all">Testimonials</a></li>
              <li><a href="#contact" className="hover:text-[#B89047] transition-all">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Our Courses */}
          <div className="space-y-4">
            <h4 className="font-serif font-medium text-[#0C1E36] text-sm uppercase tracking-wider">
              Our Courses
            </h4>
            <ul className="space-y-2.5 text-xs font-sans text-slate-500 font-medium">
              <li><a href="#courses" className="hover:text-[#B89047] transition-all">🇬🇧 English</a></li>
              <li><a href="#courses" className="hover:text-[#B89047] transition-all">🇫🇷 French</a></li>
              <li><a href="#courses" className="hover:text-[#B89047] transition-all">🇩🇪 German</a></li>
              <li><a href="#courses" className="hover:text-[#B89047] transition-all">🇯🇵 Japanese</a></li>
              <li><a href="#courses" className="hover:text-[#B89047] transition-all">🇪🇸 Spanish</a></li>
              <li><a href="#courses" className="hover:text-[#B89047] transition-all">🇮🇹 Italian</a></li>
            </ul>
          </div>

          {/* Column 4: Stay Connected & Newsletter */}
          <div className="space-y-4">
            <h4 className="font-serif font-medium text-[#0C1E36] text-sm uppercase tracking-wider">
              Stay Connected
            </h4>
            <p className="text-xs text-slate-500 font-light font-sans">
              Subscribe to our newsletter for updates and offers.
            </p>
            
            {/* Newsletter input */}
            <form onSubmit={handleSubscribe} className="flex max-w-xs relative border border-[#C5A880]/30 rounded-sm overflow-hidden bg-white">
              <input
                type="email"
                required
                placeholder="Your Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-3 pr-10 py-2 bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none font-sans"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 bottom-0 px-3 bg-[#0C1E36] hover:bg-slate-800 text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Subscribe"
              >
                {subscribed ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Send className="w-3.5 h-3.5" />}
              </button>
            </form>

            {/* Social media icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://www.facebook.com/Afflatusacademy"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#C5A880]/30 text-slate-500 hover:text-[#0C1E36] hover:border-[#0C1E36] flex items-center justify-center transition-all"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://instagram.com/academyafflatus"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#C5A880]/30 text-slate-500 hover:text-[#0C1E36] hover:border-[#0C1E36] flex items-center justify-center transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#C5A880]/30 text-slate-500 hover:text-[#0C1E36] hover:border-[#0C1E36] flex items-center justify-center transition-all"
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#C5A880]/30 text-slate-500 hover:text-[#0C1E36] hover:border-[#0C1E36] flex items-center justify-center transition-all"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 pb-4 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Afflatus™ Autonomous Academy of Foreign Languages. All rights reserved.</p>
          <p className="font-sans font-light tracking-wide text-slate-500">
            Designed with passion for global learners.
          </p>
        </div>

      </div>
    </footer>
  );
};
