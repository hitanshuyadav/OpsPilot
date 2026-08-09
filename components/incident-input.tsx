'use client';

import React, { useState } from 'react';
import { DevOpsDomain } from '@/lib/types';
import { DomainSelector } from './domain-selector';
import { Sparkles, Terminal, FileCode, AlertCircle, Trash2 } from 'lucide-react';

interface IncidentInputProps {
  selectedDomain: DevOpsDomain;
  setSelectedDomain: (domain: DevOpsDomain) => void;
  incidentText: string;
  setIncidentText: (text: string) => void;
  contextText: string;
  setContextText: (text: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
  onClear: () => void;
}

export const IncidentInputForm: React.FC<IncidentInputProps> = ({
  selectedDomain,
  setSelectedDomain,
  incidentText,
  setIncidentText,
  contextText,
  setContextText,
  onAnalyze,
  isLoading,
  onClear,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!incidentText.trim()) {
      setErrorMsg('Please paste an incident log, stack trace, or error message to analyze.');
      return;
    }
    setErrorMsg(null);
    onAnalyze();
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-slate-950/90 p-5 sm:p-6 shadow-xl space-y-6">
      {/* 1. Domain Selector */}
      <DomainSelector selectedDomain={selectedDomain} onSelectDomain={setSelectedDomain} />

      {/* 2. Main Incident Input Area */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono flex items-center space-x-1.5">
            <Terminal className="h-4 w-4 text-cyan-400" />
            <span>Incident Telemetry / Log / Error Output</span>
            <span className="text-cyan-400">*</span>
          </label>
          {(incidentText || contextText) && (
            <button
              type="button"
              onClick={onClear}
              className="flex items-center space-x-1 text-xs text-slate-500 hover:text-red-400 transition-colors"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear fields</span>
            </button>
          )}
        </div>

        <textarea
          value={incidentText}
          onChange={(e) => {
            setIncidentText(e.target.value);
            if (errorMsg) setErrorMsg(null);
          }}
          disabled={isLoading}
          rows={7}
          placeholder="Paste an error, log, configuration snippet, deployment issue, or describe the incident...&#10;&#10;Examples:&#10;- Pod api-server status CrashLoopBackOff exit code 137 OOMKilled&#10;- InvalidAMIID.NotFound: The image id '[ami-xxxx]' does not exist in us-west-2&#10;- docker run exit 0 immediately after starting background daemon&#10;- ssh connect to host ec2-xx.compute-1.amazonaws.com port 22: Connection timed out"
          className="w-full rounded-xl border border-slate-800 bg-slate-900/90 p-4 font-mono text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 disabled:opacity-50 leading-relaxed"
        />

        {errorMsg && (
          <div className="flex items-center space-x-2 rounded-lg bg-red-950/60 p-3 text-xs text-red-300 border border-red-800/80 font-mono">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* 3. Additional Context Input */}
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono flex items-center space-x-1.5">
          <FileCode className="h-4 w-4 text-cyan-400" />
          <span>Environment Context (Optional)</span>
        </label>
        <textarea
          value={contextText}
          onChange={(e) => setContextText(e.target.value)}
          disabled={isLoading}
          rows={3}
          placeholder="Provide additional context about your environment...&#10;e.g., Production/staging, AWS region (us-east-1), K8s version v1.29, OS (Ubuntu 22.04), recent deployments or config changes before failure."
          className="w-full rounded-xl border border-slate-800 bg-slate-900/90 p-3.5 font-mono text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 disabled:opacity-50"
        />
      </div>

      {/* 4. Action Button */}
      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={isLoading || !incidentText.trim()}
          className="flex items-center space-x-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-cyan-500/20 transition-all hover:from-cyan-400 hover:via-blue-500 hover:to-indigo-500 disabled:opacity-50 font-mono ring-1 ring-white/20"
        >
          <Sparkles className="h-4 w-4 text-white animate-pulse" />
          <span>Analyze with Gemma</span>
        </button>
      </div>
    </form>
  );
};
