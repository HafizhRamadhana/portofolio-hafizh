'use client';

import React, { useState } from 'react';
import { Wind } from 'lucide-react';

export function AirQualitySim({ lang }: { lang: 'id' | 'en' }) {
  const [ppm, setPpm] = useState<number>(45);

  const getAqiStatus = (val: number) => {
    if (val <= 50) {
      return {
        label: lang === 'id' ? 'Kualitas Udara: Sehat (Baik)' : 'Air Quality: Healthy & Clean',
        statusClass: 'bg-[#111111] text-white',
        rating: 'SEHAT (BAIK)',
      };
    } else if (val <= 100) {
      return {
        label: lang === 'id' ? 'Kualitas Udara: Sedang (Moderat)' : 'Air Quality: Moderate',
        statusClass: 'bg-[#FF4D00] text-white',
        rating: 'SEDANG',
      };
    } else {
      return {
        label: lang === 'id' ? 'Kualitas Udara: Tidak Sehat / Bahaya' : 'Air Quality: Hazard / Alert',
        statusClass: 'bg-red-700 text-white',
        rating: 'TIDAK SEHAT',
      };
    }
  };

  const status = getAqiStatus(ppm);

  return (
    <div className="p-5 bg-white border border-[#111111]/20 shadow-md">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#111111]/10">
        <div className="flex items-center gap-2">
          <Wind className="w-4 h-4 text-[#FF4D00]" />
          <span className="font-extrabold text-xs uppercase tracking-wider text-[#111111]">
            TELEMETRI SENSOR GAS MQ-135
          </span>
        </div>
        <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 bg-[#FF4D00] text-white">
          Contoh simulasi
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase font-extrabold text-[#666666]">
            {lang === 'id' ? 'Konsentrasi Partikulat Gas:' : 'Gas Concentration:'}
          </span>
          <span className="font-display text-3xl font-black text-[#111111]">
            {ppm} PPM
          </span>
        </div>

        <input
          type="range"
          min="20"
          max="180"
          value={ppm}
          onChange={(e) => setPpm(Number(e.target.value))}
          className="w-full accent-[#FF4D00] bg-[#E5E5E5] h-2.5 cursor-pointer"
          aria-label="Atur konsentrasi gas simulasi"
        />

        <div className="flex justify-between text-[10px] uppercase font-bold text-[#888888]">
          <span>20 PPM (Alami)</span>
          <span>75 PPM (Kota)</span>
          <span>180 PPM (Polusi Tinggi)</span>
        </div>

        <div className={`p-4 ${status.statusClass} flex items-center justify-between text-xs font-black uppercase tracking-wider`}>
          <span>{status.label}</span>
          <span className="border border-white/40 px-2 py-0.5 text-[10px]">
            {status.rating}
          </span>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            onClick={() => setPpm(35)}
            className="flex-1 py-1.5 bg-[#F4F1EA] hover:bg-[#111111] hover:text-white text-[11px] font-extrabold uppercase transition-colors border border-[#111111]/20"
          >
            {lang === 'id' ? 'Udara Bersih (35 PPM)' : 'Clean Air (35 PPM)'}
          </button>
          <button
            onClick={() => setPpm(140)}
            className="flex-1 py-1.5 bg-[#FF4D00] hover:bg-[#E04400] text-white text-[11px] font-extrabold uppercase transition-colors"
          >
            {lang === 'id' ? 'Asap Pekat (140 PPM)' : 'Heavy Smoke (140 PPM)'}
          </button>
        </div>
      </div>
    </div>
  );
}
