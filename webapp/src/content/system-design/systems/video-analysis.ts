import type { SystemDesignInput } from "../../../lib/sd-types";

export const videoAnalysis: SystemDesignInput = {
  slug: "video-analysis",
  name: "Video analysis pipeline",
  tagline: "Index live video so you can search its timeline",
  description:
    "Live RTSP or WebRTC streams are sampled by motion and SSIM, so static frames never reach a GPU. Keyframes go to a lightweight detector at 1–2 fps, audio goes to streaming ASR, and a heavier VLM captions only when object counts or motion cross a threshold. Detections, transcripts and captions land in a vector index plus a time-series timeline that a natural-language search API queries.",
  category: "media-social",
  difficulty: 3,
  concepts: ["adaptive-bitrate-streaming", "event-driven", "sharding", "search-indexing"],

  requirements: {
    functional: [
      "Ingest live RTSP/WebRTC camera, sports or meeting streams",
      "Detect objects, motion events and speakers continuously",
      "Caption key events with a VLM",
      "Search video timelines with natural language",
      "Clip and retain evidence around an event",
      "Support thousands of concurrent streams",
    ],
    nonFunctional: [
      "Frame-to-searchable-index latency < 5 s",
      "10,000 concurrent streams without running VLMs on static frames",
      "GPU cost bounded by adaptive sampling",
      "Search results link back to the exact timestamp and clip",
      "Tenant isolation and retention limits",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/streams", purpose: "{ rtspUrl, tenant, policies } → { streamId }" },
    { method: "GET", path: "/v1/streams/{id}/timeline?from=&to=", purpose: "Objects, speakers and captions over time" },
    { method: "GET", path: "/v1/search?streamId=&q=", purpose: "Semantic + time-filtered search" },
    { method: "GET", path: "/v1/clips/{id}", purpose: "Signed clip URL around an event" },
    { method: "DELETE", path: "/v1/streams/{id}", purpose: "Stop ingestion and purge retained frames" },
  ],

  estimates: [
    { label: "Concurrent streams", value: "10 k", derivation: "Per region, cameras and meetings" },
    { label: "Frame-to-index", value: "< 5 s", derivation: "Sampling + detection + index write" },
    { label: "SSIM drop threshold", value: "> 0.92", derivation: "Nearly identical frames are dropped" },
    { label: "Detector rate", value: "1–2 fps", derivation: "Only keyframes reach YOLO" },
    { label: "VLM triggers", value: "≈ 2% of keyframes", derivation: "Object-count change or motion spike" },
    { label: "Ingest bandwidth", value: "~2 Mbps per stream", derivation: "10 k streams ≈ 20 Gbps before sampling" },
  ],

  dataModel: [
    {
      entity: "Stream",
      store: "Relational DB",
      key: "streamId",
      fields: ["tenantId", "url", "codec", "status", "startedAt", "retentionDays"],
      why: "Ingestion state and tenant policy",
    },
    {
      entity: "Frame / clip",
      store: "Object storage",
      key: "streamId + timestamp",
      fields: ["jpeg", "clip", "ssim", "expiresAt"],
      why: "Large media with lifecycle expiry",
    },
    {
      entity: "Detection",
      store: "Wide-column DB",
      key: "streamId + timestamp",
      fields: ["objects", "boxes", "confidence", "trackId"],
      why: "Structured events queried by time",
    },
    {
      entity: "Transcript",
      store: "Wide-column DB",
      key: "streamId + timestamp",
      fields: ["text", "speaker", "confidence"],
      why: "Speech events aligned to the timeline",
    },
    {
      entity: "Embedding",
      store: "Vector DB",
      key: "eventId",
      fields: ["vector", "caption", "kind"],
      why: "Semantic search over captions and transcripts",
    },
    {
      entity: "Timeline point",
      store: "Time-series DB",
      key: "streamId + timestamp",
      fields: ["objectCount", "motion", "eventType", "score"],
      why: "Cheap range scans for filters and charts",
    },
  ],

  nodes: [
    { id: "ingest", kind: "webrtc-media", label: "RTSP ingest", role: "Receives camera and meeting streams" },
    { id: "sampler", kind: "stream-processor", label: "Motion / SSIM sampler", role: "Drops static frames before any GPU work" },
    { id: "yolo", kind: "ml-platform", label: "YOLO detector", role: "Objects and tracks on keyframes" },
    { id: "whisper", kind: "ml-platform", label: "Whisper ASR", role: "Speaker transcripts from the audio track" },
    { id: "vlm", kind: "ml-platform", label: "VLM captioner", role: "Rich captions only on event spikes" },
    { id: "vector-db", kind: "vector-db", label: "Vector index", role: "Caption and transcript embeddings" },
    { id: "timeseries", kind: "time-series-db", label: "Event timeline", role: "Object counts, motion and event types" },
    { id: "events", kind: "event-stream", label: "Event stream", role: "Detections, transcripts and captions" },
    { id: "search-api", kind: "api-gateway", label: "Search API", role: "Natural-language plus time filters" },
    { id: "frame-store", kind: "object-storage", label: "Frame / clip store", role: "Evidence clips with a TTL" },
  ],

  edges: [
    { id: "ingest-sampler", from: "ingest", to: "sampler", label: "Frames + audio", protocol: "stream" },
    { id: "sampler-yolo", from: "sampler", to: "yolo", label: "Keyframes", protocol: "grpc" },
    { id: "sampler-whisper", from: "sampler", to: "whisper", label: "Audio", protocol: "grpc" },
    { id: "sampler-vlm", from: "sampler", to: "vlm", label: "On event spike", protocol: "grpc" },
    { id: "sampler-frame-store", from: "sampler", to: "frame-store", label: "Clip" },
    { id: "yolo-vector-db", from: "yolo", to: "vector-db", label: "Detections" },
    { id: "whisper-vector-db", from: "whisper", to: "vector-db", label: "Transcripts" },
    { id: "vlm-vector-db", from: "vlm", to: "vector-db", label: "Captions" },
    { id: "sampler-events", from: "sampler", to: "events", protocol: "stream" },
    { id: "yolo-events", from: "yolo", to: "events", protocol: "stream" },
    { id: "whisper-events", from: "whisper", to: "events", protocol: "stream" },
    { id: "vlm-events", from: "vlm", to: "events", protocol: "stream" },
    { id: "events-timeseries", from: "events", to: "timeseries", protocol: "stream" },
    { id: "search-api-vector-db", from: "search-api", to: "vector-db", label: "Semantic query", protocol: "grpc" },
    { id: "search-api-timeseries", from: "search-api", to: "timeseries", label: "Time filter", protocol: "grpc" },
    { id: "vector-db-search-api", from: "vector-db", to: "search-api", label: "Results", protocol: "grpc" },
    { id: "timeseries-search-api", from: "timeseries", to: "search-api", label: "Events", protocol: "grpc" },
  ],

  flows: [
    {
      id: "process",
      name: "Process a stream",
      steps: [
        { edge: "ingest-sampler", text: "Frames and audio arrive from the camera." },
        { edge: "sampler-yolo", text: "Only frames whose SSIM dropped go to the detector at 1–2 fps." },
        { edge: "yolo-events", text: "Objects and tracks become events." },
        { edge: "events-timeseries", text: "The timeline records object counts and motion." },
      ],
    },
    {
      id: "caption",
      name: "Caption an event spike",
      steps: [
        { edge: "sampler-vlm", text: "An object-count change or motion spike triggers the VLM." },
        { edge: "vlm-vector-db", text: "The caption is embedded and indexed." },
        { edge: "vlm-events", text: "The event joins the timeline." },
        { edge: "events-timeseries", text: "Search can now find it by time and meaning." },
      ],
    },
    {
      id: "search",
      name: "Search a timeline",
      steps: [
        { edge: "search-api-vector-db", text: "The query is embedded and searched." },
        { edge: "vector-db-search-api", text: "Matching captions come back with timestamps." },
        { edge: "search-api-timeseries", text: "Time and object filters are applied." },
        { edge: "timeseries-search-api", text: "Results are merged with the event timeline." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "Running VLMs on every frame is unaffordable",
      fix: "Motion/SSIM gating, YOLO only on keyframes, VLM only on event spikes.",
      nodes: ["sampler", "vlm"],
    },
    {
      problem: "Raw video volume",
      fix: "Drop static frames, store only clips around events with a TTL.",
      nodes: ["sampler", "frame-store"],
    },
    {
      problem: "Search freshness",
      fix: "Stream events straight into the indexes; no batch delay.",
      nodes: ["events", "vector-db", "timeseries"],
    },
    {
      problem: "GPU saturation at peak",
      fix: "Priority queues, admission control and per-tenant quotas.",
      nodes: ["yolo", "whisper", "vlm"],
    },
    {
      problem: "Index and storage cost",
      fix: "Retention windows, downsampled thumbnails and cold storage for clips.",
      nodes: ["frame-store", "vector-db"],
    },
    {
      problem: "Tenant isolation",
      fix: "Tenant in every key and index filter; signed clip URLs scoped to one stream.",
      nodes: ["search-api", "frame-store"],
    },
  ],

  scaling: [
    "Shard streams across ingest workers by stream id.",
    "Scale GPU pools independently for detection, ASR and VLM.",
    "Partition the vector index by tenant.",
    "Partition the timeline by day.",
    "Apply per-stream sampling policies.",
    "Tier old clips to cold storage.",
  ],

  extensions: [
    "Face recognition with consent controls.",
    "License-plate detection for parking lots.",
    "Live dashboards and anomaly alerts.",
    "Clip export for investigations.",
    "On-edge pre-processing to save bandwidth.",
  ],
};
