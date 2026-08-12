'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MapPin, ChevronRight, GraduationCap } from 'lucide-react';
import { Logo } from '../brand/Logo';

interface NavbarProps {
  onOpenApply: (lang?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenApply }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active section observer
      const sections = ['home', 'about', 'courses', 'why-us', 'levels', 'testimonials', 'gallery', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Courses', href: '#courses', id: 'courses' },
    { label: 'Why Us', href: '#why-us', id: 'why-us' },
    { label: 'Levels', href: '#levels', id: 'levels' },
    { label: 'Testimonials', href: '#testimonials', id: 'testimonials' },
    { label: 'Gallery', href: '#gallery', id: 'gallery' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-[#0C1E36] text-white text-xs py-2 px-4 border-b border-[#C5A880]/25 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#B89047]" /> Branches: Nagpur & Bhandara
            </span>
            <span className="flex items-center gap-1.5 font-medium text-slate-300">
              <Phone className="w-3.5 h-3.5 text-[#B89047]" /> +91 93072 36932 / +91 74472 90373
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span className="font-semibold text-[#B89047]">Est. 2009</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Admissions Open 2026
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md shadow-md py-3 border-b border-[#C5A880]/20'
            : 'bg-[#FAF8F5] py-4 border-b border-[#C5A880]/15'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center focus:outline-none">
            <Logo size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`px-3 py-2 text-xs font-bold tracking-wider uppercase transition-all relative ${
                    isActive
                      ? 'text-[#0C1E36]'
                      : 'text-slate-600 hover:text-[#0C1E36]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute -bottom-1.5 left-3 right-3 h-0.5 bg-[#B89047] rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action Button & Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenApply()}
              className="hidden sm:inline-flex items-center gap-2 px-6 py-2.5 bg-[#0C1E36] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition-all"
            >
              Enroll Now
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#0C1E36] hover:bg-slate-100 transition-all focus:outline-none"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FAF8F5] border-b border-[#C5A880]/20 shadow-xl overflow-hidden fixed inset-x-0 top-[60px] z-30"
          >
            <div className="p-5 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between p-3 rounded-lg font-bold text-xs tracking-wider uppercase transition-all ${
                    activeSection === link.id
                      ? 'bg-[#F4F0E6] text-[#0C1E36]'
                      : 'text-slate-600 hover:bg-[#F4F0E6]/50'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </a>
              ))}
              <div className="pt-3 border-t border-[#C5A880]/20">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenApply();
                  }}
                  className="w-full py-3 bg-[#0C1E36] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition-all flex items-center justify-center gap-2"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
