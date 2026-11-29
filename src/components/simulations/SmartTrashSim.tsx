'use client';

import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';

export function SmartTrashSim({ lang }: { lang: 'id' | 'en' }) {
  const [fillLevel, setFillLevel] = useState<number>(40);

  const isFull = fillLevel >= 85;
  const isWarning = fillLevel >= 60 && fillLevel < 85;

  const handleAddWaste = () => {
    setFillLevel((prev) => (prev >= 100 ? 0 : Math.min(100, prev + 25)));
  };

  return (
    <div className="p-5 bg-white border border-[#111111]/20 shadow-md">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#111111]/10">
        <div className="flex items-center gap-2">
          <Trash2 className="w-4 h-4 text-[#FF4D00]" />
          <span className="font-extrabold text-xs uppercase tracking-wider text-[#111111]">
            SENSOR LEVEL TEMPAT SAMPAH IOT
          </span>
        </div>
        <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 bg-[#FF4D00] text-white">
          Contoh simulasi
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase font-extrabold text-[#666666]">
            {lang === 'id' ? 'Muatan Sampah:' : 'Waste Level:'}
          </span>
          <span className={`font-display text-3xl font-black ${isFull ? 'text-red-600' : isWarning ? 'text-[#FF4D00]' : 'text-[#111111]'}`}>
            {fillLevel}% ({100 - fillLevel} cm jarak)
          </span>
        </div>

        <div className="w-full bg-[#E5E5E5] h-5 overflow-hidden border border-[#111111]">
          <div
            className={`h-full transition-all duration-300 ${isFull ? 'bg-red-600' : isWarning ? 'bg-[#FF4D00]' : 'bg-[#111111]'}`}
            style={{ width: `${fillLevel}%` }}
          />
        </div>

        <div className={`p-3 text-xs font-black uppercase tracking-wider text-white ${
          isFull ? 'bg-red-600' : isWarning ? 'bg-[#FF4D00]' : 'bg-[#111111]'
        }`}>
          {isFull
            ? (lang === 'id' ? 'BAK PENUH! SERVO MENGUNCI OTOMATIS' : 'BIN FULL! SERVO LOCKED')
            : isWarning
            ? (lang === 'id' ? 'KAPASITAS TINGGI (>60%)' : 'CAPACITY HIGH (>60%)')
            : (lang === 'id' ? 'KAPASITAS AMAN (TERSEDIA)' : 'CAPACITY NORMAL (READY)')}
        </div>

        <button
          onClick={handleAddWaste}
          className="w-full py-2.5 bg-[#111111] hover:bg-[#FF4D00] text-white text-xs font-black uppercase tracking-wider transition-colors cursor-pointer"
        >
          {fillLevel >= 100
            ? (lang === 'id' ? '↺ KOSONGKAN TEMPAT SAMPAH' : '↺ EMPTY SMART BIN')
            : (lang === 'id' ? '+ TAMBAH SAMPAH (SIMULASI)' : '+ ADD WASTE (SIMULATION)')}
        </button>
      </div>
    </div>
  );
}
