'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolioData';

export function SectionJourney() {
  const { lang } = useLanguage();
  const { timeline, translations } = portfolioData;
  const [filter, setFilter] = useState<'all' | 'work' | 'education' | 'organization'>('all');

  const filtered = filter === 'all'
    ? timeline
    : timeline.filter((item) => item.category === filter);

  const filterTabs: Array<{ key: 'all' | 'work' | 'education' | 'organization'; label: string }> = [
    { key: 'all', label: lang === 'id' ? 'Semua' : 'All' },
    { key: 'work', label: lang === 'id' ? 'Magang Industri' : 'Industrial Work' },
    { key: 'education', label: lang === 'id' ? 'Pendidikan' : 'Education' },
    { key: 'organization', label: lang === 'id' ? 'Organisasi & Kepemimpinan' : 'Leadership' },
  ];

  return (
    <section id="perjalanan" className="py-24 sm:py-36 bg-[#111111] text-[#F4F1EA] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/20">
          <div>
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-2">
              <span>({translations.sections.journeyNumber})</span>
              <span className="text-white">
                {lang === 'id' ? 'REKAM JEJAK' : 'TIMELINE'}
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-white uppercase tracking-tight">
              {translations.sections.journeyTitle[lang]}
            </h2>
          </div>

          {/* Minimalist Text Filter Tabs */}
          <div className="flex flex-wrap items-center gap-3">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-4 py-2 text-xs uppercase font-extrabold tracking-wider transition-all cursor-pointer ${
                  filter === tab.key
                    ? 'bg-[#FF4D00] text-white'
                    : 'bg-white/5 hover:bg-white/10 text-[#888888] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Besar Per Tahun (Garasi Drift Magazine Style) */}
        <div className="mt-12 sm:mt-16 divide-y divide-white/15">
          {filtered.map((item) => {
            const yearMatch = item.period.match(/\b(20\d\d)\b/);
            const mainYear = yearMatch ? yearMatch[1] : '2025';

            return (
              <div
                key={item.id}
                className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start group hover:bg-white/[0.02] transition-colors px-2 sm:px-4"
              >
                {/* Kolom 1: Tahun Raksasa */}
                <div className="lg:col-span-3">
                  <div className="font-display text-5xl sm:text-7xl font-black text-[#FF4D00] leading-none group-hover:translate-x-2 transition-transform duration-300">
                    {mainYear}
                  </div>
                  <p className="text-xs uppercase tracking-widest text-[#888888] font-bold mt-2">
                    {item.period}
                  </p>
                  <p className="text-xs text-[#AAAAAA] mt-1">
                    {item.location}
                  </p>
                </div>

                {/* Kolom 2: Institusi & Posisi */}
                <div className="lg:col-span-4 space-y-2">
                  {item.logo && (
                    <div className="w-11 h-11 bg-white p-1.5 inline-flex items-center justify-center mb-1">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.logo}
                        alt={`Logo ${item.institution}`}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          const parent = e.currentTarget.parentElement;
                          if (parent) parent.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  <h3 className="font-display text-2xl sm:text-3xl font-black text-white uppercase tracking-tight group-hover:text-[#FF4D00] transition-colors leading-tight">
                    {item.title[lang]}
                  </h3>
                  <p className="text-base font-bold text-[#E5E5E5]">
                    {item.institution}
                  </p>
                  {item.role && (
                    <p className="text-xs text-[#888888] font-semibold">
                      {item.role[lang]}
                    </p>
                  )}
                  {item.badge && (
                    <span className="inline-block mt-2 text-[10px] font-black uppercase tracking-widest text-[#FF4D00] border-b border-[#FF4D00] pb-0.5">
                      {item.badge[lang]}
                    </span>
                  )}
                </div>

                {/* Kolom 3: Rincian Poin Tugas & Prestasi */}
                <div className="lg:col-span-5 space-y-3 pt-2 lg:pt-0">
                  <p className="text-xs uppercase tracking-widest text-[#666666] font-bold">
                    {lang === 'id' ? '// DOKUMENTASI & KONTRIBUSI' : '// CONTRIBUTIONS & HIGHLIGHTS'}
                  </p>
                  <ul className="space-y-2.5">
                    {item.highlights[lang].map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="text-xs sm:text-sm text-[#CCCCCC] leading-relaxed flex items-start gap-3"
                      >
                        <span className="text-[#FF4D00] font-bold shrink-0 mt-0.5">
                          —
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
