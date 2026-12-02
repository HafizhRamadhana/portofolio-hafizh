'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { portfolioData } from '@/data/portfolioData';
import { Send, ArrowUpRight, MapPin } from 'lucide-react';

export function SectionContact() {
  const { lang } = useLanguage();
  const { personal, translations } = portfolioData;
  const formText = translations.contactForm;

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    subjectIndex: 0,
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sender = formData.name.trim() || 'Rekan Profesional';
    const comp = formData.company.trim() || '-';
    const selectedOpt = formText.subjectOptions[formData.subjectIndex] || formText.subjectOptions[0];
    const subj = selectedOpt[lang] || 'Diskusi Kerja';
    const msg = formData.message.trim() || 'Halo Hafizh, saya tertarik berdiskusi mengenai peluang kerja / implementasi proyek.';

    const payload = `Halo Hafizh Ramadhana,\n\nNama: ${sender}\nInstansi: ${comp}\nTopik: ${subj}\n\nPesan:\n${msg}\n\n-- Dikirim via Portofolio`;
    window.open(`https://wa.me/6281376752304?text=${encodeURIComponent(payload)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="kontak" className="py-24 sm:py-36 bg-[#111111] text-[#F4F1EA] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        
        {/* Section Header Label */}
        <div className="flex items-center gap-3 pb-6 border-b border-white/20 text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D00]">
          <span className="font-black text-sm">
            ({translations.sections.contactNumber})
          </span>
          <span className="text-white">
            {lang === 'id' ? 'HUBUNGI SAYA' : 'GET IN TOUCH'}
          </span>
          <span className="ml-auto hidden sm:inline text-[#888888]">
            BIREUEN, ACEH
          </span>
        </div>

        {/* Judul Sangat Besar (Garasi Drift Magazine Style) */}
        <div className="mt-12 sm:mt-16">
          <h2 className="font-display text-5xl sm:text-7xl lg:text-9xl font-black text-white uppercase tracking-tight leading-[0.88] break-words">
            {lang === 'id' ? 'MARI BERKOLABORASI' : "LET'S BUILD TOGETHER"}
          </h2>
          <p className="text-base sm:text-xl text-[#AAAAAA] font-bold mt-6 max-w-2xl leading-relaxed">
            {lang === 'id'
              ? 'Terbuka untuk peluang kerja penuh waktu, pemeliharaan perangkat, implementasi IoT & jaringan, serta kerja sama operasional teknis.'
              : 'Open for full-time career roles, network & IoT implementation, and operational systems engineering.'}
          </p>
        </div>

        {/* Main Grid: Direct Contacts vs Simple WhatsApp Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 mt-16 items-start">
          
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase font-extrabold tracking-widest text-[#FF4D00]">
              {lang === 'id' ? '// SALURAN RESMI' : '// DIRECT CHANNELS'}
            </p>

            <div className="space-y-4">
              {/* WhatsApp */}
              <a
                href={personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 bg-white/[0.04] hover:bg-[#FF4D00] border border-white/10 hover:border-[#FF4D00] block group transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 bg-white border border-white/20 p-2 flex items-center justify-center shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/logos/whatsapp.svg"
                        alt="Logo WhatsApp"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-[#888888] group-hover:text-white">
                        {lang === 'id' ? 'WhatsApp Langsung' : 'Direct WhatsApp'}
                      </p>
                      <p className="font-display text-2xl font-black text-white group-hover:text-white">
                        +62 813-7675-2304
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#FF4D00] group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${personal.email}?subject=${encodeURIComponent(formText.emailSubject)}`}
                className="p-6 bg-white/[0.04] hover:bg-[#FF4D00] border border-white/10 hover:border-[#FF4D00] block group transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 bg-white border border-white/20 p-2 flex items-center justify-center shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/logos/gmail.svg"
                        alt="Logo Gmail"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-[#888888] group-hover:text-white">
                        {lang === 'id' ? 'Email Resmi' : 'Official Email'}
                      </p>
                      <p className="font-display text-xl sm:text-2xl font-black text-white group-hover:text-white break-all">
                        {personal.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#FF4D00] group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </a>

              {/* Location */}
              <div className="p-6 bg-white/[0.02] border border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 bg-[#111111] border border-white/20 text-[#FF4D00] flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#888888]">
                    {lang === 'id' ? 'Domisili' : 'Location'}
                  </p>
                  <p className="font-bold text-white text-base">
                    {personal.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 border-l-2 border-[#FF4D00] bg-white/[0.02] text-xs text-[#AAAAAA] leading-relaxed">
              {lang === 'id'
                ? 'Terbiasa bekerja fleksibel, siap berkoordinasi tim, dan bersedia melakukan dinas lapangan / relokasi kerja.'
                : 'Flexible, ready for cross-functional teamwork, on-site field engineering, and relocation.'}
            </div>
          </div>

          {/* Simple WhatsApp Form */}
          <div className="lg:col-span-7 bg-[#1A1A1A] p-5 sm:p-12 border border-white/15 shadow-2xl">
            <div className="pb-6 mb-8 border-b border-white/15">
              <p className="text-xs uppercase font-extrabold tracking-widest text-[#FF4D00]">
                {lang === 'id' ? '// FORMULIR PESAN WHATSAPP' : '// WHATSAPP MESSAGE FORM'}
              </p>
              <h3 className="font-display text-3xl font-black text-white uppercase mt-1">
                {lang === 'id' ? 'KIRIM PESAN SINGKAT' : 'SEND A QUICK MESSAGE'}
              </h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#CCCCCC]">
                    {formText.nameLabel[lang]} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={formText.namePlaceholder[lang]}
                    className="w-full px-4 py-3 bg-[#111111] border border-white/20 focus:border-[#FF4D00] text-sm text-white placeholder-[#666666] outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#CCCCCC]">
                    {formText.companyLabel[lang]}
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder={formText.companyPlaceholder[lang]}
                    className="w-full px-4 py-3 bg-[#111111] border border-white/20 focus:border-[#FF4D00] text-sm text-white placeholder-[#666666] outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#CCCCCC]">
                  {formText.subjectLabel[lang]}
                </label>
                <select
                  value={formData.subjectIndex}
                  onChange={(e) => setFormData({ ...formData, subjectIndex: Number(e.target.value) })}
                  className="w-full px-4 py-3 bg-[#111111] border border-white/20 focus:border-[#FF4D00] text-sm text-white outline-none transition-colors cursor-pointer"
                >
                  {formText.subjectOptions.map((opt, oIdx) => (
                    <option key={oIdx} value={oIdx} className="bg-[#111111] text-white">
                      {opt[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#CCCCCC]">
                  {formText.messageLabel[lang]} *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={formText.messagePlaceholder[lang]}
                  className="w-full px-4 py-3 bg-[#111111] border border-white/20 focus:border-[#FF4D00] text-sm text-white placeholder-[#666666] outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#FF4D00] hover:bg-[#E04400] text-white text-xs font-black uppercase tracking-[0.2em] transition-all shadow-md active:scale-95 cursor-pointer flex items-center justify-center gap-3"
              >
                <span>{formText.buttonText[lang]}</span>
                <Send className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-[#888888] text-center font-bold uppercase tracking-wider">
                Pesan akan langsung membuka aplikasi WhatsApp dengan isi yang terformat rapi.
              </p>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
