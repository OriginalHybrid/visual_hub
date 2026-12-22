import type { Lesson } from "../../lib/types";

export const checkValidPathInGrid: Lesson = {
  question: 1391,
  statement:
    "You are given an `m × n` grid where each cell is a street piece numbered 1-6: `1` left-right, `2` up-down, `3` left-down, `4` right-down, `5` left-up, `6` right-up. Starting at the top-left `(0, 0)`, return `true` if you can walk to the bottom-right `(m-1, n-1)` by always following connected street ends, otherwise `false`.",
  example: {
    input: "grid = [[2,4,3],[6,5,2]]",
    output: "true",
    explanation:
      "2 (down) → 6 (right) → 5 (up) → 4 (right) → 3 (down) → 2 reaches the bottom-right corner.",
  },
  tags: ["Array", "DFS", "BFS", "Union Find", "Matrix"],
  approaches: [
    {
      id: "dfs-flood",
      name: "DFS flood fill",
      tagline: "Push the start, pop cells, and follow every street end whose neighbor opens back.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "moves = openings of each street type",
        "seen, stack = {(0, 0)}, [(0, 0)]",
        "while stack:",
        "    r, c = stack.pop()",
        "    if (r, c) == (m - 1, n - 1): return True",
        "    for (dr, dc) in moves[grid[r][c]]:",
        "        nr, nc = r + dr, c + dc",
        "        if in bounds and (nr, nc) not in seen and (-dr, -dc) in moves[grid[nr][nc]]:",
        "            seen.add((nr, nc)); stack.append((nr, nc))",
        "return False",
      ],
      code: `def has_valid_path(grid):
    m, n = len(grid), len(grid[0])
    moves = {1: [(0, -1), (0, 1)], 2: [(-1, 0), (1, 0)],
             3: [(0, -1), (1, 0)], 4: [(0, 1), (1, 0)],
             5: [(0, -1), (-1, 0)], 6: [(0, 1), (-1, 0)]}
    seen, stack = {(0, 0)}, [(0, 0)]
    while stack:
        r, c = stack.pop()
        if (r, c) == (m - 1, n - 1):
            return True
        for dr, dc in moves[grid[r][c]]:
            nr, nc = r + dr, c + dc
            if (0 <= nr < m and 0 <= nc < n and (nr, nc) not in seen
                    and (-dr, -dc) in moves[grid[nr][nc]]):
                seen.add((nr, nc))
                stack.append((nr, nc))
    return False`,
      steps: [
        {
          title: "Openings per street",
          body:
            "Every street number means a fixed pair of openings, so the grid is really a graph. A move from `(r, c)` to a neighbor is legal only when the neighbor opens back: `(-dr, -dc)` must be in its openings.\n\nStart the search at `(0, 0)`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "active" },
              caption: "1 ↔ 2, 3 ↔ 4, 5 ↔ 6 also connect when reversed",
            },
            {
              kind: "hash",
              label: "moves · street → openings",
              entries: [
                { key: "2", value: "up · down" },
                { key: "4", value: "right · down" },
                { key: "3", value: "left · down" },
                { key: "6", value: "right · up" },
                { key: "5", value: "left · up" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "n", value: "3" },
                { name: "target", value: "(1, 2)" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,0) - street 2",
          body:
            "Pop the only cell: `(0, 0)`. It is not the target. Street `2` opens up and down, so the loop will try exactly those two directions.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(0, 0)", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "c", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Up from (0,0) is outside",
          body:
            "First opening: up, `dr = -1`. Then `nr = -1`, which is not a row of a 2-row grid - the bounds check fails and this direction is skipped.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "calc",
              left: "nr = -1",
              op: "<",
              right: "0",
              result: "out → skip",
            },
          ],
        },
        {
          title: "Down → (1,0) connects",
          body:
            "Second opening: down to `(1, 0)`. That cell is street 6, which opens up - exactly the reverse direction. All three checks pass, so it is marked seen and pushed.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "visited", "1,0": "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(0, 0)" },
                { value: "(1, 0)", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(0, 0)", value: "✓" },
                { key: "(1, 0)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,0): right to (1,1)",
          body:
            "Street 6 opens right and up. Right: `(1, 1)` is street 5, which opens left - mutual, so push it.\n\nUp: `(0, 0)` is already in `seen`, so it is skipped.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "visited", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(0, 0)" },
                { value: "(1, 1)", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(0, 0)", value: "✓" },
                { key: "(1, 0)", value: "✓" },
                { key: "(1, 1)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,1): up to (0,1)",
          body:
            "Street 5 opens left and up. Left `(1, 0)` is seen. Up `(0, 1)` is street 4, which opens down - mutual, so push it.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "0,1": "active",
              },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(0, 0)" },
                { value: "(0, 1)", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(0, 0)", value: "✓" },
                { key: "(1, 0)", value: "✓" },
                { key: "(1, 1)", value: "✓" },
                { key: "(0, 1)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,1): right to (0,2)",
          body:
            "Street 4 opens right and down. Right `(0, 2)` is street 3, which opens left - mutual, so push it.\n\nDown `(1, 1)` is already seen.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "0,1": "visited",
                "0,2": "active",
              },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(0, 0)" },
                { value: "(0, 2)", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(0, 0)", value: "✓" },
                { key: "(1, 0)", value: "✓" },
                { key: "(1, 1)", value: "✓" },
                { key: "(0, 1)", value: "✓" },
                { key: "(0, 2)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,2): down to (1,2)",
          body:
            "Street 3 opens left and down. Left `(0, 1)` is seen. Down `(1, 2)` is street 2, which opens up - mutual, so push it.\n\nThat is the bottom-right corner.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,2": "active",
              },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(0, 0)" },
                { value: "(1, 2)", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(0, 0)", value: "✓" },
                { key: "(1, 0)", value: "✓" },
                { key: "(1, 1)", value: "✓" },
                { key: "(0, 1)", value: "✓" },
                { key: "(0, 2)", value: "✓" },
                { key: "(1, 2)", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,2) == target",
          body:
            "Pop the top of the stack: `(1, 2)`. It equals `(m - 1, n - 1) = (1, 2)`, so return `True` immediately.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,2": "found",
              },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(0, 0)" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "(1, 2)" },
                { name: "target", value: "(1, 2)" },
                { name: "equal", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: true",
          body:
            "A path exists: (0,0) → (1,0) → (1,1) → (0,1) → (0,2) → (1,2). The flood fill found it by only ever stepping between mutually-open cells.",
          pseudoLine: 5,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why O(m · n)",
            text: "Each cell enters the stack at most once (seen guards it), and each cell has at most two openings - so the work is linear in the grid size.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "path found through mutually-open streets",
            },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline:
        "Union every pair of neighbors that open toward each other, then ask whether start and finish share a set.",
      time: "O(m · n · α)",
      space: "O(m · n)",
      pseudocode: [
        "parent = {(r, c): (r, c) for every cell}",
        "for (r, c) in row-major order:",
        "    for (dr, dc) in opening[grid[r][c]]:",
        "        nr, nc = r + dr, c + dc",
        "        if in bounds and (-dr, -dc) in opening[grid[nr][nc]]:",
        "            parent[find((r, c))] = find((nr, nc))",
        "return find((0, 0)) == find((m - 1, n - 1))",
      ],
      code: `def has_valid_path(grid):
    m, n = len(grid), len(grid[0])
    opening = {1: [(0, -1), (0, 1)], 2: [(-1, 0), (1, 0)],
               3: [(0, -1), (1, 0)], 4: [(0, 1), (1, 0)],
               5: [(0, -1), (-1, 0)], 6: [(0, 1), (-1, 0)]}
    parent = {(r, c): (r, c) for r in range(m) for c in range(n)}
    def find(x):
        while parent[x] != x:
            x = parent[x]
        return x
    for r in range(m):
        for c in range(n):
            for dr, dc in opening[grid[r][c]]:
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and (-dr, -dc) in opening[grid[nr][nc]]:
                    parent[find((r, c))] = find((nr, nc))
    return find((0, 0)) == find((m - 1, n - 1))`,
      steps: [
        {
          title: "Each cell starts alone",
          body:
            "`parent[x] = x` for every cell: initially every cell is its own set. We sweep the grid in row-major order and union a cell with every neighbor that opens toward it.\n\nTwo cells are connected only when each one's opening points at the other.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "hash",
              label: "parent · only non-roots shown",
              entries: [],
              emptyHint: "every cell is its own root",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "(0,0): down to (1,0)",
          body:
            "Street 2 opens up and down; up is outside. Down `(1, 0)` is street 6, which opens up - mutual, so union them: `parent[(0, 0)] = (1, 0)`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "active", "1,0": "compare" },
            },
            {
              kind: "hash",
              label: "parent · only non-roots shown",
              entries: [{ key: "(0, 0)", value: "(1, 0)", state: "new" }],
            },
          ],
        },
        {
          title: "(0,1): right to (0,2)",
          body:
            "Street 4 opens right and down. Right `(0, 2)` is street 3, which opens left - mutual, so `parent[(0, 1)] = (0, 2)`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,1": "active", "0,2": "compare" },
            },
            {
              kind: "hash",
              label: "parent · only non-roots shown",
              entries: [
                { key: "(0, 0)", value: "(1, 0)" },
                { key: "(0, 1)", value: "(0, 2)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(0,1): down chains into (1,1)",
          body:
            "Street 5 opens up and left, so down is mutual too. `find((0, 1))` walks `(0,1) → (0,2)`, so the root `(0, 2)` is attached to `(1, 1)` - not `(0, 1)` itself.\n\nThat is why `find` matters: unions always happen at the roots.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,1": "active", "1,1": "compare" },
            },
            {
              kind: "hash",
              label: "parent · only non-roots shown",
              entries: [
                { key: "(0, 0)", value: "(1, 0)" },
                { key: "(0, 1)", value: "(0, 2)" },
                { key: "(0, 2)", value: "(1, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(0,2): down to (1,2)",
          body:
            "Left `(0, 1)` already reaches `(1, 1)`, so that union changes nothing. Down `(1, 2)` is street 2, opening up - attach the root `(1, 1)` to `(1, 2)`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,2": "active", "1,2": "compare" },
            },
            {
              kind: "hash",
              label: "parent · only non-roots shown",
              entries: [
                { key: "(0, 0)", value: "(1, 0)" },
                { key: "(0, 1)", value: "(0, 2)" },
                { key: "(0, 2)", value: "(1, 1)" },
                { key: "(1, 1)", value: "(1, 2)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1,0): right merges the chains",
          body:
            "Right `(1, 1)` opens left - mutual. `find((1, 0)) = (1, 0)` while `find((1, 1)) = (1, 2)`, so `parent[(1, 0)] = (1, 2)`. Now the top chain and the bottom chain are one set.\n\nUp `(0, 0)` already reaches `(1, 2)`, so it adds nothing.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "1,0": "active", "1,1": "compare" },
            },
            {
              kind: "hash",
              label: "parent · only non-roots shown",
              entries: [
                { key: "(0, 0)", value: "(1, 0)" },
                { key: "(0, 1)", value: "(0, 2)" },
                { key: "(0, 2)", value: "(1, 1)" },
                { key: "(1, 1)", value: "(1, 2)" },
                { key: "(1, 0)", value: "(1, 2)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(1,1) and (1,2): no more merges",
          body:
            "Every remaining neighbor already reaches the same root `(1, 2)`, so the sweep finishes without new unions.\n\nThe structure is a forest of chains: `(0,0) → (1,0) → (1,2)` and `(0,1) → (0,2) → (1,1) → (1,2)`.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "1,1": "active", "1,2": "visited" },
            },
            {
              kind: "hash",
              label: "parent · only non-roots shown",
              entries: [
                { key: "(0, 0)", value: "(1, 0)" },
                { key: "(0, 1)", value: "(0, 2)" },
                { key: "(0, 2)", value: "(1, 1)" },
                { key: "(1, 1)", value: "(1, 2)" },
                { key: "(1, 0)", value: "(1, 2)" },
              ],
            },
          ],
        },
        {
          title: "Same root → true",
          body:
            "`find((0, 0))` walks `(0,0) → (1,0) → (1,2)`, and `find((1, 2))` is `(1, 2)`. The roots are equal, so start and finish are connected: return `True`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "found", "1,2": "found" },
            },
            {
              kind: "hash",
              label: "parent · only non-roots shown",
              entries: [
                { key: "(0, 0)", value: "(1, 0)" },
                { key: "(0, 1)", value: "(0, 2)" },
                { key: "(0, 2)", value: "(1, 1)" },
                { key: "(1, 1)", value: "(1, 2)" },
                { key: "(1, 0)", value: "(1, 2)" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "find((0, 0))", value: "(1, 2)" },
                { name: "find((1, 2))", value: "(1, 2)" },
                { name: "equal", value: "True", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "start and finish share one set" },
          ],
        },
      ],
    },
    {
      id: "deterministic-walk",
      name: "Deterministic walk",
      tagline:
        "Enter a street from one end and the only exit is the other end - so the route is forced and needs no visited set.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "opening = street type → its two directions",
        "r = c = 0; pr = pc = -1",
        "while (r, c) != (m - 1, n - 1):",
        "    for dr, dc in opening[grid[r][c]]:",
        "        nr, nc = r + dr, c + dc",
        "        if (nr, nc) == (pr, pc): continue     # the way back",
        "        if not in bounds: continue",
        "        if (-dr, -dc) not in opening[grid[nr][nc]]: continue",
        "        pr, pc, r, c = r, c, nr, nc",
        "        break",
        "    else: return False                       # no exit at all",
        "return True",
      ],
      code: `def has_valid_path(grid):
    m, n = len(grid), len(grid[0])
    opening = {1: [(0, -1), (0, 1)], 2: [(-1, 0), (1, 0)],
               3: [(0, -1), (1, 0)], 4: [(0, 1), (1, 0)],
               5: [(0, -1), (-1, 0)], 6: [(0, 1), (-1, 0)]}
    r = c = 0
    pr = pc = -1
    while (r, c) != (m - 1, n - 1):
        for dr, dc in opening[grid[r][c]]:
            nr, nc = r + dr, c + dc
            if ((nr, nc) != (pr, pc) and 0 <= nr < m and 0 <= nc < n
                    and (-dr, -dc) in opening[grid[nr][nc]]):
                pr, pc, r, c = r, c, nr, nc
                break
        else:
            return False
    return True`,
      steps: [
        {
          title: "No choices to make",
          body:
            "A street has exactly two ends. Enter a cell through one end and the only exit is the other end - so from the start the route is **forced**. If the forced route misses the target, no other route exists.\n\nThat means one simple walk, no visited set. `prev` starts outside the grid at `(-1, -1)`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "hash",
              label: "opening · street → ends",
              entries: [
                { key: "2", value: "up · down" },
                { key: "4", value: "right · down" },
                { key: "3", value: "left · down" },
                { key: "6", value: "right · up" },
                { key: "5", value: "left · up" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "r, c", value: "(0, 0)" },
                { name: "prev", value: "(-1, -1)" },
              ],
            },
          ],
        },
        {
          title: "(0,0): up is outside",
          body:
            "Street 2 tries up first. `nr = -1` is not a valid row, so this direction is skipped - `prev` is still `(-1, -1)`, so nothing else can reject it.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "calc",
              left: "nr = -1",
              op: "<",
              right: "0",
              result: "out → skip",
            },
          ],
        },
        {
          title: "Down to (1,0)",
          body:
            "The next opening, down `(1, 0)`, is in bounds and street 6 there opens up - the reverse direction. Move: `prev = (0, 0)` and `(r, c) = (1, 0)`, then `break`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "visited", "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "(0, 0)", state: "new" },
                { name: "r, c", value: "(1, 0)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "(1,0): right to (1,1)",
          body:
            "Street 6 opens right and up. Right `(1, 1)` is street 5, which opens left - accepted, so move and `break`.\n\nUp `(0, 0)` is the way back, but it is never even tried because the loop already broke.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "visited", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "(1, 0)", state: "new" },
                { name: "r, c", value: "(1, 1)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "(1,1): left is the way back",
          body:
            "Street 5 opens left and up. Left is `(1, 0)` - exactly `prev` - so it is rejected by the first guard.\n\nThat guard is what makes the walk one-way: without it we would bounce between the same two cells forever.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: { "0,0": "visited", "1,0": "visited", "1,1": "active" },
            },
            {
              kind: "calc",
              left: "(1, 0)",
              op: "==",
              right: "prev",
              result: "skip",
            },
          ],
        },
        {
          title: "Up to (0,1)",
          body:
            "The other opening, up `(0, 1)`, is street 4 which opens down - mutual. Move: `prev = (1, 1)`, now `(0, 1)`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "0,1": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "(1, 1)", state: "new" },
                { name: "r, c", value: "(0, 1)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "(0,1): right to (0,2)",
          body:
            "Street 4 opens right and down. Right `(0, 2)` is street 3 which opens left - accepted; `break` skips the down exit, which is the way back anyway.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "0,1": "visited",
                "0,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "(0, 1)", state: "new" },
                { name: "r, c", value: "(0, 2)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "(0,2): down to (1,2)",
          body:
            "Street 3 opens left and down. Left `(0, 1)` is `prev` → skip. Down `(1, 2)` is street 2 which opens up → move.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "(0, 2)", state: "new" },
                { name: "r, c", value: "(1, 2)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Reached the target → true",
          body:
            "`(1, 2)` equals `(m - 1, n - 1)`, so the while loop ends and the walk returns `True` with only a handful of variables - no visited set at all.",
          pseudoLine: 12,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "When there is no route",
            text: "On grid [[1,2,1],[1,2,1]] from (0,0) the only in-bounds exit is right, but (0,1) is up-down and does not open left. The for loop finds no exit, so the else returns False.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 4, 3],
                [6, 5, 2],
              ],
              states: {
                "0,0": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,2": "found",
              },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(m · n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
