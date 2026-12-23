import type { SystemDesignInput } from "../../../lib/sd-types";

export const supportAgent: SystemDesignInput = {
  slug: "support-agent",
  name: "Autonomous support agent",
  tagline: "Tier-2 triage and remediation with human approval",
  description:
    "Tickets arrive from the help desk, are stripped of PII, and are handled by an agent that reads the knowledge base, runs read-only diagnostics and proposes an action. A policy engine outside the model assigns a risk tier: safe actions execute through an idempotent tool gateway, risky ones wait for a human. Every action carries a deterministic idempotency key and an audit row.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["idempotency", "microservices", "authentication", "saga"],

  requirements: {
    functional: [
      "Ingest tickets from Zendesk/Intercom/email with CRM and billing context",
      "Run read-only diagnostics (subscription, webhook logs, feature flags)",
      "Execute policy-bounded mutations: refunds, invoices, MFA reset, seat changes",
      "Escalate risky or low-confidence cases with a summary and one proposed action",
      "Record every action and approval for audit",
    ],
    nonFunctional: [
      "Zero duplicate refunds or unauthorised mutations",
      "P95 first response < 4 s; diagnostic tools time out at 2 s",
      "SOC2 / PCI-DSS posture; PII and PAN redacted before any LLM call",
      "200 k tickets/day, ~15 RPS peak, 99.95% availability",
      "The model can never raise its own risk tier",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/support/webhook", purpose: "Signed ticket event from the help desk" },
    { method: "GET", path: "/v1/tickets/{id}", purpose: "Ticket, customer, diagnostics and proposed action" },
    { method: "POST", path: "/v1/actions/{id}/approve", purpose: "Human approval for a Tier-2 action" },
    { method: "GRPC", path: "ToolGateway.Invoke(action, params, idempotencyKey)", purpose: "Policy-gated downstream call" },
    { method: "GET", path: "/v1/actions/{id}", purpose: "Status, external reference and audit trail" },
  ],

  estimates: [
    { label: "Tickets per day", value: "≈ 200 k", derivation: "Mid-size enterprise support volume" },
    { label: "Peak rate", value: "≈ 15 RPS", derivation: "Evening consolidation and batch imports" },
    { label: "First response", value: "< 4 s P95", derivation: "Diagnostics run in parallel with a 2 s timeout" },
    { label: "LLM calls per ticket", value: "≈ 4", derivation: "Classify, retrieve, plan, summarise" },
    { label: "Duplicate refunds", value: "0", derivation: "UNIQUE idempotency key + Stripe idempotency header" },
    { label: "Availability", value: "99.95%", derivation: "Control plane SLO" },
  ],

  dataModel: [
    {
      entity: "Support action",
      store: "Relational DB",
      key: "actionId",
      fields: ["ticketId", "tenantId", "actionType", "riskTier", "params", "idempotencyKey", "status", "externalRefId", "approvedBy"],
      why: "One row per attempted mutation; the idempotency key is UNIQUE",
    },
    {
      entity: "Ticket snapshot",
      store: "Wide-column DB",
      key: "ticketId",
      fields: ["channel", "customerId", "subject", "redactedText", "status"],
      why: "Working copy of the ticket without raw PII",
    },
    {
      entity: "Customer context",
      store: "Relational DB",
      key: "customerId",
      fields: ["plan", "mrr", "refundsLast30d", "flags", "mfaEnabled"],
      why: "The facts the policy engine and agent need",
    },
    {
      entity: "Knowledge chunk",
      store: "Vector search",
      key: "docId + chunk",
      fields: ["text", "url", "product", "updatedAt"],
      why: "Answer grounding with citations",
    },
    {
      entity: "Policy decision",
      store: "Event streaming",
      key: "actionId",
      fields: ["tier", "allow", "reason", "inputsHash"],
      why: "Reproducible explanation of why an action was allowed",
    },
    {
      entity: "Audit event",
      store: "Data warehouse",
      key: "eventId",
      fields: ["ticketId", "actor", "tool", "inputHash", "outputRef", "at"],
      why: "Append-only trail for compliance and disputes",
    },
  ],

  nodes: [
    { id: "ticket-src", kind: "partner-api", label: "Zendesk / Intercom", role: "Ticket webhooks and replies" },
    { id: "pii", kind: "service", label: "PII redaction proxy", role: "Strips PANs, SSNs and secrets before prompts" },
    { id: "agent", kind: "service", label: "Support agent", role: "Classifies, diagnoses and proposes actions" },
    { id: "kb", kind: "search", label: "Knowledge base", role: "Product docs and past resolutions" },
    { id: "policy", kind: "identity", label: "OPA policy engine", role: "Hard risk tiers and allow/deny outside the model" },
    { id: "tool-gw", kind: "api-gateway", label: "Idempotent tool gateway", role: "One guarded path to every downstream system" },
    { id: "crm", kind: "service", label: "Billing / Auth / CRM", role: "Refunds, invoices, passwords and seats" },
    { id: "approval", kind: "workflow", label: "HITL approval queue", role: "Slack/UI cards for Tier-2 actions" },
    { id: "console", kind: "web-client", label: "Support console", role: "Humans review and approve" },
    { id: "llm-router", kind: "service", label: "LLM router", role: "Small model for triage, larger for planning" },
    { id: "action-db", kind: "relational-db", label: "Action ledger", role: "Idempotency keys and external references" },
    { id: "audit", kind: "event-stream", label: "Audit stream", role: "Every action, decision and approval" },
    { id: "cache", kind: "cache", label: "Answer cache", role: "Repeated questions and KB hits" },
  ],

  edges: [
    { id: "ticket-src-pii", from: "ticket-src", to: "pii", label: "Webhook" },
    { id: "pii-agent", from: "pii", to: "agent", label: "Redacted ticket", protocol: "grpc" },
    { id: "agent-kb", from: "agent", to: "kb", label: "Retrieve", protocol: "grpc" },
    { id: "agent-policy", from: "agent", to: "policy", label: "Proposed action", protocol: "grpc" },
    { id: "policy-tool-gw", from: "policy", to: "tool-gw", label: "Allow / deny" },
    { id: "tool-gw-crm", from: "tool-gw", to: "crm", label: "Invoke", protocol: "grpc" },
    { id: "tool-gw-action-db", from: "tool-gw", to: "action-db", label: "Claim key" },
    { id: "action-db-audit", from: "action-db", to: "audit", label: "Action events", protocol: "stream" },
    { id: "agent-llm-router", from: "agent", to: "llm-router", label: "Reason / write", protocol: "grpc" },
    { id: "agent-approval", from: "agent", to: "approval", label: "Tier-2 proposal" },
    { id: "approval-console", from: "approval", to: "console", label: "Approval card", protocol: "grpc" },
    { id: "console-tool-gw", from: "console", to: "tool-gw", label: "Approve & execute" },
    { id: "agent-cache", from: "agent", to: "cache", label: "Cache hit", protocol: "grpc" },
  ],

  flows: [
    {
      id: "triage",
      name: "Triage a ticket",
      steps: [
        { edge: "ticket-src-pii", text: "The help desk posts a new ticket." },
        { edge: "pii-agent", text: "PANs, SSNs and secrets are redacted before the model sees anything." },
        { edge: "agent-kb", text: "The agent retrieves relevant documentation and past resolutions." },
        { edge: "agent-llm-router", text: "It classifies the issue and drafts a reply with citations." },
      ],
    },
    {
      id: "safe-action",
      name: "Execute a safe action",
      steps: [
        { edge: "agent-policy", text: "The proposed refund or reset is sent to OPA, not decided by the model." },
        { edge: "policy-tool-gw", text: "Tier 0/1 actions are allowed with a hard scope." },
        { edge: "tool-gw-crm", text: "The tool gateway calls the billing or auth API with an idempotency key." },
        { edge: "tool-gw-action-db", text: "The key is claimed in a UNIQUE column before the call." },
        { edge: "action-db-audit", text: "The external reference and outcome are audited." },
      ],
    },
    {
      id: "escalate",
      name: "Escalate to a human",
      steps: [
        { edge: "agent-approval", text: "A Tier-2 action creates an approval card with the evidence." },
        { edge: "approval-console", text: "A human sees the summary and the exact diff of the action." },
        { edge: "console-tool-gw", text: "Approval executes through the same guarded gateway." },
        { edge: "tool-gw-crm", text: "The downstream call is identical to the automated path." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Social engineering the model into a large refund",
      fix: "OPA assigns the tier from facts outside the prompt; the model cannot self-assign it.",
      nodes: ["policy", "agent"],
    },
    {
      problem: "Downstream timeout after a debit",
      fix: "A deterministic idempotency key stored UNIQUE and forwarded to the provider.",
      nodes: ["tool-gw", "action-db", "crm"],
    },
    {
      problem: "Raw card numbers in ticket text",
      fix: "Regex + Luhn/Presidio redaction at ingress, before prompt assembly.",
      nodes: ["pii"],
    },
    {
      problem: "Flaky diagnostics blow the latency budget",
      fix: "Parallel calls, 2 s timeouts, circuit breakers and a partial-context fallback.",
      nodes: ["agent", "crm"],
    },
    {
      problem: "Approval queue backlog",
      fix: "Risk tiers, batching by customer, and auto-expiring stale proposals.",
      nodes: ["approval", "console"],
    },
    {
      problem: "Token cost on repetitive tickets",
      fix: "Answer cache keyed by intent + product + redacted question, plus a small triage model.",
      nodes: ["cache", "llm-router"],
    },
  ],

  scaling: [
    "Stateless agent workers scale on ticket backlog.",
    "The tool gateway pools connections per downstream and enforces per-tenant quotas.",
    "Approval queues partition by team and risk tier.",
    "The KB index shards by product and serves from replicas.",
    "Audit is append-only and exported to cold storage.",
    "LLM routing caps cost per tenant and per ticket.",
  ],

  extensions: [
    "Voice tickets with transcription.",
    "Proactive outreach when telemetry predicts churn.",
    "Multi-language replies.",
    "Self-serve fixes in the product UI.",
    "Feedback loops that tune the KB from resolutions.",
  ],
};
