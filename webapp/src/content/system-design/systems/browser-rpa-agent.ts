import type { SystemDesignInput } from "../../../lib/sd-types";

export const browserRpaAgent: SystemDesignInput = {
  slug: "browser-rpa-agent",
  name: "Browser RPA agent",
  tagline: "Automate legacy portals with a human handoff",
  description:
    "A pool of isolated Chromium sessions drives portals that have no API. Each step fuses a simplified accessibility tree with a redacted screenshot marked with numbered boxes, and the VLM returns a structured action (click mark 14, type a vault reference). Secrets are resolved inside the worker, never shown to the model, and CAPTCHA or MFA pauses the job for a live operator over a streamed browser.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["webrtc", "authentication", "idempotency"],

  requirements: {
    functional: [
      "Run scheduled jobs against legacy web portals",
      "Perceive pages from a screenshot plus a simplified accessibility tree",
      "Fill forms, paginate tables, upload and download PDFs",
      "Adapt to minor layout shifts",
      "Detect CAPTCHA/MFA and pause for a live human handoff",
      "Record every action and artifact for audit",
    ],
    nonFunctional: [
      "Passwords, SSNs and session cookies never enter a prompt or an uploaded screenshot",
      "< 3 s per perception-action step",
      "200 concurrent Chromium workers (2 vCPU, 4 GB each)",
      "One tenant's cookies never leak into another's browser",
      "A failed step retries idempotently or pauses, never blindly re-clicks Pay",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/jobs", purpose: "{ target, script, credentialsRef, schedule } → { jobId }" },
    { method: "GET", path: "/v1/jobs/{id}", purpose: "Status, step index, screenshots and artifacts" },
    { method: "POST", path: "/v1/jobs/{id}/pause", purpose: "Pause for a human" },
    { method: "WS", path: "/v1/jobs/{id}/handoff", purpose: "Live browser stream + input for the operator" },
    { method: "POST", path: "/v1/jobs/{id}/resume", purpose: "Operator hands control back" },
  ],

  estimates: [
    { label: "Concurrent workers", value: "200", derivation: "Chromium pods at 2 vCPU / 4 GB" },
    { label: "Step latency", value: "< 3 s", derivation: "Screenshot + AX tree + VLM + action" },
    { label: "Steps per job", value: "≈ 40", derivation: "Login, navigate, fill, submit, download" },
    { label: "Screenshot volume", value: "≈ 1 TB/day", derivation: "200 workers × 20 steps/min × 200 KB × 86,400 s, 7-day retention" },
    { label: "Handoff rate", value: "≈ 5% of jobs", derivation: "CAPTCHA, MFA, unexpected dialogs" },
    { label: "Secret leakage", value: "0", derivation: "Vault resolution happens after the model output; screenshots redact password fields" },
  ],

  dataModel: [
    {
      entity: "Job",
      store: "Relational DB",
      key: "jobId",
      fields: ["tenantId", "target", "scriptVersion", "credentialRef", "status", "step", "createdBy"],
      why: "Small, transactional state for scheduling and audit",
    },
    {
      entity: "Step",
      store: "Event streaming",
      key: "jobId + seq",
      fields: ["action", "markId", "valueRef", "durationMs", "result"],
      why: "Replayable action log without storing raw secrets",
    },
    {
      entity: "Screenshot",
      store: "Object storage",
      key: "jobId + seq",
      fields: ["redactedPng", "axTree", "marks"],
      why: "Large, expiring artifacts; password fields are blacked out before upload",
    },
    {
      entity: "Session",
      store: "Relational DB",
      key: "sessionId",
      fields: ["tenantId", "profileRef", "cookieRef", "expiresAt"],
      why: "Ephemeral browser profile and cookie references, never shared across tenants",
    },
    {
      entity: "Credential",
      store: "Secret vault",
      key: "vaultPath",
      fields: ["username", "password", "otpSeed"],
      why: "Secrets stay in the vault; only a reference is stored in metadata",
    },
    {
      entity: "Artifact",
      store: "Object storage",
      key: "jobId + name",
      fields: ["pdf", "csv", "download", "scanResult"],
      why: "Downloaded files are scanned before they reach the user",
    },
  ],

  nodes: [
    { id: "scheduler", kind: "workflow", label: "Job scheduler", role: "Queues and retries jobs with idempotent step ids" },
    { id: "browser-pool", kind: "service", label: "Chromium pool", role: "Isolated browser sessions with Playwright" },
    { id: "dom", kind: "service", label: "Set-of-marks injector", role: "Numbers interactive nodes and redacts sensitive fields" },
    { id: "vlm", kind: "ml-platform", label: "VLM + DOM fusion", role: "Chooses the next action from the marked page" },
    { id: "vault", kind: "secrets", label: "Credential vault", role: "Resolves {{VAULT:*}} in the worker process" },
    { id: "handoff", kind: "webrtc-media", label: "noVNC / WebRTC handoff", role: "Streams the live browser to an operator" },
    { id: "console", kind: "web-client", label: "Operator console", role: "Takes over for CAPTCHA, MFA and judgement calls" },
    { id: "screenshots", kind: "object-storage", label: "Screenshot store", role: "Redacted frames and AX trees with a TTL" },
    { id: "action-log", kind: "event-stream", label: "Action log", role: "Every action with its mark id and result" },
    { id: "policy", kind: "identity", label: "Job policy", role: "Which targets and actions a tenant may automate" },
    { id: "job-db", kind: "relational-db", label: "Job store", role: "Jobs, steps and session references" },
  ],

  edges: [
    { id: "policy-scheduler", from: "policy", to: "scheduler", label: "Authorize job", protocol: "grpc" },
    { id: "scheduler-browser-pool", from: "scheduler", to: "browser-pool", label: "Run step", protocol: "grpc" },
    { id: "scheduler-job-db", from: "scheduler", to: "job-db", label: "State" },
    { id: "browser-pool-dom", from: "browser-pool", to: "dom", label: "Inject marks", protocol: "grpc" },
    { id: "browser-pool-vlm", from: "browser-pool", to: "vlm", label: "Screenshot + AX tree", protocol: "grpc" },
    { id: "vlm-browser-pool", from: "vlm", to: "browser-pool", label: "Structured action", protocol: "grpc" },
    { id: "browser-pool-vault", from: "browser-pool", to: "vault", label: "Resolve secret", protocol: "grpc" },
    { id: "browser-pool-handoff", from: "browser-pool", to: "handoff", label: "CAPTCHA / MFA", protocol: "grpc" },
    { id: "handoff-console", from: "handoff", to: "console", label: "Live stream", protocol: "ws" },
    { id: "console-handoff", from: "console", to: "handoff", label: "Resume", protocol: "grpc" },
    { id: "browser-pool-screenshots", from: "browser-pool", to: "screenshots", label: "Redacted frames" },
    { id: "browser-pool-action-log", from: "browser-pool", to: "action-log", label: "Step events", protocol: "stream" },
  ],

  flows: [
    {
      id: "run",
      name: "Run one step",
      steps: [
        { edge: "scheduler-browser-pool", text: "The scheduler leases the next step to an isolated browser worker." },
        { edge: "browser-pool-dom", text: "The page is queried for interactive nodes, numbered, and password fields are blacked out." },
        { edge: "browser-pool-vlm", text: "The marked screenshot and simplified AX tree go to the VLM." },
        { edge: "vlm-browser-pool", text: "It returns a strict action: click mark 14 or type {{VAULT:ERP_PASS}}." },
        { edge: "browser-pool-vault", text: "Vault references are resolved inside the worker and typed directly into the locator." },
      ],
    },
    {
      id: "handoff",
      name: "Human handoff",
      steps: [
        { edge: "browser-pool-handoff", text: "A CAPTCHA or MFA prompt pauses the job." },
        { edge: "handoff-console", text: "The operator sees and controls the live browser." },
        { edge: "console-handoff", text: "The operator solves it and hands control back." },
        { edge: "browser-pool-dom", text: "The worker re-perceives the page and resumes from the next step." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "CAPTCHA and MFA block automation",
      fix: "Pause cleanly and stream the browser to a human instead of guessing.",
      nodes: ["handoff", "console"],
    },
    {
      problem: "UI layout shifts break selectors",
      fix: "Fuse the accessibility tree with vision and target numbered marks, not raw CSS paths.",
      nodes: ["dom", "vlm"],
    },
    {
      problem: "Credentials leak into prompts or screenshots",
      fix: "Redact sensitive inputs before upload and resolve vault references only in the worker.",
      nodes: ["vault", "screenshots"],
    },
    {
      problem: "A retry clicks Pay twice",
      fix: "Idempotent step ids and a post-condition check before retrying a side-effecting action.",
      nodes: ["scheduler", "action-log"],
    },
    {
      problem: "Slow or flaky legacy pages",
      fix: "Explicit waits, timeouts, bounded retries and a screenshot on failure.",
      nodes: ["browser-pool", "screenshots"],
    },
    {
      problem: "VLM cost per step",
      fix: "Try DOM-based heuristics first; call the VLM only on ambiguity or layout change.",
      nodes: ["vlm", "dom"],
    },
  ],

  scaling: [
    "Warm browser pools per tenant and region.",
    "Queue jobs by priority and per-domain concurrency.",
    "Recycle browser profiles after each job; never share cookies across tenants.",
    "Expire screenshots aggressively; keep the action log longer.",
    "Scale the VLM pool separately from the browser fleet.",
  ],

  extensions: [
    "Recorded human demonstrations that become scripts.",
    "File upload/download with malware scanning.",
    "CAPTCHA providers for low-risk flows.",
    "Selector self-healing from failures.",
    "Compliance evidence packs per job.",
  ],
};
