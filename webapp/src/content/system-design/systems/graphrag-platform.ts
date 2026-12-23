import type { SystemDesignInput } from "../../../lib/sd-types";

export const graphRagPlatform: SystemDesignInput = {
  slug: "graphrag-platform",
  name: "GraphRAG knowledge platform",
  tagline: "Hybrid BM25, vectors and graph traversal with ACLs",
  description:
    "Enterprise documents stream in from connectors, are parsed into chunks and entities, and land in three indexes: dense vectors, BM25 text and a knowledge graph. A query retrieves from all three, fuses with reciprocal rank fusion and reranks with a cross-encoder. ACL filters are applied before scoring, never after, so a chunk the user cannot see never influences the answer.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["search-indexing", "sharding", "caching", "read-replicas"],

  requirements: {
    functional: [
      "Continuously ingest PDFs, Confluence, Slack, Jira, Drive and SQL schemas",
      "Chunk, embed and extract entities and relationships",
      "Hybrid retrieval: BM25 + dense vectors + knowledge-graph traversal",
      "Return exact page/paragraph citations",
      "Enforce document ACLs on every retrieval",
      "Delete or re-ingest documents without stale results",
    ],
    nonFunctional: [
      "P95 retrieval < 250 ms over 100 M+ chunks",
      "Document updates and ACL revocations reflected in < 60 s",
      "Zero unauthorized document leakage",
      "Tenant isolation at the index level",
      "Incremental re-embedding by content hash",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/query", purpose: "{ query, filters, topK } → { answer, citations[] }" },
    { method: "POST", path: "/v1/documents", purpose: "Ingest or update a document (connector or upload)" },
    { method: "DELETE", path: "/v1/documents/{id}", purpose: "Tombstone a document across all indexes" },
    { method: "GET", path: "/v1/documents/{id}/chunks", purpose: "Debug chunking and ACLs" },
    { method: "POST", path: "/v1/feedback", purpose: "Thumbs or citation corrections" },
  ],

  estimates: [
    { label: "Indexed chunks", value: "100 M+", derivation: "Enterprise corpus across tenants" },
    { label: "Retrieval latency", value: "< 250 ms P95", derivation: "Parallel BM25, vector and graph queries + rerank" },
    { label: "ACL freshness", value: "< 60 s", derivation: "Permission changes invalidate affected chunks" },
    { label: "Fused candidates", value: "50", derivation: "RRF over three ranked lists" },
    { label: "Reranked context", value: "8", derivation: "Cross-encoder output to the generator" },
    { label: "Tenants", value: "500", derivation: "Index isolation per tenant" },
  ],

  dataModel: [
    {
      entity: "Document",
      store: "Object storage + relational metadata",
      key: "docId",
      fields: ["source", "raw", "parsed", "version", "aclVersion", "updatedAt"],
      why: "The raw file is kept for re-parsing and exact citations",
    },
    {
      entity: "Chunk",
      store: "Wide-column DB",
      key: "chunkId",
      fields: ["docId", "text", "embeddingRef", "allowedPrincipals", "page", "contentHash"],
      why: "The unit of retrieval; ACLs travel with it",
    },
    {
      entity: "Entity",
      store: "Graph DB",
      key: "entityId",
      fields: ["type", "name", "aliases", "edges"],
      why: "Graph traversal and entity-anchored context",
    },
    {
      entity: "ACL snapshot",
      store: "Relational DB",
      key: "docId",
      fields: ["principals", "version", "capturedAt"],
      why: "One authoritative mapping applied to every index",
    },
    {
      entity: "Retrieval cache",
      store: "In-memory cache",
      key: "query + userGroups",
      fields: ["results", "TTL"],
      why: "Repeated questions from the same permission set",
    },
    {
      entity: "Feedback",
      store: "Event streaming",
      key: "queryId",
      fields: ["clicked", "rating", "citationFixed"],
      why: "Tunes ranking and detects bad chunks",
    },
  ],

  nodes: [
    { id: "connectors", kind: "service", label: "Enterprise connectors", role: "Drive, Confluence, Slack, Jira and uploads" },
    { id: "kafka", kind: "event-stream", label: "Ingest log", role: "Durable document change events" },
    { id: "parser", kind: "stream-processor", label: "Layout parser + entity extractor", role: "Chunks, tables, headings and entities" },
    { id: "qdrant", kind: "vector-db", label: "Dense vector index", role: "Embedding similarity search" },
    { id: "opensearch", kind: "search", label: "BM25 index", role: "Keyword and phrase matching" },
    { id: "neo4j", kind: "graph-db", label: "Knowledge graph", role: "Entities and one-hop relationships" },
    { id: "acl", kind: "identity", label: "ACL service", role: "Principals per document and user group" },
    { id: "fusion", kind: "service", label: "RRF fusion", role: "Merges the three ranked lists" },
    { id: "reranker", kind: "ml-platform", label: "Cross-encoder reranker", role: "Top-50 → top-8" },
    { id: "generator", kind: "service", label: "Answer generator", role: "Cites chunk ids and page numbers" },
    { id: "llm-router", kind: "service", label: "LLM gateway", role: "Model choice for synthesis" },
    { id: "document-store", kind: "object-storage", label: "Document store", role: "Raw and parsed files" },
    { id: "cache", kind: "cache", label: "Query cache", role: "Repeated queries per permission set" },
  ],

  edges: [
    { id: "connectors-kafka", from: "connectors", to: "kafka", protocol: "stream" },
    { id: "connectors-acl", from: "connectors", to: "acl", label: "Fetch principals", protocol: "grpc" },
    { id: "kafka-parser", from: "kafka", to: "parser", protocol: "stream" },
    { id: "parser-qdrant", from: "parser", to: "qdrant", label: "Embeddings", protocol: "stream" },
    { id: "parser-opensearch", from: "parser", to: "opensearch", label: "Text", protocol: "stream" },
    { id: "parser-neo4j", from: "parser", to: "neo4j", label: "Entities", protocol: "stream" },
    { id: "parser-document-store", from: "parser", to: "document-store", label: "Parsed copy" },
    { id: "acl-qdrant", from: "acl", to: "qdrant", label: "ACL filter", protocol: "grpc" },
    { id: "acl-opensearch", from: "acl", to: "opensearch", label: "ACL filter", protocol: "grpc" },
    { id: "acl-neo4j", from: "acl", to: "neo4j", label: "ACL filter", protocol: "grpc" },
    { id: "qdrant-fusion", from: "qdrant", to: "fusion", label: "Ranked chunks", protocol: "grpc" },
    { id: "opensearch-fusion", from: "opensearch", to: "fusion", label: "Ranked chunks", protocol: "grpc" },
    { id: "neo4j-fusion", from: "neo4j", to: "fusion", label: "Graph context", protocol: "grpc" },
    { id: "fusion-reranker", from: "fusion", to: "reranker", label: "Top 50", protocol: "grpc" },
    { id: "reranker-generator", from: "reranker", to: "generator", label: "Top 8", protocol: "grpc" },
    { id: "generator-llm-router", from: "generator", to: "llm-router", label: "Synthesize", protocol: "grpc" },
    { id: "generator-cache", from: "generator", to: "cache", label: "Cache answer", protocol: "grpc" },
  ],

  flows: [
    {
      id: "ingest",
      name: "Ingest a document",
      steps: [
        { edge: "connectors-kafka", text: "A connector notices a new or changed document." },
        { edge: "kafka-parser", text: "The parser chunks by layout, keeping page numbers." },
        { edge: "parser-qdrant", text: "Chunks are embedded and written with their ACL principals." },
        { edge: "parser-opensearch", text: "The same text goes into BM25." },
        { edge: "parser-neo4j", text: "Entities and relationships are merged into the graph." },
      ],
    },
    {
      id: "retrieve",
      name: "Retrieve and fuse",
      steps: [
        { edge: "qdrant-fusion", text: "Dense neighbours are fetched with the ACL pre-filter." },
        { edge: "opensearch-fusion", text: "BM25 returns keyword matches with the same filter." },
        { edge: "neo4j-fusion", text: "One-hop graph expansion adds related entities." },
        { edge: "fusion-reranker", text: "RRF merges the lists and the cross-encoder reranks the top 50." },
      ],
    },
    {
      id: "answer",
      name: "Generate an answer",
      steps: [
        { edge: "reranker-generator", text: "The top 8 chunks go to the generator with page metadata." },
        { edge: "generator-llm-router", text: "The model writes with [chunk] citations only." },
        { edge: "generator-cache", text: "The answer is cached per query + permission set." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Unauthorized chunks leak into the answer",
      fix: "ACL principals are part of every index query, applied before scoring; post-filtering is never used.",
      nodes: ["acl", "qdrant", "opensearch"],
    },
    {
      problem: "Permission changes take too long",
      fix: "Versioned ACL snapshots and targeted invalidation within 60 s.",
      nodes: ["acl", "parser"],
    },
    {
      problem: "One retriever misses relevant docs",
      fix: "RRF over BM25 + dense + graph, then a cross-encoder reranker.",
      nodes: ["fusion", "reranker"],
    },
    {
      problem: "Graph traversal explodes",
      fix: "Anchor on entities from the query and cap at one hop.",
      nodes: ["neo4j"],
    },
    {
      problem: "Re-embedding the whole corpus",
      fix: "Content hashes per chunk; only changed chunks are re-embedded.",
      nodes: ["parser", "qdrant"],
    },
    {
      problem: "Deleted documents still surface",
      fix: "Tombstones propagated to all three indexes and filtered at query time.",
      nodes: ["parser", "qdrant", "opensearch", "neo4j"],
    },
  ],

  scaling: [
    "Shard the vector index by tenant.",
    "Use one OpenSearch index per tenant or a filtered shared index.",
    "Partition the graph by tenant.",
    "Consume Kafka incrementally with parallel parser workers.",
    "Scale the reranker GPU pool separately.",
    "Cache hot queries per permission set.",
  ],

  extensions: [
    "Agentic retrieval with query rewriting.",
    "Multimodal chunks (tables, images).",
    "Citation-level feedback loops.",
    "Cross-tenant sharing with explicit grants.",
    "On-prem deployment with customer-managed keys.",
  ],
};
