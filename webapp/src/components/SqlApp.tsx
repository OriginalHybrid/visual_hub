import { useEffect } from "react";
import { catalog } from "../content/catalog";
import { lessonNumbers } from "../content/lessons";
import { findSqlLesson, findSqlSection, nextSqlTarget } from "../content/sql";
import type { AppMode, Route } from "../lib/hooks";
import { SearchDialog } from "./SearchDialog";
import { SqlHub } from "./SqlHub";
import { SqlLessonView } from "./SqlLessonView";
import { SqlSidebar } from "./SqlSidebar";

const lessonQuestions = new Set(lessonNumbers);

type SqlRoute = Extract<Route, { kind: "sql" }>;

interface Props {
  route: SqlRoute;
  menuOpen: boolean;
  onCloseMenu: () => void;
  mode: AppMode;
  onMode: (mode: AppMode) => void;
  searchOpen: boolean;
  onCloseSearch: () => void;
  onOpen: (section: string, num: number) => void;
  /** Opens a Coding question when one is picked from the shared finder. */
  onOpenQuestion: (num: number) => void;
}

/** SQL mode, lazy-loaded from the shell together with the SQLZOO content. */
export function SqlApp({
  route,
  menuOpen,
  onCloseMenu,
  mode,
  onMode,
  searchOpen,
  onCloseSearch,
  onOpen,
  onOpenQuestion,
}: Props) {
  const sqlSection = findSqlSection(route.section);
  const sqlLesson = findSqlLesson(route.section, route.num) ?? sqlSection?.lessons[0];

  useEffect(() => {
    document.title = sqlLesson ? `${sqlLesson.title} · SQL · VisualHub` : "SQL · VisualHub";
    window.scrollTo({ top: 0 });
  }, [sqlLesson]);

  return (
    <>
      <div className="workspace">
        <SqlSidebar
          activeSection={sqlSection?.slug ?? route.section}
          activeNum={sqlLesson?.num}
          onOpen={onOpen}
          open={menuOpen}
          onClose={onCloseMenu}
          mode={mode}
          onMode={onMode}
        />
        {sqlLesson && sqlSection ? (
          <SqlLessonView
            key={sqlLesson.id}
            lesson={sqlLesson}
            section={sqlSection}
            next={nextSqlTarget(sqlLesson)}
            onOpen={onOpen}
          />
        ) : (
          <SqlHub onOpen={onOpen} />
        )}
      </div>
      <SearchDialog
        open={searchOpen}
        questions={catalog}
        lessonQuestions={lessonQuestions}
        onClose={onCloseSearch}
        onOpen={onOpenQuestion}
      />
    </>
  );
}
