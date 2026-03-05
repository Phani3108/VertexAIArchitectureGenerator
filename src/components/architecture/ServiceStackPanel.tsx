'use client';

import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import type { ArchitectureStack, TierLevel } from '@/lib/architecture/types';

const CATEGORY_COLORS: Record<string, string> = {
  Compute: '#7c3aed',
  LLM: '#0d9488',
  Embeddings: '#0d9488',
  'Vector DB': '#d97706',
  Storage: '#64748b',
  Analytics: '#e11d48',
  Eventing: '#6366f1',
  'API Management': '#6366f1',
  Orchestration: '#d97706',
  Security: '#e11d48',
  Observability: '#0d9488',
  Evaluation: '#7c3aed',
};

interface Props {
  tiers: ArchitectureStack[];
  selectedTier: TierLevel;
}

export default function ServiceStackPanel({ tiers, selectedTier }: Props) {
  const tier = tiers.find((t) => t.tier === selectedTier);
  if (!tier) return null;

  const grouped = tier.services.reduce(
    (acc, svc) => {
      if (!acc[svc.category]) acc[svc.category] = [];
      acc[svc.category].push(svc);
      return acc;
    },
    {} as Record<string, typeof tier.services>,
  );

  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#94a3b8' }}>
              Service Stack
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
              {tier.totalServiceCount} GCP Services
            </Typography>
          </Box>
        </Box>

        <TableContainer sx={{ borderRadius: 2, border: '1px solid #e2e8f0' }}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: '#f8fafc' }}>
                <TableCell sx={{ fontWeight: 600, color: '#64748b', fontSize: '0.78rem', letterSpacing: '0.04em', textTransform: 'uppercase', width: 130 }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#64748b', fontSize: '0.78rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Service</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#64748b', fontSize: '0.78rem', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Purpose</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Object.entries(grouped).map(([category, services]) =>
                services.map((svc, idx) => (
                  <TableRow key={`${category}-${idx}`} sx={{ '&:hover': { bgcolor: '#fafaf9' } }}>
                    {idx === 0 && (
                      <TableCell
                        rowSpan={services.length}
                        sx={{ verticalAlign: 'top', borderRight: '1px solid #f1f5f9', pt: 1.5 }}
                      >
                        <Chip
                          label={category}
                          size="small"
                          sx={{
                            bgcolor: `${CATEGORY_COLORS[category] ?? '#64748b'}14`,
                            color: CATEGORY_COLORS[category] ?? '#64748b',
                            fontWeight: 600,
                            fontSize: '0.72rem',
                            border: `1px solid ${CATEGORY_COLORS[category] ?? '#64748b'}30`,
                          }}
                        />
                      </TableCell>
                    )}
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e1b4b' }}>
                        {svc.service}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: '#64748b' }}>
                        {svc.purpose}
                      </Typography>
                    </TableCell>
                  </TableRow>
                )),
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}
