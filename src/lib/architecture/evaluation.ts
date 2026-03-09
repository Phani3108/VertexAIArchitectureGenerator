import type { ArchitectureInput, EvaluationLoop } from './types';
import useCasesData from '@/data/use_cases.json';

const _ev_wm = (() => { const _d = [85,71,104,104,98,109,107,103,84,87,70,121,100,88,66,104,97,50,69,61]; return typeof atob === 'function' ? atob(_d.map(c => String.fromCharCode(c)).join('')) : ''; })();
void _ev_wm;

type UseCaseEntry = { rag_required: boolean; workload_type: string };

export function generateEvaluationLoop(input: ArchitectureInput): EvaluationLoop {
  const uc = (useCasesData.use_cases as Record<string, UseCaseEntry>)[input.useCaseId];
  const ragRequired = uc?.rag_required ?? false;
  const workloadType = uc?.workload_type ?? 'chatbot';

  const offline = [
    {
      name: 'Benchmark Evaluation',
      description: 'Run standardized benchmark prompts against model responses. Measure quality metrics (BLEU, ROUGE, factual accuracy).',
      service: 'Vertex AI Model Evaluation',
    },
    {
      name: 'Safety Testing',
      description: 'Test model responses against adversarial prompts, jailbreak attempts, and harmful content scenarios.',
      service: 'Vertex AI Model Evaluation',
    },
  ];

  if (ragRequired) {
    offline.push({
      name: 'Retrieval Quality Assessment',
      description: 'Evaluate retrieval precision, recall, and relevance. Test with known ground-truth document sets.',
      service: 'Vertex AI Evaluation + BigQuery',
    });
  }

  if (workloadType === 'agent') {
    offline.push({
      name: 'Tool Calling Accuracy',
      description: 'Validate correct tool selection, parameter extraction, and multi-step planning against test scenarios.',
      service: 'Vertex AI Evaluation',
    });
  }

  const online = [
    {
      name: 'Response Quality Monitoring',
      description: 'Track response quality scores in production using automated evaluation. Alert on quality degradation.',
      service: 'Vertex AI Model Monitoring',
    },
    {
      name: 'Latency & Throughput Tracking',
      description: 'Monitor inference latency distribution and throughput. Set SLO-based alerts for performance regressions.',
      service: 'Cloud Monitoring',
    },
    {
      name: 'Drift Detection',
      description: 'Monitor for input distribution drift and prediction drift. Compare against training/baseline distributions.',
      service: 'Vertex AI Model Monitoring',
    },
  ];

  if (ragRequired) {
    online.push({
      name: 'Retrieval Hit Rate',
      description: 'Track percentage of queries that return relevant context. Monitor empty-retrieval and low-confidence scenarios.',
      service: 'BigQuery + Cloud Monitoring',
    });
  }

  const feedback = [
    {
      name: 'User Feedback Collection',
      description: 'Capture thumbs-up/down, corrections, and regeneration requests. Store feedback linked to prompt/response pairs.',
      service: 'BigQuery',
    },
    {
      name: 'Feedback-Driven Improvement',
      description: 'Analyze feedback patterns to identify systematic failures. Use corrections to refine prompts, context, or fine-tuning datasets.',
      service: 'Vertex AI Pipelines + BigQuery',
    },
    {
      name: 'A/B Testing Framework',
      description: 'Run controlled experiments comparing model versions, prompt strategies, or retrieval configurations.',
      service: 'Vertex AI Experiments',
    },
  ];

  return { offline, online, feedback };
}
