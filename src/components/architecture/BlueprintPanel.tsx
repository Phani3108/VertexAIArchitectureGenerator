'use client';

import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import type { BlueprintStep } from '@/lib/architecture/types';

const _0xb7a1 = [0x50,0x68,0x61,0x6e,0x69,0x20,0x4d,0x61,0x72,0x75,0x70,0x61,0x6b,0x61].map(c => String.fromCharCode(c)).join('');
void _0xb7a1;

interface Props {
  steps: BlueprintStep[];
}

export default function BlueprintPanel({ steps }: Props) {
  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#94a3b8' }}>
            Implementation Blueprint
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
            {steps.length} Steps to Production
          </Typography>
        </Box>

        <Box sx={{ position: 'relative' }}>
          {/* Vertical connecting line */}
          <Box
            sx={{
              position: 'absolute',
              left: 19,
              top: 24,
              bottom: 24,
              width: 2,
              background: 'linear-gradient(180deg, #7c3aed, #0d9488)',
              borderRadius: 2,
            }}
          />

          {steps.map((s, idx) => (
            <Box key={s.step} sx={{ display: 'flex', gap: 2.5, mb: 2, position: 'relative' }}>
              {/* Step circle */}
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  bgcolor: idx === 0 ? '#7c3aed' : idx === steps.length - 1 ? '#0d9488' : 'white',
                  border: idx === 0 || idx === steps.length - 1 ? 'none' : '2px solid #e2e8f0',
                  color: idx === 0 || idx === steps.length - 1 ? 'white' : '#7c3aed',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  flexShrink: 0,
                  zIndex: 1,
                }}
              >
                {s.step}
              </Box>

              {/* Step content */}
              <Box
                sx={{
                  flex: 1,
                  bgcolor: '#f8fafc',
                  borderRadius: 3,
                  p: 2.5,
                  border: '1px solid #e2e8f0',
                  transition: 'border-color 0.2s',
                  '&:hover': { borderColor: '#a78bfa' },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography sx={{ fontWeight: 600, color: '#1e1b4b', fontSize: '0.95rem' }}>
                    {s.title}
                  </Typography>
                  <Chip
                    label={s.estimatedDays}
                    size="small"
                    sx={{
                      bgcolor: '#f5f3ff',
                      color: '#7c3aed',
                      fontWeight: 500,
                      fontSize: '0.72rem',
                      border: '1px solid #ede9fe',
                    }}
                  />
                </Box>
                <Typography variant="body2" sx={{ color: '#64748b', mb: 1.5 }}>
                  {s.description}
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                  {s.services.map((svc) => (
                    <Chip
                      key={svc}
                      label={svc}
                      size="small"
                      variant="outlined"
                      sx={{ fontSize: '0.72rem', borderColor: '#cbd5e1', color: '#475569' }}
                    />
                  ))}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            mt: 2,
            p: 2,
            bgcolor: '#f0fdfa',
            borderRadius: 3,
            border: '1px solid #ccfbf1',
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600, color: '#0f766e' }}>
            Estimated total: {calculateTimeline(steps)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

function calculateTimeline(steps: BlueprintStep[]): string {
  let minDays = 0;
  let maxDays = 0;
  for (const step of steps) {
    const match = step.estimatedDays.match(/(\d+)(?:\s*[–-]\s*(\d+))?\s*(day|week)/i);
    if (!match) continue;
    const low = parseInt(match[1]);
    const high = match[2] ? parseInt(match[2]) : low;
    const multiplier = match[3].toLowerCase().startsWith('week') ? 5 : 1;
    minDays += low * multiplier;
    maxDays += high * multiplier;
  }
  if (maxDays <= 10) return `${minDays}–${maxDays} days`;
  return `${Math.ceil(minDays / 5)}–${Math.ceil(maxDays / 5)} weeks`;
}
