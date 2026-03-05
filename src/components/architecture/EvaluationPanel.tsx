'use client';

import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import type { EvaluationLoop, EvaluationStep } from '@/lib/architecture/types';

const SECTION_CONFIG = {
  offline: { label: 'Offline Evaluation', color: '#6366f1', bg: '#eef2ff', border: '#c7d2fe', description: 'Pre-deployment quality gates' },
  online: { label: 'Online Monitoring', color: '#0d9488', bg: '#f0fdfa', border: '#ccfbf1', description: 'Production quality tracking' },
  feedback: { label: 'Feedback Loop', color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe', description: 'Continuous improvement' },
};

interface Props {
  loop: EvaluationLoop;
}

export default function EvaluationPanel({ loop }: Props) {
  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#94a3b8' }}>
            Evaluation Loop
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
            Quality Assurance Pipeline
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
            gap: 2,
          }}
        >
          {(Object.entries(SECTION_CONFIG) as Array<[keyof typeof SECTION_CONFIG, typeof SECTION_CONFIG.offline]>).map(
            ([key, config]) => {
              const steps = loop[key] as EvaluationStep[];
              return (
                <Box
                  key={key}
                  sx={{
                    border: `1px solid ${config.border}`,
                    borderRadius: 3,
                    p: 2.5,
                    bgcolor: config.bg,
                  }}
                >
                  <Typography sx={{ fontWeight: 700, color: config.color, mb: 0.5, fontSize: '0.95rem' }}>
                    {config.label}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748b', display: 'block', mb: 2 }}>
                    {config.description}
                  </Typography>

                  {steps.map((step, idx) => (
                    <Box key={idx} sx={{ mb: 2, '&:last-child': { mb: 0 } }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e1b4b', mb: 0.5 }}>
                        {step.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.82rem', mb: 0.5 }}>
                        {step.description}
                      </Typography>
                      <Chip
                        label={step.service}
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: '0.68rem', borderColor: config.color, color: config.color }}
                      />
                    </Box>
                  ))}
                </Box>
              );
            },
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
