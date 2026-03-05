'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Snackbar,
} from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import SchemaOutlinedIcon from '@mui/icons-material/SchemaOutlined';
import ListAltOutlinedIcon from '@mui/icons-material/ListAltOutlined';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import type { ArchitectureResult } from '@/lib/architecture/types';
import { formatCurrency } from '@/lib/format';

interface Props {
  result: ArchitectureResult;
}

const EXPORTS = [
  { key: 'brief', icon: <DescriptionOutlinedIcon />, label: 'Executive Summary', ext: '.txt', color: '#7c3aed' },
  { key: 'diagram', icon: <SchemaOutlinedIcon />, label: 'Architecture Diagram', ext: '.mmd', color: '#0d9488' },
  { key: 'blueprint', icon: <ListAltOutlinedIcon />, label: 'Blueprint', ext: '.md', color: '#6366f1' },
  { key: 'cost', icon: <TableChartOutlinedIcon />, label: 'Cost Estimate', ext: '.csv', color: '#d97706' },
];

export default function ExportPanel({ result }: Props) {
  const [copied, setCopied] = useState(false);

  const buildExecBrief = (): string => {
    const lines = [
      '═══════════════════════════════════════════════════',
      '  Vertex AI Architecture — Executive Summary',
      '═══════════════════════════════════════════════════',
      '',
      `  Use Case:        ${result.useCaseName}`,
      `  Tier:            ${result.selectedTier}`,
      `  Scale:           ${result.input.scale}`,
      `  Security:        ${result.input.securityLevel}`,
      `  Latency:         ${result.input.latencyRequirement}`,
      '',
      '  ─────────────────────────────────────────────────',
      '',
      '  SUMMARY',
      '',
      `  ${result.executiveSummary}`,
      '',
      '  ─────────────────────────────────────────────────',
      '',
      '  SERVICE STACK',
      '',
      ...result.tiers
        .find((t) => t.tier === result.selectedTier)!
        .services.map((s) => `    • [${s.category}] ${s.service} — ${s.purpose}`),
      '',
      '  ─────────────────────────────────────────────────',
      '',
      '  IMPLEMENTATION BLUEPRINT',
      '',
      ...result.blueprint.map((s) => `    ${s.step}. ${s.title} (${s.estimatedDays})`),
      '',
      '  ─────────────────────────────────────────────────',
      '',
      '  COST ESTIMATE',
      '',
      `    Total: ${formatCurrency(result.costEstimate.monthlyTotal)}/month`,
      '',
      ...result.costEstimate.breakdown.map(
        (b) => `    • ${b.category}: ${formatCurrency(b.monthlyCost)} (${b.percentage}%)`,
      ),
      '',
      '  ─────────────────────────────────────────────────',
      '',
      '  PLATFORM RATIONALE',
      '',
      `    Score: ${result.platformRationale.score}/100`,
      '',
      '    Strengths:',
      ...result.platformRationale.strengths.map((s) => `      • ${s}`),
      '',
      '  ─────────────────────────────────────────────────',
      '',
      '  SECURITY PLAN',
      '',
      ...result.securityPlan.components.map(
        (c) => `    • [${c.priority}] ${c.service}: ${c.purpose}`,
      ),
      '',
      '  ─────────────────────────────────────────────────',
      '',
      '  RISKS',
      '',
      ...result.risks.map((r) => `    • [${r.severity.toUpperCase()}] ${r.title}: ${r.description}`),
      '',
      '═══════════════════════════════════════════════════',
    ];
    return lines.join('\n');
  };

  const download = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExport = (key: string) => {
    const slug = result.input.useCaseId;
    const tier = result.selectedTier.toLowerCase();

    switch (key) {
      case 'brief':
        download(buildExecBrief(), `vertex-architecture-${slug}-${tier}.txt`, 'text/plain');
        break;
      case 'diagram':
        download(result.mermaidDiagram, `architecture-diagram-${slug}.mmd`, 'text/plain');
        break;
      case 'blueprint': {
        const md = result.blueprint.map(
          (s) => `## Step ${s.step}: ${s.title}\n\n${s.description}\n\n**Services:** ${s.services.join(', ')}\n**Estimated:** ${s.estimatedDays}\n`,
        );
        download(`# Implementation Blueprint: ${result.useCaseName}\n\n**Tier:** ${result.selectedTier}\n\n${md.join('\n---\n\n')}`, `blueprint-${slug}-${tier}.md`, 'text/markdown');
        break;
      }
      case 'cost': {
        const header = 'Category,Service,Monthly Cost,Percentage\n';
        const rows = result.costEstimate.breakdown.map((b) => `"${b.category}","${b.service}",${b.monthlyCost},${b.percentage}`).join('\n');
        download(header + rows + `\n\n"Total","",${result.costEstimate.monthlyTotal},100`, `cost-estimate-${slug}.csv`, 'text/csv');
        break;
      }
    }
  };

  const handleCopyBrief = async () => {
    await navigator.clipboard.writeText(buildExecBrief());
    setCopied(true);
  };

  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ color: '#94a3b8' }}>
            Export Pack
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
            Download & Share
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1fr 1fr' },
            gap: 1.5,
          }}
        >
          {EXPORTS.map((exp) => (
            <Box
              key={exp.key}
              onClick={() => handleExport(exp.key)}
              sx={{
                p: 2.5,
                borderRadius: 3,
                border: '1px solid #e2e8f0',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all 0.2s',
                '&:hover': {
                  borderColor: exp.color,
                  bgcolor: `${exp.color}08`,
                  transform: 'translateY(-2px)',
                  boxShadow: `0 8px 24px -4px ${exp.color}15`,
                },
              }}
            >
              <Box
                sx={{
                  mx: 'auto',
                  mb: 1.5,
                  width: 44,
                  height: 44,
                  borderRadius: '12px',
                  bgcolor: `${exp.color}12`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  '& .MuiSvgIcon-root': { fontSize: 22, color: exp.color },
                }}
              >
                {exp.icon}
              </Box>
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#1e1b4b', mb: 0.3 }}>
                {exp.label}
              </Typography>
              <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                {exp.ext}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Button
            variant="contained"
            startIcon={<ContentCopyIcon />}
            onClick={handleCopyBrief}
            sx={{
              background: 'linear-gradient(135deg, #7c3aed, #0d9488)',
              '&:hover': {
                background: 'linear-gradient(135deg, #6d28d9, #0f766e)',
                boxShadow: '0 0 24px rgba(124,58,237,0.3)',
              },
            }}
          >
            Copy Full Brief to Clipboard
          </Button>
        </Box>

        <Snackbar
          open={copied}
          autoHideDuration={2000}
          onClose={() => setCopied(false)}
          message="Executive brief copied to clipboard"
        />
      </CardContent>
    </Card>
  );
}
