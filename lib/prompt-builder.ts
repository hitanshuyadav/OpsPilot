import { IncidentInput, DevOpsDomain } from './types';

const DOMAIN_GUIDANCE: Record<DevOpsDomain, string> = {
  aws: `Domain Focus: AWS Cloud Infrastructure.
Keywords/Topics: EC2, VPC, IAM, S3, ALB/NLB, Auto Scaling Groups (ASG), RDS, CloudFront, Security Groups, Route 53, Subnets, Internet Gateways, IAM roles/policies, CloudWatch.
Common checks: Security Group inbound rules, Subnet routing tables, IAM permissions/STS errors, VPC DNS resolution, Instance health checks, Resource limits.`,

  kubernetes: `Domain Focus: Kubernetes & Container Orchestration.
Keywords/Topics: Pods, Deployments, StatefulSets, DaemonSets, Services, ConfigMaps, Secrets, Ingress, PV/PVC, Namespaces, Nodes.
Common error patterns: CrashLoopBackOff, ImagePullBackOff, ErrImagePull, Pending, OOMKilled, ContainerCreating, Readines/Liveness probe failures, RBAC authorization errors.
Command guidance: Prefer non-destructive kubectl commands (kubectl logs, kubectl describe, kubectl get, kubectl top, kubectl exec).`,

  docker: `Domain Focus: Docker Containers & Engine.
Keywords/Topics: Dockerfiles, Images, Containers, Ports, Networks, Volumes, Docker Compose, BuildKit, Daemon socket, Entrypoints/CMD.
Common issues: Port bindings already in use, missing environment variables, dangling volumes, permissions on socket, exit code 0/1 immediately after run, container health check failure.`,

  terraform: `Domain Focus: Infrastructure as Code (Terraform / OpenTofu).
Keywords/Topics: Providers, Resources, Variables, Outputs, Terraform State, Modules, Dependencies, AWS authentication, AMI availability, HCL syntax errors, Lock files.
Common issues: State lock errors, resource missing/drift, provider authentication mismatch, invalid AMI or instance type, variable missing or type mismatch.`,

  linux: `Domain Focus: Linux System Administration.
Keywords/Topics: Processes, File permissions, Disk space (df, du), Memory (free, htop), CPU load, systemd services, Syslog/journalctl, Networking (netstat, ss, ip), SSH config, I/O wait.
Common issues: Filesystem 100% full, inode exhaustion, service crash/inactive, OOM killer triggered, SSH permission denied (publickey), port bound by dead process.`,

  cicd: `Domain Focus: CI/CD & Build Pipelines.
Keywords/Topics: Jenkins, GitHub Actions, GitLab CI, Build agents, Dependencies, npm/pnpm/yarn lockfiles, Docker build steps, Secret injection, Artifact storage, Deployment scripts.
Common issues: npm ci lockfile out-of-sync, missing secret environment variables in runner, docker in docker permission denied, build timeout, node version mismatch.`,
};

export function buildOpsPilotPrompt(input: IncidentInput): string {
  const domainInfo = DOMAIN_GUIDANCE[input.domain] || DOMAIN_GUIDANCE.kubernetes;

  let historyBlock = '';
  if (input.history && input.history.length > 0) {
    historyBlock = `
=== PREVIOUS TROUBLESHOOTING CONTEXT & USER COMMAND OUTPUT ===
The user has been working with OpsPilot. Below is the prior interaction history:
${input.history
  .map(
    (h, idx) =>
      `[Turn ${idx + 1} - ${h.role.toUpperCase()}]:\n${h.content}`
  )
  .join('\n---\n')}

Instruction for Follow-Up Analysis:
Synthesize the newly provided command output or details above with the initial incident log. Refine your diagnosis, update your root cause analysis, assess if the issue is solved or requires next steps, and update investigation steps accordingly.
`;
  }

  return `You are OpsPilot, an expert Cloud and DevOps troubleshooting assistant.

Your role is to perform precision diagnostic analysis of Cloud, DevOps, Infrastructure, and Systems incidents.

=== DOMAIN SPECIFIC GUIDANCE ===
Target Technology/Domain: ${input.domain.toUpperCase()}
${domainInfo}

=== INCIDENT DETAILS ===
Incident Error / Log / Issue Description:
${input.incident}

Environment Context Provided by User:
${input.context && input.context.trim() ? input.context.trim() : 'No additional environment context provided.'}
${historyBlock}

=== INSTRUCTIONS & RULES ===
1. Analyze the incident thoroughly.
2. Identify the most likely root cause.
3. Distinguish confirmed facts in the log from hypotheses.
4. Never invent fake evidence or imaginary log lines.
5. Provide actionable, step-by-step investigation steps.
6. Provide specific CLI commands to diagnose or fix the issue. For every command:
   - Provide the exact shell command string.
   - Provide a clear 1-sentence explanation of why to run it.
7. Recommend a concrete fix.
8. Recommend preventative measures to stop recurrence.
9. Indicate if additional information is required to confirm the diagnosis.
10. DANGER WARNING: Avoid recommending destructive commands (e.g., \`terraform destroy\`, \`kubectl delete\`, \`rm -rf\`, \`aws ec2 terminate-instances\`, \`docker system prune\`) unless strictly necessary. If a destructive command is necessary, warn the user clearly about the risks.

=== REQUIRED OUTPUT FORMAT ===
You MUST respond ONLY with a single valid JSON object. Do not include markdown formatting like \`\`\`json outside the JSON object if possible, but return strictly valid JSON matching this schema:

{
  "summary": "Concise summary of the incident and observed behavior (2-3 sentences).",
  "severity": "Critical" | "High" | "Medium" | "Low" | "Unknown",
  "confidence": "High" | "Medium" | "Low",
  "rootCause": "Detailed explanation of the root cause based on log evidence and domain knowledge.",
  "evidence": [
    "Fact or log evidence 1 extracted directly from input",
    "Fact or log evidence 2"
  ],
  "investigationSteps": [
    "Step 1: Check XYZ",
    "Step 2: Inspect ABC"
  ],
  "commands": [
    {
      "command": "kubectl logs deployment/api-service -n production --previous",
      "purpose": "Inspect logs of the previously crashed pod container to view failure trace."
    }
  ],
  "recommendedFix": "Detailed, practical step-by-step resolution guide for the developer/DevOps engineer.",
  "prevention": [
    "Preventative action 1",
    "Preventative action 2"
  ],
  "additionalInformation": [
    "Specific missing log or detail 1 (if any, otherwise empty array)"
  ]
}

Begin JSON response:`;
}
