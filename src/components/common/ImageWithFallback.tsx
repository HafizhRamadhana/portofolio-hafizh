'use client';

import React, { useState } from 'react';
import { Award, FileText, Check } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectRatio?: string;
  category?: 'project' | 'certificate' | 'avatar';
  title?: string;
  issuer?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover',
  aspectRatio = 'aspect-[16/10]',
  category = 'project',
  title,
  issuer,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative overflow-hidden bg-[#EAE6DC] border border-[#111111]/20 flex flex-col items-center justify-center p-6 text-center select-none ${aspectRatio} ${className}`}
      >
        <div className="flex flex-col items-center max-w-[90%]">
          <div className="w-12 h-12 bg-[#111111] flex items-center justify-center mb-3 text-white">
            {category === 'certificate' ? (
              <Award className="w-6 h-6 text-[#FF4D00]" />
            ) : (
              <FileText className="w-6 h-6 text-[#FF4D00]" />
            )}
          </div>

          <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] px-2 py-0.5 bg-[#FF4D00] text-white mb-2">
            {category === 'certificate' ? 'DOKUMEN TERVERIFIKASI' : 'PREVIEW SISTEM TEKNIS'}
          </span>

          <p className="text-sm font-black text-[#111111] line-clamp-2 uppercase tracking-tight">
            {title || alt}
          </p>

          {issuer && (
            <p className="text-xs font-bold text-[#666666] mt-1 line-clamp-1 uppercase">
              {issuer}
            </p>
          )}

          <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#111111] border-t border-[#111111]/20 pt-2">
            <Check className="w-3.5 h-3.5 text-[#FF4D00]" />
            <span>Kredensial Terdaftar Resmi</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${aspectRatio} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full transition-transform duration-500 hover:scale-102 ${imgClassName}`}
        onError={() => setHasError(true)}
        loading="lazy"
      />
    </div>
  );
}
