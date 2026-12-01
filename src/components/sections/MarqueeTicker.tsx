'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolioData';

export function MarqueeTicker() {
  const { marqueeItems } = portfolioData;
  const items = [...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div className="w-full overflow-x-hidden py-8">
      <div className="relative w-full overflow-hidden py-6 sm:py-8 bg-[#FF4D00] -rotate-1 sm:-rotate-2 scale-105 shadow-xl select-none z-20">
        <div className="animate-marquee-editorial flex items-center gap-8 sm:gap-12 whitespace-nowrap w-max">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-8 sm:gap-12">
              <span className="font-display text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase">
                {item}
              </span>
              <span className="text-xl sm:text-3xl text-[#111111] font-black">
                ★
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
