'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolioData';

export function SectionSkills() {
  const { lang } = useLanguage();
  const { skillsByCategory, skillLogos, translations } = portfolioData;

  return (
    <section id="keahlian" className="py-24 sm:py-36 bg-[#F4F1EA] text-[#111111] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#111111]/20">
          <div>
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-2">
              <span>({translations.sections.skillsNumber})</span>
              <span className="text-[#111111]">
                {lang === 'id' ? 'KEMAMPUAN' : 'TECHNICAL CAPABILITIES'}
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-[#111111] uppercase tracking-tight">
              {translations.sections.skillsTitle[lang]}
            </h2>
          </div>
          <p className="text-xs sm:text-sm uppercase tracking-wider text-[#666666] font-bold max-w-md">
            {translations.sections.skillsSubtitle[lang]}
          </p>
        </div>

        {/* Daftar Tipografi Besar Tanpa Pill (Editorial Giant Type List) */}
        <div className="mt-12 sm:mt-16 space-y-16">
          {skillsByCategory.map((cluster, idx) => (
            <div key={cluster.id} className="space-y-4">
              
              {/* Cluster Category Label */}
              <div className="flex items-center gap-3 pb-2 border-b-2 border-[#111111]">
                <span className="text-xs sm:text-sm font-black font-display text-[#FF4D00]">
                  {`0${idx + 1} //`}
                </span>
                <h3 className="font-display text-lg sm:text-2xl font-black text-[#111111] uppercase tracking-wider">
                  {cluster.name[lang]}
                </h3>
              </div>

              {/* Giant Skills List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-3 pt-2">
                {cluster.skills.map((skill, sIdx) => {
                  const logos = skillLogos[skill] || [];
                  return (
                    <div
                      key={sIdx}
                      className="group py-2.5 border-b border-[#111111]/10 flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0 group-hover:translate-x-2 transition-transform duration-200">
                        {logos.length > 0 && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            {logos.map((logo, lIdx) => (
                              <div
                                key={lIdx}
                                className="w-8 h-8 sm:w-9 sm:h-9 bg-white border border-[#111111]/10 p-1.5 flex items-center justify-center shrink-0"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={logo.src}
                                  alt={logo.alt}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                        <span className="font-display text-xl sm:text-3xl lg:text-4xl font-black text-[#222222] group-hover:text-[#FF4D00] transition-colors duration-200 uppercase tracking-tight leading-none truncate">
                          {skill}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-[#888888] group-hover:text-[#FF4D00] transition-colors ml-4 shrink-0">
                        0{sIdx + 1}
                      </span>
                    </div>
                  );
                })}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
