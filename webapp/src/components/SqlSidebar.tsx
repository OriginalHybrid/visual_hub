import { useEffect, useMemo, useRef, useState } from "react";
import { sqlLessonCount, sqlSections } from "../content/sql";
import type { AppMode } from "../lib/hooks";
import { Icon } from "./Icon";
import { SdModeSwitch } from "./sd/SdModeSwitch";

interface Props {
  activeSection?: string;
  activeNum?: number;
  onOpen: (section: string, num: number) => void;
  open: boolean;
  onClose: () => void;
  mode: AppMode;
  onMode: (mode: AppMode) => void;
}

export function SqlSidebar({ activeSection, activeNum, onOpen, open, onClose, mode, onMode }: Props) {
  const [filter, setFilter] = useState("");
  const [openSections, setOpenSections] = useState<Set<string>>(
    () => new Set(activeSection ? [activeSection] : sqlSections[0] ? [sqlSections[0].slug] : [])
  );
  const treeRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeSection) return;
    setOpenSections((prev) => {
      if (prev.has(activeSection)) return prev;
      const next = new Set(prev);
      next.add(activeSection);
      return next;
    });
  }, [activeSection]);

  useEffect(() => {
    const el = activeRef.current;
    const tree = treeRef.current;
    if (!el || !tree) return;
    const top = el.offsetTop - 80;
    if (top < tree.scrollTop || el.offsetTop + el.offsetHeight > tree.scrollTop + tree.clientHeight) {
      tree.scrollTo({ top, behavior: "smooth" });
    }
  }, [activeSection, activeNum]);

  const q = filter.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!q) return null;
    return sqlSections.flatMap((s) =>
      s.lessons
        .filter((l) => `${l.num} ${l.title} ${l.prompt} ${l.query}`.toLowerCase().includes(q))
        .map((l) => ({ section: s, lesson: l }))
    );
  }, [q]);

  const toggle = (slug: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  return (
    <>
      <div className={`scrim ${open ? "is-on" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${open ? "is-open" : ""}`} aria-label="SQL query list">
        <SdModeSwitch mode={mode} onMode={onMode} />
        <div className="sidebar__head">
          <h2>SQL</h2>
          <span>{sqlLessonCount}</span>
          <button className="sidebar__close tool-btn tool-btn--icon" onClick={onClose} aria-label="Close query list">
            <Icon name="left" />
          </button>
        </div>

        <div className="sidebar__filters">
          <label className="side-search">
            <Icon name="search" />
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter queries…"
              spellCheck={false}
              aria-label="Filter SQL queries"
            />
            {filter && (
              <button className="side-search__clear" onClick={() => setFilter("")} aria-label="Clear filter">
                ×
              </button>
            )}
          </label>
        </div>

        <div className="tree" ref={treeRef}>
          {matches ? (
            <>
              <p className="tree__note">
                {matches.length} match{matches.length === 1 ? "" : "es"}
              </p>
              {matches.map(({ section, lesson }) => (
                <button
                  key={lesson.id}
                  className={`tree__lesson ${activeSection === section.slug && activeNum === lesson.num ? "is-active" : ""} has-lesson`}
                  onClick={() => onOpen(section.slug, lesson.num)}
                  title={`${lesson.num}. ${lesson.title}`}
                >
                  <span className="tree__dot tree__dot--easy" aria-hidden="true" />
                  <span className="tree__num">{lesson.num}</span>
                  <span className="tree__name">
                    {lesson.title}
                    <span className="sql-row__section">{section.title}</span>
                  </span>
                </button>
              ))}
            </>
          ) : (
            sqlSections.map((section) => {
              const isOpen = openSections.has(section.slug);
              return (
                <div key={section.slug} className={`tree__chapter ${isOpen ? "is-open" : ""}`}>
                  <button className="tree__row" onClick={() => toggle(section.slug)} aria-expanded={isOpen}>
                    <Icon name="chevron" className="tree__caret" />
                    <Icon name="database" className="tree__folder" />
                    <span className="tree__title">{section.title}</span>
                    <span className="tree__count">{section.lessons.length}</span>
                  </button>
                  <div className="tree__fold">
                    <div className="tree__lessons">
                      {section.lessons.map((lesson) => {
                        const active = activeSection === section.slug && activeNum === lesson.num;
                        return (
                          <button
                            key={lesson.id}
                            ref={active ? activeRef : undefined}
                            className={`tree__lesson ${active ? "is-active" : ""} has-lesson`}
                            onClick={() => onOpen(section.slug, lesson.num)}
                            title={`${lesson.num}. ${lesson.title}`}
                          >
                            <span className="tree__num">{lesson.num}</span>
                            <span className="tree__name">{lesson.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="progress-pill">
          <strong>Sections</strong>
          <span className="meter">
            <span style={{ width: `${sqlSections.length ? (sqlSections.filter((s) => s.lessons.length).length / sqlSections.length) * 100 : 0}%` }} />
          </span>
          <span className="progress-pill__count">
            {sqlSections.filter((s) => s.lessons.length).length} / {sqlSections.length}
          </span>
        </div>
      </aside>
    </>
  );
}
