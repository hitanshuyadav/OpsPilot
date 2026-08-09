'use client';

import React, { useState } from 'react';
import { DevOpsDomain, AnalysisReport, PresetExample, FollowUpTurn } from '@/lib/types';
import { Header } from '@/components/header';
import { IncidentInputForm } from '@/components/incident-input';
import { ExamplePicker } from '@/components/example-picker';
import { LoadingState } from '@/components/loading-state';
import { AnalysisResult } from '@/components/analysis-result';
import { ArchitectureView } from '@/components/architecture-view';
import { AlertCircle, RefreshCw, Sparkles, Terminal, ShieldAlert, Cpu } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'diagnose' | 'examples' | 'architecture'>('diagnose');
  const [selectedDomain, setSelectedDomain] = useState<DevOpsDomain>('kubernetes');
  const [incidentText, setIncidentText] = useState<string>('');
  const [contextText, setContextText] = useState<string>('');

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isFollowUpLoading, setIsFollowUpLoading] = useState<boolean>(false);
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [history, setHistory] = useState<FollowUpTurn[]>([]);
  const [apiError, setApiError] = useState<string | null>(null);
  const [activeModel, setActiveModel] = useState<string>('gemma-2-27b-it');

  // Handle Preset Example selection
  const handleSelectExample = (example: PresetExample) => {
    setSelectedDomain(example.domain);
    setIncidentText(example.incident);
    setContextText(example.context);
    setReport(null);
    setHistory([]);
    setApiError(null);
    setActiveTab('diagnose');
  };

  // Clear fields
  const handleClear = () => {
    setIncidentText('');
    setContextText('');
    setReport(null);
    setHistory([]);
    setApiError(null);
  };

  // Perform Initial Gemma Analysis
  const handleAnalyze = async () => {
    if (!incidentText.trim()) return;

    setIsLoading(true);
    setApiError(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain: selectedDomain,
          incident: incidentText.trim(),
          context: contextText.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to analyze incident telemetry.');
      }

      setReport(data.report);
      if (data.model) setActiveModel(data.model);

      // Seed history for follow-up turns
      setHistory([
        { role: 'user', content: `Incident Log:\n${incidentText}\n\nContext:\n${contextText}` },
        { role: 'assistant', content: `Analysis Summary:\n${data.report.summary}\nRoot Cause:\n${data.report.rootCause}` },
      ]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setApiError(msg);
    } finally {
      setIsLoading(false);
    }
  };

  // Perform Interactive Follow-Up Analysis
  const handleFollowUp = async (commandOutput: string) => {
    setIsFollowUpLoading(true);
    setApiError(null);

    const updatedHistory: FollowUpTurn[] = [
      ...history,
      { role: 'user', content: `Command Output / New Details Provided by User:\n${commandOutput}` },
    ];

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain: selectedDomain,
          incident: incidentText.trim(),
          context: contextText.trim(),
          history: updatedHistory,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to analyze follow-up command output.');
      }

      setReport(data.report);
      setHistory([
        ...updatedHistory,
        { role: 'assistant', content: `Refined Summary:\n${data.report.summary}\nRoot Cause:\n${data.report.rootCause}` },
      ]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setApiError(msg);
    } finally {
      setIsFollowUpLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Navigation */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} configuredModel={activeModel} />

      {/* Main Container */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 space-y-6">
        {/* Banner Title Section */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-6 sm:p-8 shadow-2xl">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <div className="flex h-6 w-6 items-center justify-center rounded bg-cyan-500/20 text-cyan-400">
                  <Terminal className="h-3.5 w-3.5" />
                </div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400">
                  AI-Powered Cloud & DevOps Diagnostic Workbench
                </span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-mono">
                Ops<span className="text-cyan-400">Pilot</span>
              </h1>
              <p className="mt-1 text-sm text-slate-300 max-w-2xl leading-relaxed">
                Paste logs, telemetry, stack traces, or configuration errors. Powered by Google Gemma AI to deliver precision root-cause diagnostics and actionable resolution steps.
              </p>
            </div>

            <div className="flex items-center space-x-3 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab('examples')}
                className="flex items-center space-x-1.5 rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-500/50 hover:bg-slate-800 transition-all font-mono"
              >
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                <span>Load Preset Incident</span>
              </button>
            </div>
          </div>
        </div>

        {/* API Error Banner */}
        {apiError && (
          <div className="rounded-xl border border-red-500/50 bg-red-950/40 p-4 text-xs font-mono text-red-200 flex items-start space-x-3 shadow-lg">
            <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-bold text-red-300">Diagnostic Request Error</span>
              <p className="text-red-200/90 leading-relaxed">{apiError}</p>
              {apiError.includes('GOOGLE_API_KEY') && (
                <p className="text-[11px] text-amber-300 font-sans mt-1">
                  <strong>Tip:</strong> Create a <code className="bg-slate-900 px-1 py-0.5 rounded text-cyan-300">.env.local</code> file in your project root containing <code className="bg-slate-900 px-1 py-0.5 rounded text-cyan-300">GOOGLE_API_KEY=your_key_here</code> and restart the app server.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Tab 1: Diagnose Workbench */}
        {activeTab === 'diagnose' && (
          <div className="space-y-6">
            <IncidentInputForm
              selectedDomain={selectedDomain}
              setSelectedDomain={setSelectedDomain}
              incidentText={incidentText}
              setIncidentText={setIncidentText}
              contextText={contextText}
              setContextText={setContextText}
              onAnalyze={handleAnalyze}
              isLoading={isLoading}
              onClear={handleClear}
            />

            {/* Loading Indicator */}
            {isLoading && <LoadingState />}

            {/* Analysis Report Output */}
            {!isLoading && report && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300 font-mono flex items-center space-x-2">
                    <Cpu className="h-4 w-4 text-cyan-400" />
                    <span>Gemma Diagnostic Analysis Report</span>
                  </h2>
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    className="flex items-center space-x-1 text-xs text-cyan-400 hover:text-cyan-300 font-mono"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>Re-run Analysis</span>
                  </button>
                </div>

                <AnalysisResult
                  report={report}
                  domain={selectedDomain}
                  onFollowUp={handleFollowUp}
                  isFollowUpLoading={isFollowUpLoading}
                />
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Preset Incidents */}
        {activeTab === 'examples' && (
          <ExamplePicker onSelectExample={handleSelectExample} />
        )}

        {/* Tab 3: System Architecture */}
        {activeTab === 'architecture' && <ArchitectureView />}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 bg-slate-950 py-6 text-center text-xs text-slate-500 font-mono">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-300">OpsPilot</span>
            <span>— AI Copilot for Cloud & DevOps</span>
          </div>
          <div className="flex items-center space-x-4 text-[11px] text-slate-400">
            <span>Powered by Google Gemma AI</span>
            <span>•</span>
            <span>Next.js App Router</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
