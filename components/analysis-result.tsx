'use client';

import React from 'react';
import { AnalysisReport, DevOpsDomain } from '@/lib/types';
import { CommandBlock } from './command-block';
import { FollowUp } from './follow-up';
import {
  AlertOctagon,
  AlertTriangle,
  Info,
  CheckCircle,
  HelpCircle,
  FileText,
  ShieldCheck,
  Wrench,
  Sparkles,
  Terminal,
  Activity,
  ListOrdered,
  Search,
} from 'lucide-react';

interface AnalysisResultProps {
  report: AnalysisReport;
  domain: DevOpsDomain;
  onFollowUp: (commandOutput: string) => Promise<void>;
  isFollowUpLoading: boolean;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({
  report,
  domain,
  onFollowUp,
  isFollowUpLoading,
}) => {
  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return (
          <span className="flex items-center space-x-1.5 rounded-full bg-red-500/20 px-3 py-1 text-xs font-bold text-red-400 border border-red-500/40">
            <AlertOctagon className="h-4 w-4" />
            <span>CRITICAL SEVERITY</span>
          </span>
        );
      case 'High':
        return (
          <span className="flex items-center space-x-1.5 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-bold text-orange-400 border border-orange-500/40">
            <AlertTriangle className="h-4 w-4" />
            <span>HIGH SEVERITY</span>
          </span>
        );
      case 'Medium':
        return (
          <span className="flex items-center space-x-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-400 border border-amber-500/40">
            <Info className="h-4 w-4" />
            <span>MEDIUM SEVERITY</span>
          </span>
        );
      case 'Low':
        return (
          <span className="flex items-center space-x-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400 border border-emerald-500/40">
            <CheckCircle className="h-4 w-4" />
            <span>LOW SEVERITY</span>
          </span>
        );
      default:
        return (
          <span className="flex items-center space-x-1.5 rounded-full bg-slate-800 px-3 py-1 text-xs font-bold text-slate-300 border border-slate-700">
            <HelpCircle className="h-4 w-4" />
            <span>UNKNOWN SEVERITY</span>
          </span>
        );
    }
  };

  const getConfidenceBadge = (confidence: string) => {
    switch (confidence) {
      case 'High':
        return (
          <span className="flex items-center space-x-1 rounded-md bg-emerald-950/80 px-2.5 py-1 text-xs font-semibold text-emerald-300 border border-emerald-800/80">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            <span>High Confidence</span>
          </span>
        );
      case 'Medium':
        return (
          <span className="flex items-center space-x-1 rounded-md bg-amber-950/80 px-2.5 py-1 text-xs font-semibold text-amber-300 border border-amber-800/80">
            <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
            <span>Medium Confidence</span>
          </span>
        );
      default:
        return (
          <span className="flex items-center space-x-1 rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-slate-400 border border-slate-800">
            <ShieldCheck className="h-3.5 w-3.5 text-slate-500" />
            <span>Low Confidence</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Troubleshooting Report Banner */}
      <div className="rounded-2xl border border-cyan-500/30 bg-slate-950 p-6 shadow-2xl space-y-6">
        {/* Header Badges & Domain */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <span className="rounded-md bg-cyan-950 px-2.5 py-1 text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 border border-cyan-800/60">
              {domain} INCIDENT REPORT
            </span>
            {getSeverityBadge(report.severity)}
          </div>

          <div className="flex items-center space-x-2">
            {getConfidenceBadge(report.confidence)}
            <span className="text-[11px] text-slate-500 hidden sm:inline">
              (Reflects available log evidence)
            </span>
          </div>
        </div>

        {/* Incident Summary */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center space-x-2">
            <FileText className="h-4 w-4 text-cyan-400" />
            <span>Incident Summary</span>
          </h3>
          <p className="text-sm text-slate-200 leading-relaxed font-sans bg-slate-900/60 rounded-xl p-4 border border-slate-800/80">
            {report.summary}
          </p>
        </div>

        {/* Likely Root Cause */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center space-x-2">
            <Search className="h-4 w-4 text-cyan-400" />
            <span>Likely Root Cause</span>
          </h3>
          <div className="rounded-xl border border-cyan-500/20 bg-slate-900/90 p-4 font-mono text-xs text-cyan-200 leading-relaxed">
            {report.rootCause}
          </div>
        </div>

        {/* Extracted Evidence */}
        {report.evidence && report.evidence.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center space-x-2">
              <Activity className="h-4 w-4 text-cyan-400" />
              <span>Confirmed Telemetry & Evidence</span>
            </h3>
            <ul className="space-y-1.5 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
              {report.evidence.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs text-slate-300">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span className="font-mono text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Investigation Steps */}
        {report.investigationSteps && report.investigationSteps.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center space-x-2">
              <ListOrdered className="h-4 w-4 text-cyan-400" />
              <span>Recommended Investigation Workflow</span>
            </h3>
            <ol className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
              {report.investigationSteps.map((step, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-xs text-slate-200">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[11px] font-bold text-cyan-400 font-mono border border-slate-700">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Recommended Commands */}
        {report.commands && report.commands.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center space-x-2">
                <Terminal className="h-4 w-4 text-cyan-400" />
                <span>Diagnostic & Remediation Commands</span>
              </h3>
              <span className="text-[11px] text-slate-500">Copy & execute in your terminal</span>
            </div>

            <div className="space-y-3">
              {report.commands.map((cmd, idx) => (
                <CommandBlock key={idx} commandItem={cmd} index={idx} />
              ))}
            </div>
          </div>
        )}

        {/* Recommended Fix */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center space-x-2">
            <Wrench className="h-4 w-4 text-emerald-400" />
            <span>Recommended Resolution Plan</span>
          </h3>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-xs text-emerald-200 leading-relaxed font-sans">
            {report.recommendedFix}
          </div>
        </div>

        {/* Prevention Steps */}
        {report.prevention && report.prevention.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono flex items-center space-x-2">
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
              <span>Prevention & Hardening Guidelines</span>
            </h3>
            <ul className="space-y-1.5 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
              {report.prevention.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs text-slate-300">
                  <CheckCircle className="h-4 w-4 shrink-0 text-cyan-400 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Additional Information Required */}
        {report.additionalInformation && report.additionalInformation.length > 0 && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono flex items-center space-x-2">
              <HelpCircle className="h-4 w-4" />
              <span>Additional Information Required to Confirm Diagnosis</span>
            </h4>
            <ul className="space-y-1 text-xs text-amber-200/90 pl-5 list-disc">
              {report.additionalInformation.map((info, idx) => (
                <li key={idx}>{info}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Interactive Follow-Up Diagnosis Box */}
      <FollowUp onSubmitFollowUp={onFollowUp} isLoading={isFollowUpLoading} />
    </div>
  );
};
