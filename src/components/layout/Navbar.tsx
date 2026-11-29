'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolioData';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export function Navbar() {
  const { lang, toggleLang } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '#tentang', label: portfolioData.translations.nav.about[lang], code: '01' },
    { href: '#perjalanan', label: portfolioData.translations.nav.journey[lang], code: '02' },
    { href: '#proyek', label: portfolioData.translations.nav.projects[lang], code: '03' },
    { href: '#keahlian', label: portfolioData.translations.nav.skills[lang], code: '04' },
    { href: '#sertifikat', label: portfolioData.translations.nav.credentials[lang], code: '05' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F4F1EA]/95 backdrop-blur-md border-b border-[#111111]/10 py-3 shadow-sm'
          : 'bg-[#F4F1EA]/90 sm:bg-transparent py-4 sm:py-6'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="flex items-center justify-between gap-2">
          
          {/* Logo Polos di Kiri: "Hafizh Ramadhana" */}
          <a
            href="#"
            className="group flex flex-col focus:outline-none shrink-0"
            aria-label="Hafizh Ramadhana — Beranda"
          >
            <span className="font-display text-lg sm:text-2xl text-[#111111] tracking-tight group-hover:text-[#FF4D00] transition-colors leading-none">
              HAFIZH RAMADHANA
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#666666] font-semibold mt-1">
              TRKJ • PNL 2026
            </span>
          </a>

          {/* Menu Teks (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <a
                key={item.code}
                href={item.href}
                className="group flex items-baseline gap-1.5 text-xs uppercase tracking-[0.15em] font-bold text-[#111111] hover:text-[#FF4D00] transition-colors py-1"
              >
                <span className="text-[10px] text-[#888888] font-mono group-hover:text-[#FF4D00]">
                  {item.code}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Action Area: Language & Tombol Solid (Desktop) */}
          <div className="hidden sm:flex items-center gap-5 shrink-0">
            <button
              onClick={toggleLang}
              className="text-xs font-bold uppercase tracking-wider text-[#111111] hover:text-[#FF4D00] transition-colors py-1 cursor-pointer focus:outline-none"
              aria-label="Switch Language ID/EN"
            >
              <span className={lang === 'id' ? 'text-[#FF4D00]' : 'text-[#888888]'}>ID</span>
              <span className="text-[#888888] mx-1">/</span>
              <span className={lang === 'en' ? 'text-[#FF4D00]' : 'text-[#888888]'}>EN</span>
            </button>

            <a
              href="#kontak"
              className="px-5 py-2.5 bg-[#111111] hover:bg-[#FF4D00] text-[#F4F1EA] text-xs uppercase font-extrabold tracking-[0.15em] transition-all duration-200 active:scale-95 inline-flex items-center gap-2"
            >
              <span>{portfolioData.translations.nav.contactMe[lang]}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Action Controls (< 640px) */}
          <div className="flex items-center gap-2 sm:hidden shrink-0">
            <button
              onClick={toggleLang}
              className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111111] border border-[#111111]/20 bg-white"
              aria-label="Ganti Bahasa"
            >
              <span className={lang === 'id' ? 'text-[#FF4D00]' : 'text-[#666666]'}>ID</span>/
              <span className={lang === 'en' ? 'text-[#FF4D00]' : 'text-[#666666]'}>EN</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[#111111] border border-[#111111]/20 bg-white hover:text-[#FF4D00] focus:outline-none"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F4F1EA] border-b border-[#111111]/20 px-5 pt-4 pb-6 mt-3 space-y-3 shadow-xl">
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <a
                key={item.code}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-baseline justify-between py-2 border-b border-[#111111]/10 text-sm font-bold text-[#111111] hover:text-[#FF4D00] transition-colors"
              >
                <span>{item.label}</span>
                <span className="text-xs text-[#888888] font-mono">{item.code}</span>
              </a>
            ))}
          </nav>

          <a
            href="#kontak"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 bg-[#111111] text-white text-xs uppercase font-extrabold tracking-[0.2em] shadow-md mt-3"
          >
            <span>{portfolioData.translations.nav.contactMe[lang]}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
