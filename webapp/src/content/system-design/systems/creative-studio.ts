import type { SystemDesignInput } from "../../../lib/sd-types";

export const creativeStudio: SystemDesignInput = {
  slug: "creative-studio",
  name: "Creative studio",
  tagline: "On-brand image and video generation with provenance",
  description:
    "A brand kit (palette, fonts, logos and a LoRA) conditions every generation. Requests go to an async GPU queue, diffusion or video workers produce assets, and nothing is published until safety and trademark screening passes. Every published asset is signed with C2PA and recorded with its prompt, seed, model hash and LoRA version so it can be regenerated exactly.",
  category: "media-social",
  difficulty: 3,
  concepts: ["caching", "presigned-urls", "fan-out", "back-pressure"],

  requirements: {
    functional: [
      "Ingest brand guidelines, product photos, fonts and palettes",
      "Generate ad copy, edited product imagery and short promo clips",
      "Enforce brand consistency and trademark safety",
      "Sign assets with C2PA provenance",
      "Regenerate deterministically from saved metadata",
      "Review, approve and export assets",
    ],
    nonFunctional: [
      "Image generation < 10 s median; short clip < 60 s",
      "One-click deterministic regeneration",
      "No asset published without safety and provenance",
      "GPU jobs are queued, cancellable and idempotent",
      "Per-tenant isolation of brand kits and assets",
    ],
  },

  apis: [
    { method: "POST", path: "/v1/jobs", purpose: "{ brandId, kind, prompt, references, seed? } → { jobId }" },
    { method: "GET", path: "/v1/jobs/{id}", purpose: "Status, progress and asset links" },
    { method: "POST", path: "/v1/jobs/{id}/cancel", purpose: "Cancel a queued or running GPU job" },
    { method: "POST", path: "/v1/assets/{id}/publish", purpose: "Safety + C2PA + CDN" },
    { method: "GET", path: "/v1/brands/{id}", purpose: "Brand kit and LoRA registry entry" },
  ],

  estimates: [
    { label: "Image latency", value: "< 10 s", derivation: "SDXL-class diffusion on one GPU with batching" },
    { label: "Video clip", value: "< 60 s", derivation: "Short 3–5 s clip, 24 fps" },
    { label: "Assets per day", value: "≈ 10 k", derivation: "Enterprise marketing teams" },
    { label: "GPU utilisation", value: "≈ 70%", derivation: "Batch + autoscale target" },
    { label: "Safety block rate", value: "≈ 2%", derivation: "NSFW, trademark and policy hits" },
    { label: "Provenance rows", value: "10 k/day", derivation: "One per published asset" },
  ],

  dataModel: [
    {
      entity: "Generation job",
      store: "Relational DB",
      key: "jobId",
      fields: ["brandId", "kind", "prompt", "negativePrompt", "seed", "loraVersion", "modelSha", "status"],
      why: "Everything needed to regenerate the asset exactly",
    },
    {
      entity: "Asset",
      store: "Object storage",
      key: "assetId",
      fields: ["bytes", "mime", "sha256", "width", "height", "duration"],
      why: "Large media served through the CDN",
    },
    {
      entity: "Provenance",
      store: "Relational DB",
      key: "assetId",
      fields: ["prompt", "seed", "loraVersion", "modelSha", "c2paManifestHash", "createdAt"],
      why: "The audit record required for regeneration and disclosure",
    },
    {
      entity: "Brand kit",
      store: "Relational DB",
      key: "brandId",
      fields: ["palette", "fonts", "logos", "loraRef", "guidelines"],
      why: "Shared context for every generation of a brand",
    },
    {
      entity: "GPU lease",
      store: "Coordination store",
      key: "gpuId",
      fields: ["tenantId", "jobId", "expiresAt"],
      why: "Prevents two jobs sharing one GPU and handles worker death",
    },
    {
      entity: "Moderation event",
      store: "Event streaming",
      key: "assetId",
      fields: ["nsfwScore", "trademarkMatch", "action", "reviewer"],
      why: "Explains every block and feeds policy tuning",
    },
  ],

  nodes: [
    { id: "studio", kind: "web-client", label: "Web studio", role: "Prompt composer, brand kit and review UI" },
    { id: "brand-context", kind: "service", label: "Brand context & LoRA registry", role: "Conditions prompts with the brand's models and assets" },
    { id: "job-queue", kind: "message-queue", label: "Async GPU job queue", role: "Priority, retries and cancellation" },
    { id: "diffusion", kind: "ml-platform", label: "Diffusion workers", role: "Image generation and editing" },
    { id: "video-gen", kind: "ml-platform", label: "Video workers", role: "Short promotional clips" },
    { id: "gpu-pool", kind: "service", label: "GPU pool", role: "Leased accelerators with model caches" },
    { id: "safety", kind: "service", label: "Safety / trademark gate", role: "NSFW, brand and perceptual-hash checks" },
    { id: "c2pa", kind: "service", label: "C2PA signer", role: "Signs provenance manifests" },
    { id: "cdn", kind: "cdn", label: "CDN", role: "Serves approved assets globally" },
    { id: "provenance", kind: "relational-db", label: "Provenance table", role: "Prompt, seed, model hash and manifest" },
    { id: "asset-store", kind: "object-storage", label: "Asset store", role: "Raw generated media" },
  ],

  edges: [
    { id: "studio-brand-context", from: "studio", to: "brand-context", label: "Brand kit", protocol: "grpc" },
    { id: "studio-job-queue", from: "studio", to: "job-queue", label: "Generate", protocol: "grpc" },
    { id: "brand-context-asset-store", from: "brand-context", to: "asset-store", label: "Reference assets" },
    { id: "job-queue-diffusion", from: "job-queue", to: "diffusion", protocol: "async" },
    { id: "job-queue-video-gen", from: "job-queue", to: "video-gen", protocol: "async" },
    { id: "diffusion-gpu-pool", from: "diffusion", to: "gpu-pool", label: "Inference", protocol: "grpc" },
    { id: "video-gen-gpu-pool", from: "video-gen", to: "gpu-pool", label: "Inference", protocol: "grpc" },
    { id: "diffusion-asset-store", from: "diffusion", to: "asset-store", label: "Asset" },
    { id: "video-gen-asset-store", from: "video-gen", to: "asset-store", label: "Clip" },
    { id: "asset-store-safety", from: "asset-store", to: "safety", label: "Review", protocol: "grpc" },
    { id: "safety-c2pa", from: "safety", to: "c2pa", label: "Approved", protocol: "grpc" },
    { id: "c2pa-cdn", from: "c2pa", to: "cdn", label: "Publish", protocol: "grpc" },
    { id: "c2pa-provenance", from: "c2pa", to: "provenance", label: "Manifest" },
  ],

  flows: [
    {
      id: "image",
      name: "Generate an image",
      steps: [
        { edge: "studio-job-queue", text: "The designer submits a prompt and brand kit." },
        { edge: "job-queue-diffusion", text: "A diffusion job is queued with a seed and LoRA version." },
        { edge: "diffusion-gpu-pool", text: "A GPU is leased and the batch is generated." },
        { edge: "diffusion-asset-store", text: "The candidate assets are stored with their metadata." },
      ],
    },
    {
      id: "clip",
      name: "Generate a clip",
      steps: [
        { edge: "studio-job-queue", text: "A storyboard prompt is submitted." },
        { edge: "job-queue-video-gen", text: "It joins the video queue with a lower priority than images." },
        { edge: "video-gen-gpu-pool", text: "Video workers render the short clip." },
        { edge: "video-gen-asset-store", text: "The clip and its poster frame are stored." },
      ],
    },
    {
      id: "publish",
      name: "Publish an asset",
      steps: [
        { edge: "asset-store-safety", text: "The chosen asset goes to safety review." },
        { edge: "safety-c2pa", text: "NSFW and trademark checks pass; a manifest is signed." },
        { edge: "c2pa-cdn", text: "The signed asset is published to the CDN." },
        { edge: "c2pa-provenance", text: "Prompt, seed, model hash and manifest hash are recorded." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "GPU cost and queue time",
      fix: "Batch compatible jobs, autoscale on queue age and use spot GPUs with checkpointing.",
      nodes: ["gpu-pool", "job-queue"],
    },
    {
      problem: "Unsafe or trademarked output slips through",
      fix: "Layered NSFW classifier, perceptual trademark hashes and human review for edge cases.",
      nodes: ["safety", "asset-store"],
    },
    {
      problem: "Cannot reproduce an approved asset",
      fix: "Store seed, model SHA, LoRA version and every conditioning input.",
      nodes: ["provenance", "brand-context"],
    },
    {
      problem: "Asset storage grows without bound",
      fix: "Lifecycle rules, CDN caching and keeping only published plus recent drafts.",
      nodes: ["asset-store", "cdn"],
    },
    {
      problem: "Brand drift across generations",
      fix: "LoRA conditioning plus reference images and a brand-consistency score.",
      nodes: ["brand-context", "diffusion"],
    },
    {
      problem: "A retried job charges or renders twice",
      fix: "The job id is the idempotency key for GPU work and provenance.",
      nodes: ["job-queue", "provenance"],
    },
  ],

  scaling: [
    "Separate GPU pools for image and video models.",
    "Queue priorities for interactive versus batch campaigns.",
    "CDN for approved assets; object storage lifecycle for drafts.",
    "Append-only provenance with per-tenant export.",
    "Per-tenant GPU quotas and concurrency limits.",
    "Cache brand embeddings and LoRA weights on each GPU host.",
  ],

  extensions: [
    "A/B variants with performance feedback.",
    "Voice-over and subtitles.",
    "Template-driven campaign packs.",
    "Watermarking and usage rights.",
    "Collaboration with comments and approvals.",
  ],
};
