'use client';

import React, { useState } from 'react';
import { Activity, Server, Fan } from 'lucide-react';

export function ScadaTemperatureSim({ lang }: { lang: 'id' | 'en' }) {
  const [temperature, setTemperature] = useState<number>(23);

  const getStatus = (temp: number) => {
    if (temp <= 24) {
      return {
        label: lang === 'id' ? 'Suhu Optimal (Normal)' : 'Optimal Temp (Normal)',
        statusClass: 'bg-[#111111] text-white',
        fanSpeed: 'Normal (1200 RPM)',
        packetStatus: '200 OK • IP 192.168.10.15',
      };
    } else if (temp <= 28) {
      return {
        label: lang === 'id' ? 'Peringatan: Suhu Meningkat' : 'Elevated Temp Warning',
        statusClass: 'bg-[#FF4D00] text-white',
        fanSpeed: 'High (2400 RPM)',
        packetStatus: 'SYS_ALERT • IP 192.168.10.15',
      };
    } else {
      return {
        label: lang === 'id' ? 'Kritis! AC Tambahan Aktif' : 'Critical! Emergency AC Engaged',
        statusClass: 'bg-red-700 text-white',
        fanSpeed: 'Maximum Turbo (3600 RPM)',
        packetStatus: 'TRAP_EMERGENCY • IP 192.168.10.15',
      };
    }
  };

  const status = getStatus(temperature);

  return (
    <div className="p-5 bg-white border border-[#111111]/20 shadow-md">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#111111]/10">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-[#FF4D00]" />
          <span className="font-extrabold text-xs uppercase tracking-wider text-[#111111]">
            MONITORING SUHU RUANG SERVER SCADA IP
          </span>
        </div>
        <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 bg-[#FF4D00] text-white">
          Contoh simulasi
        </span>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase font-extrabold text-[#666666]">
            {lang === 'id' ? 'Simulasi Suhu Server:' : 'Server Temperature:'}
          </span>
          <span className="font-display text-3xl font-black text-[#111111]">
            {temperature}°C
          </span>
        </div>

        {/* Temperature Range Slider */}
        <input
          type="range"
          min="16"
          max="36"
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
          className="w-full accent-[#FF4D00] bg-[#E5E5E5] h-2.5 cursor-pointer"
          aria-label="Atur suhu server simulasi"
        />

        <div className="flex justify-between text-[10px] uppercase font-bold text-[#888888]">
          <span>16°C (Sejuk)</span>
          <span>24°C (Batas Normal)</span>
          <span>36°C (Ekstrem)</span>
        </div>

        {/* Status Box */}
        <div className={`p-4 ${status.statusClass} space-y-1.5 transition-colors`}>
          <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider">
            <span>{status.label}</span>
            <Activity className="w-4 h-4 animate-pulse" />
          </div>
          <div className="text-xs flex justify-between opacity-90">
            <span>Kipas Pendingin Rack:</span>
            <span className="font-bold flex items-center gap-1">
              <Fan className={`w-3.5 h-3.5 ${temperature > 24 ? 'animate-spin' : ''}`} />
              {status.fanSpeed}
            </span>
          </div>
          <div className="text-xs flex justify-between opacity-90 font-mono">
            <span>Telemetri Cisco IP:</span>
            <span>{status.packetStatus}</span>
          </div>
        </div>

        {/* Preset Buttons */}
        <div className="flex gap-2 pt-1">
          <button
            onClick={() => setTemperature(21)}
            className="flex-1 py-1.5 bg-[#F4F1EA] hover:bg-[#111111] hover:text-white text-[11px] font-extrabold uppercase transition-colors border border-[#111111]/20"
          >
            {lang === 'id' ? 'Set Normal (21°C)' : 'Set Normal (21°C)'}
          </button>
          <button
            onClick={() => setTemperature(32)}
            className="flex-1 py-1.5 bg-[#FF4D00] hover:bg-[#E04400] text-white text-[11px] font-extrabold uppercase transition-colors"
          >
            {lang === 'id' ? 'Uji Kritis (32°C)' : 'Test Critical (32°C)'}
          </button>
        </div>
      </div>
    </div>
  );
}
