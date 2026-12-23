/** A small "disconnected nodes" drawing for empty states and not-found cards. */
export function SdEmptyIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 96" className={`sd-empty-illus ${className ?? ""}`} aria-hidden>
      <path d="M44 48 H70" stroke="var(--line-strong)" strokeWidth="3" strokeLinecap="round" />
      <path d="M90 48 H116" stroke="var(--line-strong)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 7" />
      <rect x="8" y="30" width="36" height="36" rx="10" fill="var(--accent)" stroke="var(--ink)" strokeWidth="2.5" />
      <rect x="116" y="30" width="36" height="36" rx="10" fill="var(--paper)" stroke="var(--line-strong)" strokeWidth="2.5" />
      <circle cx="80" cy="48" r="10" fill="var(--paper)" stroke="var(--ink-3)" strokeWidth="2.5" />
      <path d="M76 44 L84 52 M84 44 L76 52" stroke="var(--ink-2)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
