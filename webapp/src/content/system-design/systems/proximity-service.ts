import type { SystemDesignInput } from "../../../lib/sd-types";

export const proximityService: SystemDesignInput = {
  slug: "proximity-service",
  name: "Proximity service",
  tagline: "Find nearby places, drivers or stores",
  description:
    "Places are stored with their coordinates and hashed into geohash cells. A nearby query turns the radius into a handful of cells, reads in-memory posting lists of place ids, then hydrates details and ratings from the place store. Updates flow through a change stream so the geo index converges without blocking writes, and popular cell+category queries are cached.",
  category: "infrastructure",
  difficulty: 2,
  concepts: ["geospatial-indexing", "sharding", "caching", "read-replicas", "rate-limiting"],

  requirements: {
    functional: [
      "Owners create and update places with a location and category",
      "Users search within a radius, filtered by category, open-now and rating",
      "Results are distance-sorted and paginated",
      "Users read and write reviews; the rating aggregate updates",
      "Place detail page with hours, photos and reviews",
    ],
    nonFunctional: [
      "Nearby lookup under ~50 ms at the 99th percentile",
      "100 M places, 5 B searches/day, 200 k QPS peak",
      "Read-heavy (about 100 reads per write)",
      "Index updates are eventually consistent but deletions are never served",
      "Highly available across regions; graceful degradation to a wider radius",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/places", purpose: "{ name, category, lat, lng, hours } → { placeId }" },
    { method: "PUT", path: "/v1/places/{id}", purpose: "Update details, category or location" },
    {
      method: "GET",
      path: "/v1/places/nearby?lat=&lng=&radius=&category=",
      purpose: "Distance-sorted places with rating and open-now",
    },
    { method: "GET", path: "/v1/places/{id}", purpose: "Full detail: hours, photos, rating, review count" },
    { method: "POST", path: "/v1/places/{id}/reviews", purpose: "{ rating, text } → { reviewId }" },
    { method: "GET", path: "/v1/places/{id}/reviews?cursor=", purpose: "Paginated reviews, newest or most useful" },
  ],

  estimates: [
    { label: "Places", value: "≈ 100 M", derivation: "Businesses plus points of interest worldwide" },
    { label: "Searches per day", value: "≈ 5 B", derivation: "58 k/s average, 200 k/s at peak" },
    { label: "Read : write", value: "≈ 100 : 1", derivation: "Searches and detail views dominate place edits" },
    { label: "Geo index size", value: "≈ 10 GB per replica", derivation: "100 M × ~100 bytes of ids and scores in memory" },
    { label: "Review storage", value: "≈ 500 GB", derivation: "1 B reviews × ~500 bytes" },
    { label: "Cache hit rate", value: "≈ 70%", derivation: "Popular city + category combinations repeat" },
  ],

  dataModel: [
    {
      entity: "Place",
      store: "Wide-column DB",
      key: "placeId",
      fields: ["name", "category", "lat", "lng", "cellIds", "hours", "ownerId", "rating"],
      why: "Hydrates results after the geo lookup; sharded by place id",
    },
    {
      entity: "Geo posting",
      store: "In-memory index",
      key: "cellId",
      fields: ["placeIds sorted by rating", "category bits"],
      why: "Radius queries touch only a handful of cells; postings stay tiny and fast",
    },
    {
      entity: "Review",
      store: "Wide-column DB",
      key: "placeId + createdAt",
      fields: ["userId", "rating", "text", "flags", "usefulVotes"],
      why: "Append-heavy, read by place in time order",
    },
    {
      entity: "Rating aggregate",
      store: "In-memory cache",
      key: "placeId",
      fields: ["average", "count", "histogram"],
      why: "Every result row needs it; recomputed asynchronously from reviews",
    },
    {
      entity: "Query cache",
      store: "In-memory cache",
      key: "cell + category + radius",
      fields: ["placeIds", "TTL"],
      why: "Hot city searches avoid the index and hydration entirely",
    },
    {
      entity: "Place change",
      store: "Event streaming",
      key: "placeId",
      fields: ["op", "cellsBefore", "cellsAfter", "time"],
      why: "Keeps the in-memory index convergent without blocking writes",
    },
    {
      entity: "Moderation item",
      store: "Message queue",
      key: "reviewId",
      fields: ["reason", "spamScore", "status"],
      why: "Suspicious reviews are checked asynchronously, never in the write path",
    },
  ],

  nodes: [
    { id: "client", kind: "mobile-client", label: "Mobile / web app", role: "Searches nearby and opens place pages" },
    { id: "api", kind: "api-gateway", label: "Places API", role: "Auth, validation, query parsing and result blending" },
    { id: "cache", kind: "cache", label: "Query cache", role: "cell + category + radius → place ids" },
    { id: "geo", kind: "service", label: "Geo service", role: "Turns a radius into cells and fetches place ids" },
    { id: "geo-index", kind: "cache", label: "Geo index", role: "In-memory cellId → place ids postings" },
    { id: "place", kind: "service", label: "Place service", role: "Details, hours, categories and ownership" },
    { id: "place-db", kind: "wide-column-db", label: "Place store", role: "Every place row, sharded by id" },
    { id: "reviews", kind: "service", label: "Review service", role: "Writes reviews and maintains aggregates" },
    { id: "review-db", kind: "wide-column-db", label: "Review store", role: "Reviews by place and time" },
    { id: "ratings", kind: "cache", label: "Rating aggregates", role: "Average, count and histogram per place" },
    { id: "events", kind: "event-stream", label: "Place & review events", role: "CDC for index, rating and search updates" },
    { id: "indexer", kind: "stream-processor", label: "Geo indexer", role: "Upserts and removes cells from the change stream" },
    { id: "search", kind: "search", label: "Place search", role: "Text search by name and category" },
    { id: "analytics", kind: "data-warehouse", label: "Search analytics", role: "Zero-result queries, CTR and radius distribution" },
    { id: "observability", kind: "observability", label: "Metrics & tracing", role: "Latency by cell, index lag and cache hit rate" },
  ],

  edges: [
    { id: "client-api", from: "client", to: "api", label: "GET /nearby" },
    { id: "api-cache", from: "api", to: "cache", label: "Lookup" },
    { id: "cache-api", from: "cache", to: "api", label: "Cached ids" },
    { id: "api-geo", from: "api", to: "geo", label: "Nearby", protocol: "grpc" },
    { id: "geo-geo-index", from: "geo", to: "geo-index", label: "Cell lookup" },
    { id: "geo-place", from: "geo", to: "place", label: "Place ids", protocol: "grpc" },
    { id: "api-place", from: "api", to: "place", label: "Manage place", protocol: "grpc" },
    { id: "place-place-db", from: "place", to: "place-db" },
    { id: "place-api", from: "place", to: "api", label: "Details", protocol: "grpc" },
    { id: "api-reviews", from: "api", to: "reviews", label: "Open reviews", protocol: "grpc" },
    { id: "reviews-review-db", from: "reviews", to: "review-db" },
    { id: "reviews-ratings", from: "reviews", to: "ratings", label: "Update aggregate" },
    { id: "api-search", from: "api", to: "search", label: "Text query", protocol: "grpc" },
    { id: "search-api", from: "search", to: "api", label: "Matches", protocol: "grpc" },
    { id: "place-events", from: "place", to: "events", protocol: "cdc" },
    { id: "reviews-events", from: "reviews", to: "events", protocol: "cdc" },
    { id: "events-indexer", from: "events", to: "indexer", protocol: "stream" },
    { id: "indexer-geo-index", from: "indexer", to: "geo-index", label: "Write cells" },
    { id: "api-analytics", from: "api", to: "analytics", protocol: "stream" },
    { id: "api-observability", from: "api", to: "observability", label: "Metrics" },
  ],

  flows: [
    {
      id: "nearby",
      name: "Search nearby",
      steps: [
        { edge: "client-api", text: "The app sends lat/lng, a radius and optional filters." },
        { edge: "api-cache", text: "The cell + category key is checked first…" },
        { edge: "api-geo", text: "…on a miss the geo service picks a geohash precision for the radius." },
        { edge: "geo-geo-index", text: "It reads the posting lists of the centre cell and its neighbours." },
        { edge: "geo-place", text: "Candidate place ids are handed to the place service." },
        { edge: "place-place-db", text: "Details, hours and rating are hydrated in one batch." },
        { edge: "place-api", text: "Results are distance-sorted, filtered (open now, rating) and paginated back to the client." },
      ],
    },
    {
      id: "upsert",
      name: "Add or update a place",
      steps: [
        { edge: "client-api", text: "An owner submits a new place or a location change." },
        { edge: "api-place", text: "The API validates it and calls the place service." },
        { edge: "place-place-db", text: "The row is written with its new cell ids." },
        { edge: "place-events", text: "A CDC event captures the old and new cells." },
        { edge: "events-indexer", text: "The indexer consumes the change…" },
        { edge: "indexer-geo-index", text: "…and removes the old postings before adding the new ones, so a move never leaves a ghost entry." },
      ],
    },
    {
      id: "review",
      name: "Post a review",
      steps: [
        { edge: "client-api", text: "A user posts a rating and text." },
        { edge: "api-reviews", text: "The API forwards it after auth and rate limiting." },
        { edge: "reviews-review-db", text: "The review is appended to the place's timeline." },
        { edge: "reviews-ratings", text: "The aggregate is updated asynchronously; result rows pick it up on the next read." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Hot city cells (dense downtowns)",
      fix: "Split overflowing cells dynamically, cache popular queries and add read replicas of the index.",
      nodes: ["geo-index", "cache"],
    },
    {
      problem: "Read-heavy traffic",
      fix: "Query cache in front, replica index servers and batch hydration of place details.",
      nodes: ["api", "place-db"],
    },
    {
      problem: "Index freshness after moves or deletions",
      fix: "CDC stream with idempotent upserts; delete-before-add and a tombstone window.",
      nodes: ["events", "indexer"],
    },
    {
      problem: "Rating aggregate write contention",
      fix: "Async aggregation with sharded counters; the display tolerates a few seconds of staleness.",
      nodes: ["ratings", "reviews"],
    },
    {
      problem: "Radius queries that touch too many cells",
      fix: "Choose precision from the radius, cap the cell count and widen only when results are empty.",
      nodes: ["geo"],
    },
    {
      problem: "Spam reviews",
      fix: "Async moderation scoring and owner replies, never blocking the write path.",
      nodes: ["reviews"],
    },
  ],

  scaling: [
    "Shard the place store by place id and replicate reads by region.",
    "Replicate the in-memory geo index per query node; rebuild from the stream.",
    "Partition the change stream by place id for ordered updates.",
    "Serve hot cells from a per-region cache with a short TTL.",
    "Precompute rating aggregates and skip the review scan on result pages.",
  ],

  extensions: [
    "Personalised ranking by taste and history.",
    "Open-now and delivery-radius filters.",
    "Driver/rider live location for a mobility variant.",
    "Photo uploads and moderation.",
    "Ad slots for promoted places.",
  ],
};
