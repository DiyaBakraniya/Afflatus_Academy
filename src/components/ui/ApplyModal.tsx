'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles, Send } from 'lucide-react';
import { Logo } from '../brand/Logo';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultLanguage?: string;
}

export const ApplyModal: React.FC<ApplyModalProps> = ({
  isOpen,
  onClose,
  defaultLanguage = 'English',
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    language: defaultLanguage,
    branch: 'Nagpur',
    mode: 'Offline Classroom',
    preferredTiming: 'Morning (8 AM - 12 PM)',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100"
          >
            {/* Modal Header Banner */}
            <div className="bg-gradient-to-r from-[#0B3D91] to-blue-900 p-6 sm:p-8 text-white relative">
              <button
                onClick={onClose}
                className="absolute top-5 right-5 p-2 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-all"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 text-xs font-semibold bg-[#E53935] text-white rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Admission Open 2026
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Apply to Afflatus Academy
              </h2>
              <p className="text-blue-100 text-sm mt-1 max-w-md">
                Begin your foreign language journey with expert guidance & international standards.
              </p>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8">
              {submitted ? (
                <div className="text-center py-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <CheckCircle2 className="w-10 h-10" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-slate-900">Application Submitted!</h3>
                  <p className="text-slate-600 mt-2 max-w-md mx-auto text-sm">
                    Thank you, <span className="font-semibold text-[#0B3D91]">{formData.fullName}</span>! Our academic counselor will call you back at <span className="font-semibold">{formData.phone}</span> within 2 hours.
                  </p>
                  <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-slate-100 text-left max-w-md mx-auto text-xs text-slate-600 space-y-1">
                    <p><span className="font-semibold text-slate-800">Selected Language:</span> {formData.language}</p>
                    <p><span className="font-semibold text-slate-800">Branch:</span> {formData.branch}</p>
                    <p><span className="font-semibold text-slate-800">Learning Mode:</span> {formData.mode}</p>
                  </div>
                  <button
                    onClick={handleReset}
                    className="mt-6 px-8 py-3 bg-[#0B3D91] text-white font-bold rounded-xl hover:bg-blue-900 transition-all shadow-md"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Aditi Sharma"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0B3D91] focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0B3D91] focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="aditi@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0B3D91] focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Select Language Program *
                      </label>
                      <select
                        value={formData.language}
                        onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0B3D91] focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm transition-all bg-white"
                      >
                        <option value="English">🇬🇧 English Language</option>
                        <option value="French">🇫🇷 French (Français)</option>
                        <option value="German">🇩🇪 German (Deutsch)</option>
                        <option value="Japanese">🇯🇵 Japanese (日本語)</option>
                        <option value="Spanish">🇪🇸 Spanish (Español)</option>
                        <option value="Italian">🇮🇹 Italian (Italiano)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Preferred Branch
                      </label>
                      <select
                        value={formData.branch}
                        onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0B3D91] focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm transition-all bg-white"
                      >
                        <option value="Nagpur">Nagpur Branch</option>
                        <option value="Bhandara">Bhandara Branch</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Learning Mode
                      </label>
                      <select
                        value={formData.mode}
                        onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0B3D91] focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm transition-all bg-white"
                      >
                        <option value="Offline Classroom">Offline Classroom</option>
                        <option value="Live Online">Live Online Class</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Preferred Timing
                      </label>
                      <select
                        value={formData.preferredTiming}
                        onChange={(e) => setFormData({ ...formData, preferredTiming: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0B3D91] focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm transition-all bg-white"
                      >
                        <option value="Morning (8 AM - 12 PM)">Morning Slot</option>
                        <option value="Afternoon (1 PM - 4 PM)">Afternoon Slot</option>
                        <option value="Evening (5 PM - 8 PM)">Evening Slot</option>
                        <option value="Weekend Special Batch">Weekend Batch</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Any Questions or Additional Requirements?
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Preparing for Goethe B1 / JLPT N3 / IELTS..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#0B3D91] focus:ring-2 focus:ring-blue-100 outline-none text-slate-800 text-sm transition-all resize-none"
                    ></textarea>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-gradient-to-r from-[#E53935] to-red-700 hover:from-red-600 hover:to-red-800 text-white font-bold rounded-xl shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all flex items-center justify-center gap-2 group text-base"
                    >
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      Submit Application Now
                    </button>
                    <p className="text-center text-[11px] text-slate-500 mt-2">
                      🔒 Your information is safe with us. We respect your privacy.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
