import type { SystemDesignInput } from "../../../lib/sd-types";

export const webSearch: SystemDesignInput = {
  slug: "web-search",
  name: "Web search engine",
  tagline: "Crawl, index and rank the web",
  description:
    "A polite crawler walks a priority frontier, stores raw pages and extracts text, links and anchors. Index builders turn parsed documents into sharded inverted-index segments while a quality model keeps spam out. At query time the API checks a cache, fans out to index shards, ranks the candidates with textual and link signals, and blends the final page in milliseconds.",
  category: "infrastructure",
  difficulty: 3,
  concepts: ["search-indexing", "sharding", "caching", "fan-out", "bloom-filter"],

  requirements: {
    functional: [
      "Crawl and refresh the web with politeness per host",
      "Index page text, links, anchors and metadata",
      "Serve keyword queries with ranked results and snippets",
      "Autocomplete prefixes from popular queries",
      "Support filters (language, freshness, safe search) and pagination",
    ],
    nonFunctional: [
      "Query latency under ~200 ms at the 99th percentile",
      "Hundreds of billions of documents indexed",
      "Billions of queries per day with high availability",
      "Freshness for news and popular pages; no spam in the top results",
      "Crawl politeness: respect robots.txt and per-host budgets",
    ],
  },

  apis: [
    { method: "GET", path: "/v1/search?q=&page=&lang=&freshness=", purpose: "Ranked results with title, URL and snippet" },
    { method: "GET", path: "/v1/suggest?q=", purpose: "Top query completions for a prefix" },
    { method: "GET", path: "/v1/documents/{id}", purpose: "Cached document metadata and snippet source" },
    { method: "POST", path: "/v1/crawl", purpose: "Seed or recrawl a URL (admin)" },
    { method: "POST", path: "/v1/index", purpose: "Internal document upsert from the parsing pipeline" },
  ],

  estimates: [
    { label: "Documents indexed", value: "≈ 100 B", derivation: "Pages plus duplicates collapsed by canonical URL" },
    { label: "Index size", value: "≈ 200 TB", derivation: "100 B docs × ~2 KB of compressed postings, before replicas" },
    { label: "Queries per day", value: "≈ 10 B", derivation: "115 k/s average, 500 k/s peak" },
    { label: "Query fan-out", value: "≈ 100 shards", derivation: "Tiered index: a head tier covers popular docs, all shards cover the rest" },
    { label: "Crawl rate", value: "≈ 1 B pages/day", derivation: "11.5 k fetches/s across the fleet, per-host budgets enforced" },
    { label: "Cache hit rate", value: "≈ 60%", derivation: "Head queries repeat heavily; tail queries miss" },
  ],

  dataModel: [
    {
      entity: "Document",
      store: "Wide-column DB",
      key: "docId",
      fields: ["url", "title", "language", "quality", "lastCrawled", "contentHash"],
      why: "Forward index and metadata fetched after the inverted index returns candidates",
    },
    {
      entity: "Index segment",
      store: "Search engine (on-disk segments)",
      key: "term + shard",
      fields: ["postings (docId, tf, positions)", "docFreq", "skip lists"],
      why: "Immutable segments merge in the background; queries read them in parallel",
    },
    {
      entity: "URL frontier",
      store: "Message queue",
      key: "host + priority",
      fields: ["url", "nextFetchAt", "robotsState", "crawlBudget", "changeFreq"],
      why: "Per-host politeness and priority without scanning the whole web; a Bloom filter skips URLs already seen",
    },
    {
      entity: "Link graph",
      store: "Graph DB",
      key: "fromUrl",
      fields: ["toUrls", "anchorText", "lastSeen"],
      why: "Link signals and anchor text feed ranking and discovery",
    },
    {
      entity: "Query cache",
      store: "In-memory cache",
      key: "normalised query + filters",
      fields: ["result page", "TTL"],
      why: "Head queries dominate; a few minutes of staleness is acceptable",
    },
    {
      entity: "Suggestion trie",
      store: "In-memory",
      key: "prefix",
      fields: ["top queries", "counts"],
      why: "Sub-millisecond completions rebuilt from query logs",
    },
    {
      entity: "Click feedback",
      store: "Data warehouse",
      key: "query + docId",
      fields: ["impressions", "clicks", "dwell", "position"],
      why: "Trains the ranker and detects zero-result queries",
    },
  ],

  nodes: [
    { id: "client", kind: "web-client", label: "Browser / app", role: "Search box and results UI" },
    { id: "api", kind: "api-gateway", label: "Query service", role: "Parses the query, fans out and blends results" },
    { id: "cache", kind: "cache", label: "Query cache", role: "Popular query → result page" },
    { id: "shards", kind: "search", label: "Index shards", role: "Partitioned inverted index with postings" },
    { id: "ranker", kind: "service", label: "Ranker", role: "Textual, link, freshness and learned relevance" },
    { id: "suggest", kind: "service", label: "Autocomplete", role: "Prefix completions from query logs" },
    { id: "suggest-cache", kind: "cache", label: "Suggestion trie", role: "In-memory prefix counts" },
    { id: "crawler", kind: "service", label: "Crawler fleet", role: "Fetches pages politely and in parallel" },
    { id: "frontier", kind: "message-queue", label: "URL frontier", role: "Priority queue per host with politeness budgets" },
    { id: "raw", kind: "object-storage", label: "Raw page store", role: "Fetched HTML, headers and timestamps" },
    { id: "parser", kind: "stream-processor", label: "Parse & extract", role: "Text, links, anchors and language detection" },
    { id: "docstore", kind: "wide-column-db", label: "Document store", role: "Forward index and quality signals" },
    { id: "linkgraph", kind: "graph-db", label: "Link graph", role: "Links and anchor text for ranking" },
    { id: "antispam", kind: "ml-platform", label: "Spam & quality scorer", role: "Blocks spam and low-quality pages" },
    { id: "indexer", kind: "stream-processor", label: "Index builder", role: "Builds immutable segments from parsed docs" },
    { id: "analytics", kind: "data-warehouse", label: "Query analytics", role: "CTR, latency and zero-result queries" },
    { id: "observability", kind: "observability", label: "Metrics & tracing", role: "Latency, shard health and crawl rates" },
  ],

  edges: [
    { id: "client-api", from: "client", to: "api", label: "GET /search" },
    { id: "api-cache", from: "api", to: "cache", label: "Lookup" },
    { id: "cache-api", from: "cache", to: "api", label: "Cached page" },
    { id: "api-shards", from: "api", to: "shards", label: "Fan out", protocol: "grpc" },
    { id: "shards-api", from: "shards", to: "api", label: "Top-k postings", protocol: "grpc" },
    { id: "api-ranker", from: "api", to: "ranker", label: "Candidates", protocol: "grpc" },
    { id: "ranker-api", from: "ranker", to: "api", label: "Ranked", protocol: "grpc" },
    { id: "api-suggest", from: "api", to: "suggest", label: "Prefix", protocol: "grpc" },
    { id: "suggest-suggestcache", from: "suggest", to: "suggest-cache", label: "Lookup" },
    { id: "frontier-crawler", from: "frontier", to: "crawler", label: "Next URLs", protocol: "async" },
    { id: "crawler-frontier", from: "crawler", to: "frontier", label: "Discovered links", protocol: "async" },
    { id: "crawler-raw", from: "crawler", to: "raw", label: "Store page" },
    { id: "raw-parser", from: "raw", to: "parser", protocol: "stream" },
    { id: "parser-docstore", from: "parser", to: "docstore" },
    { id: "parser-linkgraph", from: "parser", to: "linkgraph" },
    { id: "parser-antispam", from: "parser", to: "antispam", label: "Score" },
    { id: "antispam-indexer", from: "antispam", to: "indexer", label: "Quality signal" },
    { id: "docstore-indexer", from: "docstore", to: "indexer", protocol: "stream" },
    { id: "indexer-shards", from: "indexer", to: "shards", label: "Push segments" },
    { id: "docstore-ranker", from: "docstore", to: "ranker", label: "Signals" },
    { id: "linkgraph-ranker", from: "linkgraph", to: "ranker", label: "PageRank" },
    { id: "api-analytics", from: "api", to: "analytics", protocol: "stream" },
    { id: "api-observability", from: "api", to: "observability", label: "Metrics" },
  ],

  flows: [
    {
      id: "query",
      name: "Serve a query",
      steps: [
        { edge: "client-api", text: "The browser sends the query and filters." },
        { edge: "api-cache", text: "A cached page returns immediately for head queries…" },
        { edge: "api-shards", text: "…otherwise the query fans out to the index shards, each returning its top-k postings." },
        { edge: "shards-api", text: "Shards stream back candidates with term frequencies and positions." },
        { edge: "api-ranker", text: "The ranker blends BM25, link signals, freshness and learned relevance." },
        { edge: "ranker-api", text: "The API fills snippets, applies filters and renders the page." },
      ],
    },
    {
      id: "crawl",
      name: "Crawl and index a page",
      steps: [
        { edge: "frontier-crawler", text: "The frontier hands out URLs whose host budget allows a fetch." },
        { edge: "crawler-raw", text: "The crawler stores the fetched page and headers." },
        { edge: "raw-parser", text: "Parsing extracts text, links, anchors and language." },
        { edge: "parser-antispam", text: "A quality model scores the page before it can enter the index." },
        { edge: "antispam-indexer", text: "Spam and low-quality pages are dropped here." },
        { edge: "parser-docstore", text: "The forward index and metadata are stored." },
        { edge: "docstore-indexer", text: "Accepted documents stream to the index builder." },
        { edge: "indexer-shards", text: "New immutable segments are pushed to the shards and later merged." },
      ],
    },
    {
      id: "suggest",
      name: "Autocomplete",
      steps: [
        { edge: "api-suggest", text: "Every keystroke asks the suggest service." },
        { edge: "suggest-suggestcache", text: "The in-memory trie returns the top completions for the prefix in microseconds." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Fan-out to every shard is expensive",
      fix: "Tier the index (a head tier for popular documents), cache head queries and stop early once top-k is stable.",
      nodes: ["api", "shards", "cache"],
    },
    {
      problem: "Tail latency from one slow shard",
      fix: "Hedged requests, per-shard timeouts and partial results instead of failing the whole query.",
      nodes: ["api", "shards"],
    },
    {
      problem: "Freshness versus crawl budget",
      fix: "Priority frontier driven by change frequency, sitemaps and popularity; recrawl hot pages sooner.",
      nodes: ["frontier", "crawler"],
    },
    {
      problem: "Spam and low-quality pages",
      fix: "ML quality scores, blocklists and manual review before segments are published.",
      nodes: ["antispam", "indexer"],
    },
    {
      problem: "Index build lag after a crawl",
      fix: "Incremental immutable segments, background compaction and parallel pushes.",
      nodes: ["indexer", "shards"],
    },
    {
      problem: "Hot queries hammer the shards",
      fix: "Query cache with a short TTL, plus request coalescing for the same query.",
      nodes: ["cache", "api"],
    },
  ],

  scaling: [
    "Shard the index by document hash and replicate each shard for read throughput.",
    "Keep a head tier of the most popular documents to cut fan-out.",
    "Partition the frontier by host so politeness never becomes a global lock.",
    "Scale the ranker separately (GPU pool) from the index servers.",
    "Push segments instead of updating in place; merge in the background.",
    "Compress postings and tier cold documents to cheaper storage.",
  ],

  extensions: [
    "Semantic / vector retrieval on top of keyword search.",
    "Personalisation and localisation of results.",
    "Instant answers, knowledge panels and entity search.",
    "Image and video search.",
    "Query rewriting and spelling correction.",
  ],
};
