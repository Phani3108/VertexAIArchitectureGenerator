# Vertex AI Architecture Generator

**AI Infra Decision Suite — Tool 3**

Generate production-grade AI architectures on Google Cloud. Enter your use case, scale, and requirements — get a complete Vertex AI architecture with diagrams, blueprints, cost estimates, and evidence-backed platform rationale.

![Landing Page Hero](screenshots/01-landing-hero.png)

---

## What It Does

This tool takes your AI use case definition and produces a **complete, deployment-ready architecture** on Google Cloud's Vertex AI platform:

| Input | Output |
|-------|--------|
| AI use case (10 supported) | Vertex-native architecture diagram (Mermaid) |
| Workload scale | GCP service stack mapping |
| Latency requirement | Step-by-step implementation blueprint |
| Security / compliance level | Security plan (IAM, KMS, VPC SC) |
| Data sources | Observability plan (logging, metrics, tracing) |
| Existing GCP services | Model evaluation loop |
| | Cost estimate (powered by Tool 1 engine) |
| | Platform rationale (powered by Tool 2 engine) |
| | Risk analysis with mitigations |
| | Real market signals & evidence panel |

---

## Demo Video

https://github.com/user-attachments/assets/demo-full-walkthrough.mp4

> Full walkthrough: landing page → configuration → architecture generation → all sections → tier switching

---

## Screenshots

### Landing Page

The landing page features a dark mesh gradient hero, gradient text, stats row, bento feature grid, and suite navigation.

![Hero Section](screenshots/01-landing-hero.png)

![Stats Row](screenshots/02-landing-stats.png)

![Feature Bento Grid](screenshots/03-landing-features.png)

![Suite & Differentiators](screenshots/04-landing-suite.png)

### Configuration Panel

Select from 10 AI use cases, configure scale, latency, security level, data sources, and existing GCP services.

![Configuration Panel](screenshots/06-config-panel.png)

### Executive Summary & Architecture Diagram

After generation, a dark executive summary banner shows the use case, tier, and a concise architecture overview. The Mermaid diagram renders the full service flow.

![Executive Summary + Diagram](screenshots/07-executive-summary.png)

![Architecture Diagram](screenshots/08-architecture-diagram.png)

### Service Stack

All recommended GCP services organized by category with purpose descriptions.

![Service Stack](screenshots/09-service-stack.png)

### Implementation Blueprint

Step-by-step deployment plan with timeline estimates and service tags, rendered as a vertical timeline.

![Blueprint](screenshots/10-blueprint.png)

### Security Plan

Priority-coded security controls (Required / Recommended / Optional) with implementation guidance.

![Security Plan](screenshots/11-security-plan.png)

### Observability Plan

Monitoring, logging, and tracing components with specific metrics to track.

![Observability](screenshots/12-observability.png)

### Evaluation Loop

Three-column quality assurance pipeline: offline benchmarks, online monitoring, and feedback loops.

![Evaluation Loop](screenshots/13-evaluation-loop.png)

### Cost Estimate

Monthly cost projection powered by the GenAI Cost Simulator engine, with per-service breakdown and share visualization.

![Cost Estimate](screenshots/14-cost-estimate.png)

### Platform Rationale

Platform fit score (SVG ring gauge) with strengths and considerations, powered by the AI Platform Decision Engine.

![Platform Rationale](screenshots/15-platform-rationale.png)

### Risk Analysis

Severity-coded risk cards with descriptions and mitigation strategies.

![Risk Analysis](screenshots/16-risk-analysis.png)

### Export Pack

Download architecture diagrams (.mmd), blueprints (.md), cost estimates (.csv), and executive summaries (.txt).

![Export Pack](screenshots/17-export-pack.png)

### Tier Switching

Switch between MVP, Production, and Enterprise tiers — each regenerates the architecture with appropriate services.

| MVP | Enterprise |
|-----|-----------|
| ![MVP Tier](screenshots/19-tier-mvp.png) | ![Enterprise Tier](screenshots/20-tier-enterprise.png) |

---

## Architecture Tiers

| Tier | Focus | Compute | Security |
|------|-------|---------|----------|
| **MVP** | Speed to market | Cloud Run (serverless) | Standard IAM + Secret Manager |
| **Production** | Scale + reliability | GKE Autopilot + Cloud Run | + KMS encryption, fine-grained IAM |
| **Enterprise** | Regulated compliance | GKE Autopilot + Cloud Run | + VPC SC, audit logs, compliance controls |

---

## Supported AI Use Cases

1. Customer Support AI
2. Enterprise Knowledge Assistant
3. Agent Workflow System
4. AI Copilot
5. Multimodal Document AI
6. Fraud Detection AI
7. Search + RAG Application
8. Voice AI Assistant
9. AI Content Generation
10. Recommendation Engine

