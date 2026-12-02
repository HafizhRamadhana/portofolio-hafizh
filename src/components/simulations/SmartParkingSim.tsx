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
        const isEntering = step === 0;
        const isDetected = step === 1;
        const isOccupied = step === 2;

        return (
          <div className="space-y-3">
            {/* Step 0: Car on entry lane indicator */}
            <div
              className={`px-3 py-2 border text-[11px] font-bold flex items-center justify-between gap-2 ${
                reducedMotion ? 'transition-none' : 'transition-colors duration-300'
              } ${
                isEntering
                  ? 'bg-[#FF4D00] border-[#FF4D00] text-white'
                  : 'bg-white border-[#111111]/15 text-[#666666]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 uppercase">
                <Car className="w-3.5 h-3.5" />
                {lang === 'id' ? 'Jalur Masuk Parkir' : 'Parking Entry Lane'}
              </span>
              <span className="font-black uppercase">
                {isEntering
                  ? lang === 'id'
                    ? 'Kendaraan masuk → A-01'
                    : 'Entering → A-01'
                  : lang === 'id'
                  ? 'Sudah di slot A-01'
                  : 'In slot A-01'}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {/* Slot A-01 */}
              <div
                className={`p-3 border-2 text-center ${
                  reducedMotion ? 'transition-none' : 'transition-all duration-300'
                } ${
                  isOccupied
                    ? 'bg-[#111111] border-[#111111] text-white'
                    : isDetected
                    ? 'bg-[#FF4D00] border-[#FF4D00] text-white'
                    : 'bg-white border-[#111111]/25 text-[#111111]'
                }`}
              >
                <p className="font-display text-lg font-black leading-none">A-01</p>
                <div className="mt-1.5 flex items-center justify-center gap-1 text-[10px] font-black uppercase">
                  {(isDetected || isOccupied) && <Car className="w-3.5 h-3.5 shrink-0" />}
                  <span>
                    {isOccupied
                      ? lang === 'id'
                        ? 'TERISI'
                        : 'OCCUPIED'
                      : isDetected
                      ? lang === 'id'
                        ? 'TERDETEKSI'
                        : 'DETECTED'
                      : lang === 'id'
                      ? 'KOSONG'
                      : 'VACANT'}
                  </span>
                </div>
              </div>

              {/* Slot A-02 */}
              <div className="p-3 border border-[#111111]/20 bg-white text-center text-[#111111]">
                <p className="font-display text-lg font-black leading-none">A-02</p>
                <p className="mt-1.5 text-[10px] font-black uppercase text-[#666666]">
                  {lang === 'id' ? 'KOSONG' : 'VACANT'}
                </p>
              </div>

              {/* Slot A-03 */}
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
                {isOccupied ? '2 / 3 (A-02, A-03)' : '3 / 3 (A-01, A-02, A-03)'}
              </span>
            </div>
          </div>
        );
      }}
    />
  );
}
