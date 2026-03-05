import type { Signal, GitHubSignal, SourceEntry } from './types';
import type { ExtractedContent } from './extractor';

export function normalizeDocsSignal(
  source: SourceEntry,
  content: ExtractedContent,
  retrievedAt: string,
): Signal {
  const coverage = content.paragraphs.length >= 3 ? 'full' as const
    : content.paragraphs.length >= 1 ? 'partial' as const
    : 'metadata_only' as const;

  const confidence = content.fullText.length > 500 ? 'high' as const
    : content.fullText.length > 100 ? 'medium' as const
    : 'low' as const;

  return {
    id: `${source.id}-${Date.now()}`,
    source_id: source.id,
    source_url: source.url,
    title: content.title || source.title,
    type: source.type,
    provider: source.provider,
    extracted_text: content.fullText,
    tags: source.tags,
    retrieved_at: retrievedAt,
    confidence,
    coverage,
  };
}

export function normalizePricingSignal(
  source: SourceEntry,
  content: ExtractedContent,
  retrievedAt: string,
): Signal {
  const hasTables = content.tables.length > 0;
  const coverage = hasTables ? 'partial' as const : 'metadata_only' as const;
  const confidence = hasTables ? 'medium' as const : 'low' as const;

  let text = content.fullText;
  if (hasTables) {
    text = `Pricing Information (extracted ${new Date(retrievedAt).toLocaleDateString()}):\n\n${text}`;
  }

  return {
    id: `${source.id}-${Date.now()}`,
    source_id: source.id,
    source_url: source.url,
    title: content.title || source.title,
    type: 'pricing',
    provider: source.provider,
    extracted_text: text,
    tags: [...source.tags, 'pricing'],
    retrieved_at: retrievedAt,
    confidence,
    coverage,
  };
}

export function normalizeGitHubSignal(
  source: SourceEntry,
  data: {
    description: string;
    stars: number;
    forks: number;
    open_issues: number;
    pushed_at: string;
    updated_at: string;
    language: string;
    fullText: string;
  },
  retrievedAt: string,
): GitHubSignal {
  const isActive = data.pushed_at &&
    (Date.now() - new Date(data.pushed_at).getTime()) < 90 * 24 * 3600 * 1000;

  return {
    id: `${source.id}-${Date.now()}`,
    source_id: source.id,
    source_url: source.url.replace('api.github.com/repos/', 'github.com/'),
    title: source.title,
    type: 'github',
    provider: source.provider,
    extracted_text: data.fullText,
    tags: source.tags,
    retrieved_at: retrievedAt,
    confidence: data.stars > 1000 ? 'high' : 'medium',
    coverage: 'full',
    stars: data.stars,
    forks: data.forks,
    open_issues: data.open_issues,
    pushed_at: data.pushed_at,
    updated_at: data.updated_at,
    description: data.description,
    language: data.language,
    releases_count: 0,
  };
}
