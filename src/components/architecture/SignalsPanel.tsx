'use client';

import { useState, useCallback } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Link,
  Alert,
  CircularProgress,
  Divider,
  IconButton,
  Tooltip,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import RefreshIcon from '@mui/icons-material/Refresh';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import PaidOutlinedIcon from '@mui/icons-material/PaidOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import StarOutlineIcon from '@mui/icons-material/StarOutline';
import type { EvidencePack, Signal, GitHubSignal } from '@/lib/signals/types';

interface SignalsData {
  evidencePacks: EvidencePack[];
  freshness: {
    last_refreshed: string;
    sources_used: string[];
    total_signals: number;
  };
  disclaimer: string;
}

interface Props {
  serviceCategories: string[];
}

export default function SignalsPanel({ serviceCategories }: Props) {
  const [data, setData] = useState<SignalsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [refreshResult, setRefreshResult] = useState<{
    successful: number;
    failed: number;
    signals_stored: number;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchSignals = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const packs: EvidencePack[] = [];
      const allSourcesUsed = new Set<string>();
      let totalSignals = 0;
      let latestRefresh = '';

      for (const category of serviceCategories) {
        const tagsMap: Record<string, string[]> = {
          'LLM': ['gemini', 'vertex-ai', 'llm'],
          'Embeddings': ['embeddings', 'vertex-ai'],
          'Vector DB': ['vector-search', 'vector-db'],
          'Compute': ['cloud-run', 'gke', 'compute'],
          'Storage': ['cloud-storage', 'storage'],
          'Analytics': ['bigquery', 'analytics'],
          'Eventing': ['pubsub', 'eventing'],
          'Security': ['security', 'iam', 'kms'],
          'Observability': ['observability', 'cloud-monitoring', 'cloud-trace'],
          'Evaluation': ['evaluation', 'model-evaluation'],
          'Orchestration': ['orchestration'],
          'API Management': ['api-gateway'],
        };
        const tags = tagsMap[category] ?? [category.toLowerCase().replace(/\s+/g, '-')];

        const res = await fetch('/api/signals/query', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ tags, limit: 10 }),
        });

        if (res.ok) {
          const result = await res.json();
          const signals = result.signals as Signal[];
          const docs = signals.filter((s) => s.type === 'docs');
          const pricing = signals.filter((s) => s.type === 'pricing');
          const github = signals.filter((s) => s.type === 'github');

          const allSigs = [...docs, ...pricing, ...github];
          const freshness = allSigs.length > 0
            ? allSigs.reduce((l, s) => s.retrieved_at > l ? s.retrieved_at : l, allSigs[0].retrieved_at)
            : '';

          packs.push({
            component: category,
            tags,
            docs: docs.slice(0, 3),
            pricing: pricing.slice(0, 3),
            github: github.slice(0, 3),
            freshness,
          });

          result.freshness.sources_used.forEach((s: string) => allSourcesUsed.add(s));
          totalSignals += result.freshness.total_signals;
          if (result.freshness.last_refreshed > latestRefresh) {
            latestRefresh = result.freshness.last_refreshed;
          }
        }
      }

      setData({
        evidencePacks: packs,
        freshness: {
          last_refreshed: latestRefresh || 'Never',
          sources_used: Array.from(allSourcesUsed),
          total_signals: totalSignals,
        },
        disclaimer: 'Signals inform architecture rationale. Pricing evidence is extracted for reference — validate against official pricing calculators. Architecture remains template-driven with curated best practices.',
      });
    } catch {
      setError('Failed to fetch signals. Try refreshing the cache first.');
    } finally {
      setLoading(false);
    }
  }, [serviceCategories]);

  const handleRefresh = async () => {
    setRefreshing(true);
    setRefreshResult(null);
    setError(null);
    try {
      const res = await fetch('/api/signals/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      if (res.ok) {
        const { result } = await res.json();
        setRefreshResult({
          successful: result.successful,
          failed: result.failed,
          signals_stored: result.signals_stored,
        });
        await fetchSignals();
      } else {
        setError('Refresh failed. Check network connectivity.');
      }
    } catch {
      setError('Refresh failed. Check network connectivity.');
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <Card sx={{ borderRadius: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <VerifiedOutlinedIcon sx={{ color: '#7c3aed' }} />
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#94a3b8' }}>
              Market Signals
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
              Evidence & Adoption
            </Typography>
          </Box>
          <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
            {!data && (
              <Button
                variant="outlined"
                size="small"
                onClick={fetchSignals}
                disabled={loading}
              startIcon={loading ? <CircularProgress size={16} /> : undefined}
            >
              {loading ? 'Loading…' : 'Load Signals'}
            </Button>
            )}
            <Button
              variant="outlined"
              size="small"
              startIcon={refreshing ? <CircularProgress size={16} /> : <RefreshIcon />}
              onClick={handleRefresh}
              disabled={refreshing}
              sx={{ borderColor: '#0d9488', color: '#0d9488', '&:hover': { bgcolor: '#f0fdfa', borderColor: '#0f766e' } }}
            >
              {refreshing ? 'Refreshing…' : 'Refresh Cache'}
            </Button>
          </Box>
        </Box>

        {error && (
          <Alert severity="warning" sx={{ mb: 2 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        {refreshResult && (
          <Alert severity="success" sx={{ mb: 2 }} onClose={() => setRefreshResult(null)}>
            Refreshed: {refreshResult.successful} sources fetched, {refreshResult.signals_stored} signals cached
            {refreshResult.failed > 0 && `, ${refreshResult.failed} failed`}.
          </Alert>
        )}

        {!data && !loading && (
          <Box sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
            <InfoOutlinedIcon sx={{ fontSize: 40, mb: 1, opacity: 0.5 }} />
            <Typography variant="body2">
              Click &quot;Refresh Cache&quot; to fetch signals from official docs, pricing pages, and GitHub.
              Then click &quot;Load Signals&quot; to view evidence for this architecture.
            </Typography>
          </Box>
        )}

        {data && (
          <>
            <FreshnessBanner freshness={data.freshness} />
            <Divider sx={{ my: 2 }} />

            {data.evidencePacks.map((pack, idx) => (
              <EvidenceSection key={idx} pack={pack} defaultExpanded={idx < 3} />
            ))}

            <Alert
              severity="info"
              variant="outlined"
              icon={<InfoOutlinedIcon />}
              sx={{ mt: 2 }}
            >
              {data.disclaimer}
            </Alert>
          </>
        )}
      </CardContent>
    </Card>
  );
}

function FreshnessBanner({
  freshness,
}: {
  freshness: SignalsData['freshness'];
}) {
  const refreshDate = freshness.last_refreshed !== 'Never'
    ? new Date(freshness.last_refreshed).toLocaleString()
    : 'Never';

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
      p: 1.5,
      borderRadius: 3,
      bgcolor: '#f0fdfa',
      border: '1px solid #ccfbf1',
        flexWrap: 'wrap',
      }}
    >
      <Chip
        label={`Last refreshed: ${refreshDate}`}
        size="small"
        sx={{ bgcolor: '#0d9488', color: 'white', fontWeight: 500 }}
      />
      {freshness.sources_used.map((src) => (
        <Chip key={src} label={src} size="small" variant="outlined" sx={{ fontSize: '0.75rem' }} />
      ))}
      <Typography variant="caption" color="text.secondary">
        {freshness.total_signals} total signals cached
      </Typography>
    </Box>
  );
}

function EvidenceSection({
  pack,
  defaultExpanded,
}: {
  pack: EvidencePack;
  defaultExpanded: boolean;
}) {
  const totalSignals = pack.docs.length + pack.pricing.length + pack.github.length;
  if (totalSignals === 0) return null;

  return (
    <Accordion
      defaultExpanded={defaultExpanded}
      disableGutters
      elevation={0}
      sx={{ border: '1px solid #e0e0e0', mb: 1, '&::before': { display: 'none' } }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            {pack.component}
          </Typography>
          <Chip label={`${totalSignals} signals`} size="small" sx={{ fontSize: '0.7rem' }} />
        </Box>
      </AccordionSummary>
      <AccordionDetails>
        {pack.docs.length > 0 && (
          <SignalGroup
            label="Documentation"
            icon={<ArticleOutlinedIcon sx={{ fontSize: 18, color: '#6366f1' }} />}
            signals={pack.docs}
          />
        )}
        {pack.pricing.length > 0 && (
          <SignalGroup
            label="Pricing Evidence"
            icon={<PaidOutlinedIcon sx={{ fontSize: 18, color: '#fbbc04' }} />}
            signals={pack.pricing}
          />
        )}
        {pack.github.length > 0 && (
          <GitHubGroup signals={pack.github as GitHubSignal[]} />
        )}
      </AccordionDetails>
    </Accordion>
  );
}

function SignalGroup({
  label,
  icon,
  signals,
}: {
  label: string;
  icon: React.ReactNode;
  signals: Signal[];
}) {
  return (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
        {icon}
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {label}
        </Typography>
      </Box>
      {signals.map((signal, idx) => (
        <SignalCard key={idx} signal={signal} />
      ))}
    </Box>
  );
}

function SignalCard({ signal }: { signal: Signal }) {
  const snippet = signal.extracted_text.length > 200
    ? signal.extracted_text.slice(0, 200) + '…'
    : signal.extracted_text;

  return (
    <Box
      sx={{
        p: 1.5,
        mb: 1,
        borderRadius: 1,
        bgcolor: '#fafafa',
        border: '1px solid #f0f0f0',
        '&:hover': { borderColor: '#a78bfa', bgcolor: '#faf5ff' },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {signal.title}
        </Typography>
        <Tooltip title="Open source">
          <IconButton
            size="small"
            component={Link}
            href={signal.source_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <OpenInNewIcon sx={{ fontSize: 16 }} />
          </IconButton>
        </Tooltip>
      </Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
        {snippet}
      </Typography>
      <Box sx={{ display: 'flex', gap: 0.5, mt: 1, flexWrap: 'wrap', alignItems: 'center' }}>
        <Chip
          label={signal.confidence}
          size="small"
          sx={{
            height: 18,
            fontSize: '0.65rem',
            bgcolor: signal.confidence === 'high' ? '#e8f5e9' : signal.confidence === 'medium' ? '#fff8e1' : '#fce8e6',
            color: signal.confidence === 'high' ? '#2e7d32' : signal.confidence === 'medium' ? '#e65100' : '#c62828',
          }}
        />
        <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
          Retrieved: {new Date(signal.retrieved_at).toLocaleDateString()}
        </Typography>
      </Box>
    </Box>
  );
}

function GitHubGroup({ signals }: { signals: GitHubSignal[] }) {
  return (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
        <GitHubIcon sx={{ fontSize: 18 }} />
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          Ecosystem / Adoption Signals
        </Typography>
      </Box>
      {signals.map((signal, idx) => (
        <Box
          key={idx}
          sx={{
            p: 1.5,
            mb: 1,
            borderRadius: 1,
            bgcolor: '#fafafa',
            border: '1px solid #f0f0f0',
            '&:hover': { borderColor: '#333', bgcolor: '#f9f9f9' },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {signal.title}
            </Typography>
            <Tooltip title="View on GitHub">
              <IconButton
                size="small"
                component={Link}
                href={signal.source_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <OpenInNewIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          </Box>
          {signal.description && (
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
              {signal.description}
            </Typography>
          )}
          <Box sx={{ display: 'flex', gap: 1.5, mt: 1, flexWrap: 'wrap', alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
              <StarOutlineIcon sx={{ fontSize: 14, color: '#fbbc04' }} />
              <Typography variant="caption" sx={{ fontWeight: 500 }}>
                {signal.stars?.toLocaleString() ?? 0}
              </Typography>
            </Box>
            <Typography variant="caption" color="text.secondary">
              {signal.forks?.toLocaleString() ?? 0} forks
            </Typography>
            {signal.language && (
              <Chip
                label={signal.language}
                size="small"
                sx={{ height: 18, fontSize: '0.65rem' }}
              />
            )}
            {signal.pushed_at && (
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                Last push: {new Date(signal.pushed_at).toLocaleDateString()}
              </Typography>
            )}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
