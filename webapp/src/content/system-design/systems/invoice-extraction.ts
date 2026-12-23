import type { SystemDesignInput } from "../../../lib/sd-types";

export const invoiceExtraction: SystemDesignInput = {
  slug: "invoice-extraction",
  name: "Invoice extraction",
  tagline: "Millions of pages into validated line items",
  description:
    "Uploaded PDFs are split into pages, OCRed with a layout-aware engine and extracted by a cheap fine-tuned model first. A deterministic validator checks that line items plus tax minus discount equal the total; only pages that fail or have low OCR confidence escalate to a frontier VLM. Humans see just the exceptions, with the page image beside the parsed fields.",
  category: "commerce-fintech",
  difficulty: 3,
  concepts: ["back-pressure", "idempotency", "event-driven"],

  requirements: {
    functional: [
      "Process scanned PDFs, receipts and handwritten forms in batch and real time",
      "Extract nested line-item tables into a strict JSON schema",
      "Validate totals arithmetically before accepting",
      "Route only low-confidence or inconsistent pages to humans",
      "Version schemas and models per extraction",
      "Export results to ERP or CSV",
    ],
    nonFunctional: [
      "> 99% field-level accuracy on financial totals",
      "Average cost < $0.005 per page via model cascading",
      "Throughput of millions of pages per day",
      "Every extraction is idempotent by page content hash",
      "PII is access-controlled and never sent to external models without a DPA",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/documents", purpose: "Multipart or signed-URL upload → { docId }" },
    { method: "GET", path: "/v1/documents/{id}", purpose: "Page statuses, extracted fields and confidence" },
    { method: "POST", path: "/v1/documents/{id}/reprocess", purpose: "Re-run pages with a new model or schema" },
    { method: "GET", path: "/v1/reviews", purpose: "The human exception queue" },
    { method: "POST", path: "/v1/reviews/{id}", purpose: "Submit corrected fields" },
  ],

  estimates: [
    { label: "Pages per day", value: "1 M+", derivation: "Invoices, receipts and forms across tenants" },
    { label: "Cost per page", value: "< $0.005", derivation: "Small model for most pages, frontier only on failures" },
    { label: "Field accuracy", value: "> 99%", derivation: "On totals after deterministic validation" },
    { label: "OCR confidence gate", value: "0.85", derivation: "Below it a page escalates" },
    { label: "Human review", value: "≈ 5% of pages", derivation: "Low confidence or arithmetic mismatch" },
    { label: "Frontier calls saved", value: "≈ 80%", derivation: "The cascade catches most pages cheaply" },
  ],

  dataModel: [
    {
      entity: "Document",
      store: "Relational DB",
      key: "docId",
      fields: ["tenantId", "pages", "status", "s3Key", "uploadedAt"],
      why: "Progress and ownership per document",
    },
    {
      entity: "Extraction",
      store: "Wide-column DB",
      key: "docId + page",
      fields: ["fieldsJson", "confidence", "model", "schemaVersion", "validated"],
      why: "One row per page with the model that produced it",
    },
    {
      entity: "Line item",
      store: "Wide-column DB",
      key: "docId + page + line",
      fields: ["description", "quantity", "unitPrice", "amount", "tax"],
      why: "Structured rows validated against the total",
    },
    {
      entity: "Review task",
      store: "Relational DB",
      key: "taskId",
      fields: ["page", "reason", "assignee", "status", "correctedFields"],
      why: "Only exceptions reach a human",
    },
    {
      entity: "Model version",
      store: "Relational DB",
      key: "modelId",
      fields: ["provider", "version", "pricePerPage", "capabilities"],
      why: "Cost and reproducibility per extraction",
    },
    {
      entity: "Cache entry",
      store: "In-memory cache",
      key: "inputHash + model",
      fields: ["output", "TTL"],
      why: "Reprocessing the same page or a duplicate upload is free",
    },
  ],

  nodes: [
    { id: "upload", kind: "api-gateway", label: "Upload API", role: "Signed upload URLs and document creation" },
    { id: "queue", kind: "message-queue", label: "Page queue", role: "Back-pressure between uploads and GPUs" },
    { id: "splitter", kind: "service", label: "Page splitter", role: "Separates pages and detects rotation" },
    { id: "ocr", kind: "ml-platform", label: "Layout OCR", role: "Text, boxes, tables and confidence" },
    { id: "extractor", kind: "ml-platform", label: "Cascaded extractor", role: "Fine-tuned small model for most pages" },
    { id: "frontier", kind: "ml-platform", label: "Frontier VLM", role: "Only for low confidence or mismatched totals" },
    { id: "validator", kind: "service", label: "Deterministic validator", role: "Line items + tax − discount == total; schema check" },
    { id: "hitl", kind: "web-client", label: "HITL exception queue", role: "Humans fix only the pages that need it" },
    { id: "results", kind: "relational-db", label: "Extraction results", role: "Final fields and review state" },
    { id: "document-store", kind: "object-storage", label: "Document store", role: "Original PDFs and page images" },
    { id: "cache", kind: "cache", label: "OCR / model cache", role: "Duplicate pages and reprocesses" },
  ],

  edges: [
    { id: "upload-document-store", from: "upload", to: "document-store", label: "Store PDF" },
    { id: "upload-queue", from: "upload", to: "queue", label: "Enqueue", protocol: "async" },
    { id: "queue-splitter", from: "queue", to: "splitter", protocol: "async" },
    { id: "splitter-ocr", from: "splitter", to: "ocr", label: "Page image", protocol: "grpc" },
    { id: "ocr-extractor", from: "ocr", to: "extractor", label: "Pages + text", protocol: "grpc" },
    { id: "extractor-validator", from: "extractor", to: "validator", label: "Structured JSON", protocol: "grpc" },
    { id: "extractor-frontier", from: "extractor", to: "frontier", label: "Low confidence", protocol: "grpc" },
    { id: "frontier-validator", from: "frontier", to: "validator", label: "Retry with VLM", protocol: "grpc" },
    { id: "validator-results", from: "validator", to: "results", label: "Persist" },
    { id: "validator-hitl", from: "validator", to: "hitl", label: "Low confidence / mismatch" },
    { id: "hitl-results", from: "hitl", to: "results", label: "Reviewer fix" },
    { id: "hitl-queue", from: "hitl", to: "queue", label: "Reprocess" },
    { id: "queue-cache", from: "queue", to: "cache", label: "Cache hit", protocol: "grpc" },
  ],

  flows: [
    {
      id: "process",
      name: "Process a document",
      steps: [
        { edge: "upload-queue", text: "A new PDF is enqueued page by page." },
        { edge: "queue-splitter", text: "A worker leases a page and normalises its image." },
        { edge: "splitter-ocr", text: "Layout OCR returns text, boxes and a confidence score." },
        { edge: "ocr-extractor", text: "The small model turns the page into the strict JSON schema." },
        { edge: "extractor-validator", text: "The validator checks the schema and that the totals add up." },
      ],
    },
    {
      id: "escalate",
      name: "Escalate a page",
      steps: [
        { edge: "extractor-frontier", text: "Low confidence or a broken total escalates." },
        { edge: "frontier-validator", text: "The frontier VLM re-extracts the page." },
        { edge: "validator-hitl", text: "If it still fails, a human task is created." },
        { edge: "hitl-results", text: "The reviewer's correction is stored as the final value." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "OCR errors on poor scans",
      fix: "Layout-aware OCR, confidence gating and an image-quality check before extraction.",
      nodes: ["ocr", "splitter"],
    },
    {
      problem: "The model returns numbers that don't add up",
      fix: "A deterministic validator rejects the page; the model never decides correctness.",
      nodes: ["validator"],
    },
    {
      problem: "Frontier VLM cost",
      fix: "Cascade: cheap model first, frontier only on failures.",
      nodes: ["extractor", "frontier"],
    },
    {
      problem: "Handwritten or unusual forms",
      fix: "Escalate to the VLM and then to a human reviewer.",
      nodes: ["frontier", "hitl"],
    },
    {
      problem: "Duplicate uploads waste GPU",
      fix: "Content hash cache of OCR and extraction output.",
      nodes: ["cache", "queue"],
    },
    {
      problem: "PII in documents",
      fix: "Access control, encrypted storage and tenant-scoped retention; no external calls without a DPA.",
      nodes: ["document-store", "results"],
    },
  ],

  scaling: [
    "Queue per tenant with fair scheduling.",
    "Separate GPU pools for OCR, small extraction and the frontier model.",
    "Cache by page content hash and model version.",
    "Object storage with a lifecycle policy for originals.",
    "Results roll up to the warehouse for accuracy tracking.",
    "Idempotent page processing keyed by docId + page + model.",
  ],

  extensions: [
    "Multi-language invoices.",
    "ERP connectors for automatic posting.",
    "Fraud and duplicate-invoice detection.",
    "Human-in-the-loop active learning.",
    "Confidence-aware export with a review flag.",
  ],
};
