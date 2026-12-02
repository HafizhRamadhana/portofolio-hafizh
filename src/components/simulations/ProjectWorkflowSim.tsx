'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Play, Pause, RotateCcw, ArrowRight, CheckCircle2 } from 'lucide-react';

export interface WorkflowStep {
  title: string;
  caption: string;
}

interface ProjectWorkflowSimProps {
  lang: 'id' | 'en';
  title: string;
  icon: React.ReactNode;
  steps: [WorkflowStep, WorkflowStep, WorkflowStep];
  renderStage: (activeStep: number, reducedMotion: boolean) => React.ReactNode;
  onSyncChange?: (state: { activeStep: number; isPlaying: boolean; reducedMotion: boolean }) => void;
}

const STEP_DELAYS_MS = [1500, 1500, 2000]; // Total 5.0s loop cycle

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionClient() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServer() {
  return false;
}

export function ProjectWorkflowSim({
  lang,
  title,
  icon,
  steps,
  renderStage,
  onSyncChange,
}: ProjectWorkflowSimProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onSyncRef = useRef(onSyncChange);
  useEffect(() => {
    onSyncRef.current = onSyncChange;
  }, [onSyncChange]);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionClient,
    getReducedMotionServer
  );

  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeStep, setActiveStep] = useState(0);
  const [manualStep, setManualStep] = useState<number | null>(null);

  // Run animation only while visible in viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isActivelyPlaying = isPlaying && !reducedMotion;
  const shouldTick = isVisible && isActivelyPlaying;

  useEffect(() => {
    if (!shouldTick) return;

    const delay = STEP_DELAYS_MS[activeStep] ?? 1600;
    const timer = window.setTimeout(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [shouldTick, activeStep, steps.length]);

  const handlePlayPause = () => {
    if (reducedMotion) return;
    setManualStep(null);
    setIsPlaying((prev) => !prev);
  };

  const handleReplay = () => {
    setActiveStep(0);
    setManualStep(reducedMotion ? 0 : null);
    if (!reducedMotion) {
      setIsPlaying(true);
    }
  };

  const handleSelectStep = (idx: number) => {
    setIsPlaying(false);
    setActiveStep(idx);
    setManualStep(idx);
  };

  const shownStep = reducedMotion
    ? (manualStep !== null ? manualStep : steps.length - 1)
    : activeStep;
  const progressPercent = ((shownStep + 1) / steps.length) * 100;

  useEffect(() => {
    onSyncRef.current?.({
      activeStep: shownStep,
      isPlaying: isVisible && isActivelyPlaying,
      reducedMotion,
    });
  }, [shownStep, isVisible, isActivelyPlaying, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="p-4 sm:p-5 bg-white border border-[#111111]/20 shadow-md space-y-4"
    >
      {/* Header + Wajib Label "Contoh simulasi" */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#111111]/10">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[#FF4D00] shrink-0">{icon}</span>
          <span className="font-extrabold text-xs uppercase tracking-wider text-[#111111] truncate">
            {title}
          </span>
        </div>
        <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 bg-[#FF4D00] text-white shrink-0">
          Contoh simulasi
        </span>
      </div>

      {/* Visual Workflow Stage */}
      <div className="bg-[#F4F1EA] border border-[#111111]/10 p-4 min-h-[140px] flex flex-col justify-center">
        {renderStage(shownStep, reducedMotion)}
      </div>

      {/* 3-Step Flow Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {steps.map((step, idx) => {
          const isActive = shownStep === idx;
          const isCompleted = shownStep > idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectStep(idx)}
              className={`text-left p-2.5 border transition-colors ${
                reducedMotion ? 'transition-none' : 'duration-300'
              } cursor-pointer ${
                isActive
                  ? 'bg-[#111111] border-[#111111] text-white'
                  : isCompleted
                  ? 'bg-[#F4F1EA] border-[#FF4D00]/50 text-[#111111]'
                  : 'bg-white border-[#111111]/15 text-[#444444] hover:border-[#111111]/40'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span
                  className={`text-[10px] font-black uppercase tracking-widest ${
                    isActive ? 'text-[#FF4D00]' : isCompleted ? 'text-[#FF4D00]' : 'text-[#888888]'
                  }`}
                >
                  {lang === 'id' ? `Langkah ${idx + 1}` : `Step ${idx + 1}`}
                </span>
                {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4D00] shrink-0" />}
                {isActive && idx < steps.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-[#FF4D00] shrink-0" />
                )}
              </div>
              <p className="text-xs font-extrabold leading-snug">{step.title}</p>
              <p
                className={`text-[11px] mt-1 leading-snug ${
                  isActive ? 'text-[#DDDDDD]' : 'text-[#666666]'
                }`}
              >
                {step.caption}
              </p>
            </button>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-[#EAE6DC] overflow-hidden">
        <div
          className={`h-full bg-[#FF4D00] ${
            reducedMotion ? 'transition-none' : 'transition-all duration-500 ease-out'
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Playback Controls: Putar & Ulangi */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePlayPause}
            disabled={reducedMotion}
            className="px-3.5 py-2 bg-[#FF4D00] hover:bg-[#E04400] disabled:opacity-40 text-white text-[11px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {isActivelyPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>{lang === 'id' ? 'Jeda' : 'Pause'}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>{lang === 'id' ? 'Putar' : 'Play'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className="px-3.5 py-2 bg-[#111111] hover:bg-[#333333] text-white text-[11px] font-black uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#FF4D00]" />
            <span>{lang === 'id' ? 'Ulangi' : 'Replay'}</span>
          </button>
        </div>

        <span className="text-[10px] font-bold uppercase tracking-wider text-[#666666]">
          {reducedMotion
            ? lang === 'id'
              ? 'Gerak dikurangi aktif'
              : 'Reduced motion active'
            : `${lang === 'id' ? 'Tahap' : 'Step'} ${shownStep + 1}/${steps.length}`}
        </span>
      </div>
    </div>
  );
}
