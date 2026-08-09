'use client';

import React, { useState } from 'react';
import { Send, Terminal, Loader2, Sparkles } from 'lucide-react';

interface FollowUpProps {
  onSubmitFollowUp: (commandOutput: string) => Promise<void>;
  isLoading: boolean;
}

export const FollowUp: React.FC<FollowUpProps> = ({ onSubmitFollowUp, isLoading }) => {
  const [output, setOutput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!output.trim() || isLoading) return;
    await onSubmitFollowUp(output.trim());
    setOutput('');
  };

  return (
    <div className="rounded-2xl border border-cyan-500/30 bg-slate-950/80 p-5 sm:p-6 shadow-xl">
      <div className="flex items-center space-x-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400">
          <Terminal className="h-4 w-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-100 font-mono flex items-center space-x-2">
            <span>Continue Investigation</span>
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
          </h3>
          <p className="text-xs text-slate-400">
            Paste output from a recommended command above or additional error logs to refine Gemma&apos;s diagnosis
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <div className="relative">
          <textarea
            value={output}
            onChange={(e) => setOutput(e.target.value)}
            disabled={isLoading}
            rows={4}
            placeholder="Paste output from kubectl logs, aws cli, terraform plan, or docker inspect..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900/90 p-3.5 text-xs font-mono text-slate-200 placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 disabled:opacity-50"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!output.trim() || isLoading}
            className="flex items-center space-x-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-cyan-500/20 transition-all hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 font-mono"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-white" />
                <span>Re-analyzing Evidence...</span>
              </>
            ) : (
              <>
                <Send className="h-3.5 w-3.5" />
                <span>Submit Output & Refine Diagnosis</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
