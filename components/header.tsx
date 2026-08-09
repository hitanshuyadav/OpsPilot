'use client';

import React from 'react';
import { Terminal, Cpu, Layers, Sparkles, BookOpen, ExternalLink } from 'lucide-react';

interface HeaderProps {
  activeTab: 'diagnose' | 'examples' | 'architecture';
  setActiveTab: (tab: 'diagnose' | 'examples' | 'architecture') => void;
  configuredModel?: string;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, configuredModel = 'gemma-2-27b-it' }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand & Tagline */}
        <div className="flex items-center space-x-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-600 shadow-lg shadow-cyan-500/20 ring-1 ring-white/20">
            <Terminal className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold tracking-tight text-white font-mono">
                Ops<span className="text-cyan-400">Pilot</span>
              </h1>
              <span className="inline-flex items-center rounded-full bg-cyan-950/80 px-2.5 py-0.5 text-xs font-medium text-cyan-300 ring-1 ring-inset ring-cyan-700/50">
                <Sparkles className="mr-1 h-3 w-3 text-cyan-400" />
                Gemma AI
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Your AI Copilot for Cloud & DevOps Troubleshooting
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-2">
          <button
            onClick={() => setActiveTab('diagnose')}
            className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'diagnose'
                ? 'bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/30'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            <Cpu className="h-4 w-4" />
            <span>Diagnose</span>
          </button>

          <button
            onClick={() => setActiveTab('examples')}
            className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'examples'
                ? 'bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/30'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Preset Incidents</span>
          </button>

          <button
            onClick={() => setActiveTab('architecture')}
            className={`flex items-center space-x-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-all ${
              activeTab === 'architecture'
                ? 'bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/30'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Architecture</span>
          </button>
        </nav>

        {/* Model Indicator Badge */}
        <div className="hidden lg:flex items-center space-x-2 rounded-lg bg-slate-900/80 px-3 py-1.5 text-xs font-mono text-slate-300 ring-1 ring-slate-800">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-slate-400">Model:</span>
          <span className="text-cyan-300 font-semibold">{configuredModel}</span>
        </div>
      </div>
    </header>
  );
};
