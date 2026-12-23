# VisualHub

VisualHub is a local-first visual learning app for **algorithms**, **SQL** and **system design**. Every mode is a
step-by-step explainer: a concrete example is traced while the relevant code line, diagram or architecture stays in
sync. It runs entirely in the browser, with no backend and no account.

The app opens on a home page with one card per mode. Deep links work for every view, and progress plus theme
preferences are stored in `localStorage`.

---

## Content at a glance

| Mode | What it covers | Content |
| --- | --- | --- |
| **Coding** | Algorithm problems with Python solutions and hand-authored walkthroughs | 1,825 catalog questions · 1,812 served Python solutions · 1,838 lesson files · 5,315 approaches · 43,371 traced steps |
| **SQL** | Query-by-query tracing against sample data | 14 sections · 158 traced lessons |
| **System Design** | Interactive architectures, catalogues and LLDs | 64 designs · 36 component kinds · 27 concepts · 10 low-level designs · 147 walkthrough flows · 7 interactive concept visuals |

System Design is split into five system categories (Media & Social, Mobility & Logistics, Commerce & Fintech,
Bookings & Marketplaces, Building Blocks), 12 component categories and 5 concept families. The catalogue also
includes 20 agentic/GenAI and harness-engineering blueprints.

---

## Modes

### Home (`#/`)

Three cards describing each mode, plus the System Design feature set. The search control is intentionally absent
here; the VisualHub logo always returns home.

### Coding (`#/q/<num>`)

- The full question catalogue with a filterable sidebar (text, difficulty, companies).
- A lesson stage: animated widget, step list and explanation.
- Pseudocode and Python panels with the active line highlighted.
- Complexity badges, a Python solution for 1,812 questions and a "done" progress marker.
- Questions without a lesson still show their solution, complexity and a source link.

### SQL (`#/sql`, `#/sql/<section>`, `#/sql/<section>/<n>`)

- 14 sections of queries, each traced clause by clause.
- Result tables with per-row keep/drop states, clause pipelines and two-table join diagrams.
- A "next query" link across section boundaries.
- Every step's table is checked against what its query really returns on the sample data.

### System Design (`#/sd…`)

- **Hub**: filterable catalogue (text, category, difficulty, concept), a 5-box sketch per design, a guide rail
  with stats, protocol legend and source attribution.
- **System workspace**: React Flow architecture diagram with precomputed layouts, cloud-provider switching
  (Generic / AWS / GCP / Azure / Open source), node details, write-up tabs (Overview, APIs, Capacity, Data, Flows,
  Reliability), a step-through flow player with a numbered hop trail, focus mode and a tier-list alternative.
- **Components**: index grouped by the 12 categories, with per-provider defaults and full detail pages.
- **Concepts**: 27 concepts in 5 families, with mini-architecture walkthroughs and 7 interactive toys.
- **LLD designs**: 10 object-oriented designs (ATM, parking lot, vending machine, elevator, library, chess, ludo,
  blackjack, jigsaw puzzle, movie ticket booking) with entities, state machines, sequences, patterns, concurrency
  notes and Python sketches.

### Search

`Ctrl+K` / `Cmd+K` opens the finder in Coding and System Design. System Design search covers systems, components,
concepts, LLD designs and cloud service names (for example "dynamodb" or "kafka"). In SQL mode the top bar links to
the tutorial instead. Search is closed on the home page by design.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite 6 |
| Styling | Hand-written CSS with design tokens (`global.css`, `system-design.css`) |
| Routing | Small custom hash router (`lib/hooks.ts`, `lib/sd-url.ts`) |
| Diagrams | `@xyflow/react` (React Flow) in the System Design mode only |
| Icons | `lucide-react` inside System Design; custom SVG `Icon` elsewhere |
| Layout at build time | `elkjs` (never shipped to the browser) |
| Content validation | `zod` in Node scripts (never shipped to the browser) |
| Storage | `localStorage` only |

No server, database, authentication or network calls are required at runtime.

---

## Quick start

### Requirements

- Node.js 20 or newer (24 is what the project is developed on)
- npm 10+

### Run

From the repository root:

```bash
./run_visualhub.sh              # dev server, installs dependencies if needed
./run_visualhub.sh build        # production build
./run_visualhub.sh preview      # serve dist
./run_visualhub.sh check        # run every content validator
./run_visualhub.sh --stop       # stop the server started by the script
```

On Windows PowerShell use the same modes with the PowerShell runner:

```powershell
.\run_visualhub.ps1
.\run_visualhub.ps1 build
.\run_visualhub.ps1 --stop
```

The `.sh` runner needs Git Bash or WSL on Windows.

### Manual

```bash
cd webapp
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build
npm run preview    # serve dist
```

