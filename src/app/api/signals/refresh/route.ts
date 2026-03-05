import { NextRequest, NextResponse } from 'next/server';
import { refreshAllSignals, refreshByType } from '@/lib/signals/refresh';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({})) as { type?: string };

    let result;
    if (body.type && ['docs', 'pricing', 'github'].includes(body.type)) {
      result = await refreshByType(body.type as 'docs' | 'pricing' | 'github');
    } else {
      result = await refreshAllSignals();
    }

    return NextResponse.json({ result });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Refresh failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
