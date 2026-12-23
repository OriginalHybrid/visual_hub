import type { SystemDesignInput } from "../../../lib/sd-types";

export const deepResearch: SystemDesignInput = {
  slug: "deep-research",
  name: "Deep research copilot",
  tagline: "Multi-source research with verified citations",
  description:
    "A lead agent decomposes a question into sub-questions, then fans out to web search, enterprise RAG and read-only SQL warehouses. Results are deduplicated with MinHash, claims are extracted with verbatim quotes and checked by an NLI verifier, and the report synthesizer only ever sees verified claim ids, so it cannot invent a URL. Progress streams to the client over SSE.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["fan-out", "caching", "rate-limiting", "event-driven"],

  requirements: {
    functional: [
      "Decompose an ambiguous research prompt into a DAG of sub-questions",
      "Query web search, enterprise RAG and read-only SQL in parallel",
      "Deduplicate sources and extract verbatim evidence quotes",
      "Verify each claim against its quote with NLI entailment",
      "Stream progress and produce a cited Markdown/PDF report",
      "Respect source permissions for every retrieval",
    ],
    nonFunctional: [
      "> 98% claim-to-source entailment; zero fabricated URLs",
      "First progress token < 2 s; P95 report < 90 s",
      "Mandatory RBAC pre-filtering on internal sources",
      "500 concurrent jobs, ~15 sub-queries and ~100 pages each",
      "A failed source never fails the whole report",
    ],
  },

  apis: [
    {
      method: "POST",
      path: "/v1/research",
      purpose: "{ query, depth, allowedSources } → { jobId }",
    },
    { method: "GET", path: "/v1/research/{id}/events", purpose: "SSE: sub-question progress, sources scanned, claims verified" },
    { method: "GET", path: "/v1/research/{id}", purpose: "Status plus the report link when done" },
    { method: "POST", path: "/v1/research/{id}/cancel", purpose: "Stop a running job and discard its partial report" },
    { method: "GRPC", path: "SearchProvider.Query", purpose: "Internal web / RAG / SQL adapters with ACL context" },
  ],

  estimates: [
    { label: "Concurrent jobs", value: "500", derivation: "Enterprise deep-research peak" },
    { label: "Sub-queries per job", value: "≈ 15", derivation: "Planner DAG breadth" },
    { label: "Pages per job", value: "≈ 100", derivation: "Retrieved, parsed and deduplicated" },
    { label: "Fetch rate", value: "≈ 50 k/min", derivation: "500 jobs × 100 pages ÷ 1 min window at peak" },
    { label: "Report latency", value: "< 90 s P95", derivation: "Parallel retrieval dominates; synthesis streams" },
    { label: "Entailment threshold", value: "≥ 0.85", derivation: "NLI cross-encoder; below it the claim is dropped or flagged" },
  ],

  dataModel: [
    {
      entity: "Research job",
      store: "Relational DB",
      key: "jobId",
      fields: ["tenantId", "userId", "userGroups", "query", "status", "maxSources", "reportUri"],
      why: "Small, consistent job rows with ACL context",
    },
    {
      entity: "Sub-question",
      store: "Relational DB",
      key: "jobId + id",
      fields: ["question", "dependsOn", "status", "sourcesScanned", "claimsVerified"],
      why: "The planner DAG and per-node progress",
    },
    {
      entity: "Evidence claim",
      store: "Wide-column DB",
      key: "claimId",
      fields: ["jobId", "subQuestionId", "sourceUrl", "sourceTitle", "exactQuote", "normalizedClaim", "entailmentScore", "quoteSha256"],
      why: "The unit of verification and citation; append-only per job",
    },
    {
      entity: "Source page",
      store: "Object storage",
      key: "jobId + urlHash",
      fields: ["html", "text", "fetchedAt", "contentHash"],
      why: "Raw evidence for re-checking a claim without refetching",
    },
    {
      entity: "Report",
      store: "Object storage",
      key: "jobId + version",
      fields: ["markdown", "pdf", "claimMap", "createdAt"],
      why: "Streamed while being written, then immutable",
    },
    {
      entity: "Permission snapshot",
      store: "Relational DB",
      key: "jobId",
      fields: ["userGroups", "tenantId", "capturedAt"],
      why: "Every retrieval uses the same ACL snapshot for the whole job",
    },
  ],

  nodes: [
    { id: "client", kind: "web-client", label: "Client (SSE)", role: "Streams progress and reads the report" },
    { id: "api", kind: "api-gateway", label: "Research API", role: "Auth, job creation and the SSE stream" },
    { id: "rbac", kind: "identity", label: "RBAC / ACL", role: "Resolves user groups for pre-filtering" },
    { id: "planner", kind: "service", label: "Lead research agent", role: "Plans the sub-question DAG and dispatches workers" },
    { id: "web-search", kind: "partner-api", label: "Web search", role: "Brave / Serp / crawl providers" },
    { id: "fetcher", kind: "service", label: "Page fetcher", role: "Downloads and normalises pages, with a headless fallback" },
    { id: "rag", kind: "search", label: "Enterprise RAG", role: "Confluence, Drive, Slack and Jira with ACL filtering" },
    { id: "sql", kind: "data-warehouse", label: "SQL / BI worker", role: "Read-only queries against approved warehouses" },
    { id: "dedupe", kind: "stream-processor", label: "MinHash deduper", role: "Drops near-identical snippets (Jaccard ≥ 0.80)" },
    { id: "verifier", kind: "service", label: "Claim + NLI verifier", role: "Extracts quotes and checks entailment" },
    { id: "synth", kind: "service", label: "Report synthesizer", role: "Writes from verified claim ids only" },
    { id: "llm-router", kind: "service", label: "LLM router", role: "Planner, verifier and synthesizer models" },
    { id: "cache", kind: "cache", label: "Research cache", role: "Repeated sub-queries and page fetches" },
    { id: "report-store", kind: "object-storage", label: "Report store", role: "Markdown, PDF and the claim map" },
    { id: "events", kind: "event-stream", label: "Progress events", role: "Per-job progress and source counts" },
    { id: "analytics", kind: "data-warehouse", label: "Research analytics", role: "Source quality, drop reasons and latency" },
  ],

  edges: [
    { id: "client-api", from: "client", to: "api", label: "POST /research" },
    { id: "api-client", from: "api", to: "client", label: "SSE progress", protocol: "ws" },
    { id: "api-rbac", from: "api", to: "rbac", label: "Groups", protocol: "grpc" },
    { id: "api-planner", from: "api", to: "planner", label: "Start job", protocol: "grpc" },
    { id: "api-events", from: "api", to: "events", label: "Subscribe", protocol: "stream" },
    { id: "planner-cache", from: "planner", to: "cache", label: "Sub-query cache", protocol: "grpc" },
    { id: "planner-web-search", from: "planner", to: "web-search", label: "Search", protocol: "grpc" },
    { id: "planner-rag", from: "planner", to: "rag", label: "Internal search", protocol: "grpc" },
    { id: "planner-sql", from: "planner", to: "sql", label: "Read-only SQL", protocol: "grpc" },
    { id: "web-search-fetcher", from: "web-search", to: "fetcher", label: "URLs", protocol: "async" },
    { id: "fetcher-dedupe", from: "fetcher", to: "dedupe", label: "Snippets", protocol: "stream" },
    { id: "rag-dedupe", from: "rag", to: "dedupe", label: "Chunks", protocol: "stream" },
    { id: "sql-dedupe", from: "sql", to: "dedupe", label: "Rows", protocol: "stream" },
    { id: "dedupe-verifier", from: "dedupe", to: "verifier", label: "Unique sources", protocol: "stream" },
    { id: "verifier-llm-router", from: "verifier", to: "llm-router", label: "NLI batches", protocol: "grpc" },
    { id: "verifier-synth", from: "verifier", to: "synth", label: "Verified claims", protocol: "grpc" },
    { id: "synth-llm-router", from: "synth", to: "llm-router", label: "Write report", protocol: "grpc" },
    { id: "synth-report-store", from: "synth", to: "report-store", label: "Save report" },
    { id: "synth-events", from: "synth", to: "events", label: "Progress", protocol: "stream" },
    { id: "events-api", from: "events", to: "api", protocol: "stream" },
    { id: "events-analytics", from: "events", to: "analytics", protocol: "stream" },
  ],

  flows: [
    {
      id: "plan",
      name: "Plan a research job",
      steps: [
        { edge: "client-api", text: "The user submits a question and allowed sources." },
        { edge: "api-rbac", text: "The user's groups are resolved and snapshotted for the whole job." },
        { edge: "api-planner", text: "The lead agent starts and decomposes the question." },
        { edge: "planner-cache", text: "Repeated sub-queries hit the cache instead of the sources." },
      ],
    },
    {
      id: "gather",
      name: "Gather and verify evidence",
      steps: [
        { edge: "planner-web-search", text: "Parallel workers search the web and the internal sources." },
        { edge: "web-search-fetcher", text: "Result URLs are fetched and normalised." },
        { edge: "fetcher-dedupe", text: "Near-identical snippets are collapsed with MinHash." },
        { edge: "dedupe-verifier", text: "Unique sources go to claim extraction." },
        { edge: "verifier-llm-router", text: "Each claim is checked against its exact quote by the NLI model; unverifiable claims are dropped." },
      ],
    },
    {
      id: "report",
      name: "Write the report",
      steps: [
        { edge: "verifier-synth", text: "Only verified claims reach the synthesizer, as [C1]…[Cn]." },
        { edge: "synth-llm-router", text: "The model drafts with claim ids, never raw URLs." },
        { edge: "synth-report-store", text: "The deterministic post-processor resolves footnotes and strips unknown ids." },
        { edge: "synth-events", text: "Completion is emitted." },
        { edge: "events-api", text: "The API forwards it to the SSE stream." },
        { edge: "api-client", text: "The client renders the final report." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "SEO spam floods search results",
      fix: "Domain authority allow/blocklists plus MinHash deduplication before verification.",
      nodes: ["web-search", "dedupe"],
    },
    {
      problem: "Paywalls and JS-only pages yield empty chunks",
      fix: "Headless browser fallback and dropping chunks under ~100 content words.",
      nodes: ["fetcher"],
    },
    {
      problem: "Conflicting primary sources",
      fix: "Group verified claims by entity and metric, and emit an explicit conflicting-evidence section.",
      nodes: ["verifier", "synth"],
    },
    {
      problem: "Internal data leaks across permissions",
      fix: "ACL pre-filtering at query time, never post-filtering; the snapshot is fixed per job.",
      nodes: ["rag", "rbac"],
    },
    {
      problem: "A slow or rate-limited source stalls the job",
      fix: "Per-domain budgets, timeouts, partial results and a failed-source marker.",
      nodes: ["planner", "web-search"],
    },
    {
      problem: "Context grows with 100 pages",
      fix: "Keep quotes and claim ids, not full pages; the raw pages stay in object storage.",
      nodes: ["verifier", "synth"],
    },
  ],

  scaling: [
    "Fan out sub-questions as independent workers with a concurrency cap per provider.",
    "Cache search results and fetched pages by URL hash.",
    "Shard the vector index by tenant and ACL group.",
    "Pre-filter by ACL before scoring in every retrieval path.",
    "Stream progress events rather than polling job state.",
    "Run heavy parsing (PDF, OCR) in a separate worker pool.",
  ],

  extensions: [
    "Follow-up questions that reuse the evidence set.",
    "Charts and tables generated from verified SQL results.",
    "Source-quality feedback from users.",
    "Export to slides, docs or email.",
    "Cost budgets per job and per tenant.",
  ],
};
