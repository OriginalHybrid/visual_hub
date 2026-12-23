import type { ReactNode } from "react";

/** Frame shared by every interactive concept visual. */
export function VisualFrame({ title, hint, children }: { title: string; hint: string; children: ReactNode }) {
  return (
    <figure className="sd-visual">
      <figcaption className="sd-visual__head">
        <p className="sd-visual__title">{title}</p>
        <p className="sd-visual__hint">{hint}</p>
      </figcaption>
      <div className="sd-visual__body">{children}</div>
    </figure>
  );
}

export function VisualButton({
  onClick,
  children,
  primary = false,
  disabled = false,
}: {
  onClick: () => void;
  children: ReactNode;
  primary?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`sd-vbtn ${primary ? "sd-vbtn--primary" : ""}`}
    >
      {children}
    </button>
  );
}

/** Small, deterministic 32-bit FNV-1a hash (same implementation as the reference). */
export function fnv1a(text: string, seed = 0x811c9dc5): number {
  let hash = seed >>> 0;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  // Murmur3 finaliser: spreads similar inputs ("user:1", "user:2") across the range.
  hash ^= hash >>> 16;
  hash = Math.imul(hash, 0x85ebca6b) >>> 0;
  hash ^= hash >>> 13;
  hash = Math.imul(hash, 0xc2b2ae35) >>> 0;
  hash ^= hash >>> 16;
  return hash >>> 0;
}

/** Identity colours for the toys (theme-aware CSS variables). */
export const palette = [
  "var(--sd-client)",
  "var(--sd-data)",
  "var(--sd-compute)",
  "var(--sd-danger)",
  "var(--sd-edge)",
];
