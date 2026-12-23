import type { SystemDesignInput } from "../../../lib/sd-types";

export const procurementNegotiator: SystemDesignInput = {
  slug: "procurement-negotiator",
  name: "Procurement negotiator",
  tagline: "Multi-round vendor negotiation with hard price guardrails",
  description:
    "An ERP reorder threshold starts a durable negotiation workflow. A quarantined extractor with no tools turns vendor emails and PDFs into strict JSON quotes, and a privileged buyer agent works only on that sanitised JSON. A deterministic optimizer computes landed cost, and a guardrail outside the model refuses any PO above the approved ceiling or to an unapproved vendor.",
  category: "commerce-fintech",
  difficulty: 3,
  concepts: ["saga", "idempotency", "event-driven"],

  requirements: {
    functional: [
      "Trigger RFQs from ERP reorder thresholds",
      "Send RFQs to approved vendors and track threads",
      "Parse vendor quotes from PDF, Excel and email",
      "Compute total landed cost (price + freight + duties + lead-time risk)",
      "Conduct multi-round negotiations inside ceiling/floor limits",
      "Create POs and update the ERP",
    ],
    nonFunctional: [
      "Malicious vendor email can never raise a ceiling or redirect a payment",
      "Negotiation threads survive 1–30 days and service restarts",
      "Landed-cost maths is deterministic and reproducible",
      "Only approved vendors receive POs",
      "Every message and decision is audited",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/rfqs", purpose: "{ sku, quantity, requiredBy, vendorIds } → { rfqId }" },
    { method: "GET", path: "/v1/rfqs/{id}", purpose: "Quotes, best landed cost and negotiation state" },
    { method: "POST", path: "/v1/rfqs/{id}/messages", purpose: "Send a counter-offer (validated by the workflow)" },
    { method: "POST", path: "/v1/quotes/{id}/accept", purpose: "Accept within guardrails → PO" },
    { method: "POST", path: "/v1/inbound/email", purpose: "Vendor reply webhook (raw bytes to quarantine)" },
    { method: "GET", path: "/v1/purchase-orders/{id}", purpose: "PO status and ERP reference" },
  ],

  estimates: [
    { label: "Tracked SKUs", value: "≈ 50 k", derivation: "Mid-size manufacturer" },
    { label: "RFQs per day", value: "≈ 1 k", derivation: "2% of SKUs hit a reorder threshold" },
    { label: "Vendors per RFQ", value: "≈ 5", derivation: "Approved list with capacity filters" },
    { label: "Negotiation life", value: "1–30 days", derivation: "Durable workflow, not a held-open request" },
    { label: "Landed-cost compute", value: "< 100 ms", derivation: "Deterministic OR-Tools model per candidate" },
    { label: "Guardrail violations accepted", value: "0", derivation: "Hard check before any PO" },
  ],

  dataModel: [
    {
      entity: "RFQ",
      store: "Relational DB",
      key: "rfqId",
      fields: ["sku", "quantity", "requiredBy", "ceilingUsd", "status", "round"],
      why: "The durable unit of the negotiation",
    },
    {
      entity: "Quote",
      store: "Wide-column DB",
      key: "rfqId + vendorId + round",
      fields: ["unitPrice", "currency", "moq", "leadTimeDays", "freight", "duties", "validUntil", "rawDocumentRef"],
      why: "Structured output of the extractor, kept for every round",
    },
    {
      entity: "Vendor",
      store: "Relational DB",
      key: "vendorId",
      fields: ["name", "approved", "domains", "capabilities", "riskScore"],
      why: "The allowlist the guardrail checks",
    },
    {
      entity: "Purchase order",
      store: "Relational DB",
      key: "poId",
      fields: ["rfqId", "vendorId", "lines", "totalUsd", "erpRef", "status"],
      why: "The only document that can commit money",
    },
    {
      entity: "Negotiation event",
      store: "Event streaming",
      key: "rfqId + seq",
      fields: ["actor", "kind", "messageRef", "quoteId", "at"],
      why: "Replayable thread and audit",
    },
    {
      entity: "Guardrail decision",
      store: "Event streaming",
      key: "poCandidateId",
      fields: ["ceiling", "vendorApproved", "landedCost", "allow", "reason"],
      why: "Proves why a PO was allowed or refused",
    },
  ],

  nodes: [
    { id: "erp", kind: "relational-db", label: "ERP", role: "Inventory, reorder points and vendor master" },
    { id: "workflow", kind: "workflow", label: "Negotiation workflow", role: "Durable multi-day RFQ orchestration" },
    { id: "buyer", kind: "service", label: "Privileged buyer agent", role: "Decides counter-offers from sanitised quotes and ERP rules" },
    { id: "extractor", kind: "ml-platform", label: "Quarantined extractor", role: "Parses untrusted email/PDF into strict JSON, no tools" },
    { id: "email", kind: "notifications", label: "Email gateway", role: "Sends RFQs and counters, receives replies" },
    { id: "vendor-api", kind: "partner-api", label: "Vendor portal", role: "Alternate quote channel" },
    { id: "optimizer", kind: "service", label: "Landed-cost optimizer", role: "Unit price + freight + duties + lead-time risk" },
    { id: "approval", kind: "workflow", label: "Human approval", role: "Large or unusual POs" },
    { id: "po", kind: "relational-db", label: "Purchase orders", role: "Committed orders and ERP references" },
    { id: "guardrails", kind: "coordination", label: "Price guardrails", role: "Approved ceiling, floor and vendor list" },
    { id: "llm", kind: "service", label: "LLM gateway", role: "Extraction and negotiation drafting" },
    { id: "audit", kind: "event-stream", label: "Audit stream", role: "Every message, quote, decision and PO" },
  ],

  edges: [
    { id: "erp-workflow", from: "erp", to: "workflow", label: "Reorder trigger", protocol: "cdc" },
    { id: "workflow-buyer", from: "workflow", to: "buyer", label: "Next round", protocol: "grpc" },
    { id: "workflow-email", from: "workflow", to: "email", label: "Send RFQ / counter", protocol: "async" },
    { id: "email-extractor", from: "email", to: "extractor", label: "Raw reply" },
    { id: "extractor-llm", from: "extractor", to: "llm", label: "Extract only", protocol: "grpc" },
    { id: "extractor-buyer", from: "extractor", to: "buyer", label: "Sanitized JSON", protocol: "grpc" },
    { id: "buyer-optimizer", from: "buyer", to: "optimizer", label: "Compute landed cost", protocol: "grpc" },
    { id: "guardrails-buyer", from: "guardrails", to: "buyer", label: "Ceiling / vendor list", protocol: "grpc" },
    { id: "optimizer-approval", from: "optimizer", to: "approval", label: "Best offer" },
    { id: "approval-workflow", from: "approval", to: "workflow", label: "Approve" },
    { id: "workflow-po", from: "workflow", to: "po", label: "Create PO" },
    { id: "po-vendor-api", from: "po", to: "vendor-api", label: "Send PO" },
    { id: "po-erp", from: "po", to: "erp", label: "Update ERP" },
    { id: "buyer-audit", from: "buyer", to: "audit", label: "Decisions", protocol: "stream" },
    { id: "workflow-audit", from: "workflow", to: "audit", label: "PO events", protocol: "stream" },
  ],

  flows: [
    {
      id: "rfq",
      name: "Start an RFQ",
      steps: [
        { edge: "erp-workflow", text: "Stock drops below the reorder point." },
        { edge: "workflow-buyer", text: "The workflow asks the buyer agent for a shortlist and an opening ask." },
        { edge: "workflow-email", text: "RFQs go to approved vendors; the workflow parks until replies arrive." },
      ],
    },
    {
      id: "quote",
      name: "Parse a vendor quote",
      steps: [
        { edge: "email-extractor", text: "The raw email and attachments go to quarantine." },
        { edge: "extractor-llm", text: "A no-tools extractor turns them into strict JSON: price, MOQ, lead time, currency." },
        { edge: "extractor-buyer", text: "Only the sanitised JSON reaches the privileged buyer." },
        { edge: "buyer-optimizer", text: "Landed cost is computed deterministically for each candidate." },
      ],
    },
    {
      id: "po",
      name: "Accept and send a PO",
      steps: [
        { edge: "optimizer-approval", text: "The best landed cost is proposed." },
        { edge: "approval-workflow", text: "A human approves if the amount or vendor needs it." },
        { edge: "workflow-po", text: "The PO is written with a deterministic id." },
        { edge: "po-vendor-api", text: "It is sent to the vendor portal." },
        { edge: "workflow-audit", text: "The final guardrail decision and PO are audited." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Prompt injection in a vendor email",
      fix: "A quarantined extractor with no tools and a strict JSON schema; the buyer never sees raw prose.",
      nodes: ["extractor", "buyer"],
    },
    {
      problem: "The model accepts an over-ceiling price",
      fix: "A deterministic guardrail checks landed cost and the approved vendor list before any PO.",
      nodes: ["guardrails", "po"],
    },
    {
      problem: "Messy PDFs and Excel sheets",
      fix: "Structured extraction with confidence scores and a human review queue for low confidence.",
      nodes: ["extractor", "approval"],
    },
    {
      problem: "Threads that run for weeks",
      fix: "A durable workflow with one event per message instead of a held-open request.",
      nodes: ["workflow"],
    },
    {
      problem: "Vendor impersonation",
      fix: "Approved vendor domains, DKIM checks and a human confirmation for bank-detail changes.",
      nodes: ["vendor-api", "email", "approval"],
    },
    {
      problem: "Lead-time risk hides in the unit price",
      fix: "The optimizer scores landed cost with lead time and penalties, not just price.",
      nodes: ["optimizer"],
    },
  ],

  scaling: [
    "One durable workflow instance per RFQ.",
    "Extractor and buyer pools scale on inbound email volume.",
    "The optimizer is stateless and cacheable by quote hash.",
    "Inbound email is rate-limited per vendor and domain.",
    "ERP reads go to replicas; PO writes use the primary.",
    "Audit events are append-only.",
  ],

  extensions: [
    "Supplier scorecards from delivery history.",
    "Multi-currency hedging hints.",
    "Auctions with sealed bids.",
    "Contract compliance and term matching.",
    "ERP write-back with reconciliation.",
  ],
};
