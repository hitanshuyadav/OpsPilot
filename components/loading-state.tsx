'use client';

import React, { useEffect, useState } from 'react';
import { Terminal, CheckCircle2, Loader2, Sparkles } from 'lucide-react';

const STAGES = [
  'Reading incident telemetry and stack trace...',
  'Applying domain-specific diagnostic rules...',
  'Extracting evidence and isolating potential root causes...',
  'Generating structured troubleshooting steps & safe CLI commands...',
];

export const LoadingState: React.FC = () => {
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStage((prev) => (prev < STAGES.length - 1 ? prev + 1 : prev));
    }, 1400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-slate-950/90 p-6 sm:p-8 shadow-2xl shadow-cyan-500/10">
      <div className="flex flex-col items-center text-center">
        {/* Animated Radar / Pulsing Icon */}
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 border border-cyan-500/40 shadow-inner">
          <div className="absolute inset-0 rounded-2xl bg-cyan-500/10 animate-ping opacity-75" />
          <Terminal className="h-8 w-8 text-cyan-400" />
        </div>

        <h3 className="mt-4 text-lg font-bold text-slate-100 font-mono flex items-center justify-center space-x-2">
          <span>OpsPilot is analyzing the incident</span>
          <Sparkles className="h-4 w-4 text-cyan-400 animate-pulse" />
        </h3>

        <p className="mt-1 text-xs text-slate-400">
          Google Gemma is synthesizing log evidence and generating structured diagnostic steps
        </p>

        {/* Staged Steps Progress */}
        <div className="mt-6 w-full max-w-md space-y-2.5 text-left border-t border-slate-800/80 pt-5">
          {STAGES.map((stageText, idx) => {
            const isDone = idx < currentStage;
            const isCurrent = idx === currentStage;

            return (
              <div
                key={idx}
                className={`flex items-center space-x-3 rounded-lg px-3 py-2 text-xs transition-all duration-300 ${
                  isCurrent
                    ? 'bg-cyan-500/10 text-cyan-300 font-medium border border-cyan-500/30'
                    : isDone
                    ? 'text-slate-400'
                    : 'text-slate-600 opacity-60'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                ) : isCurrent ? (
                  <Loader2 className="h-4 w-4 shrink-0 text-cyan-400 animate-spin" />
                ) : (
                  <div className="h-4 w-4 shrink-0 rounded-full border border-slate-700" />
                )}
                <span className="font-mono">{stageText}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
