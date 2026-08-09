'use client';

import React from 'react';
import { DevOpsDomain, DomainMetadata } from '@/lib/types';
import { Cloud, Box, Layers, Terminal, Server, GitBranch } from 'lucide-react';

interface DomainSelectorProps {
  selectedDomain: DevOpsDomain;
  onSelectDomain: (domain: DevOpsDomain) => void;
}

export const DOMAINS: DomainMetadata[] = [
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    icon: 'Box',
    description: 'Pods, Deployments, CrashLoopBackOff, Ingress & Secrets',
    accentColor: 'from-blue-500/20 to-cyan-500/20 border-blue-500/50 text-blue-400',
    keywords: ['Pods', 'Events', 'Logs', 'CrashLoopBackOff'],
  },
  {
    id: 'aws',
    name: 'AWS Cloud',
    icon: 'Cloud',
    description: 'EC2, IAM, Security Groups, VPC, S3 & RDS',
    accentColor: 'from-amber-500/20 to-orange-500/20 border-amber-500/50 text-amber-400',
    keywords: ['EC2', 'IAM', 'Security Groups', 'VPC'],
  },
  {
    id: 'docker',
    name: 'Docker',
    icon: 'Box',
    description: 'Containers, Compose, Dockerfiles & Port bindings',
    accentColor: 'from-sky-500/20 to-blue-600/20 border-sky-500/50 text-sky-400',
    keywords: ['Dockerfiles', 'Daemon', 'Compose', 'Ports'],
  },
  {
    id: 'terraform',
    name: 'Terraform',
    icon: 'Layers',
    description: 'State locks, Provider errors, AMI lookup & Drift',
    accentColor: 'from-purple-500/20 to-indigo-500/20 border-purple-500/50 text-purple-400',
    keywords: ['State', 'HCL', 'Providers', 'Plan'],
  },
  {
    id: 'linux',
    name: 'Linux',
    icon: 'Server',
    description: 'Disk space, Kernel logs, systemd & Process load',
    accentColor: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/50 text-emerald-400',
    keywords: ['Systemd', 'Disk 100%', 'SSH', 'Permissions'],
  },
  {
    id: 'cicd',
    name: 'CI / CD',
    icon: 'GitBranch',
    description: 'Jenkins, GitHub Actions, Docker builds & Pipelines',
    accentColor: 'from-rose-500/20 to-pink-500/20 border-rose-500/50 text-rose-400',
    keywords: ['Jenkins', 'Actions', 'Builds', 'npm ci'],
  },
];

export const DomainSelector: React.FC<DomainSelectorProps> = ({ selectedDomain, onSelectDomain }) => {
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cloud':
        return <Cloud className="h-5 w-5" />;
      case 'Box':
        return <Box className="h-5 w-5" />;
      case 'Layers':
        return <Layers className="h-5 w-5" />;
      case 'Server':
        return <Server className="h-5 w-5" />;
      case 'GitBranch':
        return <GitBranch className="h-5 w-5" />;
      default:
        return <Terminal className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
          Select Incident Technology Domain <span className="text-cyan-400">*</span>
        </label>
        <span className="text-xs text-slate-500">Guides Gemma domain-specific diagnostics</span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {DOMAINS.map((domain) => {
          const isSelected = selectedDomain === domain.id;
          return (
            <button
              key={domain.id}
              type="button"
              onClick={() => onSelectDomain(domain.id)}
              className={`group relative flex flex-col justify-between rounded-xl border p-3 text-left transition-all duration-200 ${
                isSelected
                  ? 'border-cyan-500/80 bg-slate-900 shadow-md shadow-cyan-500/10 ring-1 ring-cyan-500/50'
                  : 'border-slate-800 bg-slate-950/60 hover:border-slate-700 hover:bg-slate-900/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 transition-colors ${
                    isSelected ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' : 'bg-slate-900 text-slate-400 group-hover:text-slate-200'
                  }`}
                >
                  {renderIcon(domain.icon)}
                </div>
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-cyan-400 ring-4 ring-cyan-500/20" />
                )}
              </div>

              <div className="mt-3">
                <h3 className={`text-sm font-semibold font-mono ${isSelected ? 'text-cyan-300' : 'text-slate-200'}`}>
                  {domain.name}
                </h3>
                <p className="mt-0.5 text-[11px] leading-tight text-slate-400 line-clamp-2">
                  {domain.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
