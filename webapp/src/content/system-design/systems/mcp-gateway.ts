import type { SystemDesignInput } from "../../../lib/sd-types";

export const mcpGateway: SystemDesignInput = {
  slug: "mcp-gateway",
  name: "MCP tool gateway",
  tagline: "One endpoint for hundreds of agent tools",
  description:
    "Hundreds of MCP servers are federated behind one gateway. Instead of attaching every tool schema to every prompt, the gateway exposes a single search_tools meta-tool: it filters by the caller's RBAC scopes, runs hybrid BM25 + dense search, and binds only the top few schemas for the next turn. Token exchange, schema validation and caching happen at the proxy, never in the model.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["authentication", "caching", "rate-limiting", "microservices"],

  requirements: {
    functional: [
      "Federate internal and third-party MCP servers behind one endpoint",
      "Semantic tool discovery without bloating the context window",
      "Per-user OAuth token exchange (STS) and RBAC before invocation",
      "Cache idempotent read-only tool outputs with a TTL",
      "Validate tool inputs and outputs against JSON Schema",
      "Audit every invocation with tenant and caller",
    ],
    nonFunctional: [
      "P99 proxy routing < 30 ms; discovery < 15 ms",
      "Zero cross-tenant credential leakage",
      "1,000+ registered tools and 5,000 tool calls/s peak",
      "A broken MCP server never takes down the gateway",
      "Tool output is untrusted data, never instructions",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/tools/search", purpose: "{ query, topK } → tool schemas the caller may use" },
    { method: "POST", path: "/v1/tools/{name}/invoke", purpose: "{ args, idempotencyKey } → result" },
    { method: "POST", path: "/v1/oauth/exchange", purpose: "Exchange the caller's token for a scoped server token" },
    { method: "GET", path: "/v1/tools", purpose: "Registered tools visible to the caller" },
    { method: "GET", path: "/v1/invocations/{id}", purpose: "Status, duration and audit reference" },
  ],

  estimates: [
    { label: "Registered tools", value: "1,000+", derivation: "Internal services plus third-party MCP servers" },
    { label: "Tool calls", value: "5,000/s peak", derivation: "Many agents sharing the gateway" },
    { label: "Routing overhead", value: "< 30 ms P99", derivation: "Excluding the tool's own work" },
    { label: "Discovery latency", value: "< 15 ms", derivation: "Hybrid index with a top-5 cut" },
    { label: "Token exchange", value: "< 10 ms", derivation: "Cached STS grants within their TTL" },
    { label: "Cross-tenant leaks", value: "0", derivation: "Tenant part of every cache and token key" },
  ],

  dataModel: [
    {
      entity: "Tool",
      store: "Relational DB",
      key: "serverId + toolName",
      fields: ["description", "inputSchema", "outputSchema", "scopes", "serverUrl", "version", "healthy"],
      why: "The registry is the source of truth for discovery and validation",
    },
    {
      entity: "Tool embedding",
      store: "Vector index",
      key: "toolId",
      fields: ["embedding", "description", "keywords"],
      why: "Dense half of hybrid discovery; rebuilt when a tool changes",
    },
    {
      entity: "Token grant",
      store: "Encrypted cache",
      key: "subject + serverId",
      fields: ["scopes", "accessToken", "expiresAt"],
      why: "Short-lived exchanged tokens, never logged",
    },
    {
      entity: "Cache entry",
      store: "In-memory cache",
      key: "tenant + tool + argsHash",
      fields: ["result", "TTL"],
      why: "Read-only idempotent calls repeat heavily; tenant in the key prevents leaks",
    },
    {
      entity: "Invocation",
      store: "Event streaming",
      key: "callId",
      fields: ["tenantId", "subject", "tool", "argsHash", "status", "latencyMs", "resultCode"],
      why: "Audit and abuse detection without storing arguments",
    },
    {
      entity: "Server health",
      store: "Time-series DB",
      key: "serverId",
      fields: ["errorRate", "p99", "circuitState"],
      why: "Circuit breaking and load shedding per MCP server",
    },
  ],

  nodes: [
    { id: "harness", kind: "service", label: "Agent harness", role: "Calls the meta-tool and invokes tools" },
    { id: "gateway", kind: "api-gateway", label: "MCP gateway", role: "Discovery, authz, validation and proxying" },
    { id: "tool-index", kind: "search", label: "Hybrid tool index", role: "BM25 + dense search over tool descriptions" },
    { id: "token-broker", kind: "identity", label: "OAuth STS broker", role: "Exchanges the caller token for a scoped server token" },
    { id: "schema-firewall", kind: "waf", label: "Schema & PII firewall", role: "Rejects malformed or sensitive arguments and outputs" },
    { id: "mcp-fleet", kind: "service", label: "MCP server fleet", role: "The actual tools (HTTP/SSE/stdio)" },
    { id: "registry", kind: "relational-db", label: "Tool registry", role: "Schemas, scopes, versions and health" },
    { id: "cache", kind: "cache", label: "Read cache", role: "Idempotent read-only results with a TTL" },
    { id: "audit", kind: "event-stream", label: "Invocation audit", role: "Tenant, tool, latency and result code" },
  ],

  edges: [
    { id: "harness-gateway", from: "harness", to: "gateway", label: "search_tools / call", protocol: "grpc" },
    { id: "gateway-tool-index", from: "gateway", to: "tool-index", label: "Semantic discovery", protocol: "grpc" },
    { id: "registry-tool-index", from: "registry", to: "tool-index", label: "Index tools", protocol: "stream" },
    { id: "gateway-registry", from: "gateway", to: "registry", label: "Catalog + scopes", protocol: "grpc" },
    { id: "gateway-token-broker", from: "gateway", to: "token-broker", label: "Token exchange", protocol: "grpc" },
    { id: "token-broker-mcp-fleet", from: "token-broker", to: "mcp-fleet", label: "Scoped token", protocol: "grpc" },
    { id: "gateway-schema-firewall", from: "gateway", to: "schema-firewall", label: "Validate", protocol: "grpc" },
    { id: "schema-firewall-mcp-fleet", from: "schema-firewall", to: "mcp-fleet", label: "Forward", protocol: "grpc" },
    { id: "gateway-cache", from: "gateway", to: "cache", label: "Read-only hit", protocol: "grpc" },
    { id: "mcp-fleet-gateway", from: "mcp-fleet", to: "gateway", label: "Response", protocol: "grpc" },
    { id: "gateway-audit", from: "gateway", to: "audit", label: "Invocation", protocol: "stream" },
  ],

  flows: [
    {
      id: "discover",
      name: "Discover a tool",
      steps: [
        { edge: "harness-gateway", text: "The model calls search_tools('refund a customer')." },
        { edge: "gateway-tool-index", text: "The gateway filters by the caller's scopes and runs hybrid search." },
        { edge: "gateway-registry", text: "Only the top-5 schemas are fetched and bound for the next turn." },
      ],
    },
    {
      id: "invoke",
      name: "Invoke a tool",
      steps: [
        { edge: "harness-gateway", text: "The model emits a structured tool call." },
        { edge: "gateway-token-broker", text: "The caller's token is exchanged for a server-scoped token." },
        { edge: "token-broker-mcp-fleet", text: "The grant is cached until it expires." },
        { edge: "gateway-schema-firewall", text: "Arguments are validated and scanned for secrets/PII." },
        { edge: "schema-firewall-mcp-fleet", text: "The call is forwarded to the MCP server." },
        { edge: "mcp-fleet-gateway", text: "The response is checked against the output schema." },
        { edge: "gateway-audit", text: "The invocation is audited without its arguments." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Hundreds of tool schemas bloat the prompt",
      fix: "A single meta-tool plus top-k discovery keeps the context small.",
      nodes: ["tool-index", "harness"],
    },
    {
      problem: "Cross-tenant token leakage",
      fix: "Per-subject STS grants with tenant in the key, encrypted at rest and never logged.",
      nodes: ["token-broker", "gateway"],
    },
    {
      problem: "Malicious tool output steers the agent",
      fix: "Treat output as untrusted content; taint-track it so privileged calls need confirmation.",
      nodes: ["mcp-fleet", "schema-firewall"],
    },
    {
      problem: "Cache poisoning across users",
      fix: "Tenant and argument hash in the cache key, and only cache read-only tools.",
      nodes: ["cache"],
    },
    {
      problem: "One MCP server goes down",
      fix: "Per-server health, circuit breakers and discovery that hides unhealthy tools.",
      nodes: ["mcp-fleet", "registry"],
    },
    {
      problem: "Schema drift breaks agents",
      fix: "Versioned schemas and validation on both input and output.",
      nodes: ["registry", "schema-firewall"],
    },
  ],

  scaling: [
    "The gateway is stateless and scales horizontally.",
    "The tool index shards by tenant and rebuilds on registry changes.",
    "Token grants are cached with a short TTL.",
    "MCP servers scale per tool, isolated from each other.",
    "Audit is partitioned by tenant and time.",
    "Per-tenant rate limits protect the fleet.",
  ],

  extensions: [
    "Tool quality scores from success rates.",
    "Server-side MCP resource subscriptions.",
    "Per-tool cost budgets.",
    "A playground for testing tools before agents use them.",
    "Signed tool manifests.",
  ],
};
