'use client';

import React from 'react';
import { Thermometer, Network, Monitor, Server } from 'lucide-react';
import { ProjectWorkflowSim } from './ProjectWorkflowSim';

interface SimSyncProps {
  lang: 'id' | 'en';
  onSyncChange?: (state: { activeStep: number; isPlaying: boolean; reducedMotion: boolean }) => void;
}

export function ScadaTemperatureSim({ lang, onSyncChange }: SimSyncProps) {
  const steps: [
    { title: string; caption: string },
    { title: string; caption: string },
    { title: string; caption: string }
  ] =
    lang === 'id'
      ? [
          {
            title: 'Suhu terbaca',
            caption: 'Suhu ruangan server SCADA terbaca oleh sistem.',
          },
          {
            title: 'Dikirim lewat jaringan IP',
            caption: 'Data suhu dikirim melalui simulasi jaringan IP Cisco.',
          },
          {
            title: 'Tampil di panel monitoring',
            caption: 'Hasil pembacaan suhu tampil pada panel monitoring.',
          },
        ]
      : [
          {
            title: 'Temperature read',
            caption: 'SCADA server room temperature is read by the system.',
          },
          {
            title: 'Sent over IP network',
            caption: 'Temperature data is transmitted via Cisco IP network.',
          },
          {
            title: 'Shown on monitoring panel',
            caption: 'Temperature reading appears on the monitoring panel.',
          },
        ];

  return (
    <ProjectWorkflowSim
      lang={lang}
      title={lang === 'id' ? 'ALUR MONITORING SUHU SCADA IP' : 'SCADA IP TEMPERATURE FLOW'}
      icon={<Server className="w-4 h-4" />}
      steps={steps}
      onSyncChange={onSyncChange}
      renderStage={(step, reducedMotion) => {
        const nodes = [
          {
            icon: <Thermometer className="w-5 h-5" />,
            label: lang === 'id' ? 'Ruang Server' : 'Server Room',
            value: '24°C',
          },
          {
            icon: <Network className="w-5 h-5" />,
            label: lang === 'id' ? 'Jaringan IP Cisco' : 'Cisco IP Network',
            value: step >= 1 ? (lang === 'id' ? 'Terkirim' : 'Sent') : '—',
          },
          {
            icon: <Monitor className="w-5 h-5" />,
            label: lang === 'id' ? 'Panel Monitoring' : 'Monitoring Panel',
            value: step === 2 ? '24°C' : '—',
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
                    <p className="font-display text-base font-black mt-1">{node.value}</p>
                  </div>
                );
              })}
            </div>
            <div className="bg-white border border-[#111111]/15 px-3 py-2 text-[11px] font-bold text-[#111111] flex items-center justify-between gap-2">
              <span className="text-[#666666] uppercase">Panel:</span>
              <span className="text-[#FF4D00] text-right">
                {step === 2
                  ? lang === 'id'
                    ? 'Suhu Ruang Server: 24°C (Tampil)'
                    : 'Server Room Temp: 24°C (Displayed)'
                  : steps[step].title}
              </span>
            </div>
          </div>
        );
      }}
    />
  );
}
