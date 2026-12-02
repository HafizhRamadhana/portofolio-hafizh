'use client';

import React from 'react';
import { Car } from 'lucide-react';
import { ProjectWorkflowSim } from './ProjectWorkflowSim';

interface SimSyncProps {
  lang: 'id' | 'en';
  onSyncChange?: (state: { activeStep: number; isPlaying: boolean; reducedMotion: boolean }) => void;
}

export function SmartParkingSim({ lang, onSyncChange }: SimSyncProps) {
  const steps: [
    { title: string; caption: string },
    { title: string; caption: string },
    { title: string; caption: string }
  ] =
    lang === 'id'
      ? [
          {
            title: 'Kendaraan masuk',
            caption: 'Kendaraan masuk ke area parkir menuju slot kosong.',
          },
          {
            title: 'Slot terdeteksi',
            caption: 'Sistem mendeteksi keberadaan kendaraan pada slot.',
          },
          {
            title: 'Status slot berubah',
            caption: 'Status slot parkir berubah dari kosong menjadi terisi.',
          },
        ]
      : [
          {
            title: 'Vehicle enters',
            caption: 'Vehicle enters the parking area toward an open slot.',
          },
          {
            title: 'Slot detected',
            caption: 'System detects the vehicle in the parking slot.',
          },
          {
            title: 'Slot status changes',
            caption: 'Parking slot status updates from vacant to occupied.',
          },
        ];

  return (
    <ProjectWorkflowSim
      lang={lang}
      title={lang === 'id' ? 'ALUR SMART PARKING SYSTEM' : 'SMART PARKING SYSTEM FLOW'}
      icon={<Car className="w-4 h-4" />}
      steps={steps}
      onSyncChange={onSyncChange}
      renderStage={(step, reducedMotion) => {
        const slotOccupied = step === 2;
        const slotDetected = step >= 1;

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              {/* Slot A1 - Target animasi */}
              <div
                className={`p-3 border-2 text-center ${
                  reducedMotion ? 'transition-none' : 'transition-all duration-300'
                } ${
                  slotOccupied
                    ? 'bg-[#111111] border-[#111111] text-white'
                    : slotDetected
                    ? 'bg-[#FF4D00] border-[#FF4D00] text-white'
                    : 'bg-white border-[#FF4D00] text-[#111111]'
                }`}
              >
                <p className="font-display text-lg font-black leading-none">A-01</p>
                <div className="mt-1.5 flex items-center justify-center gap-1 text-[10px] font-black uppercase">
                  <Car className="w-3.5 h-3.5" />
                  <span>
                    {slotOccupied
                      ? lang === 'id'
                        ? 'TERISI'
                        : 'OCCUPIED'
                      : slotDetected
                      ? lang === 'id'
                        ? 'TERDETEKSI'
                        : 'DETECTED'
                      : lang === 'id'
                      ? 'MASUK...'
                      : 'ENTERING...'}
                  </span>
                </div>
              </div>

              {/* Slot A2 - Kosong */}
              <div className="p-3 border border-[#111111]/20 bg-white text-center text-[#111111]">
                <p className="font-display text-lg font-black leading-none">A-02</p>
                <p className="mt-1.5 text-[10px] font-black uppercase text-[#666666]">
                  {lang === 'id' ? 'KOSONG' : 'VACANT'}
                </p>
              </div>

              {/* Slot A3 - Kosong */}
              <div className="p-3 border border-[#111111]/20 bg-white text-center text-[#111111]">
                <p className="font-display text-lg font-black leading-none">A-03</p>
                <p className="mt-1.5 text-[10px] font-black uppercase text-[#666666]">
                  {lang === 'id' ? 'KOSONG' : 'VACANT'}
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#111111]/15 px-3 py-2 text-[11px] font-bold text-[#111111] flex items-center justify-between gap-2">
              <span className="text-[#666666] uppercase">
                {lang === 'id' ? 'Slot Kosong:' : 'Vacant Slots:'}
              </span>
              <span className="text-[#FF4D00] font-black">
                {slotOccupied ? '2 / 3 (A-02, A-03)' : '3 / 3 (A-01, A-02, A-03)'}
              </span>
            </div>
          </div>
        );
      }}
    />
  );
}
