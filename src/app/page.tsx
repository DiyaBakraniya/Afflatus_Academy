'use client';

import React, { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Languages } from '../components/sections/Languages';
import { CourseLevels } from '../components/sections/CourseLevels';
import { WhyUs } from '../components/sections/WhyUs';
import { LearningProcess } from '../components/sections/LearningProcess';
import { Statistics } from '../components/sections/Statistics';
import { Testimonials } from '../components/sections/Testimonials';
import { Gallery } from '../components/sections/Gallery';
import { FAQ } from '../components/sections/FAQ';
import { Contact } from '../components/sections/Contact';
import { Footer } from '../components/layout/Footer';
import { ApplyModal } from '../components/ui/ApplyModal';
import { CourseModal } from '../components/ui/CourseModal';
import { LanguageCourse } from '../types';

export default function Home() {
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [selectedLanguageForApply, setSelectedLanguageForApply] = useState('English');
  const [selectedCourseDetail, setSelectedCourseDetail] = useState<LanguageCourse | null>(null);

  const handleOpenApply = (langName: string = 'English') => {
    setSelectedLanguageForApply(langName);
    setApplyModalOpen(true);
  };

  const handleCloseApply = () => {
    setApplyModalOpen(false);
  };

  const handleSelectCourse = (course: LanguageCourse) => {
    setSelectedCourseDetail(course);
  };

  const handleCloseCourseModal = () => {
    setSelectedCourseDetail(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* Sticky Navigation */}
      <Navbar onOpenApply={handleOpenApply} />

      {/* Main Landing Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero onOpenApply={handleOpenApply} />

        {/* About Section */}
        <About />

        {/* Languages Offered Section */}
        <Languages
          onSelectCourse={handleSelectCourse}
          onOpenApply={handleOpenApply}
        />

        {/* Course Levels / Progression Roadmap Section */}
        <CourseLevels />

        {/* Why Choose Afflatus (12 Features) */}
        <WhyUs />

        {/* Learning Process (8-step journey) */}
        <LearningProcess />

        {/* Statistics & Achievements Counters */}
        <Statistics />

        {/* Student Success Stories & Testimonials */}
        <Testimonials />

        {/* Academy Gallery & Showcase */}
        <Gallery />

        {/* FAQ Accordion Section */}
        <FAQ />

        {/* Contact & Branch Locator (Nagpur & Bhandara) */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Admission Application Modal */}
      <ApplyModal
        isOpen={applyModalOpen}
        onClose={handleCloseApply}
        defaultLanguage={selectedLanguageForApply}
      />

      {/* Course Detail Syllabus Modal */}
      <CourseModal
        course={selectedCourseDetail}
        onClose={handleCloseCourseModal}
        onApplyNow={handleOpenApply}
      />
    </div>
  );
}
