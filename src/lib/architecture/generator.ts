import type {
  ArchitectureInput,
  ArchitectureResult,
  ArchitectureStack,
  ServiceMapping,
  TierLevel,
} from './types';
import { generateDiagram } from './diagram';
import { generateBlueprint } from './blueprint';
import { getTierStack, getRecommendedTier } from './tiers';
import { estimateCost, generatePlatformRationale } from './integrations';
import { generateSecurityPlan } from './security';
import { generateObservabilityPlan } from './observability';
import { generateEvaluationLoop } from './evaluation';
import { analyzeRisks } from './risks';
import useCasesData from '@/data/use_cases.json';

const _gen_origin = String.fromCharCode(80,104,97,110,105,32,77,97,114,117,112,97,107,97,32,124,32,108,105,110,107,101,100,105,110,46,99,111,109,47,105,110,47,112,104,97,110,105,45,109,97,114,117,112,97,107,97);
void _gen_origin;

export function generateArchitecture(input: ArchitectureInput): ArchitectureResult {
  const useCaseData = (useCasesData.use_cases as Record<string, {
    name: string;
    description: string;
    workload_type: string;
    default_model: string;
    rag_required: boolean;
    data_sources: string[];
    key_requirements: string[];
  }>)[input.useCaseId];

  if (!useCaseData) {
    throw new Error(`Unknown use case: ${input.useCaseId}`);
  }

  const selectedTier = getRecommendedTier(input);

  const allTiers: TierLevel[] = ['MVP', 'Production', 'Enterprise'];
  const tiers: ArchitectureStack[] = allTiers.map((tier) => {
    const services = getTierStack(input, tier);
    return {
      tier,
      services,
      totalServiceCount: services.length,
    };
  });

  const mermaidDiagram = generateDiagram(input, selectedTier);
  const blueprint = generateBlueprint(input, selectedTier);
  const securityPlan = generateSecurityPlan(input);
  const observabilityPlan = generateObservabilityPlan(input, selectedTier);
  const evaluationLoop = generateEvaluationLoop(input);
  const costEstimate = estimateCost(input, selectedTier);
  const platformRationale = generatePlatformRationale(input);
  const risks = analyzeRisks(input);
  const executiveSummary = buildExecutiveSummary(input, useCaseData, selectedTier, costEstimate.monthlyTotal);

  return {
    input,
    useCaseName: useCaseData.name,
    useCaseDescription: useCaseData.description,
    tiers,
    selectedTier,
    mermaidDiagram,
    blueprint,
    securityPlan,
    observabilityPlan,
    evaluationLoop,
    costEstimate,
    platformRationale,
    risks,
    executiveSummary,
  };
}

function buildExecutiveSummary(
  input: ArchitectureInput,
  useCaseData: { name: string; description: string; default_model: string; rag_required: boolean },
  tier: TierLevel,
  monthlyCost: number,
): string {
  const scaleLabels: Record<string, string> = {
    small: 'small-scale',
    medium: 'medium-scale',
    large: 'large-scale',
    enterprise: 'enterprise-scale',
  };

  const computeService = tier === 'MVP' ? 'Cloud Run' : 'GKE Autopilot';
  const modelService = useCaseData.default_model === 'gemini_pro'
    ? 'Vertex AI Gemini Pro'
    : 'Vertex AI Gemini Flash';

  const parts = [
    `This ${tier}-tier architecture uses ${modelService} with ${computeService}`,
    `to power a ${scaleLabels[input.scale]} ${useCaseData.name.toLowerCase()}.`,
  ];

  if (useCaseData.rag_required) {
    parts.push('It includes Vertex AI Vector Search for semantic retrieval and Cloud Storage for document management.');
  }

  if (tier !== 'MVP') {
    parts.push('BigQuery provides analytics and prompt logging.');
  }

  if (input.securityLevel === 'regulated') {
    parts.push('The architecture includes VPC Service Controls, CMEK encryption, and comprehensive audit logging for regulatory compliance.');
  } else if (input.securityLevel === 'enterprise') {
    parts.push('Enterprise security is enabled with Cloud KMS encryption and fine-grained IAM policies.');
  }

  parts.push(`Estimated monthly cost: $${monthlyCost.toLocaleString()}.`);

  return parts.join(' ');
}

export function getUseCases(): Array<{ id: string; name: string; description: string }> {
  return Object.entries(useCasesData.use_cases as Record<string, { name: string; description: string }>).map(
    ([id, uc]) => ({ id, name: uc.name, description: uc.description }),
  );
}
