import type { SystemDesignInput } from "../../../lib/sd-types";

export const collaborativeEditor: SystemDesignInput = {
  slug: "collaborative-editor",
  name: "Collaborative document editing",
  tagline: "Real-time co-editing with conflict-free merges",
  description:
    "Editors apply changes locally and stream operations over a WebSocket, so typing never waits for the network. A sequencer assigns each document a total order, persists the operation log and updates hot in-memory state; fan-out workers broadcast accepted ops to every editor. CRDT operations converge regardless of order, snapshots compact the log, and presence is ephemeral.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["websockets", "event-driven", "idempotency", "distributed-locks", "multi-region"],

  requirements: {
    functional: [
      "Open, edit and share documents with many simultaneous editors",
      "Merge concurrent edits without losing anyone's changes",
      "Show remote cursors and selections live",
      "Work offline and merge when reconnected",
      "Version history, restore and per-document permissions",
      "Comments and read-only viewers",
    ],
    nonFunctional: [
      "Local echo under 16 ms; remote ops under 200 ms across a region",
      "Convergent state: every editor ends with the same document",
      "No acknowledged operation is ever lost",
      "Scale to thousands of editors on one document",
      "Presence is cheap and disposable; documents are durable",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/docs", purpose: "{ title, template? } → { docId, snapshotVersion }" },
    { method: "GET", path: "/v1/docs/{id}", purpose: "Metadata, permissions and the latest snapshot pointer" },
    { method: "WS", path: "/v1/docs/{id}/stream", purpose: "Ops up, ordered ops + acks + presence down" },
    { method: "POST", path: "/v1/docs/{id}/snapshot", purpose: "Force a snapshot (admin or before export)" },
    { method: "GET", path: "/v1/docs/{id}/history", purpose: "Versions with authors and time" },
    { method: "PUT", path: "/v1/docs/{id}/permissions", purpose: "Grant viewer, commenter, editor or owner" },
  ],

  estimates: [
    { label: "Concurrent editors", value: "≈ 500 k", derivation: "10 M daily editors with a 5% concurrent peak" },
    { label: "Ops per second", value: "≈ 170 k avg / 500 k peak", derivation: "500 k editors × 20 ops/min ÷ 60" },
    { label: "Op log per day", value: "≈ 14 TB", derivation: "170 k ops/s × 86,400 s × ~1 KB per op" },
    { label: "Snapshot storage", value: "≈ 50 TB", derivation: "50 M documents × ~1 MB compressed state" },
    { label: "Presence updates", value: "≈ 2 M/s", derivation: "500 k editors × 4 cursor updates/s (never stored)" },
  ],

  dataModel: [
    {
      entity: "Document",
      store: "Relational DB",
      key: "docId",
      fields: ["ownerId", "title", "folderId", "snapshotVersion", "createdAt", "deletedAt"],
      why: "Small, consistent metadata with sharing and listing queries",
    },
    {
      entity: "Operation",
      store: "Event streaming log",
      key: "docId + serverSeq",
      fields: ["opId", "authorId", "clientSeq", "vectorClock", "op", "serverTime"],
      why: "Durable total order per document, replayable for recovery and history",
    },
    {
      entity: "Snapshot",
      store: "Object storage",
      key: "docId + version",
      fields: ["stateBlob", "lastServerSeq", "checksum"],
      why: "Compacts the log and makes opening a document a single read",
    },
    {
      entity: "Presence",
      store: "In-memory cache",
      key: "docId + userId",
      fields: ["cursor", "selection", "lastSeen"],
      why: "Ephemeral, high-frequency and safe to lose on a restart",
    },
    {
      entity: "Permission",
      store: "Relational DB",
      key: "docId + actorId",
      fields: ["role", "grantedBy", "expiresAt"],
      why: "Checked on connect and on every share change",
    },
    {
      entity: "Acknowledged op",
      store: "In-memory cache (TTL)",
      key: "opId",
      fields: ["docId", "serverSeq"],
      why: "Reconnect resends unacked ops; the server drops the duplicates",
    },
  ],

  nodes: [
    { id: "client", kind: "web-client", label: "Editor client", role: "Local CRDT state, optimistic echo and an offline op buffer" },
    { id: "ws", kind: "realtime-gateway", label: "WebSocket gateway", role: "Sticky connections, auth and per-document subscriptions" },
    { id: "presence", kind: "cache", label: "Presence store", role: "Cursors and selections with a TTL" },
    { id: "docapi", kind: "api-gateway", label: "Document API", role: "Metadata, snapshots, history and sharing" },
    { id: "auth", kind: "identity", label: "Auth & permissions", role: "Who may read, comment or edit a document" },
    { id: "metadb", kind: "relational-db", label: "Document metadata", role: "Title, owner, folder and snapshot pointer" },
    { id: "doc-shard", kind: "coordination", label: "Document ownership", role: "Pins each document to one sequencer shard" },
    { id: "sequencer", kind: "service", label: "Sequencer", role: "Validates ops, assigns a server sequence and updates hot state" },
    { id: "hot-cache", kind: "cache", label: "Hot document state", role: "In-memory CRDT state for documents with active editors" },
    { id: "opstream", kind: "event-stream", label: "Operation log", role: "Durable, ordered per document, replayable" },
    { id: "fanout", kind: "stream-processor", label: "Fan-out workers", role: "Broadcast accepted ops to every editor in a document" },
    { id: "snapshot-worker", kind: "workflow", label: "Snapshot worker", role: "Compacts the log into a snapshot every N ops" },
    { id: "snapshot-store", kind: "object-storage", label: "Snapshot store", role: "Materialised document state per version" },
    { id: "history-db", kind: "wide-column-db", label: "History & versions", role: "Restore points and audit trail" },
    { id: "analytics", kind: "data-warehouse", label: "Usage analytics", role: "Edits, active documents and latency" },
    { id: "observability", kind: "observability", label: "Metrics & tracing", role: "Op latency, fan-out lag and error rates" },
  ],

  edges: [
    { id: "client-ws", from: "client", to: "ws", label: "Submit ops", protocol: "ws" },
    { id: "ws-client", from: "ws", to: "client", label: "Ordered ops + acks", protocol: "ws" },
    { id: "ws-sequencer", from: "ws", to: "sequencer", label: "Validate", protocol: "grpc" },
    { id: "ws-presence", from: "ws", to: "presence", label: "Cursor", protocol: "grpc" },
    { id: "client-docapi", from: "client", to: "docapi", label: "Metadata / history" },
    { id: "docapi-auth", from: "docapi", to: "auth", protocol: "grpc" },
    { id: "docapi-metadb", from: "docapi", to: "metadb" },
    { id: "docapi-snapshot-store", from: "docapi", to: "snapshot-store", label: "Load snapshot" },
    { id: "docapi-history-db", from: "docapi", to: "history-db", label: "History" },
    { id: "doc-shard-sequencer", from: "doc-shard", to: "sequencer", label: "Owns document", protocol: "grpc" },
    { id: "sequencer-hot-cache", from: "sequencer", to: "hot-cache", label: "Apply", protocol: "grpc" },
    { id: "sequencer-opstream", from: "sequencer", to: "opstream", label: "Append", protocol: "stream" },
    { id: "sequencer-ws", from: "sequencer", to: "ws", label: "Ack", protocol: "grpc" },
    { id: "opstream-fanout", from: "opstream", to: "fanout", protocol: "stream" },
    { id: "fanout-ws", from: "fanout", to: "ws", label: "Broadcast", protocol: "grpc" },
    { id: "opstream-snapshot-worker", from: "opstream", to: "snapshot-worker", protocol: "stream" },
    { id: "snapshot-worker-snapshot-store", from: "snapshot-worker", to: "snapshot-store", label: "Write snapshot" },
    { id: "snapshot-worker-history-db", from: "snapshot-worker", to: "history-db", label: "Version entry" },
    { id: "opstream-analytics", from: "opstream", to: "analytics", protocol: "stream" },
    { id: "opstream-observability", from: "opstream", to: "observability", label: "Metrics", protocol: "stream" },
  ],

  flows: [
    {
      id: "type",
      name: "Type a character",
      steps: [
        { edge: "client-ws", text: "The client applies the change locally and sends the op with a client sequence and vector clock." },
        { edge: "ws-sequencer", text: "The gateway authenticates the connection and forwards it to the document's sequencer shard." },
        { edge: "sequencer-hot-cache", text: "The sequencer validates it against hot state and assigns the next server sequence." },
        { edge: "sequencer-opstream", text: "The op is appended to the durable per-document log." },
        { edge: "opstream-fanout", text: "Fan-out workers read the accepted ops." },
        { edge: "fanout-ws", text: "They broadcast to every gateway subscribed to this document." },
        { edge: "ws-client", text: "Each editor applies the remote op; CRDT merge makes the final state identical everywhere." },
      ],
    },
    {
      id: "open",
      name: "Open a document",
      steps: [
        { edge: "client-docapi", text: "The client asks for metadata and the current snapshot pointer." },
        { edge: "docapi-auth", text: "Permissions decide whether it is a viewer, commenter or editor." },
        { edge: "docapi-metadb", text: "It reads the snapshot version and title." },
        { edge: "docapi-snapshot-store", text: "The snapshot is fetched, then ops after its last sequence are replayed from the log." },
      ],
    },
    {
      id: "snapshot",
      name: "Snapshot a busy document",
      steps: [
        { edge: "opstream-snapshot-worker", text: "Every N ops (or T minutes) the worker materialises the document state." },
        { edge: "snapshot-worker-snapshot-store", text: "It writes the compressed snapshot and its last sequence." },
        { edge: "snapshot-worker-history-db", text: "A version entry is recorded, and older log segments can expire." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "One document with thousands of editors",
      fix: "Batch ops per animation frame, fan out through per-document topics, and sample presence updates.",
      nodes: ["ws", "fanout"],
    },
    {
      problem: "The operation log grows without bound",
      fix: "Snapshot every N ops and expire log segments once the snapshot covers them.",
      nodes: ["opstream", "snapshot-worker"],
    },
    {
      problem: "Reconnect resends operations the server already has",
      fix: "Client op ids plus a server dedupe window; the client only clears its buffer on ack.",
      nodes: ["sequencer", "client"],
    },
    {
      problem: "Concurrent edits must not diverge",
      fix: "CRDT ops are commutative; the sequencer fixes an order for persistence and clients converge on replay.",
      nodes: ["sequencer", "hot-cache"],
    },
    {
      problem: "Cross-region latency for co-editors",
      fix: "Pin each document to one region, route editors there, and keep optimistic local echo.",
      nodes: ["doc-shard", "ws"],
    },
  ],

  scaling: [
    "Shard by docId with one sequencer owner per document.",
    "Scale WebSocket gateways independently and subscribe them to per-document topics.",
    "Snapshot and compact aggressively; keep history in cheap object storage.",
    "Keep presence in memory with a TTL, never in the durable path.",
    "Pin documents to a region and serve read-only snapshot replicas elsewhere.",
  ],

  extensions: [
    "Comments, suggestions and review workflows.",
    "Rich-text schema and plugins (tables, embeds, code blocks).",
    "Offline-first mobile with background sync.",
    "Version restore and named branches.",
    "End-to-end encryption for private documents.",
  ],
};
