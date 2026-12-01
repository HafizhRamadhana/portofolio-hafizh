'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolioData';

export function SectionAbout() {
  const { lang } = useLanguage();
  const { personal, translations } = portfolioData;

  const openingStatement = {
    id: 'MEMBANGUN JARINGAN KOMPUTER YANG ANDAL, INTEGRASI IOT PRESISI, SERTA PEMELIHARAAN SISTEM SESUAI PROSEDUR KERJA.',
    en: 'BUILDING RELIABLE COMPUTER NETWORKS, PRECISION IOT INTEGRATION, AND STRUCTURED SYSTEM MAINTENANCE.',
  };

  const corePillars = [
    {
      label: lang === 'id' ? 'Pemeliharaan & Keselamatan Kerja' : 'Maintenance & Workplace Safety',
      desc: lang === 'id'
        ? 'Membantu pemeliharaan dan pemeriksaan perangkat sesuai prosedur kerja dan keselamatan kerja di PT PLN (Persero) UP2D Aceh.'
        : 'Assisted hardware maintenance and inspection following operational and safety procedures at PT PLN (Persero) UP2D Aceh.',
    },
    {
      label: lang === 'id' ? 'Pengujian & Troubleshooting' : 'Testing & Troubleshooting',
      desc: lang === 'id'
        ? 'Terbiasa memeriksa kondisi peralatan, mengidentifikasi potensi gangguan, serta menguji sistem secara menyeluruh.'
        : 'Experienced in inspecting equipment condition, identifying potential faults, and testing systems thoroughly.',
    },
    {
      label: lang === 'id' ? 'Dokumentasi Sistematis' : 'Systematic Documentation',
      desc: lang === 'id'
        ? 'Mendokumentasikan hasil kegiatan pemeliharaan dan pengujian teknis secara sistematis dan terstruktur.'
        : 'Documented maintenance activities and technical testing results systematically and clearly.',
    },
    {
      label: lang === 'id' ? 'Kepemimpinan & Kerja Tim' : 'Leadership & Teamwork',
      desc: lang === 'id'
        ? 'Berpengalaman memimpin 5 program kerja GenBI, kepanitiaan DPM, Satgas, serta koordinasi tim teknis.'
        : 'Experienced in leading 5 GenBI work programs, DPM organizing committees, Student Task Force, and technical team coordination.',
    },
  ];

  return (
    <section id="tentang" className="py-24 sm:py-36 bg-[#F4F1EA] text-[#111111] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        
        {/* Section Header Label */}
        <div className="flex items-center gap-3 pb-6 border-b border-[#111111]/20 text-xs font-bold uppercase tracking-[0.2em] text-[#666666]">
          <span className="text-[#FF4D00] font-black text-sm">
            ({translations.sections.aboutNumber})
          </span>
          <span className="text-[#111111]">
            {lang === 'id' ? 'TENTANG SAYA' : 'ABOUT ME'}
          </span>
          <span className="ml-auto hidden sm:inline text-[#888888]">
            BIREUEN, ACEH • POLITEKNIK NEGERI LHOKSEUMAWE
          </span>
        </div>

        {/* Kalimat Pembuka Berukuran Besar (Editorial Statement) */}
        <div className="mt-12 sm:mt-16">
          <h2 className="font-display text-3xl sm:text-6xl lg:text-7xl font-black text-[#111111] leading-[0.95] tracking-tight uppercase max-w-5xl">
            {openingStatement[lang]}
          </h2>
        </div>

        {/* Editorial 2-Column Grid: Narrative vs Angka Raksasa IPK */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 mt-16 sm:mt-20 items-start">
          
          {/* Kolom Kiri: Ringkasan Lengkap Naratif */}
          <div className="lg:col-span-7 space-y-8">
            <div className="text-lg sm:text-xl text-[#222222] font-semibold leading-relaxed border-l-4 border-[#FF4D00] pl-6">
              {personal.summary[lang]}
            </div>

            {/* Quick Facts Strip */}
            <div className="pt-6 border-t border-[#111111]/15 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#666666] font-bold">
                  {lang === 'id' ? 'Pendidikan Formal' : 'Formal Education'}
                </p>
                <p className="font-extrabold text-[#111111] mt-1">Politeknik Negeri Lhokseumawe</p>
                <p className="text-xs text-[#555555]">Teknologi Rekayasa Komputer Jaringan (2022–2026)</p>
                <p className="text-xs text-[#FF4D00] font-bold mt-0.5">
                  {lang === 'id' ? 'Lulus September 2026' : 'Graduated September 2026'}
                </p>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#666666] font-bold">
                  {lang === 'id' ? 'Pengalaman Industri' : 'Industrial Experience'}
                </p>
                <p className="font-extrabold text-[#111111] mt-1">PT PLN (Persero) UP2D Aceh</p>
                <p className="text-xs text-[#555555]">
                  {lang === 'id' ? 'Peserta Magang – Bidang Pemeliharaan' : 'Maintenance Intern'}
                </p>
                <p className="text-xs text-[#111111] font-semibold mt-0.5">Februari – Juli 2025</p>
              </div>
            </div>

            {/* 4 Pilar Kerja */}
            <div className="pt-6 border-t border-[#111111]/15">
              <p className="text-xs uppercase tracking-widest text-[#666666] font-extrabold mb-4">
                {lang === 'id' ? '// KEUNGGULAN KERJA' : '// WORK STRENGTHS'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {corePillars.map((pillar, idx) => (
                  <div key={idx} className="p-4 bg-white border border-[#111111]/10 shadow-sm">
                    <p className="text-sm font-extrabold text-[#111111] flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#FF4D00]" />
                      {pillar.label}
                    </p>
                    <p className="text-xs text-[#555555] mt-1.5 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Kolom Kanan: Angka Raksasa IPK 3,76 (Editorial Stat) */}
          <div className="lg:col-span-5 bg-[#111111] text-[#F4F1EA] p-6 sm:p-12 shadow-2xl relative">
            
            {/* Top Stat Tag */}
            <div className="flex items-center justify-between pb-4 border-b border-white/20 text-xs font-bold tracking-widest uppercase">
              <span className="text-[#FF4D00]">AKADEMIK TERTINGGI</span>
              <span className="text-[#888888]">SKALA 4,00</span>
            </div>

            {/* Angka Raksasa */}
            <div className="my-8">
              <div className="font-display text-8xl sm:text-[10rem] font-black text-[#FF4D00] leading-none tracking-tight">
                3,76
              </div>
              <div className="font-display text-3xl sm:text-4xl text-white tracking-wide uppercase mt-2">
                CUM LAUDE
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#CCCCCC] leading-relaxed border-t border-white/20 pt-6">
              {lang === 'id'
                ? 'Lulus dengan predikat kehormatan tertinggi Sarjana Terapan dari Jurusan Teknologi Informasi dan Komputer, Politeknik Negeri Lhokseumawe.'
                : 'Graduated with highest honors distinction in Applied Engineering from the Department of Information Technology and Computer, PNL.'}
            </p>

            {/* Bottom Metas */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#888888] font-bold">
              <span>STATUS: SIAP REKRUTMEN</span>
              <span className="text-white">IPK TERCATAT RESMI</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
