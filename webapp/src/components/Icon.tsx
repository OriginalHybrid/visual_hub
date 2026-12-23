import type { ReactNode } from "react";

export type IconName =
  | "menu"
  | "search"
  | "sun"
  | "moon"
  | "book"
  | "grid"
  | "file"
  | "chevron"
  | "folder"
  | "check"
  | "code"
  | "external"
  | "left"
  | "right"
  | "play"
  | "pause"
  | "copy"
  | "bulb"
  | "info"
  | "alert"
  | "spark"
  | "python"
  | "database"
  | "rotate"
  | "filter"
  | "layers";

const paths: Record<IconName, ReactNode> = {
  menu: (
    <>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19" />
    </>
  ),
  moon: <path d="M20 13.5A8 8 0 0 1 10.5 4a8 8 0 1 0 9.5 9.5Z" />,
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Z" />
      <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5" />
    </>
  ),
  grid: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </>
  ),
  file: (
    <>
      <path d="M6 2.5h8L19 7.5v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Z" />
      <path d="M14 2.5v5h5M8 13h8M8 17h5" />
    </>
  ),
  chevron: <path d="m9 5 7 7-7 7" />,
  filter: <path d="M3.5 4.5h17l-6.5 8v6l-4 1.8v-7.8Z" />,
  folder: <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h5l2 2.5h8A1.5 1.5 0 0 1 21 9v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18Z" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  code: (
    <>
      <path d="m8 7-5 5 5 5" />
      <path d="m16 7 5 5-5 5" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M19 14v5a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V7a1.5 1.5 0 0 1 1.5-1.5H10" />
    </>
  ),
  left: <path d="m14.5 5-7 7 7 7" />,
  right: <path d="m9.5 5 7 7-7 7" />,
  play: <path d="M8 5.5v13l11-6.5Z" />,
  pause: (
    <>
      <path d="M8 5v14" />
      <path d="M16 5v14" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11.5" height="11.5" rx="2" />
      <path d="M5.5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5v1" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.3 2.2h4.6c.2-.8.6-1.6 1.3-2.2A6 6 0 0 0 12 3Z" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 7.8v.2" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3.5 22 20H2Z" />
      <path d="M12 10v4.5M12 17.2v.2" />
    </>
  ),
  spark: <path d="M12 2.5 14 9l6.5 2-6.5 2-2 6.5-2-6.5L3.5 11 10 9Z" />,
  python: (
    <>
      <path d="M12 3.5c-3 0-4.5 1-4.5 3.5v2.5H12v1H6.5C4.5 10.5 3.5 12 3.5 14.5s1 4 3 4H9v-3c0-2 1.5-3.5 3.5-3.5h3c2 0 3.5-1.5 3.5-3.5V7c0-2.5-1.5-3.5-4.5-3.5Z" />
      <path d="M12 20.5c3 0 4.5-1 4.5-3.5V14.5H12v-1h5.5c2 0 3-1.5 3-4s-1-4-3-4H15v3c0 2-1.5 3.5-3.5 3.5h-3C6.5 12 5 13.5 5 15.5V17c0 2.5 1.5 3.5 4.5 3.5Z" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
      <path d="M4.5 5.5v13c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-13" />
      <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
    </>
  ),
  rotate: (
    <>
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" />
      <path d="M19.5 3.5V8h-4.5" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 4.5-9 4.5-9-4.5Z" />
      <path d="m3.5 12 8.5 4.25L20.5 12" />
      <path d="m3.5 16.5 8.5 4.25 8.5-4.25" />
    </>
  ),
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={`icon ${className ?? ""}`} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="currentColor" />
      <rect x="7" y="19.5" width="5" height="5.5" rx="1.4" fill="var(--paper)" />
      <rect x="13.5" y="15" width="5" height="10" rx="1.4" fill="var(--paper)" />
      <rect x="20" y="10.5" width="5" height="14.5" rx="1.4" fill="var(--paper)" />
      <path d="M7.5 8.5h9" stroke="var(--paper)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="m14 5.5 3 3-3 3" stroke="var(--paper)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}