---

## Real Market Signals Layer

Every generated architecture includes a **Signals Panel** with evidence from:

- **Official Documentation** — Links and snippets from Google Cloud docs for Vertex AI, Vector Search, Cloud Run, BigQuery, IAM/KMS, and more
- **Pricing Evidence** — Extracted pricing tables and headings from official pricing pages with timestamps
- **GitHub Ecosystem Signals** — Stars, forks, issues, and activity for key OSS frameworks (LangChain, LlamaIndex, OpenTelemetry, etc.)
- **Freshness Stamp** — Every signal shows `retrieved_at` timestamp and source attribution

Signals are cached in SQLite and can be refreshed on demand via the UI.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | Material UI v7 + Emotion |
| Diagrams | Mermaid.js |
| Signals Cache | SQLite (better-sqlite3) |
| Language | TypeScript |
| Deployment | Cloud Run (Dockerfile included) |

---

## Part of the AI Infra Decision Suite

| Tool | Purpose |
|------|---------|
| **Tool 1** — GenAI Cost Simulator | Estimate monthly GCP costs for AI workloads |
| **Tool 2** — AI Platform Decision Engine | Compare cloud AI platforms with scoring |
| **Tool 3** — Vertex AI Architecture Generator | Generate complete architectures (this repo) |

Tool 3 integrates both Tool 1 (cost estimation) and Tool 2 (platform scoring) engines into every generated architecture.

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Production Build

```bash
npm run build
npm start
```

### Docker

```bash
docker build -t vertex-ai-architect .
docker run -p 3000:3000 vertex-ai-architect
```

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── vertex-architecture/        # Generator page
│   └── api/
│       ├── generate/               # Architecture generation API
│       └── signals/
│           ├── refresh/            # Refresh signals cache
│           └── query/              # Query cached signals
├── components/
│   └── architecture/
│       ├── ArchitecturePage.tsx     # Main generator shell
│       ├── ConfigurationPanel.tsx   # Input form
│       ├── DiagramPanel.tsx         # Mermaid diagram
│       ├── ServiceStackPanel.tsx    # GCP services table
│       ├── BlueprintPanel.tsx       # Implementation timeline
│       ├── SecurityPanel.tsx        # Security controls
│       ├── ObservabilityPanel.tsx   # Monitoring plan
│       ├── EvaluationPanel.tsx      # Eval loop
│       ├── CostPanel.tsx           # Cost estimate
│       ├── RationalePanel.tsx      # Platform fit score
│       ├── RiskPanel.tsx           # Risk analysis
│       ├── SignalsPanel.tsx        # Market signals evidence
│       └── ExportPanel.tsx         # Download pack
├── lib/
│   ├── architecture/               # Core generation engine
│   │   ├── generator.ts            # Orchestrator
│   │   ├── diagram.ts              # Mermaid generation
│   │   ├── blueprint.ts            # Step-by-step plan
│   │   ├── tiers.ts                # Tier logic
│   │   ├── security.ts             # Security plan
│   │   ├── observability.ts        # Monitoring plan
│   │   ├── evaluation.ts           # Eval loop
│   │   ├── risks.ts                # Risk detection
│   │   └── integrations.ts         # Tool 1 + Tool 2 engines
│   └── signals/                    # Market signals layer
│       ├── collector.ts            # HTML/API fetcher
│       ├── extractor.ts            # Content parser
│       ├── normalizer.ts           # Schema normalization
│       ├── tagger.ts               # Service → tag mapping
│       ├── store.ts                # SQLite cache
│       ├── ranker.ts               # Evidence ranking
│       └── refresh.ts              # Refresh orchestrator
└── data/
    ├── use_cases.json              # 10 AI use cases
    ├── gcp_services.json           # GCP service catalog
    ├── architecture_templates.json # Mermaid templates
    ├── tier_templates.json         # Tier configurations
    └── signals/
        └── sources.json            # 33 curated signal sources
```

---

## License

MIT

---

## Author

**Created & developed by [Phani Marupaka](https://linkedin.com/in/phani-marupaka)**

© 2026 Phani Marupaka. All rights reserved.

Unauthorized reproduction, distribution, or modification of this software, in whole or in part, is strictly prohibited under applicable trademark and copyright laws including but not limited to the Digital Millennium Copyright Act (DMCA), the Lanham Act (15 U.S.C. § 1051 et seq.), and equivalent international intellectual property statutes. This software contains embedded provenance markers and attribution watermarks that are protected under 17 U.S.C. § 1202 (integrity of copyright management information). Removal or alteration of such markers constitutes a violation of federal law.
