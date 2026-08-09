import { AnalysisReport, RecommendedCommand, SeverityLevel, ConfidenceLevel } from './types';

const DESTRUCTIVE_PATTERNS = [
  /rm\s+-rf/i,
  /kubectl\s+delete/i,
  /terraform\s+destroy/i,
  /aws\s+ec2\s+terminate-instances/i,
  /docker\s+system\s+prune/i,
  /docker\s+rmi/i,
  /systemctl\s+stop/i,
  /drop\s+database/i,
  /kill\s+-9\s+1/i,
  /dd\s+if=/i,
];

function checkIsDestructive(command: string): boolean {
  return DESTRUCTIVE_PATTERNS.some((pattern) => pattern.test(command));
}

export function parseGemmaResponse(rawText: string): AnalysisReport {
  let cleaned = rawText.trim();

  // Strip markdown code fences if present
  if (cleaned.startsWith('```')) {
    cleaned = cleaned.replace(/^```[a-zA-Z]*\n?/, '').replace(/\n?```$/, '').trim();
  }

  // Attempt to isolate JSON block between first '{' and last '}'
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');

  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.substring(firstBrace, lastBrace + 1);
  }

  try {
    const parsed = JSON.parse(cleaned);

    const commands: RecommendedCommand[] = Array.isArray(parsed.commands)
      ? parsed.commands.map((cmd: Partial<RecommendedCommand> | string) => {
          if (typeof cmd === 'string') {
            return {
              command: cmd,
              purpose: 'Execute diagnostic or resolution step.',
              isDestructive: checkIsDestructive(cmd),
            };
          }
          const commandStr = cmd.command || '';
          return {
            command: commandStr,
            purpose: cmd.purpose || 'Run command to investigate or resolve issue.',
            isDestructive: cmd.isDestructive ?? checkIsDestructive(commandStr),
          };
        })
      : [];

    const normalizeSeverity = (sev: string): SeverityLevel => {
      const val = (sev || '').toLowerCase();
      if (val.includes('critical')) return 'Critical';
      if (val.includes('high')) return 'High';
      if (val.includes('medium')) return 'Medium';
      if (val.includes('low')) return 'Low';
      return 'Unknown';
    };

    const normalizeConfidence = (conf: string): ConfidenceLevel => {
      const val = (conf || '').toLowerCase();
      if (val.includes('high')) return 'High';
      if (val.includes('medium')) return 'Medium';
      return 'Low';
    };

    return {
      summary: parsed.summary || 'Analysis complete for submitted incident.',
      severity: normalizeSeverity(parsed.severity),
      confidence: normalizeConfidence(parsed.confidence),
      rootCause: parsed.rootCause || 'Root cause identified based on incident telemetry and domain rules.',
      evidence: Array.isArray(parsed.evidence) ? parsed.evidence.map(String) : [],
      investigationSteps: Array.isArray(parsed.investigationSteps)
        ? parsed.investigationSteps.map(String)
        : [],
      commands,
      recommendedFix: parsed.recommendedFix || 'Apply suggested configuration changes or remediation steps.',
      prevention: Array.isArray(parsed.prevention) ? parsed.prevention.map(String) : [],
      additionalInformation: Array.isArray(parsed.additionalInformation)
        ? parsed.additionalInformation.map(String)
        : [],
    };
  } catch {
    // Fallback parser if JSON parsing fails completely
    return {
      summary: 'OpsPilot evaluated the incident telemetry.',
      severity: 'Medium',
      confidence: 'Medium',
      rootCause: rawText.length > 500 ? rawText.substring(0, 500) + '...' : rawText,
      evidence: ['Incident log provided in prompt'],
      investigationSteps: [
        'Review the root cause analysis output above.',
        'Verify service environment variables and network connectivity.',
      ],
      commands: [
        {
          command: '# Inspect system or application logs for further details',
          purpose: 'Gather additional debug output.',
          isDestructive: false,
        },
      ],
      recommendedFix: 'Review error messages above and adjust target configuration.',
      prevention: ['Implement monitoring and log aggregation.'],
      additionalInformation: ['Paste command execution results in the Continue Investigation box for deeper analysis.'],
    };
  }
}
