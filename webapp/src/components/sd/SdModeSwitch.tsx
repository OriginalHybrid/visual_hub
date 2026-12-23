import type { AppMode } from "../../lib/hooks";

const modes: { id: AppMode; label: string }[] = [
  { id: "learn", label: "Coding" },
  { id: "sql", label: "SQL" },
  { id: "sd", label: "System Design" },
];

/**
 * Compact mode switcher shown at the top of the slide-in sidebar drawer on
 * small screens (where the top-bar nav is hidden). Styled in global.css so all
 * three modes share it.
 */
export function SdModeSwitch({
  mode,
  onMode,
}: {
  mode: AppMode;
  onMode: (mode: AppMode) => void;
}) {
  return (
    <div className="mode-switch" role="group" aria-label="Switch mode">
      {modes.map((m) => (
        <button
          key={m.id}
          type="button"
          className={`mode-switch__btn ${mode === m.id ? "is-active" : ""}`}
          onClick={() => onMode(m.id)}
          aria-pressed={mode === m.id}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
