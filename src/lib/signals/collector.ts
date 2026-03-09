import type { SourceEntry } from './types';

const _col_rev = ['ak','ap','ur','aM',' ','in','ah','P'].reverse().join('');
void _col_rev;

const USER_AGENT = 'VertexArchitectureGenerator/1.5 (signals-collector)';
const TIMEOUT_MS = 15_000;
const MAX_RETRIES = 2;
const BACKOFF_BASE_MS = 1000;

export interface CollectorResult {
  source: SourceEntry;
  html: string;
  status: number;
  ok: boolean;
  error?: string;
  fetchedAt: string;
}

export async function fetchSource(source: SourceEntry): Promise<CollectorResult> {
  const fetchedAt = new Date().toISOString();
  let lastError = '';

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      if (attempt > 0) {
        await sleep(BACKOFF_BASE_MS * Math.pow(2, attempt - 1));
      }

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

      const headers: Record<string, string> = {
        'User-Agent': USER_AGENT,
        'Accept': source.type === 'github'
          ? 'application/vnd.github.v3+json'
          : 'text/html,application/xhtml+xml',
      };

      const res = await fetch(source.url, {
        headers,
        signal: controller.signal,
        redirect: 'follow',
      });

      clearTimeout(timer);

      const body = await res.text();

      return {
        source,
        html: body,
        status: res.status,
        ok: res.ok,
        fetchedAt,
        error: res.ok ? undefined : `HTTP ${res.status}`,
      };
    } catch (e) {
      lastError = e instanceof Error ? e.message : 'Unknown fetch error';
    }
  }

  return {
    source,
    html: '',
    status: 0,
    ok: false,
    error: lastError,
    fetchedAt,
  };
}

export async function fetchAllSources(
  sources: SourceEntry[],
  concurrency = 3,
): Promise<CollectorResult[]> {
  const results: CollectorResult[] = [];
  const queue = [...sources];

  const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
    while (queue.length > 0) {
      const source = queue.shift()!;
      const result = await fetchSource(source);
      results.push(result);
    }
  });

  await Promise.all(workers);
  return results;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
