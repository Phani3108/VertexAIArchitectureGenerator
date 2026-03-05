import type { ArchitectureInput, BlueprintStep, TierLevel } from './types';
import useCasesData from '@/data/use_cases.json';

type UseCaseEntry = {
  rag_required: boolean;
  workload_type: string;
  default_model: string;
};

export function generateBlueprint(
  input: ArchitectureInput,
  tier: TierLevel,
): BlueprintStep[] {
  const uc = (useCasesData.use_cases as Record<string, UseCaseEntry>)[input.useCaseId];
  const ragRequired = uc?.rag_required ?? false;
  const workloadType = uc?.workload_type ?? 'chatbot';

  const steps: BlueprintStep[] = [];
  let step = 1;

  steps.push({
    step: step++,
    title: 'Project & IAM Setup',
    description: 'Create GCP project, enable APIs, configure service accounts with least-privilege IAM roles.',
    services: ['Cloud IAM', 'Resource Manager'],
    estimatedDays: '1 day',
  });

  if (tier === 'Enterprise') {
    steps.push({
      step: step++,
      title: 'Security Perimeter',
      description: 'Configure VPC Service Controls, set up Cloud KMS keys, and establish organization policies.',
      services: ['VPC Service Controls', 'Cloud KMS', 'Organization Policies'],
      estimatedDays: '2–3 days',
    });
  }

  steps.push({
    step: step++,
    title: 'Vertex AI Model Configuration',
    description: `Enable Vertex AI APIs and configure ${uc?.default_model === 'gemini_pro' ? 'Gemini Pro' : 'Gemini Flash'} endpoint access. Set up content safety filters and rate limits.`,
    services: ['Vertex AI'],
    estimatedDays: '1 day',
  });

  if (ragRequired) {
    steps.push({
      step: step++,
      title: 'Document Ingestion Pipeline',
      description: 'Set up Cloud Storage buckets for source documents. Build ingestion pipeline to chunk, embed, and index documents.',
      services: ['Cloud Storage', 'Vertex AI Embeddings'],
      estimatedDays: '2–3 days',
    });

    steps.push({
      step: step++,
      title: 'Vector Search Index',
      description: 'Create Vertex AI Vector Search index, configure embedding dimensions, deploy index endpoint, and tune retrieval parameters.',
      services: ['Vertex AI Vector Search'],
      estimatedDays: '1–2 days',
    });
  }

  const computeService = tier === 'MVP' ? 'Cloud Run' : 'GKE Autopilot';
  steps.push({
    step: step++,
    title: `Deploy API Service (${computeService})`,
    description: `Containerize the application, configure auto-scaling, and deploy to ${computeService}. Set up health checks and graceful shutdown.`,
    services: [computeService, 'Artifact Registry'],
    estimatedDays: tier === 'MVP' ? '1–2 days' : '2–3 days',
  });

  if (ragRequired) {
    steps.push({
      step: step++,
      title: 'Build Retrieval Pipeline',
      description: 'Implement query embedding, vector search, context assembly, and prompt construction. Add citation extraction and relevance scoring.',
      services: ['Vertex AI Embeddings', 'Vertex AI Vector Search', 'Vertex AI Gemini'],
      estimatedDays: '2–3 days',
    });
  }

  if (workloadType === 'agent') {
    steps.push({
      step: step++,
      title: 'Agent Orchestration Layer',
      description: 'Build agent loop with planning, tool execution, and state management. Configure Cloud Workflows for multi-step orchestration.',
      services: ['Cloud Workflows', 'Firestore'],
      estimatedDays: '3–5 days',
    });
  }

  if (tier !== 'MVP') {
    steps.push({
      step: step++,
      title: 'Event Pipeline & Analytics',
      description: 'Configure Pub/Sub topics for async processing. Set up BigQuery datasets for prompt logging, usage metrics, and evaluation data.',
      services: ['Pub/Sub', 'BigQuery'],
      estimatedDays: '1–2 days',
    });

    steps.push({
      step: step++,
      title: 'API Gateway & Rate Limiting',
      description: 'Deploy API Gateway with authentication, rate limiting, and API versioning.',
      services: ['API Gateway'],
      estimatedDays: '1 day',
    });
  }

  steps.push({
    step: step++,
    title: 'Secrets & Configuration',
    description: 'Store API keys and sensitive configuration in Secret Manager. Configure environment-specific settings.',
    services: ['Secret Manager'],
    estimatedDays: '0.5 days',
  });

  if (tier !== 'MVP') {
    steps.push({
      step: step++,
      title: 'Observability Setup',
      description: 'Configure Cloud Monitoring dashboards, set up alerting policies, enable Cloud Trace for latency analysis.',
      services: ['Cloud Monitoring', 'Cloud Trace', 'Cloud Logging'],
      estimatedDays: '1–2 days',
    });
  }

  if (tier === 'Enterprise') {
    steps.push({
      step: step++,
      title: 'Evaluation Pipeline',
      description: 'Build automated evaluation pipeline with benchmark datasets, safety testing, and bias analysis. Configure model monitoring for production drift.',
      services: ['Vertex AI Evaluation', 'Vertex AI Model Monitoring', 'Vertex AI Pipelines'],
      estimatedDays: '3–5 days',
    });
  }

  steps.push({
    step: step++,
    title: 'Testing & Validation',
    description: 'Run end-to-end integration tests, load tests, and security scans. Validate against acceptance criteria.',
    services: ['Cloud Build'],
    estimatedDays: '2–3 days',
  });

  return steps;
}
