'use client';

import React from 'react';
import { Wind } from 'lucide-react';
import { ProjectWorkflowSim } from './ProjectWorkflowSim';

interface SimSyncProps {
  lang: 'id' | 'en';
  onSyncChange?: (state: { activeStep: number; isPlaying: boolean; reducedMotion: boolean }) => void;
}

export function AirQualitySim({ lang, onSyncChange }: SimSyncProps) {
  const steps: [
    { title: string; caption: string },
    { title: string; caption: string },
    { title: string; caption: string }
  ] =
    lang === 'id'
      ? [
          {
            title: 'Udara terbaca',
            caption: 'Sistem membaca kondisi udara di sekitar.',
          },
          {
            title: 'Nilai tampil',
            caption: 'Nilai hasil pembacaan kualitas udara tampil pada sistem.',
          },
          {
            title: 'Status kualitas berubah',
            caption: 'Status kualitas udara berubah mengikuti nilai pembacaan.',
          },
        ]
      : [
          {
            title: 'Air read',
            caption: 'System reads the surrounding air condition.',
          },
          {
            title: 'Value displayed',
            caption: 'Measured air quality value is shown by the system.',
          },
          {
            title: 'Quality status changes',
            caption: 'Air quality status updates according to the reading.',
          },
        ];

  const readings = [
    { value: '—', status: lang === 'id' ? 'Membaca udara...' : 'Reading air...', alert: false },
    { value: '62', status: lang === 'id' ? 'Baik' : 'Good', alert: false },
    { value: '115', status: lang === 'id' ? 'Berubah (Perlu Perhatian)' : 'Changed (Warning)', alert: true },
  ];

  return (
    <ProjectWorkflowSim
      lang={lang}
      title={lang === 'id' ? 'ALUR MONITORING KUALITAS UDARA' : 'AIR QUALITY MONITORING FLOW'}
      icon={<Wind className="w-4 h-4" />}
      steps={steps}
      onSyncChange={onSyncChange}
      renderStage={(step, reducedMotion) => {
        const current = readings[step] ?? readings[2];

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white border border-[#111111]/15 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#666666]">
                  {lang === 'id' ? 'Nilai Pembacaan' : 'Measured Value'}
                </p>
                <p className="font-display text-3xl font-black text-[#111111] mt-1">
                  {current.value}
                </p>
              </div>

              <div
                className={`p-3 border ${
                  reducedMotion ? 'transition-none' : 'transition-colors duration-300'
                } ${
                  current.alert
                    ? 'bg-[#FF4D00] border-[#FF4D00] text-white'
                    : 'bg-[#111111] border-[#111111] text-white'
                }`}
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-white/80">
                  {lang === 'id' ? 'Status Kualitas' : 'Quality Status'}
                </p>
                <p className="text-sm font-black uppercase mt-2 leading-tight">
                  {current.status}
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#111111]/15 px-3 py-2 text-[11px] font-bold text-[#111111] flex items-center justify-between">
              <span className="text-[#666666] uppercase">{lang === 'id' ? 'Tahap:' : 'Stage:'}</span>
              <span className="text-[#FF4D00]">{steps[step].title}</span>
            </div>
          </div>
        );
      }}
    />
  );
}
