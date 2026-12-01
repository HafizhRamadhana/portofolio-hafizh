'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolioData';
import { ArrowUp, Download } from 'lucide-react';

export function Footer() {
  const { lang } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] text-[#888888] pt-16 pb-12 border-t border-white/10 text-xs">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-white/10">
          
          {/* Kolom 1: Profil */}
          <div className="md:col-span-5 space-y-3">
            <p className="font-display text-2xl font-black text-white uppercase tracking-tight">
              HAFIZH RAMADHANA
            </p>
            <p className="text-xs text-[#AAAAAA] leading-relaxed max-w-sm">
              {lang === 'id'
                ? 'Sarjana Terapan Teknologi Rekayasa Komputer Jaringan (IPK 3,76 Cum Laude) • Politeknik Negeri Lhokseumawe. Berorientasi pada keandalan sistem jaringan, implementasi IoT, dan prosedur K3 operasional.'
                : 'Applied Bachelor in Computer Network Engineering Technology (GPA 3.76 Cum Laude) • PNL. Dedicated to network architecture, IoT deployment, and industrial OHS compliance.'}
            </p>
          </div>

          {/* Kolom 2: Navigasi Cepat */}
          <div className="md:col-span-4 space-y-2">
            <p className="text-xs uppercase font-black tracking-widest text-[#FF4D00] mb-3">
              {lang === 'id' ? '// NAVIGASI' : '// NAVIGATION'}
            </p>
            <div className="grid grid-cols-2 gap-2 font-bold uppercase tracking-wider text-[11px] text-[#CCCCCC]">
              <a href="#tentang" className="hover:text-[#FF4D00] transition-colors">01 {portfolioData.translations.nav.about[lang]}</a>
              <a href="#perjalanan" className="hover:text-[#FF4D00] transition-colors">02 {portfolioData.translations.nav.journey[lang]}</a>
              <a href="#proyek" className="hover:text-[#FF4D00] transition-colors">03 {portfolioData.translations.nav.projects[lang]}</a>
              <a href="#keahlian" className="hover:text-[#FF4D00] transition-colors">04 {portfolioData.translations.nav.skills[lang]}</a>
              <a href="#sertifikat" className="hover:text-[#FF4D00] transition-colors">05 {portfolioData.translations.nav.credentials[lang]}</a>
              <a href="#kontak" className="hover:text-[#FF4D00] transition-colors">06 {portfolioData.translations.nav.contact[lang]}</a>
            </div>
          </div>

          {/* Kolom 3: Dokumen CV */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase font-black tracking-widest text-[#FF4D00] mb-3">
              {lang === 'id' ? '// RESUME LENGKAP' : '// FULL RESUME'}
            </p>
            <a
              href="/cv.pdf"
              download="CV_Hafizh_Ramadhana_S.Tr.Kom.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#111111] hover:bg-[#FF4D00] text-white font-extrabold uppercase tracking-widest text-[11px] transition-colors border border-white/20"
            >
              <Download className="w-4 h-4 text-[#FF4D00]" />
              <span>UNDUH CV (PDF)</span>
            </a>
            <p className="text-[10px] text-[#666666] uppercase">
              Format: Dokumen Resmi Terverifikasi
            </p>
          </div>

        </div>

        {/* Bottom Credits & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-bold text-[11px] uppercase tracking-wider">
          <p className="text-[#666666]">
            © 2026 HAFIZH RAMADHANA. ALL RIGHTS RESERVED.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-[#FF4D00] text-white transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
            <span>KEMBALI KE ATAS</span>
          </button>
        </div>

      </div>
    </footer>
  );
}
