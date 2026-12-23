import type { CSSProperties } from "react";
import { providers } from "../../content/system-design";
import type { Provider } from "../../lib/sd-constants";
import { providerVar } from "../../lib/sd-resolve";
import { useMediaQuery } from "./useMediaQuery";

/** Generic / AWS / GCP / Azure / OSS: segmented on wide screens, a select on narrow. */
export function SdProviderSwitch({ provider, onChange }: { provider: Provider; onChange: (provider: Provider) => void }) {
  const isWide = useMediaQuery("(min-width: 900px)");

  if (!isWide) {
    return (
      <label className="sd-provider-select">
        <span>Cloud</span>
        <select value={provider} onChange={(e) => onChange(e.target.value as Provider)} aria-label="Cloud provider">
          {providers.map((p) => (
            <option key={p.id} value={p.id}>
              {p.shortName}
            </option>
          ))}
        </select>
      </label>
    );
  }

  return (
    <div className="sd-provider" role="group" aria-label="Cloud provider">
      {providers.map((p) => {
        const active = p.id === provider;
        return (
          <button
            key={p.id}
            type="button"
            aria-pressed={active}
            className={active ? "is-active" : ""}
            style={active ? ({ "--p": providerVar(p.id) } as CSSProperties) : undefined}
            onClick={() => onChange(p.id)}
          >
            {p.shortName}
          </button>
        );
      })}
    </div>
  );
}
