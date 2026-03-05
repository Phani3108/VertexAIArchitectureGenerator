import type {
  ArchitectureInput,
  CostEstimate,
  CostBreakdownItem,
  PlatformRationale,
  TierLevel,
} from './types';
import useCasesData from '@/data/use_cases.json';

type UseCaseEntry = {
  rag_required: boolean;
  workload_type: string;
  default_model: string;
};

const SCALE_MULTIPLIERS: Record<string, number> = {
  small: 1,
  medium: 5,
  large: 20,
  enterprise: 100,
};

const TIER_MULTIPLIERS: Record<TierLevel, number> = {
  MVP: 1,
  Production: 3.5,
  Enterprise: 8,
};

/**
 * Cost estimation engine — mirrors Tool 1 (GenAI Cost Simulator) logic
 * with simplified inputs derived from the architecture configuration.
 */
export function estimateCost(
  input: ArchitectureInput,
  tier: TierLevel,
): CostEstimate {
  const uc = (useCasesData.use_cases as Record<string, UseCaseEntry>)[input.useCaseId];
  const ragRequired = uc?.rag_required ?? false;
  const modelId = uc?.default_model ?? 'gemini_flash';

  const scaleMultiplier = SCALE_MULTIPLIERS[input.scale] ?? 1;
  const tierMultiplier = TIER_MULTIPLIERS[tier] ?? 1;

  const baseMonthlyRequests = 100_000 * scaleMultiplier;

  const modelPricing: Record<string, { inputPer1k: number; outputPer1k: number; name: string }> = {
    gemini_pro: { inputPer1k: 0.00125, outputPer1k: 0.005, name: 'Gemini Pro' },
    gemini_flash: { inputPer1k: 0.00035, outputPer1k: 0.001, name: 'Gemini Flash' },
  };

  const model = modelPricing[modelId] ?? modelPricing.gemini_flash;
  const avgPromptTokens = 1000;
  const avgCompletionTokens = 500;

  const inferenceCost =
    (baseMonthlyRequests * avgPromptTokens / 1000) * model.inputPer1k +
    (baseMonthlyRequests * avgCompletionTokens / 1000) * model.outputPer1k;

  let embeddingCost = 0;
  let vectorSearchCost = 0;
  if (ragRequired) {
    const docCount = 10_000 * scaleMultiplier;
    embeddingCost = (docCount * 500 / 1000) * 0.0001 / 12;
    const storageGb = (docCount * 768 * 4) / (1024 ** 3);
    vectorSearchCost = storageGb * 0.30 + (baseMonthlyRequests * 0.7 / 1000) * 0.10;
  }

  const infraBase = tier === 'MVP' ? 0 : tier === 'Production' ? 200 : 500;
  const infraUsage = inferenceCost * (tier === 'MVP' ? 0.15 : 0.22);
  const infraCost = infraBase + infraUsage;

  const storageCost = 5 * scaleMultiplier;

  let analyticsCost = 0;
  if (tier !== 'MVP') {
    analyticsCost = 10 * scaleMultiplier;
  }

  let eventingCost = 0;
  if (tier !== 'MVP') {
    eventingCost = 2 * scaleMultiplier;
  }

  let securityCost = 0;
  if (input.securityLevel === 'enterprise') securityCost = 50;
  if (input.securityLevel === 'regulated') securityCost = 200;

  const subtotal = inferenceCost + embeddingCost + vectorSearchCost +
    infraCost + storageCost + analyticsCost + eventingCost + securityCost;

  const networkingCost = subtotal * 0.03;
  const observabilityCost = subtotal * (tier === 'MVP' ? 0.02 : 0.04);

  const totalBeforeTier = subtotal + networkingCost + observabilityCost;
  const monthlyTotal = Math.round(totalBeforeTier * (tierMultiplier > 1 ? 1 : 1));

  const items: Array<{ category: string; service: string; cost: number }> = [
    { category: 'Model Inference', service: `Vertex AI ${model.name}`, cost: inferenceCost },
  ];

  if (ragRequired) {
    items.push(
      { category: 'Embeddings', service: 'Vertex AI Embeddings', cost: embeddingCost },
      { category: 'Vector Search', service: 'Vertex AI Vector Search', cost: vectorSearchCost },
    );
  }

  items.push(
    { category: 'Compute', service: tier === 'MVP' ? 'Cloud Run' : 'GKE Autopilot', cost: infraCost },
    { category: 'Storage', service: 'Cloud Storage', cost: storageCost },
  );

  if (tier !== 'MVP') {
    items.push(
      { category: 'Analytics', service: 'BigQuery', cost: analyticsCost },
      { category: 'Eventing', service: 'Pub/Sub', cost: eventingCost },
    );
  }

  if (securityCost > 0) {
    items.push({ category: 'Security', service: 'KMS + VPC SC', cost: securityCost });
  }

  items.push(
    { category: 'Networking', service: 'Data Transfer', cost: networkingCost },
    { category: 'Observability', service: 'Logging + Monitoring', cost: observabilityCost },
  );

  const breakdown: CostBreakdownItem[] = items.map((item) => ({
    category: item.category,
    service: item.service,
    monthlyCost: Math.round(item.cost * 100) / 100,
    percentage: monthlyTotal > 0 ? Math.round((item.cost / monthlyTotal) * 1000) / 10 : 0,
  }));

  const explanation = [
    `Based on ~${baseMonthlyRequests.toLocaleString()} monthly requests at ${input.scale} scale`,
    `using ${model.name} (${tier} tier).`,
    ragRequired ? 'Includes RAG pipeline with embedding indexing and vector search.' : '',
    `Infrastructure: ${tier === 'MVP' ? 'Cloud Run (serverless)' : 'GKE Autopilot (managed Kubernetes)'}.`,
  ].filter(Boolean).join(' ');

  return { monthlyTotal, breakdown, explanation, tier };
}

