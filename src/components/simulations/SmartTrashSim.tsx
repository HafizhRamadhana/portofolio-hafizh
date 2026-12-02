'use client';

import React from 'react';
import { Trash2 } from 'lucide-react';
import { ProjectWorkflowSim } from './ProjectWorkflowSim';

interface SimSyncProps {
  lang: 'id' | 'en';
  onSyncChange?: (state: { activeStep: number; isPlaying: boolean; reducedMotion: boolean }) => void;
}

export function SmartTrashSim({ lang, onSyncChange }: SimSyncProps) {
  const steps: [
    { title: string; caption: string },
    { title: string; caption: string },
    { title: string; caption: string }
  ] =
    lang === 'id'
      ? [
          {
            title: 'Tempat sampah terisi',
            caption: 'Muatan sampah masuk hingga kapasitas meningkat.',
          },
          {
            title: 'Level terbaca',
            caption: 'Sistem membaca tingkat ketinggian muatan di dalam wadah.',
          },
          {
            title: 'Status penuh',
            caption: 'Status tempat sampah berubah menjadi penuh.',
          },
        ]
      : [
          {
            title: 'Trash bin fills up',
            caption: 'Waste enters the bin and increases fill volume.',
          },
          {
            title: 'Level read',
            caption: 'System reads the current fill level inside the bin.',
          },
          {
            title: 'Full status',
            caption: 'Bin status updates to full.',
          },
        ];

  const fillLevels = [35, 75, 100];

  return (
    <ProjectWorkflowSim
      lang={lang}
      title={lang === 'id' ? 'ALUR SMART TRASH BIN IOT' : 'IOT SMART TRASH BIN FLOW'}
      icon={<Trash2 className="w-4 h-4" />}
      steps={steps}
      onSyncChange={onSyncChange}
      renderStage={(step, reducedMotion) => {
        const level = fillLevels[step] ?? 100;
        const isFull = step === 2;

        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase text-[#555555]">
                {lang === 'id' ? 'Level Pengisian:' : 'Fill Level:'}
              </span>
              <span
                className={`font-display text-2xl sm:text-3xl font-black ${
                  isFull ? 'text-[#FF4D00]' : 'text-[#111111]'
                }`}
              >
                {level}%
              </span>
            </div>

            <div className="w-full h-6 bg-white border border-[#111111] overflow-hidden">
              <div
                className={`h-full ${
                  reducedMotion ? 'transition-none' : 'transition-all duration-500 ease-out'
                } ${isFull ? 'bg-[#FF4D00]' : 'bg-[#111111]'}`}
                style={{ width: `${level}%` }}
              />
            </div>

            <div
              className={`px-3 py-2 text-xs font-black uppercase tracking-wider flex items-center justify-between ${
                isFull ? 'bg-[#FF4D00] text-white' : 'bg-white border border-[#111111]/15 text-[#111111]'
              }`}
            >
              <span>{lang === 'id' ? 'Status Tempat Sampah' : 'Bin Status'}</span>
              <span>
                {isFull
                  ? lang === 'id'
                    ? 'PENUH'
                    : 'FULL'
                  : step === 1
                  ? lang === 'id'
                    ? 'LEVEL TERBACA'
                    : 'LEVEL READ'
                  : lang === 'id'
                  ? 'TERISI'
                  : 'FILLING'}
              </span>
            </div>
          </div>
        );
      }}
    />
  );
}
