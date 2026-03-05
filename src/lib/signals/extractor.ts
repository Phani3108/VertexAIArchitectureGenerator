import type { SourceEntry, ExtractRules } from './types';

export interface ExtractedContent {
  title: string;
  headings: string[];
  paragraphs: string[];
  tables: string[][];
  fullText: string;
}

export function extractFromHtml(
  html: string,
  source: SourceEntry,
): ExtractedContent {
  const rules = source.extract_rules;
  const maxLen = rules.max_length ?? 3000;

  const title = extractTitle(html) || source.title;
  const cleaned = stripHtml(html);
  const headings = extractHeadings(html, rules);
  const paragraphs = extractParagraphs(html, rules);
  const tables = rules.table_extract ? extractTables(html) : [];

  let fullText = buildFullText(headings, paragraphs, tables);
  if (fullText.length > maxLen) {
    fullText = fullText.slice(0, maxLen) + '…';
  }

  if (!fullText.trim()) {
    fullText = cleaned.slice(0, maxLen);
  }

  return { title, headings, paragraphs, tables, fullText };
}

export function extractFromGitHubJson(json: string): {
  description: string;
  stars: number;
  forks: number;
  open_issues: number;
  pushed_at: string;
  updated_at: string;
  language: string;
  fullText: string;
} {
  try {
    const data = JSON.parse(json);
    const description = data.description ?? '';
    const stars = data.stargazers_count ?? 0;
    const forks = data.forks_count ?? 0;
    const open_issues = data.open_issues_count ?? 0;
    const pushed_at = data.pushed_at ?? '';
    const updated_at = data.updated_at ?? '';
    const language = data.language ?? '';

    const fullText = [
      `${data.full_name ?? data.name}: ${description}`,
      `Stars: ${stars.toLocaleString()} | Forks: ${forks.toLocaleString()} | Open Issues: ${open_issues.toLocaleString()}`,
      `Language: ${language}`,
      `Last pushed: ${pushed_at ? new Date(pushed_at).toLocaleDateString() : 'N/A'}`,
      data.topics?.length ? `Topics: ${data.topics.join(', ')}` : '',
      data.license?.name ? `License: ${data.license.name}` : '',
    ].filter(Boolean).join('\n');

    return { description, stars, forks, open_issues, pushed_at, updated_at, language, fullText };
  } catch {
    return {
      description: '', stars: 0, forks: 0, open_issues: 0,
      pushed_at: '', updated_at: '', language: '',
      fullText: 'Failed to parse GitHub API response',
    };
  }
}

function extractTitle(html: string): string {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? decodeEntities(match[1].trim()) : '';
}

function extractHeadings(html: string, rules: ExtractRules): string[] {
  const headings: string[] = [];
  const regex = /<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/gi;
  let match;

  while ((match = regex.exec(html)) !== null) {
    const text = stripTags(match[1]).trim();
    if (!text) continue;

    if (rules.heading_patterns?.length) {
      const matchesPattern = rules.heading_patterns.some((p) =>
        text.toLowerCase().includes(p.toLowerCase()),
      );
      if (matchesPattern) headings.push(text);
    } else {
      headings.push(text);
    }
  }

  return headings.slice(0, 20);
}

function extractParagraphs(html: string, rules: ExtractRules): string[] {
  const paragraphs: string[] = [];
  const regex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match;

  while ((match = regex.exec(html)) !== null) {
    const text = stripTags(match[1]).trim();
    if (text.length > 30) {
      paragraphs.push(text);
    }
  }

  const maxLen = rules.max_length ?? 3000;
  const result: string[] = [];
  let total = 0;

  for (const p of paragraphs) {
    if (total + p.length > maxLen) break;
    result.push(p);
    total += p.length;
  }

  return result;
}

function extractTables(html: string): string[][] {
  const tables: string[][] = [];
  const tableRegex = /<table[^>]*>([\s\S]*?)<\/table>/gi;
  let tableMatch;

  while ((tableMatch = tableRegex.exec(html)) !== null) {
    const rows: string[] = [];
    const rowRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
    let rowMatch;

    while ((rowMatch = rowRegex.exec(tableMatch[1])) !== null) {
      const cells: string[] = [];
      const cellRegex = /<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi;
      let cellMatch;

      while ((cellMatch = cellRegex.exec(rowMatch[1])) !== null) {
        cells.push(stripTags(cellMatch[1]).trim());
      }

      if (cells.length > 0) {
        rows.push(cells.join(' | '));
      }
    }

    if (rows.length > 0) tables.push(rows);
  }

  return tables.slice(0, 5);
}

function buildFullText(
  headings: string[],
  paragraphs: string[],
  tables: string[][],
): string {
  const parts: string[] = [];

  if (headings.length > 0) {
    parts.push('Key Topics: ' + headings.join(', '));
  }

  for (const p of paragraphs) {
    parts.push(p);
  }

  for (const table of tables) {
    parts.push('Table:\n' + table.join('\n'));
  }

  return parts.join('\n\n');
}

function stripTags(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}

function stripHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<nav[\s\S]*?<\/nav>/gi, '')
    .replace(/<footer[\s\S]*?<\/footer>/gi, '')
    .replace(/<header[\s\S]*?<\/header>/gi, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function decodeEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—');
}
