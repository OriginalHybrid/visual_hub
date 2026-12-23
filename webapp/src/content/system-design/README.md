# System Design content — provenance

The TypeScript data files in this folder are copied **verbatim** from the MIT-licensed
[system-design-explainer](https://github.com/amananandrai/system-design-explainer) project.

- **Source:** https://github.com/amananandrai/system-design-explainer
- **Commit:** `b94027c32bd5177c3c2e10b01dacb58fdc6d934d` (short `b94027c`, 2026-11-12)
- **License:** MIT — see [`LICENSE`](./LICENSE). Copyright (c) 2026 Aman Anand Rai.

## What was changed during the port

- `@/types/schema` import paths were rewritten to the local type definitions in
  `webapp/src/lib/sd-types.ts` (type-only imports, so no runtime dependency is pulled in).
- `systems/index.ts` imports its siblings with explicit `.ts` extensions so the Node build
  and validation scripts can import it natively. It is only used by those scripts; the app
  lazy-loads system files through the generated loader map.
- Nothing else in `providers.ts`, `components.ts`, `concepts.ts`, `conceptDiagrams.ts` or
  `systems/*.ts` was edited.

The user interface, diagram engine, routing, search and concept visuals were **not** copied:
they were re-implemented for VisualHub's shell and theme (React Flow for diagrams, no
Tailwind). The generator in `tools/build-system-design.mjs` ports the reference's build-time
layout and sketch logic; its output lives in `generated/` and must never be edited by hand.

## Generated files

```bash
node tools/build-system-design.mjs     # rebuild generated/catalog.ts + layouts.ts + system-loaders.ts
node tools/validate-system-design.mjs  # validate content, cross-references and freshness
```

`generated/catalog.ts` holds catalogue metadata, search keywords, card sketches and
component/concept usage maps. `generated/layouts.ts` holds precomputed ELK positions and
tier bands for all 64 systems and 27 concept diagrams. `generated/system-loaders.ts` is the
static map of lazy `import()`s, so adding a system file only needs the generator to run
(no dev-server restart).

## Syncing upstream

1. Re-copy the changed content files from the upstream repository.
2. Rewrite the `@/types/schema` imports as described above (keep `.ts` extensions in
   `systems/index.ts`).
3. Run `node tools/build-system-design.mjs` and `node tools/validate-system-design.mjs`.
