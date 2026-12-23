import type { SystemDesignInput } from "../../../lib/sd-types";

export const guardrailsHarness: SystemDesignInput = {
  slug: "guardrails-harness",
  name: "Guardrails harness",
  tagline: "Screen prompts, tool output and streamed replies",
  description:
    "Every inbound prompt, retrieved chunk and outbound tool call passes layered filters: fast regex and PII detectors first, a policy engine second, and a small classifier only where it is needed. Tool output is tainted as untrusted, so a privileged call that uses it must be confirmed. The outbound stream is buffered for 12 tokens before flushing so a secret split across chunks is still caught and masked.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["authentication", "rate-limiting", "event-driven"],

  requirements: {
    functional: [
      "Screen inbound prompts, indirect RAG/web output and outbound tool calls",
      "Detect prompt injection, jailbreaks, secret/API-key leaks, PII and policy violations",
      "Mask secrets and PII in streamed output",
      "Track taint from untrusted sources into tool arguments",
      "Emit structured forensic events to SIEM",
      "Allow tenants to tune thresholds and blocklists",
    ],
    nonFunctional: [
      "P95 inline overhead < 40 ms",
      "False-positive block rate < 1%",
      "Fail closed for privileged tools, fail open for read-only chat only if configured",
      "No raw secret or PII in logs",
      "The LLM cannot disable or reinterpret the policy",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/screen", purpose: "{ stage, text, source, tenant } → { action, detections[] }" },
    { method: "POST", path: "/v1/tool-calls/{id}/validate", purpose: "Taint and policy check before execution" },
    { method: "GET", path: "/v1/detections/{id}", purpose: "Why something was blocked (hashed excerpt only)" },
    { method: "POST", path: "/v1/policies", purpose: "Tenant rule and threshold management" },
    { method: "GRPC", path: "Guard.Stream(buffer)", purpose: "Inline streaming redaction contract" },
  ],

  estimates: [
    { label: "Inline overhead", value: "< 40 ms P95", derivation: "Fast filters + cached classifiers" },
    { label: "False positives", value: "< 1%", derivation: "Tuned thresholds and allowlists" },
    { label: "Throughput", value: "1,000 req/s", derivation: "Per region with headroom" },
    { label: "Stream buffer", value: "12 tokens", derivation: "Catches secrets split across SSE chunks" },
    { label: "Detection layers", value: "3", derivation: "Regex/PII → policy → classifier" },
    { label: "SIEM events", value: "≈ 10 k/s", derivation: "Every detection, block and redaction" },
  ],

  dataModel: [
    {
      entity: "Detection event",
      store: "Event streaming",
      key: "eventId",
      fields: ["stage", "classifier", "score", "action", "pattern", "redactedCount", "tenantId"],
      why: "Forensics and tuning without storing the sensitive text",
    },
    {
      entity: "Policy rule",
      store: "Relational DB",
      key: "ruleId",
      fields: ["name", "stage", "expression", "action", "priority"],
      why: "Tenant-configurable, versioned and auditable",
    },
    {
      entity: "Taint label",
      store: "In-memory cache",
      key: "segmentId",
      fields: ["source (SYSTEM | USER | UNTRUSTED_TOOL)", "parentId"],
      why: "Decides whether a tool argument is directly tainted",
    },
    {
      entity: "Classifier cache",
      store: "In-memory cache",
      key: "textHash + model",
      fields: ["score", "TTL"],
      why: "Repeated system prompts and boilerplate are cheap to screen twice",
    },
    {
      entity: "Redaction pattern",
      store: "Relational DB",
      key: "patternId",
      fields: ["regex", "kind", "replacement"],
      why: "API keys, PANs, SSNs and emails evolve over time",
    },
    {
      entity: "SIEM payload",
      store: "Object storage",
      key: "eventId",
      fields: ["excerptHash", "metadata", "s3Uri"],
      why: "Investigators can request a controlled excerpt without logging it by default",
    },
  ],

  nodes: [
    { id: "client", kind: "web-client", label: "Client", role: "Sends prompts and receives the SSE stream" },
    { id: "ingress", kind: "api-gateway", label: "Ingress", role: "Auth, tenant resolution and request limits" },
    { id: "fast-filters", kind: "service", label: "Tier-1 filters", role: "Regex, Presidio PII and a small DeBERTa classifier" },
    { id: "policy", kind: "identity", label: "Policy engine", role: "Hard allow/deny and escalation rules" },
    { id: "llm", kind: "service", label: "LLM", role: "The model being protected" },
    { id: "tool-validator", kind: "service", label: "Tool-call taint validator", role: "Blocks privileged calls built from untrusted output" },
    { id: "redactor", kind: "service", label: "Sliding-window redactor", role: "Buffers 12 tokens before flushing masked text" },
    { id: "siem", kind: "event-stream", label: "SIEM audit", role: "Datadog / Splunk events" },
    { id: "cache", kind: "cache", label: "Classifier cache", role: "Scores keyed by text hash" },
  ],

  edges: [
    { id: "client-ingress", from: "client", to: "ingress", label: "Prompt" },
    { id: "ingress-fast-filters", from: "ingress", to: "fast-filters", label: "Screen", protocol: "grpc" },
    { id: "fast-filters-llm", from: "fast-filters", to: "llm", label: "Allow", protocol: "grpc" },
    { id: "fast-filters-policy", from: "fast-filters", to: "policy", label: "Block / escalate", protocol: "grpc" },
    { id: "fast-filters-cache", from: "fast-filters", to: "cache", label: "Classifier cache", protocol: "grpc" },
    { id: "fast-filters-siem", from: "fast-filters", to: "siem", label: "Detection", protocol: "stream" },
    { id: "llm-tool-validator", from: "llm", to: "tool-validator", label: "Tool call", protocol: "grpc" },
    { id: "tool-validator-redactor", from: "tool-validator", to: "redactor", label: "Outbound stream", protocol: "grpc" },
    { id: "redactor-client", from: "redactor", to: "client", label: "SSE" },
    { id: "tool-validator-siem", from: "tool-validator", to: "siem", label: "Taint block", protocol: "stream" },
    { id: "redactor-siem", from: "redactor", to: "siem", label: "Leak masked", protocol: "stream" },
  ],

  flows: [
    {
      id: "screen",
      name: "Screen a prompt",
      steps: [
        { edge: "client-ingress", text: "The prompt arrives with its tenant and source." },
        { edge: "ingress-fast-filters", text: "Regex, PII detection and a fast classifier run in parallel." },
        { edge: "fast-filters-llm", text: "A clean prompt is forwarded to the model." },
      ],
    },
    {
      id: "block",
      name: "Block a violation",
      steps: [
        { edge: "ingress-fast-filters", text: "A jailbreak pattern or a PAN is detected." },
        { edge: "fast-filters-policy", text: "The policy engine decides block or escalate for this tenant." },
        { edge: "fast-filters-siem", text: "A hashed forensic event goes to SIEM." },
      ],
    },
    {
      id: "stream",
      name: "Stream a safe reply",
      steps: [
        { edge: "llm-tool-validator", text: "The model streams a reply and maybe a tool call." },
        { edge: "tool-validator-redactor", text: "Tool arguments are checked for taint; the text goes through the 12-token buffer." },
        { edge: "redactor-client", text: "Masked tokens are flushed to the client as SSE." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "The latency budget is tiny",
      fix: "Fast filters first, classifiers in parallel with a cache, and a hard timeout with a safe default.",
      nodes: ["fast-filters", "cache"],
    },
    {
      problem: "Too many false positives",
      fix: "Per-tenant thresholds, allowlists and a review queue for escalations.",
      nodes: ["policy", "fast-filters"],
    },
    {
      problem: "A secret is split across stream chunks",
      fix: "Buffer 12 tokens before flushing and run the detectors on the window.",
      nodes: ["redactor"],
    },
    {
      problem: "Indirect injection from RAG or a web page",
      fix: "Taint every segment by source and require confirmation for privileged calls built from untrusted output.",
      nodes: ["tool-validator"],
    },
    {
      problem: "The client is slow and the buffer grows",
      fix: "A bounded buffer with back-pressure; close the stream rather than buffer unbounded.",
      nodes: ["redactor", "client"],
    },
    {
      problem: "Attackers evade a single classifier",
      fix: "Layer regex, PII, policy and ML; log the disagreements for tuning.",
      nodes: ["fast-filters", "policy"],
    },
  ],

  scaling: [
    "Filter workers are stateless and scale horizontally.",
    "Classifier results are cached by text hash.",
    "SIEM export is asynchronous and batched.",
    "Policies are per tenant and compiled once.",
    "The redactor runs at the edge next to the SSE stream.",
    "Model pools are separate from the protected LLM.",
  ],

  extensions: [
    "Multimodal screening for images and audio.",
    "Canary tokens to detect leakage early.",
    "Human review console for escalated events.",
    "Red-team corpora in CI.",
    "Region-specific PII patterns.",
  ],
};
