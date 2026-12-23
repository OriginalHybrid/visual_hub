# Python solutions

Source solutions for the Coding mode. `tools/build-content.mjs` reads them to build
`webapp/src/content/catalog.ts` metadata and copies the matching files into
`webapp/public/solutions/`.

- **Origin:** https://github.com/kamyu104/LeetCode-Solutions (MIT)
- **Files:** `<problem-slug>.py`, copied from the upstream `Python/` directory
- **Licence:** see [`LICENSE.md`](./LICENSE.md) (upstream MIT notice; keep it with the files)

Regenerate the catalogue and the served copies after changing `QUESTIONS.md` or these
files:

```bash
node tools/build-content.mjs
```
