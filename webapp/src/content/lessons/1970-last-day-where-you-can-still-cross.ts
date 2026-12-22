import type { Lesson } from "../../lib/types";

export const lastDayWhereYouCanStillCross: Lesson = {
  question: 1970,
  statement:
    "There is a **1-based** binary matrix where `0` represents land and `1` represents water. Initially on day 0 the entire matrix is land. Each day, `cells[i] = [ri, ci]` (1-based coordinates) is covered with water on day `i + 1`. You may start from any cell in the top row and end at any cell in the bottom row, moving in the four cardinal directions. Return the **last** day on which it is still possible to walk from the top to the bottom.",
  example: {
    input:
      "row = 3, col = 3, cells = [[1,2],[2,1],[3,3],[2,2],[1,1],[1,3],[2,3],[3,2],[3,1]]",
    output: "3",
    explanation:
      "After day 3 the water covers (1,2), (2,1) and (3,3) - a path still exists. On day 4 the cell (2,2) floods too, and the top row can no longer reach the bottom row.",
  },
  tags: ["Array", "Binary Search", "Breadth-First Search", "Union Find", "Matrix"],
  approaches: [
    {
      id: "day-by-day-bfs",
      name: "BFS every day",
      tagline:
        "Flood one cell per day and re-run a full BFS until the top can no longer reach the bottom.",
      time: "O((row·col)²)",
      space: "O(row·col)",
      pseudocode: [
        "can_cross(water):",
        "    q = top-row cells that are land",
        "    seen = set(q)",
        "    while q:",
        "        (r, c) = q.pop left",
        "        if r == row - 1: return True",
        "        push every unseen land neighbor",
        "    return False",
        "",
        "water = {}",
        "for day, (r, c) in enumerate(cells, start=1):",
        "    water.add((r-1, c-1))",
        "    if not can_cross(water):",
        "        return day - 1",
        "return len(cells)",
      ],
      code: `from collections import deque

def latest_day(row, col, cells):
    def can_cross(water):
        q = deque((0, c) for c in range(col) if (0, c) not in water)
        seen = set(q)
        while q:
            r, c = q.popleft()
            if r == row - 1:
                return True
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if (0 <= nr < row and 0 <= nc < col
                        and (nr, nc) not in water
                        and (nr, nc) not in seen):
                    seen.add((nr, nc))
                    q.append((nr, nc))
        return False

    water = set()
    for day, (r, c) in enumerate(cells, 1):
        water.add((r - 1, c - 1))
        if not can_cross(water):
            return day - 1
    return len(cells)`,
      steps: [
        {
          title: "Every top cell can start",
          body:
            "A crossing begins anywhere on the top row, so the BFS seeds its queue with every top-row cell that is not water. `seen` is initialised from the same queue, which prevents a cell from being enqueued twice.\n\nOn day 0 the whole grid is land, so all three top cells are in.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "0 = land · 1 = water",
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "(1,1) (1,2) (1,3)" },
                { name: "seen", value: "3 cells" },
              ],
            },
          ],
        },
        {
          title: "Day 1: flood (1,2)",
          body:
            "The first cell becomes water. The BFS runs again from the top row: (1,1) drops to (2,1), (1,3) drops to (2,3), and either column walks straight to the bottom row.\n\nSo `can_cross` is True - day 1 is still crossable.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: {
                "0,1": "out",
                "0,2": "visited",
                "1,2": "visited",
                "2,2": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "1" },
                { name: "can_cross", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Day 2: flood (2,1)",
          body:
            "The left column is now blocked below the top row, but the right edge is untouched: (1,3) → (2,3) → (3,3) still reaches the bottom.\n\n`can_cross` is True again.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0],
                [1, 0, 0],
                [0, 0, 0],
              ],
              states: {
                "0,1": "out",
                "1,0": "out",
                "0,2": "visited",
                "1,2": "visited",
                "2,2": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "2" },
                { name: "can_cross", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Day 3: flood (3,3)",
          body:
            "The right column is cut at the bottom, so the BFS detours through the middle: (1,3) → (2,3) → (2,2) → (3,2). The bottom row is still reachable.\n\nThis is the last day that works - remember 3.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0],
                [1, 0, 0],
                [0, 0, 1],
              ],
              states: {
                "0,1": "out",
                "1,0": "out",
                "2,2": "out",
                "0,2": "visited",
                "1,2": "visited",
                "1,1": "visited",
                "2,1": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "3" },
                { name: "can_cross", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Day 4: the middle floods",
          body:
            "Now (2,2) is water. From (1,1) both neighbours are water; from (1,3) the only move is (2,3), whose neighbours (2,2) and (3,3) are water too. The queue empties without ever touching row 3 - `can_cross` returns False.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0],
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: {
                "0,1": "out",
                "1,0": "out",
                "1,1": "out",
                "2,2": "out",
                "0,0": "visited",
                "0,2": "visited",
                "1,2": "visited",
              },
              caption: "reachable land never touches the bottom row",
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "4" },
                { name: "can_cross", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Last good day: 4 − 1 = 3",
          body:
            "The first failing day is 4, so the answer is the day before: 4 − 1 = 3.\n\nThis is correct but expensive - a full BFS for every day, O(row·col) each, so O((row·col)²) in the worst case.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "the last day with a top-to-bottom path",
            },
          ],
        },
      ],
    },
    {
      id: "binary-search-bfs",
      name: "Binary search + BFS",
      tagline:
        "Crossing is monotone - once a day fails, every later day fails - so binary search the last good day.",
      time: "O(row·col · log(row·col))",
      space: "O(row·col)",
      pseudocode: [
        "can_cross(day):",
        "    water = cells[:day]        # flooded cells",
        "    BFS from top row → True if bottom reached",
        "lo, hi = 0, len(cells)",
        "while lo < hi:",
        "    mid = (lo + hi + 1) // 2",
        "    if can_cross(mid): lo = mid",
        "    else: hi = mid - 1",
        "return lo",
      ],
      code: `from collections import deque

def latest_day(row, col, cells):
    def can_cross(day):
        water = {(r - 1, c - 1) for r, c in cells[:day]}
        q = deque((0, c) for c in range(col) if (0, c) not in water)
        seen = set(q)
        while q:
            r, c = q.popleft()
            if r == row - 1:
                return True
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if (0 <= nr < row and 0 <= nc < col
                        and (nr, nc) not in water and (nr, nc) not in seen):
                    seen.add((nr, nc))
                    q.append((nr, nc))
        return False

    lo, hi = 0, len(cells)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if can_cross(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo`,
      steps: [
        {
          title: "Crossing days form a prefix",
          body:
            "If day d is crossable, every earlier day has fewer water cells, so it is crossable too. The predicate is monotone: a block of True followed by a block of False.\n\nSo binary search for the last True. `lo = 0` is always valid and `hi = 9` is just an upper bound.",
          pseudoLine: 4,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "9" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 9 + 1) // 2 = 5",
          body:
            "The upper middle is used so the search never stalls when `lo + 1 == hi`. Check day 5 first - the middle of the timeline.",
          pseudoLine: 6,
          codeLine: 22,
          visual: [
            { kind: "calc", left: "0 + 9 + 1", op: "//", right: "2", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "9" },
                { name: "mid", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 5: BFS is blocked",
          body:
            "On day 5 five cells are water. The top row only keeps (1,3); the BFS reaches (2,3) and dies - (2,2) and (3,3) are flooded. No bottom-row cell is ever dequeued, so `can_cross(5)` is False.",
          pseudoLine: 3,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid on day 5",
              rows: [
                [1, 1, 0],
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "1,0": "out",
                "1,1": "out",
                "2,2": "out",
                "0,2": "visited",
                "1,2": "visited",
              },
            },
          ],
        },
        {
          title: "Fails → hi = 5 − 1 = 4",
          body:
            "Day 5 is too late, so everything from 5 on is discarded: `hi = mid - 1 = 4`. The answer now lies in 0..4.",
          pseudoLine: 8,
          codeLine: 26,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 4 + 1) // 2 = 2",
          body: "Second probe: the upper middle of 0..4.",
          pseudoLine: 6,
          codeLine: 22,
          visual: [
            { kind: "calc", left: "0 + 4 + 1", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Day 2 crosses → lo = 2",
          body:
            "Only (1,2) and (2,1) are water. The right column (1,3) → (2,3) → (3,3) is open, so `can_cross(2)` is True and the left edge moves up: `lo = 2`.",
          pseudoLine: 7,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "grid on day 2",
              rows: [
                [0, 1, 0],
                [1, 0, 0],
                [0, 0, 0],
              ],
              states: {
                "0,1": "out",
                "1,0": "out",
                "0,2": "visited",
                "1,2": "visited",
                "2,2": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2", state: "found" },
                { name: "hi", value: "4" },
              ],
            },
          ],
        },
        {
          title: "mid = (2 + 4 + 1) // 2 = 3",
          body: "Third probe - the day we suspect is the answer.",
          pseudoLine: 6,
          codeLine: 22,
          visual: [
            { kind: "calc", left: "2 + 4 + 1", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "Day 3 crosses → lo = 3",
          body:
            "Water at (1,2), (2,1), (3,3). The detour (1,3) → (2,3) → (2,2) → (3,2) reaches the bottom, so this day works and `lo = 3`.",
          pseudoLine: 7,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "grid on day 3",
              rows: [
                [0, 1, 0],
                [1, 0, 0],
                [0, 0, 1],
              ],
              states: {
                "0,1": "out",
                "1,0": "out",
                "2,2": "out",
                "0,2": "visited",
                "1,2": "visited",
                "1,1": "visited",
                "2,1": "found",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3", state: "found" },
                { name: "hi", value: "4" },
              ],
            },
          ],
        },
        {
          title: "mid = (3 + 4 + 1) // 2 = 4",
          body: "Last probe: day 4, the first day known to be bad.",
          pseudoLine: 6,
          codeLine: 22,
          visual: [
            { kind: "calc", left: "3 + 4 + 1", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "Day 4 blocked → hi = 3",
          body:
            "The BFS dies again on the day-4 grid, so `hi = 4 - 1 = 3`. Now `lo == hi == 3` and the search is over.",
          pseudoLine: 8,
          codeLine: 26,
          visual: [
            {
              kind: "matrix",
              label: "grid on day 4",
              rows: [
                [0, 1, 0],
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: {
                "0,1": "out",
                "1,0": "out",
                "1,1": "out",
                "2,2": "out",
                "0,0": "visited",
                "0,2": "visited",
                "1,2": "visited",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return lo = 3",
          body:
            "Four BFS runs decided the answer instead of nine - O(log days) checks of O(row·col) each.\n\nReturn 3.",
          pseudoLine: 9,
          codeLine: 27,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(row·col · log(row·col)) time",
            },
          ],
        },
      ],
    },
    {
      id: "reverse-union-find",
      name: "Union-Find, reversed",
      tagline:
        "Start from the fully flooded grid, un-flood cells backwards, and stop the first time the top and bottom connect.",
      time: "O(row·col·α)",
      space: "O(row·col)",
      pseudocode: [
        "parent = node per cell, plus top = n, bottom = n+1",
        "land = {}                    # cells restored so far",
        "for i = len(cells)-1 down to 0:",
        "    (r, c) = cells[i] - 1;  land.add((r, c))",
        "    union (r, c) with every land neighbor",
        "    if r == 0: union with top",
        "    if r == row-1: union with bottom",
        "    if find(top) == find(bottom):",
        "        return i",
      ],
      code: `def latest_day(row, col, cells):
    n = row * col
    parent, size = list(range(n + 2)), [1] * (n + 2)  # n: top, n+1: bottom
    land = set()

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]          # path halving
            x = parent[x]
        return x

    def union(a, b):
        ra, rb = find(a), find(b)
        if ra == rb:
            return
        if size[ra] < size[rb]:
            ra, rb = rb, ra
        parent[rb], size[ra] = ra, size[ra] + size[rb]

    for i in range(len(cells) - 1, -1, -1):
        r, c = cells[i][0] - 1, cells[i][1] - 1
        land.add((r, c))
        for nr, nc in ((r+1,c), (r-1,c), (r,c+1), (r,c-1)):
            if (nr, nc) in land:
                union(r * col + c, nr * col + nc)
        if r == 0: union(n, c)
        if r == row - 1: union(n + 1, r * col + c)
        if find(n) == find(n + 1):
            return i
    return -1`,
      steps: [
        {
          title: "Run the days backwards",
          body:
            "Forward simulation floods cells - hard to undo. Backwards it is easy: start from the last day (everything flooded) and turn cells back into land one by one. The first moment the top touches the bottom is the answer.\n\nAdd two virtual nodes: `top = 9` and `bottom = 10` for a 3×3 grid.",
          pseudoLine: 3,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid on the last day",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [1, 1, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "out",
                "1,1": "out",
                "1,2": "out",
                "2,0": "out",
                "2,1": "out",
                "2,2": "out",
              },
              caption: "1 = water · 0 = land",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "8" },
                { name: "top", value: "9" },
                { name: "bottom", value: "10" },
              ],
            },
          ],
        },
        {
          title: "i = 8: restore (3,1)",
          body:
            "The last flooded cell becomes land again. It sits on the bottom row, so it is unioned with the virtual bottom node immediately.\n\nAfter this iteration the grid matches day 8.",
          pseudoLine: 7,
          codeLine: 27,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [0, 1, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "out",
                "1,1": "out",
                "1,2": "out",
                "2,1": "out",
                "2,2": "out",
                "2,0": "active",
              },
            },
            {
              kind: "hash",
              label: "components",
              entries: [{ key: "bottom", value: "(3,1)", state: "found" }],
              emptyHint: "top is still alone",
            },
          ],
        },
        {
          title: "i = 7: (3,2) joins the bottom",
          body:
            "Restore (3,2). Its left neighbour (3,1) is already land, so the two merge - and being on the bottom row it also joins `bottom`.\n\nBottom component: {(3,1), (3,2)}.",
          pseudoLine: 5,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 1],
                [0, 0, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "out",
                "1,1": "out",
                "1,2": "out",
                "2,2": "out",
                "2,0": "visited",
                "2,1": "active",
              },
            },
            {
              kind: "hash",
              label: "components",
              entries: [{ key: "bottom", value: "(3,1), (3,2)", state: "found" }],
            },
          ],
        },
        {
          title: "i = 6: (2,3) is isolated",
          body:
            "Restore (2,3). All four neighbours are still water, so no union happens - it is its own tiny component.",
          pseudoLine: 5,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "out",
                "1,1": "out",
                "2,2": "out",
                "2,0": "visited",
                "2,1": "visited",
                "1,2": "active",
              },
            },
            {
              kind: "hash",
              label: "components",
              entries: [
                { key: "bottom", value: "(3,1), (3,2)", state: "found" },
                { key: "(2,3)", value: "alone", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 5: (1,3) opens the top",
          body:
            "This cell is on the top row, so union it with the virtual `top` node. Its neighbour (2,3) is land too, so they merge.\n\nTop component: {(1,3), (2,3)}.",
          pseudoLine: 6,
          codeLine: 26,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 0],
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "1,0": "out",
                "1,1": "out",
                "2,2": "out",
                "2,0": "visited",
                "2,1": "visited",
                "1,2": "visited",
                "0,2": "active",
              },
            },
            {
              kind: "hash",
              label: "components",
              entries: [
                { key: "top", value: "(1,3), (2,3)", state: "found" },
                { key: "bottom", value: "(3,1), (3,2)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 4: (1,1) joins the top",
          body:
            "Another top-row cell: union with `top`. Its neighbours (2,1) and (1,2) are still water, so nothing else changes.",
          pseudoLine: 6,
          codeLine: 26,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0],
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: {
                "0,1": "out",
                "1,0": "out",
                "1,1": "out",
                "2,2": "out",
                "2,0": "visited",
                "2,1": "visited",
                "1,2": "visited",
                "0,2": "visited",
                "0,0": "active",
              },
            },
            {
              kind: "hash",
              label: "components",
              entries: [
                { key: "top", value: "(1,1), (1,3), (2,3)", state: "found" },
                { key: "bottom", value: "(3,1), (3,2)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: (2,2) bridges both sides",
          body:
            "Restore (2,2). Its right neighbour (2,3) is in the top component and its bottom neighbour (3,2) is in the bottom component - so this single cell merges top and bottom.\n\n`find(top) == find(bottom)` is now true.",
          pseudoLine: 8,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0],
                [1, 0, 0],
                [0, 0, 1],
              ],
              states: {
                "0,1": "out",
                "1,0": "out",
                "2,2": "out",
                "0,0": "visited",
                "0,2": "visited",
                "1,2": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "1,1": "active",
              },
              caption: "the remaining water is exactly day 3",
            },
            { kind: "calc", left: "find(top)", op: "==", right: "find(bottom)", result: "True" },
          ],
        },
        {
          title: "Return i = 3",
          body:
            "The loop stops at the first connected day, and since we came from the end, it is the last crossable day: 3. Each cell is added once and each union is nearly O(1) - O(row·col·α) overall.",
          pseudoLine: 9,
          codeLine: 29,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(row·col·α) time · O(row·col) space",
            },
          ],
        },
      ],
    },
  ],
};
