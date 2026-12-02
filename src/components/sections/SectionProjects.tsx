'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData, ProjectData } from '@/data/portfolioData';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';
import { NfcAttendanceSim } from '@/components/simulations/NfcAttendanceSim';
import { ScadaTemperatureSim } from '@/components/simulations/ScadaTemperatureSim';
import { SmartTrashSim } from '@/components/simulations/SmartTrashSim';
import { AirQualitySim } from '@/components/simulations/AirQualitySim';
import { SmartParkingSim } from '@/components/simulations/SmartParkingSim';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

export function SectionProjects() {
  const { lang } = useLanguage();
  const { projects, translations } = portfolioData;

  // Set the first (skripsi) project expanded by default
  const [expandedId, setExpandedId] = useState<string | null>(projects[0]?.id || null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const renderSimulation = (type: ProjectData['simulationType']) => {
    switch (type) {
      case 'nfc-attendance':
        return <NfcAttendanceSim lang={lang} />;
      case 'scada-temperature':
        return <ScadaTemperatureSim lang={lang} />;
      case 'smart-trash':
        return <SmartTrashSim lang={lang} />;
      case 'air-quality':
        return <AirQualitySim lang={lang} />;
      case 'smart-parking':
        return <SmartParkingSim lang={lang} />;
      default:
        return null;
    }
  };

  return (
    <section id="proyek" className="py-24 sm:py-36 bg-[#F4F1EA] text-[#111111] overflow-hidden relative">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#111111]/20">
          <div>
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-2">
              <span>({translations.sections.projectsNumber})</span>
              <span className="text-[#111111]">
                {lang === 'id' ? 'PORTOFOLIO PROYEK' : 'SELECTED WORKS'}
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-[#111111] uppercase tracking-tight">
              {translations.sections.projectsTitle[lang]}
            </h2>
          </div>
          <p className="text-xs sm:text-sm uppercase tracking-wider text-[#666666] font-bold max-w-md">
            {lang === 'id'
              ? 'Klik baris proyek untuk membuka detail teknis dan uji coba simulasi interaktif.'
              : 'Click any project row to expand technical breakdown and interactive live testbench.'}
          </p>
        </div>

        {/* Baris Besar Bernomor (Editorial Row Catalog) */}
        <div className="mt-8 divide-y divide-[#111111]/20">
          {projects.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            const projectNumber = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={project.id}
                className={`py-8 sm:py-10 transition-colors ${
                  project.isFeatured ? 'bg-white/40' : ''
                } ${isExpanded ? 'bg-white p-4 sm:p-10 shadow-lg border-l-4 border-l-[#FF4D00]' : 'hover:bg-white/60'}`}
              >
                {/* Header Row Clickable */}
                <div
                  onClick={() => toggleExpand(project.id)}
                  className="cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-4"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      toggleExpand(project.id);
                    }
                  }}
                  aria-expanded={isExpanded}
                >
                  {/* Left: Number + Title */}
                  <div className="flex items-start sm:items-baseline gap-4 sm:gap-8">
                    <span className="font-display text-4xl sm:text-6xl font-black text-[#FF4D00] shrink-0 leading-none">
                      {projectNumber}
                    </span>

                    <div className="space-y-1">
                      {project.isFeatured && (
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 bg-[#FF4D00] text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                            <Sparkles className="w-3 h-3" />
                            {lang === 'id' ? 'PROYEK AKHIR / SKRIPSI' : 'UNDERGRADUATE THESIS'}
                          </span>
                        </div>
                      )}

                      <h3 className="font-display text-2xl sm:text-4xl font-black text-[#111111] uppercase tracking-tight group-hover:text-[#FF4D00] transition-colors leading-tight">
                        {project.title[lang]}
                      </h3>

                      <p className="text-xs font-bold text-[#666666] uppercase tracking-wider">
                        {project.type[lang]} • TAHUN {project.year}
                      </p>
                    </div>
                  </div>

                  {/* Right: Expand Indicator Button */}
                  <div className="flex items-center gap-3 self-end md:self-center shrink-0">
                    <span className="text-xs uppercase font-extrabold tracking-widest text-[#111111] group-hover:text-[#FF4D00] transition-colors hidden sm:inline">
                      {isExpanded
                        ? (lang === 'id' ? 'TUTUP DETAIL' : 'COLLAPSE')
                        : (lang === 'id' ? 'LIHAT DETAIL & DEMO' : 'VIEW DETAILS & DEMO')}
                    </span>
                    <div className="w-10 h-10 bg-[#111111] group-hover:bg-[#FF4D00] text-white flex items-center justify-center transition-colors">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </div>
                </div>

                {/* Expanded Details & Live Interactive Simulation */}
                {isExpanded && (
                  <div className="mt-8 pt-8 border-t border-[#111111]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-300">
                    
                    {/* Left: Project Specs & Description */}
                    <div className="lg:col-span-6 space-y-6">
                      <div className="space-y-2">
                        <p className="text-xs uppercase tracking-widest text-[#FF4D00] font-black">
                          {lang === 'id' ? '// PERAN & TANGGUNG JAWAB:' : '// ROLE & RESPONSIBILITIES:'}
                        </p>
                        <p className="text-sm font-bold text-[#111111]">
                          {project.role[lang]}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs uppercase tracking-widest text-[#666666] font-black">
                          {lang === 'id' ? '// DESKRIPSI SISTEM:' : '// SYSTEM DESCRIPTION:'}
                        </p>
                        <p className="text-sm text-[#333333] leading-relaxed font-medium">
                          {project.description[lang]}
                        </p>
                      </div>

                      {/* Tech Stack List */}
                      <div className="space-y-2">
                        <p className="text-xs uppercase tracking-widest text-[#666666] font-black">
                          {lang === 'id' ? '// TEKNOLOGI:' : '// TECHNOLOGIES:'}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((t, tIdx) => {
                            const techLogo = portfolioData.techLogos[t];
                            return (
                              <span
                                key={tIdx}
                                className="px-3 py-1 bg-[#111111] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
                              >
                                {techLogo && (
                                  <span className="w-4 h-4 bg-white p-0.5 inline-flex items-center justify-center shrink-0">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={techLogo.src}
                                      alt={techLogo.alt}
                                      className="w-full h-full object-contain"
                                    />
                                  </span>
                                )}
                                <span>{t}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {/* Image Preview with Fallback */}
                      <div className="pt-2">
                        <ImageWithFallback
                          src={project.image}
                          alt={project.title[lang]}
                          category="project"
                          title={project.title[lang]}
                          issuer={project.type[lang]}
                          aspectRatio="aspect-[16/9]"
                          className="border border-[#111111]/20 shadow-md"
                        />
                      </div>
                    </div>

                    {/* Right: Interactive Simulation */}
                    <div className="lg:col-span-6">
                      {renderSimulation(project.simulationType)}
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
