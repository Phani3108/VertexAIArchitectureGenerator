import type { SourceEntry, Signal, RefreshResult } from './types';
import { fetchAllSources } from './collector';
import { extractFromHtml, extractFromGitHubJson } from './extractor';
import { normalizeDocsSignal, normalizePricingSignal, normalizeGitHubSignal } from './normalizer';
import { upsertMany, logRefresh } from './store';
import sourcesData from '@/data/signals/sources.json';

export async function refreshAllSignals(): Promise<RefreshResult> {
  const sources = sourcesData.sources as SourceEntry[];
  const refreshedAt = new Date().toISOString();
  const errors: Array<{ source_id: string; error: string }> = [];
  const allSignals: Signal[] = [];

  const results = await fetchAllSources(sources, 3);

  for (const result of results) {
    if (!result.ok) {
      errors.push({ source_id: result.source.id, error: result.error ?? 'Fetch failed' });
      continue;
    }

    try {
      let signal: Signal;

      if (result.source.type === 'github') {
        const ghData = extractFromGitHubJson(result.html);
        signal = normalizeGitHubSignal(result.source, ghData, result.fetchedAt);
      } else if (result.source.type === 'pricing') {
        const content = extractFromHtml(result.html, result.source);
        signal = normalizePricingSignal(result.source, content, result.fetchedAt);
      } else {
        const content = extractFromHtml(result.html, result.source);
        signal = normalizeDocsSignal(result.source, content, result.fetchedAt);
      }

      allSignals.push(signal);
    } catch (e) {
      errors.push({
        source_id: result.source.id,
        error: e instanceof Error ? e.message : 'Extraction failed',
      });
    }
  }

  if (allSignals.length > 0) {
    upsertMany(allSignals);
  }

  const successful = results.filter((r) => r.ok).length;
  const failed = results.length - successful;

  logRefresh(sources.length, successful, failed, allSignals.length);

  return {
    total_sources: sources.length,
    successful,
    failed,
    signals_stored: allSignals.length,
    refreshed_at: refreshedAt,
    errors,
  };
}

export async function refreshByType(type: 'docs' | 'pricing' | 'github'): Promise<RefreshResult> {
  const sources = (sourcesData.sources as SourceEntry[]).filter((s) => s.type === type);
  const refreshedAt = new Date().toISOString();
  const errors: Array<{ source_id: string; error: string }> = [];
  const allSignals: Signal[] = [];

  const results = await fetchAllSources(sources, 3);

  for (const result of results) {
    if (!result.ok) {
      errors.push({ source_id: result.source.id, error: result.error ?? 'Fetch failed' });
      continue;
    }

    try {
      let signal: Signal;

      if (result.source.type === 'github') {
        const ghData = extractFromGitHubJson(result.html);
        signal = normalizeGitHubSignal(result.source, ghData, result.fetchedAt);
      } else if (result.source.type === 'pricing') {
        const content = extractFromHtml(result.html, result.source);
        signal = normalizePricingSignal(result.source, content, result.fetchedAt);
      } else {
        const content = extractFromHtml(result.html, result.source);
        signal = normalizeDocsSignal(result.source, content, result.fetchedAt);
      }

      allSignals.push(signal);
    } catch (e) {
      errors.push({
        source_id: result.source.id,
        error: e instanceof Error ? e.message : 'Extraction failed',
      });
    }
  }

  if (allSignals.length > 0) {
    upsertMany(allSignals);
  }

  logRefresh(sources.length, results.filter((r) => r.ok).length, sources.length - results.filter((r) => r.ok).length, allSignals.length);

  return {
    total_sources: sources.length,
    successful: results.filter((r) => r.ok).length,
    failed: sources.length - results.filter((r) => r.ok).length,
    signals_stored: allSignals.length,
    refreshed_at: refreshedAt,
    errors,
  };
}
