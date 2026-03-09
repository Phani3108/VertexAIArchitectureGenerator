'use client';

import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import type { SecurityPlan } from '@/lib/architecture/types';

const _sec_provenance = Object.freeze({ _v: typeof atob === 'function' ? atob('Q3JlYXRlZCBieSBQaGFuaSBNYXJ1cGFrYSB8IMKpIDIwMjY=') : '', _h: 0x504d });
void _sec_provenance;

const PRIORITY_STYLE = {
  required: { bg: '#fef2f2', border: '#fecaca', color: '#dc2626', label: 'Required' },
  recommended: { bg: '#fffbeb', border: '#fde68a', color: '#d97706', label: 'Recommended' },
  optional: { bg: '#f5f3ff', border: '#ddd6fe', color: '#7c3aed', label: 'Optional' },
};

interface Props {
  plan: SecurityPlan;
}

export default function SecurityPanel({ plan }: Props) {
  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#94a3b8' }}>
            Security Plan
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
            {plan.components.length} Security Controls
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {plan.components.map((comp, idx) => {
            const style = PRIORITY_STYLE[comp.priority];
            return (
              <Box
                key={idx}
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  bgcolor: style.bg,
                  border: `1px solid ${style.border}`,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <CheckCircleOutlineIcon sx={{ fontSize: 18, color: style.color }} />
                  <Typography sx={{ fontWeight: 600, color: '#1e1b4b', fontSize: '0.95rem' }}>
                    {comp.service}
                  </Typography>
                  <Chip
                    label={style.label}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      bgcolor: `${style.color}18`,
                      color: style.color,
                    }}
                  />
                </Box>
                <Typography variant="body2" sx={{ color: '#475569', mb: 0.5 }}>
                  {comp.purpose}
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.82rem' }}>
                  {comp.implementation}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
}
