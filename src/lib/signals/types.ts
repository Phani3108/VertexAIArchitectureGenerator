export type SignalType = 'docs' | 'pricing' | 'github';
export type Provider = 'google' | 'aws' | 'azure' | 'oss';

export interface SourceEntry {
  id: string;
  url: string;
  type: SignalType;
  provider: Provider;
  title: string;
  tags: string[];
  priority: number;
  extract_rules: ExtractRules;
}

export interface ExtractRules {
  selectors?: string[];
  heading_patterns?: string[];
  table_extract?: boolean;
  max_length?: number;
}

export interface Signal {
  id: string;
  source_id: string;
  source_url: string;
  title: string;
  type: SignalType;
  provider: Provider;
  extracted_text: string;
  tags: string[];
  retrieved_at: string;
  confidence: 'high' | 'medium' | 'low';
  coverage: 'full' | 'partial' | 'metadata_only';
}

export interface GitHubSignal extends Signal {
  stars: number;
  forks: number;
  open_issues: number;
  pushed_at: string;
  updated_at: string;
  description: string;
  language: string;
  releases_count: number;
}

export interface SignalQueryInput {
  tags: string[];
  types?: SignalType[];
  limit?: number;
}

export interface SignalQueryResult {
  signals: Signal[];
  freshness: {
    last_refreshed: string;
    sources_used: string[];
    total_signals: number;
  };
  disclaimer: string;
}

export interface RefreshResult {
  total_sources: number;
  successful: number;
  failed: number;
  signals_stored: number;
  refreshed_at: string;
  errors: Array<{ source_id: string; error: string }>;
}

export interface EvidencePack {
  component: string;
  tags: string[];
  docs: Signal[];
  pricing: Signal[];
  github: Signal[];
  freshness: string;
}
