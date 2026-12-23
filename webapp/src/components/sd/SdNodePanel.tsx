import { useEffect, useRef, type CSSProperties } from "react";
import { X } from "lucide-react";
import { getComponentKind, getConcept, providers } from "../../content/system-design";
import { serviceProviderIds, type Provider, type ServiceProvider } from "../../lib/sd-constants";
import { categoryVar, conceptFamilyVar, providerInkVar, providerVar, resolveService } from "../../lib/sd-resolve";
import type { ServiceOption, SystemDesign } from "../../lib/sd-types";
import { sdHash } from "../../lib/sd-url";
import { KindGlyph } from "./sd-icons";

interface Props {
  nodeId: string;
  system: SystemDesign;
  provider: Provider;
  /** "overlay" floats over the diagram; "sheet" fills the screen on narrow layouts. */
  variant: "overlay" | "sheet";
  onClose: () => void;
}

function OptionList({ options }: { options: ServiceOption[] }) {
  return (
    <ul className="sd-opt-list">
      {options.map((option, index) => (
        <li key={option.name} className="sd-opt-row">
          <span className="sd-opt-row__name">
            {option.name}
            {index === 0 && <span className="sd-opt-row__default">default</span>}
            {option.note && <span className="sd-opt-row__note"> — {option.note}</span>}
          </span>
          <span className={`sd-badge ${option.managed ? "sd-badge--blue" : "sd-badge--amber"}`}>
            {option.managed ? "Managed" : "Self-hosted"}
          </span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Component details for one diagram node. Focus moves in on mount, Tab is
 * trapped, and Escape closes it (capture phase, so the workspace shortcut
 * doesn't also fire). Focus restoration lives in the workspace.
 */
export function SdNodePanel({ nodeId, system, provider, variant, onClose }: Props) {
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const systemNode = system.nodes.find((n) => n.id === nodeId);

  // Focus the close button on mount.
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  // Escape closes, Tab cycles inside the panel.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    panel.addEventListener("keydown", onKey, true);
    return () => panel.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  if (!systemNode) return null;

  const kind = getComponentKind(systemNode.kind);
  const resolved = resolveService(systemNode, kind, provider);

  return (
    <aside
      ref={panelRef}
      className={`sd-nodepanel sd-nodepanel--${variant}`}
      aria-label={`${systemNode.label} details`}
    >
      <div className="sd-nodepanel__head">
        <div className="sd-nodepanel__titles">
          <span className="sd-kindbadge" style={{ "--cat": categoryVar(kind?.category) } as CSSProperties}>
            <KindGlyph kindId={systemNode.kind} size={11} />
            {kind?.name ?? systemNode.kind}
          </span>
          <h2>{systemNode.label}</h2>
          {resolved.mapped && (
            <p className="sd-nodepanel__service" style={{ color: providerInkVar(provider) }}>
              {resolved.label}
            </p>
          )}
        </div>
        <button ref={closeRef} type="button" className="sd-nodepanel__close" onClick={onClose} aria-label="Close panel">
          <X size={15} />
        </button>
      </div>

      <div className="sd-nodepanel__body">
        <section className="sd-block">
          <h3>Role in {system.name}</h3>
          <p className="sd-why">{systemNode.role}</p>
        </section>

        {kind && (
          <section className="sd-block">
            <h3>What it is</h3>
            <p className="sd-why">{kind.what}</p>
          </section>
        )}

        {kind && (Object.keys(kind.providers).length > 0 || kind.thirdParty.length > 0) && (
          <section className="sd-block">
            <h3>Options by provider</h3>
            <div className="sd-prov-options">
              {serviceProviderIds.map((id) => {
                const options = kind.providers[id as ServiceProvider];
                const override = systemNode.overrides?.[id as Provider];
                if (!options && !override) return null;
                const meta = providers.find((p) => p.id === id);
                const active = provider === id;
                return (
                  <div
                    key={id}
                    className={`sd-prov-opt ${active ? "is-active" : ""}`}
                    style={{ "--p": providerVar(id), borderColor: active ? providerVar(id) : undefined } as CSSProperties}
                  >
                    <p className="sd-prov-opt__head">
                      <span className="sd-dot" style={{ background: providerVar(id) }} aria-hidden />
                      {meta?.shortName ?? id}
                    </p>
                    {override && (
                      <p className="sd-opt-row__override">
                        {override} <span>used here</span>
                      </p>
                    )}
                    {options && <OptionList options={options} />}
                  </div>
                );
              })}
              {kind.thirdParty.length > 0 && (
                <div className="sd-prov-opt">
                  <p className="sd-prov-opt__head">Third-party (any cloud)</p>
                  <OptionList options={kind.thirdParty} />
                </div>
              )}
            </div>
          </section>
        )}

        {kind && kind.whenToUse.length > 0 && (
          <section className="sd-block">
            <h3>When to use</h3>
            <ul className="sd-bullets sd-bullets--plain">
              {kind.whenToUse.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {kind && kind.pitfalls.length > 0 && (
          <section className="sd-block">
            <h3>Pitfalls</h3>
            <ul className="sd-bullets sd-bullets--plain">
              {kind.pitfalls.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {kind && kind.concepts.length > 0 && (
          <section className="sd-block">
            <h3>Concepts</h3>
            <div className="sd-tagrow">
              {kind.concepts.map((slug) => (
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
          </section>
        )}
      </div>

      {kind && (
        <a className="sd-nodepanel__foot" href={sdHash({ kind: "sd", view: "components", id: kind.id })}>
          All about {kind.name.toLowerCase()} →
        </a>
      )}
    </aside>
  );
}
