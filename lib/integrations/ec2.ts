/**
 * AWS EC2 & System Integration Stub for OpsPilot
 *
 * Future Capability:
 * Describe EC2 instances, security groups, route tables, and console output
 * to automatically enrich user incident context.
 */

export interface EC2InstanceDiagnostic {
  instanceId: string;
  region: string;
}

export async function getEC2InstanceTelemetry(_diagnostic: EC2InstanceDiagnostic): Promise<Record<string, unknown>> {
  // Stub implementation for future AWS EC2 API telemetry retrieval
  return {
    status: 'stub',
    message: 'EC2 diagnostic telemetry placeholder',
  };
}
