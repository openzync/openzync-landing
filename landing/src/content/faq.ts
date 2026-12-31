// ═══════════════════════════════════════════════════════════════════════════════
// OpenZync Landing — FAQ Data
// ═══════════════════════════════════════════════════════════════════════════════

export interface FaqLink {
  label: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  links?: FaqLink[];
}

export const faqItems: FaqItem[] = [
  {
    question: "What is OpenZync?",
    answer:
      "OpenZync is an open-source, persistent memory infrastructure for AI agents. It stores agent interactions as a knowledge graph — entities, relationships, and facts — that agents can read from, write to, and reason over across sessions.",
  },
  {
    question: "How is OpenZync different from a regular database?",
    answer:
      "Unlike a generic database, OpenZync is purpose-built for agent memory. It provides graph-based storage optimized for agentic access patterns, built-in support for multiple graph backends, LLM-integrated retrieval, webhook-driven events, and observability — all behind a single, clean API.",
  },
  {
    question: "Can I attach files to memory?",
    answer:
      "Yes. Files attach to session ingestion as blobs — per-blob size is configurable per project with a 50MB default, while message text is capped at 64KB. Up to 10 blobs per message and 50 per request. Each blob is stored S3-backed and referenced by messages via blob_id, and extracted content feeds the fact store, where later corrections supersede earlier facts.",
  },
  {
    question: "What graph backends does OpenZync support?",
    answer:
      "OpenZync supports PostgreSQL (built-in, no external graph DB required), FalkorDB, and SurrealDB. The backend is swappable via configuration — your agent memory isn't locked into any single vendor.",
    links: [
      {
        label: "Graph backend abstractions",
        href: "https://docs.openzync.tech/en/latest/domains/graph_backends.html",
      },
    ],
  },
  {
    question: "Which LLM providers can I use with OpenZync?",
    answer:
      "OpenZync works with OpenAI, Anthropic (Claude), Azure OpenAI, local models through Ollama, and any OpenAI-compatible endpoint. You can route different tasks to different providers based on cost, latency, or capability requirements.",
  },
  {
    question: "Is OpenZync open source?",
    answer:
      "Yes, OpenZync core is open source under the AGPL v3 license. The Python SDK is Apache 2.0. You can self-host, modify, and extend it freely.",
  },
  {
    question: "Can I use OpenZync for free?",
    answer:
      "OpenZync is free and open source for self-hosted deployments under AGPL v3. Self-host without restrictions; if you offer it as a hosted service you must release your modifications — no commercial exception is offered.",
  },
  {
    question: "How does human-in-the-loop work?",
    answer:
      "Human-in-the-loop approval gates are on the roadmap. The webhook system and event-driven architecture provide the foundation, and we plan to add configurable approval workflows in a future release.",
  },
  {
    question: "What languages/frameworks does OpenZync support?",
    answer:
      "OpenZync provides a Python SDK as a first-class citizen, plus a REST API that works with any language. A LangChain integration is also available. The SDK and API are language-agnostic via HTTP.",
  },
  {
    question: "Can I self-host OpenZync?",
    answer:
      "Yes. OpenZync is designed for self-hosting from day one. You can deploy it on your own infrastructure using Docker Compose or Kubernetes (Helm charts provided). We provide Docker images, Helm charts, and reference infrastructure configs for production deployments.",
    links: [
      {
        label: "Deployment guide",
        href: "https://docs.openzync.tech/en/latest/guides/deployment.html",
      },
      {
        label: "Quickstart",
        href: "https://docs.openzync.tech/en/latest/guides/quickstart.html",
      },
    ],
  },
  {
    question: "Is there a hosted or cloud version of OpenZync?",
    answer:
      "No. There is no hosted, managed, or cloud product. OpenZync is self-hosted only: run the AGPLv3 core on your own infrastructure with Docker Compose or Helm. Self-hosting is free, and no commercial license or SaaS exception is offered.",
    links: [
      {
        label: "Deployment guide",
        href: "https://docs.openzync.tech/en/latest/guides/deployment.html",
      },
    ],
  },
  {
    question: "How does OpenZync compare to alternatives?",
    answer:
      "OpenZync differs from vector stores and hosted memory APIs in three ways: it is a temporal knowledge graph where corrections supersede earlier facts instead of appending, it is fully open source and self-hosted (no cloud product), and its graph backend is swappable between PostgreSQL, FalkorDB, and SurrealDB. If you need a managed service, OpenZync is not that product.",
    links: [
      {
        label: "Architecture overview",
        href: "https://docs.openzync.tech/en/latest/guides/overview.html",
      },
      {
        label: "Graph backend abstractions",
        href: "https://docs.openzync.tech/en/latest/domains/graph_backends.html",
      },
    ],
  },
  {
    question: "What latency and benchmark evidence does OpenZync publish?",
    answer:
      "Two benchmark runs are published with their harnesses: 87.2% on LongMemEval-S (500 questions) and 94.9% on LoCoMo (1,986 questions). Retrieval latency is claimed at under 50ms p50 on the default stack; the bundled Prometheus/Grafana dashboard measures p50/p95/p99 context-retrieval latency on your own deployment, so you can verify it on your hardware.",
    links: [
      {
        label: "LongMemEval-S methodology",
        href: "/blog/openzync-longmemeval-87",
      },
      {
        label: "LoCoMo methodology",
        href: "/blog/openzync-locomo-95",
      },
      {
        label: "Latency metrics (deployment guide)",
        href: "https://docs.openzync.tech/en/latest/guides/deployment.html",
      },
    ],
  },
  {
    question: "How do I migrate from another memory solution?",
    answer:
      "The REST API makes it straightforward to export data from your existing system and import it into OpenZync. The underlying PostgreSQL schema is well-documented for direct data access. Migration tools for common sources are on the roadmap.",
  },
  {
    question: "What are the API rate limits?",
    answer:
      "Self-hosted deployments have no rate limits imposed by the platform — you control your own infrastructure. The platform includes configurable rate limiting middleware that you can tune for your deployment.",
  },
  {
    question: "Is my data portable?",
    answer:
      "Absolutely. OpenZync uses standard PostgreSQL tables for the default graph backend. You can export your data as JSON via the REST API or access the underlying database directly. Your data is never locked in.",
  },
  {
    question: "How does OpenZync handle production scaling?",
    answer:
      "OpenZync is built for production from the ground up. It supports horizontal scaling through database connection pooling, Redis caching, and async worker processing. Self-hosted deployments can be scaled using standard infrastructure patterns like horizontal pod autoscaling and database read replicas.",
  },
];
