'use client';

import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import type { ArchitectureStack, TierLevel } from '@/lib/architecture/types';

const TIER_CONFIG: Record<TierLevel, { color: string; bg: string; description: string }> = {
  MVP: {
    color: '#0d9488',
    bg: '#f0fdfa',
    description: 'Rapid prototyping with serverless components. Optimized for speed-to-market.',
  },
  Production: {
    color: '#7c3aed',
    bg: '#f5f3ff',
    description: 'Production-ready with event-driven patterns, monitoring, and API management.',
  },
  Enterprise: {
    color: '#d97706',
    bg: '#fffbeb',
    description: 'Regulated enterprise with full security perimeter, compliance, and eval loops.',
  },
};

interface Props {
  tiers: ArchitectureStack[];
  selectedTier: TierLevel;
  onTierChange: (tier: TierLevel) => void;
}

export default function TierSelector({ tiers, selectedTier, onTierChange }: Props) {
  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="subtitle2" sx={{ color: '#94a3b8', mb: 2 }}>
          Architecture Tier
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' },
            gap: 1.5,
            mb: 2.5,
          }}
        >
          {tiers.map((t) => {
            const config = TIER_CONFIG[t.tier];
            const isSelected = selectedTier === t.tier;
            return (
              <Box
                key={t.tier}
                onClick={() => onTierChange(t.tier)}
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  cursor: 'pointer',
                  border: isSelected ? `2px solid ${config.color}` : '2px solid transparent',
                  bgcolor: isSelected ? config.bg : '#f8fafc',
                  transition: 'all 0.2s',
                  '&:hover': {
                    bgcolor: config.bg,
                    borderColor: isSelected ? config.color : `${config.color}40`,
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', color: isSelected ? config.color : '#1e1b4b' }}>
                    {t.tier}
                  </Typography>
                  <Chip
                    label={`${t.totalServiceCount}`}
                    size="small"
                    sx={{
                      height: 22,
                      minWidth: 32,
                      bgcolor: isSelected ? config.color : '#e2e8f0',
                      color: isSelected ? 'white' : '#64748b',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                    }}
                  />
                </Box>
                <Typography variant="caption" sx={{ color: '#64748b', lineHeight: 1.4 }}>
                  {config.description}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
}
