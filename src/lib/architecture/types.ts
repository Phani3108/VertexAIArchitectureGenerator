export type UseCaseId =
  | 'customer_support_ai'
  | 'enterprise_knowledge_assistant'
  | 'agent_workflow_system'
  | 'ai_copilot'
  | 'multimodal_document_ai'
  | 'fraud_detection_ai'
  | 'search_rag_application'
  | 'voice_ai_assistant'
  | 'ai_content_generation'
  | 'recommendation_engine';

export type ScaleLevel = 'small' | 'medium' | 'large' | 'enterprise';
export type LatencyRequirement = 'relaxed' | 'moderate' | 'low' | 'realtime';
export type SecurityLevel = 'standard' | 'enterprise' | 'regulated';
export type TierLevel = 'MVP' | 'Production' | 'Enterprise';

export interface ArchitectureInput {
  useCaseId: UseCaseId;
  scale: ScaleLevel;
  latencyRequirement: LatencyRequirement;
  dataSources: string[];
  securityLevel: SecurityLevel;
  existingGcpServices: string[];
}

export interface ServiceMapping {
  category: string;
  service: string;
  purpose: string;
  tier: TierLevel;
}

export interface ArchitectureStack {
  tier: TierLevel;
  services: ServiceMapping[];
  totalServiceCount: number;
}

export interface SecurityPlan {
  components: SecurityComponent[];
  tier: TierLevel;
}

export interface SecurityComponent {
  service: string;
  purpose: string;
  implementation: string;
  priority: 'required' | 'recommended' | 'optional';
}

export interface ObservabilityPlan {
  components: ObservabilityComponent[];
  tier: TierLevel;
}

export interface ObservabilityComponent {
  service: string;
  purpose: string;
  metrics: string[];
}

export interface EvaluationLoop {
  offline: EvaluationStep[];
  online: EvaluationStep[];
  feedback: EvaluationStep[];
}

export interface EvaluationStep {
  name: string;
  description: string;
  service: string;
}

export interface RiskItem {
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  mitigation: string;
}

export interface BlueprintStep {
  step: number;
  title: string;
  description: string;
  services: string[];
  estimatedDays: string;
}

export interface CostEstimate {
  monthlyTotal: number;
  breakdown: CostBreakdownItem[];
  explanation: string;
  tier: TierLevel;
}

export interface CostBreakdownItem {
  category: string;
  service: string;
  monthlyCost: number;
  percentage: number;
}

export interface PlatformRationale {
  score: number;
  explanation: string;
  strengths: string[];
  considerations: string[];
}

export interface ArchitectureResult {
  input: ArchitectureInput;
  useCaseName: string;
  useCaseDescription: string;
  tiers: ArchitectureStack[];
  selectedTier: TierLevel;
  mermaidDiagram: string;
  blueprint: BlueprintStep[];
  securityPlan: SecurityPlan;
  observabilityPlan: ObservabilityPlan;
  evaluationLoop: EvaluationLoop;
  costEstimate: CostEstimate;
  platformRationale: PlatformRationale;
  risks: RiskItem[];
  executiveSummary: string;
}