If port 5173 is busy, Vite picks the next free port (or pass `--port`).

---

## Routes and deep links

| Hash | View |
| --- | --- |
| `#/` | Home |
| `#/q/<num>` | Coding question |
| `#/sql` | SQL section index |
| `#/sql/<section>` | First query of a section |
| `#/sql/<section>/<n>` | A specific query |
| `#/sd` | System Design hub (`cat`, `level`, `concept`, `q`) |
| `#/sd/systems/<slug>` | System workspace (`cloud`, `tab`, `flow`, `step`, `node`) |
| `#/sd/components` · `#/sd/components/<id>` | Component catalogue and detail |
| `#/sd/concepts` · `#/sd/concepts/<slug>` | Concept catalogue and detail (`flow`, `step`) |
| `#/sd/lld` · `#/sd/lld/<slug>` | LLD catalogue and detail |

Unknown hashes fall back to the home page or Coding. Unknown system/component/concept/LLD slugs show an inline
not-found card with links to the relevant index; the URL is kept so it can be corrected.

---

## Keyboard and accessibility

- `Ctrl+K` / `Cmd+K`: open the finder (not on home).
- Finder: `↑` / `↓` to move, `Enter` to open, `Esc` to close.
- System Design walkthrough: `←` / `→` step, `Space` or `K` play/pause, `R` restart, `Esc` closes the node panel,
  then the flow, then focus mode.
- Tabs: arrow keys, `Home` and `End` with a roving tab index.
- The node panel traps focus, closes with `Esc`, and restores focus to its trigger.
- The tier list is the keyboard-accessible alternative to the canvas; a components-list toggle exists on wide screens.
- Motion respects `prefers-reduced-motion` (packets and dash animation are disabled).
- Identity is never colour-only: hues are paired with labels, icons or patterns.

---

## Theme and persistence

- Light and dark themes, six accent colours (Indigo, Blue, Green, Amber, Rose, Violet).
- Yellow/Amber is the default accent.
- System Design identity hues are independent of the accent so diagrams stay legible.

| Key | Contents |
| --- | --- |
| `visualhub:theme` | `light` or `dark` |
| `visualhub:accent` | Accent id |
| `visualhub:sd-visited` | System slugs opened in this browser |
| `visualleet:done` | Completed Coding question numbers |

Clearing site data resets everything.

---

## Project layout

```text
visual-leet/
├─ QUESTIONS.md                     Question catalogue source
├─ solutions/                       Python solutions used by the Coding mode (MIT)
│  ├─ *.py                          3,732 files; the 1,812 matching QUESTIONS.md are served
│  ├─ LICENSE.md
│  └─ README.md
├─ tools/
│  ├─ build-content.mjs             QUESTIONS.md + solutions → catalog.ts + public/solutions
│  ├─ build-companies.mjs           Company tags from an external repository
│  ├─ build-system-design.mjs       SD catalogue metadata + ELK layouts + system loader map
│  ├─ validate-lessons.mjs          Lesson schema, line sync, pointer bounds, slugs
│  ├─ check-widget-indices.mjs      Fast widget-index sweep
│  ├─ validate-sql.mjs              Every SQL step's table vs its real query output
│  └─ validate-system-design.mjs    SD schemas, cross-references and generated-file freshness
├─ run_visualhub.sh                 Bash runner (dev/build/preview/check/--stop)
├─ run_visualhub.ps1                PowerShell runner
└─ webapp/
   ├─ index.html
   ├─ package.json
   ├─ vite.config.ts
   ├─ public/solutions/             Generated: one .py per served question
   └─ src/
      ├─ App.tsx                   Shell: router, top bar, home, lazy mode boundaries
      ├─ main.tsx
      ├─ components/
      │  ├─ HomeView.tsx
      │  ├─ LearnApp.tsx           Lazy Coding mode
      │  ├─ SqlApp.tsx             Lazy SQL mode
      │  ├─ Sidebar.tsx · SqlSidebar.tsx
      │  ├─ LessonView.tsx · SqlLessonView.tsx
      │  ├─ Stage.tsx · Panels.tsx · Controls.tsx · SearchDialog.tsx
      │  ├─ Icon.tsx
      │  └─ sd/                    Lazy System Design mode
      │     ├─ SdApp.tsx           SD shell + route-level split
      │     ├─ SdHub.tsx · SdSidebar.tsx · SdSearch.tsx
      │     ├─ SdSystemView.tsx    Workspace, flow player, URL state
      │     ├─ SdDiagram.tsx      React Flow canvas (own chunk)
      │     ├─ SdNode.tsx · SdTierBand.tsx · SdPacketEdge.tsx
      │     ├─ SdPanels.tsx · SdTabs.tsx · SdFlowPlayer.tsx
      │     ├─ SdComponentsView.tsx · SdConceptsView.tsx · SdLldView.tsx
      │     ├─ SdNodePanel.tsx · SdTierList.tsx · SdProviderSwitch.tsx
      │     ├─ SdModeSwitch.tsx · SdDiagramLazy.tsx · useMediaQuery.ts
      │     └─ concept-visuals/    Seven interactive toys + shared helpers
      ├─ content/
      │  ├─ catalog.ts            Generated: 1,825 questions
      │  ├─ companies.ts          Generated: company tags
      │  ├─ lessons/              One Lesson per file + AUTHORING.md (auto-discovered)
      │  ├─ sql/                  One SqlSection per file, sample data and helpers
      │  └─ system-design/        HLD/LLD/concept/component content
      │     ├─ systems/          64 system designs + index.ts
      │     ├─ lld/              10 low-level designs + index.ts
      │     ├─ components.ts · concepts.ts · conceptDiagrams.ts · providers.ts
      │     ├─ index.ts          App accessors
      │     ├─ layouts.ts        Lazy layout accessors
      │     ├─ generated/        catalog.ts · layouts.ts · system-loaders.ts (DO NOT EDIT)
      │     ├─ LICENSE          Upstream MIT notice
      │     └─ README.md         Provenance and porting notes
      ├─ lib/
      │  ├─ hooks.ts              Hash router, theme, accent, AppMode
      │  ├─ types.ts · sql-types.ts
      │  ├─ progress.ts           Coding progress storage
      │  ├─ sd-*.ts               SD URL, types, constants, resolve, transform,
      │  │                       protocols, flow highlight, search, progress
      │  └─ RichText.tsx
      └─ styles/
         ├─ global.css
         └─ system-design.css     SD-only tokens and styles (lazy)
```

