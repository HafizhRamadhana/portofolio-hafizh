'use client';

import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import { ProjectData } from '@/data/portfolioData';

interface AnimatedProjectVisualProps {
  src: string;
  alt: string;
  title: string;
  issuer: string;
  type: ProjectData['simulationType'];
  activeStep: number;
  isPlaying: boolean;
  reducedMotion: boolean;
  lang: 'id' | 'en';
}

const STEP_LABELS: Record<ProjectData['simulationType'], { id: string[]; en: string[] }> = {
  'nfc-attendance': {
    id: ['Kartu ditempel', 'Lokasi GPS dicek', 'Tersimpan di Cloud Firestore'],
    en: ['Card tapped', 'GPS location checked', 'Saved to Cloud Firestore'],
  },
  'scada-temperature': {
    id: ['Suhu terbaca', 'Dikirim lewat jaringan IP', 'Tampil di panel monitoring'],
    en: ['Temperature read', 'Sent over IP network', 'Shown on monitoring panel'],
  },
  'smart-trash': {
    id: ['Tempat sampah terisi', 'Level terbaca', 'Status penuh'],
    en: ['Trash bin fills up', 'Level read', 'Full status'],
  },
  'air-quality': {
    id: ['Udara terbaca', 'Nilai tampil', 'Status kualitas berubah'],
    en: ['Air read', 'Value displayed', 'Quality status changes'],
  },
  'smart-parking': {
    id: ['Kendaraan masuk', 'Slot terdeteksi', 'Status slot berubah'],
    en: ['Vehicle enters', 'Slot detected', 'Slot status changes'],
  },
};

