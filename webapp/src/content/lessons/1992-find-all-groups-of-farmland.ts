import type { Lesson } from "../../lib/types";

export const findAllGroupsOfFarmland: Lesson = {
  question: 1992,
  statement:
    "Given an `m x n` binary matrix `land` where `1` is farmland and `0` is forest, return the bounding box `[top row, left col, bottom row, right col]` of every rectangular farmland group. Farmland groups are 4-directionally connected and never touch each other.",
  example: {
    input: "land = [[1,0,0],[0,1,1],[0,1,1]]",
    output: "[[0,0,0,0],[1,1,2,2]]",
    explanation:
      "The lone 1 at (0,0) is a 1×1 group. The three 1s at rows 1-2, columns 1-2 form a 2×2 group.",
  },
  tags: ["Array", "Matrix", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "flood-fill-stack",
      name: "Flood fill (stack)",
      tagline: "Find any unvisited 1, flood its whole component with a stack, and record the bounding box.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "for i in range(m):",
        "    for j in range(n):",
        "        if land[i][j] != 1: continue",
        "        r1, c1, r2, c2 = i, j, i, j",
        "        stack = [(i, j)]; land[i][j] = 0",
        "        while stack:",
        "            r, c = stack.pop()",
        "            r1, c1, r2, c2 = min(r1, r), min(c1, c), max(r2, r), max(c2, c)",
        "            for each neighbor (nr, nc):",
        "                if in bounds and land[nr][nc] == 1:",
        "                    land[nr][nc] = 0; stack.append((nr, nc))",
        "        result.append([r1, c1, r2, c2])",
        "return result",
      ],
      code: `def find_farmland(land):
    m, n = len(land), len(land[0])
    result = []
    for i in range(m):
        for j in range(n):
            if land[i][j] != 1:
                continue
            r1, c1, r2, c2 = i, j, i, j
            stack = [(i, j)]
            land[i][j] = 0
            while stack:
                r, c = stack.pop()
                r1, c1, r2, c2 = min(r1, r), min(c1, c), max(r2, r), max(c2, c)
                for nr, nc in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                    if 0 <= nr < m and 0 <= nc < n and land[nr][nc] == 1:
                        land[nr][nc] = 0
                        stack.append((nr, nc))
            result.append([r1, c1, r2, c2])
    return result`,
      steps: [
        {
          title: "Scan hits (0,0) = 1",
          body:
            "Walk the grid row by row. The first unvisited `1` seeds a new group: its bounding box starts as just that cell.\n\n`(0,0)` is farmland, so `box = [0, 0, 0, 0]` and the stack holds `[(0, 0)]`. It is marked visited immediately so it can never be pushed twice.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "active" },
              caption: "1 = farmland, 0 = forest",
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[0,0,0,0]" },
                { name: "stack", value: "[(0,0)]" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,0) → box stays tight",
          body:
            "Pop `(0,0)` and fold it into the box. The `min`/`max` updates change nothing, because the box already started at that cell - it is still `[0, 0, 0, 0]`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "visited" },
              caption: "popped (0,0) · box still [0,0,0,0]",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "0, 0" },
                { name: "box", value: "[0,0,0,0]" },
                { name: "stack", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Neighbors: all 0 or outside",
          body:
            "Check the four neighbors of `(0,0)`: up and left are outside the grid, down `(1,0)` and right `(0,1)` are `0`.\n\nNothing gets pushed, so the stack stays empty and the component is complete.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "visited", "1,0": "compare", "0,1": "compare" },
              caption: "the only in-bounds neighbors are forest",
            },
            {
              kind: "vars",
              items: [
                { name: "pushed", value: "nothing" },
                { name: "stack", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Record group 1: [0,0,0,0]",
          body:
            "The stack is empty, so append the box: `[0, 0, 0, 0]`.\n\nThis group was a single cell - the bounding box of one cell repeats that cell four times.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "[[0,0,0,0]]", state: "found" }],
            },
          ],
        },
        {
          title: "Next seed: (1,1)",
          body:
            "The scan resumes. `(0,1)`, `(0,2)` and `(1,0)` are `0`, so the next unvisited farmland is `(1,1)`.\n\nNew box `[1, 1, 1, 1]`, stack `[(1, 1)]`, and `land[1][1]` is cleared.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[1,1,1,1]" },
                { name: "stack", value: "[(1,1)]" },
              ],
            },
          ],
        },
        {
          title: "Flood from (1,1): two 1-neighbors",
          body:
            "Pop `(1,1)`: the box stays `[1, 1, 1, 1]`. Its neighbors `(2,1)` below and `(1,2)` right are both `1`, while up and left are `0`.\n\nEach is cleared to `0` and pushed - the stack now holds both.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "visited", "2,1": "compare", "1,2": "compare" },
              caption: "two farmland neighbors pushed",
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[1,1,1,1]" },
                { name: "stack", value: "[(2,1), (1,2)]" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,2): box widens",
          body:
            "Pop `(1,2)` and fold it in: `c2 = max(1, 2) = 2`, so the box becomes `[1, 1, 1, 2]`.\n\nIts neighbor `(2,2)` is still `1`, so it is cleared and pushed.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "visited", "1,2": "visited", "2,1": "compare", "2,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[1,1,1,2]" },
                { name: "stack", value: "[(2,1), (2,2)]" },
              ],
            },
          ],
        },
        {
          title: "Pop the rest → box = [1,1,2,2]",
          body:
            "Pop `(2,2)`: `r2 = max(1, 2) = 2`, `c2` stays 2. Pop `(2,1)`: `r2` is already 2. Neither has a neighbor that is still `1`.\n\nEvery cell of the 2×2 block has been folded into the box and the stack is empty.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "visited", "1,2": "visited", "2,1": "visited", "2,2": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[1,1,2,2]" },
                { name: "stack", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Record group 2",
          body:
            "The stack is empty, so append `[1, 1, 2, 2]` - the box is now complete for this 2×2 block.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: {
                "0,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,1": "found",
                "2,2": "found",
              },
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "[[0,0,0,0],[1,1,2,2]]", state: "found" }],
            },
          ],
        },
        {
          title: "Return both boxes",
          body:
            "The scan finds no more `1`s, so return `[[0,0,0,0],[1,1,2,2]]`.\n\nEach cell is pushed at most once, so the flood fill is O(m·n) time; in the worst case the stack holds O(m·n) cells.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: {
                "0,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,1": "found",
                "2,2": "found",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,0,0,0],[1,1,2,2]]",
              sub: "O(m·n) time · O(m·n) space",
            },
          ],
        },
      ],
    },
    {
      id: "flood-fill-queue",
      name: "Flood fill (queue)",
      tagline: "Same flood, but a queue explores level by level and records the same bounding box.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "for i in range(m):",
        "    for j in range(n):",
        "        if land[i][j] != 1: continue",
        "        r1, c1, r2, c2 = i, j, i, j",
        "        queue = deque([(i, j)]); land[i][j] = 0",
        "        while queue:",
        "            r, c = queue.popleft()",
        "            r1, c1, r2, c2 = min(r1, r), min(c1, c), max(r2, r), max(c2, c)",
        "            for each neighbor (nr, nc):",
        "                if in bounds and land[nr][nc] == 1:",
        "                    land[nr][nc] = 0; queue.append((nr, nc))",
        "        result.append([r1, c1, r2, c2])",
        "return result",
      ],
      code: `from collections import deque

def find_farmland(land):
    m, n = len(land), len(land[0])
    result = []
    for i in range(m):
        for j in range(n):
            if land[i][j] != 1:
                continue
            r1, c1, r2, c2 = i, j, i, j
            queue = deque([(i, j)])
            land[i][j] = 0
            while queue:
                r, c = queue.popleft()
                r1, c1, r2, c2 = min(r1, r), min(c1, c), max(r2, r), max(c2, c)
                for nr, nc in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                    if 0 <= nr < m and 0 <= nc < n and land[nr][nc] == 1:
                        land[nr][nc] = 0
                        queue.append((nr, nc))
            result.append([r1, c1, r2, c2])
    return result`,
      steps: [
        {
          title: "Seed (0,0) with a queue",
          body:
            "The container changes, not the idea. A queue is first-in-first-out, so the 2×2 block will be explored layer by layer from the seed.\n\nStart with `queue = [(0, 0)]` and clear the seed cell.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[0,0,0,0]" },
                { name: "queue", value: "[(0,0)]" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,0) → no neighbors",
          body:
            "`popleft()` gives `(0, 0)`: the box is unchanged and all four neighbors are `0` or outside.\n\nThe queue empties, so the group is done.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "visited", "1,0": "compare", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[0,0,0,0]" },
                { name: "queue", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Record [0,0,0,0]",
          body:
            "Append the first box to `result`.\n\nThe next seed will be the first remaining `1` in row-major order.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[[0,0,0,0]]", state: "found" }] },
          ],
        },
        {
          title: "Seed (1,1)",
          body:
            "The scan reaches `(1,1)`, the next unvisited farmland. Box `[1, 1, 1, 1]`, queue `[(1, 1)]`, cell cleared.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[1,1,1,1]" },
                { name: "queue", value: "[(1,1)]" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,1): enqueue the neighbors",
          body:
            "Pop `(1,1)` and enqueue `(2,1)` and `(1,2)` - both are `1` and both are cleared on the way in.\n\nThe queue holds them side by side; the next pop is the one enqueued first, `(2,1)`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "visited", "2,1": "compare", "1,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[1,1,1,1]" },
                { name: "queue", value: "[(2,1), (1,2)]" },
              ],
            },
          ],
        },
        {
          title: "Pop (2,1) → box gets r2 = 2",
          body:
            "`popleft()` returns `(2, 1)`: `r2 = max(1, 2) = 2`, `c2` stays 1, so `box = [1, 1, 2, 1]`.\n\nIts neighbor `(2,2)` is still `1`, so it is cleared and enqueued behind `(1,2)`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "visited", "2,1": "visited", "1,2": "compare", "2,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[1,1,2,1]" },
                { name: "queue", value: "[(1,2), (2,2)]" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,2) → box = [1,1,2,2]",
          body:
            "Next is `(1, 2)`: `c2 = max(1, 2) = 2`, so the box becomes `[1, 1, 2, 2]`.\n\nAll of its neighbors are already `0` or outside, so nothing new is enqueued.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "visited", "2,1": "visited", "1,2": "visited", "2,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[1,1,2,2]" },
                { name: "queue", value: "[(2,2)]" },
              ],
            },
          ],
        },
        {
          title: "Pop (2,2) → queue empty",
          body:
            "The last cell folds into the box without changing it and enqueues nothing.\n\nDifferent visiting order from the stack version, same bounding box - the box is a property of the whole group, not of the traversal.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "visited", "2,1": "visited", "1,2": "visited", "2,2": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "box", value: "[1,1,2,2]" },
                { name: "queue", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Return both boxes",
          body:
            "Nothing else is farmland, so return `[[0,0,0,0],[1,1,2,2]]`.\n\nTime is still O(m·n); the queue can hold O(m·n) cells.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: {
                "0,0": "found",
                "1,1": "found",
                "1,2": "found",
                "2,1": "found",
                "2,2": "found",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,0,0,0],[1,1,2,2]]",
              sub: "O(m·n) time · O(m·n) space",
            },
          ],
        },
      ],
    },
    {
      id: "corner-scan",
      name: "Top-left corner scan",
      tagline: "Every remaining 1 is a top-left corner: expand down and right, erase the rectangle, repeat.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "for i in range(m):",
        "    for j in range(n):",
        "        if land[i][j] != 1: continue",
        "        r2, c2 = i, j",
        "        while r2 + 1 < m and land[r2 + 1][j] == 1: r2 += 1",
        "        while c2 + 1 < n and land[i][c2 + 1] == 1: c2 += 1",
        "        for r in range(i, r2 + 1):",
        "            for c in range(j, c2 + 1):",
        "                land[r][c] = 0",
        "        result.append([i, j, r2, c2])",
        "return result",
      ],
      code: `def find_farmland(land):
    m, n = len(land), len(land[0])
    result = []
    for i in range(m):
        for j in range(n):
            if land[i][j] != 1:
                continue
            r2, c2 = i, j
            while r2 + 1 < m and land[r2 + 1][j] == 1:
                r2 += 1
            while c2 + 1 < n and land[i][c2 + 1] == 1:
                c2 += 1
            for r in range(i, r2 + 1):
                for c in range(j, c2 + 1):
                    land[r][c] = 0
            result.append([i, j, r2, c2])
    return result`,
      steps: [
        {
          title: "First 1 is a top-left corner",
          body:
            "Groups are rectangles separated by forest, so the first `1` met in row-major order has no farmland above or to its left - it must be the top-left corner of its group.\n\nAt `(0,0)` start with `r2, c2 = 0, 0`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "active" },
              caption: "a 1 with no 1 above or left is a corner",
            },
            {
              kind: "vars",
              items: [
                { name: "corner", value: "(0,0)" },
                { name: "r2, c2", value: "0, 0" },
              ],
            },
          ],
        },
        {
          title: "Expand down: (1,0) is 0",
          body:
            "Walk down the first column while the cell below is `1`: `land[1][0] = 0`, so the loop stops immediately and `r2` stays `0`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "active", "1,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "land[1][0]", value: "0 → stop" },
                { name: "r2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Expand right: (0,1) is 0",
          body:
            "Same along the first row: `land[0][1] = 0`, so `c2` stays `0`.\n\nThe bottom-right corner is `(0, 0)` - a 1×1 group.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "land[0][1]", value: "0 → stop" },
                { name: "c2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Erase the 1×1 rectangle",
          body:
            "Clear every cell of rows `0..0` × columns `0..0` back to `0`.\n\nErasing matters: the scan must never treat this group as a new seed again.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found" },
              caption: "land[0][0] is now 0",
            },
          ],
        },
        {
          title: "Record [0,0,0,0]",
          body:
            "Append the corner pair to `result`: `[0, 0, 0, 0]`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[[0,0,0,0]]", state: "found" }] },
          ],
        },
        {
          title: "Next 1: (1,1)",
          body:
            "The scan continues over the erased cell and the forest. At `(1,1)` there is still a `1` - again with no `1` above or left - so it is the next top-left corner.\n\nReset `r2, c2 = 1, 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "corner", value: "(1,1)" },
                { name: "r2, c2", value: "1, 1" },
              ],
            },
          ],
        },
        {
          title: "Expand down: (2,1) is 1 → r2 = 2",
          body:
            "`land[2][1] = 1`, so `r2` becomes `2`.\n\nThen `r2 + 1 = 3` is out of bounds, so the loop stops - the bottom row of the group is 2.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "active", "2,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "land[2][1]", value: "1 → r2 = 2" },
                { name: "r2 + 1", value: "3 = m → stop" },
              ],
            },
          ],
        },
        {
          title: "Expand right: (1,2) is 1 → c2 = 2",
          body:
            "Row 1 is `[0, 1, 1]`, so `land[1][2] = 1` and `c2` becomes `2`; the next column is out of bounds.\n\nBottom-right corner: `(2, 2)`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "active", "1,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "land[1][2]", value: "1 → c2 = 2" },
                { name: "c2 + 1", value: "3 = n → stop" },
              ],
            },
          ],
        },
        {
          title: "Erase the 2×2 block",
          body:
            "Clear rows `1..2` × columns `1..2` - four cells - so the scan can never seed this group again.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "found", "1,2": "found", "2,1": "found", "2,2": "found" },
              caption: "the whole block is now 0",
            },
          ],
        },
        {
          title: "Record [1,1,2,2]",
          body:
            "Append the second corner pair: `[1, 1, 2, 2]`.\n\nThe grid is all zeros now, so the scan finds nothing else.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "found", "1,2": "found", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "[[0,0,0,0],[1,1,2,2]]", state: "found" }],
            },
          ],
        },
        {
          title: "Return the two boxes",
          body:
            "Return `[[0,0,0,0],[1,1,2,2]]`.\n\nEach cell is touched a constant number of times and nothing extra is allocated - O(m·n) time, O(1) space.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "land",
              rows: [
                [1, 0, 0],
                [0, 1, 1],
                [0, 1, 1],
              ],
              states: { "0,0": "found", "1,1": "found", "1,2": "found", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,0,0,0],[1,1,2,2]]",
              sub: "O(m·n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
