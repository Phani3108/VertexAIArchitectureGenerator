/**
 * Maps architecture service names to signal tags for querying.
 * This bridges the architecture generator's service stack with the signals cache.
 */

const SERVICE_TO_TAGS: Record<string, string[]> = {
  'Vertex AI Gemini Pro': ['gemini', 'vertex-ai', 'llm', 'gemini-pro', 'foundation-model'],
  'Vertex AI Gemini Flash': ['gemini', 'vertex-ai', 'llm', 'gemini-flash', 'foundation-model'],
  'Vertex AI Text Embeddings': ['embeddings', 'vertex-ai', 'text-embeddings', 'semantic-search'],
  'Vertex AI Vector Search': ['vector-search', 'vertex-ai', 'vector-db', 'similarity-search'],
  'Vertex AI Vector Search (Private)': ['vector-search', 'vertex-ai', 'vector-db', 'vpc-sc'],
  'Cloud Run': ['cloud-run', 'compute', 'serverless'],
  'GKE Autopilot': ['gke', 'gke-autopilot', 'compute', 'kubernetes'],
  'GKE Autopilot (Private)': ['gke', 'gke-autopilot', 'compute', 'kubernetes', 'vpc-sc'],
  'BigQuery': ['bigquery', 'analytics', 'data-warehouse'],
  'Pub/Sub': ['pubsub', 'eventing', 'messaging'],
  'Cloud Storage': ['cloud-storage', 'storage'],
  'Cloud Storage (CMEK)': ['cloud-storage', 'storage', 'kms', 'cmek'],
  'Cloud IAM': ['iam', 'security', 'access-control'],
  'Cloud IAM (Org Policies)': ['iam', 'security', 'access-control'],
  'Secret Manager': ['secret-manager', 'security', 'secrets'],
  'Cloud KMS': ['kms', 'security', 'encryption', 'cmek'],
  'Cloud KMS (CMEK)': ['kms', 'security', 'encryption', 'cmek'],
  'VPC Service Controls': ['vpc-sc', 'security', 'perimeter'],
  'Cloud Logging': ['cloud-logging', 'observability', 'logging'],
  'Cloud Logging (Log Sinks)': ['cloud-logging', 'observability', 'logging'],
  'Cloud Monitoring': ['cloud-monitoring', 'observability', 'metrics'],
  'Cloud Monitoring (SLO)': ['cloud-monitoring', 'observability', 'metrics'],
  'Cloud Trace': ['cloud-trace', 'observability', 'tracing'],
  'Vertex AI Model Evaluation': ['model-evaluation', 'vertex-ai', 'evaluation'],
  'Vertex AI Model Monitoring': ['model-monitoring', 'vertex-ai', 'drift'],
  'Vertex AI Pipelines': ['vertex-ai', 'evaluation', 'orchestration'],
  'Cloud Workflows': ['orchestration', 'serverless'],
  'API Gateway': ['api-gateway', 'networking'],
  'Audit Logging': ['cloud-logging', 'security', 'audit'],
};

const CATEGORY_TO_TAGS: Record<string, string[]> = {
  'LLM': ['gemini', 'vertex-ai', 'llm'],
  'Embeddings': ['embeddings', 'vertex-ai'],
  'Vector DB': ['vector-search', 'vector-db'],
  'Compute': ['cloud-run', 'gke', 'compute'],
  'Storage': ['cloud-storage', 'storage'],
  'Analytics': ['bigquery', 'analytics'],
  'Eventing': ['pubsub', 'eventing'],
  'Security': ['security', 'iam', 'kms'],
  'Observability': ['observability', 'cloud-monitoring', 'cloud-trace'],
  'Evaluation': ['evaluation', 'model-evaluation'],
  'Orchestration': ['orchestration'],
  'API Management': ['api-gateway', 'networking'],
};

export function getTagsForService(serviceName: string): string[] {
  for (const [key, tags] of Object.entries(SERVICE_TO_TAGS)) {
    if (serviceName.includes(key) || key.includes(serviceName)) {
      return tags;
    }
  }
  return [serviceName.toLowerCase().replace(/\s+/g, '-')];
}

export function getTagsForCategory(category: string): string[] {
  return CATEGORY_TO_TAGS[category] ?? [category.toLowerCase().replace(/\s+/g, '-')];
}

export function getTagsForComponent(component: string): string[] {
  const tags = SERVICE_TO_TAGS[component] ?? CATEGORY_TO_TAGS[component];
  if (tags) return tags;
  return [component.toLowerCase().replace(/\s+/g, '-')];
}

export function getAllComponentCategories(): string[] {
  return Object.keys(CATEGORY_TO_TAGS);
}
