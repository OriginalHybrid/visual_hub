import { useEffect, useMemo, useRef, useState } from "react";
import {
  Background,
  BackgroundVariant,
  Panel,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Edge,
  type Node,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Eye, EyeOff, List, Maximize2, Minimize2, Scan, ZoomIn, ZoomOut } from "lucide-react";
import { loadConceptLayout, loadSystemLayout } from "../../content/system-design/layouts";
import type { Provider } from "../../lib/sd-constants";
import type { SystemDesign } from "../../lib/sd-types";
import { edgeStyles, protocolsOf, type ProtocolKey } from "../../lib/sd-protocols";
import { systemToFlow } from "../../lib/sd-transform";
import type { FlowHighlight } from "../../lib/sd-flow-highlight";
import { SdNode } from "./SdNode";
import { SdPacketEdge } from "./SdPacketEdge";
import { SdTierBand } from "./SdTierBand";

const nodeTypes = { "sd-node": SdNode, "sd-tier": SdTierBand };
const edgeTypes = { "sd-packet": SdPacketEdge };

export interface SdDiagramProps {
  system: SystemDesign;
  /** Layout key override (concept diagrams use `concept-<slug>`). */
  slug?: string;
  provider: Provider;
  selectedNodeId: string | null;
  flowHighlight?: FlowHighlight | null;
  onNodeSelect?: (nodeId: string | null) => void;
  /** View-only preview: no pan/zoom/selection, no toolbar or legend. */
  staticView?: boolean;
  focus?: boolean;
  onToggleFocus?: () => void;
  onToggleList?: () => void;
  listOpen?: boolean;
  /** Changes when the layout should re-fit (e.g. focus mode). */
  refitToken?: number;
}

/** React Flow canvas with themed nodes, tier bands, packet edges, toolbar and legend. */
export function SdDiagram({
  system,
  slug,
  provider,
  selectedNodeId,
  flowHighlight = null,
  onNodeSelect,
  staticView = false,
  focus = false,
  onToggleFocus,
  onToggleList,
  listOpen = false,
  refitToken = 0,
}: SdDiagramProps) {
  const layoutKey = slug ?? system.slug;
  const layout = useMemo(() => {
    return (
      loadSystemLayout(layoutKey) ??
      (layoutKey.startsWith("concept-") ? loadConceptLayout(layoutKey.slice("concept-".length)) : undefined)
    );
  }, [layoutKey]);

  const graph = useMemo(
    () => (layout ? systemToFlow(system, provider, layout, selectedNodeId, flowHighlight) : null),
    [system, provider, layout, selectedNodeId, flowHighlight],
  );

  const protocols = useMemo(() => protocolsOf(system.edges), [system]);

  return (
    <div className={`sd-diagram ${staticView ? "is-static" : ""}`}>
      {graph ? (
        <ReactFlowProvider>
          <FlowCanvas
            key={layoutKey}
            nodes={graph.nodes}
            edges={graph.edges}
            protocols={protocols}
            staticView={staticView}
            focus={focus}
            onNodeSelect={onNodeSelect}
            onToggleFocus={onToggleFocus}
            onToggleList={onToggleList}
            listOpen={listOpen}
            refitToken={refitToken}
          />
        </ReactFlowProvider>
      ) : (
        <div className="sd-diagram__skeleton" role="status">
          <span className="skeleton" /> Laying out diagram…
        </div>
      )}
    </div>
  );
}

interface FlowCanvasProps {
  nodes: Node[];
  edges: Edge[];
  protocols: ProtocolKey[];
  staticView: boolean;
  focus: boolean;
  onNodeSelect?: (nodeId: string | null) => void;
  onToggleFocus?: () => void;
  onToggleList?: () => void;
  listOpen: boolean;
  refitToken: number;
}

