'use client';

import React, { useState } from 'react';
import { Wifi, CheckCircle, MapPin, RefreshCw, Smartphone, Database } from 'lucide-react';

export function NfcAttendanceSim({ lang }: { lang: 'id' | 'en' }) {
  const [step, setStep] = useState<'idle' | 'scanning' | 'geofence' | 'success'>('idle');
  const [log, setLog] = useState<{ uid: string; time: string; loc: string } | null>(null);

  const startSimulation = () => {
    setStep('scanning');
    setTimeout(() => {
      setStep('geofence');
      setTimeout(() => {
        const now = new Date();
        setLog({
          uid: 'E4:7B:9A:21 (Mifare Classic 1K)',
          time: now.toLocaleTimeString(),
          loc: 'Radius 12m Kampus PNL (Valid)',
        });
        setStep('success');
      }, 700);
    }, 600);
  };

  const resetSimulation = () => {
    setStep('idle');
    setLog(null);
  };

  return (
    <div className="p-5 bg-white border border-[#111111]/20 shadow-md">
      {/* Simulation Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#111111]/10">
        <div className="flex items-center gap-2">
          <Smartphone className="w-4 h-4 text-[#FF4D00]" />
          <span className="font-extrabold text-xs uppercase tracking-wider text-[#111111]">
            DEMO SIMULASI SMART CARD NFC
          </span>
        </div>
        <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 bg-[#FF4D00] text-white">
          Contoh simulasi
        </span>
      </div>

      <div className="space-y-4">
        {step === 'idle' && (
          <div className="text-center py-6 space-y-3 bg-[#F4F1EA] p-4">
            <div className="w-12 h-12 mx-auto bg-[#111111] flex items-center justify-center text-white">
              <Wifi className="w-6 h-6 rotate-90" />
            </div>
            <p className="text-xs text-[#333333] font-bold">
              {lang === 'id'
                ? 'Dekatkan Smart Card NFC mahasiswa ke area sensor simulasi:'
                : 'Bring student NFC Smart Card near the simulated sensor:'}
            </p>
            <button
              onClick={startSimulation}
              className="px-6 py-2.5 bg-[#FF4D00] hover:bg-[#E04400] text-white text-xs font-black uppercase tracking-[0.15em] transition-all cursor-pointer shadow-sm active:scale-95"
            >
              {lang === 'id' ? '⚡ TAP KARTU NFC' : '⚡ TAP NFC CARD'}
            </button>
          </div>
        )}

        {step === 'scanning' && (
          <div className="text-center py-8 space-y-2 bg-[#F4F1EA]">
            <div className="w-8 h-8 mx-auto border-2 border-[#111111] border-t-transparent animate-spin" />
            <p className="text-xs font-bold text-[#111111] uppercase tracking-wider">
              {lang === 'id' ? 'MEMBACA UID KARTU FISIK...' : 'READING CARD UID...'}
            </p>
          </div>
        )}

        {step === 'geofence' && (
          <div className="text-center py-8 space-y-2 bg-[#F4F1EA]">
            <MapPin className="w-8 h-8 mx-auto text-[#FF4D00] animate-bounce" />
            <p className="text-xs font-bold text-[#FF4D00] uppercase tracking-wider">
              {lang === 'id' ? 'VERIFIKASI RADIUS GPS GEOFENCING...' : 'VERIFYING GPS GEOFENCE...'}
            </p>
          </div>
        )}

        {step === 'success' && log && (
          <div className="space-y-3">
            <div className="p-3 bg-[#111111] text-white flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <CheckCircle className="w-4 h-4 text-[#FF4D00]" />
              <span>{lang === 'id' ? 'PRESENSI BERHASIL DICATAT & DISINKRONISASI!' : 'ATTENDANCE VERIFIED & RECORDED!'}</span>
            </div>

            <div className="bg-[#F4F1EA] p-4 text-xs space-y-2 font-mono text-[#222222]">
              <div className="flex flex-wrap justify-between gap-x-3 gap-y-0.5">
                <span className="text-[#666666]">NFC UID:</span>
                <span className="font-bold text-[#111111]">{log.uid}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-x-3 gap-y-0.5">
                <span className="text-[#666666]">WAKTU:</span>
                <span className="font-bold text-[#111111]">{log.time}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-x-3 gap-y-0.5">
                <span className="text-[#666666]">GEOFENCE GPS:</span>
                <span className="font-bold text-[#FF4D00]">{log.loc}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-x-3 gap-y-0.5 border-t border-[#111111]/10 pt-1.5 font-bold">
                <span className="text-[#666666]">DATABASE:</span>
                <span className="text-[#111111] flex items-center gap-1">
                  <Database className="w-3.5 h-3.5 text-[#FF4D00]" />
                  Cloud Firestore Realtime Sync
                </span>
              </div>
            </div>

            <button
              onClick={resetSimulation}
              className="w-full py-2 bg-white border border-[#111111] hover:bg-[#111111] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Ulangi Simulasi' : 'Restart Simulation'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
