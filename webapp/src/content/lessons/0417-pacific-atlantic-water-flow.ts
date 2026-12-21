import type { Lesson } from "../../lib/types";

/** Canonical LeetCode island. */
const heights: number[][] = [
  [1, 2, 2, 3, 5],
  [3, 2, 3, 4, 4],
  [2, 4, 5, 3, 1],
  [6, 7, 1, 4, 5],
  [5, 1, 1, 2, 4],
];

export const pacificAtlanticWaterFlow: Lesson = {
  question: 417,
  statement:
    "There is an `m × n` island of cell `heights`. The Pacific ocean touches its top and left edges, the Atlantic its bottom and right edges. Rain on a cell can flow to a neighbour of equal or lower height (up, down, left, right), and off the island from a border cell. Return every `[r, c]` whose water can reach **both** oceans.",
  example: {
    input: "heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]",
    output: "[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]",
    explanation: "Order may differ. For example (2,2) drains to the Pacific via 5 → 3 → 2 (top edge) and to the Atlantic via 5 → 1 → 1 (bottom edge).",
  },
  tags: ["Array", "Depth-First Search", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "flood-from-every-cell",
      name: "Search from every cell",
      tagline: "For each cell, flood downhill until an ocean is hit; keep the cell only if both oceans are reachable.",
      time: "O((m · n)²)",
      space: "O(m · n)",
      pseudocode: [
        "for each cell (r, c):",
        "    if flows(r, c, Pacific) and flows(r, c, Atlantic):",
        "        res.append([r, c])",
        "return res",
        "",
        "flows(r, c, ocean, seen):",
        "    if ocean(r, c): return True",
        "    seen.add((r, c))",
        "    for each neighbour (nr, nc):",
        "        if inside and not seen and heights[nr][nc] <= heights[r][c]:",
        "            if flows(nr, nc, ocean, seen): return True",
        "    return False",
      ],
      code: `def pacific_atlantic(heights):
    m, n = len(heights), len(heights[0])
    res = []

    def flows(r, c, ocean, seen):
        if ocean(r, c):
            return True
        seen.add((r, c))
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and (nr, nc) not in seen:
                if heights[nr][nc] <= heights[r][c] and flows(nr, nc, ocean, seen):
                    return True
        return False

    for r in range(m):
        for c in range(n):
            if flows(r, c, lambda i, j: i == 0 or j == 0, set()) and \\
               flows(r, c, lambda i, j: i == m - 1 or j == n - 1, set()):
                res.append([r, c])
    return res`,
      steps: [
        {
          title: "Two floods for every cell",
          body:
            "A cell belongs in the answer if water can leave it towards the Pacific **and** towards the Atlantic. The most literal way to check: from each of the 25 cells, flood downhill twice.\n\nThe Pacific takes the top row and left column, the Atlantic the bottom row and right column.",
          pseudoLine: 1,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "1,0": "visited",
                "2,0": "visited",
                "3,0": "visited",
                "0,4": "active",
                "1,4": "active",
                "2,4": "active",
                "3,4": "active",
                "4,0": "active",
                "4,1": "active",
                "4,2": "active",
                "4,3": "active",
                "4,4": "active",
              },
              caption: "Pacific border = top + left · Atlantic border = bottom + right",
            },
            {
              kind: "vars",
              items: [
                { name: "cells", value: "25" },
                { name: "floods per cell", value: "2" },
                { name: "worst case", value: "50 full floods" },
              ],
            },
          ],
        },
        {
          title: "Cell (2,3): start the Pacific flood",
          body:
            "Take the cell `(2,3)` with height 3. The flood first asks whether it already touches the ocean: row 2 and column 3 are both interior, so it does not - the search must move.\n\nThe seen set starts empty.",
          pseudoLine: 7,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "2,3": "active" },
              caption: "flood(2, 3) for the Pacific",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "flows(2, 3, pacific)", args: "height 3 · seen = {}", state: "active" }],
            },
          ],
        },
        {
          title: "Neighbour (3,3): 4 ≤ 3? No",
          body:
            "Neighbours are tried down, up, right, left. Down is `(3,3)` with height 4 - water cannot climb from 3 to 4, so this edge is not followed.\n\nThe comparison is done before anything is pushed.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "2,3": "active", "3,3": "compare" },
            },
            {
              kind: "hash",
              label: "check (3,3)",
              entries: [
                { key: "heights[3][3]", value: "4" },
                { key: "heights[2][3]", value: "3" },
                { key: "4 ≤ 3?", value: "no → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Neighbour (2,4): 1 ≤ 3 → descend",
          body:
            "Right is `(2,4)` with height 1. `1 ≤ 3`, so water could flow there - the flood follows it and `(2,4)` enters the seen set, then its own neighbours are explored.\n\nThe frame for `(2,3)` waits for the result.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "2,3": "active", "2,4": "compare" },
            },
            {
              kind: "hash",
              label: "check (2,4)",
              entries: [
                { key: "heights[2][4]", value: "1" },
                { key: "heights[2][3]", value: "3" },
                { key: "1 ≤ 3?", value: "yes → descend", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "flows(2, 4, pacific)", args: "height 1", state: "active" },
                { name: "flows(2, 3, pacific)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(2,4) is a dead end",
          body:
            "From `(2,4)`: it is not on the Pacific border (row 2, column 4), and every neighbour is higher - `(3,4) = 5`, `(1,4) = 4` - while `(2,3)` is already seen.\n\nNothing left to explore → this call returns False.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "2,3": "active", "2,4": "out" },
            },
            {
              kind: "hash",
              label: "neighbours of (2,4)",
              entries: [
                { key: "(3,4)", value: "5 > 1 → skip", state: "muted" },
                { key: "(1,4)", value: "4 > 1 → skip", state: "muted" },
                { key: "(2,3)", value: "already seen", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pacific flood fails",
          body:
            "Back at `(2,3)`: `(2,2)` has height 5, also too high. Every branch is exhausted, so the Pacific flood returns False.\n\nOne ocean down - but the cell still needs the Atlantic check.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "2,3": "out", "2,4": "out", "2,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "pacific", value: "False", state: "muted" },
                { name: "atlantic", value: "not checked yet" },
              ],
            },
          ],
        },
        {
          title: "Atlantic flood: (2,4) hits the edge",
          body:
            "The same descent `(2,3) → (2,4)` is tried again - `1 ≤ 3` - but now `ocean(2,4)` checks the Atlantic border: column 4 is the right edge → True.\n\nSo `(2,3)` reaches the Atlantic in one move.",
          pseudoLine: 7,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "2,3": "active", "2,4": "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "flows(2, 4, atlantic)", args: "ocean edge → True", state: "returning" },
                { name: "flows(2, 3, atlantic)", args: "gets True", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "False and True → reject (2,3)",
          body:
            "The cell must reach **both** oceans: `pacific and atlantic` = `False and True` = False, so `[2,3]` is not appended.\n\nThe outer loop simply moves on to the next cell.",
          pseudoLine: 2,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "2,3": "muted", "2,4": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "pacific", value: "False", state: "muted" },
                { name: "atlantic", value: "True", state: "found" },
                { name: "both?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Cell (2,2) makes it on both sides",
          body:
            "For `(2,2)` with height 5 there are downhill chains to each edge, e.g. Pacific `5 → 3 → 2 → top edge` (`3 ≤ 5`, `2 ≤ 3`) and Atlantic `5 → 1 → 1 → bottom edge` (`1 ≤ 5`, `1 ≤ 1`).\n\nBoth floods find a way out, so this cell is appended.",
          pseudoLine: 2,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "2,2": "found", "1,2": "visited", "0,2": "visited", "3,2": "visited", "4,2": "visited" },
              caption: "Pacific chain up, Atlantic chain down",
            },
            {
              kind: "vars",
              items: [
                { name: "pacific", value: "True", state: "found" },
                { name: "atlantic", value: "True", state: "found" },
                { name: "both?", value: "yes → append", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the 7 cells",
          body:
            "After all 25 cells are tested, 7 reach both oceans: `[0,4], [1,3], [1,4], [2,2], [3,0], [3,1], [4,0]` (collection order).\n\nEach cell flood is O(m · n) and there are m · n of them - that quadratic factor is what the next approaches remove.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: {
                "0,4": "found",
                "1,3": "found",
                "1,4": "found",
                "2,2": "found",
                "3,0": "found",
                "3,1": "found",
                "4,0": "found",
              },
              caption: "cells that drain to both oceans",
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]",
              sub: "O((m·n)²) time · O(m·n) space",
            },
          ],
        },
      ],
    },
    {
      id: "reverse-dfs",
      name: "Reverse DFS from the coasts",
      tagline: "Instead of asking where each cell can go, start at the oceans and climb uphill to see which cells can flow into them.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "pacific, atlantic = set(), set()",
        "for each cell on the Pacific border: dfs(cell, pacific)",
        "for each cell on the Atlantic border: dfs(cell, atlantic)",
        "return cells in both sets",
        "",
        "dfs(r, c, reached):",
        "    reached.add((r, c))",
        "    for each neighbour (nr, nc):",
        "        if inside and not reached and heights[nr][nc] >= heights[r][c]:",
        "            dfs(nr, nc, reached)",
      ],
      code: `def pacific_atlantic(heights):
    m, n = len(heights), len(heights[0])
    pacific, atlantic = set(), set()

    def dfs(r, c, reached):
        reached.add((r, c))
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and (nr, nc) not in reached:
                if heights[nr][nc] >= heights[r][c]:
                    dfs(nr, nc, reached)

    for r in range(m):
        dfs(r, 0, pacific)
        dfs(r, n - 1, atlantic)
    for c in range(n):
        dfs(0, c, pacific)
        dfs(m - 1, c, atlantic)
    return [[r, c] for r in range(m) for c in range(n)
            if (r, c) in pacific and (r, c) in atlantic]`,
      steps: [
        {
          title: "Invert the flow",
          body:
            "Water flows from a cell to a neighbour of **≤** height. Run that backwards: from the ocean into neighbours of **≥** height. Every cell reached this way can drain to that ocean, no matter which path it takes.\n\nSeed the Pacific search with its 9 border cells (top row + left column).",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "2,0": "visited",
                "3,0": "visited",
                "4,0": "visited",
              },
              caption: "Pacific seeds: top row + left column",
            },
            { kind: "vars", items: [{ name: "pacific seeds", value: "9" }] },
          ],
        },
        {
          title: "Climb (0,0) → (1,0): 3 ≥ 1",
          body:
            "From `(0,0)` with height 1, the neighbour below is `(1,0)` with height 3. In reverse that means water at `(1,0)` could flow down into `(0,0)` - so `(1,0)` also drains to the Pacific.\n\nThe comparison is made before the cell is added.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "0,0": "active", "1,0": "compare" },
            },
            {
              kind: "hash",
              label: "check (1,0)",
              entries: [
                { key: "heights[1][0]", value: "3" },
                { key: "heights[0][0]", value: "1" },
                { key: "3 ≥ 1?", value: "yes → climb", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Blocked: (2,0) is lower",
          body:
            "Now standing on `(1,0)` with height 3, the next neighbour down is `(2,0)` with height 2.\n\n`2 ≥ 3` is false: water cannot flow *up* from 2 to 3, so `(2,0)` is not reached from here - it only gets in because it is itself a border seed.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "0,0": "visited", "1,0": "active", "2,0": "compare" },
            },
            {
              kind: "hash",
              label: "check (2,0)",
              entries: [
                { key: "heights[2][0]", value: "2" },
                { key: "heights[1][0]", value: "3" },
                { key: "2 ≥ 3?", value: "no → stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Equal heights: 2 ≥ 2 still climbs",
          body:
            "From `(0,1)` with height 2, the neighbour below `(1,1)` is also 2. Equal heights flow into each other, so the check uses `≥`, not `>`.\n\n`(1,1)` joins the Pacific set.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why ≥ matters",
            text: "With a strict > the whole plateau of equal cells would be cut off, and many valid draining cells would be missed.",
          },
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "0,1": "active", "1,1": "compare" },
            },
            {
              kind: "hash",
              label: "check (1,1)",
              entries: [
                { key: "heights[1][1]", value: "2" },
                { key: "heights[0][1]", value: "2" },
                { key: "2 ≥ 2?", value: "yes → climb", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Keep climbing: 4 ≥ 2, then 7 ≥ 4",
          body:
            "The climb continues: `(1,1) → (2,1)` because `4 ≥ 2`, then `(2,1) → (3,1)` because `7 ≥ 4`.\n\n`(3,1)` is the tallest cell on the island, so nothing higher can be reached from it.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "1,1": "visited", "2,1": "active", "3,1": "compare" },
            },
            {
              kind: "hash",
              label: "climb chain",
              entries: [
                { key: "(1,1) → (2,1)", value: "4 ≥ 2 ✓" },
                { key: "(2,1) → (3,1)", value: "7 ≥ 4 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pacific done: 16 cells",
          body:
            "The recursion from all 9 seeds is exhausted - 16 cells can drain to the Pacific. Note `(1,4)` and `(2,2)` got in from the interior, without touching the border.",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "Pacific-reachable",
              rows: heights,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "4,0": "visited",
              },
              caption: "16 cells reached from the Pacific border",
            },
            { kind: "vars", items: [{ name: "len(pacific)", value: "16", state: "found" }] },
          ],
        },
        {
          title: "Atlantic climbs into (3,1) too",
          body:
            "The Atlantic pass starts from the bottom row and right column. From `(4,0)` height 5 it climbs to `(3,0)` (6 ≥ 5), then to `(3,1)` (7 ≥ 6) - a cell the Pacific already claimed.\n\nTrying further up: `(2,1)` has height 4 and `4 ≥ 7` is false, so the Atlantic climb stops there.",
          pseudoLine: 3,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "found",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "found",
                "2,0": "visited",
                "2,1": "compare",
                "2,2": "visited",
                "3,0": "found",
                "3,1": "found",
                "4,0": "found",
              },
              caption: "visited = Pacific only · found = reached by both · (2,1) is the blocked climb",
            },
            {
              kind: "hash",
              label: "check (2,1)",
              entries: [
                { key: "heights[2][1]", value: "4" },
                { key: "heights[3][1]", value: "7" },
                { key: "4 ≥ 7?", value: "no → stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Intersect the two sets",
          body:
            "A cell is in the answer exactly when it appears in both reached sets. That is 7 cells - and each cell was visited at most once per ocean, so the whole run is linear.\n\n`visited` = Pacific only, `active` = Atlantic only, `found` = both.",
          pseudoLine: 4,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "found",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "found",
                "1,4": "found",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "found",
                "2,3": "active",
                "2,4": "active",
                "3,0": "found",
                "3,1": "found",
                "3,2": "active",
                "3,3": "active",
                "3,4": "active",
                "4,0": "found",
                "4,1": "active",
                "4,2": "active",
                "4,3": "active",
                "4,4": "active",
              },
              caption: "16 Pacific · 16 Atlantic · 7 in both",
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]",
              sub: "O(m·n) time · O(m·n) space",
            },
          ],
        },
      ],
    },
    {
      id: "reverse-bfs",
      name: "Reverse BFS from the coasts",
      tagline: "Same inverted graph, but explored layer by layer with a queue - the ocean spreads inland like a rising tide.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "bfs(seeds):",
        "    reached, q = set(seeds), deque(seeds)",
        "    while q:",
        "        r, c = q.popleft()",
        "        for each neighbour (nr, nc):",
        "            if inside and not reached and heights[nr][nc] >= heights[r][c]:",
        "                reached.add((nr, nc)); q.append((nr, nc))",
        "    return reached",
        "",
        "pacific = bfs(Pacific border cells)",
        "atlantic = bfs(Atlantic border cells)",
        "return cells in both",
      ],
      code: `from collections import deque

def pacific_atlantic(heights):
    m, n = len(heights), len(heights[0])

    def bfs(seeds):
        reached, q = set(seeds), deque(seeds)
        while q:
            r, c = q.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and (nr, nc) not in reached:
                    if heights[nr][nc] >= heights[r][c]:
                        reached.add((nr, nc))
                        q.append((nr, nc))
        return reached

    pacific = bfs([(r, 0) for r in range(m)] + [(0, c) for c in range(n)])
    atlantic = bfs([(r, n - 1) for r in range(m)] + [(m - 1, c) for c in range(n)])
    return [[r, c] for r in range(m) for c in range(n)
            if (r, c) in pacific and (r, c) in atlantic]`,
      steps: [
        {
          title: "Seed the Pacific queue",
          body:
            "All 9 Pacific border cells are marked reached and put in a queue at once - a multi-source BFS.\n\nFrom here the ocean spreads inland one layer at a time: everything at distance 0 is done before anything at distance 1.",
          pseudoLine: 2,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "2,0": "visited",
                "3,0": "visited",
                "4,0": "visited",
              },
              caption: "layer 0 = the 9 border cells",
            },
            { kind: "vars", items: [{ name: "queue length", value: "9" }] },
          ],
        },
        {
          title: "Pop (0,1): climb into (1,1)",
          body:
            "The queue pops `(0,1)` with height 2. Its neighbour below is `(1,1)` with height 2: `2 ≥ 2` → reachable.\n\n`(1,1)` is marked and appended, so it will be processed in the next layer.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "0,1": "active", "1,1": "compare" },
            },
            {
              kind: "hash",
              label: "check (1,1)",
              entries: [
                { key: "heights[1][1]", value: "2" },
                { key: "heights[0][1]", value: "2" },
                { key: "2 ≥ 2?", value: "yes → enqueue", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(0,1)" },
                { name: "queued", value: "(1,1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (2,0): climb into (2,1)",
          body:
            "`(2,0)` has height 2, its right neighbour `(2,1)` has height 4. `4 ≥ 2` → enqueue `(2,1)`.\n\nHeights only matter in one direction here: the neighbour must be at least as high as the cell we came from.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "2,0": "active", "2,1": "compare" },
            },
            {
              kind: "hash",
              label: "check (2,1)",
              entries: [
                { key: "heights[2][1]", value: "4" },
                { key: "heights[2][0]", value: "2" },
                { key: "4 ≥ 2?", value: "yes → enqueue", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop (3,0): climb into (3,1)",
          body:
            "`(3,0)` is height 6, `(3,1)` is height 7: allowed. One more cell joins the Pacific reached set.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "3,0": "active", "3,1": "compare" },
            },
            {
              kind: "hash",
              label: "check (3,1)",
              entries: [
                { key: "heights[3][1]", value: "7" },
                { key: "heights[3][0]", value: "6" },
                { key: "7 ≥ 6?", value: "yes → enqueue", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Layer 2: (2,1) → (2,2), (1,3) → (1,4)",
          body:
            "Layer-1 cells are now popped. `(2,1)` height 4 reaches `(2,2)` height 5, and `(1,3)` height 4 reaches `(1,4)` height 4.\n\nAfter enqueueing them the queue drains with nothing new - the Pacific flood is complete.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: { "2,1": "visited", "2,2": "compare", "1,3": "visited", "1,4": "compare" },
            },
            {
              kind: "hash",
              label: "layer 2 checks",
              entries: [
                { key: "(2,1) → (2,2)", value: "5 ≥ 4 ✓" },
                { key: "(1,3) → (1,4)", value: "4 ≥ 4 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pacific reached: 16 cells",
          body:
            "The BFS visited every Pacific-draining cell exactly once; the reached set is identical to the DFS version - only the order differs.\n\nBFS needs an explicit queue, DFS leans on the call stack, but both are O(m · n).",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "Pacific-reachable",
              rows: heights,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "visited",
                "1,4": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
                "3,0": "visited",
                "3,1": "visited",
                "4,0": "visited",
              },
              caption: "16 cells in 3 layers (0, 1, 2)",
            },
            { kind: "vars", items: [{ name: "len(pacific)", value: "16", state: "found" }] },
          ],
        },
        {
          title: "Same for the Atlantic, then intersect",
          body:
            "The Atlantic BFS starts from the bottom row and right column and spreads the same way. Keeping only cells present in both sets gives the answer.\n\nEvery cell enters each queue at most once, so the total work is O(m · n) - the optimal approach.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "island",
              rows: heights,
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "0,3": "visited",
                "0,4": "found",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "1,3": "found",
                "1,4": "found",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "found",
                "2,3": "active",
                "2,4": "active",
                "3,0": "found",
                "3,1": "found",
                "3,2": "active",
                "3,3": "active",
                "3,4": "active",
                "4,0": "found",
                "4,1": "active",
                "4,2": "active",
                "4,3": "active",
                "4,4": "active",
              },
              caption: "visited = Pacific only · active = Atlantic only · found = both",
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]",
              sub: "O(m·n) time · O(m·n) space",
            },
          ],
        },
      ],
    },
  ],
};
