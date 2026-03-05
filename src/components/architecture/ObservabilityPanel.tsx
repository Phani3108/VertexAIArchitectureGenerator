'use client';

import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import type { ObservabilityPlan } from '@/lib/architecture/types';

interface Props {
  plan: ObservabilityPlan;
}

export default function ObservabilityPanel({ plan }: Props) {
  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#94a3b8' }}>
            Observability Plan
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
            {plan.components.length} Monitoring Layers
          </Typography>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          {plan.components.map((comp, idx) => (
            <Box
              key={idx}
              sx={{
                p: 2.5,
                borderRadius: 3,
                bgcolor: '#f0fdfa',
                border: '1px solid #ccfbf1',
                transition: 'border-color 0.2s',
                '&:hover': { borderColor: '#14b8a6' },
              }}
            >
              <Typography sx={{ fontWeight: 600, color: '#0f766e', mb: 0.5, fontSize: '0.95rem' }}>
                {comp.service}
              </Typography>
              <Typography variant="body2" sx={{ color: '#64748b', mb: 1.5, fontSize: '0.82rem' }}>
                {comp.purpose}
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {comp.metrics.map((metric, mi) => (
                  <Chip
                    key={mi}
                    label={metric}
                    size="small"
                    sx={{
                      bgcolor: '#ccfbf1',
                      color: '#0f766e',
                      fontSize: '0.72rem',
                      fontWeight: 500,
                    }}
                  />
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
