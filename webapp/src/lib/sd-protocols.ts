/**
 * Edge protocol styling for System Design diagrams and legends.
 *
 * Deliberately free of `@xyflow/react` (types only from sd-types/sd-constants)
 * so the hub can render the legend without pulling in the diagram chunk.
 */
import type { Protocol } from "./sd-constants";
import type { SystemEdge } from "./sd-types";

export type ProtocolKey = "default" | Protocol;

export interface EdgeStyle {
  /** Legend / accessible label. */
  label: string;
  /** Short label for compact legends. */
  short: string;
  color: string;
  dash?: string;
  animated?: boolean;
}

/** Protocol → stroke colour (CSS variable), dash pattern and motion. */
export const edgeStyles: Record<ProtocolKey, EdgeStyle> = {
  default: { label: "Request (HTTPS)", short: "HTTPS", color: "var(--sd-proto-https)" },
  https: { label: "Request (HTTPS)", short: "HTTPS", color: "var(--sd-proto-https)" },
  grpc: { label: "Internal RPC (gRPC)", short: "gRPC", color: "var(--sd-proto-grpc)" },
  ws: { label: "Persistent connection (WebSocket)", short: "WebSocket", color: "var(--sd-proto-ws)" },
  async: {
    label: "Async message / job",
    short: "Async",
    color: "var(--sd-proto-async)",
    dash: "6 4",
    animated: true,
  },
  stream: {
    label: "Event stream",
    short: "Stream",
    color: "var(--sd-proto-stream)",
    dash: "6 4",
    animated: true,
  },
  cdc: { label: "Change data capture", short: "CDC", color: "var(--sd-proto-cdc)", dash: "2 4" },
};

export function protocolKey(protocol: Protocol | undefined): ProtocolKey {
  return !protocol || protocol === "https" ? "default" : protocol;
}

/** Unique protocols used by a set of edges, in first-use order. */
export function protocolsOf(edges: SystemEdge[]): ProtocolKey[] {
  const seen = new Set<ProtocolKey>();
  for (const edge of edges) seen.add(protocolKey(edge.protocol));
  return [...seen];
}
