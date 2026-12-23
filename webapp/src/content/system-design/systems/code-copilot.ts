import type { SystemDesignInput } from "../../../lib/sd-types";

export const codeCopilot: SystemDesignInput = {
  slug: "code-copilot",
  name: "Codebase copilot",
  tagline: "Inline completions with a prefix cache",
  description:
    "The IDE debounces keystrokes and sends a fill-in-the-middle request to the nearest edge PoP. The assembler retrieves repo context, packs the static prefix first and the FIM markers last, and calls a vLLM/SGLang cluster whose radix KV cache reuses the shared prefix across consecutive keystrokes. A new request id cancels the previous GPU decode, so stale completions never waste tokens.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["caching", "prefix-trie", "back-pressure"],

  requirements: {
    functional: [
      "Inline fill-in-the-middle completions while typing",
      "Multi-file chat and edits with repo context",
      "Respect .gitignore and private repo boundaries",
      "Stream tokens and cancel stale requests",
      "Support multiple languages and editors",
    ],
    nonFunctional: [
      "P95 end-to-end completion < 200 ms",
      "Zero customer code retained for training",
      "Abort stale GPU decode immediately on a new keystroke",
      "KV cache hit rate > 75% across consecutive keystrokes",
      "99.99% availability with region isolation",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/completions", purpose: "{ prefix, suffix, fileContext, repoId, requestId } → streamed tokens" },
    { method: "POST", path: "/v1/chat", purpose: "Multi-file chat with retrieved context" },
    { method: "POST", path: "/v1/repos/{id}/index", purpose: "Rebuild or update the repo context index" },
    { method: "WS", path: "/v1/stream/{requestId}", purpose: "Streamed completion and cancellation" },
    { method: "GET", path: "/v1/usage", purpose: "Accepted completions and latency per user/day" },
  ],

  estimates: [
    { label: "P95 latency", value: "< 200 ms", derivation: "60 ms debounce + assemble + TTFT + stream" },
    { label: "Debounce", value: "60 ms", derivation: "Client waits before sending" },
    { label: "KV cache hit", value: "> 75%", derivation: "Static prefix first, FIM tokens last" },
    { label: "Developers", value: "1 M", derivation: "Across tenants" },
    { label: "Completions", value: "20 k/s peak", derivation: "1 M developers typing in bursts" },
    { label: "Regions", value: "3+", derivation: "Data residency and latency" },
  ],

  dataModel: [
    {
      entity: "Completion request",
      store: "Event streaming",
      key: "requestId",
      fields: ["prefixHash", "suffixHash", "repoId", "contextTokens", "latencyMs", "accepted"],
      why: "Privacy-preserving telemetry without storing code",
    },
    {
      entity: "Repo context",
      store: "Search index",
      key: "repoId + file",
      fields: ["symbols", "embeddings", "imports", "gitignore"],
      why: "Retrieval for multi-file context, respecting ignored paths",
    },
    {
      entity: "KV prefix",
      store: "GPU cache",
      key: "promptPrefixHash",
      fields: ["blockRefs", "lastUsed"],
      why: "Radix attention reuses the shared prefix between keystrokes",
    },
    {
      entity: "Deployment",
      store: "Relational DB",
      key: "deploymentId",
      fields: ["model", "gpuType", "region", "version", "weightSha"],
      why: "Which model runs where, for routing and reproducibility",
    },
    {
      entity: "Telemetry aggregate",
      store: "Time-series DB",
      key: "day + language",
      fields: ["acceptanceRate", "p95", "tokensSaved"],
      why: "Product quality without per-developer code",
    },
    {
      entity: "User settings",
      store: "Relational DB",
      key: "userId",
      fields: ["privacyMode", "tenantId", "indexEnabled"],
      why: "Privacy mode and repo-boundary enforcement",
    },
  ],

  nodes: [
    { id: "ide", kind: "web-client", label: "IDE extension", role: "Debounce, FIM assembly hint and cancellation" },
    { id: "edge", kind: "cdn", label: "Edge PoP", role: "HTTP/2 termination near the developer" },
    { id: "assembler", kind: "service", label: "Prefix / FIM assembler", role: "Retrieval, prompt layout and request ids" },
    { id: "vllm", kind: "service", label: "vLLM / SGLang cluster", role: "Batched inference with radix attention" },
    { id: "kv-cache", kind: "cache", label: "Radix KV prefix cache", role: "Reuses the static prompt prefix" },
    { id: "repo-index", kind: "search", label: "Repo context index", role: "Symbols, embeddings and imports" },
    { id: "gpu-pool", kind: "service", label: "GPU pool", role: "Accelerators with model weights resident" },
    { id: "telemetry", kind: "event-stream", label: "Telemetry", role: "Latency, acceptance and cancellation events" },
    { id: "metrics", kind: "observability", label: "Metrics", role: "TTFT, cache hit rate, GPU utilisation" },
  ],

  edges: [
    { id: "ide-edge", from: "ide", to: "edge", label: "HTTPS/2" },
    { id: "edge-assembler", from: "edge", to: "assembler", protocol: "grpc" },
    { id: "edge-ide", from: "edge", to: "ide", label: "Stream tokens" },
    { id: "assembler-repo-index", from: "assembler", to: "repo-index", label: "Context", protocol: "grpc" },
    { id: "assembler-vllm", from: "assembler", to: "vllm", label: "FIM prompt", protocol: "grpc" },
    { id: "vllm-kv-cache", from: "vllm", to: "kv-cache", label: "KV prefix", protocol: "grpc" },
    { id: "vllm-gpu-pool", from: "vllm", to: "gpu-pool", label: "Decode", protocol: "grpc" },
    { id: "assembler-telemetry", from: "assembler", to: "telemetry", label: "Request events", protocol: "stream" },
    { id: "telemetry-metrics", from: "telemetry", to: "metrics", protocol: "stream" },
  ],

  flows: [
    {
      id: "complete",
      name: "Complete code",
      steps: [
        { edge: "ide-edge", text: "After 60 ms of silence the IDE sends prefix, suffix and request id." },
        { edge: "edge-assembler", text: "The nearest PoP routes it to an assembler." },
        { edge: "assembler-repo-index", text: "Relevant symbols and open tabs are retrieved, respecting .gitignore." },
        { edge: "assembler-vllm", text: "The prompt puts static context first and FIM markers last." },
        { edge: "vllm-kv-cache", text: "The radix cache reuses the shared prefix from the previous keystroke." },
        { edge: "vllm-gpu-pool", text: "Only the new middle tokens are decoded and streamed back." },
      ],
    },
    {
      id: "stream",
      name: "Stream and record",
      steps: [
        { edge: "edge-ide", text: "Tokens stream into the editor as they are produced." },
        { edge: "assembler-telemetry", text: "Latency, cache hit and acceptance events are recorded without code." },
        { edge: "telemetry-metrics", text: "Dashboards watch TTFT and GPU utilisation." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "The 200 ms budget is tight",
      fix: "Edge termination, prefix caching, small models for short completions and immediate cancellation.",
      nodes: ["edge", "kv-cache", "vllm"],
    },
    {
      problem: "GPU cost per keystroke",
      fix: "Continuous batching, autoscaling on queue depth and caching the static prefix.",
      nodes: ["gpu-pool", "vllm"],
    },
    {
      problem: "Stale completions waste compute",
      fix: "Monotonic request ids; a new request sends a stream reset that aborts the decode.",
      nodes: ["ide", "assembler", "vllm"],
    },
    {
      problem: "Context bloats the prompt",
      fix: "Retrieve top-k symbols and a repo map instead of pasting whole files.",
      nodes: ["repo-index", "assembler"],
    },
    {
      problem: "Privacy and repo boundaries",
      fix: "No code retention, gitignore filtering, tenant isolation and per-region deployment.",
      nodes: ["repo-index", "telemetry"],
    },
    {
      problem: "KV cache thrashing across users",
      fix: "Per-model cache partitions and eviction by recency and block sharing.",
      nodes: ["kv-cache", "vllm"],
    },
  ],

  scaling: [
    "Terminate at edge PoPs in each region.",
    "GPU clusters per region with model replicas.",
    "Shard the repo index by tenant and repository.",
    "Sample telemetry and aggregate per day.",
    "Autoscale on GPU queue depth and TTFT.",
    "Evict KV blocks by recency and reference count.",
  ],

  extensions: [
    "Agentic multi-file edits with tests.",
    "Language-specific fine-tunes.",
    "On-prem deployment for regulated customers.",
    "Chat with repository-wide context.",
    "Acceptance-aware ranking of completions.",
  ],
};
