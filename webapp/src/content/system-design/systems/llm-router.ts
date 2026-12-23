import type { SystemDesignInput } from "../../../lib/sd-types";

export const llmRouter: SystemDesignInput = {
  slug: "llm-router",
  name: "LLM router",
  tagline: "One proxy across providers with a semantic cache",
  description:
    "A single OpenAI-compatible gateway fronts OpenAI, Anthropic, Gemini and self-hosted vLLM. A complexity classifier sends easy calls to a cheap model, a tenant-isolated semantic cache absorbs repeats, and per-provider EWMA health scores drive circuit breakers and hedging. Every call records tokens and cost without logging prompts.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["caching", "back-pressure", "rate-limiting", "multi-region"],

  requirements: {
    functional: [
      "Unified OpenAI-compatible API across cloud and self-hosted providers",
      "Failover and hedging on 429, 5xx and slow TTFT",
      "Exact and semantic caching with strict tenant isolation",
      "Complexity-based routing to a cheap or frontier model",
      "Per-tenant quotas and cost reporting",
      "Streaming responses with cancellation",
    ],
    nonFunctional: [
      "< 10 ms P99 routing overhead (excluding the model)",
      "99.99% gateway availability",
      "20,000 RPM peak",
      "> 30% cache hit rate on repetitive enterprise workflows",
      "No cross-tenant data in any cache entry",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/chat/completions", purpose: "OpenAI-compatible chat (stream or JSON)" },
    { method: "GET", path: "/v1/models", purpose: "Available models and capabilities" },
    { method: "GET", path: "/v1/usage", purpose: "Tokens and cost by tenant, model and day" },
    { method: "POST", path: "/v1/admin/providers/{id}", purpose: "Enable, disable or reorder a provider" },
    { method: "GRPC", path: "Provider.Chat(stream)", purpose: "Internal adapter contract" },
  ],

  estimates: [
    { label: "Peak traffic", value: "20 k RPM", derivation: "Enterprise agent fleets" },
    { label: "Providers", value: "8+", derivation: "Cloud and self-hosted models" },
    { label: "Routing overhead", value: "< 10 ms P99", derivation: "Cache lookup + classifier + breaker" },
    { label: "Availability", value: "99.99%", derivation: "Gateway SLO" },
    { label: "Cache hit rate", value: "> 30%", derivation: "Repetitive classification and extraction" },
    { label: "Cost saved", value: "≈ 25%", derivation: "Cache plus cheap-model routing" },
  ],

  dataModel: [
    {
      entity: "Provider health",
      store: "Time-series DB",
      key: "provider + model + region",
      fields: ["ttftEwma", "errRateEwma", "circuitState", "halfOpenAt"],
      why: "EWMA drives shedding, failover and half-open probes",
    },
    {
      entity: "Cache entry",
      store: "In-memory cache",
      key: "tenant bucket + embedding",
      fields: ["response", "similarity", "modelTier", "temperatureBucket", "TTL"],
      why: "The bucket is a hash of tenant and system prompt, so no cross-tenant hit is possible",
    },
    {
      entity: "Price",
      store: "Relational DB",
      key: "model + effectiveDate",
      fields: ["uncachedInput", "cachedInput", "output", "reasoning"],
      why: "Cost is computed from effective-dated rates, never hard-coded in the gateway",
    },
    {
      entity: "Usage event",
      store: "Event streaming",
      key: "requestId",
      fields: ["tenantId", "workload", "model", "inputTokens", "cachedTokens", "outputTokens", "costUsd", "latencyMs"],
      why: "Billing and dashboards consume this; prompts are never included",
    },
    {
      entity: "Route policy",
      store: "Relational DB",
      key: "tenantId + workload",
      fields: ["modelTier", "maxCost", "fallbackOrder", "hedgeDelayMs"],
      why: "Per-workload quality/cost trade-offs",
    },
    {
      entity: "Provider credential",
      store: "Secret vault",
      key: "tenantId + provider",
      fields: ["encryptedKey", "quota", "region"],
      why: "Keys are decrypted only in the adapter process",
    },
  ],

  nodes: [
    { id: "client", kind: "service", label: "Client / harness", role: "Calls the OpenAI-compatible API" },
    { id: "gateway", kind: "api-gateway", label: "LLM gateway", role: "Auth, cache, classifier, breaker and streaming" },
    { id: "semantic-cache", kind: "cache", label: "Semantic cache", role: "Tenant-bucketed exact and embedding matches" },
    { id: "classifier", kind: "ml-platform", label: "Complexity classifier", role: "Routes simple calls to a cheap tier" },
    { id: "breaker", kind: "coordination", label: "Circuit breakers", role: "Per provider/model/region state" },
    { id: "health", kind: "time-series-db", label: "Health metrics", role: "TTFT and error EWMAs" },
    { id: "adapters", kind: "service", label: "Provider adapters", role: "Normalise errors, streaming and token counts" },
    { id: "openai", kind: "partner-api", label: "OpenAI", role: "Hosted frontier models" },
    { id: "anthropic", kind: "partner-api", label: "Anthropic", role: "Hosted frontier models" },
    { id: "gemini", kind: "partner-api", label: "Gemini", role: "Hosted frontier models" },
    { id: "vllm", kind: "service", label: "Self-hosted vLLM", role: "Fine-tuned and private models" },
    { id: "audit", kind: "event-stream", label: "Usage log", role: "Tokens, cost and latency per request" },
  ],

  edges: [
    { id: "client-gateway", from: "client", to: "gateway", label: "Chat request", protocol: "grpc" },
    { id: "gateway-semantic-cache", from: "gateway", to: "semantic-cache", label: "Lookup", protocol: "grpc" },
    { id: "semantic-cache-gateway", from: "semantic-cache", to: "gateway", label: "Hit", protocol: "grpc" },
    { id: "gateway-classifier", from: "gateway", to: "classifier", label: "Classify", protocol: "grpc" },
    { id: "gateway-breaker", from: "gateway", to: "breaker", label: "Health gate", protocol: "grpc" },
    { id: "health-breaker", from: "health", to: "breaker", label: "EWMA scores", protocol: "grpc" },
    { id: "gateway-adapters", from: "gateway", to: "adapters", label: "Route", protocol: "grpc" },
    { id: "adapters-openai", from: "adapters", to: "openai", label: "HTTPS" },
    { id: "adapters-anthropic", from: "adapters", to: "anthropic", label: "HTTPS" },
    { id: "adapters-gemini", from: "adapters", to: "gemini", label: "HTTPS" },
    { id: "adapters-vllm", from: "adapters", to: "vllm", label: "gRPC" , protocol: "grpc" },
    { id: "adapters-health", from: "adapters", to: "health", label: "Report latency", protocol: "grpc" },
    { id: "adapters-audit", from: "adapters", to: "audit", label: "Usage", protocol: "stream" },
  ],

  flows: [
    {
      id: "route",
      name: "Route a request",
      steps: [
        { edge: "client-gateway", text: "The harness sends a chat request." },
        { edge: "gateway-semantic-cache", text: "The gateway hashes tenant + system prompt + temperature bucket and looks inside that bucket only." },
        { edge: "gateway-classifier", text: "On a miss, a small classifier estimates task difficulty." },
        { edge: "gateway-breaker", text: "Providers with an open breaker are skipped." },
        { edge: "gateway-adapters", text: "The chosen provider adapter is called with streaming enabled." },
        { edge: "adapters-openai", text: "The upstream model streams tokens back through the gateway." },
      ],
    },
    {
      id: "cache-hit",
      name: "Serve a cache hit",
      steps: [
        { edge: "client-gateway", text: "A repeated extraction request arrives." },
        { edge: "gateway-semantic-cache", text: "The nearest entry in the tenant bucket is ≥ 0.96 similar." },
        { edge: "semantic-cache-gateway", text: "The cached response is returned without calling any provider." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "A provider outage cascades",
      fix: "Per-provider circuit breakers from EWMA error/TTFT, with half-open probes every 15 s.",
      nodes: ["breaker", "health"],
    },
    {
      problem: "Semantic cache leaks across tenants",
      fix: "Bucket by tenant + system-prompt hash + model tier + temperature; require high similarity.",
      nodes: ["semantic-cache"],
    },
    {
      problem: "Semantic false positives",
      fix: "Exact prefix check first, a 0.96 cosine floor, and never cache tool-calling turns.",
      nodes: ["semantic-cache", "gateway"],
    },
    {
      problem: "Cost grows with frontier calls",
      fix: "Complexity routing, prompt caching and per-workload budgets.",
      nodes: ["classifier", "gateway"],
    },
    {
      problem: "Provider rate limits",
      fix: "Queue with back-pressure, return 429 with Retry-After, and hedge only after the p95 TTFT.",
      nodes: ["gateway", "adapters"],
    },
    {
      problem: "Tail latency of one provider",
      fix: "Hedged requests to a second provider once the first crosses its threshold.",
      nodes: ["gateway", "adapters"],
    },
  ],

  scaling: [
    "The gateway is stateless and scales horizontally per region.",
    "Adapter connection pools are sized per provider.",
    "The cache is a Redis cluster sharded by tenant bucket.",
    "Health metrics are sampled per provider/model/region.",
    "Per-tenant quotas and concurrency limits protect providers.",
    "Route to the nearest region, with cross-region fallback.",
  ],

  extensions: [
    "Prompt-aware model selection with offline evaluation.",
    "Response quality feedback and A/B routing.",
    "Batch API for offline jobs.",
    "Local embeddings and reranking.",
    "Fine-grained per-feature budgets.",
  ],
};
