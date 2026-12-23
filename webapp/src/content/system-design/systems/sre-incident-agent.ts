import type { SystemDesignInput } from "../../../lib/sd-types";

export const sreIncidentAgent: SystemDesignInput = {
  slug: "sre-incident-agent",
  name: "SRE incident agent",
  tagline: "Triage alert storms and run safe runbooks",
  description:
    "Alerts from PagerDuty and Alertmanager are deduplicated by topology into a few real incidents. An orchestrator gathers metrics, logs, traces and recent deploys, then proposes a root cause and a runbook. Execution is gated by policy, a server-side dry run and a per-action cooldown; anything that would delete storage or touch IAM stops for a human.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["leader-election", "distributed-locks", "back-pressure", "event-driven"],

  requirements: {
    functional: [
      "Ingest PagerDuty/Alertmanager webhooks and collapse correlated storms",
      "Query metrics, logs, traces and recent GitHub deployments",
      "Identify a probable root cause and propose a safe runbook",
      "Execute allowed runbooks (restart, HPA scale, canary rollback)",
      "Post a live timeline in Slack and draft the RCA ticket",
      "Require break-glass approval for destructive actions",
    ],
    nonFunctional: [
      "Triage brief within 30 s of the first alert",
      "No production DB drops, PVC deletes or IAM changes without approval",
      "10,000 alerts/min collapse to under 20 active incidents",
      "Every action is auditable and reversible where possible",
      "The agent degrades gracefully when observability is down",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/alerts", purpose: "Signed Alertmanager/PagerDuty webhook" },
    { method: "GET", path: "/v1/incidents/{id}", purpose: "Timeline, evidence, hypothesis and proposed action" },
    { method: "POST", path: "/v1/incidents/{id}/runbook", purpose: "{ action, dryRun } → executed or blocked with a diff" },
    { method: "POST", path: "/v1/incidents/{id}/approve", purpose: "Break-glass approval for a blocked action" },
    { method: "POST", path: "/v1/incidents/{id}/postmortem", purpose: "Draft the RCA ticket" },
  ],

  estimates: [
    { label: "Alert storm", value: "10 k alerts/min", derivation: "One regional outage can fan out per service and SLO" },
    { label: "Active incidents", value: "< 20", derivation: "After topology deduplication and correlation" },
    { label: "Triage brief", value: "< 30 s", derivation: "Parallel metric/log/trace queries with 5 s budgets" },
    { label: "Runbook cooldown", value: "15 min", derivation: "Per (cluster, service, action) to stop rollback loops" },
    { label: "Audit retention", value: "1 year", derivation: "Incident and action history" },
  ],

  dataModel: [
    {
      entity: "Incident",
      store: "Relational DB",
      key: "incidentId",
      fields: ["services", "severity", "status", "alertIds", "openedAt", "resolvedAt"],
      why: "The unit a human and the agent work on",
    },
    {
      entity: "Alert",
      store: "Event streaming",
      key: "alertId",
      fields: ["fingerprint", "labels", "startsAt", "status", "topologyKey"],
      why: "Raw alerts are deduplicated by fingerprint and topology",
    },
    {
      entity: "Evidence",
      store: "Object storage",
      key: "incidentId + kind",
      fields: ["metrics", "logExcerpts", "traces", "deployDiff"],
      why: "Large snapshots kept for the RCA and later review",
    },
    {
      entity: "Runbook action",
      store: "Relational DB",
      key: "actionId",
      fields: ["incidentId", "action", "cluster", "service", "status", "diff", "executor", "approvedBy"],
      why: "Exactly what was attempted, with the dry-run diff",
    },
    {
      entity: "Cooldown",
      store: "In-memory cache",
      key: "cluster + service + action",
      fields: ["expiresAt", "lastActionId"],
      why: "Prevents rollback loops and repeated restarts",
    },
    {
      entity: "Timeline event",
      store: "Event streaming",
      key: "incidentId + seq",
      fields: ["actor", "kind", "message", "at"],
      why: "Feeds the Slack timeline and the post-mortem",
    },
  ],

  nodes: [
    { id: "alerts", kind: "event-stream", label: "Alertmanager / PagerDuty", role: "Alert webhooks and fingerprints" },
    { id: "dedupe", kind: "stream-processor", label: "Topology deduplicator", role: "Collapses correlated alerts into incidents" },
    { id: "orchestrator", kind: "workflow", label: "SRE orchestrator", role: "Owns the incident state machine and retries" },
    { id: "agent", kind: "service", label: "SRE agent", role: "Forms hypotheses and proposes runbooks" },
    { id: "metrics", kind: "time-series-db", label: "Prometheus / Thanos", role: "SLO, saturation and error metrics" },
    { id: "logs", kind: "search", label: "Loki / OpenSearch", role: "Log search around the incident window" },
    { id: "traces", kind: "observability", label: "Jaeger", role: "Distributed traces for the failing path" },
    { id: "deploys", kind: "partner-api", label: "GitHub deployments", role: "Recent deploys and config changes" },
    { id: "runbooks", kind: "workflow", label: "Safe runbook executor", role: "Dry-run, then apply an allowlisted action" },
    { id: "k8s", kind: "service", label: "Kubernetes API", role: "Pods, HPA, rollout and events" },
    { id: "cooldown", kind: "cache", label: "Cooldown locks", role: "One action per service per 15 minutes" },
    { id: "war-room", kind: "partner-api", label: "Slack war room", role: "Timeline, hypothesis and approvals" },
    { id: "postmortem", kind: "workflow", label: "RCA ticket drafter", role: "Drafts the post-mortem from the timeline" },
    { id: "rbac", kind: "identity", label: "Break-glass policy", role: "Who may approve what" },
    { id: "audit", kind: "event-stream", label: "Action audit", role: "Every query, proposal, approval and apply" },
  ],

  edges: [
    { id: "alerts-dedupe", from: "alerts", to: "dedupe", protocol: "stream" },
    { id: "dedupe-orchestrator", from: "dedupe", to: "orchestrator", label: "Incident", protocol: "async" },
    { id: "orchestrator-agent", from: "orchestrator", to: "agent", label: "Investigate", protocol: "grpc" },
    { id: "agent-metrics", from: "agent", to: "metrics", label: "Query", protocol: "grpc" },
    { id: "agent-logs", from: "agent", to: "logs", label: "Query", protocol: "grpc" },
    { id: "agent-traces", from: "agent", to: "traces", label: "Query", protocol: "grpc" },
    { id: "agent-deploys", from: "agent", to: "deploys", label: "Recent changes", protocol: "grpc" },
    { id: "agent-runbooks", from: "agent", to: "runbooks", label: "Proposed action", protocol: "grpc" },
    { id: "rbac-runbooks", from: "rbac", to: "runbooks", label: "Authorize", protocol: "grpc" },
    { id: "runbooks-cooldown", from: "runbooks", to: "cooldown", label: "Check / set lock", protocol: "grpc" },
    { id: "runbooks-k8s", from: "runbooks", to: "k8s", label: "Dry run + apply", protocol: "grpc" },
    { id: "runbooks-war-room", from: "runbooks", to: "war-room", label: "Timeline" },
    { id: "agent-war-room", from: "agent", to: "war-room", label: "Triage brief" },
    { id: "agent-postmortem", from: "agent", to: "postmortem", label: "Draft RCA" },
    { id: "postmortem-war-room", from: "postmortem", to: "war-room", label: "Draft posted" },
    { id: "orchestrator-audit", from: "orchestrator", to: "audit", protocol: "stream" },
  ],

  flows: [
    {
      id: "triage",
      name: "Triage an alert storm",
      steps: [
        { edge: "alerts-dedupe", text: "A regional outage fires hundreds of alerts." },
        { edge: "dedupe-orchestrator", text: "Topology correlation groups them into one incident." },
        { edge: "orchestrator-agent", text: "The agent is dispatched with the service graph." },
        { edge: "agent-metrics", text: "It checks error rate, saturation and SLO burn." },
        { edge: "agent-logs", text: "It greps the incident window for the first failure." },
        { edge: "agent-traces", text: "Traces show which dependency is slow." },
        { edge: "agent-deploys", text: "A deploy ten minutes earlier becomes the prime suspect." },
        { edge: "agent-war-room", text: "A hypothesis and evidence brief land in Slack." },
      ],
    },
    {
      id: "runbook",
      name: "Execute a safe runbook",
      steps: [
        { edge: "agent-runbooks", text: "The agent proposes a canary rollback." },
        { edge: "rbac-runbooks", text: "Policy checks the caller and the action class." },
        { edge: "runbooks-cooldown", text: "A 15-minute cooldown per (cluster, service, action) blocks a rollback loop." },
        { edge: "runbooks-k8s", text: "A server-side dry run inspects the diff; storage deletes are refused." },
        { edge: "runbooks-war-room", text: "The applied diff and result are posted to the timeline." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Automated rollback loops worsen a cascading outage",
      fix: "Per-action cooldown, a global kill switch and human escalation after one retry.",
      nodes: ["runbooks", "cooldown"],
    },
    {
      problem: "Observability is degraded during the incident",
      fix: "Fall back to Kubernetes events/describe and recent Git commits.",
      nodes: ["agent", "k8s", "deploys"],
    },
    {
      problem: "Alert fatigue from one root cause",
      fix: "Topology-aware deduplication and SLO-burn grouping.",
      nodes: ["dedupe"],
    },
    {
      problem: "Blast radius of a bad runbook",
      fix: "Allowlist, dry-run diff, blocked resource classes, break-glass approval.",
      nodes: ["runbooks", "rbac"],
    },
    {
      problem: "Prompt injection hidden in logs",
      fix: "Log text is data: the agent cannot add tools or change policy from it, and actions still pass OPA.",
      nodes: ["agent", "rbac"],
    },
  ],

  scaling: [
    "Orchestrator workers are stateless; incident state is durable.",
    "Dedupe keys on topology, not raw alert labels.",
    "Metric/log queries reuse existing backends with strict timeouts.",
    "Cooldowns live in a shared low-latency store.",
    "War-room posts are rate-limited and batched.",
    "Audit is append-only and shipped to cold storage.",
  ],

  extensions: [
    "Predictive incident detection from SLO burn.",
    "Runbook simulation in a staging cluster.",
    "Automatic canary analysis with statistical tests.",
    "Knowledge-base linking from past incidents.",
    "On-call handoff summaries.",
  ],
};
