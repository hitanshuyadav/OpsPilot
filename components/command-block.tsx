'use client';

import React, { useState } from 'react';
import { RecommendedCommand } from '@/lib/types';
import { Copy, Check, AlertTriangle, Terminal } from 'lucide-react';

interface CommandBlockProps {
  commandItem: RecommendedCommand;
  index: number;
}

export const CommandBlock: React.FC<CommandBlockProps> = ({ commandItem, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(commandItem.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div
      className={`group relative rounded-xl border p-4 transition-all ${
        commandItem.isDestructive
          ? 'border-red-500/50 bg-red-950/20 shadow-md shadow-red-500/5'
          : 'border-slate-800 bg-slate-950 shadow-md'
      }`}
    >
      {/* Purpose header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center space-x-2">
          <span className="flex h-5 w-5 items-center justify-center rounded bg-slate-800 text-[10px] font-bold text-cyan-400 font-mono">
            #{index + 1}
          </span>
          <span className="text-xs font-medium text-slate-300">
            {commandItem.purpose}
          </span>
        </div>

        {commandItem.isDestructive && (
          <span className="flex items-center space-x-1 rounded bg-red-500/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-400 border border-red-500/30">
            <AlertTriangle className="h-3 w-3 mr-0.5 text-red-400" />
            Potentially Destructive Action
          </span>
        )}
      </div>

      {/* Command Code Box */}
      <div className="relative mt-2 rounded-lg border border-slate-800/90 bg-slate-900/90 p-3 font-mono text-xs text-slate-200 overflow-x-auto">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center space-x-2 min-w-0">
            <Terminal className="h-4 w-4 shrink-0 text-cyan-400" />
            <code className="text-cyan-300 font-mono whitespace-pre-wrap break-all">
              {commandItem.command}
            </code>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            title="Copy command to clipboard"
            className="flex shrink-0 items-center space-x-1.5 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-mono text-[11px]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-400" />
                <span className="font-mono text-[11px]">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {commandItem.isDestructive && (
        <p className="mt-2 text-[11px] text-red-300/80 leading-tight">
          <strong className="text-red-400">Warning:</strong> Executing this command will alter state or terminate resources. Verify target cluster/region before executing.
        </p>
      )}
    </div>
  );
};
