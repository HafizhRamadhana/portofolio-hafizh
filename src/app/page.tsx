'use client';

import React from 'react';
import { LanguageProvider } from '@/context/LanguageContext';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { MarqueeTicker } from '@/components/sections/MarqueeTicker';
import { SectionAbout } from '@/components/sections/SectionAbout';
import { SectionJourney } from '@/components/sections/SectionJourney';
import { SectionProjects } from '@/components/sections/SectionProjects';
import { SectionSkills } from '@/components/sections/SectionSkills';
import { SectionCredentials } from '@/components/sections/SectionCredentials';
import { SectionContact } from '@/components/sections/SectionContact';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#F4F1EA] text-[#111111] flex flex-col overflow-x-hidden selection:bg-[#FF4D00] selection:text-white">
        {/* Sticky Editorial Navbar */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="flex-1 overflow-x-hidden">
          <Hero />
          <MarqueeTicker />
          <SectionAbout />
          <SectionJourney />
          <SectionProjects />
          <SectionSkills />
          <SectionCredentials />
          <SectionContact />
        </main>

        {/* Global Footer */}
        <Footer />
      </div>
    </LanguageProvider>
  );
}
