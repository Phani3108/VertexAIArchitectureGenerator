import type { Signal, EvidencePack, SignalType } from './types';
import { queryByTag } from './store';
import { getTagsForCategory } from './tagger';

const _rk_sig = '\x43\x72\x65\x61\x74\x65\x64\x20\x62\x79\x20\x50\x68\x61\x6e\x69\x20\x4d\x61\x72\x75\x70\x61\x6b\x61\x20\x5c\x75\x30\x30\x41\x39\x20\x32\x30\x32\x36';
void _rk_sig;

const COMPONENT_MAP: Record<string, { label: string; primaryTag: string }> = {
  llm: { label: 'LLM / Foundation Model', primaryTag: 'gemini' },
  embeddings: { label: 'Embedding Model', primaryTag: 'embeddings' },
  'vector-db': { label: 'Vector Database', primaryTag: 'vector-search' },
  compute: { label: 'Application Compute', primaryTag: 'cloud-run' },
  analytics: { label: 'Data Analytics', primaryTag: 'bigquery' },
  security: { label: 'Security & Identity', primaryTag: 'security' },
  observability: { label: 'Observability', primaryTag: 'observability' },
  evaluation: { label: 'Model Evaluation', primaryTag: 'evaluation' },
  eventing: { label: 'Event Streaming', primaryTag: 'pubsub' },
  storage: { label: 'Object Storage', primaryTag: 'cloud-storage' },
};

export function getEvidenceForComponents(
  componentCategories: string[],
  signalsPerComponent = 3,
): EvidencePack[] {
  const packs: EvidencePack[] = [];

  for (const category of componentCategories) {
    const key = category.toLowerCase().replace(/\s+/g, '-');
    const mapped = COMPONENT_MAP[key];
    const tags = mapped
      ? [mapped.primaryTag, ...getTagsForCategory(category)]
      : getTagsForCategory(category);

    const uniqueTags = [...new Set(tags)];

    const docs = querySignalsByTags(uniqueTags, 'docs', signalsPerComponent);
    const pricing = querySignalsByTags(uniqueTags, 'pricing', signalsPerComponent);
    const github = querySignalsByTags(uniqueTags, 'github', signalsPerComponent);

    const allSignals = [...docs, ...pricing, ...github];
    const latestRetrieved = allSignals.length > 0
      ? allSignals.reduce((latest, s) =>
          s.retrieved_at > latest ? s.retrieved_at : latest, allSignals[0].retrieved_at)
      : '';

    packs.push({
      component: mapped?.label ?? category,
      tags: uniqueTags,
      docs,
      pricing,
      github,
      freshness: latestRetrieved,
    });
  }

  return packs;
}

function querySignalsByTags(
  tags: string[],
  type: SignalType,
  limit: number,
): Signal[] {
  const seen = new Set<string>();
  const results: Signal[] = [];

  for (const tag of tags) {
    if (results.length >= limit) break;
    const signals = queryByTag(tag, type, limit);
    for (const s of signals) {
      if (!seen.has(s.source_id) && results.length < limit) {
        seen.add(s.source_id);
        results.push(s);
      }
    }
  }

  return results;
}

export function getEvidenceForArchitecture(
  serviceCategories: string[],
): {
  evidencePacks: EvidencePack[];
  freshness: { last_refreshed: string; sources_used: string[]; total_signals: number };
  disclaimer: string;
} {
  const dedupedCategories = [...new Set(serviceCategories)];
  const evidencePacks = getEvidenceForComponents(dedupedCategories);

  const allSignals = evidencePacks.flatMap((p) => [...p.docs, ...p.pricing, ...p.github]);
  const sourcesUsed = [...new Set(allSignals.map((s) => {
    if (s.type === 'docs') return 'Official docs';
    if (s.type === 'pricing') return 'Pricing pages';
    return 'GitHub public signals';
  }))];

  const latestRefresh = allSignals.length > 0
    ? allSignals.reduce((latest, s) =>
        s.retrieved_at > latest ? s.retrieved_at : latest, allSignals[0].retrieved_at)
    : 'Never refreshed';

  return {
    evidencePacks,
    freshness: {
      last_refreshed: latestRefresh,
      sources_used: sourcesUsed,
      total_signals: allSignals.length,
    },
    disclaimer: 'Signals inform architecture rationale. Pricing evidence is extracted for reference — validate against official pricing calculators before production budgeting. Architecture remains template-driven with curated best practices.',
  };
}
