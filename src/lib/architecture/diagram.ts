import type { ArchitectureInput, TierLevel } from './types';
import templatesData from '@/data/architecture_templates.json';
import useCasesData from '@/data/use_cases.json';

type UseCaseEntry = {
  rag_required: boolean;
  workload_type: string;
  default_model: string;
};

type TemplateEntry = {
  name: string;
  applicable_use_cases: string[];
  tiers: string[];
  mermaid: string;
};

export function generateDiagram(input: ArchitectureInput, tier: TierLevel): string {
  const templates = templatesData.templates as Record<string, TemplateEntry>;

  const match = Object.values(templates).find(
    (t) =>
      t.applicable_use_cases.includes(input.useCaseId) &&
      t.tiers.includes(tier),
  );

  if (match) return match.mermaid;

  return buildDynamicDiagram(input, tier);
}

function buildDynamicDiagram(input: ArchitectureInput, tier: TierLevel): string {
  const uc = (useCasesData.use_cases as Record<string, UseCaseEntry>)[input.useCaseId];
  const ragRequired = uc?.rag_required ?? false;
  const modelName = uc?.default_model === 'gemini_pro' ? 'Gemini Pro' : 'Gemini Flash';

  const computeNode = tier === 'MVP'
    ? 'cr["Cloud Run\\nAPI Service"]'
    : 'gke["GKE Autopilot\\nAPI Service"]';
  const computeId = tier === 'MVP' ? 'cr' : 'gke';

  const lines: string[] = [
    '%%{init: {"theme":"neutral"}}%%',
    'graph TD',
    `  subgraph "Vertex AI Architecture — ${tier}"`,
    '  user(["User / Client"])',
  ];

  if (tier !== 'MVP') {
    lines.push('  lb["Cloud Load\\nBalancer"]');
    lines.push('  gateway["API Gateway"]');
  }

  lines.push(`  ${computeNode}`);
  lines.push(`  llm["Vertex AI\\n${modelName}"]`);

  if (ragRequired) {
    lines.push('  embedder["Vertex AI\\nEmbeddings"]');
    lines.push('  vectordb[("Vertex AI\\nVector Search")]');
  }

  lines.push('  gcs[("Cloud Storage")]');

  if (tier !== 'MVP') {
    lines.push('  bq[("BigQuery\\nAnalytics")]');
    lines.push('  pubsub["Pub/Sub"]');
  }

  if (tier === 'Enterprise') {
    lines.push('  monitor["Cloud Monitoring\\n+ Trace"]');
    lines.push('  kms["Cloud KMS"]');
  } else if (tier === 'Production') {
    lines.push('  monitor["Cloud Monitoring"]');
  }

  if (tier === 'MVP') {
    lines.push(`  user --> ${computeId}`);
  } else {
    lines.push('  user --> lb');
    lines.push('  lb --> gateway');
    lines.push(`  gateway --> ${computeId}`);
  }

  if (ragRequired) {
    lines.push(`  ${computeId} -->|"embed query"| embedder`);
    lines.push('  embedder -->|"search"| vectordb');
    lines.push(`  vectordb -->|"top-K docs"| ${computeId}`);
  }

  lines.push(`  ${computeId} -->|"prompt + context"| llm`);
  lines.push(`  llm -->|"response"| ${computeId}`);

  if (ragRequired) {
    lines.push('  gcs -->|"index docs"| embedder');
  } else {
    lines.push(`  gcs --> ${computeId}`);
  }

  if (tier !== 'MVP') {
    lines.push(`  ${computeId} -->|"events"| pubsub`);
    lines.push('  pubsub --> bq');
  }

  if (tier === 'Production' || tier === 'Enterprise') {
    lines.push(`  ${computeId} -.->|"telemetry"| monitor`);
  }

  if (tier === 'Enterprise') {
    lines.push('  kms -.->|"encrypt"| gcs');
    if (ragRequired) {
      lines.push('  kms -.->|"encrypt"| vectordb');
    }
  }

  lines.push('  end');

  lines.push('  style user fill:#e8f0fe,stroke:#1a73e8');
  lines.push('  style llm fill:#e6f4ea,stroke:#34a853');
  if (ragRequired) {
    lines.push('  style embedder fill:#e6f4ea,stroke:#34a853');
    lines.push('  style vectordb fill:#fef7e0,stroke:#fbbc04');
  }
  lines.push(`  style ${computeId} fill:#f3e8fd,stroke:#9334e6`);
  if (tier !== 'MVP') {
    lines.push('  style bq fill:#fce8e6,stroke:#ea4335');
  }
  if (tier === 'Production' || tier === 'Enterprise') {
    lines.push('  style monitor fill:#e0f2f1,stroke:#009688');
  }

  return lines.join('\n');
}