function FlowCanvas({
  nodes: nextNodes,
  edges: nextEdges,
  protocols,
  staticView,
  focus,
  onNodeSelect,
  onToggleFocus,
  onToggleList,
  listOpen,
  refitToken,
}: FlowCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(nextNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(nextEdges);
  const [legendOpen, setLegendOpen] = useState(true);
  const reactFlow = useReactFlow();
  const firstRefit = useRef(true);

  // Keep React Flow's internal state in sync with freshly resolved nodes/edges.
  useEffect(() => {
    setNodes(nextNodes);
    setEdges(nextEdges);
  }, [nextNodes, nextEdges, setNodes, setEdges]);

  // Re-frame after the layout width changes (focus mode).
  useEffect(() => {
    if (firstRefit.current) {
      firstRefit.current = false;
      return;
    }
    const timer = window.setTimeout(() => {
      void reactFlow.fitView({ padding: 0.12, duration: 280 });
    }, 280);
    return () => window.clearTimeout(timer);
  }, [refitToken, reactFlow]);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onNodeClick={(_, node) => {
        if (staticView) return;
        if (node.type === "sd-node") onNodeSelect?.(node.id);
      }}
      onPaneClick={() => {
        if (!staticView) onNodeSelect?.(null);
      }}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      nodesDraggable={false}
      nodesConnectable={false}
      nodesFocusable={false}
      edgesFocusable={false}
      elementsSelectable={!staticView}
      panOnDrag={!staticView}
      zoomOnScroll={!staticView}
      zoomOnPinch={!staticView}
      zoomOnDoubleClick={!staticView}
      preventScrolling={!staticView}
      fitView
      fitViewOptions={{ padding: 0.12 }}
      minZoom={0.2}
      maxZoom={1.75}
      proOptions={{ hideAttribution: true }}
      className="sd-flow"
    >
      <Background variant={BackgroundVariant.Dots} gap={22} size={1.1} color="var(--grid-dot)" />

      {!staticView && (
        <Panel position="top-left" className="sd-toolbar">
          <button type="button" className="sd-tool" aria-label="Zoom in" title="Zoom in" onClick={() => reactFlow.zoomIn()}>
            <ZoomIn size={14} />
          </button>
          <button type="button" className="sd-tool" aria-label="Zoom out" title="Zoom out" onClick={() => reactFlow.zoomOut()}>
            <ZoomOut size={14} />
          </button>
          <button
            type="button"
            className="sd-tool"
            aria-label="Fit diagram"
            title="Fit diagram"
            onClick={() => void reactFlow.fitView({ padding: 0.12, duration: 280 })}
          >
            <Scan size={14} />
          </button>
          <button
            type="button"
            className={`sd-tool ${legendOpen ? "is-on" : ""}`}
            aria-label="Legend"
            aria-pressed={legendOpen}
            title="Legend"
            onClick={() => setLegendOpen((open) => !open)}
          >
            {legendOpen ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
          {onToggleList && (
            <button
              type="button"
              className={`sd-tool ${listOpen ? "is-on" : ""}`}
              aria-label="Components list"
              aria-pressed={listOpen}
              title="Components list"
              onClick={onToggleList}
            >
              <List size={14} />
            </button>
          )}
          {onToggleFocus && (
            <button
              type="button"
              className={`sd-tool sd-tool--wide ${focus ? "is-on" : ""}`}
              aria-label={focus ? "Exit focus" : "Focus"}
              aria-pressed={focus}
              title={focus ? "Exit focus" : "Focus"}
              onClick={onToggleFocus}
            >
              {focus ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              <span>{focus ? "Exit focus" : "Focus"}</span>
            </button>
          )}
        </Panel>
      )}

      {!staticView && legendOpen && (
        <Panel position="bottom-left" className="sd-legend">
          <p className="sd-legend__title">Protocols</p>
          {protocols.map((protocol) => {
            const style = edgeStyles[protocol];
            return (
              <div key={protocol} className="sd-legend__row">
                <svg width="24" height="6" aria-hidden>
                  <line x1="0" y1="3" x2="24" y2="3" stroke={style.color} strokeWidth="2" strokeDasharray={style.dash} />
                </svg>
                <span>{style.short}</span>
              </div>
            );
          })}
        </Panel>
      )}
    </ReactFlow>
  );
}
