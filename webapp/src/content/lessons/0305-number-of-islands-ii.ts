import type { Lesson } from "../../lib/types";

export const numberOfIslandsII: Lesson = {
  question: 305,
  statement:
    "You are given an empty `m × n` grid of water. Land is added one cell at a time at `positions[i] = [ri, ci]`. After each addition, return the current number of islands - maximal groups of land cells connected 4-directionally - so the result is an array of `k` counts.",
  example: {
    input: "m = 3, n = 3, positions = [[0,0],[0,1],[1,2],[2,1]]",
    output: "[1, 1, 2, 3]",
    explanation:
      "(0,1) joins (0,0)'s island, while (1,2) and (2,1) each start a new one.",
  },
  tags: ["Array", "Union Find", "Matrix"],
  approaches: [
    {
      id: "recount",
      name: "Recount every add",
      tagline: "After each new cell, scan the whole grid and flood-fill every unvisited island.",
      time: "O(k · m · n)",
      space: "O(m · n)",
      pseudocode: [
        "grid = m x n of water",
        "result = []",
        "for (r, c) in positions:",
        "    grid[r][c] = land",
        "    seen, count = empty set, 0",
        "    for every cell (i, j):",
        "        if grid[i][j] is land and (i, j) not in seen:",
        "            count += 1",
        "            flood-fill from (i, j), marking cells seen",
        "    result.append(count)",
        "return result",
      ],
      code: `def num_islands2(m, n, positions):
    grid = [[0] * n for _ in range(m)]
    result = []
    for r, c in positions:
        grid[r][c] = 1
        seen, count = set(), 0
        for i in range(m):
            for j in range(n):
                if grid[i][j] and (i, j) not in seen:
                    count += 1
                    stack = [(i, j)]
                    seen.add((i, j))
                    while stack:
                        x, y = stack.pop()
                        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                            a, b = x + dx, y + dy
                            if 0 <= a < m and 0 <= b < n and grid[a][b] and (a, b) not in seen:
                                seen.add((a, b))
                                stack.append((a, b))
        result.append(count)
    return result`,
      steps: [
        {
          title: "Water everywhere",
          body:
            "The grid starts empty and grows one land cell per position. The simplest honest way to answer \"how many islands now?\" is to **count from scratch** after every addition.\n\n`0` is water, `1` is land.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              caption: "m = 3, n = 3 - no land yet",
            },
            {
              kind: "vars",
              items: [
                { name: "positions", value: "4" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Add (0,0)",
          body:
            "First position: write land at `(0,0)`. Nothing is counted yet - the recount starts after the write.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "active" },
            },
          ],
        },
        {
          title: "Rescan: one island",
          body:
            "The scan meets `(0,0)`: land, not seen → `count = 1`, then a flood fill marks the whole component as seen (here just one cell).\n\nAppend 1.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "visited" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Add (0,1)",
          body: "Second position: the grid now has two land cells.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "visited", "0,1": "active" },
            },
          ],
        },
        {
          title: "Flood from (0,0) reaches (0,1)",
          body:
            "The recount starts at `(0,0)` and floods right into `(0,1)` - they are one connected component, not two.\n\n`count = 1` again, but only because the flood searched the whole island.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "visited", "0,1": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
            { kind: "array", label: "result", values: [1, 1], states: { 1: "found" } },
          ],
        },
        {
          title: "Add (1,2): a second island",
          body:
            "No land touches `(1,2)`, so the flood stops immediately and the scan finds a second component: `count = 2`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0],
                [0, 0, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,2": "active" },
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "active" }] },
            { kind: "array", label: "result", values: [1, 1, 2], states: { 2: "found" } },
          ],
        },
        {
          title: "Add (2,1): a third island",
          body:
            "Same story: `(2,1)` touches nothing, so the recount returns 3.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0],
                [0, 0, 1],
                [0, 1, 0],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,2": "visited", "2,1": "active" },
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "active" }] },
            { kind: "array", label: "result", values: [1, 1, 2, 3], states: { 3: "found" } },
          ],
        },
        {
          title: "Return [1, 1, 2, 3]",
          body:
            "Every addition rescans all `m · n` cells and can flood `m · n` more - `O(k · m · n)` for `k` positions.\n\nThe recount throws away almost everything it learned last time. The next approaches reuse that work.",
          pseudoLine: 11,
          codeLine: 21,
          note: {
            kind: "warn",
            title: "The cost",
            text: "On a 1000 × 1000 board with 5000 positions this is billions of cell visits, while only a handful of cells actually change per add.",
          },
          visual: [
            { kind: "array", label: "result", values: [1, 1, 2, 3] },
            { kind: "answer", label: "return", value: "[1, 1, 2, 3]", sub: "O(k · m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "relabel-merge",
      name: "Label and merge",
      tagline: "Give each island a label, then when a new cell touches several islands relabel them into one.",
      time: "O(k · m · n) worst case",
      space: "O(m · n)",
      pseudocode: [
        "label = m x n of zeros        # 0 = water, k = island k",
        "islands, nxt, result = 0, 0, []",
        "for (r, c) in positions:",
        "    around = distinct labels around (r, c)",
        "    if around is empty:",
        "        nxt += 1; label[r][c] = nxt; islands += 1",
        "    else:",
        "        keep = min(around)",
        "        label[r][c] = keep",
        "        for other in around - {keep}:",
        "            relabel every other cell to keep",
        "            islands -= 1",
        "    result.append(islands)",
        "return result",
      ],
      code: `def num_islands2(m, n, positions):
    label = [[0] * n for _ in range(m)]
    islands, nxt, result = 0, 0, []
    for r, c in positions:
        around = {label[a][b]
                  for a, b in ((r+1, c), (r-1, c), (r, c+1), (r, c-1))
                  if 0 <= a < m and 0 <= b < n and label[a][b]}
        if not around:
            nxt += 1
            label[r][c] = nxt
            islands += 1
        else:
            keep = min(around)
            label[r][c] = keep
            for other in around - {keep}:
                for i in range(m):
                    for j in range(n):
                        if label[i][j] == other:
                            label[i][j] = keep
                islands -= 1
        result.append(islands)
    return result`,
      steps: [
        {
          title: "Labels instead of recounting",
          body:
            "Keep a label grid: `0` is water and every island has its own label `k`.\n\nAdding one cell can only change the count locally: either it touches no island (+1), or it touches some - and if it touches several, they all become one.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "label",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              caption: "0 = water, k = island k",
            },
            {
              kind: "vars",
              items: [
                { name: "islands", value: "0" },
                { name: "nxt", value: "0" },
              ],
            },
          ],
        },
        {
          title: "(0,0): no neighbours → island 1",
          body:
            "Collect the distinct labels of the four neighbours: none are land, so `around = {}`.\n\nThe cell starts a brand-new island: `nxt = 1`, `label[0][0] = 1`, `islands = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "label",
              rows: [
                [1, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "active" },
            },
            { kind: "hash", label: "around", entries: [], emptyHint: "no land neighbours" },
            { kind: "vars", items: [{ name: "islands", value: "1", state: "active" }] },
          ],
        },
        {
          title: "(0,1): around = {1} → join island 1",
          body:
            "`(0,0)` is land with label 1, so `around = {1}`. Take `keep = min(around) = 1` and give the new cell that label.\n\n`around - {keep}` is empty - nothing to merge, so `islands` stays 1.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "label",
              rows: [
                [1, 1, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "active" },
            },
            { kind: "hash", label: "around", entries: [{ key: "1", value: "kept", state: "found" }] },
            { kind: "vars", items: [{ name: "islands", value: "1" }, { name: "keep", value: "1", state: "new" }] },
          ],
        },
        {
          title: "(1,2): no neighbours → island 2",
          body:
            "All four neighbours are water or outside the grid, so a fresh label is created: `nxt = 2`, `islands = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "label",
              rows: [
                [1, 1, 0],
                [0, 0, 2],
                [0, 0, 0],
              ],
              states: { "1,2": "active" },
            },
            { kind: "vars", items: [{ name: "islands", value: "2", state: "active" }, { name: "nxt", value: "2" }] },
          ],
        },
        {
          title: "(2,1): no neighbours → island 3",
          body: "Again nothing around: `nxt = 3`, `islands = 3`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "label",
              rows: [
                [1, 1, 0],
                [0, 0, 2],
                [0, 1, 0],
              ],
              states: { "2,1": "active" },
            },
            { kind: "vars", items: [{ name: "islands", value: "3", state: "active" }, { name: "nxt", value: "3" }] },
          ],
        },
        {
          title: "Return [1, 1, 2, 3]",
          body:
            "The appended counts are exactly the expected output. Each position cost O(1) here - but only because no cell ever touched two islands.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            { kind: "array", label: "result", values: [1, 1, 2, 3] },
            { kind: "answer", label: "return", value: "[1, 1, 2, 3]", sub: "no merges needed in this example" },
          ],
        },
        {
          title: "What a merge would cost",
          body:
            "Suppose `(1,1)` came next: its neighbours carry labels `1, 2, 3`, so `keep = 1` and every cell labelled 2 or 3 must be rewritten to 1 - here two cells, but a big island could be thousands.\n\n`islands = 3 - 2 = 1`. The merge is correct; the relabeling walk is the weakness.",
          pseudoLine: 11,
          codeLine: 19,
          note: {
            kind: "tip",
            title: "What we really need",
            text: "A structure that answers \"which island is this cell in?\" and \"merge these two islands\" without touching every member cell. That is a disjoint set.",
          },
          visual: [
            {
              kind: "matrix",
              label: "label after merge",
              rows: [
                [1, 1, 0],
                [0, 1, 1],
                [0, 1, 0],
              ],
              states: { "1,1": "active", "1,2": "found", "2,1": "found" },
              caption: "the 2 and the 3 were rewritten to 1",
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1", verdict: "match", verdictText: "three islands, two merges → one" },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-find",
      tagline: "Each island is a tree. Merging two islands just re-points one root - never their members.",
      time: "O(k · α(k)) ≈ O(k)",
      space: "O(k)",
      pseudocode: [
        "parent, islands = {}, 0",
        "for (r, c) in positions:",
        "    parent[(r, c)] = (r, c)        # make-set",
        "    islands += 1",
        "    for each neighbor (nr, nc) of (r, c):",
        "        if (nr, nc) is land:",
        "            ra, rb = find((r, c)), find((nr, nc))",
        "            if ra != rb:",
        "                parent[rb] = ra       # union",
        "                islands -= 1",
        "    append islands to result",
        "return result",
      ],
      code: `def num_islands2(m, n, positions):
    parent, islands, result = {}, 0, []

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for r, c in positions:
        cell = (r, c)
        parent[cell] = cell
        islands += 1
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nb = (r + dr, c + dc)
            if nb in parent:
                ra, rb = find(cell), find(nb)
                if ra != rb:
                    parent[rb] = ra
                    islands -= 1
        result.append(islands)
    return result`,
      steps: [
        {
          title: "One node per land cell",
          body:
            "Every land cell becomes a node of a forest. `parent[x]` points one step toward x's island root; `find` follows the pointers until they stop.\n\nTwo cells are on the same island exactly when `find` gives the same root.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
            },
            { kind: "hash", label: "parent", entries: [], emptyHint: "no land yet" },
            { kind: "vars", items: [{ name: "islands", value: "0" }] },
          ],
        },
        {
          title: "(0,0): make-set → islands 1",
          body:
            "Land appears: create its own set with `parent[(0,0)] = (0,0)` and bump the count to 1.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "active" },
            },
            { kind: "hash", label: "parent", entries: [{ key: "(0,0)", value: "(0,0)", state: "new" }] },
            { kind: "vars", items: [{ name: "islands", value: "1", state: "active" }] },
          ],
        },
        {
          title: "(0,0) has no land neighbours → append 1",
          body:
            "All four neighbours are water or outside the grid, so no union happens. The count for this position is 1.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            { kind: "hash", label: "parent", entries: [{ key: "(0,0)", value: "(0,0)" }] },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "(0,1): make-set → islands 2",
          body:
            "Second land cell: it starts as its own island, so the count temporarily rises to 2.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "(0,0)", value: "(0,0)" },
                { key: "(0,1)", value: "(0,1)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "islands", value: "2", state: "active" }] },
          ],
        },
        {
          title: "(0,1) sees (0,0): find both roots",
          body:
            "`(0,0)` is land, so look up both roots: `find((0,1))` → `parent[(0,1)] = (0,1)`, root `(0,1)`. `find((0,0))` → `parent[(0,0)] = (0,0)`, root `(0,0)`.\n\nThe roots differ, so these are two islands that must merge.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "compare", "0,1": "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "(0,0)", value: "(0,0)", state: "active" },
                { key: "(0,1)", value: "(0,1)", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ra = find(cell)", value: "(0,1)" },
                { name: "rb = find(nb)", value: "(0,0)" },
                { name: "ra != rb", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Union: parent[(0,0)] = (0,1)",
          body:
            "Merging is one pointer write: attach the root `(0,0)` under the root `(0,1)`. No cell of either island is touched.\n\nFrom now on `find((0,0))` walks `(0,0) → (0,1)` and reports the same root as `find((0,1))`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "(0,0)", value: "(0,1)", state: "new" },
                { key: "(0,1)", value: "(0,1)" },
              ],
            },
          ],
        },
        {
          title: "After the union: islands = 2 − 1 = 1",
          body:
            "The merge joined two islands, so the count drops by one. Append 1 for this position.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdict: "match", verdictText: "two islands became one" },
            { kind: "vars", items: [{ name: "islands", value: "1", state: "active" }] },
            { kind: "array", label: "result", values: [1, 1], states: { 1: "found" } },
          ],
        },
        {
          title: "(1,2): make-set → islands 2",
          body:
            "No land neighbours, so no union: the count rises to 2 and is appended.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0],
                [0, 0, 1],
                [0, 0, 0],
              ],
              states: { "1,2": "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "(0,0)", value: "(0,1)" },
                { key: "(0,1)", value: "(0,1)" },
                { key: "(1,2)", value: "(1,2)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "islands", value: "2", state: "active" }] },
            { kind: "array", label: "result", values: [1, 1, 2], states: { 2: "found" } },
          ],
        },
        {
          title: "(2,1): make-set → islands 3",
          body: "Same again - a lonely cell: islands 3, appended.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0],
                [0, 0, 1],
                [0, 1, 0],
              ],
              states: { "2,1": "active" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "(0,0)", value: "(0,1)" },
                { key: "(0,1)", value: "(0,1)" },
                { key: "(1,2)", value: "(1,2)" },
                { key: "(2,1)", value: "(2,1)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "islands", value: "3", state: "active" }] },
            { kind: "array", label: "result", values: [1, 1, 2, 3], states: { 3: "found" } },
          ],
        },
        {
          title: "Return [1, 1, 2, 3]",
          body:
            "Each position does a constant number of `find`/union operations, so the whole run is near-linear: `O(k · α(k))`.\n\n`find` also compresses paths (`parent[x] = parent[parent[x]]`), so even a long chain flattens after a few lookups.",
          pseudoLine: 12,
          codeLine: 22,
          note: {
            kind: "tip",
            title: "Why this beats relabeling",
            text: "A merge is one pointer write no matter how big the islands are - that is exactly the walk the label approach could not avoid.",
          },
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 1, 2, 3],
            },
            { kind: "answer", label: "return", value: "[1, 1, 2, 3]", sub: "near O(k) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
