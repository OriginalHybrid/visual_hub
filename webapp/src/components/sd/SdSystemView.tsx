import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { getConcept, hasSystem, loadSystem } from "../../content/system-design";
import {
  difficultyLabels,
  systemCategoryLabels,
  type SystemCategory,
  type SystemTabId,
} from "../../lib/sd-constants";
import { markSdVisited } from "../../lib/sd-progress";
import { conceptFamilyVar, systemCategoryVar } from "../../lib/sd-resolve";
import { flowHighlightAt } from "../../lib/sd-flow-highlight";
import type { SystemDesign } from "../../lib/sd-types";
import { sdHash, type SdRoute } from "../../lib/sd-url";
import { SdDiagramLazy } from "./SdDiagramLazy";
import { SdEmptyIllustration } from "./SdEmptyIllustration";
import { SdFlowPlayer } from "./SdFlowPlayer";
import { SdNodePanel } from "./SdNodePanel";
import { SdPanel } from "./SdPanels";
import { SdProviderSwitch } from "./SdProviderSwitch";
import { SdTabs, sdTabLabels, type SdTab } from "./SdTabs";
import { SdTierList } from "./SdTierList";
import { useMediaQuery } from "./useMediaQuery";

type SystemRoute = Extract<SdRoute, { view: "system" }>;

interface Props {
  route: SystemRoute;
  replace: (route: SdRoute) => void;
  focus: boolean;
  onToggleFocus: () => void;
}

