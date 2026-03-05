import type { ArchitectureInput, ObservabilityPlan, ObservabilityComponent, TierLevel } from './types';

export function generateObservabilityPlan(
  input: ArchitectureInput,
  tier: TierLevel,
): ObservabilityPlan {
  const components: ObservabilityComponent[] = [];

  components.push({
    service: 'Cloud Logging',
    purpose: 'Centralized application and inference logging',
    metrics: [
      'Request/response logs',
      'Error rates and stack traces',
      'Prompt/completion token counts',
      'Model version tracking',
    ],
  });

  if (tier !== 'MVP') {
    components.push(
      {
        service: 'Cloud Monitoring',
        purpose: 'Infrastructure and model performance metrics',
        metrics: [
          'Inference latency (p50, p95, p99)',
          'Request throughput (RPS)',
          'Error rate by endpoint',
          'CPU/memory utilization',
          'Auto-scale events',
        ],
      },
      {
        service: 'Cloud Trace',
        purpose: 'Distributed tracing across pipeline stages',
        metrics: [
          'End-to-end request latency',
          'Embedding generation time',
          'Vector search latency',
          'LLM inference time',
          'Context assembly duration',
        ],
      },
    );
  }

  if (tier === 'Enterprise') {
    components.push(
      {
        service: 'SLO Monitoring',
        purpose: 'Service level objective tracking and burn-rate alerting',
        metrics: [
          'Availability SLO (99.9%)',
          'Latency SLO (p95 < target)',
          'Error budget remaining',
          'Burn rate alerts',
        ],
      },
      {
        service: 'Custom Dashboards',
        purpose: 'AI-specific operational dashboards',
        metrics: [
          'Model quality score over time',
          'Token usage trends',
          'Cost per request tracking',
          'User satisfaction proxy metrics',
        ],
      },
    );

    if (input.securityLevel === 'regulated') {
      components.push({
        service: 'Audit Log Analytics',
        purpose: 'Security and compliance monitoring',
        metrics: [
          'Access pattern anomalies',
          'Data access audit events',
          'Policy violation alerts',
          'Cross-project access attempts',
        ],
      });
    }
  }

  return { components, tier };
}
