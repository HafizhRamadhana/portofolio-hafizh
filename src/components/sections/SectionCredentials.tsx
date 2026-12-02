'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData, CredentialItem } from '@/data/portfolioData';
import { ImageWithFallback } from '@/components/common/ImageWithFallback';
import { ArrowLeft, ArrowRight, ZoomIn, X, ShieldCheck } from 'lucide-react';

export function SectionCredentials() {
  const { lang } = useLanguage();
  const { credentials, translations } = portfolioData;
  const [selectedItem, setSelectedItem] = useState<CredentialItem | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const offset = direction === 'left' ? -380 : 380;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  // Close Lightbox on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <section id="sertifikat" className="py-24 sm:py-36 bg-[#EFECE3] text-[#111111] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#111111]/20">
          <div>
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00] mb-2">
              <span>({translations.sections.credentialsNumber})</span>
              <span className="text-[#111111]">
                {lang === 'id' ? 'SERTIFIKASI & PRESTASI' : 'CREDENTIALS'}
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-[#111111] uppercase tracking-tight">
              {translations.sections.credentialsTitle[lang]}
            </h2>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#666666] mr-2">
              {lang === 'id' ? 'GESER GALERI' : 'SCROLL GALLERY'}
            </span>
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 bg-[#111111] hover:bg-[#FF4D00] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Geser ke kiri"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 bg-[#111111] hover:bg-[#FF4D00] text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Geser ke kanan"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Galeri yang Bisa Digeser (Horizontal Scrollable Carousel) */}
        <div
          ref={scrollContainerRef}
          className="mt-12 flex gap-6 overflow-x-auto scroll-smooth pb-6 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {credentials.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="w-[280px] sm:w-[360px] shrink-0 bg-white border border-[#111111]/15 shadow-md p-5 snap-start group cursor-pointer hover:border-[#FF4D00] transition-all flex flex-col justify-between"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setSelectedItem(item);
              }}
            >
              <div>
                {/* Image Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-white mb-4 border border-[#111111]/10">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title[lang]}
                    category="certificate"
                    title={item.title[lang]}
                    issuer={item.issuer}
                    aspectRatio="aspect-[4/3]"
                    className="w-full h-full"
                    imgClassName="object-contain p-1 group-hover:scale-105"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#111111]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-3 py-1.5 bg-[#FF4D00] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-lg">
                      <ZoomIn className="w-4 h-4" />
                      {lang === 'id' ? 'PERBESAR' : 'ENLARGE'}
                    </span>
                  </div>
                </div>

                {/* Meta */}
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#666666] mb-1.5">
                  <span className="text-[#FF4D00] font-black">
                    {item.type === 'certification'
                      ? (lang === 'id' ? 'SERTIFIKASI' : 'CERTIFICATION')
                      : (lang === 'id' ? 'PRESTASI' : 'ACHIEVEMENT')}
                  </span>
                  <span>{item.date[lang]}</span>
                </div>

                <h3 className="font-display text-xl font-black text-[#111111] uppercase tracking-tight group-hover:text-[#FF4D00] transition-colors leading-snug line-clamp-2">
                  {item.title[lang]}
                </h3>

                <div className="flex items-center gap-2 mt-1.5">
                  {item.logo && (
                    <div className="w-6 h-6 bg-white border border-[#111111]/10 p-0.5 flex items-center justify-center shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.logo}
                        alt={`Logo ${item.issuer}`}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          const parent = e.currentTarget.parentElement;
                          if (parent) parent.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  <p className="text-xs font-semibold text-[#555555] line-clamp-1">
                    {item.issuer}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-[#111111]/10 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#888888]">
                <span>#{String(idx + 1).padStart(2, '0')}</span>
                <span className="text-[#111111] group-hover:text-[#FF4D00]">
                  {lang === 'id' ? 'KLIK DETAIL →' : 'VIEW DETAIL →'}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal (Klik untuk memperbesar) */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-[#111111]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-3xl bg-[#F4F1EA] border-2 border-[#111111] p-6 sm:p-10 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 p-2 bg-[#111111] text-white hover:bg-[#FF4D00] transition-colors cursor-pointer"
              aria-label="Tutup Preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#FF4D00]">
                {selectedItem.issuer} • {selectedItem.date[lang]}
              </p>
              <h3 className="font-display text-2xl sm:text-4xl font-black text-[#111111] uppercase tracking-tight mt-1">
                {selectedItem.title[lang]}
              </h3>
            </div>

            {/* Image Preview */}
            <div className="w-full bg-white border border-[#111111]/20 overflow-hidden max-h-[62vh]">
              <ImageWithFallback
                src={selectedItem.image}
                alt={selectedItem.title[lang]}
                category="certificate"
                title={selectedItem.title[lang]}
                issuer={selectedItem.issuer}
                aspectRatio="aspect-[16/10]"
                className="w-full h-full max-h-[62vh]"
                imgClassName="object-contain p-2"
              />
            </div>

            {/* Description */}
            {selectedItem.description && (
              <p className="text-sm font-medium text-[#333333] leading-relaxed border-l-4 border-[#111111] pl-4">
                {selectedItem.description[lang]}
              </p>
            )}

            <div className="pt-4 border-t border-[#111111]/20 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#666666]">
              <span className="flex items-center gap-1.5 text-[#111111]">
                <ShieldCheck className="w-4 h-4 text-[#FF4D00]" />
                Dokumen Resmi Terdaftar
              </span>
              <button
                onClick={() => setSelectedItem(null)}
                className="px-6 py-2.5 bg-[#111111] hover:bg-[#FF4D00] text-white text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
              >
                TUTUP
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
