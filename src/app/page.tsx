'use client';
import {
  Box,
  Typography,
  Button,
  Container,
  Chip,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined';
import SecurityOutlinedIcon from '@mui/icons-material/SecurityOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import LayersOutlinedIcon from '@mui/icons-material/LayersOutlined';
import CalculateOutlinedIcon from '@mui/icons-material/CalculateOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import SpeedOutlinedIcon from '@mui/icons-material/SpeedOutlined';

const FEATURES = [
  {
    icon: <AccountTreeOutlinedIcon />,
    title: 'Architecture Synthesis',
    desc: 'Complete Vertex AI architectures with service mapping, Mermaid diagrams, and deployment blueprints.',
    color: '#7c3aed',
    span: 'wide',
  },
  {
    icon: <LayersOutlinedIcon />,
    title: 'Tiered Output',
    desc: 'MVP, Production, and Regulated Enterprise — each with the right services for your stage.',
    color: '#0d9488',
    span: 'normal',
  },
  {
    icon: <SecurityOutlinedIcon />,
    title: 'Security Built In',
    desc: 'IAM, KMS, VPC SC, audit logging, and content safety — scoped automatically.',
    color: '#e11d48',
    span: 'normal',
  },
  {
    icon: <InsightsOutlinedIcon />,
    title: 'Evaluation Loop',
    desc: 'Offline benchmarks, online monitoring, and feedback — quality assurance for production AI.',
    color: '#0d9488',
    span: 'normal',
  },
  {
    icon: <CalculateOutlinedIcon />,
    title: 'Cost Engine',
    desc: 'Monthly estimates powered by the GenAI Cost Simulator. Know your spend before deployment.',
    color: '#d97706',
    span: 'normal',
  },
  {
    icon: <FileDownloadOutlinedIcon />,
    title: 'Export Pack',
    desc: 'Diagrams, blueprints, cost CSVs, and executive summaries — ready for stakeholders.',
    color: '#7c3aed',
    span: 'wide',
  },
];

const STATS = [
  { value: '10', label: 'AI Use Cases' },
  { value: '3', label: 'Architecture Tiers' },
  { value: '20+', label: 'GCP Services Mapped' },
  { value: '33', label: 'Market Signal Sources' },
];

export default function Home() {
  const router = useRouter();

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fafaf9' }}>
      {/* — Floating Nav — */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          px: { xs: 2, md: 6 },
          py: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #7c3aed, #0d9488)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AccountTreeOutlinedIcon sx={{ color: 'white', fontSize: 20 }} />
          </Box>
          <Typography sx={{ color: 'white', fontWeight: 700, fontSize: '1rem', letterSpacing: '-0.01em' }}>
            Vertex AI Architect
          </Typography>
        </Box>
        <Button
          variant="contained"
          onClick={() => router.push('/vertex-architecture')}
          endIcon={<ArrowForwardIcon />}
          sx={{
            bgcolor: 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(12px)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.15)',
            px: 3,
            '&:hover': {
              bgcolor: 'rgba(255,255,255,0.2)',
              boxShadow: '0 0 20px rgba(124,58,237,0.3)',
            },
          }}
        >
          Open Generator
        </Button>
      </Box>

      {/* — Dark Hero with Mesh Gradient — */}
      <Box
        className="mesh-gradient"
        sx={{
          position: 'relative',
          minHeight: { xs: '85vh', md: '92vh' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Dot grid pattern overlay */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
          <Chip
            label="AI Infra Decision Suite — Tool 3"
            sx={{
              mb: 3,
              bgcolor: 'rgba(124,58,237,0.2)',
              color: '#a78bfa',
              border: '1px solid rgba(124,58,237,0.3)',
              fontWeight: 600,
              fontSize: '0.8rem',
              letterSpacing: '0.03em',
            }}
          />
          <Typography
            variant="h2"
            sx={{
              color: 'white',
              fontSize: { xs: '2.4rem', sm: '3.2rem', md: '4rem' },
              fontWeight: 800,
              mb: 3,
              lineHeight: 1.08,
            }}
          >
            Generate production-grade{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #a78bfa, #14b8a6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              AI architectures
            </Box>
            {' '}on Google Cloud
          </Typography>
          <Typography
            sx={{
              color: '#94a3b8',
              fontSize: { xs: '1rem', md: '1.15rem' },
              mb: 5,
              maxWidth: 560,
              mx: 'auto',
              lineHeight: 1.7,
            }}
          >
            Enter your use case, scale, and requirements — get a complete Vertex AI
            architecture with diagrams, blueprints, cost estimates, and evidence-backed rationale.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              onClick={() => router.push('/vertex-architecture')}
              sx={{
                background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                '&:hover': {
                  background: 'linear-gradient(135deg, #6d28d9, #5b21b6)',
                  boxShadow: '0 0 30px rgba(124,58,237,0.4)',
                },
              }}
            >
              Generate Architecture
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => {
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
              }}
              sx={{
                color: '#94a3b8',
                borderColor: 'rgba(148,163,184,0.3)',
                px: 4,
                py: 1.5,
                fontSize: '1rem',
                '&:hover': {
                  borderColor: '#a78bfa',
                  color: '#a78bfa',
                  bgcolor: 'rgba(124,58,237,0.05)',
                },
              }}
            >
              See Capabilities
            </Button>
          </Box>
        </Container>

        {/* Bottom gradient fade */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 120,
            background: 'linear-gradient(to top, #fafaf9, transparent)',
          }}
        />
      </Box>

      {/* — Stats Row — */}
      <Container maxWidth="lg" sx={{ mt: -6, position: 'relative', zIndex: 2 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1fr 1fr' },
            gap: 2,
          }}
        >
          {STATS.map((stat) => (
            <Box
              key={stat.label}
              sx={{
                bgcolor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: 3,
                p: 3,
                textAlign: 'center',
                transition: 'border-color 0.2s',
                '&:hover': { borderColor: '#a78bfa' },
              }}
            >
              <Typography
                sx={{
                  fontSize: '2rem',
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #7c3aed, #0d9488)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {stat.value}
              </Typography>
              <Typography variant="body2" sx={{ mt: 0.5 }}>
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>

      {/* — Bento Feature Grid — */}
      <Container maxWidth="lg" id="features" sx={{ py: { xs: 8, md: 12 } }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h3"
            sx={{
              fontSize: { xs: '1.8rem', md: '2.4rem' },
              color: '#1e1b4b',
              mb: 2,
            }}
          >
            From use case to{' '}
            <Box component="span" className="gradient-text">deployment-ready</Box>
          </Typography>
          <Typography variant="body1" sx={{ color: '#64748b', maxWidth: 520, mx: 'auto' }}>
            Everything you need to design, validate, and communicate
            an AI architecture on Google Cloud.
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
            gap: 2,
          }}
        >
          {FEATURES.map((f, i) => (
            <Box
              key={i}
              sx={{
                gridColumn: {
                  md: f.span === 'wide' ? 'span 2' : 'span 1',
                },
                bgcolor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: 4,
                p: 3.5,
                transition: 'all 0.25s',
                cursor: 'default',
                '&:hover': {
                  borderColor: f.color,
                  boxShadow: `0 0 0 1px ${f.color}30, 0 12px 32px -8px ${f.color}12`,
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: '12px',
                  bgcolor: `${f.color}12`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 2,
                  '& .MuiSvgIcon-root': { fontSize: 24, color: f.color },
                }}
              >
                {f.icon}
              </Box>
              <Typography variant="h6" sx={{ mb: 1, color: '#1e1b4b' }}>
                {f.title}
              </Typography>
              <Typography variant="body2">
                {f.desc}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>

      {/* — Differentiators Row — */}
      <Box sx={{ bgcolor: '#0f172a', py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
              gap: 4,
            }}
          >
            {[
              {
                icon: <SpeedOutlinedIcon sx={{ color: '#14b8a6' }} />,
                title: 'Connects Tool 1 + Tool 2',
                desc: 'Cost estimation from GenAI Cost Simulator and platform scoring from AI Platform Decision Engine — integrated into every architecture.',
              },
              {
                icon: <VerifiedOutlinedIcon sx={{ color: '#a78bfa' }} />,
                title: 'Evidence-Backed Rationale',
                desc: 'Real market signals from official docs, pricing pages, and GitHub ecosystem data. Every recommendation is defensible.',
              },
              {
                icon: <SecurityOutlinedIcon sx={{ color: '#f59e0b' }} />,
                title: 'Enterprise-Ready by Default',
                desc: 'Security, observability, and evaluation loops are baked into every architecture tier — not afterthoughts.',
              },
            ].map((d, i) => (
              <Box key={i} sx={{ display: 'flex', gap: 2 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: '14px',
                    bgcolor: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {d.icon}
                </Box>
                <Box>
                  <Typography sx={{ color: 'white', fontWeight: 600, mb: 0.5, fontSize: '1rem' }}>
                    {d.title}
                  </Typography>
                  <Typography sx={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.6 }}>
                    {d.desc}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* — Suite Section — */}
      <Container maxWidth="md" sx={{ py: { xs: 6, md: 8 }, textAlign: 'center' }}>
        <Typography variant="subtitle2" sx={{ color: '#94a3b8', mb: 1.5 }}>
          Part of the suite
        </Typography>
        <Typography variant="h4" sx={{ color: '#1e1b4b', mb: 4 }}>
          AI Infra Decision Suite
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, flexWrap: 'wrap' }}>
          {[
            { label: 'GenAI Cost Simulator', num: '01', active: false },
            { label: 'AI Platform Decision Engine', num: '02', active: false },
            { label: 'Architecture Generator', num: '03', active: true },
          ].map((tool) => (
            <Box
              key={tool.num}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                px: 2.5,
                py: 1.5,
                borderRadius: 50,
                bgcolor: tool.active ? '#7c3aed' : 'white',
                color: tool.active ? 'white' : '#1e1b4b',
                border: tool.active ? 'none' : '1px solid #e2e8f0',
                fontWeight: 600,
                fontSize: '0.88rem',
                transition: 'all 0.2s',
                '&:hover': tool.active ? {} : {
                  borderColor: '#a78bfa',
                  bgcolor: '#f5f3ff',
                },
              }}
            >
              <Box
                sx={{
                  width: 24,
                  height: 24,
                  borderRadius: 50,
                  bgcolor: tool.active ? 'rgba(255,255,255,0.2)' : '#f1f5f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                }}
              >
                {tool.num}
              </Box>
              {tool.label}
            </Box>
          ))}
        </Box>
      </Container>

      {/* — Footer — */}
      <Box sx={{ borderTop: '1px solid #e2e8f0', py: 3, textAlign: 'center' }}>
        <Typography variant="caption">
          Architecture recommendations based on GCP best practices.
          Validate with your solutions architect before production deployment.
        </Typography>
      </Box>
    </Box>
  );
}
