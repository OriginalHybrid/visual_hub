import type { Lesson } from "../../lib/types";

export const numberOfDistinctIslandsII: Lesson = {
  question: 711,
  statement:
    "Given an `m × n` binary `grid`, two 1s belong to the same island when they are connected 4-directionally. Count the **distinct** island shapes, where two islands are the same shape if one can be rotated (90°, 180°, 270°) or reflected into the other and then translated.",
  example: {
    input: "grid = [[1,1,0,0,0],[1,1,0,0,0],[0,0,0,1,1],[0,0,0,1,1]]",
    output: "1",
    explanation:
      "Both islands are 2×2 blocks: rotate or reflect one, translate it onto the other, and the cells coincide exactly - one distinct shape.",
  },
  tags: ["Matrix", "Depth-First Search", "Hash Table"],
  approaches: [
    {
      id: "translation-only",
      name: "Translation only",
      tagline:
        "Flood each island, shift it to the origin and store the sorted cells - position is ignored, orientation is not.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "for each cell (i, j) in the grid:",
        "    if grid[i][j] == 1:",
        "        cells = dfs(i, j)            # mark and collect the island",
        "        r0, c0 = min row, min col of cells",
        "        shape = sorted((r - r0, c - c0) for r, c in cells)",
        "        seen.add(shape)",
        "return len(seen)",
      ],
      code: `def num_distinct_islands(grid):
    m, n = len(grid), len(grid[0])
    seen = set()
    def dfs(i, j, cells):
        if not (0 <= i < m and 0 <= j < n and grid[i][j] == 1):
            return
        grid[i][j] = 0
        cells.append((i, j))
        for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            dfs(i + di, j + dj, cells)
    for i in range(m):
        for j in range(n):
            if grid[i][j] == 1:
                cells = []
                dfs(i, j, cells)
                r0 = min(r for r, c in cells)
                c0 = min(c for r, c in cells)
                seen.add(tuple(sorted((r - r0, c - c0) for r, c in cells)))
    return len(seen)`,
      steps: [
        {
          title: "Scan for the first 1",
          body:
            "The grid is walked row by row. A cell holding `1` seeds an island: DFS floods everything 4-connected to it and collects the coordinates.\n\nScanning alone does nothing - only a `1` starts work.",
          pseudoLine: 1,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 0, 0],
                [1, 1, 0, 0, 0],
                [0, 0, 0, 1, 1],
                [0, 0, 0, 1, 1],
              ],
              states: { "0,0": "active" },
              caption: "grid[0][0] = 1 → start an island here",
            },
            {
              kind: "vars",
              items: [
                { name: "(i, j)", value: "(0, 0)" },
                { name: "seen", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "DFS collects the 2×2 block",
          body:
            "From `(0, 0)` the flood reaches `(0, 1)`, `(1, 0)` and `(1, 1)` - four 1s - and stops at every 0. The code turns visited cells into 0; here they stay visible, marked as visited.\n\n`cells` now holds `(0,0), (0,1), (1,0), (1,1)`.",
          pseudoLine: 3,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 0, 0],
                [1, 1, 0, 0, 0],
                [0, 0, 0, 1, 1],
                [0, 0, 0, 1, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited" },
              caption: "first island = 4 connected cells",
            },
            { kind: "vars", items: [{ name: "cells", value: "(0,0) (0,1) (1,0) (1,1)" }] },
          ],
        },
        {
          title: "Shift to the origin",
          body:
            "Position must not matter, so compute the smallest row `r0 = 0` and smallest column `c0 = 0`, then subtract them from every cell: `(r - r0, c - c0)`.\n\nThis island already sits in the corner, so nothing moves - a block at rows 2-3 would slide up to rows 0-1 instead.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "shifted cells",
              rows: [
                ["#", "#"],
                ["#", "#"],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
              caption: "the shape with its top-left corner at (0, 0)",
            },
            {
              kind: "vars",
              items: [
                { name: "r0", value: "0" },
                { name: "c0", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Sort and store the shape",
          body:
            "DFS visits cells in an arbitrary order, so sort them first: `((0,0), (0,1), (1,0), (1,1))`. Equal shapes now produce equal tuples.\n\n`seen` gains its first entry - one distinct island so far.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "((0,0), (0,1), (1,0), (1,1))", value: "1 shape", state: "new" }],
            },
            { kind: "vars", items: [{ name: "distinct", value: "1" }] },
          ],
        },
        {
          title: "Second island at (2,3)",
          body:
            "The scan moves on and finds the next 1 at `(2, 3)`. DFS collects `(2,3), (2,4), (3,3), (3,4)` - another 2×2 block, just translated.",
          pseudoLine: 3,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 0, 0],
                [1, 1, 0, 0, 0],
                [0, 0, 0, 1, 1],
                [0, 0, 0, 1, 1],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "3,3": "visited",
                "3,4": "visited",
              },
              caption: "both islands have been flooded",
            },
            { kind: "vars", items: [{ name: "cells", value: "(2,3) (2,4) (3,3) (3,4)" }] },
          ],
        },
        {
          title: "Normalize the second island",
          body:
            "This time `r0 = 2` and `c0 = 3`. Subtracting gives `(0,0), (0,1), (1,0), (1,1)` - exactly the first island's cells. For example `(3, 4) − (2, 3) = (1, 1)`.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "(3, 4)", op: "−", right: "(2, 3)", result: "(1, 1)" },
            {
              kind: "vars",
              items: [
                { name: "r0", value: "2" },
                { name: "c0", value: "3" },
              ],
            },
            {
              kind: "matrix",
              label: "shifted cells",
              rows: [
                ["#", "#"],
                ["#", "#"],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "Same tuple → set unchanged",
          body:
            "Sorted, the second island is `((0,0), (0,1), (1,0), (1,1))` - already in `seen`. A set ignores duplicates, so the count stays 1.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "((0,0), (0,1), (1,0), (1,1))", value: "already there", state: "found" }],
            },
            { kind: "vars", items: [{ name: "distinct", value: "1" }] },
          ],
        },
        {
          title: "Where this breaks: a rotated L",
          body:
            "The example only works because both islands share an orientation. Take an L and its 180° rotation: shifted, they are `((0,0), (0,1), (1,0))` and `((0,1), (1,0), (1,1))` - different tuples, so this code counts 2.\n\nThe problem says they are the same island. Translation alone is not enough: rotation and reflection must count too.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "island A",
              rows: [
                [1, 1],
                [1, 0],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found" },
            },
            {
              kind: "matrix",
              label: "island B (A rotated 180°)",
              rows: [
                [0, 1],
                [1, 1],
              ],
              states: { "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "shift(A)", value: "((0,0), (0,1), (1,0))" },
                { name: "shift(B)", value: "((0,1), (1,0), (1,1))", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return len(seen) = 1",
          body:
            "On the given grid `seen` holds a single shape, so the function returns 1 - correct here, by luck of the orientation.\n\nThe next approach checks all eight symmetries before calling two islands different.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "one distinct shape: the 2×2 block" }],
        },
      ],
    },
    {
      id: "pairwise-symmetry",
      name: "Pairwise compare (8 symmetries)",
      tagline:
        "Keep one representative per shape class and test a new island against each of them under all eight symmetries.",
      time: "O(k² · s log s)",
      space: "O(k · s)",
      pseudocode: [
        "def same(a, b):                  # congruent under the 8 symmetries?",
        "    target = shift(b)",
        "    for swap in (False, True):",
        "        for sr in (1, -1):",
        "            for sc in (1, -1):",
        "                if shift(transform(a, swap, sr, sc)) == target:",
        "                    return True",
        "    return False",
        "for each island cells = dfs(i, j):",
        "    if not any(same(cells, s) for s in shapes):",
        "        shapes.append(cells)",
        "return len(shapes)",
      ],
      code: `def num_distinct_islands(grid):
    m, n = len(grid), len(grid[0])
    shapes = []
    def dfs(i, j, cells):
        if 0 <= i < m and 0 <= j < n and grid[i][j] == 1:
            grid[i][j] = 0
            cells.append((i, j))
            for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                dfs(i + di, j + dj, cells)
    def shift(points):
        r0 = min(r for r, _ in points)
        c0 = min(c for _, c in points)
        return sorted((r - r0, c - c0) for r, c in points)
    def same(a, b):
        target = shift(b)
        for swap in (0, 1):
            for sr in (1, -1):
                for sc in (1, -1):
                    moved = [(sr * (c if swap else r), sc * (r if swap else c)) for r, c in a]
                    if shift(moved) == target:
                        return True
        return False
    for i in range(m):
        for j in range(n):
            if grid[i][j] == 1:
                cells = []
                dfs(i, j, cells)
                if not any(same(cells, s) for s in shapes):
                    shapes.append(cells)
    return len(shapes)`,
      steps: [
        {
          title: "First island → first class",
          body:
            "Take a grid with two L-shaped islands. The scan finds `(0, 0)` and DFS collects `A = (0,0), (0,1), (1,0)`.\n\nThere is nothing to compare with yet, so `any(...)` is False and `A` becomes the first class. `shapes` keeps one raw representative per class.",
          pseudoLine: 10,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 0],
                [1, 0, 0, 0],
                [0, 0, 0, 1],
                [0, 0, 1, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited" },
              caption: "island A collected",
            },
            {
              kind: "hash",
              label: "shape classes",
              entries: [{ key: "class 1", value: "(0,0) (0,1) (1,0)", state: "new" }],
            },
          ],
        },
        {
          title: "Second island: another L",
          body:
            "The scan continues and finds `(2, 3)`; DFS collects `B = (2,3), (3,2), (3,3)`. Visually `B` is `A` turned 180° - but the code does not know that yet.\n\nBefore appending, it must test `B` against every stored class.",
          pseudoLine: 9,
          codeLine: 27,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 0],
                [1, 0, 0, 0],
                [0, 0, 0, 1],
                [0, 0, 1, 1],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "2,3": "visited",
                "3,2": "visited",
                "3,3": "visited",
              },
              caption: "island B collected",
            },
            { kind: "vars", items: [{ name: "cells", value: "(2,3) (3,2) (3,3)" }] },
          ],
        },
        {
          title: "target = shift(B)",
          body:
            "`shift` moves a point set so its smallest row and column are 0. For `B`: `r0 = 2`, `c0 = 2`, so `(2,3)→(0,1)`, `(3,2)→(1,0)`, `(3,3)→(1,1)`; sorted, the target is `((0,1), (1,0), (1,1))`.\n\nEvery transformed version of `A` will be shifted and compared against this target.",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "(2, 3)", op: "−", right: "(2, 2)", result: "(0, 1)" },
            { kind: "calc", left: "(3, 2)", op: "−", right: "(2, 2)", result: "(1, 0)" },
            { kind: "vars", items: [{ name: "target", value: "((0,1), (1,0), (1,1))", state: "active" }] },
          ],
        },
        {
          title: "Variant 1: identity fails",
          body:
            "The loops start with `swap = 0, sr = 1, sc = 1` - no change at all. Shifted, `A` is `((0,0), (0,1), (1,0))`, which differs from the target at the very first cell.\n\nTry the next variant.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "variants of A (shifted)",
              entries: [{ key: "(x, y)", value: "((0,0), (0,1), (1,0))", state: "muted" }],
            },
            { kind: "calc", left: "((0,0), (0,1), (1,0))", op: "==", right: "target", result: "False" },
          ],
        },
        {
          title: "Variants 2-3: flips also fail",
          body:
            "`sr = 1, sc = -1` mirrors columns: `((0,0), (0,1), (1,1))` - still not the target. `sr = -1, sc = 1` mirrors rows: `((0,0), (1,0), (1,1))` - no match either.\n\nFive variants remain.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "variants of A (shifted)",
              entries: [
                { key: "(x, y)", value: "((0,0), (0,1), (1,0))", state: "muted" },
                { key: "(x, −y)", value: "((0,0), (0,1), (1,1))", state: "muted" },
                { key: "(−x, y)", value: "((0,0), (1,0), (1,1))", state: "muted" },
              ],
            },
            { kind: "calc", left: "((0,0), (1,0), (1,1))", op: "==", right: "target", result: "False" },
          ],
        },
        {
          title: "Variant 4: 180° rotation matches",
          body:
            "`sr = -1, sc = -1` rotates by 180°: each point `(r, c)` becomes `(-r, -c)`, and after sorting and shifting the list is `((0,1), (1,0), (1,1))` - exactly the target. Return True.\n\nSo `B` is congruent to `A` and is **not** added to `shapes`.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "variants of A (shifted)",
              entries: [
                { key: "(x, y)", value: "((0,0), (0,1), (1,0))", state: "muted" },
                { key: "(x, −y)", value: "((0,0), (0,1), (1,1))", state: "muted" },
                { key: "(−x, y)", value: "((0,0), (1,0), (1,1))", state: "muted" },
                { key: "(−x, −y)", value: "((0,1), (1,0), (1,1))", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "shift((−x, −y) variant)",
              op: "==",
              right: "target",
              result: "True",
              verdict: "match",
              verdictText: "same shape → skip",
            },
          ],
        },
        {
          title: "Return len(shapes) = 1",
          body:
            "Only one class survived, so the answer is 1 - the same L, counted once.\n\nThe cost: every new island is compared with every stored class, and each comparison may try all eight symmetries. The next approach compresses each class to a single key instead.",
          pseudoLine: 12,
          codeLine: 30,
          visual: [
            {
              kind: "hash",
              label: "shape classes",
              entries: [{ key: "class 1", value: "(0,0) (0,1) (1,0)" }],
            },
            { kind: "answer", label: "return", value: "1", sub: "two congruent Ls → one class" },
          ],
        },
      ],
    },
    {
      id: "canonical-eight",
      name: "Canonical form (8 symmetries)",
      tagline:
        "Compress each island into one signature that is identical for every rotation and reflection, then count unique signatures.",
      time: "O(m · n · log(m · n))",
      space: "O(m · n)",
      pseudocode: [
        "def canonical(cells):",
        "    shapes = [[] for _ in range(8)]",
        "    for (x, y) in cells:",
        "        for k, point in enumerate(transforms(x, y)):",
        "            shapes[k].append(point)",
        "    for shape in shapes:",
        "        shape.sort()",
        "        shift shape to the origin",
        "    return min(shapes)",
        "for each cell (i, j) in the grid:",
        "    if grid[i][j] == 1:",
        "        seen.add(canonical(dfs(i, j)))",
        "return len(seen)",
      ],
      code: `def num_distinct_islands(grid):
    m, n = len(grid), len(grid[0])
    seen = set()
    def dfs(i, j, cells):
        if not (0 <= i < m and 0 <= j < n and grid[i][j] == 1):
            return
        grid[i][j] = 0
        cells.append((i, j))
        for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            dfs(i + di, j + dj, cells)
    def canonical(cells):
        shapes = [[] for _ in range(8)]
        for x, y in cells:
            for k, p in enumerate(((x, y), (x, -y), (-x, y), (-x, -y),
                                   (y, x), (y, -x), (-y, x), (-y, -x))):
                shapes[k].append(p)
        keys = []
        for shape in shapes:
            shape.sort()
            r0, c0 = min(r for r, _ in shape), min(c for _, c in shape)
            keys.append(tuple((r - r0, c - c0) for r, c in shape))
        return min(keys)
    for i in range(m):
        for j in range(n):
            if grid[i][j] == 1:
                cells = []
                dfs(i, j, cells)
                seen.add(canonical(cells))
    return len(seen)`,
      steps: [
        {
          title: "Same flood, richer key",
          body:
            "The DFS is unchanged - only the normalization is smarter. Instead of one orientation, each island is measured in all eight ways and reduced to the smallest one.\n\nScanning starts at `(0, 0)`; `seen` is empty.",
          pseudoLine: 10,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 0, 0],
                [1, 1, 0, 0, 0],
                [0, 0, 0, 1, 1],
                [0, 0, 0, 1, 1],
              ],
              states: { "0,0": "active" },
            },
            { kind: "vars", items: [{ name: "seen", value: "∅" }] },
          ],
        },
        {
          title: "Island A: four cells",
          body:
            "DFS collects `(0,0), (0,1), (1,0), (1,1)` and the code calls `canonical(cells)` on them.\n\nInside, `shapes` starts as eight empty lists - one per symmetry.",
          pseudoLine: 12,
          codeLine: 27,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 0, 0],
                [1, 1, 0, 0, 0],
                [0, 0, 0, 1, 1],
                [0, 0, 0, 1, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited" },
            },
            { kind: "vars", items: [{ name: "cells", value: "(0,0) (0,1) (1,0) (1,1)" }, { name: "shapes", value: "8 × []" }] },
          ],
        },
        {
          title: "Eight ways to see one cell",
          body:
            "For a cell `(x, y)` the eight images are `(±x, ±y)` and `(±y, ±x)` - four sign choices with the coordinates as they are, four with them swapped. Take `(2, 3)`: `(2,3)`, `(2,-3)`, `(-2,3)`, `(-2,-3)`, `(3,2)`, `(3,-2)`, `(-3,2)`, `(-3,-2)`.\n\nEach image goes into its own list.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "transforms of (2, 3)",
              entries: [
                { key: "(x, y)", value: "(2, 3)" },
                { key: "(x, −y)", value: "(2, −3)" },
                { key: "(−x, y)", value: "(−2, 3)" },
                { key: "(−x, −y)", value: "(−2, −3)" },
                { key: "(y, x)", value: "(3, 2)" },
                { key: "(y, −x)", value: "(3, −2)" },
                { key: "(−y, x)", value: "(−3, 2)" },
                { key: "(−y, −x)", value: "(−3, −2)" },
              ],
            },
          ],
        },
        {
          title: "Sort and shift each list",
          body:
            "Each list is sorted and moved so its smallest row and column are 0 - the same shift idea as before, applied to all eight lists. For the 2×2 block every list collapses to `((0,0), (0,1), (1,0), (1,1))`.\n\nFor an asymmetric shape the eight lists differ - that is exactly why we keep all of them and take the min.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "shifted shapes",
              entries: [
                { key: "(x, y)", value: "((0,0), (0,1), (1,0), (1,1))" },
                { key: "(x, −y)", value: "((0,0), (0,1), (1,0), (1,1))" },
                { key: "(−x, y)", value: "((0,0), (0,1), (1,0), (1,1))" },
                { key: "(−x, −y)", value: "((0,0), (0,1), (1,0), (1,1))" },
                { key: "(y, x)", value: "((0,0), (0,1), (1,0), (1,1))" },
                { key: "(y, −x)", value: "((0,0), (0,1), (1,0), (1,1))" },
                { key: "(−y, x)", value: "((0,0), (0,1), (1,0), (1,1))" },
                { key: "(−y, −x)", value: "((0,0), (0,1), (1,0), (1,1))" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct lists", value: "1 (a square is fully symmetric)" }] },
          ],
        },
        {
          title: "min → the key",
          body:
            "`min(keys)` compares the eight tuples lexicographically and keeps the smallest: `((0,0), (0,1), (1,0), (1,1))`. That tuple is the island's canonical signature - every island congruent to this one produces exactly the same minimum, whatever its orientation or position.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            {
              kind: "vars",
              items: [{ name: "key", value: "((0,0), (0,1), (1,0), (1,1))", state: "found" }],
            },
          ],
        },
        {
          title: "Add the key to seen",
          body:
            "`seen.add(key)` - one signature stored. At the end, the size of the set is the number of distinct shapes.",
          pseudoLine: 12,
          codeLine: 28,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "((0,0), (0,1), (1,0), (1,1))", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "Second island → same key",
          body:
            "The second block is collected at `(2,3)...(3,4)`. Its raw cells differ, but after the eight transforms, sorting and shifting, every variant again yields `((0,0), (0,1), (1,0), (1,1))` - the minimum is already in `seen`.\n\nThe set stays at size 1.",
          pseudoLine: 12,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0, 0, 0],
                [1, 1, 0, 0, 0],
                [0, 0, 0, 1, 1],
                [0, 0, 0, 1, 1],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,3": "visited",
                "2,4": "visited",
                "3,3": "visited",
                "3,4": "visited",
              },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "((0,0), (0,1), (1,0), (1,1))", value: "duplicate", state: "found" }],
            },
            { kind: "vars", items: [{ name: "distinct", value: "1" }] },
          ],
        },
        {
          title: "Return len(seen) = 1",
          body:
            "Every island was reduced to one signature; the set holds a single one, so the answer is 1.\n\nBuilding a signature costs 8 sorts of at most `s` cells: `O(s log s)` per island, `O(m · n · log(m · n))` overall.",
          pseudoLine: 13,
          codeLine: 29,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "one canonical signature" }],
        },
      ],
    },
  ],
};