`.analysis/` holds local reference material and is not part of the build.

---

## Content pipeline

### Coding

`QUESTIONS.md` is the catalogue source. `solutions/*.py` supplies the Python solution text.

```bash
node tools/build-content.mjs
```

This rewrites `webapp/src/content/catalog.ts` and `webapp/public/solutions/`. Company tags come from a separate
repository:

```bash
git clone --depth 1 https://github.com/liquidslr/leetcode-company-wise-problems.git <dir>
node tools/build-companies.mjs <dir>
```

Lessons are auto-discovered: any `webapp/src/content/lessons/NNNN-slug.ts` exporting a `Lesson` appears without a
registry. See [`AUTHORING.md`](webapp/src/content/lessons/AUTHORING.md).

### SQL

Sections live in `webapp/src/content/sql/NN-section.ts`. Each lesson carries the query, prompt, traced steps and
final result; each step can name a clause, a highlighted code line and a `check` query. `data.ts` holds the sample
databases and `helpers.ts` the table/pipeline/join-diagram builders.

### System Design

```bash
node tools/build-system-design.mjs     # after any content change
node tools/validate-system-design.mjs   # schemas, cross-refs, freshness
```

The generator writes:

- `generated/catalog.ts` — hub/sidebar/search metadata, card sketches, usage maps
- `generated/layouts.ts` — precomputed ELK positions and tier bands for every system and concept diagram
- `generated/system-loaders.ts` — the lazy loader map (so adding a system needs no dev-server restart)

Content stays the single source of truth. The generator and validator run the real Zod schemas in Node; the browser
only ever imports types.

---

## Adding content

### A System Design system

1. Create `webapp/src/content/system-design/systems/<slug>.ts` exporting a `SystemDesignInput`.
2. Import it in `systems/index.ts` and add it to `systemInputs`.
3. Run `node tools/build-system-design.mjs` and `node tools/validate-system-design.mjs`.

The hub, sidebar, search, layout, sketch and component usage maps update automatically.

### An LLD design

1. Create `webapp/src/content/system-design/lld/<slug>.ts` exporting an `LldInput` (entities, optional state
   machine, sequences, patterns, concurrency, Python snippets).
2. Import it in `lld/index.ts`.
3. Bump `SD_LLD_COUNT` in `webapp/src/lib/sd-constants.ts` (the validator checks it matches the content).
4. Run the validator.

### A concept visual

1. Add an id to `conceptVisuals` in `sd-constants.ts`.
2. Add the toy under `components/sd/concept-visuals/` and register it in `index.tsx`.
3. Reference it from a concept's `visual` field.

### A SQL section

Add a `SqlSection` file under `content/sql/`, then run `node tools/validate-sql.mjs`. Every table widget's rows must
equal what its `check` query returns.

---

## Validation and release checks

