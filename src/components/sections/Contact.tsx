'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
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

export const Contact: React.FC = () => {
  const [activeBranch, setActiveBranch] = useState('nagpur');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formValues, setFormValues] = useState({
    name: '',
    phone: '',
    email: '',
    branch: 'Nagpur',
    message: '',
  });

  const currentBranch = BRANCHES_DATA.find((b) => b.id === activeBranch) || BRANCHES_DATA[0];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#FAF8F5] relative overflow-hidden border-b border-[#C5A880]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#B89047] block">
            CONTACT & LOCATION
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#0C1E36] tracking-wide">
            Visit Our Branches or Get in Touch Today
          </h2>
          <p className="text-slate-600 font-sans font-light text-sm sm:text-base">
            Have questions about course timings, fees, or certifications? Reach out to our counseling desk!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Branch Locator & Contact Details */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Branch Selector Tabs */}
            <div className="flex items-center gap-2 p-1 bg-[#F4F0E6] rounded-sm">
              {BRANCHES_DATA.map((b) => (
                <button
                  key={b.id}
                  onClick={() => setActiveBranch(b.id)}
                  className={`flex-1 py-2.5 text-xs font-sans font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                    activeBranch === b.id
                      ? 'bg-white text-[#0C1E36] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {b.name.split(' ')[0]} Branch
                </button>
              ))}
            </div>

            {/* Branch Detail Card */}
            <div className="bg-[#F4F0E6]/80 p-6 sm:p-8 rounded-sm border border-[#C5A880]/20 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-serif font-medium text-[#0C1E36] tracking-wide">{currentBranch.name}</h3>
                <span className="px-2.5 py-1 bg-[#B89047] text-white text-[10px] font-sans font-bold uppercase tracking-wider rounded-sm">
                  Open Today
                </span>
              </div>

              <div className="space-y-4 text-sm text-slate-700 font-sans font-light">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#B89047] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-sans font-bold text-[#0C1E36] text-[10px] uppercase tracking-wider mb-0.5">Address</p>
                    <p className="text-slate-600 text-xs sm:text-sm">{currentBranch.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#B89047] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-sans font-bold text-[#0C1E36] text-[10px] uppercase tracking-wider mb-0.5">Helpline</p>
                    <div className="flex flex-wrap gap-3 font-bold text-[#0C1E36] text-xs sm:text-sm">
                      <a href={`tel:${currentBranch.phone.replace(/\s+/g, '')}`} className="hover:text-[#B89047] transition-all">
                        {currentBranch.phone}
                      </a>
                      <span className="text-slate-300">/</span>
                      <a href={`tel:${currentBranch.altPhone.replace(/\s+/g, '')}`} className="hover:text-[#B89047] transition-all">
                        {currentBranch.altPhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#B89047] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-sans font-bold text-[#0C1E36] text-[10px] uppercase tracking-wider mb-0.5">Official Email</p>
                    <a href={`mailto:${currentBranch.email}`} className="text-[#0C1E36] font-bold hover:text-[#B89047] transition-all text-xs sm:text-sm">
                      {currentBranch.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#B89047] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-sans font-bold text-[#0C1E36] text-[10px] uppercase tracking-wider mb-0.5">Working Hours</p>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{currentBranch.hours}</p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-[#C5A880]/15 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500 font-sans">Follow Official Handles:</span>
                <div className="flex items-center gap-2">
                  <a
                    href="https://www.facebook.com/Afflatusacademy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full border border-[#C5A880]/30 text-slate-500 hover:text-[#0C1E36] hover:border-[#0C1E36] transition-all"
                    aria-label="Facebook"
                  >
                    <FacebookIcon />
                  </a>
                  <a
                    href="https://instagram.com/academyafflatus"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full border border-[#C5A880]/30 text-slate-500 hover:text-[#0C1E36] hover:border-[#0C1E36] transition-all"
                    aria-label="Instagram"
                  >
                    <InstagramIcon />
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-sm overflow-hidden border border-[#C5A880]/20 shadow-xs h-60 bg-slate-100 relative">
              <iframe
                title={`${currentBranch.name} Map Location`}
                src={currentBranch.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Right Column: Quick Contact Form */}
          <div className="lg:col-span-6 bg-[#0C1E36] p-8 sm:p-10 rounded-sm text-white shadow-xl relative border border-slate-800/80">
            <h3 className="text-2xl font-serif font-medium mb-2 text-white">Send Us a Direct Message</h3>
            <p className="text-slate-300 font-sans font-light text-xs sm:text-sm mb-6">
              Fill out the form below and our counselor will respond with complete course details and fee structure.
            </p>

            {formSubmitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-[#B89047]/20 text-[#B89047] rounded-full flex items-center justify-center mx-auto border border-[#B89047]/30">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-serif font-medium text-white">Message Sent Successfully!</h4>
                <p className="text-slate-300 font-sans font-light text-sm max-w-sm mx-auto leading-relaxed">
                  Thank you, <span className="text-white font-bold">{formValues.name}</span>. We have received your inquiry and will call you back shortly!
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-6 px-6 py-2.5 bg-[#B89047] hover:bg-[#C5A880] text-[#0C1E36] font-sans font-bold uppercase tracking-wider text-xs rounded-sm transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-sans font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formValues.name}
                    onChange={(e) => setFormValues({ ...formValues, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#13263E] border border-slate-700/50 rounded-sm text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#B89047] font-sans"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-sans font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formValues.phone}
                      onChange={(e) => setFormValues({ ...formValues, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-[#13263E] border border-slate-700/50 rounded-sm text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#B89047] font-sans"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-sans font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                      Preferred Branch
                    </label>
                    <select
                      value={formValues.branch}
                      onChange={(e) => setFormValues({ ...formValues, branch: e.target.value })}
                      className="w-full px-4 py-3 bg-[#13263E] border border-slate-700/50 rounded-sm text-white text-sm focus:outline-none focus:border-[#B89047] font-sans appearance-none cursor-pointer"
                    >
                      <option value="Nagpur">Nagpur Branch</option>
                      <option value="Bhandara">Bhandara Branch</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-sans font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="yourname@gmail.com"
                    value={formValues.email}
                    onChange={(e) => setFormValues({ ...formValues, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#13263E] border border-slate-700/50 rounded-sm text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#B89047] font-sans"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-sans font-bold text-slate-300 uppercase tracking-widest mb-1.5">
                    Your Message / Inquiry
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us which language course or timing you're interested in..."
                    value={formValues.message}
                    onChange={(e) => setFormValues({ ...formValues, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#13263E] border border-slate-700/50 rounded-sm text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#B89047] font-sans resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#B89047] hover:bg-[#C5A880] text-[#0C1E36] font-sans font-bold uppercase tracking-wider text-xs rounded-sm shadow-lg transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send Inquiry Now
                </button>
              </form>
            )}
          </div>
          
        </div>
      </div>
    </section>
  );
};
