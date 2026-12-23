import type { CSSProperties, ReactNode } from "react";
import { CircleCheck, Gauge, Play, Sparkles, type LucideIcon } from "lucide-react";
import type { SystemTabId } from "../../lib/sd-constants";
import type { SystemDesign } from "../../lib/sd-types";
import { getConcept } from "../../content/system-design";
import { conceptFamilyVar } from "../../lib/sd-resolve";
import { sdHash } from "../../lib/sd-url";

const methodClass: Record<string, string> = {
  GET: "get",
  POST: "post",
  PUT: "put",
  PATCH: "patch",
  DELETE: "delete",
  WS: "ws",
  GRPC: "grpc",
};

/** Store families, matched on the first keyword in a data model's free-text store. */
const storeTypes: { match: RegExp; label: string; badge: string }[] = [
  { match: /relational/i, label: "Relational", badge: "blue" },
  { match: /wide-column/i, label: "Wide-column", badge: "violet" },
  { match: /key-value|document/i, label: "Key-value", badge: "amber" },
  { match: /in-memory|cache/i, label: "In-memory", badge: "rose" },
  { match: /object storage|disk/i, label: "Object", badge: "green" },
  { match: /search/i, label: "Search", badge: "cyan" },
  { match: /graph/i, label: "Graph", badge: "indigo" },
];

function storeType(store: string) {
  return storeTypes
    .map((type) => ({ type, at: store.search(type.match) }))
    .filter((hit) => hit.at >= 0)
    .sort((a, b) => a.at - b.at)[0]?.type;
}

interface PanelProps {
  system: SystemDesign;
  tab: SystemTabId;
  /** API referenced by the active flow step (exact `METHOD path`). */
  activeApi?: string;
  onOpenNode: (nodeId: string) => void;
  onPlayFlow: (flowId: string) => void;
  onOpenStep: (flowId: string, step: number) => void;
}

/** The write-up tab panels (Overview, APIs, Capacity, Data, Flows, Reliability). */
export function SdPanel({ system, tab, activeApi, onOpenNode, onPlayFlow, onOpenStep }: PanelProps) {
  switch (tab) {
    case "apis":
      return <ApisPanel system={system} activeApi={activeApi} />;
    case "capacity":
      return <CapacityPanel system={system} />;
    case "data":
      return <DataPanel system={system} />;
    case "flows":
      return <FlowsPanel system={system} onPlayFlow={onPlayFlow} onOpenStep={onOpenStep} />;
    case "reliability":
      return <ReliabilityPanel system={system} onOpenNode={onOpenNode} />;
    default:
      return <OverviewPanel system={system} />;
  }
}

/* Panels ------------------------------------------------------------------- */

function OverviewPanel({ system }: { system: SystemDesign }) {
  return (
    <div className="sd-panel-stack">
      <p className="sd-lead">{system.description}</p>

      {system.concepts.length > 0 && (
        <Block title="Concepts">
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
        </Block>
      )}

      {system.requirements.functional.length > 0 && (
        <Block title="Functional requirements">
          <BulletList items={system.requirements.functional} icon={CircleCheck} tone="mint" />
        </Block>
      )}
      {system.requirements.nonFunctional.length > 0 && (
        <Block title="Non-functional requirements">
          <BulletList items={system.requirements.nonFunctional} icon={Gauge} tone="blue" />
        </Block>
      )}
      {system.extensions.length > 0 && (
        <Block title="Extensions">
          <BulletList items={system.extensions} icon={Sparkles} tone="violet" />
        </Block>
      )}
    </div>
  );
}

function ApisPanel({ system, activeApi }: { system: SystemDesign; activeApi?: string }) {
  return (
    <ul className="sd-api">
      {system.apis.map((api) => {
        const id = `${api.method} ${api.path}`;
        return (
          <li key={id} className={activeApi === id ? "is-active" : ""}>
            <span className={`sd-method sd-method--${methodClass[api.method] ?? "get"}`}>{api.method}</span>
            <span className="sd-api__path">{api.path}</span>
            <span className="sd-api__purpose">{api.purpose}</span>
          </li>
        );
      })}
    </ul>
  );
}