```bash
node tools/validate-lessons.mjs        # 1,838 lessons, schema + line refs + pointers
node tools/check-widget-indices.mjs    # fast widget-index sweep
node tools/validate-sql.mjs           # 158 SQL lessons, 302 step checks
node tools/validate-system-design.mjs  # 64 systems, 10 LLDs, generated files fresh
cd webapp && npm run build            # tsc -b + Vite production build
npm audit --omit=dev                 # dependency audit
```

The canonical production smoke test is to serve `webapp/dist` with `npm run preview` and check home, Coding, SQL
and System Design (plus a system, an LLD and the finder) in a browser. There is no unit-test runner in the project;
the validators and the browser smoke test are the release gates.

Known non-blocking warnings: Vite's >500 kB chunk warning, and 9 pre-existing lesson filename/slug mismatches.

---

## Performance architecture

The app is split so a mode only downloads what it needs:

- Home loads the shell only.
- Coding, SQL and System Design are separate lazy chunks.
- Inside System Design, the workspace, component/concept/LLD views, concept toys, the finder and the React Flow
  diagram are loaded per route; the diagram is its own chunk.
- Mode chunks are preloaded on hover/focus of their nav button.
- ELK layouts are precomputed; no layout engine ships to the browser.
- The SD search index is built only when the finder first opens.

Approximate gzip sizes from the current build: entry ~75 KB, System Design hub ~84 KB, diagram ~75 KB. These move as
content grows.

---

## Deployment

```bash
cd webapp
npm run build
```

Upload `webapp/dist/` to any static host (or serve it with `npm run preview`). Routing is hash-based, so no server
rewrites are needed. If you host under a subpath, set `base` in `webapp/vite.config.ts`; every route still works
because only the fragment changes. There is no backend to deploy.

### Vercel

The repo ships [`vercel.json`](vercel.json), which builds the app inside `webapp/` and publishes `webapp/dist`:

1. Push the repo to GitHub.
2. In Vercel choose **Add New → Project** and import the repository.
3. Keep **Root Directory** at the repo root (the config already `cd`s into `webapp`), then **Deploy**.
4. Every push to `main` redeploys; pull requests get preview URLs.

Or with the CLI from `webapp/` (Vercel detects Vite there):

```bash
cd webapp
npx vercel          # preview deployment
npx vercel --prod   # production deployment
```

No environment variables, database or rewrites are required. Use Node 20+ (the Vercel default is fine).

---

## Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| A newly added System Design system shows “not found” | The loader map is stale. Run `node tools/build-system-design.mjs`, then reload. It should no longer require a dev-server restart. |
| Port already in use | Vite picks the next port; or pass `--port 5180`. |
| `run_visualhub.ps1` is blocked | `powershell -ExecutionPolicy Bypass -File .\run_visualhub.ps1` |
| `run_visualhub.sh` won't run on Windows | Use Git Bash/WSL, or use the `.ps1` runner. |
| `--stop` says no server | The server was not started by the runner, or it already stopped. `.visualhub-run.pid` is removed on stop. |
| Blank page after deploy | Assets 404: check `base` and that `dist/assets` was uploaded. |
| Accent looks wrong | A saved accent wins over the default. Pick a swatch, or clear `visualhub:accent`. |
| Validator says generated files are stale | Run `node tools/build-system-design.mjs`. |
| Missing Python solution for a question | That slug has no file in `solutions/`; it shows the “no solution” state. |

---

## Attribution and licences

- **System Design content**: ported from
  [System Design Explainer](https://github.com/amananandrai/system-design-explainer) by Aman Anand Rai, MIT,
  commit `b94027c`. See [`webapp/src/content/system-design/LICENSE`](webapp/src/content/system-design/LICENSE) and
  its [provenance README](webapp/src/content/system-design/README.md).
- **Python solutions**: [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions), MIT. See
  [`solutions/LICENSE.md`](solutions/LICENSE.md).
- **SQL content**: based on the [SQLZOO tutorial](https://sqlzoo.net) and
  [ritakalach/sqlzoo-solutions](https://github.com/ritakalach/sqlzoo-solutions); sample data is kept in the repo.
- **Inspiration**: [Algo Lab](https://byte-sized-algorithms.vercel.app/).
- Bundled libraries keep their own licences: React, React Flow (`@xyflow/react`), lucide-react, ELK (`elkjs`) and
  Zod.

---

## Status

- Coding: full catalogue, 1,812 Python solutions and 1,838 lesson files.
- SQL: 14 sections, 158 traced lessons.
- System Design: 64 designs (including the 20 agentic/GenAI blueprints), 36 component kinds, 27 concepts, 10 LLDs,
  7 interactive concept visuals.
- Remaining System Design P1 ideas: branching walkthroughs, an interactive capacity workbench, more concept toys,
  “scale it” stress scenarios and a data access-pattern matrix (the API-trail link is in place).
- Possible next tracks: interview-prep notes and further HLD additions.