/**
 * Platform rationale engine — mirrors Tool 2 (AI Platform Decision Engine)
 * scoring logic, forced to Vertex AI as the target platform.
 */
export function generatePlatformRationale(input: ArchitectureInput): PlatformRationale {
  let score = 72;

  const strengths: string[] = [];
  const considerations: string[] = [];

  strengths.push('Native Gemini model family with industry-leading multimodal capabilities');
  strengths.push('Managed Vector Search with billion-scale indexing and low-latency retrieval');
  strengths.push('Seamless integration with BigQuery for analytics and evaluation datasets');

  if (input.dataSources.includes('bigquery') || input.existingGcpServices.length > 0) {
    score += 12;
    strengths.push('Strong data gravity advantage with existing GCP/BigQuery ecosystem');
  }

  if (input.securityLevel === 'regulated') {
    score += 8;
    strengths.push('Comprehensive compliance certifications (SOC 2, ISO 27001, HIPAA, FedRAMP)');
    strengths.push('VPC Service Controls and CMEK encryption for regulated workloads');
  } else if (input.securityLevel === 'enterprise') {
    score += 5;
    strengths.push('Enterprise security with IAM, KMS, and audit logging');
  }

  const ucData = (useCasesData.use_cases as Record<string, UseCaseEntry>)[input.useCaseId];
  if (ucData?.workload_type === 'rag') {
    score += 5;
    strengths.push('Vertex AI Search and Conversation provides turnkey RAG capabilities');
  }

  if (ucData?.workload_type === 'agent') {
    score += 3;
    strengths.push('Vertex AI Agent Builder enables rapid agent development with tool use');
  }

  if (ucData?.workload_type === 'multimodal') {
    score += 6;
    strengths.push('Gemini natively handles text, images, video, and audio in a single model');
  }

  if (input.scale === 'enterprise' || input.scale === 'large') {
    score += 3;
    strengths.push('GKE Autopilot provides enterprise-grade container orchestration with auto-scaling');
  }

  considerations.push('Gemini models are exclusive to Google Cloud — evaluate portability requirements');

  if (input.existingGcpServices.length === 0) {
    considerations.push('No existing GCP footprint — factor in migration and onboarding costs');
    score -= 3;
  }

  if (input.latencyRequirement === 'realtime') {
    considerations.push('Real-time latency requirements may need edge deployment or CDN-based caching');
  }

  considerations.push('Monitor Vertex AI quotas and rate limits for your projected scale');

  score = Math.min(Math.max(score, 50), 98);

  const workloadLabel = ucData?.workload_type ?? 'AI';
  const explanation = [
    `Vertex AI scores ${score}/100 for this ${workloadLabel} workload`,
    input.securityLevel !== 'standard'
      ? `with ${input.securityLevel}-grade security requirements.`
      : '.',
    `Key advantages include native Gemini access, managed infrastructure, and deep GCP ecosystem integration.`,
    input.dataSources.includes('bigquery')
      ? 'BigQuery data gravity significantly strengthens the Vertex AI case.'
      : '',
  ].filter(Boolean).join(' ');

  return { score, explanation, strengths, considerations };
}