function CapacityPanel({ system }: { system: SystemDesign }) {
  return (
    <div className="sd-estimates">
      {system.estimates.map((estimate) => (
        <div key={estimate.label} className="sd-estimate">
          <p className="sd-estimate__label">{estimate.label}</p>
          <p className="sd-estimate__value">{estimate.value}</p>
          {estimate.derivation && <p className="sd-estimate__derivation">{estimate.derivation}</p>}
        </div>
      ))}
    </div>
  );
}

function DataPanel({ system }: { system: SystemDesign }) {
  return (
    <div className="sd-entity-list">
      {system.dataModel.map((entity) => {
        const type = storeType(entity.store);
        return (
          <article key={entity.entity} className="sd-entity">
            <div className="sd-entity__head">
              <h3 className="sd-entity__name">{entity.entity}</h3>
              <span className="sd-entity__store">
                {type && <span className={`sd-badge sd-badge--${type.badge}`}>{type.label}</span>}
                {entity.store}
              </span>
            </div>
            <p className="sd-key">
              Key <code>{entity.key}</code>
            </p>
            <div className="sd-fields">
              {entity.fields.map((field) => (
                <span key={field} className="sd-field">
                  {field}
                </span>
              ))}
            </div>
            <p className="sd-why">{entity.why}</p>
          </article>
        );
      })}
    </div>
  );
}

function FlowsPanel({
  system,
  onPlayFlow,
  onOpenStep,
}: {
  system: SystemDesign;
  onPlayFlow: (flowId: string) => void;
  onOpenStep: (flowId: string, step: number) => void;
}) {
  return (
    <div className="sd-flowcards">
      {system.flows.map((flow) => (
        <article key={flow.id} className="sd-flowcard">
          <div className="sd-flowcard__head">
            <h3>{flow.name}</h3>
            <button type="button" className="sd-mini-btn" onClick={() => onPlayFlow(flow.id)}>
              <Play size={10} aria-hidden /> Play
            </button>
          </div>
          <ol>
            {flow.steps.map((step, index) => (
              <li key={`${step.edge}-${index}`}>
                <button type="button" onClick={() => onOpenStep(flow.id, index)}>
                  {step.text}
                </button>
              </li>
            ))}
          </ol>
        </article>
      ))}
    </div>
  );
}

function ReliabilityPanel({
  system,
  onOpenNode,
}: {
  system: SystemDesign;
  onOpenNode: (nodeId: string) => void;
}) {
  const nodeLabel = (id: string) => system.nodes.find((node) => node.id === id)?.label ?? id;
  return (
    <div className="sd-panel-stack">
      {system.bottlenecks.length > 0 && (
        <Block title="Bottlenecks & fixes">
          <div className="sd-bneck-list">
            {system.bottlenecks.map((bottleneck) => (
              <article key={bottleneck.problem} className="sd-bneck">
                <p className="sd-bneck__problem">{bottleneck.problem}</p>
                <p className="sd-bneck__fix">
                  <b>Fix · </b>
                  {bottleneck.fix}
                </p>
                {bottleneck.nodes.length > 0 && (
                  <div className="sd-nodechips">
                    {bottleneck.nodes.map((id) => (
                      <button key={id} type="button" className="sd-nodechip" onClick={() => onOpenNode(id)}>
                        {nodeLabel(id)}
                      </button>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </Block>
      )}
      {system.scaling.length > 0 && (
        <Block title="Scaling">
          <BulletList items={system.scaling} />
        </Block>
      )}
    </div>
  );
}

/* Helpers ------------------------------------------------------------------ */

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="sd-block">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function BulletList({
  items,
  icon: IconComponent,
  tone,
}: {
  items: string[];
  icon?: LucideIcon;
  tone?: "mint" | "blue" | "violet";
}) {
  if (!IconComponent) {
    return (
      <ul className="sd-bullets sd-bullets--plain">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="sd-bullets">
      {items.map((item) => (
        <li key={item}>
          <IconComponent size={14} className={`sd-bullet-icon sd-bullet-icon--${tone ?? "mint"}`} aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
