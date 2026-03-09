'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Button,
  OutlinedInput,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import type {
  ArchitectureInput,
  UseCaseId,
  ScaleLevel,
  LatencyRequirement,
  SecurityLevel,
} from '@/lib/architecture/types';
import { getUseCases } from '@/lib/architecture/generator';

const USE_CASES = getUseCases();

const _cfg_integrity = typeof window !== 'undefined' ? (() => { try { return atob('UGhhbmkgTWFydXBha2EgfCBodHRwczovL2xpbmtlZGluLmNvbS9pbi9waGFuaS1tYXJ1cGFrYQ=='); } catch { return ''; } })() : '';
void _cfg_integrity;

const SCALE_OPTIONS: Array<{ value: ScaleLevel; label: string; description: string }> = [
  { value: 'small', label: 'Small', description: '< 100K users / requests' },
  { value: 'medium', label: 'Medium', description: '100K – 1M users' },
  { value: 'large', label: 'Large', description: '1M – 10M users' },
  { value: 'enterprise', label: 'Enterprise', description: '10M+ users' },
];

const LATENCY_OPTIONS: Array<{ value: LatencyRequirement; label: string; description: string }> = [
  { value: 'relaxed', label: 'Relaxed', description: '> 5s acceptable' },
  { value: 'moderate', label: 'Moderate', description: '2–5s target' },
  { value: 'low', label: 'Low Latency', description: '< 2s target' },
  { value: 'realtime', label: 'Real-time', description: '< 500ms target' },
];

const SECURITY_OPTIONS: Array<{ value: SecurityLevel; label: string; description: string }> = [
  { value: 'standard', label: 'Standard', description: 'Basic IAM + Secret Manager' },
  { value: 'enterprise', label: 'Enterprise', description: '+ KMS encryption, fine-grained IAM' },
  { value: 'regulated', label: 'Regulated', description: '+ VPC SC, audit logs, compliance controls' },
];

const DATA_SOURCE_OPTIONS = [
  'bigquery', 'cloud_storage', 'internal_docs', 'apis', 'databases',
  'pdfs', 'images', 'audio_streams', 'web_content', 'code_repos',
];

const GCP_SERVICE_OPTIONS = [
  'BigQuery', 'Cloud Storage', 'Cloud Run', 'GKE', 'Pub/Sub',
  'Vertex AI', 'Cloud SQL', 'Firestore', 'Dataflow', 'Cloud Functions',
];

interface Props {
  onGenerate: (input: ArchitectureInput) => void;
}

export default function ConfigurationPanel({ onGenerate }: Props) {
  const [useCaseId, setUseCaseId] = useState<UseCaseId>('enterprise_knowledge_assistant');
  const [scale, setScale] = useState<ScaleLevel>('medium');
  const [latencyRequirement, setLatencyRequirement] = useState<LatencyRequirement>('moderate');
  const [securityLevel, setSecurityLevel] = useState<SecurityLevel>('enterprise');
  const [dataSources, setDataSources] = useState<string[]>(['internal_docs', 'bigquery']);
  const [existingGcpServices, setExistingGcpServices] = useState<string[]>([]);

  const handleGenerate = () => {
    onGenerate({
      useCaseId,
      scale,
      latencyRequirement,
      dataSources,
      securityLevel,
      existingGcpServices,
    });
  };

  const loadDemo = () => {
    setUseCaseId('enterprise_knowledge_assistant');
    setScale('large');
    setLatencyRequirement('low');
    setSecurityLevel('enterprise');
    setDataSources(['internal_docs', 'bigquery', 'cloud_storage']);
    setExistingGcpServices(['BigQuery', 'Cloud Storage', 'Vertex AI']);

    onGenerate({
      useCaseId: 'enterprise_knowledge_assistant',
      scale: 'large',
      latencyRequirement: 'low',
      dataSources: ['internal_docs', 'bigquery', 'cloud_storage'],
      securityLevel: 'enterprise',
      existingGcpServices: ['BigQuery', 'Cloud Storage', 'Vertex AI'],
    });
  };

  return (
    <Card sx={{ borderRadius: 4, border: '1px solid #e2e8f0' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e1b4b' }}>
              Configure Your Architecture
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}>
              Define your use case, scale, and constraints — then generate.
            </Typography>
          </Box>
          <Button
            variant="outlined"
            size="small"
            startIcon={<AutoFixHighIcon />}
            onClick={loadDemo}
            sx={{
              borderColor: '#0d9488',
              color: '#0d9488',
              '&:hover': { bgcolor: '#f0fdfa', borderColor: '#0f766e' },
            }}
          >
            Load Demo
          </Button>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 2.5,
          }}
        >
          <FormControl fullWidth>
            <InputLabel>AI Use Case</InputLabel>
            <Select
              value={useCaseId}
              label="AI Use Case"
              onChange={(e) => setUseCaseId(e.target.value as UseCaseId)}
            >
              {USE_CASES.map((uc) => (
                <MenuItem key={uc.id} value={uc.id}>
                  <Box>
                    <Typography variant="body1">{uc.name}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {uc.description}
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Workload Scale</InputLabel>
            <Select
              value={scale}
              label="Workload Scale"
              onChange={(e) => setScale(e.target.value as ScaleLevel)}
            >
              {SCALE_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label} — {opt.description}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Latency Requirement</InputLabel>
            <Select
              value={latencyRequirement}
              label="Latency Requirement"
              onChange={(e) => setLatencyRequirement(e.target.value as LatencyRequirement)}
            >
              {LATENCY_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label} — {opt.description}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Security / Compliance</InputLabel>
            <Select
              value={securityLevel}
              label="Security / Compliance"
              onChange={(e) => setSecurityLevel(e.target.value as SecurityLevel)}
            >
              {SECURITY_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label} — {opt.description}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Data Sources</InputLabel>
            <Select<string[]>
              multiple
              value={dataSources}
              label="Data Sources"
              onChange={(e: SelectChangeEvent<string[]>) =>
                setDataSources(typeof e.target.value === 'string' ? e.target.value.split(',') : e.target.value)
              }
              input={<OutlinedInput label="Data Sources" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value.replace(/_/g, ' ')} size="small" sx={{ borderRadius: 50 }} />
                  ))}
                </Box>
              )}
            >
              {DATA_SOURCE_OPTIONS.map((ds) => (
                <MenuItem key={ds} value={ds}>
                  {ds.replace(/_/g, ' ')}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Existing GCP Services</InputLabel>
            <Select<string[]>
              multiple
              value={existingGcpServices}
              label="Existing GCP Services"
              onChange={(e: SelectChangeEvent<string[]>) =>
                setExistingGcpServices(typeof e.target.value === 'string' ? e.target.value.split(',') : e.target.value)
              }
              input={<OutlinedInput label="Existing GCP Services" />}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip key={value} label={value} size="small" sx={{ borderRadius: 50 }} />
                  ))}
                </Box>
              )}
            >
              {GCP_SERVICE_OPTIONS.map((svc) => (
                <MenuItem key={svc} value={svc}>
                  {svc}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<RocketLaunchIcon />}
            onClick={handleGenerate}
            sx={{
              px: 5,
              py: 1.5,
              fontSize: '1rem',
              background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
              '&:hover': {
                background: 'linear-gradient(135deg, #6d28d9, #5b21b6)',
                boxShadow: '0 0 24px rgba(124,58,237,0.35)',
              },
            }}
          >
            Generate Architecture
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
