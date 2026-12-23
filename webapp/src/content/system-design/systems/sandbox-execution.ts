import type { SystemDesignInput } from "../../../lib/sd-types";

export const sandboxExecution: SystemDesignInput = {
  slug: "sandbox-execution",
  name: "Sandboxed code execution",
  tagline: "Untrusted agent code in disposable MicroVMs",
  description:
    "Agents write code that must run somewhere hostile-safe. A pool scheduler restores a warm Firecracker snapshot, streams input over vsock, executes with CPU/memory/PID/disk quotas and a default-deny egress proxy, uploads artifacts and then destroys the VM. Dirty VMs are never reused across tenants.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["back-pressure", "idempotency", "distributed-locks"],

  requirements: {
    functional: [
      "Execute untrusted Python, Node.js and Bash from agents",
      "Mount ephemeral datasets and export artifacts (CSV, PNG, PDF)",
      "Enforce CPU, RAM, disk, PID and wall-clock quotas",
      "Allowlist network egress (package mirrors only)",
      "Stream stdout/stderr and return an exit code",
      "Audit every execution with tenant and command hash",
    ],
    nonFunctional: [
      "Cold start < 300 ms P95 from API call to ready shell",
      "Hardware-virtualised isolation (no shared host kernel)",
      "No VM is reused across tenants",
      "A runaway process cannot exhaust its host",
      "99.9% availability; executions are idempotent by id",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/executions", purpose: "{ language, code, files, timeoutSec, limits } → { execId }" },
    { method: "GET", path: "/v1/executions/{id}", purpose: "Status, exit code, stdout/stderr and artifacts" },
    { method: "POST", path: "/v1/executions/{id}/cancel", purpose: "Kill the process tree and destroy the VM" },
    { method: "GRPC", path: "sandboxd.Exec(cmd, cwd, env, timeout)", purpose: "Stream chunks over vsock" },
    { method: "GRPC", path: "sandboxd.Upload(files)", purpose: "Mount input files into the guest" },
  ],

  estimates: [
    { label: "Cold start", value: "< 300 ms P95", derivation: "Restore a paused snapshot, not a boot" },
    { label: "Concurrent executions", value: "500", derivation: "Pool size with per-tenant caps" },
    { label: "Max runtime", value: "5 min", derivation: "Wall-clock timeout per execution" },
    { label: "Memory cap", value: "4 GB", derivation: "Per MicroVM; artifacts capped separately" },
    { label: "PID cap", value: "512", derivation: "Fork-bomb protection in the guest cgroup" },
    { label: "Artifact cap", value: "100 MB", derivation: "Scanned and uploaded to object storage" },
  ],

  dataModel: [
    {
      entity: "Execution",
      store: "Relational DB",
      key: "execId",
      fields: ["tenantId", "image", "language", "cmdHash", "status", "exitCode", "startedAt", "endedAt"],
      why: "Idempotency and audit without storing the code itself",
    },
    {
      entity: "Artifact",
      store: "Object storage",
      key: "execId + name",
      fields: ["bytes", "sha256", "mime", "signedUrl"],
      why: "Large outputs are handed back as short-lived URLs",
    },
    {
      entity: "Quota",
      store: "Coordination store",
      key: "tenantId",
      fields: ["concurrent", "cpuMinutes", "memoryMb", "windowStart"],
      why: "Admission control and fair sharing across tenants",
    },
    {
      entity: "Image",
      store: "Object storage",
      key: "imageId",
      fields: ["pythonVersion", "packages", "sha256", "builtAt"],
      why: "Immutable base images shared by warm snapshots",
    },
    {
      entity: "Audit entry",
      store: "Event streaming",
      key: "execId",
      fields: ["tenantId", "caller", "decision", "node", "durationMs"],
      why: "Who ran what, where, and whether it was admitted",
    },
    {
      entity: "Warm pool",
      store: "In-memory (per host)",
      key: "hostId",
      fields: ["available", "paused", "restoring", "imageId"],
      why: "Snapshot supply for sub-300 ms starts",
    },
  ],

  nodes: [
    { id: "tool-gw", kind: "api-gateway", label: "Tool gateway", role: "Auth, schema validation and execution API" },
    { id: "scheduler", kind: "service", label: "Pool scheduler", role: "Admission, placement and lifecycle" },
    { id: "admission", kind: "coordination", label: "Quota / admission", role: "Per-tenant concurrency and CPU minutes" },
    { id: "pool", kind: "serverless", label: "Warm MicroVM snapshots", role: "Paused Firecracker VMs ready to restore" },
    { id: "guest", kind: "service", label: "Guest daemon", role: "Runs commands over vsock and streams output" },
    { id: "egress", kind: "api-gateway", label: "Egress proxy", role: "Default-deny with a package-mirror allowlist" },
    { id: "artifacts", kind: "object-storage", label: "Artifact store", role: "Uploaded outputs and signed URLs" },
    { id: "images", kind: "object-storage", label: "VM images & packages", role: "Base images and preinstalled wheels" },
    { id: "audit", kind: "event-stream", label: "Execution audit", role: "Every admission and execution" },
  ],

  edges: [
    { id: "tool-gw-scheduler", from: "tool-gw", to: "scheduler", label: "Execute", protocol: "grpc" },
    { id: "scheduler-admission", from: "scheduler", to: "admission", label: "Quota", protocol: "grpc" },
    { id: "scheduler-pool", from: "scheduler", to: "pool", label: "Restore snapshot", protocol: "grpc" },
    { id: "pool-guest", from: "pool", to: "guest", label: "vsock", protocol: "grpc" },
    { id: "guest-egress", from: "guest", to: "egress", label: "Package installs" },
    { id: "guest-artifacts", from: "guest", to: "artifacts", label: "Upload outputs" },
    { id: "pool-images", from: "pool", to: "images", label: "Boot image" },
    { id: "scheduler-audit", from: "scheduler", to: "audit", label: "Admission", protocol: "stream" },
    { id: "guest-audit", from: "guest", to: "audit", label: "Exit code", protocol: "stream" },
  ],

  flows: [
    {
      id: "execute",
      name: "Execute a script",
      steps: [
        { edge: "tool-gw-scheduler", text: "The agent submits code with limits and an idempotency key." },
        { edge: "scheduler-admission", text: "The tenant's concurrency and CPU budget are checked." },
        { edge: "scheduler-pool", text: "A paused VM is restored from a warm snapshot." },
        { edge: "pool-guest", text: "Input files and the command are streamed over vsock." },
        { edge: "guest-egress", text: "Any package install goes through the allowlisted proxy." },
        { edge: "guest-artifacts", text: "Produced files are uploaded and returned as signed URLs." },
      ],
    },
    {
      id: "lifecycle",
      name: "VM lifecycle",
      steps: [
        { edge: "pool-images", text: "Hosts boot the immutable base image." },
        { edge: "scheduler-pool", text: "The pool pauses snapshots to keep warm capacity." },
        { edge: "pool-guest", text: "After execution the VM is destroyed, never returned dirty to the pool." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Cold starts dominate latency",
      fix: "Warm paused snapshots and pre-pulled images; restore is ~150 ms versus a full boot.",
      nodes: ["pool", "images"],
    },
    {
      problem: "A dirty VM leaks data across tenants",
      fix: "Destroy after every execution; never reuse a VM across tenants.",
      nodes: ["pool", "guest"],
    },
    {
      problem: "Fork bombs and runaway processes",
      fix: "Guest cgroups: PID max, CPU quota, memory cap and a wall-clock timeout.",
      nodes: ["guest", "scheduler"],
    },
    {
      problem: "Data exfiltration from agent code",
      fix: "Default-deny egress, registry allowlist and no credentials inside the VM.",
      nodes: ["egress"],
    },
    {
      problem: "Noisy neighbours exhaust a host",
      fix: "Admission control and per-tenant quotas before placement.",
      nodes: ["admission", "scheduler"],
    },
    {
      problem: "Artifacts are huge or malicious",
      fix: "Size caps, malware scanning and signed short-lived URLs.",
      nodes: ["artifacts"],
    },
  ],

  scaling: [
    "Pool warm VMs per instance type and region.",
    "Bin-pack executions across hosts and drain before maintenance.",
    "Per-tenant quotas prevent one agent fleet from starving others.",
    "Artifacts expire under a lifecycle policy.",
    "Audit is partitioned by tenant and day.",
  ],

  extensions: [
    "GPU sandboxes for model training or inference.",
    "Long-running notebooks with checkpointing.",
    "Interactive shells for debugging.",
    "Deterministic replay of an execution.",
    "Per-execution network packet capture for security review.",
  ],
};
