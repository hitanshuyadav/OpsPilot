'use client';

import React from 'react';
import { PRESET_EXAMPLES } from '@/lib/examples';
import { PresetExample } from '@/lib/types';
import { Sparkles, ArrowRight } from 'lucide-react';

interface ExamplePickerProps {
  onSelectExample: (example: PresetExample) => void;
}

export const ExamplePicker: React.FC<ExamplePickerProps> = ({ onSelectExample }) => {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 sm:p-6 shadow-xl">
      <div className="flex items-center space-x-2 border-b border-slate-800/80 pb-3">
        <Sparkles className="h-4 w-4 text-cyan-400" />
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200 font-mono">
          Preset Test Incidents (1-Click Evaluation)
        </h2>
      </div>
      <p className="mt-2 text-xs text-slate-400">
        Click any preset incident scenario below to automatically populate the input text and test Gemma analysis:
      </p>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {PRESET_EXAMPLES.map((example) => (
          <button
            key={example.id}
            type="button"
            onClick={() => onSelectExample(example)}
            className="group flex flex-col justify-between rounded-xl border border-slate-800/90 bg-slate-900/60 p-3.5 text-left transition-all duration-200 hover:border-cyan-500/50 hover:bg-slate-900 hover:shadow-lg hover:shadow-cyan-500/5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-400 font-mono">
                  {example.domain}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-cyan-400" />
              </div>
              <h3 className="mt-2 text-xs font-bold text-slate-200 font-mono group-hover:text-cyan-300">
                {example.title}
              </h3>
              <p className="mt-1 text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                {example.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
