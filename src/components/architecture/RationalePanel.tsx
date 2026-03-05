'use client';

import {
  Card,
  CardContent,
  Typography,
  Box,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import type { PlatformRationale } from '@/lib/architecture/types';

interface Props {
  rationale: PlatformRationale;
}

export default function RationalePanel({ rationale }: Props) {
  const scoreColor = rationale.score >= 80 ? '#0d9488' : rationale.score >= 60 ? '#d97706' : '#e11d48';
  const circumference = 2 * Math.PI * 52;
  const offset = circumference - (rationale.score / 100) * circumference;

  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#94a3b8' }}>
              Platform Rationale
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
              Why Vertex AI
            </Typography>
          </Box>
          <Typography variant="caption" sx={{ color: '#94a3b8', textAlign: 'right' }}>
            Powered by<br />AI Platform Decision Engine
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 4, flexDirection: { xs: 'column', md: 'row' }, mb: 3 }}>
          {/* Score Ring */}
          <Box sx={{ textAlign: 'center', flexShrink: 0 }}>
            <Box sx={{ position: 'relative', width: 120, height: 120, mx: 'auto' }}>
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="52" fill="none" stroke="#e2e8f0" strokeWidth="8" />
                <circle
                  cx="60" cy="60" r="52" fill="none"
                  stroke={scoreColor}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  transform="rotate(-90 60 60)"
                  style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                />
              </svg>
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Typography sx={{ fontSize: '2rem', fontWeight: 800, color: scoreColor }}>
                  {rationale.score}
                </Typography>
                <Typography variant="caption" sx={{ color: '#94a3b8', mt: -0.5 }}>
                  / 100
                </Typography>
              </Box>
            </Box>
            <Typography variant="caption" sx={{ mt: 1, display: 'block', color: '#64748b' }}>
              Platform Fit Score
            </Typography>
          </Box>

          <Box sx={{ flex: 1 }}>
            <Typography variant="body2" sx={{ color: '#475569', mb: 2, lineHeight: 1.7 }}>
              {rationale.explanation}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          <Box sx={{ p: 2.5, borderRadius: 3, bgcolor: '#f0fdfa', border: '1px solid #ccfbf1' }}>
            <Typography sx={{ fontWeight: 600, color: '#0f766e', mb: 1.5, fontSize: '0.88rem' }}>
              Strengths
            </Typography>
            {rationale.strengths.map((s, i) => (
              <Box key={i} sx={{ display: 'flex', gap: 1, mb: 1 }}>
                <AddIcon sx={{ fontSize: 16, color: '#0d9488', mt: 0.3, flexShrink: 0 }} />
                <Typography variant="body2" sx={{ color: '#1e1b4b' }}>{s}</Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ p: 2.5, borderRadius: 3, bgcolor: '#fffbeb', border: '1px solid #fde68a' }}>
            <Typography sx={{ fontWeight: 600, color: '#92400e', mb: 1.5, fontSize: '0.88rem' }}>
              Considerations
            </Typography>
            {rationale.considerations.map((c, i) => (
              <Box key={i} sx={{ display: 'flex', gap: 1, mb: 1 }}>
                <PriorityHighIcon sx={{ fontSize: 16, color: '#d97706', mt: 0.3, flexShrink: 0 }} />
                <Typography variant="body2" sx={{ color: '#1e1b4b' }}>{c}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
