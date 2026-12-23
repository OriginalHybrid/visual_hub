import type { SystemDesignInput } from "../../../lib/sd-types";

export const tradeReconciliation: SystemDesignInput = {
  slug: "trade-reconciliation",
  name: "Trade reconciliation agent",
  tagline: "Find breaks, investigate them, propose a journal entry",
  description:
    "End-of-day settlement feeds and the internal ledger are compared deterministically; any quantity, price, FX or fee mismatch becomes a break. An investigation agent then reads custodian PDFs and broker emails, queries a read-only sandbox with bounded SQL, and proposes a root cause plus a balanced journal entry. A controller approves before anything is posted, and every tool call lands in a WORM audit log.",
  category: "commerce-fintech",
  difficulty: 3,
  concepts: ["ledger", "idempotency", "change-data-capture", "event-driven"],

  requirements: {
    functional: [
      "Ingest FIX/MT940/CSV settlement feeds and internal ledger positions",
      "Detect quantity, price, FX and fee breaks deterministically",
      "Investigate each break: custodian PDFs, broker emails, corporate actions",
      "Classify a root cause and propose a balanced journal entry",
      "Route proposals to a controller for approval and posting",
      "Retain an immutable audit trail",
    ],
    nonFunctional: [
      "100% deterministic arithmetic: the LLM never sums, multiplies or rounds money",
      "VPC-isolated deployment with no external training retention",
      "Append-only audit retained 7 years (SEC 17a-4 style)",
      "5 M trades/day, ~0.5% break rate → 25 k breaks/day peak",
      "Every proposed entry balances to 4 decimal places",
    ],
  },

  apis: [
    { method: "GET", path: "/v1/breaks?date=&status=", purpose: "Break queue with deltas and age" },
    { method: "POST", path: "/v1/breaks/{id}/investigate", purpose: "Start or resume the investigation agent" },
    { method: "GET", path: "/v1/breaks/{id}", purpose: "Evidence, proposed root cause and journal entry" },
    { method: "POST", path: "/v1/breaks/{id}/approve", purpose: "Controller sign-off (requires role + 2nd factor)" },
    { method: "POST", path: "/v1/breaks/{id}/post", purpose: "Post the approved journal entry" },
    { method: "GRPC", path: "Sandbox.Query(sql, maxRows, timeout)", purpose: "Read-only bounded analysis" },
  ],

  estimates: [
    { label: "Trades per day", value: "5 M", derivation: "Multi-asset institutional flow" },
    { label: "Break rate", value: "≈ 0.5%", derivation: "Timing, fees, FX and corporate actions" },
    { label: "Breaks per day", value: "≈ 25 k", derivation: "5 M × 0.5%" },
    { label: "Agent turns per break", value: "≈ 6", derivation: "Fetch evidence, query, verify, propose" },
    { label: "Audit retention", value: "7 years", derivation: "Regulatory WORM storage" },
    { label: "Arithmetic errors", value: "0", derivation: "Decimal-only checks before any proposal is stored" },
  ],

  dataModel: [
    {
      entity: "Recon break",
      store: "Relational DB",
      key: "breakId",
      fields: ["tradeDate", "securityId", "internalQty", "custodianQty", "deltaUsd", "rootCauseCode", "proposedJe", "status", "controllerId"],
      why: "One row per break with the investigation outcome",
    },
    {
      entity: "Audit entry",
      store: "Object storage (WORM)",
      key: "auditId",
      fields: ["breakId", "actor", "toolName", "sqlExecuted", "inputSha256", "outputUri", "createdAt"],
      why: "Immutable, queryable evidence of every agent and human action",
    },
    {
      entity: "Trade position",
      store: "Wide-column DB",
      key: "securityId + tradeDate",
      fields: ["quantity", "averagePrice", "currency", "source"],
      why: "Internal ledger side of the comparison",
    },
    {
      entity: "Custodian document",
      store: "Object storage",
      key: "breakId + documentHash",
      fields: ["pdf", "email", "corporateAction"],
      why: "Raw evidence kept byte-identical for re-investigation",
    },
    {
      entity: "Journal entry",
      store: "Relational DB",
      key: "jeId",
      fields: ["debitLines", "creditLines", "currency", "status", "postedAt"],
      why: "The only thing that can touch the ledger, after approval",
    },
    {
      entity: "Agent step",
      store: "Event streaming",
      key: "breakId + seq",
      fields: ["tool", "args", "resultRef", "tokens", "latencyMs"],
      why: "Replayable trace of the investigation",
    },
  ],

  nodes: [
    { id: "feeds", kind: "event-stream", label: "Trade & settlement feeds", role: "FIX, MT940 and CSV from custodians" },
    { id: "recon", kind: "batch-processing", label: "Deterministic recon engine", role: "Matches positions and classifies breaks by exact arithmetic" },
    { id: "ledger", kind: "wide-column-db", label: "Internal ledger", role: "Positions, cash and corporate actions" },
    { id: "break-queue", kind: "message-queue", label: "Break queue", role: "One work item per unmatched break" },
    { id: "investigator", kind: "service", label: "Investigation agent", role: "Gathers evidence, queries, proposes a JE" },
    { id: "docs", kind: "stream-processor", label: "Document parser", role: "Custodian PDFs, emails and statements" },
    { id: "sandbox", kind: "serverless", label: "Read-only sandbox", role: "Bounded SQL and Python with no write access" },
    { id: "llm", kind: "service", label: "LLM gateway", role: "Private, zero-retention models" },
    { id: "meta", kind: "relational-db", label: "Break metadata", role: "Status, root cause and proposed entries" },
    { id: "signoff", kind: "web-client", label: "Controller sign-off", role: "Reviews evidence and approves" },
    { id: "poster", kind: "workflow", label: "Journal posting", role: "Posts approved entries with an idempotency key" },
    { id: "notifications", kind: "notifications", label: "Ops email", role: "Routes insufficient-evidence breaks to operations" },
    { id: "audit", kind: "object-storage", label: "Immutable audit log", role: "WORM evidence of every step" },
  ],

  edges: [
    { id: "feeds-recon", from: "feeds", to: "recon", label: "Settlement files", protocol: "stream" },
    { id: "ledger-recon", from: "ledger", to: "recon", label: "Positions", protocol: "grpc" },
    { id: "recon-break-queue", from: "recon", to: "break-queue", label: "Break events", protocol: "async" },
    { id: "break-queue-investigator", from: "break-queue", to: "investigator", protocol: "async" },
    { id: "investigator-docs", from: "investigator", to: "docs", label: "Inspect evidence", protocol: "grpc" },
    { id: "investigator-sandbox", from: "investigator", to: "sandbox", label: "Read-only query", protocol: "grpc" },
    { id: "investigator-llm", from: "investigator", to: "llm", label: "Reason / classify", protocol: "grpc" },
    { id: "investigator-meta", from: "investigator", to: "meta", label: "Save proposal" },
    { id: "investigator-signoff", from: "investigator", to: "signoff", label: "Proposal" },
    { id: "signoff-poster", from: "signoff", to: "poster", label: "Approve", protocol: "grpc" },
    { id: "poster-ledger", from: "poster", to: "ledger", label: "Post JE", protocol: "grpc" },
    { id: "investigator-audit", from: "investigator", to: "audit", label: "Tool calls", protocol: "stream" },
    { id: "signoff-audit", from: "signoff", to: "audit", label: "Approval", protocol: "stream" },
    { id: "investigator-notifications", from: "investigator", to: "notifications", label: "Insufficient evidence", protocol: "async" },
  ],

  flows: [
    {
      id: "detect",
      name: "Detect a break",
      steps: [
        { edge: "feeds-recon", text: "Custodian settlement files land for the trade date." },
        { edge: "ledger-recon", text: "The engine reads the matching internal positions." },
        { edge: "recon-break-queue", text: "Exact decimal comparison finds quantity, price, FX or fee mismatches." },
        { edge: "break-queue-investigator", text: "Each break becomes a work item with its delta and evidence links." },
      ],
    },
    {
      id: "investigate",
      name: "Investigate",
      steps: [
        { edge: "investigator-docs", text: "The agent reads custodian statements and broker emails for the security." },
        { edge: "investigator-sandbox", text: "It runs bounded read-only SQL to compare lots and corporate actions." },
        { edge: "investigator-llm", text: "The model proposes a root-cause code from the evidence, never doing arithmetic itself." },
        { edge: "investigator-meta", text: "A balanced journal entry is validated deterministically and saved as a proposal." },
      ],
    },
    {
      id: "approve",
      name: "Approve and post",
      steps: [
        { edge: "investigator-signoff", text: "The proposal appears in the controller queue with its evidence." },
        { edge: "signoff-poster", text: "A controller approves; the idempotency key is the break id." },
        { edge: "poster-ledger", text: "The journal entry is posted to the ledger exactly once." },
        { edge: "signoff-audit", text: "The approval and posting are appended to the WORM audit log." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "The LLM proposes an unbalanced entry",
      fix: "A deterministic pre-commit gate asserts debits equal credits to 4 decimals; the proposal is rejected otherwise.",
      nodes: ["investigator", "meta"],
    },
    {
      problem: "A custodian email or attachment is missing",
      fix: "Mark INSUFFICIENT_EVIDENCE and route straight to the operations queue.",
      nodes: ["investigator", "notifications"],
    },
    {
      problem: "Unbounded agent SQL damages a warehouse",
      fix: "Read-only credentials, row/time limits and a sandbox with no write path.",
      nodes: ["sandbox"],
    },
    {
      problem: "Audit evidence is disputed later",
      fix: "WORM storage with input hashes and the exact SQL for every step.",
      nodes: ["audit"],
    },
    {
      problem: "Floating-point rounding in FX",
      fix: "Decimal arithmetic end to end; the model never touches numeric fields.",
      nodes: ["recon", "investigator"],
    },
    {
      problem: "Duplicate breaks for the same trade",
      fix: "A unique key on security + trade date + source references.",
      nodes: ["recon", "break-queue"],
    },
  ],

  scaling: [
    "Partition feeds by security and trade date.",
    "Run recon as an idempotent batch per date partition.",
    "Scale investigation workers on the break queue.",
    "Pool read-only sandboxes with per-query quotas.",
    "Write audit to WORM object storage and index hashes separately.",
    "Route controller approvals by desk and asset class.",
  ],

  extensions: [
    "Corporate-action-aware matching.",
    "Cross-currency netting before posting.",
    "Anomaly clustering across breaks.",
    "Chat-style follow-up questions on a break.",
    "Regulatory reporting exports.",
  ],
};
