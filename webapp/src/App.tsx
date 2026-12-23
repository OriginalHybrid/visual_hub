import { lazy, Suspense, useEffect, useState } from "react";
import { useAccent, useHashRoute, useTheme, type AppMode } from "./lib/hooks";
import type { SdRoute } from "./lib/sd-url";
import { TopBar } from "./components/TopBar";
import { HomeView } from "./components/HomeView";

/**
 * Every mode is its own lazy chunk so the home page (and System Design) never
 * download the Coding catalogue, lesson widgets or SQL content up front.
 */
const loadSdApp = () => import("./components/sd/SdApp");
const loadLearnApp = () => import("./components/LearnApp").then((module) => ({ default: module.LearnApp }));
const loadSqlApp = () => import("./components/SqlApp").then((module) => ({ default: module.SqlApp }));

const SdApp = lazy(loadSdApp);
const LearnApp = lazy(loadLearnApp);
const SqlApp = lazy(loadSqlApp);

export default function App() {
  const [route, navigate, replace] = useHashRoute(1);
  const [lastLearn, setLastLearn] = useState(1);
  const [lastSd, setLastSd] = useState<SdRoute | null>(null);
  const [theme, toggleTheme] = useTheme();
  const [accent, setAccent] = useAccent();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const mode: AppMode =
    route.kind === "home" ? "home" : route.kind === "sd" ? "sd" : route.kind === "sql" ? "sql" : "learn";

  useEffect(() => {
    if (route.kind === "learn") setLastLearn(route.num);
  }, [route]);

  useEffect(() => {
    if (route.kind === "sd") setLastSd(route);
  }, [route]);

  // The home page has no sidebar; drop any open drawer when landing on it.
  useEffect(() => {
    if (route.kind === "home") setMenuOpen(false);
  }, [route]);

  // A finder belongs to one view; close it when the mode changes.
  useEffect(() => {
    setSearchOpen(false);
  }, [route.kind]);

  useEffect(() => {
    if (route.kind !== "home") return;
    document.title = "VisualHub";
    window.scrollTo({ top: 0 });
  }, [route]);

  useEffect(() => {
    if (route.kind === "home") return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [route.kind]);

  const openQuestion = (num: number) => {
    navigate({ kind: "learn", num });
    setMenuOpen(false);
  };

  const openSql = (section: string, num: number) => {
    navigate({ kind: "sql", section, num });
    setMenuOpen(false);
  };

  const switchMode = (next: AppMode) => {
    setSearchOpen(false);
    if (next === "home") navigate({ kind: "home" });
    else if (next === "learn") navigate({ kind: "learn", num: lastLearn });
    else if (next === "sql") navigate({ kind: "sql" });
    else navigate(lastSd ?? { kind: "sd", view: "hub" });
    setMenuOpen(false);
  };

  /** Warm the chunk on hover/focus so the click feels instant. */
  const preloadMode = (target: AppMode) => {
    if (target === "learn") void loadLearnApp();
    else if (target === "sql") void loadSqlApp();
    else if (target === "sd") void loadSdApp();
  };

  return (
    <div className={`app ${menuOpen ? "is-menu-open" : ""}`}>
      <TopBar
        theme={theme}
        onToggleTheme={toggleTheme}
        accent={accent}
        onAccent={setAccent}
        onSearch={() => setSearchOpen(true)}
        onMenu={() => setMenuOpen((v) => !v)}
        mode={mode}
        onMode={switchMode}
        onPreload={preloadMode}
      />

      {route.kind === "home" ? (
        <HomeView learnNum={lastLearn} sdRoute={lastSd} />
      ) : route.kind === "sd" ? (
        <Suspense
          fallback={
            <div className="sd-boot" role="status">
              <span className="skeleton" /> Loading System Design…
            </div>
          }
        >
          <SdApp
            route={route}
            navigate={navigate}
            replace={replace}
            menuOpen={menuOpen}
            onOpenMenu={() => setMenuOpen(true)}
            onCloseMenu={() => setMenuOpen(false)}
            onMode={switchMode}
            searchOpen={searchOpen}
            onCloseSearch={() => setSearchOpen(false)}
          />
        </Suspense>
      ) : route.kind === "sql" ? (
        <Suspense
          fallback={
            <div className="sd-boot" role="status">
              <span className="skeleton" /> Loading SQL…
            </div>
          }
        >
          <SqlApp
            route={route}
            menuOpen={menuOpen}
            onCloseMenu={() => setMenuOpen(false)}
            mode={mode}
            onMode={switchMode}
            searchOpen={searchOpen}
            onCloseSearch={() => setSearchOpen(false)}
            onOpen={openSql}
            onOpenQuestion={openQuestion}
          />
        </Suspense>
      ) : (
        <Suspense
          fallback={
            <div className="sd-boot" role="status">
              <span className="skeleton" /> Loading Coding…
            </div>
          }
        >
          <LearnApp
            route={route}
            menuOpen={menuOpen}
            onCloseMenu={() => setMenuOpen(false)}
            mode={mode}
            onMode={switchMode}
            searchOpen={searchOpen}
            onCloseSearch={() => setSearchOpen(false)}
            onOpen={openQuestion}
          />
        </Suspense>
      )}
    </div>
  );
}
