import type { SystemDesignInput } from "../../../lib/sd-types";

export const agenticSwePlatform: SystemDesignInput = {
  slug: "agentic-swe-platform",
  name: "Agentic software engineering",
  tagline: "A multi-agent platform that fixes issues and opens PRs",
  description:
    "A task arrives from GitHub, Slack or Jira and is parked in a durable orchestrator. Planner, coder, tester and reviewer workers take turns inside disposable Firecracker MicroVMs, calling an LLM router and a hybrid code index. Every prompt, tool call and diff is appended to a run event log, so a crashed worker can replay and a human can inspect or fork any step before a PR is opened.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["idempotency", "event-driven", "back-pressure", "distributed-locks"],

  requirements: {
    functional: [
      "Ingest tasks from GitHub/GitLab webhooks, Slack, Jira or REST",
      "Clone the repo, parse the AST and build a searchable code index",
      "Plan a DAG of subtasks and execute tools in isolation",
      "Self-heal from compiler and test failures within a budget",
      "Pause for human approval on destructive or ambiguous steps",
      "Open a PR with a summary, diff and test logs",
      "Record every step for deterministic replay and forking",
    ],
    nonFunctional: [
      "No shared kernel for untrusted tenant code (MicroVMs)",
      "Webhook ack < 200 ms P99; sandbox boot < 500 ms P95",
      "Control plane 99.95% available",
      "Per-run budgets: 40 turns, 2 M tokens, 20 minutes, ~$3",
      "1,000 concurrent runs and ~30 k tool executions per batch window",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/runs", purpose: "{ repoUrl, baseBranch, prompt, constraints } → { runId }" },
    { method: "GET", path: "/v1/runs/{id}", purpose: "Status, turn, spend, sandbox, PR URL" },
    { method: "GET", path: "/v1/runs/{id}/events", purpose: "SSE stream of LLM, tool and HITL events" },
    { method: "POST", path: "/v1/runs/{id}/approve", purpose: "Resume from a human-approval pause" },
    { method: "POST", path: "/v1/runs/{id}/fork", purpose: "Fork a new run from step N with edited context" },
    { method: "GRPC", path: "sandboxd.Exec / ApplyPatch / ReadFile", purpose: "Commands and file edits inside the MicroVM over vsock" },
    { method: "POST", path: "/v1/webhooks/github", purpose: "Signed issue/PR events (HMAC verified)" },
  ],

  estimates: [
    { label: "Concurrent runs", value: "1,000", derivation: "Target fleet size with headroom for bursts" },
    { label: "Tool calls per run", value: "≈ 30", derivation: "Plan, search, edit, test and review steps" },
    { label: "Tool throughput", value: "30 k per batch", derivation: "1,000 runs × 30 calls" },
    { label: "Sandbox boot", value: "< 500 ms P95", derivation: "Warm Firecracker snapshot restore" },
    { label: "Trace volume", value: "≈ 2 GB per 100 runs", derivation: "Prompts, responses, stdout and diffs" },
    { label: "LLM budget", value: "≤ $3 / run", derivation: "40 turns × mixed cached input and output tokens" },
  ],

  dataModel: [
    {
      entity: "Agent run",
      store: "Relational DB",
      key: "runId",
      fields: ["tenantId", "repoUrl", "baseCommit", "status", "sandboxId", "prUrl", "maxTurns", "spentUsd"],
      why: "Small hot rows the orchestrator updates on every state change",
    },
    {
      entity: "Run step",
      store: "Relational DB + object storage",
      key: "runId + seq",
      fields: ["agentRole", "eventType", "modelId", "tokens", "latencyMs", "payloadRef", "idempotencyKey"],
      why: "The immutable event log for replay; large payloads live in object storage",
    },
    {
      entity: "Patch",
      store: "Relational DB",
      key: "patchId",
      fields: ["runId", "stepSeq", "filePath", "diff", "appliedOk"],
      why: "Reviewable diffs and the basis for reverting a failed run",
    },
    {
      entity: "Sandbox",
      store: "In-memory + metadata DB",
      key: "sandboxId",
      fields: ["microvmId", "image", "vcpu", "memory", "createdAt", "expiresAt"],
      why: "Leases are short-lived; the image and quota are recorded for audits",
    },
    {
      entity: "Artifact",
      store: "Object storage",
      key: "runId + name",
      fields: ["stdout", "stderr", "testReport", "diff", "trace"],
      why: "Large, append-only evidence with a retention policy",
    },
    {
      entity: "Policy decision",
      store: "Event streaming",
      key: "runId + step",
      fields: ["action", "allow", "reason", "approver"],
      why: "OPA decisions and human approvals are auditable events",
    },
  ],

  nodes: [
    { id: "triggers", kind: "service", label: "GitHub / Slack / UI", role: "Task sources and the web console" },
    { id: "git", kind: "partner-api", label: "Git provider", role: "Webhooks, clone and PR creation" },
    { id: "api", kind: "api-gateway", label: "Task API", role: "Validates tasks and exposes run control" },
    { id: "policy", kind: "identity", label: "Auth & policy", role: "Tenant isolation and OPA decisions" },
    { id: "task-queue", kind: "message-queue", label: "Task queue", role: "Buffers runs when the fleet is saturated" },
    { id: "orchestrator", kind: "workflow", label: "Durable orchestrator", role: "Owns the run state machine and retries" },
    { id: "agents", kind: "service", label: "Agent workers", role: "Planner, coder, tester and reviewer loops" },
    { id: "sandbox-mgr", kind: "service", label: "Sandbox manager", role: "Provisions and reaps MicroVMs" },
    { id: "microvms", kind: "serverless", label: "Firecracker MicroVMs", role: "Disposable isolated execution per run" },
    { id: "egress", kind: "api-gateway", label: "Egress proxy", role: "Default-deny network with a registry allowlist" },
    { id: "llm-router", kind: "service", label: "LLM router", role: "Model choice, caching and failover" },
    { id: "code-index", kind: "search", label: "Code index", role: "Symbol graph plus hybrid semantic/lexical search" },
    { id: "repo-cache", kind: "object-storage", label: "Repo cache", role: "Shallow clones and AST maps reused across runs" },
    { id: "event-log", kind: "event-stream", label: "Run event log", role: "Every step, replayable and forkable" },
    { id: "artifacts", kind: "object-storage", label: "Trace artifacts", role: "Prompts, stdout, diffs and test reports" },
    { id: "audit", kind: "data-warehouse", label: "Audit & analytics", role: "Cost, turns, success rate and approvals" },
    { id: "secrets", kind: "secrets", label: "Secret vault", role: "Short-lived tokens never placed in the VM env" },
  ],

  edges: [
    { id: "git-triggers", from: "git", to: "triggers", label: "Webhook" },
    { id: "triggers-api", from: "triggers", to: "api", label: "Task event" },
    { id: "api-policy", from: "api", to: "policy", label: "Authorize", protocol: "grpc" },
    { id: "api-task-queue", from: "api", to: "task-queue", label: "Enqueue", protocol: "async" },
    { id: "task-queue-orchestrator", from: "task-queue", to: "orchestrator", protocol: "async" },
    { id: "orchestrator-agents", from: "orchestrator", to: "agents", label: "Dispatch turn", protocol: "grpc" },
    { id: "orchestrator-sandbox-mgr", from: "orchestrator", to: "sandbox-mgr", label: "Provision", protocol: "grpc" },
    { id: "sandbox-mgr-microvms", from: "sandbox-mgr", to: "microvms", label: "Restore snapshot", protocol: "grpc" },
    { id: "microvms-egress", from: "microvms", to: "egress", label: "Package installs" },
    { id: "egress-git", from: "egress", to: "git", label: "Allowlisted" },
    { id: "secrets-egress", from: "secrets", to: "egress", label: "Token injection" },
    { id: "repo-cache-microvms", from: "repo-cache", to: "microvms", label: "Clone" },
    { id: "agents-llm-router", from: "agents", to: "llm-router", label: "Chat + tools", protocol: "grpc" },
    { id: "agents-code-index", from: "agents", to: "code-index", label: "Search", protocol: "grpc" },
    { id: "agents-sandbox-mgr", from: "agents", to: "sandbox-mgr", label: "Exec", protocol: "grpc" },
    { id: "agents-git", from: "agents", to: "git", label: "Push branch / open PR" },
    { id: "agents-event-log", from: "agents", to: "event-log", label: "Step events", protocol: "stream" },
    { id: "orchestrator-event-log", from: "orchestrator", to: "event-log", label: "State events", protocol: "stream" },
    { id: "event-log-artifacts", from: "event-log", to: "artifacts", protocol: "stream" },
    { id: "event-log-audit", from: "event-log", to: "audit", protocol: "stream" },
    { id: "policy-secrets", from: "policy", to: "secrets", label: "Scope token", protocol: "grpc" },
  ],

  flows: [
    {
      id: "start",
      name: "Start a run",
      steps: [
        { edge: "git-triggers", text: "A signed issue comment or webhook arrives." },
        { edge: "triggers-api", text: "The API validates the payload and tenant." },
        { edge: "api-policy", text: "OPA decides whether this tenant may run agents and which tools are allowed." },
        { edge: "api-task-queue", text: "The run is enqueued; the webhook is acknowledged immediately." },
        { edge: "task-queue-orchestrator", text: "The durable orchestrator starts a workflow and records the run." },
        { edge: "orchestrator-agents", text: "A planner turn is dispatched to a worker." },
        { edge: "orchestrator-sandbox-mgr", text: "A sandbox is leased for the run." },
        { edge: "sandbox-mgr-microvms", text: "A warm Firecracker snapshot is restored in under 500 ms." },
        { edge: "repo-cache-microvms", text: "The repository is cloned from cache into the VM." },
      ],
    },
    {
      id: "turn",
      name: "One agent turn",
      steps: [
        { edge: "agents-llm-router", text: "The coder sends the context and tool schemas to the router, which picks a model and caches the prefix." },
        { edge: "agents-code-index", text: "It searches the code index for the symbols and files it needs." },
        { edge: "agents-sandbox-mgr", text: "It requests a command or patch through the sandbox daemon." },
        { edge: "sandbox-mgr-microvms", text: "The command runs inside the VM over vsock." },
        { edge: "microvms-egress", text: "Package installs, if needed, go through the default-deny proxy." },
        { edge: "egress-git", text: "Only allowlisted registries and the target repo are reachable." },
      ],
    },
    {
      id: "deliver",
      name: "Deliver a pull request",
      steps: [
        { edge: "agents-git", text: "A feature branch is pushed and a PR opened with the summary and diff." },
        { edge: "agents-event-log", text: "The final step and PR URL are appended to the log." },
        { edge: "event-log-artifacts", text: "Trace artifacts are written for inspection." },
        { edge: "event-log-audit", text: "Cost and approval events land in analytics." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Sandbox cold starts",
      fix: "Warm snapshot pools, pre-pulled images and per-tenant quotas; destroy dirty VMs instead of reusing them.",
      nodes: ["sandbox-mgr", "microvms"],
    },
    {
      problem: "LLM cost and rate limits",
      fix: "Prompt caching, a router with failover, per-run budgets and compaction of old turns.",
      nodes: ["llm-router", "agents"],
    },
    {
      problem: "Agent loops on the same error",
      fix: "Normalise the stderr signature, count repeats and pause for a human after 3 identical failures.",
      nodes: ["agents", "orchestrator"],
    },
    {
      problem: "Prompt injection from a malicious README or dependency",
      fix: "Default-deny egress, tokens injected by the proxy, and policy checks on every tool.",
      nodes: ["egress", "policy", "secrets"],
    },
    {
      problem: "Flaky baseline tests look like new failures",
      fix: "Run the suite on the untouched base commit first and tag known failures.",
      nodes: ["agents", "microvms"],
    },
    {
      problem: "Worker crash loses progress",
      fix: "Durable workflow plus the event log; the next worker replays completed steps.",
      nodes: ["orchestrator", "event-log"],
    },
  ],

  scaling: [
    "Stateless agent workers scale behind the orchestrator; the task queue absorbs bursts.",
    "Sandbox capacity is pooled per instance type and region with admission control.",
    "The code index shards by repository and serves from replicas.",
    "Event payloads go to object storage; only references stay in Postgres.",
    "Per-tenant quotas cap concurrent runs and spend.",
    "MicroVM images are layered and cached on hosts.",
  ],

  extensions: [
    "Multi-repo changes with dependency awareness.",
    "A reviewer agent that blocks on style or security findings.",
    "Fine-tuned models per language or company style.",
    "A VS Code extension to start and inspect runs.",
    "Automatic benchmark runs before a PR is proposed.",
  ],
};
