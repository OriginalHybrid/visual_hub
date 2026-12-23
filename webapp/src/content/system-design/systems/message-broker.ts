import type { SystemDesignInput } from "../../../lib/sd-types";

export const messageBroker: SystemDesignInput = {
  slug: "message-broker",
  name: "Message broker internals",
  tagline: "Partitions, replication and consumer groups",
  description:
    "A topic is split into partitions, each an append-only log replicated across brokers. Producers batch records and choose a partition by key, while the leader of each partition appends to a segment and followers pull the same bytes. Consumers join a group, get an assignment from the coordinator, fetch from partition leaders and commit offsets. A controller quorum owns metadata and promotes replicas when a broker dies.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["event-driven", "sharding", "leader-election", "back-pressure", "idempotency"],

  requirements: {
    functional: [
      "Create topics with a partition count and replication factor",
      "Produce records with an optional key; preserve order per partition",
      "Consume with consumer groups, offsets and replay",
      "Retain records by time or size and support compaction",
      "Replicate partitions and fail over a broker",
      "Register schemas and enforce compatibility",
    ],
    nonFunctional: [
      "Millions of records per second per cluster",
      "Low-latency produce/consume with batching",
      "Durability with acks=all; tolerate a broker or rack loss",
      "Strict ordering within a partition",
      "Horizontal scale by adding partitions and brokers",
      "Back-pressure instead of unbounded memory when consumers lag",
    ],
  },

  apis: [
    { method: "GRPC", path: "Produce(topic, key?, value, acks)", purpose: "Append a record; acks=0/1/all" },
    { method: "GRPC", path: "Fetch(topic, partition, offset, maxBytes)", purpose: "Read a batch from a partition leader" },
    { method: "GRPC", path: "CommitOffsets(group, generation, offsets)", purpose: "Persist consumer progress" },
    { method: "GRPC", path: "JoinGroup / Heartbeat / LeaveGroup", purpose: "Group membership and partition assignment" },
    { method: "GRPC", path: "Metadata(topics)", purpose: "Partition leaders, replicas and ISR" },
    { method: "POST", path: "/v1/topics", purpose: "Admin: create/alter a topic, partitions and retention" },
    { method: "POST", path: "/v1/schemas", purpose: "Register a schema version with a compatibility mode" },
  ],

  estimates: [
    { label: "Cluster ingress", value: "≈ 1 GB/s", derivation: "1 M records/s × 1 KB average" },
    { label: "Replicated bytes", value: "≈ 3 GB/s", derivation: "3× replication factor across racks" },
    { label: "Raw storage per day", value: "≈ 86 TB", derivation: "1 GB/s × 86,400 s" },
    { label: "Retention (7 days)", value: "≈ 600 TB", derivation: "86 TB/day × 7, before compaction" },
    { label: "Partitions per cluster", value: "≈ 20 k", derivation: "10 brokers × 2,000 partitions (files, replicas and metadata)" },
    { label: "P99 produce latency", value: "< 10 ms acks=1 · < 50 ms acks=all", derivation: "Cross-AZ replication dominates the all-acks path" },
  ],

  dataModel: [
    {
      entity: "Partition log",
      store: "Local disk segments",
      key: "topic + partition + offset",
      fields: ["offset", "timestamp", "key", "value", "headers", "CRC"],
      why: "Append-only sequential writes; the segment is the unit of retention and replication",
    },
    {
      entity: "Offset index",
      store: "Local sparse index file",
      key: "partition + offset",
      fields: ["filePosition", "compressedOffset"],
      why: "Finds a record without scanning the segment",
    },
    {
      entity: "Consumer offset",
      store: "Coordination store",
      key: "group + topic + partition",
      fields: ["offset", "generation", "metadata"],
      why: "Committed progress survives consumer restarts",
    },
    {
      entity: "Group membership",
      store: "Coordination store",
      key: "groupId",
      fields: ["members", "leaderId", "generation", "assignor"],
      why: "The coordinator drives rebalances and assignments",
    },
    {
      entity: "Topic metadata",
      store: "Coordination store",
      key: "topic",
      fields: ["partitions", "replicationFactor", "leaders", "isr", "configs"],
      why: "Every client and broker needs the leader map",
    },
    {
      entity: "Schema",
      store: "Schema registry DB",
      key: "subject + version",
      fields: ["schema", "compatibility"],
      why: "Producers and consumers evolve payloads safely",
    },
  ],

  nodes: [
    { id: "producer", kind: "service", label: "Producers", role: "Batch and compress records, choose a partition" },
    { id: "consumer", kind: "service", label: "Consumers", role: "Fetch batches, process and commit offsets" },
    { id: "broker-a", kind: "event-stream", label: "Broker A (leader p0)", role: "Appends to the leader log and serves fetches" },
    { id: "broker-b", kind: "event-stream", label: "Broker B (replica p0)", role: "Pulls the log, can be promoted" },
    { id: "broker-c", kind: "event-stream", label: "Broker C", role: "Hosts other partitions and replicas" },
    { id: "controller", kind: "coordination", label: "Controller quorum", role: "Metadata, leader election and replica assignment" },
    { id: "group-coordinator", kind: "service", label: "Group coordinator", role: "Membership, generations and partition assignment" },
    { id: "offsets", kind: "coordination", label: "Offset store", role: "Committed offsets per group and partition" },
    { id: "log", kind: "object-storage", label: "Partition log (segments)", role: "Sequential segment files on disk; tiered to object storage" },
    { id: "index", kind: "cache", label: "Offset index", role: "Sparse offset → file position map" },
    { id: "admin", kind: "web-client", label: "Admin console", role: "Topics, partitions, quotas and lag" },
    { id: "schema-registry", kind: "service", label: "Schema registry", role: "Versioned schemas with compatibility checks" },
    { id: "monitoring", kind: "observability", label: "Monitoring", role: "ISR, lag, disk, request latency and under-replication" },
  ],

  edges: [
    { id: "producer-broker-a", from: "producer", to: "broker-a", label: "Produce" },
    { id: "producer-schema", from: "producer", to: "schema-registry", label: "Register / validate", protocol: "grpc" },
    { id: "broker-a-log", from: "broker-a", to: "log", label: "Append segment" },
    { id: "log-broker-a", from: "log", to: "broker-a", label: "Read segments" },
    { id: "broker-a-index", from: "broker-a", to: "index", label: "Lookup offset" },
    { id: "broker-a-broker-b", from: "broker-a", to: "broker-b", label: "Replicate", protocol: "async" },
    { id: "broker-a-broker-c", from: "broker-a", to: "broker-c", label: "Replicate", protocol: "async" },
    { id: "controller-broker-a", from: "controller", to: "broker-a", label: "Leader election" },
    { id: "controller-broker-b", from: "controller", to: "broker-b", label: "Assignment / promote" },
    { id: "controller-broker-c", from: "controller", to: "broker-c", label: "Assignment" },
    { id: "admin-controller", from: "admin", to: "controller", label: "Create topic" },
    { id: "group-coordinator-consumer", from: "group-coordinator", to: "consumer", label: "Assignment", protocol: "grpc" },
    { id: "consumer-broker-a", from: "consumer", to: "broker-a", label: "Fetch" },
    { id: "consumer-broker-b", from: "consumer", to: "broker-b", label: "Fetch after failover" },
    { id: "consumer-offsets", from: "consumer", to: "offsets", label: "Commit", protocol: "grpc" },
    { id: "broker-a-monitoring", from: "broker-a", to: "monitoring", label: "Metrics" },
  ],

  flows: [
    {
      id: "produce",
      name: "Produce a record",
      steps: [
        { edge: "producer-broker-a", text: "The producer batches records for partition p0 and sends them to the leader, Broker A." },
        { edge: "broker-a-log", text: "A appends the batch to the active segment and fsyncs according to the durability setting." },
        { edge: "broker-a-broker-b", text: "Replica B pulls the same bytes asynchronously." },
        { edge: "broker-a-broker-c", text: "Replica C does too; with acks=all the leader waits for the in-sync replicas before acknowledging." },
      ],
    },
    {
      id: "consume",
      name: "Consume and commit",
      steps: [
        { edge: "group-coordinator-consumer", text: "The consumer joins the group and receives its partitions from the assigned leader." },
        { edge: "consumer-broker-a", text: "It fetches from each partition leader, starting at its committed offset." },
        { edge: "log-broker-a", text: "The broker reads the segments (zero-copy to the socket)." },
        { edge: "consumer-offsets", text: "After processing it commits the new offset; a crash re-reads from the last commit." },
      ],
    },
    {
      id: "failover",
      name: "A broker fails",
      steps: [
        { edge: "controller-broker-a", text: "The controller stops hearing from Broker A and marks its partitions as leaderless." },
        { edge: "controller-broker-b", text: "It promotes an in-sync replica, here Broker B, and bumps the leader epoch." },
        { edge: "consumer-broker-b", text: "Clients refresh metadata and reconnect to the new leader; producers retry idempotently." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "A hot partition limits a topic",
      fix: "Choose keys with many values, use a sticky partitioner for keyless traffic, and add partitions while accepting that ordering changes.",
      nodes: ["broker-a", "producer"],
    },
    {
      problem: "Replication lag shrinks the ISR",
      fix: "acks=all, min.insync.replicas, rack-aware placement and enough network headroom.",
      nodes: ["broker-a", "broker-b", "broker-c"],
    },
    {
      problem: "Rebalance storms when consumers restart",
      fix: "Cooperative sticky assignment, static membership and longer session timeouts.",
      nodes: ["group-coordinator", "consumer"],
    },
    {
      problem: "Disk throughput and page cache pressure",
      fix: "Sequential writes, batching, compression (lz4/zstd) and zero-copy sends; separate log disks from the OS.",
      nodes: ["log", "broker-a"],
    },
    {
      problem: "Metadata churn with many partitions",
      fix: "A KRaft-style quorum with watch-based metadata propagation and fewer, larger partitions.",
      nodes: ["controller", "admin"],
    },
    {
      problem: "Consumer lag grows during spikes",
      fix: "Add consumers only up to the partition count, scale downstream processing, and apply back-pressure to producers.",
      nodes: ["consumer", "offsets"],
    },
  ],

  scaling: [
    "Add brokers and move partitions to rebalance disks and network.",
    "Increase partitions for throughput (ordering is only per partition).",
    "Use rack/AZ-aware replication with min ISR for durability.",
    "Tier old segments to object storage for long retention.",
    "Batch, compress and use zero-copy fetches for throughput.",
    "Separate clusters or quotas per tenant to stop noisy neighbours.",
  ],

  extensions: [
    "Exactly-once semantics with transactions and idempotent producers.",
    "Schema registry and schema evolution.",
    "Tiered storage for weeks of replay.",
    "Mirroring between regions and clusters.",
    "Kafka Connect-style sinks and sources.",
    "Quotas per client, user and topic.",
  ],
};
