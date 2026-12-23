import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { QuestionMeta } from "../lib/types";
import { Icon } from "./Icon";

/* -------------------------------------------------------------------------- */
/* Generic grouped finder (shared by Coding/SQL questions and System Design)  */
/* -------------------------------------------------------------------------- */

export interface FinderItem {
  /** Stable identity (React key). */
  key: string;
  /** Value handed to `onPick` when the row is chosen. */
  value: string;
  title: string;
  subtitle: string;
  /** Leading tile content (a question number, an icon …). */
  tile: ReactNode;
  /** Extra class on the tile, e.g. `is-lesson` or `finder__tile--sd`. */
  tileClassName?: string;
  /** Inline style on the tile, e.g. identity hue custom properties. */
  tileStyle?: CSSProperties;
  /** Inline content next to the title (difficulty label …). */
  titleExtra?: ReactNode;
  /** Right-hand badge. */
  badge?: ReactNode;
}

export interface FinderSection {
  key: string;
  title: string;
  /** Right-hand text in the section header; defaults to "<n> shown". */
  hint?: string;
  items: FinderItem[];
}

interface FinderShellProps {
  open: boolean;
  ariaLabel: string;
  placeholder: string;
  emptyTitle: string;
  emptyHint: string;
  /** Sections for the current query (called on every render). */
  sectionsFor: (query: string) => FinderSection[];
  onPick: (item: FinderItem) => void;
  onClose: () => void;
  /** Footer text on the right (counts). */
  footerText: string;
}

export function FinderShell({
  open,
  ariaLabel,
  placeholder,
  emptyTitle,
  emptyHint,
  sectionsFor,
  onPick,
  onClose,
  footerText,
}: FinderShellProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const sections = open ? sectionsFor(query) : [];
  const flat: { item: FinderItem; index: number }[] = [];
  for (const section of sections) {
    for (const item of section.items) flat.push({ item, index: flat.length });
  }

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setSelected(0);
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => setSelected(0), [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((s) => Math.min(s + 1, flat.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((s) => Math.max(s - 1, 0));
      } else if (e.key === "Enter" && flat[selected]) {
        e.preventDefault();
        onPick(flat[selected].item);
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, flat.length, selected, onClose, onPick]);

  if (!open) return null;

  const pick = (item: FinderItem) => {
    onPick(item);
    onClose();
  };

  return (
    <div
      className="finder"
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="finder__panel">
        <label className="finder__field">
          <Icon name="search" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            spellCheck={false}
          />
          <kbd>esc</kbd>
        </label>
        <div className="finder__list">
          {sections.map((section) => (
            <div key={section.key} className="finder__group">
              <div className="finder__section">
                <span>{section.title}</span>
                <span>{section.hint ?? `${section.items.length} shown`}</span>
              </div>
              {section.items.map((item) => {
                const index = flat.find((f) => f.item === item)?.index ?? 0;
                const isSelected = index === selected;
                return (
                  <button
                    key={item.key}
                    className={`finder__row ${isSelected ? "is-selected" : ""}`}
                    onMouseEnter={() => setSelected(index)}
                    onClick={() => pick(item)}
                  >
                    <span className={`finder__tile ${item.tileClassName ?? ""}`} style={item.tileStyle}>
                      {item.tile}
                    </span>
                    <span className="finder__text">
                      <span className="finder__title">
                        <b>{item.title}</b>
                        {item.titleExtra}
                      </span>
                      <span className="finder__sub">{item.subtitle}</span>
                    </span>
                    {item.badge}
                    <span className="finder__enter">
                      <kbd>↵</kbd>
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
          {flat.length === 0 && (
            <div className="finder__empty">
              <b>{emptyTitle}</b>
              <span>{emptyHint}</span>
            </div>
          )}
        </div>
        <div className="finder__foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> to move
          </span>
          <span>
            <kbd>↵</kbd> to open
          </span>
          <span className="finder__count">{footerText}</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Coding / SQL adapter: LeetCode question search (unchanged behaviour)       */
/* -------------------------------------------------------------------------- */

interface SearchDialogProps {
  open: boolean;
  questions: QuestionMeta[];
  lessonQuestions: Set<number>;
  onClose: () => void;
  onOpen: (num: number) => void;
}

export function SearchDialog({ open, questions, lessonQuestions, onClose, onOpen }: SearchDialogProps) {
  const sectionsFor = (query: string): FinderSection[] => {
    const q = query.trim().toLowerCase();
    const results = !q
      ? [...questions]
          .sort((a, b) => Number(lessonQuestions.has(b.num)) - Number(lessonQuestions.has(a.num)) || a.num - b.num)
          .slice(0, 12)
      : questions
          .filter((item) => `${item.num} ${item.title} ${item.difficulty}`.toLowerCase().includes(q))
          .slice(0, 40);

    return [
      {
        key: "questions",
        title: query ? "Results" : "Jump back in",
        items: results.map((item) => {
          const hasLesson = lessonQuestions.has(item.num);
          return {
            key: String(item.num),
            value: String(item.num),
            title: item.title,
            subtitle: hasLesson
              ? "Visual walkthrough · Python"
              : item.hasSolution
                ? "Python solution available"
                : "No Python solution in reference repo",
            tile: <span>{item.num}</span>,
            tileClassName: hasLesson ? "is-lesson" : "",
            titleExtra: (
              <small className={`diff-text diff-text--${item.difficulty.toLowerCase()}`}>
                {item.difficulty.toLowerCase()}
              </small>
            ),
            badge:
              hasLesson ? (
                <span className="finder__badge">
                  <Icon name="spark" /> lesson
                </span>
              ) : undefined,
          };
        }),
      },
    ];
  };

  return (
    <FinderShell
      open={open}
      ariaLabel="Search problems"
      placeholder="Search by number, title or difficulty…"
      emptyTitle="No problems match."
      emptyHint="Try a number like 42, or a title like “trapping”."
      sectionsFor={sectionsFor}
      onPick={(item) => onOpen(Number(item.value))}
      onClose={onClose}
      footerText={`${questions.length.toLocaleString()} problems · ${lessonQuestions.size} walkthroughs`}
    />
  );
}
