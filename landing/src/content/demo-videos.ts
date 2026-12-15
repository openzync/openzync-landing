// ═══════════════════════════════════════════════════════════════════════════════
// OpenZync Landing — Demo Videos Data
// ═══════════════════════════════════════════════════════════════════════════════

export const VIDEO_BASE_URL = "https://media.openzync.tech";

export const DEFAULT_DEMO_VIDEO_ID = "walkthrough";

export interface DemoVideo {
  id: string;
  title: string;
  description: string;
  durationLabel: string;
  fileName: string;
  poster: string;
}

export const demoVideos: DemoVideo[] = [
  {
    id: "hero-film",
    title: "Hero Film",
    description:
      "OpenZync in ninety seconds — persistent, temporal memory for AI agents.",
    durationLabel: "1:32",
    fileName: "openzync-hero-film_16x9.mp4",
    poster: "/images/demo/hero-film.jpg",
  },
  {
    id: "walkthrough",
    title: "Product Walkthrough",
    description:
      "A complete tour: from raw episodes to retrieval across the memory graph.",
    durationLabel: "1:19",
    fileName: "openzync-walkthrough_16x9.mp4",
    poster: "/images/demo/walkthrough.jpg",
  },
  {
    id: "ingest",
    title: "Ingestion",
    description: "How episodes become facts, entities, and relationships.",
    durationLabel: "1:08",
    fileName: "openzync-ingest_16x9.mp4",
    poster: "/images/demo/ingest.jpg",
  },
  {
    id: "enrichment-gating",
    title: "Enrichment Gating",
    description:
      "The gate that decides what is worth remembering — and what to skip.",
    durationLabel: "1:45",
    fileName: "openzync-enrichment-gating_16x9.mp4",
    poster: "/images/demo/enrichment-gating.jpg",
  },
  {
    id: "structured-extraction",
    title: "Structured Extraction",
    description: "Turning conversations into structured facts and entities.",
    durationLabel: "1:00",
    fileName: "openzync-structured-extraction_16x9.mp4",
    poster: "/images/demo/structured-extraction.jpg",
  },
  {
    id: "supersession",
    title: "Supersession",
    description:
      "When facts change, the old ones are superseded — never silently deleted.",
    durationLabel: "1:08",
    fileName: "openzync-supersession_16x9.mp4",
    poster: "/images/demo/supersession.jpg",
  },
  {
    id: "graph",
    title: "Knowledge Graph",
    description: "A temporal graph of entities, facts, and their timelines.",
    durationLabel: "0:36",
    fileName: "openzync-graph_16x9.mp4",
    poster: "/images/demo/graph.jpg",
  },
  {
    id: "search",
    title: "Search & Retrieval",
    description: "Sub-50ms retrieval over the graph in production workloads.",
    durationLabel: "0:40",
    fileName: "openzync-search_16x9.mp4",
    poster: "/images/demo/search.jpg",
  },
  {
    id: "communities",
    title: "Communities",
    description: "Community detection over your memory graph.",
    durationLabel: "0:16",
    fileName: "openzync-communities_16x9.mp4",
    poster: "/images/demo/communities.jpg",
  },
  {
    id: "tour",
    title: "Complete Tour",
    description: "The long tour: every workflow, end to end, in eight minutes.",
    durationLabel: "8:13",
    fileName: "openzync-tour_16x9.mp4",
    poster: "/images/demo/tour.jpg",
  },
];