export function AnimatedProjectVisual({
  src,
  alt,
  title,
  issuer,
  type,
  activeStep,
  isPlaying,
  reducedMotion,
  lang,
}: AnimatedProjectVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div className="relative overflow-hidden bg-[#EAE6DC] border border-[#111111]/20 flex flex-col items-center justify-center p-6 text-center aspect-[16/9] shadow-md">
        <div className="w-12 h-12 bg-[#111111] flex items-center justify-center mb-3 text-white">
          <FileText className="w-6 h-6 text-[#FF4D00]" />
        </div>
        <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] px-2 py-0.5 bg-[#FF4D00] text-white mb-2">
          PREVIEW SISTEM TEKNIS
        </span>
        <p className="text-sm font-black text-[#111111] uppercase tracking-tight">{title}</p>
        <p className="text-xs font-bold text-[#666666] mt-1 uppercase">{issuer}</p>
      </div>
    );
  }

  const stepLabel = STEP_LABELS[type][lang][activeStep] ?? '';
  const animateMotion = isPlaying && !reducedMotion;

  // Dedicated architectural animated SVG for Smart Parking (smooth car entry, slot detection, and board update)
  if (type === 'smart-parking') {
    const isEntering = activeStep === 0;
    const isDetected = activeStep === 1;
    const isOccupied = activeStep === 2;

    const carTranslateY = isEntering ? 565 : 224;

    return (
      <div className="relative overflow-hidden aspect-[16/9] border border-[#111111]/20 shadow-md bg-[#F4F1EA]">
        <svg
          viewBox="0 0 1600 900"
          className="w-full h-full block"
          role="img"
          aria-label={alt}
        >
          {/* Warm cream paper background */}
          <rect width="1600" height="900" fill="#F4F1EA" />

          {/* Driveway Lane */}
          <rect x="70" y="565" width="940" height="235" fill="#EAE6DC" />
          <line x1="70" y1="565" x2="1010" y2="565" stroke="#111111" strokeWidth="4" />
          <line x1="70" y1="800" x2="1010" y2="800" stroke="#111111" strokeWidth="4" />
          <line
            x1="100"
            y1="682"
            x2="980"
            y2="682"
            stroke="#111111"
            strokeWidth="3"
            strokeDasharray="28 22"
            strokeOpacity="0.3"
          />

          {/* Entry Arrow Guide Path into Bay A-01 */}
          <path
            d="M 280 770 L 280 510"
            fill="none"
            stroke={isEntering ? '#FF4D00' : '#111111'}
            strokeOpacity={isEntering ? 1 : 0.18}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="20 16"
            className={isEntering && animateMotion ? 'animate-dash-flow' : ''}
          />

          {/* 3 Clean Parking Bays */}
          {/* Bay A-01 (Target) */}
          <rect
            x="160"
            y="165"
            width="240"
            height="355"
            fill="#FFFFFF"
            stroke={isOccupied || isDetected ? '#FF4D00' : '#111111'}
            strokeWidth={isOccupied || isDetected ? '6' : '4'}
          />
          {/* Bay A-02 */}
          <rect x="430" y="165" width="240" height="355" fill="#FFFFFF" stroke="#111111" strokeWidth="4" />
          {/* Bay A-03 */}
          <rect x="700" y="165" width="240" height="355" fill="#FFFFFF" stroke="#111111" strokeWidth="4" />

          {/* Slot Status Top Pillars */}
          <g>
            <rect
              x="215"
              y="102"
              width="130"
              height="42"
              fill={isOccupied ? '#FF4D00' : isDetected ? '#FF4D00' : '#111111'}
            />
            <text
              x="280"
              y="130"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="22"
              fontWeight="900"
              fontFamily="sans-serif"
            >
              A-01
            </text>

            <rect x="485" y="102" width="130" height="42" fill="#111111" />
            <text
              x="550"
              y="130"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="22"
              fontWeight="900"
              fontFamily="sans-serif"
            >
              A-02
            </text>

            <rect x="755" y="102" width="130" height="42" fill="#111111" />
            <text
              x="820"
              y="130"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="22"
              fontWeight="900"
              fontFamily="sans-serif"
            >
              A-03
            </text>
          </g>

          {/* Slot Detection Floor Nodes */}
          <circle
            cx="280"
            cy="342"
            r="22"
            fill={isDetected ? '#FF4D00' : 'none'}
            fillOpacity={isDetected ? '0.25' : '0'}
            stroke={isDetected || isOccupied ? '#FF4D00' : '#111111'}
            strokeOpacity={isDetected || isOccupied ? '1' : '0.35'}
            strokeWidth="4"
          />
          {isDetected && (
            <circle
              cx="280"
              cy="342"
              r="52"
              fill="none"
              stroke="#FF4D00"
              strokeWidth="5"
              className={animateMotion ? 'animate-ping' : ''}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
          )}

          <circle cx="550" cy="342" r="18" fill="none" stroke="#111111" strokeOpacity="0.3" strokeWidth="3" />
          <circle cx="820" cy="342" r="18" fill="none" stroke="#111111" strokeOpacity="0.3" strokeWidth="3" />

          {/* Moving Car Silhouette (slides smoothly from driveway into Bay A-01) */}
          <g transform="translate(222, 0)">
            <g
              style={{
                transform: `translateY(${carTranslateY}px)`,
                transition: reducedMotion ? 'none' : 'transform 1000ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* Soft shadow */}
              <rect x="6" y="8" width="116" height="236" rx="28" fill="#111111" fillOpacity="0.12" />
              {/* Car Body */}
              <rect x="0" y="0" width="116" height="236" rx="28" fill="#111111" />
              {/* Windshield */}
              <rect x="14" y="54" width="88" height="46" rx="10" fill="#F4F1EA" />
              {/* Roof */}
              <rect x="18" y="110" width="80" height="58" rx="6" fill="#2A2A2A" />
              {/* Rear Window */}
              <rect x="16" y="178" width="84" height="30" rx="8" fill="#F4F1EA" />
              {/* Headlights */}
              <rect x="16" y="8" width="22" height="8" rx="3" fill="#FF4D00" />
              <rect x="78" y="8" width="22" height="8" rx="3" fill="#FF4D00" />
            </g>
          </g>

          {/* Connection Wire from Slots to Display Panel */}
          <path
            d="M 940 342 L 1075 342"
            fill="none"
            stroke={isOccupied ? '#FF4D00' : '#111111'}
            strokeOpacity={isOccupied ? '1' : '0.25'}
            strokeWidth="5"
            strokeDasharray={isOccupied ? '18 12' : 'none'}
            className={isOccupied && animateMotion ? 'animate-dash-flow' : ''}
          />

          {/* Right Panel: Live Parking Status Board */}
          <g>
            <rect x="1075" y="165" width="445" height="635" fill="#FFFFFF" stroke="#111111" strokeWidth="5" />
            <rect x="1075" y="165" width="445" height="74" fill="#111111" />
            <text
              x="1297"
              y="211"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="24"
              fontWeight="900"
              letterSpacing="2"
              fontFamily="sans-serif"
            >
              {lang === 'id' ? 'STATUS SLOT PARKIR' : 'PARKING SLOT STATUS'}
            </text>

            {/* Row A-01 */}
            <rect
              x="1115"
              y="280"
              width="365"
              height="96"
              fill={isOccupied ? '#FF4D00' : isDetected ? '#111111' : '#F4F1EA'}
              stroke="#111111"
              strokeWidth="3"
            />
            <text
              x="1145"
              y="338"
              fill={isOccupied || isDetected ? '#FFFFFF' : '#111111'}
              fontSize="30"
              fontWeight="900"
              fontFamily="sans-serif"
            >
              A-01
            </text>
            <text
              x="1450"
              y="336"
              textAnchor="end"
              fill={isOccupied || isDetected ? '#FFFFFF' : '#666666'}
              fontSize="22"
              fontWeight="800"
              fontFamily="sans-serif"
            >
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
            </text>

            {/* Row A-02 */}
            <rect x="1115" y="405" width="365" height="96" fill="#F4F1EA" stroke="#111111" strokeWidth="3" />
            <text x="1145" y="463" fill="#111111" fontSize="30" fontWeight="900" fontFamily="sans-serif">
              A-02
            </text>
            <text
              x="1450"
              y="461"
              textAnchor="end"
              fill="#666666"
              fontSize="22"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              {lang === 'id' ? 'KOSONG' : 'VACANT'}
            </text>

            {/* Row A-03 */}
            <rect x="1115" y="530" width="365" height="96" fill="#F4F1EA" stroke="#111111" strokeWidth="3" />
            <text x="1145" y="588" fill="#111111" fontSize="30" fontWeight="900" fontFamily="sans-serif">
              A-03
            </text>
            <text
              x="1450"
              y="586"
              textAnchor="end"
              fill="#666666"
              fontSize="22"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              {lang === 'id' ? 'KOSONG' : 'VACANT'}
            </text>

            {/* Counter Footer */}
            <line x1="1115" y1="665" x2="1480" y2="665" stroke="#111111" strokeOpacity="0.2" strokeWidth="3" />
            <text x="1115" y="730" fill="#666666" fontSize="22" fontWeight="800" fontFamily="sans-serif">
              {lang === 'id' ? 'SLOT KOSONG' : 'VACANT SLOTS'}
            </text>
            <text
              x="1480"
              y="732"
              textAnchor="end"
              fill="#FF4D00"
              fontSize="38"
              fontWeight="900"
              fontFamily="sans-serif"
            >
              {isOccupied ? '2 / 3' : '3 / 3'}
            </text>
          </g>
        </svg>

        {/* Synced Step Indicator Pill */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 bg-[#111111]/90 text-white text-[10px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm">
            <span
              className={`w-2 h-2 bg-[#FF4D00] inline-block shrink-0 ${
                animateMotion ? 'animate-pulse' : ''
              }`}
            />
            <span>{`0${activeStep + 1} // ${stepLabel}`}</span>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden aspect-[16/9] border border-[#111111]/20 shadow-md bg-[#F4F1EA]">
      {/* Base 16:9 Illustration with gentle motion synced to playback */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        onError={() => setHasError(true)}
        loading="lazy"
        className={`w-full h-full object-cover ${
          reducedMotion
            ? ''
            : 'transition-transform duration-[1400ms] ease-out'
        } ${
          animateMotion
            ? activeStep === 0
              ? 'scale-100'
              : activeStep === 1
              ? 'scale-[1.025]'
              : 'scale-[1.04]'
            : 'scale-100'
        }`}
      />

      {/* Synchronized SVG Motion Overlay matching exact visual landmarks */}
      <svg
        viewBox="0 0 1600 900"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        {type === 'nfc-attendance' && (
          <>
            {/* Step 0: NFC tap pulse */}
            {activeStep === 0 && (
              <g>
                <circle
                  cx="515"
                  cy="375"
                  r="42"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="6"
                  className={animateMotion ? 'animate-ping origin-center' : ''}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
                <circle cx="515" cy="375" r="14" fill="#FF4D00" fillOpacity="0.85" />
              </g>
            )}
            {/* Step 1: GPS geofence ripple */}
            {activeStep === 1 && (
              <g>
                <circle
                  cx="485"
                  cy="545"
                  r="64"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="6"
                  className={animateMotion ? 'animate-ping' : ''}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
                <circle cx="485" cy="545" r="18" fill="#FF4D00" fillOpacity="0.45" />
              </g>
            )}
            {/* Step 2: Data packet traveling to Cloud Firestore */}
            {activeStep === 2 && (
              <g>
                <path
                  d="M 685 552 L 855 552 L 905 508 L 1060 508"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray="24 18"
                  className={animateMotion ? 'animate-dash-flow' : ''}
                />
                <circle
                  cx="1245"
                  cy="495"
                  r="75"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="6"
                  className={animateMotion ? 'animate-ping' : ''}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
              </g>
            )}
          </>
        )}

        {type === 'scada-temperature' && (
          <>
            {/* Step 0: Thermometer reading pulse on server rack */}
            {activeStep === 0 && (
              <g>
                <circle
                  cx="208"
                  cy="430"
                  r="48"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="6"
                  className={animateMotion ? 'animate-ping' : ''}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
                <circle cx="208" cy="430" r="14" fill="#FF4D00" fillOpacity="0.6" />
              </g>
            )}
            {/* Step 1: IP packet flowing from server through switch to monitor */}
            {activeStep === 1 && (
              <g>
                <path
                  d="M 465 480 L 545 430 L 675 510 L 790 455"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray="22 16"
                  className={animateMotion ? 'animate-dash-flow' : ''}
                />
                <path
                  d="M 885 535 L 1195 725 L 1240 695"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray="22 16"
                  className={animateMotion ? 'animate-dash-flow' : ''}
                />
                <circle cx="800" cy="485" r="22" fill="#FF4D00" fillOpacity="0.65" />
              </g>
            )}
            {/* Step 2: SCADA monitoring dashboard highlight */}
            {activeStep === 2 && (
              <g>
                <polygon
                  points="1175,305 1360,400 1360,575 1175,470"
                  fill="#FF4D00"
                  fillOpacity="0.18"
                  stroke="#FF4D00"
                  strokeWidth="5"
                  className={animateMotion ? 'animate-pulse' : ''}
                />
              </g>
            )}
          </>
        )}

        {type === 'smart-trash' && (
          <>
            {/* Step 0: Bin filling */}
            {activeStep === 0 && (
              <rect
                x="855"
                y="525"
                width="48"
                height="115"
                rx="22"
                fill="#FF4D00"
                fillOpacity="0.35"
                stroke="#FF4D00"
                strokeWidth="4"
                className={animateMotion ? 'animate-pulse' : ''}
              />
            )}
            {/* Step 1: Level read + wireless signal arcs */}
            {activeStep === 1 && (
              <g>
                <circle
                  cx="710"
                  cy="195"
                  r="58"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="6"
                  className={animateMotion ? 'animate-ping' : ''}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
                <rect
                  x="855"
                  y="450"
                  width="48"
                  height="190"
                  rx="22"
                  fill="#FF4D00"
                  fillOpacity="0.3"
                />
              </g>
            )}
            {/* Step 2: Full status */}
            {activeStep === 2 && (
              <g>
                <rect
                  x="854"
                  y="398"
                  width="50"
                  height="245"
                  rx="24"
                  fill="#FF4D00"
                  fillOpacity="0.55"
                  stroke="#FF4D00"
                  strokeWidth="6"
                  className={animateMotion ? 'animate-pulse' : ''}
                />
                <circle
                  cx="879"
                  cy="415"
                  r="40"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="5"
                  className={animateMotion ? 'animate-ping' : ''}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
              </g>
            )}
          </>
        )}

        {type === 'air-quality' && (
          <>
            {/* Step 0: Flowing air streams */}
            {activeStep === 0 && (
              <g>
                <path
                  d="M 240 535 Q 480 460 710 515"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="24 18"
                  className={animateMotion ? 'animate-dash-flow' : ''}
                />
                <path
                  d="M 250 675 Q 500 595 755 585"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="24 18"
                  className={animateMotion ? 'animate-dash-flow' : ''}
                />
              </g>
            )}
            {/* Step 1: Value displayed on unit & gauge */}
            {activeStep === 1 && (
              <g>
                <circle
                  cx="850"
                  cy="475"
                  r="56"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="6"
                  className={animateMotion ? 'animate-pulse' : ''}
                />
                <circle
                  cx="1108"
                  cy="315"
                  r="64"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="6"
                  className={animateMotion ? 'animate-ping' : ''}
                  style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                />
              </g>
            )}
            {/* Step 2: Quality status update on monitor */}
            {activeStep === 2 && (
              <g>
                <circle cx="1215" cy="465" r="46" fill="#FF4D00" fillOpacity="0.32" />
                <polygon
                  points="1035,165 1345,325 1345,565 1035,400"
                  fill="none"
                  stroke="#FF4D00"
                  strokeWidth="5"
                  className={animateMotion ? 'animate-pulse' : ''}
                />
              </g>
            )}
          </>
        )}

      </svg>

      {/* Synced Step Indicator Pill */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
        <span className="px-2.5 py-1 bg-[#111111]/90 text-white text-[10px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm">
          <span
            className={`w-2 h-2 bg-[#FF4D00] inline-block shrink-0 ${
              animateMotion ? 'animate-pulse' : ''
            }`}
          />
          <span>
            {`0${activeStep + 1} // ${stepLabel}`}
          </span>
        </span>
      </div>
    </div>
  );
}
