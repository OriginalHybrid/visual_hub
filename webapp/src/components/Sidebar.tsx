import { useEffect, useMemo, useRef, useState } from "react";
import type { Difficulty, QuestionMeta } from "../lib/types";
import type { AppMode } from "../lib/hooks";
import { companies, miscQuestions } from "../content/companies";
import { Icon } from "./Icon";
import { SdModeSwitch } from "./sd/SdModeSwitch";

interface Props {
  questions: QuestionMeta[];
  activeNum: number;
  onOpen: (num: number) => void;
  done: Set<number>;
  lessonQuestions: Set<number>;
  open: boolean;
  onClose: () => void;
  mode: AppMode;
  onMode: (mode: AppMode) => void;
}

const MISC = "Misc";

const DIFFICULTIES: { id: Difficulty; label: string }[] = [
  { id: "EASY", label: "Easy" },
  { id: "MEDIUM", label: "Medium" },
  { id: "HARD", label: "Hard" },
];

const chapterStart = (num: number) => Math.floor((num - 1) / 100) * 100 + 1;
const chapterLabel = (start: number) => `${start}–${start + 99}`;

export function Sidebar({ questions, activeNum, onOpen, done, lessonQuestions, open, onClose, mode, onMode }: Props) {
  const [query, setQuery] = useState("");
  const [difficulties, setDifficulties] = useState<Set<Difficulty>>(new Set());
  const [companyFilter, setCompanyFilter] = useState<Set<string>>(new Set());
  const [filterOpen, setFilterOpen] = useState(false);
  const [openChapters, setOpenChapters] = useState<Set<number>>(() => new Set([chapterStart(activeNum)]));
  const treeRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);
  const filterBtnRef = useRef<HTMLButtonElement>(null);
  const filterPopRef = useRef<HTMLDivElement>(null);

  const companyIndex = useMemo(() => {
    const map = new Map<number, string[]>();
    for (const company of companies) {
      for (const num of company.questions) {
        const list = map.get(num);
        if (list) list.push(company.name);
        else map.set(num, [company.name]);
      }
    }
    return map;
  }, []);

  const miscSet = useMemo(() => new Set(miscQuestions), []);

  // The data file is ordered by popularity; the filter popover lists them A-Z.
  const sortedCompanies = useMemo(() => [...companies].sort((a, b) => a.name.localeCompare(b.name)), []);

  const activeFilters = difficulties.size + companyFilter.size;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q && !difficulties.size && !companyFilter.size) return null;
    return questions.filter((item) => {
      if (difficulties.size && !difficulties.has(item.difficulty)) return false;
      if (companyFilter.size) {
        const tags = companyIndex.get(item.num) ?? [];
        const inCompany = tags.some((tag) => companyFilter.has(tag));
        const inMisc = companyFilter.has(MISC) && (miscSet.has(item.num) || tags.length === 0);
        if (!inCompany && !inMisc) return false;
      }
      return !q || `${item.num} ${item.title}`.toLowerCase().includes(q);
    });
  }, [questions, query, difficulties, companyFilter, companyIndex, miscSet]);

  useEffect(() => {
    if (!filterOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (filterPopRef.current?.contains(target) || filterBtnRef.current?.contains(target)) return;
      setFilterOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFilterOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [filterOpen]);

  const toggleDifficulty = (value: Difficulty) => {
    setDifficulties((prev) => {
      const next = new Set(prev);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return next.size === DIFFICULTIES.length ? new Set() : next;
    });
  };

  const toggleCompany = (name: string) => {
    setCompanyFilter((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next.size === companies.length + 1 ? new Set() : next;
    });
  };

  useEffect(() => {
    setOpenChapters((prev) => {
      const chapter = chapterStart(activeNum);
      if (prev.has(chapter)) return prev;
      const next = new Set(prev);
      next.add(chapter);
      return next;
    });
  }, [activeNum]);

  useEffect(() => {
    const el = activeRef.current;
    const tree = treeRef.current;
    if (!el || !tree) return;
    const top = el.offsetTop - 80;
    if (top < tree.scrollTop || el.offsetTop + el.offsetHeight > tree.scrollTop + tree.clientHeight) {
      tree.scrollTo({ top, behavior: "smooth" });
    }
  }, [activeNum]);

  const toggleChapter = (start: number) => {
    setOpenChapters((prev) => {
      const next = new Set(prev);
      if (next.has(start)) next.delete(start);
      else next.add(start);
      return next;
    });
  };

  const chapters: { start: number; items: QuestionMeta[] }[] = [];
  for (const item of questions) {
    const start = chapterStart(item.num);
    const last = chapters[chapters.length - 1];
    if (last && last.start === start) last.items.push(item);
    else chapters.push({ start, items: [item] });
  }

  const lessonDone = [...done].filter((n) => lessonQuestions.has(n)).length;

  return (
    <>
      <div className={`scrim ${open ? "is-on" : ""}`} onClick={onClose} />
      <aside className={`sidebar ${open ? "is-open" : ""}`} aria-label="Problem list">
        <SdModeSwitch mode={mode} onMode={onMode} />
        <div className="sidebar__head">
          <h2>Problems</h2>
          <span>{questions.length.toLocaleString()}</span>
          <button className="sidebar__close tool-btn tool-btn--icon" onClick={onClose} aria-label="Close problem list">
            <Icon name="left" />
          </button>
        </div>

        <div className="sidebar__filters">
          <div className="side-search-row">
            <label className="side-search">
              <Icon name="search" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter problems…"
                spellCheck={false}
                aria-label="Filter problems"
              />
              {query && (
                <button className="side-search__clear" onClick={() => setQuery("")} aria-label="Clear filter">
                  ×
                </button>
              )}
            </label>
            <button
              ref={filterBtnRef}
              type="button"
              className={`filter-btn ${filterOpen ? "is-open" : ""} ${activeFilters ? "is-active" : ""}`}
              onClick={() => setFilterOpen((open) => !open)}
              aria-label="Filter problems"
              aria-expanded={filterOpen}
            >
              <Icon name="filter" />
              {activeFilters ? <span className="filter-btn__dot" aria-hidden="true" /> : null}
            </button>
          </div>

          {filterOpen && (
            <div className="filter-pop" ref={filterPopRef} role="group" aria-label="Problem filters">
              <div className="filter-pop__group">
                <div className="filter-pop__head">
                  <span>Difficulty</span>
                  {difficulties.size ? (
                    <button type="button" className="filter-pop__clear" onClick={() => setDifficulties(new Set())}>
                      Clear
                    </button>
                  ) : null}
                </div>
                <label className="filter-opt">
                  <input type="checkbox" checked={!difficulties.size} onChange={() => setDifficulties(new Set())} />
                  <span>All</span>
                  <span className="filter-opt__count">{questions.length}</span>
                </label>
                {DIFFICULTIES.map((d) => (
                  <label className="filter-opt" key={d.id}>
                    <input
                      type="checkbox"
                      checked={difficulties.has(d.id)}
                      onChange={() => toggleDifficulty(d.id)}
                    />
                    <span>{d.label}</span>
                    <span className="filter-opt__count">
                      {questions.filter((item) => item.difficulty === d.id).length}
                    </span>
                  </label>
                ))}
              </div>

              <div className="filter-pop__group">
                <div className="filter-pop__head">
                  <span>Companies</span>
                  {companyFilter.size ? (
                    <button type="button" className="filter-pop__clear" onClick={() => setCompanyFilter(new Set())}>
                      Clear
                    </button>
                  ) : null}
                </div>
                <label className="filter-opt">
                  <input type="checkbox" checked={!companyFilter.size} onChange={() => setCompanyFilter(new Set())} />
                  <span>All</span>
                  <span className="filter-opt__count">{questions.length}</span>
                </label>
                <label className="filter-opt">
                  <input type="checkbox" checked={companyFilter.has(MISC)} onChange={() => toggleCompany(MISC)} />
                  <span>Misc</span>
                  <span className="filter-opt__count">{miscQuestions.length}</span>
                </label>
                {sortedCompanies.map((c) => (
                  <label className="filter-opt" key={c.name}>
                    <input
                      type="checkbox"
                      checked={companyFilter.has(c.name)}
                      onChange={() => toggleCompany(c.name)}
                    />
                    <span>{c.name}</span>
                    <span className="filter-opt__count">{c.questions.length}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="tree" ref={treeRef}>
          {filtered ? (
            <>
              <p className="tree__note">
                {filtered.length} match{filtered.length === 1 ? "" : "es"}
                {filtered.length > 160 ? " · showing first 160" : ""}
              </p>
              {filtered.slice(0, 160).map((item) => (
                <QuestionRow
                  key={item.num}
                  item={item}
                  active={item.num === activeNum}
                  hasLesson={lessonQuestions.has(item.num)}
                  done={done.has(item.num)}
                  onOpen={onOpen}
                  rowRef={item.num === activeNum ? activeRef : undefined}
                />
              ))}
            </>
          ) : (
            chapters.map(({ start, items }) => {
              const isOpen = openChapters.has(start);
              const lessonsHere = items.filter((i) => lessonQuestions.has(i.num)).length;
              return (
                <div key={start} className={`tree__chapter ${isOpen ? "is-open" : ""}`}>
                  <button className="tree__row" onClick={() => toggleChapter(start)} aria-expanded={isOpen}>
                    <Icon name="chevron" className="tree__caret" />
                    <Icon name="folder" className="tree__folder" />
                    <span className="tree__title">{chapterLabel(start)}</span>
                    <span className="tree__count">{lessonsHere ? `${lessonsHere}/${items.length}` : items.length}</span>
                  </button>
                  <div className="tree__fold">
                    <div className="tree__lessons">
                      {items.map((item) => (
                        <QuestionRow
                          key={item.num}
                          item={item}
                          active={item.num === activeNum}
                          hasLesson={lessonQuestions.has(item.num)}
                          done={done.has(item.num)}
                          onOpen={onOpen}
                          rowRef={item.num === activeNum ? activeRef : undefined}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="progress-pill">
          <strong>Progress</strong>
          <span className="meter">
            <span style={{ width: `${lessonQuestions.size ? Math.min(100, (lessonDone / lessonQuestions.size) * 100) : 0}%` }} />
          </span>
          <span className="progress-pill__count">
            {lessonDone} / {lessonQuestions.size}
          </span>
        </div>
      </aside>
    </>
  );
}

function QuestionRow({
  item,
  active,
  hasLesson,
  done,
  onOpen,
  rowRef,
}: {
  item: QuestionMeta;
  active: boolean;
  hasLesson: boolean;
  done: boolean;
  onOpen: (num: number) => void;
  rowRef?: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={rowRef}
      className={`tree__lesson ${active ? "is-active" : ""} ${hasLesson ? "has-lesson" : ""}`}
      onClick={() => onOpen(item.num)}
      title={`${item.num}. ${item.title}`}
    >
      <span className={`tree__dot tree__dot--${item.difficulty.toLowerCase()}`} aria-hidden="true" />
      <span className="tree__num">{item.num}</span>
      <span className="tree__name">{item.title}</span>
      {done ? (
        <Icon name="check" className="tree__check" />
      ) : hasLesson ? (
        <span className="tree__lesson-mark" title="Visual walkthrough available" />
      ) : null}
    </button>
  );
}
