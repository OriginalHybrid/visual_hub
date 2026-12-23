import type { SystemDesignInput } from "../../../lib/sd-types";

export const jobScheduler: SystemDesignInput = {
  slug: "job-scheduler",
  name: "Distributed job scheduler",
  tagline: "Cron, delayed jobs and at-least-once execution",
  description:
    "Millions of cron and delayed jobs share one durable definition store and a sharded due index. An elected dispatcher turns due jobs into runs and pushes them onto priority queues; workers claim each run with a lease and fencing token, execute idempotent handlers and report events. Expired leases are re-queued, and exhausted retries land in a dead-letter queue.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["leader-election", "idempotency", "back-pressure", "sharding", "event-driven"],

  requirements: {
    functional: [
      "Schedule one-off, delayed and recurring (cron) jobs with a payload",
      "Pause, resume, update and delete a job",
      "Execute each due run at least once with timeouts, retries and backoff",
      "Recover runs whose worker crashed or stopped heartbeating",
      "Keep run history and move exhausted jobs to a dead-letter queue",
      "Per-tenant quotas and priority lanes",
    ],
    nonFunctional: [
      "Hundreds of millions of runs per day with second-level scheduling latency",
      "Never run the same run concurrently on two workers (leases + fencing)",
      "At-least-once execution; handlers must be idempotent",
      "Survive dispatcher or worker loss without losing or duplicating work",
      "Fair across tenants, with back-pressure when workers are saturated",
    ],
  },

  apis: [
    {
      method: "POST",
      path: "/v1/jobs",
      purpose: "{ name, schedule (cron | at), payload, priority?, timeout?, retry?, idempotencyKey } → { id }",
    },
    { method: "PATCH", path: "/v1/jobs/{id}", purpose: "Pause, resume or replace the schedule and payload" },
    { method: "DELETE", path: "/v1/jobs/{id}", purpose: "Stop future runs (history is kept)" },
    { method: "GET", path: "/v1/jobs/{id}/runs", purpose: "Run history: state, attempt, worker, duration, error" },
    { method: "GRPC", path: "Claim / renew / complete (runId, workerId, token)", purpose: "Worker lease protocol" },
    { method: "GET", path: "/v1/dlq", purpose: "Inspect and replay dead-lettered runs" },
  ],

  estimates: [
    { label: "Runs per day", value: "≈ 100 M", derivation: "1.2 k/s average, ~10 k/s at the top of each minute" },
    { label: "Active schedules", value: "≈ 20 M", derivation: "Each is indexed by its next due time, never scanned per tick" },
    { label: "Worker capacity", value: "≈ 100 k jobs/s", derivation: "2,000 workers × 50 concurrent jobs" },
    { label: "Lease writes", value: "≈ 300 M/day", derivation: "Claim + renew + complete per run" },
    { label: "Run history (30 days)", value: "≈ 1.5 TB", derivation: "100 M runs/day × ~500 bytes × 30-day TTL" },
  ],

  dataModel: [
    {
      entity: "Job definition",
      store: "Relational DB",
      key: "jobId",
      fields: ["tenantId", "schedule", "payloadRef", "priority", "state", "nextRunAt", "timeout", "retryPolicy"],
      why: "Transactional updates of nextRunAt and pause/resume need row-level consistency",
    },
    {
      entity: "Due entry",
      store: "In-memory sorted set (sharded)",
      key: "nextRunAt + jobId",
      fields: ["shard", "tenantId", "priority"],
      why: "Cheap 'what is due now' range reads; rebuilt from the job store if lost",
    },
    {
      entity: "Job run",
      store: "Wide-column DB (TTL)",
      key: "runId",
      fields: ["jobId", "scheduledAt", "state", "workerId", "leaseUntil", "attempt", "error"],
      why: "High write volume, queried by id and job, expires after 30 days",
    },
    {
      entity: "Lease",
      store: "Coordination store",
      key: "runId",
      fields: ["workerId", "expiresAt", "fencingToken"],
      why: "Compare-and-set claim/renew; the fencing token rejects a stale worker's writes",
    },
    {
      entity: "Worker",
      store: "Coordination store",
      key: "workerId",
      fields: ["capacity", "labels", "lastHeartbeat"],
      why: "Liveness and routing: expired heartbeats release a worker's leases",
    },
    {
      entity: "Payload",
      store: "Object storage",
      key: "payloadId",
      fields: ["body", "contentType", "checksum"],
      why: "Large payloads stay out of the scheduler's hot databases",
    },
    {
      entity: "Dead letter",
      store: "Message queue",
      key: "runId",
      fields: ["payloadRef", "attempts", "lastError", "failedAt"],
      why: "Kept for inspection and replay without blocking the live queues",
    },
  ],

  nodes: [
    { id: "producers", kind: "service", label: "Producer services", role: "Create and update jobs through the API" },
    { id: "admin", kind: "web-client", label: "Ops dashboard", role: "Pause, inspect and replay jobs and runs" },
    { id: "api", kind: "api-gateway", label: "Scheduler API", role: "Validates schedules, stores definitions and maintains the due index" },
    { id: "job-db", kind: "relational-db", label: "Job definitions", role: "Durable schedule, payload pointer and state per job" },
    { id: "timer", kind: "cache", label: "Due index", role: "Sharded sorted set of nextRunAt → jobId" },
    { id: "leader", kind: "coordination", label: "Dispatcher leader", role: "One active dispatcher per shard via a lease" },
    { id: "dispatcher", kind: "service", label: "Dispatcher", role: "Pops due entries, creates runs and enqueues them" },
    { id: "dispatch-q", kind: "message-queue", label: "Ready queue", role: "Priority lanes with per-tenant fairness" },
    { id: "workers", kind: "service", label: "Worker fleet", role: "Claims runs, executes handlers and reports results" },
    { id: "lease", kind: "coordination", label: "Lease store", role: "Compare-and-set claims with a fencing token" },
    { id: "registry", kind: "coordination", label: "Worker registry", role: "Heartbeats, capacity and labels" },
    { id: "run-db", kind: "wide-column-db", label: "Run history", role: "State per attempt with a 30-day TTL" },
    { id: "payload", kind: "object-storage", label: "Payload store", role: "Job bodies read by workers" },
    { id: "dlq", kind: "message-queue", label: "Dead-letter queue", role: "Runs that exhausted their retries" },
    { id: "events", kind: "event-stream", label: "Run events", role: "Started, succeeded, failed and retry events" },
    { id: "analytics", kind: "data-warehouse", label: "Job analytics", role: "Success rate, latency and tenant usage" },
    { id: "metrics", kind: "observability", label: "Metrics & alerting", role: "Lag, lease churn, backlog and error rates" },
  ],

  edges: [
    { id: "producers-api", from: "producers", to: "api", label: "POST /v1/jobs" },
    { id: "admin-api", from: "admin", to: "api", label: "Manage" },
    { id: "api-jobdb", from: "api", to: "job-db" },
    { id: "api-timer", from: "api", to: "timer", label: "Schedule nextRunAt" },
    { id: "leader-dispatcher", from: "leader", to: "dispatcher", label: "Only the leader polls" },
    { id: "timer-dispatcher", from: "timer", to: "dispatcher", label: "Due entries" },
    { id: "dispatcher-jobdb", from: "dispatcher", to: "job-db", label: "Load job", protocol: "grpc" },
    { id: "dispatcher-rundb", from: "dispatcher", to: "run-db", label: "Create run" },
    { id: "dispatcher-dispatchq", from: "dispatcher", to: "dispatch-q", label: "Enqueue", protocol: "async" },
    { id: "dispatchq-workers", from: "dispatch-q", to: "workers", protocol: "async" },
    { id: "workers-lease", from: "workers", to: "lease", label: "Claim / renew", protocol: "grpc" },
    { id: "lease-dispatcher", from: "lease", to: "dispatcher", label: "Expired leases" },
    { id: "workers-registry", from: "workers", to: "registry", label: "Heartbeat" },
    { id: "registry-lease", from: "registry", to: "lease", label: "Release on dead worker" },
    { id: "workers-payload", from: "workers", to: "payload", label: "Read payload" },
    { id: "workers-rundb", from: "workers", to: "run-db", label: "Result" },
    { id: "workers-dlq", from: "workers", to: "dlq", label: "Retries exhausted", protocol: "async" },
    { id: "workers-events", from: "workers", to: "events", protocol: "stream" },
    { id: "events-analytics", from: "events", to: "analytics", protocol: "stream" },
    { id: "events-metrics", from: "events", to: "metrics", protocol: "stream" },
  ],

  flows: [
    {
      id: "schedule",
      name: "Schedule a job",
      steps: [
        { edge: "producers-api", text: "A service posts a cron expression or a run-at timestamp.", api: "POST /v1/jobs" },
        { edge: "api-jobdb", text: "The definition is validated and stored; the payload goes to object storage." },
        { edge: "api-timer", text: "Its next due time is written to the sharded due index. No scanner ever walks all jobs." },
      ],
    },
    {
      id: "execute",
      name: "Run a due job",
      steps: [
        { edge: "leader-dispatcher", text: "Only the elected dispatcher for this shard polls, so a due entry is not popped twice." },
        { edge: "timer-dispatcher", text: "It pops every entry whose time has passed." },
        { edge: "dispatcher-jobdb", text: "The job definition is loaded and the next occurrence is computed." },
        { edge: "dispatcher-rundb", text: "A run row is created with state queued and the current attempt number." },
        { edge: "dispatcher-dispatchq", text: "The run id goes to a priority lane, fair across tenants." },
        { edge: "dispatchq-workers", text: "An idle worker pulls it." },
        { edge: "workers-lease", text: "It claims the run with compare-and-set and receives a fencing token." },
        { edge: "workers-payload", text: "It fetches the payload and runs the handler with a timeout." },
        { edge: "workers-rundb", text: "The result is written only if the fencing token is still current." },
        { edge: "workers-events", text: "A run event feeds analytics and alerting." },
        { edge: "events-analytics", text: "Dashboards show latency, failures and tenant usage." },
      ],
    },
    {
      id: "crash",
      name: "A worker crashes",
      steps: [
        { edge: "workers-registry", text: "Heartbeats stop, so the registry marks the worker dead." },
        { edge: "registry-lease", text: "Its leases are released (or expire on their own)." },
        { edge: "lease-dispatcher", text: "The dispatcher sees the expired leases and re-queues those runs." },
        { edge: "dispatcher-dispatchq", text: "They go back to the ready queue with the attempt count preserved." },
        { edge: "dispatchq-workers", text: "Another worker claims them; the fencing token makes the old worker's late write invalid." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Minute-boundary spikes: thousands of cron jobs fire together",
      fix: "Jitter cron slots, shard the due index by time bucket, and let dispatchers run per shard.",
      nodes: ["timer", "dispatcher"],
    },
    {
      problem: "Duplicate execution after a worker crash",
      fix: "Leases with fencing tokens plus idempotent handlers; late writes from an old worker are rejected.",
      nodes: ["lease", "workers", "run-db"],
    },
    {
      problem: "One noisy tenant starves the rest",
      fix: "Per-tenant queues with weighted fair scheduling and quota tokens.",
      nodes: ["dispatch-q", "dispatcher"],
    },
    {
      problem: "Run-status writes overwhelm the database",
      fix: "Batch updates, write events to the stream and keep only the latest state per run with a TTL.",
      nodes: ["run-db", "events"],
    },
    {
      problem: "Worker backlog grows during incidents",
      fix: "Autoscale on queue age, apply back-pressure to producers, and keep a priority lane for critical jobs.",
      nodes: ["dispatch-q", "workers"],
    },
  ],

  scaling: [
    "Partition the due index by time bucket and hash; each dispatcher owns a shard.",
    "Keep leases in a low-latency coordination store and use fencing tokens instead of distributed locks around the handler.",
    "Shard run history by runId with a TTL; ship aggregates to the warehouse.",
    "Run separate worker pools per job type and tenant class.",
    "Deploy regional schedulers with one leader per shard and replicate definitions across regions.",
  ],

  extensions: [
    "Workflow DAGs where a run depends on earlier runs.",
    "Per-tenant rate limits and cost budgets.",
    "Timezone-aware cron and holiday calendars.",
    "Exactly-once side effects via a transactional outbox in the handler.",
    "Serverless workers for spiky, short jobs.",
  ],
};
