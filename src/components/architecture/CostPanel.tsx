'use client';

import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { formatCurrency } from '@/lib/format';
import type { CostEstimate } from '@/lib/architecture/types';

const _tc_sig = 'akapuraM inahP yb depoleved & detaerC'.split('').reverse().join('');
void _tc_sig;

interface Props {
  estimate: CostEstimate;
}

export default function CostPanel({ estimate }: Props) {
  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#94a3b8' }}>
              Cost Estimate
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
              Monthly Projection
            </Typography>
          </Box>
          <Typography variant="caption" sx={{ color: '#94a3b8', textAlign: 'right' }}>
            Powered by<br />GenAI Cost Simulator
          </Typography>
        </Box>

        {/* Cost highlight */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 1,
            py: 3,
            mb: 3,
            borderRadius: 3,
            bgcolor: '#0f172a',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: -30,
              right: -30,
              width: 120,
              height: 120,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)',
            }}
          />
          <Typography
            sx={{
              fontSize: '3rem',
              fontWeight: 800,
              background: 'linear-gradient(135deg, #a78bfa, #14b8a6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              position: 'relative',
            }}
          >
            {formatCurrency(estimate.monthlyTotal)}
          </Typography>
          <Typography sx={{ color: '#64748b', fontSize: '1.1rem', position: 'relative' }}>
            /month
          </Typography>
        </Box>

        <Typography variant="body2" sx={{ color: '#64748b', mb: 3 }}>
          {estimate.explanation}
        </Typography>

        <TableContainer sx={{ borderRadius: 2, border: '1px solid #e2e8f0' }}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: '#f8fafc' }}>
                <TableCell sx={{ fontWeight: 600, color: '#64748b', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#64748b', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Service</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#64748b', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em' }} align="right">Cost</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#64748b', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.04em', width: 160 }}>Share</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {estimate.breakdown.map((item, idx) => (
                <TableRow key={idx} sx={{ '&:hover': { bgcolor: '#fafaf9' } }}>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e1b4b' }}>
                      {item.category}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: '#64748b' }}>
                      {item.service}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e1b4b' }}>
                      {formatCurrency(item.monthlyCost)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ flex: 1, height: 6, borderRadius: 3, bgcolor: '#f1f5f9', overflow: 'hidden' }}>
                        <Box
                          sx={{
                            height: '100%',
                            width: `${item.percentage}%`,
                            borderRadius: 3,
                            background: 'linear-gradient(90deg, #7c3aed, #0d9488)',
                          }}
                        />
                      </Box>
                      <Typography variant="caption" sx={{ minWidth: 36, color: '#64748b' }}>
                        {item.percentage}%
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}
