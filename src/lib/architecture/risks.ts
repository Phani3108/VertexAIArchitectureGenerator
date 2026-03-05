import type { ArchitectureInput, RiskItem } from './types';
import useCasesData from '@/data/use_cases.json';

type UseCaseEntry = {
  rag_required: boolean;
  workload_type: string;
  key_requirements: string[];
};

export function analyzeRisks(input: ArchitectureInput): RiskItem[] {
  const uc = (useCasesData.use_cases as Record<string, UseCaseEntry>)[input.useCaseId];
  const risks: RiskItem[] = [];

  if (input.latencyRequirement === 'realtime' || input.latencyRequirement === 'low') {
    risks.push({
      severity: 'high',
      title: 'Latency sensitivity',
      description: `This workload requires ${input.latencyRequirement} latency. Multi-step LLM calls, RAG retrieval, and cross-region networking can introduce significant delay.`,
      mitigation: 'Use Gemini Flash for speed-sensitive paths. Deploy in single region closest to users. Implement response streaming and caching layers.',
    });
  }

  if (input.scale === 'enterprise' || input.scale === 'large') {
    risks.push({
      severity: 'medium',
      title: 'Scale-related cost growth',
      description: 'At enterprise scale, per-token costs compound quickly. Model inference often becomes the dominant cost driver.',
      mitigation: 'Implement prompt caching, response caching, and token budget controls. Consider Gemini Flash for routine queries with Gemini Pro for complex ones.',
    });
  }

  if (uc?.rag_required) {
    risks.push({
      severity: 'medium',
      title: 'RAG retrieval quality',
      description: 'Retrieval-augmented generation quality depends heavily on document chunking, embedding quality, and retrieval tuning.',
      mitigation: 'Invest in chunking strategy experimentation. Use hybrid search (semantic + keyword). Implement relevance scoring thresholds.',
    });

    if (input.dataSources.length > 3) {
      risks.push({
        severity: 'medium',
        title: 'Multi-source document complexity',
        description: `${input.dataSources.length} data sources increase indexing complexity, schema heterogeneity, and freshness management challenges.`,
        mitigation: 'Build unified ingestion pipeline with source-specific parsers. Implement incremental re-indexing and staleness checks.',
      });
    }
  }

  if (input.securityLevel === 'regulated') {
    risks.push({
      severity: 'high',
      title: 'Compliance complexity',
      description: 'Regulated environments require extensive security controls, audit trails, and data residency guarantees that increase deployment complexity.',
      mitigation: 'Engage compliance team early. Use VPC Service Controls and CMEK. Implement PII detection and redaction in the pipeline.',
    });
  }

  if (uc?.workload_type === 'agent') {
    risks.push({
      severity: 'high',
      title: 'Agent reliability',
      description: 'Multi-step agent workflows can fail at any stage. Tool calling errors, infinite loops, and incorrect planning are common challenges.',
      mitigation: 'Implement step limits, timeout budgets, and human-in-the-loop checkpoints. Add comprehensive observability for each agent step.',
    });
  }

  if (uc?.workload_type === 'multimodal') {
    risks.push({
      severity: 'medium',
      title: 'Multimodal processing variability',
      description: 'Image and document quality varies significantly. Scanned documents, handwritten text, and complex layouts reduce extraction accuracy.',
      mitigation: 'Implement pre-processing quality checks. Use confidence scoring and human review queues for low-confidence extractions.',
    });
  }

  if (input.existingGcpServices.length === 0) {
    risks.push({
      severity: 'low',
      title: 'GCP onboarding overhead',
      description: 'No existing GCP services detected. Initial GCP project setup, billing configuration, and team onboarding add to timeline.',
      mitigation: 'Use Infrastructure-as-Code (Terraform) for reproducible setup. Leverage Google Cloud quickstart guides and reference architectures.',
    });
  }

  risks.push({
    severity: 'low',
    title: 'Model version dependency',
    description: 'Architecture depends on specific Gemini model capabilities. Model updates may change behavior, pricing, or availability.',
    mitigation: 'Implement model version pinning. Run evaluation benchmarks before model upgrades. Maintain abstraction layer for model swapping.',
  });

  return risks;
}
