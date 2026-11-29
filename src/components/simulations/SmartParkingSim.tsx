'use client';

import React, { useState } from 'react';
import { Car, Compass } from 'lucide-react';

interface ParkingSlot {
  id: string;
  name: string;
  isOccupied: boolean;
}

export function SmartParkingSim({ lang }: { lang: 'id' | 'en' }) {
  const [slots, setSlots] = useState<ParkingSlot[]>([
    { id: '1', name: 'A-01', isOccupied: true },
    { id: '2', name: 'A-02', isOccupied: false },
    { id: '3', name: 'A-03', isOccupied: false },
    { id: '4', name: 'B-01', isOccupied: true },
    { id: '5', name: 'B-02', isOccupied: true },
    { id: '6', name: 'B-03', isOccupied: false },
  ]);

  const toggleSlot = (id: string) => {
    setSlots((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isOccupied: !s.isOccupied } : s))
    );
  };

  const availableCount = slots.filter((s) => !s.isOccupied).length;

  return (
    <div className="p-5 bg-white border border-[#111111]/20 shadow-md">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#111111]/10">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#FF4D00]" />
          <span className="font-extrabold text-xs uppercase tracking-wider text-[#111111]">
            GRID SENSOR PARKIR CERDAS
          </span>
        </div>
        <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 bg-[#FF4D00] text-white">
          Contoh simulasi
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase font-extrabold text-[#666666]">
            {lang === 'id' ? 'Slot Tersedia:' : 'Vacant Slots:'}
          </span>
          <span className="font-display text-3xl font-black text-[#FF4D00]">
            {availableCount} / {slots.length}
          </span>
        </div>

        <p className="text-xs text-[#555555]">
          {lang === 'id'
            ? 'Klik slot untuk simulasi sensor mobil masuk / keluar:'
            : 'Click any slot to simulate vehicle arrival / departure:'}
        </p>

        {/* 6-Slot Grid */}
        <div className="grid grid-cols-3 gap-2.5">
          {slots.map((slot) => (
            <button
              key={slot.id}
              onClick={() => toggleSlot(slot.id)}
              className={`p-3 border-2 transition-all text-center cursor-pointer ${
                slot.isOccupied
                  ? 'bg-[#111111] border-[#111111] text-white'
                  : 'bg-white border-[#FF4D00] text-[#111111] hover:bg-[#FF4D00]/10'
              }`}
              aria-label={`Toggle slot ${slot.name}`}
            >
              <p className="font-display text-lg font-black leading-none">{slot.name}</p>
              <div className="mt-1 flex items-center justify-center gap-1 text-[10px] uppercase font-bold">
                {slot.isOccupied ? (
                  <>
                    <Car className="w-3 h-3 text-[#FF4D00]" />
                    <span>TERISI</span>
                  </>
                ) : (
                  <span className="text-[#FF4D00] font-black">KOSONG</span>
                )}
              </div>
            </button>
          ))}
        </div>

        <div className="p-2.5 bg-[#F4F1EA] text-[11px] font-mono font-bold text-[#333333] flex justify-between">
          <span>PANDUAN DISPLAY:</span>
          <span className="text-[#FF4D00]">
            {availableCount > 0
              ? `KOSONG: [ ${slots.filter((s) => !s.isOccupied).map((s) => s.name).join(', ')} ]`
              : 'PARKIR PENUH'}
          </span>
        </div>
      </div>
    </div>
  );
}
