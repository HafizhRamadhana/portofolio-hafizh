'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowDownRight, Download } from 'lucide-react';

export function Hero() {
  const { lang } = useLanguage();

  const shortSentence = {
    id: 'Sarjana Terapan Teknologi Rekayasa Komputer Jaringan (IPK 3,76 Cum Laude). Berpengalaman di PT PLN (Persero) UP2D Aceh, Cyber-Physical System, dan jaringan komputer.',
    en: 'Applied Bachelor in Computer Network Engineering Technology (GPA 3.76 Cum Laude). Experienced at PT PLN (Persero) UP2D Aceh, Cyber-Physical Systems, and computer networks.',
  };

  return (
    <section className="relative pt-24 sm:pt-36 pb-16 sm:pb-24 overflow-hidden bg-[#F4F1EA]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        
        {/* Top Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-4 border-b border-[#111111]/15 text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] text-[#111111]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#FF4D00] inline-block shrink-0" />
            <span>
              {lang === 'id'
                ? 'TEKNOLOGI REKAYASA KOMPUTER JARINGAN'
                : 'COMPUTER NETWORK ENGINEERING TECHNOLOGY'}
            </span>
          </div>
          <div className="text-[#666666] font-medium tracking-[0.1em] flex flex-wrap items-center gap-x-2">
            <span>POLITEKNIK NEGERI LHOKSEUMAWE</span>
            <span className="text-[#FF4D00] font-bold">
              {lang === 'id' ? '• IPK 3,76 CUM LAUDE' : '• GPA 3.76 CUM LAUDE'}
            </span>
          </div>
        </div>

        {/* Main Composition: Giant Typography Overlapped with Photo */}
        <div className="relative mt-6 sm:mt-12">
          
          {/* Giant Typography (Selebar Layar - Magazine Headline) */}
          <div className="relative z-10 select-none">
            <h1 className="font-display text-[15vw] sm:text-[13vw] font-black leading-[0.82] tracking-tighter text-[#111111] uppercase block break-words">
              HAFIZH
            </h1>
            <h1 className="font-display text-[15vw] sm:text-[13vw] font-black leading-[0.82] tracking-tighter text-[#111111] uppercase block break-words">
              RAMADHANA
            </h1>
          </div>

          {/* Overlapping Photo (Menumpuk sebagian di atas huruf nama) */}
          <div className="relative sm:absolute sm:right-6 sm:top-10 lg:right-16 lg:top-4 z-20 mt-6 sm:mt-0 w-full sm:w-[320px] md:w-[360px] lg:w-[420px] max-w-[320px] sm:max-w-[420px] mx-auto">
            <div className="relative p-2 bg-[#FFFFFF] shadow-2xl border border-[#111111]/20">
              
              {/* Image Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#111111]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/foto-hafizh.png"
                  alt="Hafizh Ramadhana"
                  className="w-full h-full object-cover object-top hover:scale-102 transition-transform duration-500"
                />
                
                {/* Photo Caption Badge */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#111111] via-[#111111]/85 to-transparent text-white">
                  <p className="text-[10px] tracking-[0.2em] uppercase font-bold text-[#FF4D00]">
                    S.Tr.Kom. • 2026
                  </p>
                  <p className="text-xs font-bold leading-tight">
                    {lang === 'id'
                      ? 'Teknologi Rekayasa Komputer Jaringan'
                      : 'Computer Network Engineering Technology'}
                  </p>
                </div>
              </div>

              {/* Frame Label */}
              <div className="pt-2 px-1 flex items-center justify-between text-[10px] uppercase font-bold tracking-wider text-[#666666]">
                <span>{lang === 'id' ? 'FOTO PROFIL' : 'PORTRAIT'}</span>
                <span>BIREUEN, ACEH</span>
              </div>
            </div>
          </div>

          {/* Editorial Content Below / Alongside Name */}
          <div className="relative z-30 mt-8 sm:mt-12 max-w-xl">
            
            {/* Satu Kalimat Pendek Sesuai Request */}
            <p className="text-base sm:text-2xl text-[#111111] font-bold leading-snug tracking-tight">
              {shortSentence[lang]}
            </p>

            <div className="mt-4 pt-4 border-t border-[#111111]/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] sm:text-xs uppercase font-extrabold tracking-wider text-[#666666]">
              <span className="flex items-center gap-1.5 text-[#111111]">
                <span className="w-1.5 h-1.5 bg-[#FF4D00]" />
                {lang === 'id' ? 'Jaringan Komputer (Cisco Packet Tracer)' : 'Computer Networks (Cisco Packet Tracer)'}
              </span>
              <span className="flex items-center gap-1.5 text-[#111111]">
                <span className="w-1.5 h-1.5 bg-[#FF4D00]" />
                IoT &amp; Cyber-Physical System
              </span>
              <span className="flex items-center gap-1.5 text-[#111111]">
                <span className="w-1.5 h-1.5 bg-[#FF4D00]" />
                {lang === 'id' ? 'Flutter & Android Development' : 'Flutter & Android Development'}
              </span>
            </div>

            {/* Dua Tombol Solid Sesuai Request */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mt-6 sm:mt-8">
              {/* Tombol 1: Solid Orange */}
              <a
                href="#proyek"
                className="px-8 py-3.5 sm:py-4 bg-[#FF4D00] hover:bg-[#E04400] text-white text-xs uppercase font-black tracking-[0.2em] transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 inline-flex items-center justify-center gap-3 text-center"
              >
                <span>{lang === 'id' ? 'LIHAT PROYEK' : 'VIEW PROJECTS'}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              {/* Tombol 2: Solid Black */}
              <a
                href="/cv.pdf"
                download="CV_Hafizh_Ramadhana_S.Tr.Kom.pdf"
                className="px-8 py-3.5 sm:py-4 bg-[#111111] hover:bg-[#222222] text-[#F4F1EA] text-xs uppercase font-black tracking-[0.2em] transition-all duration-200 active:scale-95 inline-flex items-center justify-center gap-3 text-center"
              >
                <span>{lang === 'id' ? 'UNDUH CV (PDF)' : 'DOWNLOAD CV (PDF)'}</span>
                <Download className="w-4 h-4 text-[#FF4D00]" />
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Pillar Strip */}
        <div className="mt-14 sm:mt-24 pt-4 sm:pt-6 border-t border-[#111111]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 text-[10px] sm:text-xs font-bold text-[#666666] uppercase tracking-wider">
          <span>{lang === 'id' ? '01 // JARINGAN & SISTEM' : '01 // NETWORKS & SYSTEMS'}</span>
          <span>{lang === 'id' ? '02 // IOT & CYBER-PHYSICAL' : '02 // IOT & CYBER-PHYSICAL'}</span>
          <span>{lang === 'id' ? '03 // PEMELIHARAAN & APLIKASI' : '03 // MAINTENANCE & APPS'}</span>
        </div>

      </div>
    </section>
  );
}
