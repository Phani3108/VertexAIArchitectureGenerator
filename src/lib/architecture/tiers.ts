import type {
  ArchitectureInput,
  ServiceMapping,
  TierLevel,
} from './types';
import useCasesData from '@/data/use_cases.json';

type UseCaseEntry = {
  rag_required: boolean;
  workload_type: string;
  default_model: string;
};

export function getRecommendedTier(input: ArchitectureInput): TierLevel {
  if (input.securityLevel === 'regulated') return 'Enterprise';
  if (input.securityLevel === 'enterprise' && input.scale === 'enterprise') return 'Enterprise';
  if (input.scale === 'enterprise' || input.scale === 'large') return 'Production';
  if (input.securityLevel === 'enterprise') return 'Production';
  return 'MVP';
}

export function getTierStack(
  input: ArchitectureInput,
  tier: TierLevel,
): ServiceMapping[] {
  const uc = (useCasesData.use_cases as Record<string, UseCaseEntry>)[input.useCaseId];
  const ragRequired = uc?.rag_required ?? false;
  const workloadType = uc?.workload_type ?? 'chatbot';

  const services: ServiceMapping[] = [];

  if (tier === 'MVP') {
    services.push(
      { category: 'Compute', service: 'Cloud Run', purpose: 'Serverless API hosting with auto-scaling', tier },
      { category: 'LLM', service: uc?.default_model === 'gemini_pro' ? 'Vertex AI Gemini Pro' : 'Vertex AI Gemini Flash', purpose: 'Foundation model for inference', tier },
    );

    if (ragRequired) {
      services.push(
        { category: 'Embeddings', service: 'Vertex AI Text Embeddings', purpose: 'Generate semantic embeddings for retrieval', tier },
        { category: 'Vector DB', service: 'Vertex AI Vector Search', purpose: 'Managed vector similarity search', tier },
      );
    }

    services.push(
      { category: 'Storage', service: 'Cloud Storage', purpose: 'Document and artifact storage', tier },
      { category: 'Security', service: 'Cloud IAM', purpose: 'Basic access control and service accounts', tier },
      { category: 'Security', service: 'Secret Manager', purpose: 'Secure storage for API keys and credentials', tier },
      { category: 'Observability', service: 'Cloud Logging', purpose: 'Application and inference logging', tier },
    );
  }

  if (tier === 'Production') {
    services.push(
      { category: 'Compute', service: 'GKE Autopilot', purpose: 'Managed Kubernetes for production workloads', tier },
      { category: 'Compute', service: 'Cloud Run', purpose: 'Serverless for lightweight auxiliary services', tier },
      { category: 'LLM', service: 'Vertex AI Gemini Pro', purpose: 'High-quality reasoning and generation', tier },
      { category: 'LLM', service: 'Vertex AI Gemini Flash', purpose: 'Fast inference for high-throughput paths', tier },
    );

    if (ragRequired) {
      services.push(
        { category: 'Embeddings', service: 'Vertex AI Text Embeddings', purpose: 'Document and query embedding', tier },
        { category: 'Vector DB', service: 'Vertex AI Vector Search', purpose: 'Production-tuned vector index', tier },
      );
    }

    services.push(
      { category: 'Storage', service: 'Cloud Storage', purpose: 'Multi-region document storage with lifecycle policies', tier },
      { category: 'Analytics', service: 'BigQuery', purpose: 'Prompt logging, usage analytics, and evaluation datasets', tier },
      { category: 'Eventing', service: 'Pub/Sub', purpose: 'Async event processing and pipeline decoupling', tier },
      { category: 'API Management', service: 'API Gateway', purpose: 'Rate limiting, authentication, and versioning', tier },
      { category: 'Security', service: 'Cloud IAM', purpose: 'Fine-grained roles and service accounts', tier },
      { category: 'Security', service: 'Secret Manager', purpose: 'Centralized secrets management', tier },
      { category: 'Security', service: 'Cloud KMS', purpose: 'Encryption key management', tier },
      { category: 'Observability', service: 'Cloud Logging', purpose: 'Centralized log management', tier },
      { category: 'Observability', service: 'Cloud Monitoring', purpose: 'Metrics, dashboards, and alerting', tier },
      { category: 'Observability', service: 'Cloud Trace', purpose: 'Distributed tracing across pipeline stages', tier },
      { category: 'Evaluation', service: 'Vertex AI Model Evaluation', purpose: 'Automated model quality assessment', tier },
    );

    if (workloadType === 'agent') {
      services.push(
        { category: 'Orchestration', service: 'Cloud Workflows', purpose: 'Multi-step agent task orchestration', tier },
      );
    }
  }

  if (tier === 'Enterprise') {
    services.push(
      { category: 'Compute', service: 'GKE Autopilot (Private)', purpose: 'Private Kubernetes clusters with workload identity', tier },
      { category: 'LLM', service: 'Vertex AI Gemini Pro', purpose: 'With content safety and grounding controls', tier },
      { category: 'LLM', service: 'Vertex AI Gemini Flash', purpose: 'High-throughput inference with safety filters', tier },
    );

    if (ragRequired) {
      services.push(
        { category: 'Embeddings', service: 'Vertex AI Text Embeddings', purpose: 'Embeddings with private endpoints', tier },
        { category: 'Vector DB', service: 'Vertex AI Vector Search (Private)', purpose: 'Private endpoints with CMEK encryption', tier },
      );
    }

    services.push(
      { category: 'Storage', service: 'Cloud Storage (CMEK)', purpose: 'Dual-region storage with customer-managed encryption', tier },
      { category: 'Analytics', service: 'BigQuery', purpose: 'Column-level security, audit trails, and retention policies', tier },
      { category: 'Eventing', service: 'Pub/Sub', purpose: 'Ordered messaging with dead-letter queues', tier },
      { category: 'API Management', service: 'API Gateway', purpose: 'Enterprise API management with OAuth 2.0', tier },
      { category: 'Orchestration', service: 'Vertex AI Pipelines', purpose: 'Automated retraining and evaluation pipelines', tier },
      { category: 'Security', service: 'Cloud IAM (Org Policies)', purpose: 'Organization-level policies and constraints', tier },
      { category: 'Security', service: 'Secret Manager', purpose: 'Secrets with rotation policies', tier },
      { category: 'Security', service: 'Cloud KMS (CMEK)', purpose: 'Customer-managed encryption for all data stores', tier },
      { category: 'Security', service: 'VPC Service Controls', purpose: 'Security perimeters to prevent data exfiltration', tier },
      { category: 'Security', service: 'Audit Logging', purpose: 'Comprehensive audit trail for compliance', tier },
      { category: 'Observability', service: 'Cloud Logging (Log Sinks)', purpose: 'Log routing and long-term retention', tier },
      { category: 'Observability', service: 'Cloud Monitoring (SLO)', purpose: 'SLO dashboards and burn-rate alerting', tier },
      { category: 'Observability', service: 'Cloud Trace', purpose: 'End-to-end latency tracing', tier },
      { category: 'Evaluation', service: 'Vertex AI Model Evaluation', purpose: 'Automated quality, safety, and bias testing', tier },
      { category: 'Evaluation', service: 'Vertex AI Model Monitoring', purpose: 'Continuous drift and skew detection', tier },
    );

    if (workloadType === 'agent') {
      services.push(
        { category: 'Orchestration', service: 'Cloud Workflows', purpose: 'Serverless multi-step orchestration', tier },
      );
    }
  }

  return services;
}
