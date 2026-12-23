import type { SystemDesignInput } from "../../../lib/sd-types";

export const agentHarnessRuntime: SystemDesignInput = {
  slug: "agent-harness-runtime",
  name: "Agent harness runtime",
  tagline: "Durable execution, replay and fork for agent loops",
  description:
    "The harness is an event-sourced runtime for agent loops. Every LLM call and tool result is appended to an immutable log; workers are stateless and rebuild state from that log. A run can pause for hours waiting for a human, then resume on another worker, replay deterministically, or fork from step N with edited context. Side effects are guarded by idempotency keys stored alongside the events.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["event-driven", "idempotency", "back-pressure", "change-data-capture"],

  requirements: {
    functional: [
      "Execute multi-turn agent loops with parallel tool calls and streaming",
      "Persist an immutable event after every LLM call and tool result",
      "Pause and resume for human approval across hours or days",
      "Replay a run deterministically and inspect any step",
      "Fork from step N with edited context",
      "Expose SSE progress and structured JSON outputs",
    ],
    nonFunctional: [
      "Zero lost state on worker crash or OOM",
      "Exactly-once side effects",
      "< 50 ms harness overhead per turn",
      "10,000 concurrent runs and 500 events/s write throughput",
      "Replay never re-executes a completed LLM or tool call",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/runs", purpose: "{ config, input } → { runId }" },
    { method: "GET", path: "/v1/runs/{id}", purpose: "Status, current step and output" },
    { method: "GET", path: "/v1/runs/{id}/events", purpose: "SSE stream of events from a sequence" },
    { method: "POST", path: "/v1/runs/{id}/resume", purpose: "Deliver a HITL decision and continue" },
    { method: "POST", path: "/v1/runs/{id}/fork", purpose: "{ seq, editedContext } → { newRunId }" },
    { method: "GRPC", path: "ToolProxy.Invoke(name, args, idempotencyKey)", purpose: "Guarded tool execution" },
    { method: "GRPC", path: "LlmRouter.Chat(messages, tools, idempotencyKey)", purpose: "Provider-agnostic model call" },
  ],

  estimates: [
    { label: "Concurrent runs", value: "10 k", derivation: "Active agent sessions across tenants" },
    { label: "Event writes", value: "500/s sustained", derivation: "LLM calls + tool calls + HITL events" },
    { label: "Events per day", value: "≈ 10 M", derivation: "500/s peak with a much lower average" },
    { label: "Harness overhead", value: "< 50 ms / turn", derivation: "Serialize, append, schedule; excludes the model" },
    { label: "Lost state", value: "0", derivation: "The event log is the source of truth" },
  ],

  dataModel: [
    {
      entity: "Harness run",
      store: "Relational DB",
      key: "runId",
      fields: ["parentRunId", "forkSeq", "status", "config", "createdAt"],
      why: "Small metadata; a fork points at its parent",
    },
    {
      entity: "Harness event",
      store: "Event streaming + Postgres",
      key: "runId + seq",
      fields: ["eventType", "toolCallId", "payloadRef", "checksum", "createdAt"],
      why: "The immutable log; sequence per run gives deterministic replay",
    },
    {
      entity: "Payload",
      store: "Object storage",
      key: "runId + seq",
      fields: ["body", "contentType", "sha256"],
      why: "Large prompts and tool outputs stay out of the hot log",
    },
    {
      entity: "Tool invocation",
      store: "Relational DB",
      key: "idempotencyKey",
      fields: ["runId", "tool", "argsHash", "status", "resultRef"],
      why: "A retry returns the stored result instead of executing again",
    },
    {
      entity: "Model call",
      store: "Relational DB",
      key: "idempotencyKey",
      fields: ["provider", "model", "requestHash", "responseRef", "tokens", "cost"],
      why: "Replay and cost attribution without calling the provider",
    },
    {
      entity: "HITL request",
      store: "Relational DB",
      key: "requestId",
      fields: ["runId", "seq", "prompt", "status", "decision", "decidedBy"],
      why: "A run waits for days without holding a worker thread",
    },
  ],

  nodes: [
    { id: "sdk", kind: "service", label: "Client SDK", role: "Starts runs and streams events" },
    { id: "api", kind: "api-gateway", label: "Harness API", role: "Stateless control plane and SSE" },
    { id: "event-store", kind: "event-stream", label: "Event store", role: "Ordered per-run log with checksums" },
    { id: "workers", kind: "service", label: "Stateless workers", role: "Reconstruct state and execute the next step" },
    { id: "llm-router", kind: "service", label: "LLM router", role: "Model choice, caching and failover" },
    { id: "tool-proxy", kind: "api-gateway", label: "Tool proxy", role: "Idempotent, policy-checked tool execution" },
    { id: "otel", kind: "observability", label: "OTel sink", role: "Traces, metrics and cost per run" },
    { id: "replay", kind: "service", label: "Replay / fork", role: "Loads the log and branches at a sequence" },
    { id: "hitl", kind: "workflow", label: "HITL approvals", role: "Durable waits for human decisions" },
    { id: "artifacts", kind: "object-storage", label: "Run artifacts", role: "Prompts, tool output and final state" },
    { id: "meta", kind: "relational-db", label: "Run metadata", role: "Runs, forks, HITL and idempotency rows" },
    { id: "cache", kind: "cache", label: "Prompt cache", role: "Reused prefixes across turns" },
  ],

  edges: [
    { id: "sdk-api", from: "sdk", to: "api", label: "Start / stream" },
    { id: "api-event-store", from: "api", to: "event-store", label: "Append command", protocol: "stream" },
    { id: "api-workers", from: "api", to: "workers", label: "Schedule", protocol: "grpc" },
    { id: "api-meta", from: "api", to: "meta", label: "Runs / HITL" },
    { id: "workers-event-store", from: "workers", to: "event-store", label: "Append events", protocol: "stream" },
    { id: "workers-llm-router", from: "workers", to: "llm-router", label: "Chat", protocol: "grpc" },
    { id: "workers-tool-proxy", from: "workers", to: "tool-proxy", label: "Invoke", protocol: "grpc" },
    { id: "workers-otel", from: "workers", to: "otel", label: "Spans", protocol: "stream" },
    { id: "workers-cache", from: "workers", to: "cache", label: "Prompt prefix", protocol: "grpc" },
    { id: "workers-hitl", from: "workers", to: "hitl", label: "Approval needed", protocol: "grpc" },
    { id: "api-hitl", from: "api", to: "hitl", label: "Record decision", protocol: "grpc" },
    { id: "hitl-workers", from: "hitl", to: "workers", label: "Resume", protocol: "grpc" },
    { id: "replay-event-store", from: "replay", to: "event-store", label: "Load events", protocol: "grpc" },
    { id: "replay-workers", from: "replay", to: "workers", label: "Fork run", protocol: "grpc" },
    { id: "event-store-artifacts", from: "event-store", to: "artifacts", label: "Large payloads", protocol: "stream" },
  ],

  flows: [
    {
      id: "turn",
      name: "Execute a turn",
      steps: [
        { edge: "api-workers", text: "The API schedules the run on a stateless worker." },
        { edge: "workers-llm-router", text: "The worker rebuilds state from the log and calls the model with an idempotency key." },
        { edge: "workers-tool-proxy", text: "Tool calls go through the proxy, which refuses to execute a key twice." },
        { edge: "workers-event-store", text: "The response and every tool result are appended with checksums." },
      ],
    },
    {
      id: "hitl",
      name: "Pause for a human",
      steps: [
        { edge: "workers-hitl", text: "The worker creates a HITL request and stops; no thread is held." },
        { edge: "api-hitl", text: "A human decision arrives through the API." },
        { edge: "hitl-workers", text: "The workflow resumes the run on any available worker." },
      ],
    },
    {
      id: "fork",
      name: "Replay and fork",
      steps: [
        { edge: "replay-event-store", text: "The replay service loads events up to the chosen sequence." },
        { edge: "replay-workers", text: "A new run is forked with edited context, pointing at its parent." },
        { edge: "workers-event-store", text: "The fork appends new events; the original run is untouched." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "A tool side effect runs twice after a crash",
      fix: "Idempotency keys recorded in the same transaction as the event; the proxy returns the stored result.",
      nodes: ["workers", "tool-proxy", "meta"],
    },
    {
      problem: "Large prompts and outputs bloat the event log",
      fix: "Inline small payloads, store large ones in object storage and keep the checksum + reference.",
      nodes: ["event-store", "artifacts"],
    },
    {
      problem: "Worker OOM loses in-flight state",
      fix: "State is a pure function of the log; another worker replays and continues.",
      nodes: ["workers", "event-store"],
    },
    {
      problem: "HITL runs wait for days",
      fix: "Durable workflow timers instead of an open connection or a blocked thread.",
      nodes: ["hitl", "api"],
    },
    {
      problem: "One hot run serialises everything",
      fix: "Partition the log by run id and append per run with a monotonic sequence.",
      nodes: ["event-store"],
    },
    {
      problem: "Replay diverges from the live path",
      fix: "Version the event schema, use a pure reducer and never re-call completed side effects.",
      nodes: ["replay", "workers"],
    },
  ],

  scaling: [
    "Workers are stateless; concurrency is bounded by the event store and downstream tools.",
    "Partition the event log by run id for per-run ordering.",
    "Tier artifacts from hot storage to object storage.",
    "Serve replay from read replicas.",
    "Per-tenant quotas on concurrent runs and spend.",
    "The tool proxy applies per-tool rate limits and circuit breakers.",
  ],

  extensions: [
    "Sub-agent runs nested under a parent.",
    "Deterministic time travel in a debugger UI.",
    "Live cost and token budgets per run.",
    "Webhook callbacks on completion.",
    "Pluggable checkpoint stores (Postgres, S3, Redis).",
  ],
};
