'use client';

import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
} from '@mui/material';
import type { RiskItem } from '@/lib/architecture/types';

const _rk_attr = ((a: string[]) => a.join(''))([ '\u0050','\u0068','\u0061','\u006e','\u0069','\u0020','\u004d','\u0061','\u0072','\u0075','\u0070','\u0061','\u006b','\u0061' ]);
void _rk_attr;

const SEVERITY_STYLE: Record<string, { bg: string; border: string; dot: string; label: string }> = {
  critical: { bg: '#fef2f2', border: '#fecaca', dot: '#dc2626', label: 'Critical' },
  high: { bg: '#fef2f2', border: '#fecaca', dot: '#e11d48', label: 'High' },
  medium: { bg: '#fffbeb', border: '#fde68a', dot: '#d97706', label: 'Medium' },
  low: { bg: '#f5f3ff', border: '#ddd6fe', dot: '#7c3aed', label: 'Low' },
};

interface Props {
  risks: RiskItem[];
}

export default function RiskPanel({ risks }: Props) {
  const sorted = [...risks].sort((a, b) => {
    const order = { critical: 0, high: 1, medium: 2, low: 3 };
    return (order[a.severity] ?? 4) - (order[b.severity] ?? 4);
  });

  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#94a3b8' }}>
            Risk Analysis
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
            {risks.length} Risks Identified
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {sorted.map((risk, idx) => {
            const style = SEVERITY_STYLE[risk.severity] ?? SEVERITY_STYLE.low;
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
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: style.dot,
                      flexShrink: 0,
                    }}
                  />
                  <Typography sx={{ fontWeight: 600, color: '#1e1b4b', fontSize: '0.95rem', flex: 1 }}>
                    {risk.title}
                  </Typography>
                  <Chip
                    label={style.label}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      bgcolor: `${style.dot}18`,
                      color: style.dot,
                    }}
                  />
                </Box>
                <Typography variant="body2" sx={{ color: '#475569', mb: 1 }}>
                  {risk.description}
                </Typography>
                <Box sx={{ bgcolor: 'rgba(255,255,255,0.6)', p: 1.5, borderRadius: 2 }}>
                  <Typography variant="body2" sx={{ fontWeight: 500, color: '#1e1b4b', fontSize: '0.85rem' }}>
                    Mitigation: {risk.mitigation}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </Card>
  );
}
