import type { ArchitectureInput, SecurityPlan, SecurityComponent } from './types';

export function generateSecurityPlan(input: ArchitectureInput): SecurityPlan {
  const components: SecurityComponent[] = [];

  components.push(
    {
      service: 'Cloud IAM',
      purpose: 'Access control for all GCP resources',
      implementation: 'Create dedicated service accounts per microservice. Use Workload Identity for GKE pods. Apply least-privilege roles.',
      priority: 'required',
    },
    {
      service: 'Secret Manager',
      purpose: 'Secure credential storage',
      implementation: 'Store all API keys, database passwords, and tokens. Use automatic rotation where supported.',
      priority: 'required',
    },
  );

  if (input.securityLevel === 'enterprise' || input.securityLevel === 'regulated') {
    components.push(
      {
        service: 'Cloud KMS',
        purpose: 'Customer-managed encryption keys',
        implementation: 'Create CMEK keys for Cloud Storage, BigQuery, and Vector Search. Enable automatic key rotation every 90 days.',
        priority: 'required',
      },
    );
  }

  if (input.securityLevel === 'regulated') {
    components.push(
      {
        service: 'VPC Service Controls',
        purpose: 'Data exfiltration prevention',
        implementation: 'Create security perimeter around Vertex AI, BigQuery, and Cloud Storage. Configure access levels for authorized networks.',
        priority: 'required',
      },
      {
        service: 'Audit Logging',
        purpose: 'Regulatory compliance trail',
        implementation: 'Enable Data Access audit logs for all services. Route logs to dedicated BigQuery dataset with 7-year retention.',
        priority: 'required',
      },
      {
        service: 'Binary Authorization',
        purpose: 'Container image verification',
        implementation: 'Require signed container images for GKE deployments. Integrate with CI/CD pipeline for attestation.',
        priority: 'recommended',
      },
      {
        service: 'DLP API',
        purpose: 'PII detection and redaction',
        implementation: 'Scan prompts and responses for PII before logging. Redact sensitive data in BigQuery analytics tables.',
        priority: 'recommended',
      },
    );
  }

  components.push(
    {
      service: 'Content Safety Filters',
      purpose: 'AI output safety',
      implementation: 'Enable Vertex AI safety filters for harmful content categories. Configure thresholds based on use case requirements.',
      priority: input.securityLevel === 'regulated' ? 'required' : 'recommended',
    },
  );

  if (input.securityLevel !== 'standard') {
    components.push(
      {
        service: 'Network Security',
        purpose: 'Private connectivity',
        implementation: 'Use Private Service Connect for Vertex AI endpoints. Configure Cloud NAT for outbound traffic control.',
        priority: 'recommended',
      },
    );
  }

  const tier = input.securityLevel === 'regulated' ? 'Enterprise' as const
    : input.securityLevel === 'enterprise' ? 'Production' as const
    : 'MVP' as const;

  return { components, tier };
}
