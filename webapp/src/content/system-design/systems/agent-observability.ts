import type { SystemDesignInput } from "../../../lib/sd-types";

export const agentObservability: SystemDesignInput = {
  slug: "agent-observability",
  name: "Agent observability",
  tagline: "Traces, tokens and cost attribution for every agent run",
  description:
    "The OTel GenAI SDK emits spans for model calls, tool calls and sub-agents. A collector scrubs PII, Kafka buffers the stream, and ClickHouse stores the spans while large prompts and completions go to Parquet in object storage. A cost service joins spans with effective-dated price tables so every tenant, feature and model line is attributable to the cent.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["event-driven", "sharding", "caching"],

  requirements: {
    functional: [
      "Ingest OTel GenAI spans: model, tokens, tool args, errors, latency",
      "Reconstruct nested multi-agent execution DAGs and waterfalls",
      "Compute cost per tenant, feature, user and model in real time",
      "Query traces by tenant, time, status and model",
      "Retain 90 days hot and 1 year cold",
      "Scrub PII and secrets before storage",
    ],
    nonFunctional: [
      "100,000 spans/s peak",
      "< 2 ms async SDK overhead on the agent hot path",
      "Cost accuracy to the cent with effective-dated prices",
      "Query latency under a second for a trace or an hour of cost",
      "Ingest 99.9% available; spans are dropped only under explicit sampling",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/spans", purpose: "OTLP/HTTP span batches from the SDK" },
    { method: "GET", path: "/v1/traces/{traceId}", purpose: "Full span tree with a waterfall" },
    { method: "GET", path: "/v1/costs?tenant=&from=&to=&groupBy=", purpose: "Cost rollups by feature, model or user" },
    { method: "GET", path: "/v1/models/pricing", purpose: "Current and historical price table" },
    { method: "POST", path: "/v1/pricing", purpose: "Admin: add a price version" },
  ],

  estimates: [
    { label: "Span throughput", value: "100 k/s peak", derivation: "Model calls + tool calls + sub-agents" },
    { label: "SDK overhead", value: "< 2 ms", derivation: "Async batch export on the hot path" },
    { label: "Payload threshold", value: "8 KB", derivation: "Bigger prompts/completions go to S3" },
    { label: "Hot retention", value: "90 days", derivation: "ClickHouse TTL for analytical queries" },
    { label: "Cold retention", value: "1 year", derivation: "S3 Parquet for audit and replay" },
    { label: "Cost accuracy", value: "to the cent", derivation: "Effective-dated rates per model and token type" },
  ],

  dataModel: [
    {
      entity: "Span",
      store: "ClickHouse",
      key: "tenantId + traceId + spanId",
      fields: ["parentSpanId", "name", "model", "inputTokens", "cachedTokens", "outputTokens", "latencyMs", "status", "payloadRef"],
      why: "Columnar scans for waterfalls and cost, partitioned by month",
    },
    {
      entity: "Payload",
      store: "Object storage (Parquet + Zstd)",
      key: "payloadSha256",
      fields: ["prompt", "completion", "toolArgs", "toolResult"],
      why: "Large, deduplicated blobs kept out of the analytical store",
    },
    {
      entity: "Price",
      store: "Relational DB",
      key: "modelId + effectiveDate",
      fields: ["uncachedInput", "cachedInput", "output", "reasoning"],
      why: "Cost must be reproducible for old spans when prices change",
    },
    {
      entity: "Cost rollup",
      store: "ClickHouse",
      key: "tenantId + feature + hour",
      fields: ["inputCost", "outputCost", "cachedSavings", "totalCost"],
      why: "Pre-aggregated for dashboards and budget alerts",
    },
    {
      entity: "Trace summary",
      store: "ClickHouse",
      key: "traceId",
      fields: ["rootSpan", "agentCount", "totalMs", "totalCost", "status"],
      why: "One row per trace makes the trace list fast",
    },
    {
      entity: "Redaction event",
      store: "Event streaming",
      key: "spanId",
      fields: ["kind", "count", "pattern"],
      why: "Proves PII was scrubbed without storing the value",
    },
  ],

  nodes: [
    { id: "sdk", kind: "service", label: "OTel GenAI SDK", role: "Emits spans asynchronously from the agent" },
    { id: "collector", kind: "stream-processor", label: "OTel collector", role: "Batches, samples and scrubs PII" },
    { id: "kafka", kind: "event-stream", label: "Kafka", role: "Durable span buffer" },
    { id: "clickhouse", kind: "data-warehouse", label: "ClickHouse spans", role: "Analytical store with a 90-day TTL" },
    { id: "s3", kind: "object-storage", label: "S3 Parquet payloads", role: "Large prompts and completions" },
    { id: "pricing", kind: "relational-db", label: "Model price table", role: "Effective-dated rates per token type" },
    { id: "cost", kind: "service", label: "Cost attribution", role: "Joins spans with prices into rollups" },
    { id: "query-api", kind: "api-gateway", label: "Trace query API", role: "Traces, spans and cost queries" },
    { id: "dashboard", kind: "web-client", label: "Dashboards", role: "Waterfalls, cost charts and budgets" },
    { id: "alerts", kind: "observability", label: "Alerting", role: "SLO burn, error spikes and budget overruns" },
  ],

  edges: [
    { id: "sdk-collector", from: "sdk", to: "collector", label: "OTLP", protocol: "stream" },
    { id: "collector-kafka", from: "collector", to: "kafka", protocol: "stream" },
    { id: "kafka-clickhouse", from: "kafka", to: "clickhouse", protocol: "stream" },
    { id: "kafka-s3", from: "kafka", to: "s3", label: "Large payloads", protocol: "stream" },
    { id: "kafka-cost", from: "kafka", to: "cost", protocol: "stream" },
    { id: "cost-pricing", from: "cost", to: "pricing", label: "Lookup rates", protocol: "grpc" },
    { id: "cost-clickhouse", from: "cost", to: "clickhouse", label: "Write rollups", protocol: "grpc" },
    { id: "clickhouse-query-api", from: "clickhouse", to: "query-api", label: "SQL", protocol: "grpc" },
    { id: "dashboard-query-api", from: "dashboard", to: "query-api", label: "Search" },
    { id: "alerts-clickhouse", from: "alerts", to: "clickhouse", label: "SLO queries", protocol: "grpc" },
  ],

  flows: [
    {
      id: "ingest",
      name: "Ingest a span",
      steps: [
        { edge: "sdk-collector", text: "The SDK exports a batched span for an LLM call." },
        { edge: "collector-kafka", text: "The collector scrubs PII, samples if configured, and publishes." },
        { edge: "kafka-clickhouse", text: "ClickHouse ingests the row; big payloads go to S3 instead." },
      ],
    },
    {
      id: "query",
      name: "Inspect a trace",
      steps: [
        { edge: "dashboard-query-api", text: "An engineer searches by trace id or error." },
        { edge: "clickhouse-query-api", text: "The API runs a bounded SQL query over the span table and returns the tree." },
      ],
    },
    {
      id: "cost",
      name: "Attribute cost",
      steps: [
        { edge: "kafka-cost", text: "The cost service consumes usage spans." },
        { edge: "cost-pricing", text: "It looks up the price effective on the span date." },
        { edge: "cost-clickhouse", text: "It writes per-tenant/feature/hour rollups for dashboards and budgets." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Span volume overwhelms the analytical store",
      fix: "Async batching, tail sampling of successful traces, columnar compression and a TTL.",
      nodes: ["sdk", "clickhouse"],
    },
    {
      problem: "Huge prompts and completions",
      fix: "Offload payloads above 8 KB to Parquet in object storage and store the URI + hash.",
      nodes: ["kafka", "s3"],
    },
    {
      problem: "Cost is wrong after a price change",
      fix: "Effective-dated price versions joined on the span timestamp.",
      nodes: ["pricing", "cost"],
    },
    {
      problem: "PII reaches storage",
      fix: "Scrub in the collector before Kafka; record only redaction counts.",
      nodes: ["collector"],
    },
    {
      problem: "High-cardinality attributes",
      fix: "Bound the attribute set and drop unbounded ones like raw prompt text.",
      nodes: ["collector", "clickhouse"],
    },
    {
      problem: "Reconstructing multi-agent DAGs",
      fix: "Parent span ids plus trace summaries; never infer from timestamps alone.",
      nodes: ["clickhouse"],
    },
  ],

  scaling: [
    "Kafka partitions by tenant and trace id.",
    "ClickHouse shards by tenant with replicas per zone.",
    "The collector autoscales on CPU and queue depth.",
    "S3 lifecycle moves payloads to colder tiers.",
    "The SDK is async and bounded so agents are never blocked.",
    "Query APIs cache trace summaries for dashboards.",
  ],

  extensions: [
    "Evaluation scores attached to spans.",
    "Prompt/response diffing across model versions.",
    "Anomaly detection on latency and cost.",
    "Per-feature budget alerts.",
    "OpenTelemetry-compatible export to third-party APMs.",
  ],
};
