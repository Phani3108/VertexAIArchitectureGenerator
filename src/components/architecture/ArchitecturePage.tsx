'use client';

import { useState, useCallback, useMemo, useRef } from 'react';
import {
  Box,
  Typography,
  Button,
  Container,
  Alert,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined';
import SchemaOutlinedIcon from '@mui/icons-material/SchemaOutlined';
import ViewListOutlinedIcon from '@mui/icons-material/ViewListOutlined';
import ListAltOutlinedIcon from '@mui/icons-material/ListAltOutlined';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import MonitorHeartOutlinedIcon from '@mui/icons-material/MonitorHeartOutlined';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import PaidOutlinedIcon from '@mui/icons-material/PaidOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import type { ArchitectureInput, ArchitectureResult, TierLevel } from '@/lib/architecture/types';
import { generateArchitecture } from '@/lib/architecture/generator';
import ConfigurationPanel from './ConfigurationPanel';
import DiagramPanel from './DiagramPanel';
import ServiceStackPanel from './ServiceStackPanel';
import BlueprintPanel from './BlueprintPanel';
import SecurityPanel from './SecurityPanel';
import ObservabilityPanel from './ObservabilityPanel';
import EvaluationPanel from './EvaluationPanel';
import CostPanel from './CostPanel';
import RationalePanel from './RationalePanel';
import RiskPanel from './RiskPanel';
import ExportPanel from './ExportPanel';
import TierSelector from './TierSelector';
import SignalsPanel from './SignalsPanel';

const NAV_ITEMS = [
  { id: 'config', icon: <TuneOutlinedIcon />, label: 'Configure' },
  { id: 'diagram', icon: <SchemaOutlinedIcon />, label: 'Diagram' },
  { id: 'stack', icon: <ViewListOutlinedIcon />, label: 'Services' },
  { id: 'blueprint', icon: <ListAltOutlinedIcon />, label: 'Blueprint' },
  { id: 'security', icon: <SecurityOutlinedIcon />, label: 'Security' },
  { id: 'observability', icon: <MonitorHeartOutlinedIcon />, label: 'Observability' },
  { id: 'evaluation', icon: <ScienceOutlinedIcon />, label: 'Evaluation' },
  { id: 'cost', icon: <PaidOutlinedIcon />, label: 'Cost' },
  { id: 'rationale', icon: <VerifiedOutlinedIcon />, label: 'Rationale' },
  { id: 'risks', icon: <WarningAmberOutlinedIcon />, label: 'Risks' },
  { id: 'export', icon: <FileDownloadOutlinedIcon />, label: 'Export' },
];

export default function ArchitecturePage() {
  const router = useRouter();
  const [result, setResult] = useState<ArchitectureResult | null>(null);
  const [selectedTier, setSelectedTier] = useState<TierLevel>('Production');
  const [error, setError] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleGenerate = useCallback((input: ArchitectureInput) => {
    try {
      setError(null);
      const arch = generateArchitecture(input);
      setResult(arch);
      setSelectedTier(arch.selectedTier);
      setTimeout(() => {
        document.getElementById('diagram')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Generation failed');
    }
  }, []);

  const serviceCategories = useMemo(() => {
    if (!result) return [];
    const tier = result.tiers.find((t) => t.tier === selectedTier);
    if (!tier) return [];
    return [...new Set(tier.services.map((s) => s.category))];
  }, [result, selectedTier]);

  const handleTierChange = useCallback((tier: TierLevel) => {
    if (!result) return;
    setSelectedTier(tier);
    try {
      const updated = generateArchitecture({ ...result.input });
      setResult({ ...updated, selectedTier: tier });
    } catch {
      /* keep current */
    }
  }, [result]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fafaf9' }}>
      {/* — Dark Top Bar — */}
      <Box
        sx={{
          bgcolor: '#0f172a',
          px: { xs: 2, md: 4 },
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          position: 'sticky',
          top: 0,
          zIndex: 100,
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <IconButton
          onClick={() => router.push('/')}
          sx={{ color: '#94a3b8', '&:hover': { color: 'white', bgcolor: 'rgba(255,255,255,0.08)' } }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #7c3aed, #0d9488)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AccountTreeOutlinedIcon sx={{ color: 'white', fontSize: 18 }} />
          </Box>
          <Box>
            <Typography sx={{ color: 'white', fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.2 }}>
              Architecture Generator
            </Typography>
            <Typography sx={{ color: '#64748b', fontSize: '0.72rem' }}>
              Vertex AI on Google Cloud
            </Typography>
          </Box>
        </Box>

        {result && (
          <Box sx={{ ml: 'auto', display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {NAV_ITEMS.slice(1).map((item) => (
              <Tooltip key={item.id} title={item.label} arrow>
                <IconButton
                  onClick={() => scrollTo(item.id)}
                  sx={{
                    color: '#64748b',
                    width: 36,
                    height: 36,
                    '&:hover': { color: '#a78bfa', bgcolor: 'rgba(124,58,237,0.1)' },
                    '& .MuiSvgIcon-root': { fontSize: 18 },
                  }}
                >
                  {item.icon}
                </IconButton>
              </Tooltip>
            ))}
          </Box>
        )}
      </Box>

      {/* — Content — */}
      <Container maxWidth="lg" sx={{ py: 4 }} ref={contentRef}>
        {error && (
          <Alert
            severity="error"
            sx={{ mb: 3 }}
            onClose={() => setError(null)}
          >
            {error}
          </Alert>
        )}

        <Box id="config">
          <ConfigurationPanel onGenerate={handleGenerate} />
        </Box>

        {result && (
          <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Executive summary — dark banner with gradient accent */}
            <Box
              sx={{
                bgcolor: '#0f172a',
                borderRadius: 4,
                p: { xs: 3, md: 4 },
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: 4,
                  height: '100%',
                  background: 'linear-gradient(180deg, #7c3aed, #0d9488)',
                  borderRadius: '4px 0 0 4px',
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  top: -40,
                  right: -40,
                  width: 180,
                  height: 180,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)',
                }}
              />
              <Box sx={{ position: 'relative' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                  <Chip
                    label={selectedTier}
                    size="small"
                    sx={{
                      bgcolor: selectedTier === 'MVP' ? 'rgba(13,148,136,0.2)' : selectedTier === 'Production' ? 'rgba(124,58,237,0.2)' : 'rgba(217,119,6,0.2)',
                      color: selectedTier === 'MVP' ? '#14b8a6' : selectedTier === 'Production' ? '#a78bfa' : '#fbbf24',
                      fontWeight: 600,
                      fontSize: '0.75rem',
                    }}
                  />
                  <Chip
                    label={`${result.tiers.find(t => t.tier === selectedTier)?.totalServiceCount ?? 0} services`}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.06)',
                      color: '#94a3b8',
                      fontSize: '0.72rem',
                    }}
                  />
                </Box>
                <Typography
                  variant="h4"
                  sx={{
                    color: 'white',
                    fontWeight: 700,
                    mb: 1.5,
                    fontSize: { xs: '1.4rem', md: '1.7rem' },
                  }}
                >
                  {result.useCaseName}
                </Typography>
                <Typography
                  sx={{
                    color: '#94a3b8',
                    maxWidth: 720,
                    fontSize: '0.92rem',
                    lineHeight: 1.7,
                  }}
                >
                  {result.executiveSummary}
                </Typography>
              </Box>
            </Box>

            <TierSelector
              tiers={result.tiers}
              selectedTier={selectedTier}
              onTierChange={handleTierChange}
            />

            <Box id="diagram">
              <DiagramPanel diagram={result.mermaidDiagram} tierLevel={selectedTier} />
            </Box>

            <Box id="stack">
              <ServiceStackPanel tiers={result.tiers} selectedTier={selectedTier} />
            </Box>

            <Box id="blueprint">
              <BlueprintPanel steps={result.blueprint} />
            </Box>

            <Box id="security">
              <SecurityPanel plan={result.securityPlan} />
            </Box>

            <Box id="observability">
              <ObservabilityPanel plan={result.observabilityPlan} />
            </Box>

            <Box id="evaluation">
              <EvaluationPanel loop={result.evaluationLoop} />
            </Box>

            <Box id="cost">
              <CostPanel estimate={result.costEstimate} />
            </Box>

            <Box id="rationale">
              <RationalePanel rationale={result.platformRationale} />
            </Box>

            <Box id="risks">
              <RiskPanel risks={result.risks} />
            </Box>

            <SignalsPanel serviceCategories={serviceCategories} />

            <Box id="export">
              <ExportPanel result={result} />
            </Box>
          </Box>
        )}
      </Container>
    </Box>
  );
}
