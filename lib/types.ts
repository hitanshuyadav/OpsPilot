export type DevOpsDomain = 'aws' | 'kubernetes' | 'docker' | 'terraform' | 'linux' | 'cicd';

export type SeverityLevel = 'Critical' | 'High' | 'Medium' | 'Low' | 'Unknown';
export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export interface RecommendedCommand {
  command: string;
  purpose: string;
  isDestructive?: boolean;
}

export interface AnalysisReport {
  summary: string;
  severity: SeverityLevel;
  confidence: ConfidenceLevel;
  rootCause: string;
  evidence: string[];
  investigationSteps: string[];
  commands: RecommendedCommand[];
  recommendedFix: string;
  prevention: string[];
  additionalInformation?: string[];
}

export interface IncidentInput {
  domain: DevOpsDomain;
  incident: string;
  context?: string;
  history?: FollowUpTurn[];
}

export interface FollowUpTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface DomainMetadata {
  id: DevOpsDomain;
  name: string;
  icon: string; // Lucide icon identifier
  description: string;
  accentColor: string;
  keywords: string[];
}

export interface PresetExample {
  id: string;
  domain: DevOpsDomain;
  title: string;
  subtitle: string;
  incident: string;
  context: string;
}
