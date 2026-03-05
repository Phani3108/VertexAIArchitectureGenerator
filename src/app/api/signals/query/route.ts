import { NextRequest, NextResponse } from 'next/server';
import { querySignals, getLastRefreshTime, getSignalCount } from '@/lib/signals/store';
import type { SignalType } from '@/lib/signals/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as {
      tags: string[];
      types?: SignalType[];
      limit?: number;
    };

    if (!body.tags || !Array.isArray(body.tags) || body.tags.length === 0) {
      return NextResponse.json(
        { error: 'Missing required field: tags (string[])' },
        { status: 400 },
      );
    }

    const signals = querySignals(body.tags, body.types, body.limit ?? 5);
    const lastRefreshed = getLastRefreshTime();
    const totalSignals = getSignalCount();

    const sourcesUsed = [...new Set(signals.map((s) => {
      if (s.type === 'docs') return 'Official docs';
      if (s.type === 'pricing') return 'Pricing pages';
      return 'GitHub public signals';
    }))];

    return NextResponse.json({
      signals,
      freshness: {
        last_refreshed: lastRefreshed ?? 'Never',
        sources_used: sourcesUsed,
        total_signals: totalSignals,
      },
      disclaimer: 'Signals inform rationale; architecture remains template-driven.',
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Query failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
