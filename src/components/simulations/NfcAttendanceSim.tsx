'use client';

import React from 'react';
import { CreditCard, MapPin, Database, Smartphone } from 'lucide-react';
import { ProjectWorkflowSim } from './ProjectWorkflowSim';

interface SimSyncProps {
  lang: 'id' | 'en';
  onSyncChange?: (state: { activeStep: number; isPlaying: boolean; reducedMotion: boolean }) => void;
}

export function NfcAttendanceSim({ lang, onSyncChange }: SimSyncProps) {
  const steps: [
    { title: string; caption: string },
    { title: string; caption: string },
    { title: string; caption: string }
  ] =
    lang === 'id'
      ? [
          {
            title: 'Kartu ditempel',
            caption: 'Smart card NFC ditempel ke area pembaca kartu.',
          },
          {
            title: 'Lokasi GPS dicek',
            caption: 'Geofencing GPS & Firebase Authentication memverifikasi presensi.',
          },
          {
            title: 'Data tersimpan di Cloud Firestore',
            caption: 'Data presensi disimpan otomatis ke Cloud Firestore.',
          },
        ]
      : [
          {
            title: 'Card tapped',
            caption: 'NFC smart card is tapped onto the card reader.',
          },
          {
            title: 'GPS location checked',
            caption: 'GPS geofencing & Firebase Authentication verify attendance.',
          },
          {
            title: 'Saved to Cloud Firestore',
            caption: 'Attendance record is stored in Cloud Firestore.',
          },
        ];

  return (
    <ProjectWorkflowSim
      lang={lang}
      title={lang === 'id' ? 'ALUR PRESENSI SMART CARD NFC' : 'NFC SMART CARD ATTENDANCE FLOW'}
      icon={<Smartphone className="w-4 h-4" />}
      steps={steps}
      onSyncChange={onSyncChange}
      renderStage={(step, reducedMotion) => {
        const nodes = [
          {
            icon: <CreditCard className="w-5 h-5" />,
            label: 'NFC Card',
            badge: step === 0 ? (lang === 'id' ? 'Ditempel' : 'Tapped') : 'OK',
          },
          {
            icon: <MapPin className="w-5 h-5" />,
            label: 'GPS & Auth',
            badge: step === 1 ? (lang === 'id' ? 'Dicek' : 'Checking') : step > 1 ? 'Valid' : '—',
          },
          {
            icon: <Database className="w-5 h-5" />,
            label: 'Cloud Firestore',
            badge: step === 2 ? (lang === 'id' ? 'Tersimpan' : 'Saved') : '—',
          },
        ];

        return (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2 sm:gap-4 items-center">
              {nodes.map((node, idx) => {
                const active = step === idx;
                const done = step > idx;
                return (
                  <div
                    key={idx}
                    className={`p-2.5 sm:p-3 border text-center ${
                      reducedMotion ? 'transition-none' : 'transition-all duration-300'
                    } ${
                      active
                        ? 'bg-[#FF4D00] border-[#FF4D00] text-white scale-[1.03] shadow-sm'
                        : done
                        ? 'bg-[#111111] border-[#111111] text-white'
                        : 'bg-white border-[#111111]/15 text-[#666666]'
                    }`}
                  >
                    <div className="flex justify-center mb-1.5">{node.icon}</div>
                    <p className="text-[11px] font-black uppercase tracking-tight leading-tight">
                      {node.label}
                    </p>
                    <p
                      className={`text-[10px] font-bold mt-1 ${
                        active || done ? 'text-white/90' : 'text-[#888888]'
                      }`}
                    >
                      {node.badge}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="bg-white border border-[#111111]/15 px-3 py-2 text-[11px] font-bold text-[#111111] flex items-center justify-between gap-2">
              <span className="text-[#666666] uppercase">Status:</span>
              <span className="text-[#FF4D00] text-right">{steps[step].title}</span>
            </div>
          </div>
        );
      }}
    />
  );
}
