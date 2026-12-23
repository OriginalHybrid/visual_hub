import type { SystemDesignInput } from "../../../lib/sd-types";

export const adClickAggregator: SystemDesignInput = {
  slug: "ad-click-aggregator",
  name: "Ad click aggregator",
  tagline: "Billions of events into exactly-once metrics",
  description:
    "Ad servers stream impressions and clicks into a durable partitioned log. A dedupe check and a fraud filter run before windowed aggregation, which keeps per-ad state in checkpoints and writes 1-minute aggregates to a columnar OLAP store. Dashboards read pre-aggregated rows through a cache, while a batch job replays the raw log to correct late or missed windows and finalises billing.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["event-driven", "idempotency", "back-pressure", "sharding", "change-data-capture"],

  requirements: {
    functional: [
      "Ingest impression, click and conversion events in batches",
      "Drop duplicates and invalid traffic before counting",
      "Aggregate by ad, campaign and minute; support day/week rollups",
      "Serve advertiser dashboards and live metrics",
      "Export finalised spend to billing",
      "Replay a time range after a bug or outage",
    ],
    nonFunctional: [
      "Millions of events per second with bounded back-pressure",
      "Effectively exactly-once counts (idempotent upserts + replayable log)",
      "Dashboard freshness of seconds; billing is correct, not fast",
      "Correct under late arrivals and duplicates",
      "Every billed number is auditable back to raw events",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/events", purpose: "Batch of { eventId, adId, type, ts, costMicros, signature }" },
    { method: "GET", path: "/v1/metrics?adId=&from=&to=&granularity=", purpose: "Aggregated impressions, clicks, spend and CTR" },
    { method: "GET", path: "/v1/campaigns/{id}/report", purpose: "Campaign rollup with per-ad breakdown" },
    { method: "WS", path: "/v1/metrics/stream", purpose: "Live counters for an open dashboard" },
    { method: "POST", path: "/v1/replay", purpose: "Re-run a time range from the raw log (admin)" },
    { method: "GET", path: "/v1/invoices/{id}", purpose: "Finalised invoice lines for a billing period" },
  ],

  estimates: [
    { label: "Events per second", value: "≈ 500 k avg / 1 M peak", derivation: "Impressions and clicks across all ad servers" },
    { label: "Events per day", value: "≈ 43 B", derivation: "500 k/s × 86,400 s" },
    { label: "Raw bytes per day", value: "≈ 17 TB", derivation: "43 B events × ~400 bytes" },
    { label: "Aggregate cells per day", value: "≈ 1.4 B", derivation: "1 M ads × 1,440 minutes, before campaign rollups" },
    { label: "Raw retention (30 days)", value: "≈ 500 TB", derivation: "17 TB/day × 30, compressed on the log" },
    { label: "Dashboard QPS", value: "≈ 10 k", derivation: "Advertisers polling a handful of widgets" },
  ],

  dataModel: [
    {
      entity: "Raw event",
      store: "Event streaming log",
      key: "eventId",
      fields: ["adId", "campaignId", "userId", "type", "ts", "costMicros", "ip", "signature"],
      why: "Replayable source of truth for corrections and audits; 30-day retention",
    },
    {
      entity: "Dedupe key",
      store: "In-memory cache (TTL)",
      key: "eventId",
      fields: ["seenAt"],
      why: "Producers retry; a short window collapses duplicates before aggregation",
    },
    {
      entity: "Fraud decision",
      store: "Wide-column DB (TTL)",
      key: "eventId",
      fields: ["score", "reason", "blocked"],
      why: "Explainable invalid-traffic decisions kept long enough for advertiser disputes",
    },
    {
      entity: "Aggregate",
      store: "Columnar OLAP",
      key: "adId + minute",
      fields: ["impressions", "clicks", "spendMicros", "uniqueUsers (HLL)"],
      why: "Idempotent upserts and fast range scans for dashboards",
    },
    {
      entity: "Campaign metadata",
      store: "Relational DB",
      key: "adId",
      fields: ["campaignId", "advertiserId", "bid", "budget", "status"],
      why: "Validated at ingest and joined when rolling up",
    },
    {
      entity: "Invoice",
      store: "Relational DB",
      key: "invoiceId",
      fields: ["period", "advertiserId", "totalMicros", "lines"],
      why: "Immutable billing records reconciled against aggregates",
    },
    {
      entity: "Dashboard cache",
      store: "In-memory cache",
      key: "query + filters",
      fields: ["payload", "TTL"],
      why: "Top pages and time ranges repeat; a few seconds of staleness is fine",
    },
  ],

  nodes: [
    { id: "adservers", kind: "service", label: "Ad servers & SDKs", role: "Emit impression and click events" },
    { id: "collector", kind: "api-gateway", label: "Event collector", role: "Auth, validation, batching and back-pressure" },
    { id: "stream", kind: "event-stream", label: "Click stream", role: "Durable partitioned event log" },
    { id: "dedupe", kind: "cache", label: "Dedupe store", role: "eventId seen recently" },
    { id: "fraud", kind: "ml-platform", label: "Fraud filter", role: "Bot and invalid-traffic scoring" },
    { id: "aggregator", kind: "stream-processor", label: "Windowed aggregator", role: "1-minute windows keyed by ad with checkpointed state" },
    { id: "state", kind: "wide-column-db", label: "Aggregator state", role: "Counters, timers and checkpoints" },
    { id: "olap", kind: "data-warehouse", label: "Metrics OLAP", role: "Columnar aggregates per ad, minute and campaign" },
    { id: "cache", kind: "cache", label: "Dashboard cache", role: "Top campaigns and time ranges" },
    { id: "dash-api", kind: "api-gateway", label: "Metrics API", role: "Queries and authorises dashboards" },
    { id: "dash-client", kind: "web-client", label: "Advertiser dashboard", role: "Charts, filters and live counters" },
    { id: "batch", kind: "batch-processing", label: "Batch reconciler", role: "Replays raw events for late or missed windows" },
    { id: "billing", kind: "workflow", label: "Billing exporter", role: "Finalises spend per campaign into invoices" },
    { id: "ledger", kind: "relational-db", label: "Billing ledger", role: "Immutable invoice lines" },
    { id: "dlq", kind: "message-queue", label: "Dead-letter queue", role: "Poison events and sink failures" },
    { id: "admeta", kind: "relational-db", label: "Campaign metadata", role: "Ad → campaign → advertiser mapping" },
    { id: "observability", kind: "observability", label: "Metrics & alerting", role: "Lag, duplicates, watermark and sink health" },
  ],

  edges: [
    { id: "adservers-collector", from: "adservers", to: "collector", label: "POST /events" },
    { id: "collector-stream", from: "collector", to: "stream", label: "Append", protocol: "stream" },
    { id: "collector-admeta", from: "collector", to: "admeta", label: "Validate ad", protocol: "grpc" },
    { id: "stream-dedupe", from: "stream", to: "dedupe", label: "Seen?", protocol: "grpc" },
    { id: "stream-fraud", from: "stream", to: "fraud", label: "Score", protocol: "grpc" },
    { id: "stream-aggregator", from: "stream", to: "aggregator", protocol: "stream" },
    { id: "aggregator-state", from: "aggregator", to: "state", label: "Read / checkpoint", protocol: "grpc" },
    { id: "aggregator-olap", from: "aggregator", to: "olap", label: "Upsert window", protocol: "stream" },
    { id: "aggregator-dlq", from: "aggregator", to: "dlq", label: "Poison event", protocol: "async" },
    { id: "olap-cache", from: "olap", to: "cache", label: "Invalidate", protocol: "cdc" },
    { id: "client-dash-api", from: "dash-client", to: "dash-api", label: "Query" },
    { id: "dash-api-cache", from: "dash-api", to: "cache", label: "Read" },
    { id: "dash-api-olap", from: "dash-api", to: "olap", label: "On miss", protocol: "grpc" },
    { id: "stream-batch", from: "stream", to: "batch", label: "Raw replay", protocol: "stream" },
    { id: "batch-olap", from: "batch", to: "olap", label: "Corrected windows", protocol: "stream" },
    { id: "olap-billing", from: "olap", to: "billing", label: "Finalised spend", protocol: "grpc" },
    { id: "billing-ledger", from: "billing", to: "ledger" },
    { id: "aggregator-observability", from: "aggregator", to: "observability", label: "Metrics" },
  ],

  flows: [
    {
      id: "ingest",
      name: "Ingest a click",
      steps: [
        { edge: "adservers-collector", text: "The ad server sends a batch signed per advertiser." },
        { edge: "collector-stream", text: "The collector validates and appends to the partitioned log, applying back-pressure when brokers are slow." },
        { edge: "stream-dedupe", text: "The consumer checks the event id; retries from the producer collapse here." },
        { edge: "stream-fraud", text: "A fraud model scores the event and drops bots." },
        { edge: "stream-aggregator", text: "Valid events flow to the windowed aggregator, partitioned by ad id." },
        { edge: "aggregator-state", text: "It reads and checkpoints per-key counters so a restart resumes exactly where it stopped." },
        { edge: "aggregator-olap", text: "The closed 1-minute window is upserted into OLAP; a replay of the same window is idempotent." },
      ],
    },
    {
      id: "dashboard",
      name: "Open a dashboard",
      steps: [
        { edge: "client-dash-api", text: "The advertiser picks a campaign and a date range." },
        { edge: "dash-api-cache", text: "The API reads the pre-aggregated range from cache." },
        { edge: "dash-api-olap", text: "On a miss it queries the columnar store, which scans only the needed minutes." },
        { edge: "olap-cache", text: "New aggregate rows invalidate the affected cache keys so the next view is fresh." },
      ],
    },
    {
      id: "billing",
      name: "Reconcile and bill",
      steps: [
        { edge: "stream-batch", text: "At the end of a period the batch job replays the raw log for the window." },
        { edge: "batch-olap", text: "Late or missed events are folded in and the corrected aggregates replace the streaming ones." },
        { edge: "olap-billing", text: "The billing exporter reads the finalised spend per campaign." },
        { edge: "billing-ledger", text: "Invoice lines are written once and never edited; adjustments are new entries." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Duplicate events inflate spend",
      fix: "eventId dedupe at ingest plus idempotent OLAP upserts keyed by ad + minute; replay overwrites, never adds.",
      nodes: ["dedupe", "aggregator", "olap"],
    },
    {
      problem: "Late events after the window closed",
      fix: "Watermarks with allowed lateness, then batch reconciliation from the raw log.",
      nodes: ["aggregator", "batch"],
    },
    {
      problem: "Hot ads and skewed keys",
      fix: "Local pre-aggregation before shuffle, salted keys for the biggest ads, and enough partitions.",
      nodes: ["aggregator", "stream"],
    },
    {
      problem: "Unbounded aggregator state",
      fix: "Windowed state with TTL, incremental checkpoints and compacted state storage.",
      nodes: ["state", "aggregator"],
    },
    {
      problem: "Consumer lag during traffic spikes",
      fix: "Bounded queues, autoscaling consumers up to the partition count, and sampling only non-billing streams.",
      nodes: ["stream", "collector"],
    },
    {
      problem: "Dashboard scans too much data",
      fix: "Pre-aggregate per minute and campaign, materialise common ranges, cache the top queries.",
      nodes: ["olap", "cache"],
    },
  ],

  scaling: [
    "Partition the log by ad id with enough partitions for the peak.",
    "Pre-aggregate locally before the shuffle to shrink hot keys.",
    "Scale aggregators with partitions; state stays per key.",
    "Use a columnar store with materialised views for campaign rollups.",
    "Keep raw retention short but long enough for billing reconciliation.",
    "Tier old aggregates to cheaper storage.",
  ],

  extensions: [
    "Approximate unique users with HyperLogLog.",
    "Attribution across clicks and conversions.",
    "Real-time fraud feedback to bidding.",
    "Self-serve dashboards with saved reports.",
    "Budget pacing and alerts.",
  ],
};
