import type { SystemDesignInput } from "../../../lib/sd-types";

export const voiceAssistant: SystemDesignInput = {
  slug: "voice-assistant",
  name: "Voice AI assistant",
  tagline: "Full-duplex speech with barge-in and async tools",
  description:
    "Audio arrives from WebRTC or SIP, VAD and a turn detector decide when the user finished, streaming ASR transcribes, and a fast LLM starts replying before the sentence is fully planned. TTS streams the first audio chunk back through a mixer that can cancel instantly when the user barges in. Tool calls run asynchronously behind a filler phrase so the call never goes silent.",
  category: "media-social",
  difficulty: 3,
  concepts: ["webrtc", "websockets", "back-pressure"],

  requirements: {
    functional: [
      "Bidirectional speech-to-speech over WebRTC and PSTN/SIP",
      "Barge-in: stop speaking when the user interrupts",
      "Streaming ASR, LLM and TTS",
      "Tool calls mid-call without dead air",
      "Transfer to a human, mute, and call recording with consent",
    ],
    nonFunctional: [
      "P95 end-to-end voice latency < 600 ms",
      "99.99% telephony availability",
      "Echo cancellation and noise suppression",
      "10,000 concurrent calls per region",
      "Graceful degradation: text fallback, transfer to human",
    ],
  },

  apis: [
    { method: "WS", path: "/v1/calls/{id}/media", purpose: "Bidirectional audio frames (WebRTC/SIP gateway)" },
    { method: "POST", path: "/v1/calls", purpose: "{ to, from, assistantId } → { callId }" },
    { method: "POST", path: "/v1/calls/{id}/transfer", purpose: "Warm transfer to a human queue" },
    { method: "GET", path: "/v1/calls/{id}/transcript", purpose: "Turns with timestamps and latency breakdown" },
    { method: "GRPC", path: "ToolProxy.Invoke(name, args)", purpose: "Mid-call tool calls" },
  ],

  estimates: [
    { label: "Latency budget", value: "600 ms P95", derivation: "VAD 80 + ASR 120 + LLM TTFT 180 + TTS 120 + network 100" },
    { label: "Concurrent calls", value: "10 k", derivation: "Per region, with 2× burst headroom" },
    { label: "Barge-in threshold", value: "200 ms", derivation: "Continuous user speech before cancelling TTS" },
    { label: "Tool filler threshold", value: "500 ms", derivation: "Play a natural filler while waiting" },
    { label: "Telephony uptime", value: "99.99%", derivation: "SIP trunks plus WebRTC edge" },
    { label: "ASR WER", value: "< 8%", derivation: "Domain-adapted streaming model" },
  ],

  dataModel: [
    {
      entity: "Call session",
      store: "Relational DB",
      key: "callId",
      fields: ["tenantId", "from", "to", "region", "assistantId", "startedAt", "endedAt", "outcome"],
      why: "The durable record of a live call",
    },
    {
      entity: "Turn",
      store: "Event streaming",
      key: "callId + turn",
      fields: ["transcript", "response", "latencyBreakdown", "toolCalls", "interrupted"],
      why: "Per-turn latency and barge-in analysis",
    },
    {
      entity: "Transcript line",
      store: "Wide-column DB",
      key: "callId + seq",
      fields: ["role", "text", "at"],
      why: "Searchable history after the call",
    },
    {
      entity: "Tool call",
      store: "Relational DB",
      key: "toolCallId",
      fields: ["name", "argsHash", "status", "resultRef", "latencyMs"],
      why: "Tool arguments may contain PII, so only a hash is kept",
    },
    {
      entity: "Recording",
      store: "Object storage",
      key: "callId",
      fields: ["audio", "consent", "retention"],
      why: "Consent-gated with a lifecycle policy",
    },
    {
      entity: "Latency metric",
      store: "Time-series DB",
      key: "region + component",
      fields: ["p95", "p99", "errors"],
      why: "Detects regressions in ASR, LLM or TTS per region",
    },
  ],

  nodes: [
    { id: "telephony", kind: "partner-api", label: "SIP trunk", role: "PSTN numbers and carrier handoff" },
    { id: "edge", kind: "webrtc-media", label: "PSTN / WebRTC edge", role: "Media termination, jitter buffer and echo cancellation" },
    { id: "vad", kind: "service", label: "VAD + turn detector", role: "End-of-turn, barge-in and speech start" },
    { id: "asr", kind: "ml-platform", label: "Streaming ASR", role: "Partial and final transcripts" },
    { id: "llm", kind: "service", label: "Fast LLM", role: "Reply planning with a small time-to-first-token" },
    { id: "tts", kind: "ml-platform", label: "Streaming TTS", role: "First audio chunk as early as possible" },
    { id: "mixer", kind: "webrtc-media", label: "Audio mixer", role: "Mixes TTS with filler and flushes on barge-in" },
    { id: "tool-proxy", kind: "api-gateway", label: "Async tool proxy", role: "Runs tools without blocking the audio loop" },
    { id: "cache", kind: "cache", label: "Filler phrases", role: "Natural pre-recorded masking lines" },
    { id: "events", kind: "event-stream", label: "Conversation events", role: "Turns, latency and interruptions" },
  ],

  edges: [
    { id: "telephony-edge", from: "telephony", to: "edge", label: "SIP", protocol: "grpc" },
    { id: "edge-vad", from: "edge", to: "vad", label: "Audio frames", protocol: "grpc" },
    { id: "vad-asr", from: "vad", to: "asr", label: "Speech", protocol: "grpc" },
    { id: "asr-llm", from: "asr", to: "llm", label: "Transcript", protocol: "grpc" },
    { id: "llm-tts", from: "llm", to: "tts", label: "Reply tokens", protocol: "grpc" },
    { id: "tts-mixer", from: "tts", to: "mixer", label: "Audio chunks", protocol: "grpc" },
    { id: "mixer-edge", from: "mixer", to: "edge", label: "Playback", protocol: "grpc" },
    { id: "vad-tts", from: "vad", to: "tts", label: "Cancel", protocol: "grpc" },
    { id: "vad-llm", from: "vad", to: "llm", label: "Truncate history", protocol: "grpc" },
    { id: "llm-tool-proxy", from: "llm", to: "tool-proxy", label: "Tool call", protocol: "grpc" },
    { id: "tool-proxy-llm", from: "tool-proxy", to: "llm", label: "Result", protocol: "grpc" },
    { id: "llm-cache", from: "llm", to: "cache", label: "Filler phrase", protocol: "grpc" },
    { id: "llm-events", from: "llm", to: "events", label: "Turn events", protocol: "stream" },
  ],

  flows: [
    {
      id: "turn",
      name: "A voice turn",
      steps: [
        { edge: "telephony-edge", text: "The carrier or browser audio reaches the edge." },
        { edge: "edge-vad", text: "VAD detects speech and the turn detector decides when it ends." },
        { edge: "vad-asr", text: "The utterance is streamed to ASR." },
        { edge: "asr-llm", text: "The final transcript goes to the LLM." },
        { edge: "llm-tts", text: "Reply tokens stream to TTS as they are produced." },
        { edge: "tts-mixer", text: "Audio chunks are mixed with any filler." },
        { edge: "mixer-edge", text: "The caller hears the reply; the whole path targets 600 ms P95." },
      ],
    },
    {
      id: "barge-in",
      name: "Barge-in",
      steps: [
        { edge: "edge-vad", text: "The user starts speaking while the assistant is talking." },
        { edge: "vad-tts", text: "TTS is cancelled after 200 ms of continuous speech." },
        { edge: "tts-mixer", text: "The mixer flushes queued audio." },
        { edge: "mixer-edge", text: "The outbound jitter buffer is cleared and the assistant goes quiet." },
      ],
    },
    {
      id: "tool",
      name: "Async tool call",
      steps: [
        { edge: "llm-tool-proxy", text: "The model needs an order status." },
        { edge: "llm-cache", text: "A filler phrase plays so the line is never silent." },
        { edge: "tool-proxy-llm", text: "The result returns and the model continues the sentence." },
      ],
    },
  ],

  bottlenecks: [
    {
      problem: "The 600 ms budget is easy to blow",
      fix: "Stream every stage, colocate the LLM with the edge, and use a small model with a short prompt.",
      nodes: ["llm", "tts", "edge"],
    },
    {
      problem: "Barge-in feels laggy",
      fix: "VAD at the edge cancels TTS and flushes the jitter buffer immediately; truncate the history at the spoken word.",
      nodes: ["vad", "tts", "mixer"],
    },
    {
      problem: "Tool calls create dead air",
      fix: "Async tools plus a cached filler phrase; never block the audio loop.",
      nodes: ["tool-proxy", "cache"],
    },
    {
      problem: "Network jitter and packet loss",
      fix: "Opus with FEC, a jitter buffer and regional media edges.",
      nodes: ["edge", "telephony"],
    },
    {
      problem: "ASR mishears a critical slot",
      fix: "Confidence-aware confirmation for names, amounts and dates.",
      nodes: ["asr", "llm"],
    },
    {
      problem: "Echo from the speaker",
      fix: "Hardware/software AEC and a half-duplex fallback on bad devices.",
      nodes: ["edge", "vad"],
    },
  ],

  scaling: [
    "Terminate media in the nearest region; keep the LLM close.",
    "Orchestrators are stateless with session affinity to the media edge.",
    "ASR and TTS run on separate GPU pools with admission control.",
    "Filler phrases and common responses are cached.",
    "Recordings follow a consent-gated lifecycle.",
    "Per-tenant concurrency limits protect the telephony trunks.",
  ],

  extensions: [
    "Multilingual switching mid-call.",
    "Emotion and sentiment-aware pacing.",
    "Screen sharing for support calls.",
    "Warm transfer with a generated summary.",
    "On-device VAD for privacy.",
  ],
};
