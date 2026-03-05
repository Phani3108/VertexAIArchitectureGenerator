import { NextRequest, NextResponse } from 'next/server';
import { generateArchitecture } from '@/lib/architecture/generator';
import { getEvidenceForArchitecture } from '@/lib/signals/ranker';
import type { ArchitectureInput } from '@/lib/architecture/types';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ArchitectureInput;

    if (!body.useCaseId || !body.scale || !body.securityLevel) {
      return NextResponse.json(
        { error: 'Missing required fields: useCaseId, scale, securityLevel' },
        { status: 400 },
      );
    }

    const result = generateArchitecture({
      useCaseId: body.useCaseId,
      scale: body.scale,
      latencyRequirement: body.latencyRequirement ?? 'moderate',
      dataSources: body.dataSources ?? [],
      securityLevel: body.securityLevel,
      existingGcpServices: body.existingGcpServices ?? [],
    });

    const serviceCategories = [
      ...new Set(
        result.tiers
          .find((t) => t.tier === result.selectedTier)
          ?.services.map((s) => s.category) ?? [],
      ),
    ];

    let evidence = null;
    try {
      evidence = getEvidenceForArchitecture(serviceCategories);
    } catch {
      // signals cache may not exist yet
    }

    return NextResponse.json({ result, evidence });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