/** Loads one system lazily and renders the workspace (or a not-found card). */
export function SdSystemView({ route, replace, focus, onToggleFocus }: Props) {
  const { slug } = route;
  const [entry, setEntry] = useState<{ slug: string; system: SystemDesign | null } | null>(null);

  useEffect(() => {
    let alive = true;
    if (!hasSystem(slug)) {
      setEntry({ slug, system: null });
      return;
    }
    setEntry((prev) => (prev?.slug === slug ? prev : null));
    loadSystem(slug).then((system) => {
      if (alive) setEntry({ slug, system: system ?? null });
    });
    return () => {
      alive = false;
    };
  }, [slug]);

  const ready = entry?.slug === slug ? entry : null;

  if (!ready) {
    return (
      <main className="sd-main sd-workspace-main">
        <div className="sd-loading card" role="status">
          <span className="skeleton" /> Loading {slug}…
        </div>
      </main>
    );
  }

  if (!ready.system) {
    return (
      <main className="sd-main sd-main--wide">
        <div className="sd-notfound card">
          <SdEmptyIllustration />
          <h1>System “{slug}” not found</h1>
          <p>It may have been renamed or removed. Browse the catalogue or jump to a related index.</p>
          <div className="sd-notfound__links">
            <a href="#/sd">All systems</a>
            <a href="#/sd/components">Components</a>
            <a href="#/sd/concepts">Concepts</a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <SystemWorkspace
      key={ready.system.slug}
      system={ready.system}
      route={route}
      replace={replace}
      focus={focus}
      onToggleFocus={onToggleFocus}
    />
  );
}

function SystemWorkspace({
  system,
  route,
  replace,
  focus,
  onToggleFocus,
}: {
  system: SystemDesign;
  route: SystemRoute;
  replace: (route: SdRoute) => void;
  focus: boolean;
  onToggleFocus: () => void;
}) {
  const isWide = useMediaQuery("(min-width: 900px)");
  const isDesktop = useMediaQuery("(min-width: 761px)");

  const provider = route.cloud ?? "generic";
  const selectedNodeId = route.node && system.nodes.some((node) => node.id === route.node) ? route.node : null;
  const activeFlow = route.flow ? system.flows.find((flow) => flow.id === route.flow) ?? null : null;
  const step = activeFlow ? Math.min(Math.max(route.step ?? 0, 0), activeFlow.steps.length - 1) : 0;

  const [playing, setPlaying] = useState(false);
  const [diagramChoice, setDiagramChoice] = useState<boolean | null>(null);
  const [showTierList, setShowTierList] = useState(false);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const previousNodeRef = useRef<string | null>(selectedNodeId);
  const previousLayoutRef = useRef(`${isWide}:${isDesktop}`);

  const showDiagram = isWide ? true : diagramChoice ?? isDesktop;

  const tabs = useMemo<SdTab[]>(() => {
    const list: { id: SystemTabId; show: boolean }[] = [
      { id: "overview", show: true },
      { id: "apis", show: system.apis.length > 0 },
      { id: "capacity", show: system.estimates.length > 0 },
      { id: "data", show: system.dataModel.length > 0 },
      { id: "flows", show: system.flows.length > 0 },
      { id: "reliability", show: system.bottlenecks.length + system.scaling.length > 0 },
    ];
    return list.filter((tab) => tab.show).map((tab) => ({ id: tab.id, label: sdTabLabels[tab.id] }));
  }, [system]);

  const tab: SystemTabId =
    route.tab && tabs.some((candidate) => candidate.id === route.tab) ? route.tab : "overview";

  const activeNodeIds = useMemo(() => {
    const edge = activeFlow ? system.edges.find((candidate) => candidate.id === activeFlow.steps[step].edge) : undefined;
    return new Set(edge ? [edge.from, edge.to] : []);
  }, [activeFlow, step, system.edges]);

  const activeApi = activeFlow ? activeFlow.steps[step].api : undefined;

  const flowHighlight = useMemo(
    () => (activeFlow ? flowHighlightAt(system, activeFlow.id, step) : null),
    [system, activeFlow, step],
  );

  const replaceRoute = useCallback(
    (changes: Partial<SystemRoute>) => {
      replace({ ...route, ...changes });
    },
    [replace, route],
  );

  // Mark the system as visited for learning-path progress.
  useEffect(() => {
    markSdVisited(system.slug);
  }, [system.slug]);

  // Deep link with a node: bring the architecture into view on first open.
  useEffect(() => {
    if (route.node) document.getElementById("sd-architecture")?.scrollIntoView({ block: "start" });
    // Only on mount of this workspace.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Phones default to the tier list; reset the manual choice when the breakpoint flips.
  useEffect(() => {
    const layout = `${isWide}:${isDesktop}`;
    if (previousLayoutRef.current === layout) return;
    previousLayoutRef.current = layout;
    setDiagramChoice(null);
  }, [isWide, isDesktop]);

  // The components list drawer only exists on wide layouts.
  useEffect(() => {
    if (!isWide) setShowTierList(false);
  }, [isWide]);

  // Flow selection starts paused; a new flow resets playback.
  useEffect(() => {
    setPlaying(false);
  }, [activeFlow?.id]);

  // Restore focus to the node/chip that opened the panel.
  useEffect(() => {
    if (previousNodeRef.current && !selectedNodeId) lastTriggerRef.current?.focus();
    previousNodeRef.current = selectedNodeId;
  }, [selectedNodeId]);

  const selectFlow = (flowId: string | null) => {
    setPlaying(false);
    replaceRoute(flowId ? { flow: flowId, step: undefined, node: undefined } : { flow: undefined, step: undefined });
  };

  const goToStep = (next: number) => {
    if (!activeFlow) return;
    setPlaying(false);
    replaceRoute({ step: next > 0 ? next : undefined });
  };

  const openStep = (flowId: string, index: number) => {
    setPlaying(false);
    replaceRoute({ flow: flowId, step: index > 0 ? index : undefined, node: undefined });
    document.getElementById("sd-architecture")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const playFlow = (flowId: string) => {
    setPlaying(false);
    replaceRoute({ flow: flowId, step: undefined, node: undefined });
    document.getElementById("sd-architecture")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const togglePlay = () => {
    if (!activeFlow) return;
    if (!playing && step >= activeFlow.steps.length - 1) {
      replaceRoute({ step: undefined });
      setPlaying(true);
      return;
    }
    setPlaying((value) => !value);
  };

  const restart = () => {
    if (!activeFlow) return;
    setPlaying(false);
    replaceRoute({ step: undefined });
  };

  const openNode = (nodeId: string) => {
    const active = document.activeElement;
    // Keep the original trigger when focus already moved into another node panel.
    if (active instanceof HTMLElement && !active.closest(".sd-nodepanel")) lastTriggerRef.current = active;
    setPlaying(false);
    replaceRoute({ node: nodeId, flow: undefined, step: undefined });
  };

  const closeNode = () => replaceRoute({ node: undefined });

  const handleNodeSelect = (nodeId: string | null) => {
    if (nodeId) openNode(nodeId);
    else if (!activeFlow) closeNode();
  };

  // Auto-advance while playing; stop on the last step.
  useEffect(() => {
    if (!playing || !activeFlow) return;
    const last = activeFlow.steps.length - 1;
    if (step >= last) {
      const timer = window.setTimeout(() => setPlaying(false), 2600);
      return () => window.clearTimeout(timer);
    }
    const timer = window.setTimeout(() => replace({ ...route, step: step + 1 }), 2600);
    return () => window.clearTimeout(timer);
  }, [playing, activeFlow, step, replace, route]);

  // Walkthrough keyboard: ←/→ step, Space/K play, R restart, Esc closes.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (document.querySelector(".finder")) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === "Escape") {
        if (selectedNodeId) {
          event.preventDefault();
          closeNode();
        } else if (activeFlow) {
          event.preventDefault();
          selectFlow(null);
        } else if (focus) {
          event.preventDefault();
          onToggleFocus();
        }
        return;
      }

      if (!activeFlow) return;
      const last = activeFlow.steps.length - 1;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToStep(Math.min(step + 1, last));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToStep(Math.max(step - 1, 0));
      } else if (event.key === " " || event.key.toLowerCase() === "k") {
        // Keep Space's native activation on buttons, links and tabs.
        if (event.key === " " && target?.closest("button, a, [role='tab']")) return;
        event.preventDefault();
        if (!event.repeat) togglePlay();
      } else if (event.key.toLowerCase() === "r") {
        event.preventDefault();
        restart();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const category = system.category as SystemCategory;

  return (
    <>
      <main className="sd-main sd-workspace-main">
        <header className="sd-sys-head" style={{ "--cat": systemCategoryVar(category) } as CSSProperties}>
          <nav className="sd-crumbs" aria-label="Breadcrumb">
            <a href="#/sd">Systems</a>
            <span aria-hidden>/</span>
            <a href={sdHash({ kind: "sd", view: "hub", cat: category })} className="sd-crumb-cat">
              <span className="sd-dot" aria-hidden />
              {systemCategoryLabels[category]}
            </a>
            <span aria-hidden>·</span>
            <span className={`sd-level sd-level--${system.difficulty}`}>
              <span className="sd-level__dot" aria-hidden />
              {difficultyLabels[system.difficulty]}
            </span>
          </nav>
          <h1>{system.name}</h1>
          <p>{system.tagline}</p>
          {system.concepts.length > 0 && (
            <div className="sd-tagrow">
              {system.concepts.map((slug) => (
                <a
                  key={slug}
                  className="tag-chip"
                  href={sdHash({ kind: "sd", view: "concepts", slug })}
                  style={{ "--cat": conceptFamilyVar(getConcept(slug)?.family) } as CSSProperties}
                >
                  {getConcept(slug)?.name ?? slug}
                </a>
              ))}
            </div>
          )}
        </header>

        <section id="sd-architecture" className="sd-arch" aria-label={`${system.name} architecture`}>
          <div className="sd-arch-toolbar">
            {system.flows.length > 0 && (
              <div className="sd-seg" role="tablist" aria-label="Diagram mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={!activeFlow}
                  onClick={() => activeFlow && selectFlow(null)}
                >
                  Architecture
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={Boolean(activeFlow)}
                  onClick={() => !activeFlow && selectFlow(system.flows[0].id)}
                >
                  Walkthrough
                </button>
              </div>
            )}
            {activeFlow && system.flows.length > 1 && (
              <div className="sd-flow-chips">
                {system.flows.map((flow) => (
                  <button
                    key={flow.id}
                    type="button"
                    aria-pressed={activeFlow.id === flow.id}
                    onClick={() => selectFlow(flow.id)}
                  >
                    {flow.name}
                  </button>
                ))}
              </div>
            )}
            <div className="sd-arch-provider">
              <SdProviderSwitch
                provider={provider}
                onChange={(next) => replaceRoute({ cloud: next === "generic" ? undefined : next })}
              />
            </div>
          </div>

          {!isWide && (
            <div className="sd-mobile-strip">
              <span>Tap a component for details</span>
              <button type="button" className="sd-mini-btn" onClick={() => setDiagramChoice(!showDiagram)}>
                {showDiagram ? "Show as list" : "Show diagram"}
              </button>
            </div>
          )}

          <div className="sd-stage">
            {showDiagram ? (
              <SdDiagramLazy
                system={system}
                provider={provider}
                selectedNodeId={selectedNodeId}
                flowHighlight={flowHighlight}
                onNodeSelect={handleNodeSelect}
                focus={focus}
                onToggleFocus={isWide ? onToggleFocus : undefined}
                onToggleList={isWide ? () => setShowTierList((value) => !value) : undefined}
                listOpen={showTierList}
                refitToken={focus ? 1 : 0}
              />
            ) : (
              <SdTierList
                system={system}
                provider={provider}
                selectedNodeId={selectedNodeId}
                activeNodeIds={activeNodeIds}
                onNodeSelect={openNode}
              />
            )}

            {selectedNodeId && (
              <SdNodePanel
                key={selectedNodeId}
                nodeId={selectedNodeId}
                system={system}
                provider={provider}
                variant={isWide ? "overlay" : "sheet"}
                onClose={closeNode}
              />
            )}
          </div>

          {showTierList && isWide && showDiagram && (
            <div className="sd-tier-drawer">
              <div className="sd-tier-drawer__head">
                <span>Components</span>
                <button type="button" className="sd-mini-btn" onClick={() => setShowTierList(false)}>
                  Hide
                </button>
              </div>
              <SdTierList
                system={system}
                provider={provider}
                selectedNodeId={selectedNodeId}
                activeNodeIds={activeNodeIds}
                onNodeSelect={openNode}
              />
            </div>
          )}

          {activeFlow && (
            <SdFlowPlayer
              flow={activeFlow}
              step={step}
              playing={playing}
              system={system}
              onPrev={() => goToStep(step - 1)}
              onNext={() => goToStep(step + 1)}
              onTogglePlay={togglePlay}
              onRestart={restart}
              onStep={(index) => goToStep(index)}
              onClose={() => selectFlow(null)}
            />
          )}
        </section>
      </main>

      <aside className="sd-rail sd-workspace-rail" aria-label="System write-up">
        <SdTabs tabs={tabs} active={tab} onChange={(id) => replaceRoute({ tab: id === "overview" ? undefined : id })} />
        <div
          className="sd-panel"
          role="tabpanel"
          id={`sd-tabpanel-${tab}`}
          aria-labelledby={`sd-tab-${tab}`}
          tabIndex={0}
        >
          <SdPanel system={system} tab={tab} activeApi={activeApi} onOpenNode={openNode} onPlayFlow={playFlow} onOpenStep={openStep} />
        </div>
      </aside>
    </>
  );
}
