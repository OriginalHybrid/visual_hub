/**
 * Turns a system design (or concept diagram) into React Flow nodes and edges,
 * using the precomputed layout from `generated/layouts.ts`.
 *
 * Colours are CSS custom properties only; the active walkthrough hop uses the
 * user's accent while protocols and tiers use the stable SD hues.
 */
import { MarkerType, type Edge, type Node } from "@xyflow/react";
import { tierOf, type ComponentCategory, type Provider, type TierId } from "./sd-constants";
import type { ComponentKind, SystemDesign, SystemLayout } from "./sd-types";
import { getComponentKind } from "../content/system-design";
import { resolveService, tierHue, type SdHue } from "./sd-resolve";
import { edgeStyles, protocolKey } from "./sd-protocols";
import type { FlowHighlight } from "./sd-flow-highlight";

export const FLOW_COLOR = "var(--accent)";
export const FLOW_VISITED_COLOR = "var(--accent-300)";

export interface SdNodeData extends Record<string, unknown> {
  kindId: string;
  kindName: string;
  label: string;
  genericLabel: string;
  category: ComponentCategory | undefined;
  hue: SdHue;
  mapped: boolean;
  dimmed: boolean;
  /** An endpoint of the current walkthrough step. */
  inStep: boolean;
  /** Current provider, so nodes can flash when it changes. */
  provider: Provider;
}

export interface SdTierNodeData extends Record<string, unknown> {
  label: string;
  tier: TierId;
  hue: SdHue;
}

export type SdEdgeState = "idle" | "active" | "visited" | "related" | "dimmed";

export interface SdPacketEdgeData extends Record<string, unknown> {
  /** The current walkthrough step: a packet travels along the edge. */
  packet?: boolean;
  packetColor?: string;
  /** 1-based hop badge, shown on the current and visited hops. */
  hop?: number;
  state: SdEdgeState;
  /** Protocol flows continuously (async / stream). */
  flowing?: boolean;
}

export function systemToFlow(
  system: SystemDesign,
  provider: Provider,
  layout: SystemLayout,
  selectedNodeId: string | null,
  flow: FlowHighlight | null = null,
): { nodes: Node[]; edges: Edge[] } {
  const flowNodeIds = new Set<string>();
  const stepNodeIds = new Set<string>();
  if (flow) {
    for (const edge of system.edges) {
      if (edge.id === flow.activeEdgeId) {
        stepNodeIds.add(edge.from);
        stepNodeIds.add(edge.to);
      }
      if (edge.id === flow.activeEdgeId || flow.visitedEdgeIds.has(edge.id)) {
        flowNodeIds.add(edge.from);
        flowNodeIds.add(edge.to);
      }
    }
  }

  const tierNodes: Node<SdTierNodeData>[] = layout.tierBoxes.map((box) => ({
    id: `tier-${box.id}`,
    type: "sd-tier",
    position: { x: box.x, y: box.y },
    data: {
      label: box.label,
      tier: box.id as TierId,
      hue: tierHue(box.id as TierId),
    },
    style: { width: box.width, height: box.height },
    draggable: false,
    selectable: false,
    focusable: false,
    zIndex: -1,
  }));

  const componentNodes: Node<SdNodeData>[] = system.nodes.map((node) => {
    const kind: ComponentKind | undefined = getComponentKind(node.kind);
    const resolved = resolveService(node, kind, provider);
    const category = kind?.category;

    return {
      id: node.id,
      type: "sd-node",
      position: layout.positions[node.id]
        ? { x: layout.positions[node.id][0], y: layout.positions[node.id][1] }
        : { x: 0, y: 0 },
      selected: node.id === selectedNodeId,
      data: {
        kindId: node.kind,
        kindName: kind?.name ?? node.kind,
        label: resolved.label,
        genericLabel: node.label,
        category,
        hue: tierHue(tierOf(category)),
        mapped: resolved.mapped,
        dimmed: flow !== null && !flowNodeIds.has(node.id),
        inStep: stepNodeIds.has(node.id),
        provider,
      },
    };
  });

  const edges: Edge<SdPacketEdgeData>[] = system.edges.map((edge) => {
    const style = edgeStyles[protocolKey(edge.protocol)];
    const isActiveStep = flow?.activeEdgeId === edge.id;
    const isVisitedStep = flow?.visitedEdgeIds.has(edge.id) ?? false;
    const touchesSelection =
      selectedNodeId !== null && (edge.from === selectedNodeId || edge.to === selectedNodeId);
    const emphasised = flow ? isActiveStep || isVisitedStep : touchesSelection;
    const dimmed = flow ? !emphasised : selectedNodeId !== null && !touchesSelection;

    const state: SdEdgeState = flow
      ? isActiveStep
        ? "active"
        : isVisitedStep
          ? "visited"
          : "dimmed"
      : dimmed
        ? "dimmed"
        : touchesSelection
          ? "related"
          : "idle";

    const color = isActiveStep
      ? FLOW_COLOR
      : isVisitedStep
        ? FLOW_VISITED_COLOR
        : dimmed
          ? "var(--line-strong)"
          : style.color;
    const markerColor = color;

    const hop = isActiveStep
      ? flow?.activeHop
      : isVisitedStep
        ? flow?.hopByEdgeId?.[edge.id]
        : undefined;

    // Dashed motion is only for live protocol flows, not dimmed leftovers.
    const flowing = !isActiveStep && !dimmed && Boolean(style.animated);

    return {
      id: edge.id,
      source: edge.from,
      target: edge.to,
      type: "sd-packet",
      label: edge.label,
      className: `sd-edge sd-edge--${state}${isActiveStep ? " sd-edge--active" : ""}${
        flowing ? " sd-edge--flowing" : ""
      }`,
      data: {
        packet: isActiveStep,
        packetColor: FLOW_COLOR,
        hop,
        state,
        flowing,
      },
      markerEnd: { type: MarkerType.ArrowClosed, color: markerColor, width: 16, height: 16 },
      style: {
        stroke: color,
        strokeWidth: isActiveStep ? 2.5 : isVisitedStep ? 1.8 : emphasised ? 2 : 1.4,
        strokeDasharray: isActiveStep ? "6 4" : style.dash,
      },
      labelStyle: {
        fill: isActiveStep ? "var(--accent-deep)" : dimmed ? "var(--ink-4)" : "var(--ink-2)",
        fontSize: 10.5,
        fontFamily: "var(--font-mono)",
        fontWeight: isActiveStep ? 700 : 500,
      },
      labelBgStyle: { fill: "var(--paper)", fillOpacity: 0.94 },
      labelBgPadding: [4, 2] as [number, number],
      labelBgBorderRadius: 3,
      zIndex: isActiveStep ? 3 : emphasised ? 2 : 1,
    };
  });

  return { nodes: [...tierNodes, ...componentNodes], edges };
}
