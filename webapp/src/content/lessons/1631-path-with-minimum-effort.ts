import type { Lesson } from "../../lib/types";

export const pathWithMinimumEffort: Lesson = {
  question: 1631,
  statement:
    "You hike from the top-left cell of `heights` to the bottom-right, moving up, down, left or right. A route's effort is the maximum absolute height difference between two consecutive cells on it. Return the minimum effort needed to reach the goal.",
  example: {
    input: "heights = [[1,2,2],[3,8,2],[5,3,5]]",
    output: "2",
    explanation:
      "The route 1 → 3 → 5 → 3 → 5 has consecutive differences 2, 2, 2, 2, so its effort is 2 - and no route does better.",
  },
  tags: ["Array", "Binary Search", "Breadth-First Search", "Union Find", "Heap (Priority Queue)", "Matrix"],
  approaches: [
    {
      id: "binary-search-bfs",
      name: "Binary search + BFS",
      tagline: "Guess an effort limit, BFS to test if the goal is reachable, and halve the range on the answer.",
      time: "O(m · n · log H)",
      space: "O(m · n)",
      pseudocode: [
        "reachable(limit):",
        "    seen, q = {(0,0)}, [(0,0)]",
        "    while q:",
        "        r, c = q.pop_front()",
        "        if (r, c) is the goal: return True",
        "        for each neighbour (nr, nc):",
        "            if inside and unseen and |h[nr][nc] - h[r][c]| <= limit:",
        "                seen.add((nr, nc)); q.push_back((nr, nc))",
        "    return False",
        "lo, hi = 0, max(h) - min(h)",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if reachable(mid): hi = mid",
        "    else: lo = mid + 1",
        "return lo",
      ],
      code: `from collections import deque

def minimum_effort_path(heights):
    rows, cols = len(heights), len(heights[0])

    def reachable(limit):
        seen, q = {(0, 0)}, deque([(0, 0)])
        while q:
            r, c = q.popleft()
            if (r, c) == (rows - 1, cols - 1):
                return True
            for nr, nc in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                if (0 <= nr < rows and 0 <= nc < cols and (nr, nc) not in seen
                        and abs(heights[nr][nc] - heights[r][c]) <= limit):
                    seen.add((nr, nc))
                    q.append((nr, nc))
        return False

    lo, hi = 0, max(map(max, heights)) - min(map(min, heights))
    while lo < hi:
        mid = (lo + hi) // 2
        if reachable(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,
      steps: [
        {
          title: "Binary search the effort",
          body:
            "The answer lies between 0 and the spread of the grid: `hi = max - min = 8 - 1 = 7`, and `lo = 0`.\n\nEach guess `mid` asks one yes/no question: can we cross using only steps whose height difference is at most `mid`? Reachability is monotone - if a limit works, every larger limit works too - so binary search applies.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: { "0,0": "active", "2,2": "compare" },
              caption: "start (0,0) → goal (2,2)",
            },
            { kind: "calc", label: "hi", left: "8", op: "−", right: "1", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "7" },
              ],
            },
          ],
        },
        {
          title: "First guess: mid = 3",
          body:
            "`mid = (0 + 7) // 2 = 3`. The first question: is the goal reachable when no single step may differ by more than 3?",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              label: "mid",
              left: "0 + 7",
              op: "//",
              right: "2",
              result: "3",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "7" },
                { name: "mid", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "BFS with limit 3",
          body:
            "BFS from `(0,0)`, stepping only to neighbours whose height difference is at most 3. The 8 in the middle is walled off (differences 6 and 5), but every other cell is reachable - including the goal.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: {
                "0,0": "active",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "out",
                "1,2": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "found",
              },
              caption: "limit 3: every cell except the 8 is reachable",
            },
            {
              kind: "vars",
              items: [
                { name: "limit", value: "3" },
                { name: "goal", value: "reached", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Reachable → hi = mid = 3",
          body:
            "A limit of 3 works, so the answer is at most 3. Shrink from the top: `hi = 3`. The search window is now `[0, 3]`.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "3", state: "found" },
                { name: "window", value: "[0, 3]" },
              ],
            },
          ],
        },
        {
          title: "Next guess: mid = 1",
          body: "`mid = (0 + 3) // 2 = 1`. Is there a route where every step differs by at most 1?",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "mid", left: "0 + 3", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "3" },
                { name: "mid", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "limit 1: the goal is unreachable",
          body:
            "With limit 1 the BFS only walks 1 → 2 → 2 and down to the 2 at `(1,2)`: the 3 at `(1,0)` needs a step of 2, so the whole bottom half is cut off.\n\nThe queue empties without ever touching `(2,2)`, so `reachable(1)` is `False`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: {
                "0,0": "active",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "out",
                "1,1": "out",
                "1,2": "visited",
                "2,0": "out",
                "2,1": "out",
                "2,2": "out",
              },
              caption: "limit 1: stuck in the top row - |3 − 1| = 2 is too steep",
            },
            {
              kind: "vars",
              items: [
                { name: "limit", value: "1" },
                { name: "goal", value: "unreached", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Not reachable → lo = mid + 1",
          body:
            "A limit of 1 fails, so 1 itself is excluded: `lo = 1 + 1 = 2`. The window is now `[2, 3]`.",
          pseudoLine: 14,
          codeLine: 25,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2", state: "found" },
                { name: "hi", value: "3" },
                { name: "window", value: "[2, 3]" },
              ],
            },
          ],
        },
        {
          title: "Next guess: mid = 2",
          body: "`mid = (2 + 3) // 2 = 2`. One last reachability question.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "mid", left: "2 + 3", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "hi", value: "3" },
                { name: "mid", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "limit 2: the route 1 → 3 → 5 → 3 → 5",
          body:
            "With limit 2 the BFS finds a way through: every step of `1 → 3 → 5 → 3 → 5` differs by exactly 2, so the goal is reached.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: {
                "0,0": "found",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "found",
                "1,1": "out",
                "1,2": "visited",
                "2,0": "found",
                "2,1": "found",
                "2,2": "found",
              },
              caption: "limit 2: the winning route is highlighted",
            },
            {
              kind: "vars",
              items: [
                { name: "limit", value: "2" },
                { name: "goal", value: "reached", state: "found" },
              ],
            },
          ],
        },
        {
          title: "hi = 2, lo = hi → return 2",
          body:
            "Reachable means `hi = 2`. Now `lo = hi = 2`, the loop stops, and `lo` is the smallest workable limit: 2.\n\nWith `H = max - min` the search runs `O(log H)` BFS passes of `O(m · n)` each.",
          pseudoLine: 15,
          codeLine: 26,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(m·n·log H) time · O(m·n) space" }],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find (Kruskal)",
      tagline: "Add edges from the smallest height difference upward; the edge that first connects start and goal is the answer.",
      time: "O(m · n log(m · n))",
      space: "O(m · n)",
      pseudocode: [
        "parent = [0, 1, ..., m*n - 1]",
        "edges = []",
        "for every pair of adjacent cells (a, b):",
        "    edges.append((|height difference|, a, b))",
        "sort edges by weight",
        "for (d, a, b) in edges:",
        "    if union(a, b) and find(start) == find(goal):",
        "        return d",
        "return 0",
      ],
      code: `def minimum_effort_path(heights):
    rows, cols = len(heights), len(heights[0])
    parent = list(range(rows * cols))
    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]
    def union(a, b):
        ra, rb = find(a), find(b)
        parent[ra] = rb
        return ra != rb
    edges = []
    for r in range(rows):
        for c in range(cols):
            if r: edges.append((abs(heights[r][c] - heights[r-1][c]), r*cols+c, (r-1)*cols+c))
            if c: edges.append((abs(heights[r][c] - heights[r][c-1]), r*cols+c, r*cols+c-1))
    edges.sort()
    for d, a, b in edges:
        if union(a, b) and find(0) == find(rows * cols - 1):
            return d
    return 0`,
      steps: [
        {
          title: "Each cell starts alone",
          body:
            "`parent[i] = i` at first: every cell is its own component.\n\nAdding an edge merges two components. A route's effort is the largest edge on it, so the answer is the smallest weight that makes start and goal connected.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: { "0,0": "active", "2,2": "compare" },
              caption: "9 cells, each its own component",
            },
            {
              kind: "vars",
              items: [
                { name: "cells", value: "9" },
                { name: "components", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Weight every shared side",
          body:
            "For each pair of adjacent cells store `(difference, a, b)`. A 3×3 grid has 12 such edges - 6 horizontal and 6 vertical - for example `|3 - 1| = 2` and `|8 - 2| = 6`.",
          pseudoLine: 3,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: { "0,0": "compare", "1,0": "compare", "0,1": "compare", "1,1": "compare" },
              caption: "every shared side becomes a weighted edge",
            },
            { kind: "calc", left: "|3 − 1|", op: "=", right: "2", result: "2" },
            { kind: "calc", left: "|8 − 2|", op: "=", right: "6", result: "6" },
            { kind: "vars", items: [{ name: "edges", value: "12" }] },
          ],
        },
        {
          title: "Sort edges by weight",
          body:
            "Sorting puts the cheapest transitions first: `[0, 0, 1, 2, 2, 2, 2, 3, 5, 5, 6, 6]`.\n\nKruskal consumes them in this order, so the first connection between start and goal uses the smallest possible maximum weight.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "edge weights (sorted)",
              values: [0, 0, 1, 2, 2, 2, 2, 3, 5, 5, 6, 6],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "the next three edges to process are highlighted",
            },
          ],
        },
        {
          title: "Weight 0: merge 2 and 1",
          body:
            "The smallest edge is `(0, 2, 1)`: cells 2 and 1 have equal height 2, so `union` puts them in one component.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: { "0,1": "found", "0,2": "active" },
              caption: "edge (0, 2, 1): |2 − 2| = 0",
            },
            { kind: "vars", items: [{ name: "components", value: "8" }] },
          ],
        },
        {
          title: "Weight 0: merge 5 and 2",
          body:
            "Next `(0, 5, 2)`: cell 5 is the 2 at `(1,2)`. It joins the same component, which is now `{1, 2, 5}`.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: { "0,1": "found", "0,2": "found", "1,2": "active" },
              caption: "edge (0, 5, 2): |2 − 2| = 0",
            },
            { kind: "vars", items: [{ name: "components", value: "7" }] },
          ],
        },
        {
          title: "Weight 1: the start joins",
          body:
            "`(1, 1, 0)`: the start `(0,0)` unions with cell 1. The component grows to `{0, 1, 2, 5}`.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: { "0,0": "active", "0,1": "found", "0,2": "found", "1,2": "found" },
              caption: "edge (1, 1, 0): |2 − 1| = 1",
            },
            { kind: "vars", items: [{ name: "components", value: "6" }] },
          ],
        },
        {
          title: "Weight 2: merge (1,0)",
          body:
            "First weight-2 edge `(2, 3, 0)`: `(1,0)` joins the start component.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "active",
                "1,2": "found",
              },
              caption: "edge (2, 3, 0): |3 − 1| = 2",
            },
            { kind: "vars", items: [{ name: "components", value: "5" }] },
          ],
        },
        {
          title: "Weight 2: merge (2,0)",
          body:
            "`(2, 6, 3)`: `(2,0)` joins through `(1,0)`. The start component now spans the top-left and the bottom-left corner.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,2": "found",
                "2,0": "active",
              },
              caption: "edge (2, 6, 3): |5 − 3| = 2",
            },
            { kind: "vars", items: [{ name: "components", value: "4" }] },
          ],
        },
        {
          title: "Weight 2: merge (2,1)",
          body:
            "`(2, 7, 6)`: `(2,1)` joins. Still not connected to the goal.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,2": "found",
                "2,0": "found",
                "2,1": "active",
              },
              caption: "edge (2, 7, 6): |3 − 5| = 2",
            },
            { kind: "vars", items: [{ name: "components", value: "3" }] },
          ],
        },
        {
          title: "Weight 2: merge (2,2) → connected",
          body:
            "`(2, 8, 7)`: the goal `(2,2)` joins the start's component. Now `find(0) == find(8)` is true, so return this edge's weight: 2.\n\nEvery smaller weight was processed without connecting start and goal - Kruskal stops at the first connection.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "heights",
              rows: [
                [1, 2, 2],
                [3, 8, 2],
                [5, 3, 5],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "muted",
                "1,2": "found",
                "2,0": "found",
                "2,1": "found",
                "2,2": "active",
              },
              caption: "edge (2, 8, 7): |5 − 3| = 2 connects start and goal",
            },
            { kind: "vars", items: [{ name: "components", value: "2" }] },
            { kind: "answer", label: "return", value: "2", sub: "O(m·n log(m·n)) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "dijkstra",
      name: "Dijkstra (min-heap)",
      tagline: "Expand the cell with the smallest effort so far; the first pop of the goal is already optimal.",
      time: "O(m · n log(m · n))",
      space: "O(m · n)",
      pseudocode: [
        "dist = grid of ∞; dist[0][0] = 0",
        "heap = [(0, 0, 0)]",
        "while heap:",
        "    d, r, c = heappop(heap)",
        "    if d > dist[r][c]: continue",
        "    if (r, c) is the goal: return d",
        "    for each neighbour (nr, nc):",
        "        nd = max(d, |h[nr][nc] - h[r][c]|)",
        "        if nd < dist[nr][nc]:",
        "            dist[nr][nc] = nd",
        "            heappush(heap, (nd, nr, nc))",
        "return 0",
      ],
      code: `import heapq

def minimum_effort_path(heights):
    rows, cols = len(heights), len(heights[0])
    dist = [[float("inf")] * cols for _ in range(rows)]
    dist[0][0] = 0
    heap = [(0, 0, 0)]                        # (effort, row, col)
    while heap:
        d, r, c = heapq.heappop(heap)
        if d > dist[r][c]:
            continue                         # stale entry
        if (r, c) == (rows - 1, cols - 1):
            return d
        for nr, nc in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
            if 0 <= nr < rows and 0 <= nc < cols:
                nd = max(d, abs(heights[nr][nc] - heights[r][c]))
                if nd < dist[nr][nc]:
                    dist[nr][nc] = nd
                    heapq.heappush(heap, (nd, nr, nc))
    return 0`,
      steps: [
        {
          title: "Seed dist and the heap",
          body:
            "`dist[r][c]` is the best effort found so far for reaching `(r, c)`: all `∞` except `dist[0][0] = 0`. The min-heap starts with the single entry `(0, 0, 0)` - `(effort, row, col)`.\n\nA heap always pops the smallest effort, which is the heart of Dijkstra.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "0,0": "active" },
              caption: "dist[r][c] = best known effort to reach (r, c)",
            },
            { kind: "array", label: "heap", values: ["(0,0,0)"], states: { 0: "active" }, caption: "smallest first" },
          ],
        },
        {
          title: "Pop (0,0,0): relax the neighbours",
          body:
            "Effort 0 at the start. The effort of entering a neighbour is `max(d, |height difference|)`: `max(0, |2 - 1|) = 1` for `(0,1)` and `max(0, |3 - 1|) = 2` for `(1,0)`.\n\nBoth values are written to `dist` and pushed onto the heap.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 1, "∞"],
                [2, "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare" },
            },
            { kind: "calc", label: "(0,1)", left: "max(0, 1)", op: "=", right: "1", result: "1" },
            { kind: "calc", label: "(1,0)", left: "max(0, 2)", op: "=", right: "2", result: "2" },
            { kind: "array", label: "heap", values: ["(1,0,1)", "(2,1,0)"], caption: "smallest first" },
          ],
        },
        {
          title: "Pop (1,0,1): process (0,1)",
          body:
            "The smallest entry is effort 1 at `(0,1)`. Relax its neighbours: `(0,2)` gets `max(1, |2 - 2|) = 1`, and `(1,1)` gets `max(1, |8 - 2|) = 6`.\n\nThe start is not improved (`max(1, 1) = 1`, no better than 0).",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 1, 1],
                [2, 6, "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "0,1": "active", "0,2": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "(0,2)", left: "max(1, 0)", op: "=", right: "1", result: "1" },
            { kind: "calc", label: "(1,1)", left: "max(1, 6)", op: "=", right: "6", result: "6" },
            {
              kind: "array",
              label: "heap",
              values: ["(1,0,2)", "(2,1,0)", "(6,1,1)"],
              caption: "smallest first",
            },
          ],
        },
        {
          title: "Pop (1,0,2): process (0,2)",
          body:
            "Effort 1 at `(0,2)`: the unvisited neighbour `(1,2)` gets `max(1, |2 - 2|) = 1`. The 8 and the start are not improved.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 1, 1],
                [2, 6, 1],
                ["∞", "∞", "∞"],
              ],
              states: { "0,2": "active", "1,2": "compare" },
            },
            { kind: "calc", label: "(1,2)", left: "max(1, 0)", op: "=", right: "1", result: "1" },
            {
              kind: "array",
              label: "heap",
              values: ["(1,1,2)", "(2,1,0)", "(6,1,1)"],
              caption: "smallest first",
            },
          ],
        },
        {
          title: "Pop (1,1,2): process (1,2)",
          body:
            "Effort 1 at `(1,2)`: the goal gets `max(1, |5 - 2|) = 3`, pushed as `(3, 2, 2)`. The 8 would need `max(1, 6) = 6`, not better than its current 6.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 1, 1],
                [2, 6, 1],
                ["∞", "∞", 3],
              ],
              states: { "1,2": "active", "2,2": "compare" },
            },
            { kind: "calc", label: "(2,2)", left: "max(1, 3)", op: "=", right: "3", result: "3" },
            {
              kind: "array",
              label: "heap",
              values: ["(2,1,0)", "(3,2,2)", "(6,1,1)"],
              caption: "smallest first",
            },
          ],
        },
        {
          title: "Pop (2,1,0): process (1,0)",
          body:
            "Effort 2 at `(1,0)`. `(2,0)` gets `max(2, |5 - 3|) = 2`. The 8 improves from 6 to `max(2, |8 - 3|) = 5`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 1, 1],
                [2, 5, 1],
                [2, "∞", 3],
              ],
              states: { "1,0": "active", "2,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "(2,0)", left: "max(2, 2)", op: "=", right: "2", result: "2" },
            { kind: "calc", label: "(1,1)", left: "max(2, 5)", op: "=", right: "5", result: "5" },
            {
              kind: "array",
              label: "heap",
              values: ["(2,2,0)", "(3,2,2)", "(5,1,1)", "(6,1,1)"],
              caption: "smallest first",
            },
          ],
        },
        {
          title: "Pop (2,2,0): process (2,0)",
          body: "Effort 2 at `(2,0)`: `(2,1)` gets `max(2, |3 - 5|) = 2`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 1, 1],
                [2, 5, 1],
                [2, 2, 3],
              ],
              states: { "2,0": "active", "2,1": "compare" },
            },
            { kind: "calc", label: "(2,1)", left: "max(2, 2)", op: "=", right: "2", result: "2" },
            {
              kind: "array",
              label: "heap",
              values: ["(2,2,1)", "(3,2,2)", "(5,1,1)", "(6,1,1)"],
              caption: "smallest first",
            },
          ],
        },
        {
          title: "Pop (2,2,1): process (2,1)",
          body:
            "Effort 2 at `(2,1)`: the goal improves from 3 to `max(2, |5 - 3|) = 2`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 1, 1],
                [2, 5, 1],
                [2, 2, 2],
              ],
              states: { "2,1": "active", "2,2": "compare" },
            },
            { kind: "calc", label: "(2,2)", left: "max(2, 2)", op: "=", right: "2", result: "2" },
            {
              kind: "array",
              label: "heap",
              values: ["(2,2,2)", "(3,2,2)", "(5,1,1)", "(6,1,1)"],
              caption: "smallest first",
            },
          ],
        },
        {
          title: "Pop (2,2,2): goal reached → return 2",
          body:
            "The smallest entry is now the goal itself, with effort 2. Dijkstra guarantees the first pop of a cell is optimal, so return 2.\n\nEach cell is settled once and each edge is relaxed at most twice: `O(m · n log(m · n))`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dist (final)",
              rows: [
                [0, 1, 1],
                [2, 5, 1],
                [2, 2, 2],
              ],
              states: { "2,2": "found" },
              caption: "dist[2][2] = 2 is the answer",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(m·n log(m·n)) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
