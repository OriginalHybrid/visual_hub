import { useEffect, useMemo, useState } from "react";
import { catalog } from "../content/catalog";
import { lessonNumbers, loadLesson } from "../content/lessons";
import type { AppMode, Route } from "../lib/hooks";
import { loadDone, saveDone } from "../lib/progress";
import type { Lesson } from "../lib/types";
import { ComingSoonView } from "./ComingSoonView";
import { LessonView } from "./LessonView";
import { SearchDialog } from "./SearchDialog";
import { Sidebar } from "./Sidebar";

const lessonQuestions = new Set(lessonNumbers);

type LearnRoute = Extract<Route, { kind: "learn" }>;

interface Props {
  route: LearnRoute;
  menuOpen: boolean;
  onCloseMenu: () => void;
  mode: AppMode;
  onMode: (mode: AppMode) => void;
  searchOpen: boolean;
  onCloseSearch: () => void;
  onOpen: (num: number) => void;
}

/**
 * Coding mode, lazy-loaded from the shell. Pulls in the question catalogue,
 * lesson loader map and the lesson/stage widgets, none of which the home page
 * or System Design needs.
 */
export function LearnApp({ route, menuOpen, onCloseMenu, mode, onMode, searchOpen, onCloseSearch, onOpen }: Props) {
  const meta = useMemo(() => catalog.find((q) => q.num === route.num) ?? catalog[0], [route.num]);
  const [done, setDone] = useState<number[]>(loadDone);
  const [lesson, setLesson] = useState<Lesson | undefined>(undefined);
  const doneSet = useMemo(() => new Set(done), [done]);

  // Load the lesson for the current question on demand.
  useEffect(() => {
    let alive = true;
    setLesson(undefined);
    if (!meta) return;
    loadLesson(meta.num).then((loaded) => {
      if (alive) setLesson(loaded);
    });
    return () => {
      alive = false;
    };
  }, [meta]);

  useEffect(() => {
    if (!meta) return;
    document.title = `${meta.num}. ${meta.title} · VisualHub`;
    window.scrollTo({ top: 0 });
  }, [meta]);

  const markDone = (num: number) => {
    setDone((prev) => {
      if (prev.includes(num)) return prev;
      const next = [...prev, num];
      saveDone(next);
      return next;
    });
  };

  if (!meta) return null;

  return (
    <>
      <div className="workspace">
        <Sidebar
          questions={catalog}
          activeNum={meta.num}
          onOpen={onOpen}
          done={doneSet}
          lessonQuestions={lessonQuestions}
          open={menuOpen}
          onClose={onCloseMenu}
          mode={mode}
          onMode={onMode}
        />
        {lesson ? (
          <LessonView key={meta.num} meta={meta} lesson={lesson} done={doneSet.has(meta.num)} onDone={markDone} />
        ) : lessonQuestions.has(meta.num) ? (
          <section className="lesson">
            <div className="card soon-loading">
              <span className="skeleton" /> Loading lesson…
            </div>
          </section>
        ) : (
          <ComingSoonView meta={meta} onOpen={onOpen} />
        )}
      </div>
      <SearchDialog
        open={searchOpen}
        questions={catalog}
        lessonQuestions={lessonQuestions}
        onClose={onCloseSearch}
        onOpen={onOpen}
      />
    </>
  );
}
