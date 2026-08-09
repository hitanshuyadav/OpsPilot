'use client';

import React from 'react';
import { Layers, ShieldCheck, Cpu, Terminal, ArrowRight, Server, Lock } from 'lucide-react';

export const ArchitectureView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className="rounded-2xl border border-cyan-500/30 bg-slate-950 p-6 shadow-2xl space-y-4">
        <div className="flex items-center space-x-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 font-mono">OpsPilot System Architecture</h2>
            <p className="text-xs text-slate-400">
              Production-ready server-side AI pipeline architecture powered by Google Gemma
            </p>
          </div>
        </div>

        {/* Diagram Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-7 items-center pt-4">
          {/* Node 1: User */}
          <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 text-center">
            <Terminal className="h-6 w-6 text-cyan-400 mb-1.5" />
            <span className="text-xs font-bold text-slate-200 font-mono">User / Engineer</span>
            <span className="text-[10px] text-slate-400">Incident & Context</span>
          </div>

          <div className="hidden sm:flex justify-center text-slate-600">
            <ArrowRight className="h-5 w-5" />
          </div>

          {/* Node 2: Next.js Frontend */}
          <div className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 text-center">
            <Cpu className="h-6 w-6 text-blue-400 mb-1.5" />
            <span className="text-xs font-bold text-slate-200 font-mono">OpsPilot Frontend</span>
            <span className="text-[10px] text-slate-400">Next.js React Client</span>
          </div>

          <div className="hidden sm:flex justify-center text-slate-600">
            <ArrowRight className="h-5 w-5" />
          </div>

          {/* Node 3: Backend API & Prompt Builder */}
          <div className="flex flex-col items-center rounded-xl border border-cyan-500/40 bg-slate-900 p-3.5 text-center ring-1 ring-cyan-500/30">
            <Server className="h-6 w-6 text-cyan-400 mb-1.5" />
            <span className="text-xs font-bold text-cyan-300 font-mono">Backend API Route</span>
            <span className="text-[10px] text-slate-400">Prompt & Security Barrier</span>
          </div>

          <div className="hidden sm:flex justify-center text-slate-600">
            <ArrowRight className="h-5 w-5" />
          </div>

          {/* Node 4: Google Gemma API */}
          <div className="flex flex-col items-center rounded-xl border border-indigo-500/40 bg-indigo-950/30 p-3.5 text-center">
            <Lock className="h-6 w-6 text-indigo-400 mb-1.5" />
            <span className="text-xs font-bold text-indigo-300 font-mono">Google Gemma AI</span>
            <span className="text-[10px] text-slate-400">Structured Response</span>
          </div>
        </div>
      </div>

      {/* Security & Key Principles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-200 font-mono flex items-center space-x-2">
            <Lock className="h-4 w-4 text-emerald-400" />
            <span>Zero-Trust API Key Security</span>
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            The browser never directly calls Google AI endpoints and never receives the secret <code className="text-cyan-300 font-mono bg-slate-900 px-1.5 py-0.5 rounded">GOOGLE_API_KEY</code>. All AI inference requests are strictly proxied through Next.js server-side API routes (<code className="text-cyan-300 font-mono bg-slate-900 px-1.5 py-0.5 rounded">/api/analyze</code>).
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-200 font-mono flex items-center space-x-2">
            <ShieldCheck className="h-4 w-4 text-cyan-400" />
            <span>Configurable Gemma Model Pipeline</span>
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            The underlying LLM is controlled dynamically by the <code className="text-cyan-300 font-mono bg-slate-900 px-1.5 py-0.5 rounded">GEMMA_MODEL</code> server environment variable (defaulting to <code className="text-cyan-300 font-mono bg-slate-900 px-1.5 py-0.5 rounded">gemma-2-27b-it</code>). Output is forced into structured JSON and sanitized via <code className="text-cyan-300 font-mono bg-slate-900 px-1.5 py-0.5 rounded">lib/response-parser.ts</code>.
          </p>
        </div>
      </div>
    </div>
  );
};
