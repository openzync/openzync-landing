// ═══════════════════════════════════════════════════════════════════════════════
// OpenZync Landing — Features Configuration
// ═══════════════════════════════════════════════════════════════════════════════

export interface Feature {
  title: string;
  description: string;
  icon: string;
  category: "graph" | "memory" | "llm" | "tools" | "observability";
  /** Mono meta tag on the capability index card. */
  meta: string;
}

export const features: Feature[] = [
  {
    title: "Multi-Graph Backends",
    description:
      "Seamlessly switch between PostgreSQL, FalkorDB, SurrealDB, and more. Your agent's memory isn't locked into any single vendor.",
    icon: "GitBranch",
    category: "graph",
    meta: "graph · shipped",
  },
  {
    title: "Graph-Based Memory",
    description:
      "Store agent interactions as a knowledge graph — entities, relationships, and facts that your agents can traverse and reason over.",
    icon: "Network",
    category: "memory",
    meta: "memory · shipped",
  },
  {
    title: "File & Blob Attachments",
    description:
      "Attach files to sessions as first-class, S3-backed objects — preserved, not just digested to text. Messages reference them by blob_id, and their content is extracted into the fact store. Memory that keeps the file.",
    icon: "FileCode",
    category: "memory",
    meta: "memory · shipped",
  },
  {
    title: "Temporal Memory & Fact Supersession",
    description:
      "Corrections supersede instead of delete. Read facts at any point in time — as-of-now and as-of-past queries — with observable supersession events (superseded_count, webhooks) and edges that expire in lockstep.",
    icon: "Workflow",
    category: "memory",
    meta: "memory · shipped",
  },
  {
    title: "Multi-LLM Support",
    description:
      "Works with OpenAI, Anthropic, Azure, local models via Ollama, and any OpenAI-compatible endpoint. Route tasks to different providers based on cost, latency, or capability.",
    icon: "Brain",
    category: "llm",
    meta: "llm · shipped",
  },
  {
    title: "Human-in-the-Loop (Coming Soon)",
    description:
      "Approval gates for actions with external side effects — email, payments, API writes. Every escalation will be auditable and resumable. Currently in design.",
    icon: "Shield",
    category: "tools",
    meta: "tools · in design",
  },
  {
    title: "Tool Plugin System (Planned)",
    description:
      "A typed plugin interface to extend agent capabilities, with idempotent execution and structured observability. Internal abstractions exist; a public plugin API is on the roadmap.",
    icon: "Puzzle",
    category: "tools",
    meta: "tools · roadmap",
  },
  {
    title: "Deterministic Workflows (Planned)",
    description:
      "Stage-gated execution graphs for production workflows. Crash-safe and auditable transitions are on the roadmap.",
    icon: "Workflow",
    category: "tools",
    meta: "tools · roadmap",
  },
  {
    title: "Observability Built-In",
    description:
      "Every tool execution, LLM call, and workflow transition emits structured logs with latency, token counts, and cost estimates out of the box.",
    icon: "BarChart3",
    category: "observability",
    meta: "observability · shipped",
  },
  {
    title: "Prompt Versioning",
    description:
      "Prompt templates ship as versioned .jinja2 files declared in the worker manifest and cached at startup. Changes go through git, not a runtime API.",
    icon: "FileCode",
    category: "llm",
    meta: "llm · shipped",
  },
  {
    title: "Usage Tracking",
    description:
      "Rate limiting and quota enforcement built into the middleware layer. Usage metering and billing logic are planned for a future release.",
    icon: "CreditCard",
    category: "observability",
    meta: "observability · beta",
  },
];

export const categories: {
  key: Feature["category"];
  label: string;
  description: string;
}[] = [
  {
    key: "graph",
    label: "Graph Backends",
    description: "PostgreSQL-native, FalkorDB, and SurrealDB — all behind a single abstraction",
  },
  {
    key: "memory",
    label: "Agent Memory",
    description: "Persistent, structured memory that agents can reason over",
  },
  {
    key: "llm",
    label: "LLM Providers",
    description: "OpenAI, Anthropic, Azure, local models via Ollama, and any OpenAI-compatible endpoint",
  },
  {
    key: "tools",
    label: "Tool Ecosystem",
    description: "Webhook system, event-driven architecture, and planned plugin interfaces",
  },
  {
    key: "observability",
    label: "Observability",
    description: "Prometheus metrics, structured logging, and Grafana dashboards out of the box",
  },
];
