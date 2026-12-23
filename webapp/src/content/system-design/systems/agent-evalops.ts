import type { SystemDesignInput } from "../../../lib/sd-types";

export const agentEvalOps: SystemDesignInput = {
  slug: "agent-evalops",
  name: "Agent EvalOps",
  tagline: "Regression-test agent outcomes and trajectories",
  description:
    "Every PR that changes a prompt, model, tool or harness reruns a golden task suite in deterministic mock environments. Graders are tiered: deterministic state diffs first, then trajectory metrics (tool precision, steps, cost), then a pairwise LLM judge with swapped A/B ordering. A stats engine decides whether the difference is real and the merge gate blocks regressions instead of noisy wins.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["back-pressure", "event-driven", "sharding"],

  requirements: {
    functional: [
      "Run golden task suites against a PR's prompt/model/tool/harness changes",
      "Grade final outcomes (DB diff, test pass) and trajectories (tool calls, latency, cost, safety)",
      "Compare candidate vs baseline with statistical tests",
      "Post a PR report and block regressions",
      "Re-run one task or one suite on demand",
      "Track pass@k and pass^k",
    ],
    nonFunctional: [
      "1,000+ trajectories in parallel in under 10 minutes",
      "LLM-judge variance under 2% across repeats",
      "Deterministic environments: the same seed gives the same state",
      "Cost per suite is bounded and visible",
      "Results are reproducible from stored artifacts",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/evals", purpose: "{ suite, candidateSha, baselineSha } → { evalId }" },
    { method: "GET", path: "/v1/evals/{id}", purpose: "Progress, pass rates and regression verdict" },
    { method: "GET", path: "/v1/evals/{id}/tasks/{taskId}", purpose: "Trajectory, grades and artifact links" },
    { method: "POST", path: "/v1/evals/{id}/rerun", purpose: "Rerun a task or the whole suite" },
    { method: "POST", path: "/v1/webhooks/github", purpose: "PR events that trigger the suite" },
  ],

  estimates: [
    { label: "Suite size", value: "≈ 500 tasks", derivation: "Golden scenarios per harness version" },
    { label: "Trials per task", value: "3", derivation: "pass^k needs independent runs" },
    { label: "Trajectories per run", value: "≈ 1,500", derivation: "500 tasks × 3 trials" },
    { label: "Wall clock", value: "< 10 min", derivation: "1,500 in parallel across the sandbox pool" },
    { label: "LLM-judge variance", value: "< 2%", derivation: "Pairwise, swapped order, temperature 0" },
    { label: "Cost per eval", value: "≈ $40", derivation: "Agent + judge tokens across the suite" },
  ],

  dataModel: [
    {
      entity: "Eval run",
      store: "Relational DB",
      key: "evalId",
      fields: ["suite", "candidateSha", "baselineSha", "status", "passAt1", "passHatK", "costUsd"],
      why: "Summary row the PR gate reads",
    },
    {
      entity: "Task result",
      store: "Relational DB",
      key: "evalId + taskId + trial",
      fields: ["passed", "steps", "toolCalls", "latencyMs", "costUsd", "failureKind"],
      why: "Per-trial metrics for the stats engine",
    },
    {
      entity: "Trajectory",
      store: "Object storage",
      key: "evalId + taskId + trial",
      fields: ["messages", "toolCalls", "stdout", "finalState"],
      why: "Large, inspectable evidence for every failure",
    },
    {
      entity: "Grade",
      store: "Relational DB",
      key: "evalId + taskId + trial + tier",
      fields: ["tier", "score", "rationale", "judgeModel"],
      why: "Deterministic, trajectory and judge scores kept separately",
    },
    {
      entity: "Baseline snapshot",
      store: "Object storage",
      key: "suite + baselineSha",
      fields: ["results", "seed", "envVersion"],
      why: "Reuse the baseline instead of rerunning it on every PR",
    },
    {
      entity: "Mock environment",
      store: "Object storage",
      key: "envId + seed",
      fields: ["seedData", "services", "snapshot"],
      why: "Deterministic worlds with realistic failure injection",
    },
  ],

  nodes: [
    { id: "pr", kind: "partner-api", label: "GitHub PR", role: "Triggers the suite and receives the verdict" },
    { id: "orchestrator", kind: "workflow", label: "Eval orchestrator", role: "Splits suites into tasks and aggregates results" },
    { id: "queue", kind: "message-queue", label: "Eval queue", role: "Back-pressure between PRs and the sandbox pool" },
    { id: "mock-env", kind: "service", label: "Deterministic mock env", role: "Seeded services and databases per task" },
    { id: "sandbox", kind: "serverless", label: "Eval sandboxes", role: "Isolated environments for each trajectory" },
    { id: "harness", kind: "service", label: "Harness under test", role: "The agent runtime from the candidate SHA" },
    { id: "graders", kind: "service", label: "Tiered graders", role: "State diff, trajectory metrics and safety checks" },
    { id: "judge", kind: "ml-platform", label: "Pairwise LLM judge", role: "Baseline vs candidate with swapped order" },
    { id: "stats", kind: "service", label: "Stats engine", role: "Bootstrap confidence intervals and regression tests" },
    { id: "gate", kind: "api-gateway", label: "PR diff gate", role: "Marks the check pass/fail from the verdict" },
    { id: "results", kind: "data-warehouse", label: "Eval results", role: "Long-term trends per suite and model" },
    { id: "artifacts", kind: "object-storage", label: "Trajectory artifacts", role: "Logs, diffs and transcripts" },
  ],

  edges: [
    { id: "pr-orchestrator", from: "pr", to: "orchestrator", label: "PR event" },
    { id: "orchestrator-queue", from: "orchestrator", to: "queue", protocol: "async" },
    { id: "queue-mock-env", from: "queue", to: "mock-env", protocol: "async" },
    { id: "mock-env-sandbox", from: "mock-env", to: "sandbox", label: "Ephemeral env", protocol: "grpc" },
    { id: "mock-env-harness", from: "mock-env", to: "harness", label: "Run agent", protocol: "grpc" },
    { id: "harness-graders", from: "harness", to: "graders", label: "Trajectory", protocol: "stream" },
    { id: "graders-judge", from: "graders", to: "judge", label: "Pairwise", protocol: "grpc" },
    { id: "graders-stats", from: "graders", to: "stats", protocol: "grpc" },
    { id: "stats-gate", from: "stats", to: "gate", label: "Regression?", protocol: "grpc" },
    { id: "gate-pr", from: "gate", to: "pr", label: "Block merge" },
    { id: "orchestrator-artifact", from: "orchestrator", to: "artifacts", label: "Save trajectory" },
    { id: "harness-results", from: "harness", to: "results", label: "Metrics", protocol: "stream" },
    { id: "stats-results", from: "stats", to: "results", label: "Verdict", protocol: "stream" },
  ],

  flows: [
    {
      id: "suite",
      name: "Run the suite",
      steps: [
        { edge: "pr-orchestrator", text: "A PR touching prompts or harness code triggers the suite." },
        { edge: "orchestrator-queue", text: "Tasks are enqueued with bounded concurrency." },
        { edge: "queue-mock-env", text: "Workers lease tasks and build seeded environments." },
        { edge: "mock-env-harness", text: "The candidate agent runs with a fixed seed and budget." },
        { edge: "harness-graders", text: "The full trajectory and final state are handed to the graders." },
      ],
    },
    {
      id: "grade",
      name: "Grade and gate",
      steps: [
        { edge: "graders-judge", text: "Low-confidence rubrics go to a pairwise judge, run twice with A/B swapped." },
        { edge: "graders-stats", text: "Pass rates and cost deltas get confidence intervals." },
        { edge: "stats-gate", text: "The gate fails only a statistically credible regression." },
        { edge: "gate-pr", text: "The GitHub check is updated and the PR is blocked." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Flaky, non-deterministic environments",
      fix: "Seeded mock services and snapshot/restore per trial, with the seed stored.",
      nodes: ["mock-env", "sandbox"],
    },
    {
      problem: "LLM-judge position bias",
      fix: "Run each comparison twice with swapped A/B and count a win only if both agree.",
      nodes: ["judge"],
    },
    {
      problem: "Cost of grading every trajectory",
      fix: "Tiered grading: cheap deterministic checks first, judge only the survivors.",
      nodes: ["graders", "judge"],
    },
    {
      problem: "Single-trial luck",
      fix: "Three trials and report pass^k, not just pass@1.",
      nodes: ["orchestrator", "stats"],
    },
    {
      problem: "PR spam from unrelated suites",
      fix: "Select suites by changed paths and reuse baseline snapshots.",
      nodes: ["pr", "orchestrator"],
    },
    {
      problem: "Artifacts grow without bound",
      fix: "Object storage with per-eval retention and links from the results table.",
      nodes: ["artifacts", "results"],
    },
  ],

  scaling: [
    "Sandbox pools scale per PR burst; the queue applies back-pressure.",
    "Tasks shard by suite and are independent.",
    "Baseline results are cached by suite + SHA.",
    "Judge calls are batched and rate-limited.",
    "Results roll up into the warehouse for trend analysis.",
    "Artifacts are tiered to cold storage after the retention window.",
  ],

  extensions: [
    "Online shadow evaluation on real traffic.",
    "Human review of judge disagreements.",
    "Cost/latency Pareto reports.",
    "Per-tenant golden suites.",
    "Automatic bisection of a regressing commit.",
  ],
};
