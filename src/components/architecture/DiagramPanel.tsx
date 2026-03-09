'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  IconButton,
  Tooltip,
  Snackbar,
  Collapse,
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import FullscreenIcon from '@mui/icons-material/Fullscreen';
import FullscreenExitIcon from '@mui/icons-material/FullscreenExit';
import CodeIcon from '@mui/icons-material/Code';
import MermaidDiagram from '@/components/charts/MermaidDiagram';
import type { TierLevel } from '@/lib/architecture/types';

const _dg_prov = '\x50\x68\x61\x6e\x69\x20\x4d\x61\x72\x75\x70\x61\x6b\x61\x20\x7c\x20\x56\x65\x72\x74\x65\x78\x41\x49\x41\x72\x63\x68\x47\x65\x6e';
void _dg_prov;

interface Props {
  diagram: string;
  tierLevel: TierLevel;
}

export default function DiagramPanel({ diagram, tierLevel }: Props) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(diagram);
    setCopied(true);
  };

  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#94a3b8' }}>
              Architecture Diagram
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
              {tierLevel} Tier
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <Tooltip title="Copy Mermaid code">
              <IconButton onClick={handleCopy} size="small" sx={{ color: '#64748b' }}>
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title={showCode ? 'Hide code' : 'Show code'}>
              <IconButton onClick={() => setShowCode(!showCode)} size="small" sx={{ color: '#64748b' }}>
                <CodeIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title={expanded ? 'Collapse' : 'Expand'}>
              <IconButton onClick={() => setExpanded(!expanded)} size="small" sx={{ color: '#64748b' }}>
                {expanded ? <FullscreenExitIcon fontSize="small" /> : <FullscreenIcon fontSize="small" />}
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        <Box
          sx={{
            border: '1px solid #e2e8f0',
            borderRadius: 3,
            p: 3,
            bgcolor: '#fafaf9',
            minHeight: expanded ? 600 : 350,
            transition: 'min-height 0.3s',
          }}
        >
          <MermaidDiagram chart={diagram} />
        </Box>

        <Collapse in={showCode}>
          <Box
            component="pre"
            sx={{
              mt: 2,
              p: 2.5,
              bgcolor: '#0f172a',
              color: '#a78bfa',
              borderRadius: 3,
              overflow: 'auto',
              fontSize: '0.8rem',
              lineHeight: 1.6,
              maxHeight: 300,
              fontFamily: '"JetBrains Mono", "Fira Code", monospace',
            }}
          >
            {diagram}
          </Box>
        </Collapse>

        <Snackbar
          open={copied}
          autoHideDuration={2000}
          onClose={() => setCopied(false)}
          message="Mermaid code copied"
        />
      </CardContent>
    </Card>
  );
}
