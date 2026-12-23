import { useEffect, useRef, useState } from "react";
import { BrandMark, Icon } from "./Icon";
import { accents, type Accent, type AppMode, type Theme } from "../lib/hooks";
import { SD_REPO_URL } from "../lib/sd-constants";

interface Props {
  theme: Theme;
  onToggleTheme: () => void;
  accent: Accent;
  onAccent: (accent: Accent) => void;
  onSearch: () => void;
  onMenu: () => void;
  mode: AppMode;
  onMode: (mode: AppMode) => void;
  /** Warm the target mode's chunk on hover/focus. */
  onPreload?: (mode: AppMode) => void;
}

/** Top bar: brand, mode nav, global search, accent and theme controls. */
export function TopBar({ theme, onToggleTheme, accent, onAccent, onSearch, onMenu, mode, onMode, onPreload }: Props) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pickerOpen) return;
    const onDown = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) setPickerOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPickerOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pickerOpen]);

  const menuLabel =
    mode === "learn" ? "Open problem list" : mode === "sql" ? "Open query list" : "Open System Design list";
  const homeHref = "#/";
  const repoHref =
    mode === "sql"
      ? "https://github.com/ritakalach/sqlzoo-solutions"
      : mode === "sd"
        ? SD_REPO_URL
        : "https://github.com/kamyu104/LeetCode-Solutions";
  const repoLabel = mode === "sd" ? "System Design Explainer repository (MIT)" : "Reference solutions repository";

  return (
    <header className="topbar">
      {mode !== "home" && (
        <button className="topbar__menu tool-btn tool-btn--icon" onClick={onMenu} aria-label={menuLabel}>
          <Icon name="menu" />
        </button>
      )}
      <a className="brand" href={homeHref} aria-label="VisualHub home">
        <BrandMark className="brand__mark" />
        <span className="brand__name">
          Visual<span className="brand__accent">Hub</span>
        </span>
      </a>

      <nav className="nav" aria-label="Primary">
        <button
          className={`nav__item ${mode === "learn" ? "is-active" : ""}`}
          type="button"
          onClick={() => onMode("learn")}
          onPointerEnter={() => onPreload?.("learn")}
          onFocus={() => onPreload?.("learn")}
          aria-current={mode === "learn" ? "page" : undefined}
        >
          <Icon name="book" />
          <span>Coding</span>
        </button>
        <button
          className={`nav__item ${mode === "sql" ? "is-active" : ""}`}
          type="button"
          onClick={() => onMode("sql")}
          onPointerEnter={() => onPreload?.("sql")}
          onFocus={() => onPreload?.("sql")}
          aria-current={mode === "sql" ? "page" : undefined}
        >
          <Icon name="database" />
          <span>SQL</span>
        </button>
        <button
          className={`nav__item ${mode === "sd" ? "is-active" : ""}`}
          type="button"
          onClick={() => onMode("sd")}
          onPointerEnter={() => onPreload?.("sd")}
          onFocus={() => onPreload?.("sd")}
          aria-current={mode === "sd" ? "page" : undefined}
        >
          <Icon name="layers" />
          <span>System Design</span>
        </button>
      </nav>

      <div className="topbar__tools">
        {mode === "sql" ? (
          <a
            className="search"
            href="https://sqlzoo.net/wiki/SQL_Tutorial"
            target="_blank"
            rel="noreferrer"
            title="Open the SQL tutorial"
          >
            <Icon name="search" />
            <span className="search__hint">SQL tutorial</span>
            <Icon name="external" />
          </a>
        ) : mode === "sd" ? (
          <button className="search" onClick={onSearch} aria-haspopup="dialog" aria-keyshortcuts="Control+K">
            <Icon name="search" />
            <span className="search__hint">Search systems, components, concepts…</span>
            <kbd>Ctrl K</kbd>
          </button>
        ) : mode === "learn" ? (
          <button className="search" onClick={onSearch} aria-haspopup="dialog" aria-keyshortcuts="Control+K">
            <Icon name="search" />
            <span className="search__hint">Search problems...</span>
            <kbd>Ctrl K</kbd>
          </button>
        ) : null}
        {mode === "learn" && (
          <span className="tool-btn tool-btn--lang" title="Lessons target Python first">
            <Icon name="python" />
            <span>Python</span>
          </span>
        )}
        {mode === "sql" && (
          <span className="tool-btn tool-btn--lang" title="Queries shown in MySQL-compatible SQL">
            <Icon name="database" />
            <span>SQL</span>
          </span>
        )}
        <div className="accent-picker" ref={pickerRef}>
          <button
            className="tool-btn tool-btn--icon"
            onClick={() => setPickerOpen((v) => !v)}
            aria-label="Change accent color"
            aria-expanded={pickerOpen}
            aria-haspopup="true"
          >
            <span className="accent-dot" aria-hidden="true" />
          </button>
          {pickerOpen && (
            <div className="accent-pop" role="group" aria-label="Accent color">
              {accents.map((a) => (
                <button
                  key={a.id}
                  className={`accent-swatch ${accent === a.id ? "is-on" : ""}`}
                  style={{ background: a.swatch }}
                  onClick={() => {
                    onAccent(a.id);
                    setPickerOpen(false);
                  }}
                  title={a.label}
                  aria-label={a.label}
                  aria-pressed={accent === a.id}
                />
              ))}
            </div>
          )}
        </div>
        <button className="tool-btn tool-btn--icon" onClick={onToggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}>
          <Icon name={theme === "light" ? "moon" : "sun"} />
        </button>
        <a
          className="tool-btn tool-btn--icon tool-btn--ghost"
          href={repoHref}
          target="_blank"
          rel="noreferrer"
          aria-label={repoLabel}
          title={repoLabel}
        >
          <Icon name="external" />
        </a>
      </div>
    </header>
  );
}
