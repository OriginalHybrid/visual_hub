import type { Lesson } from "../../lib/types";

export const pathWithMaximumMinimumValue: Lesson = {
  question: 1102,
  statement:
    "You are given an `m × n` integer matrix `grid`. Return the maximum score of a path from the top-left cell `(0, 0)` to the bottom-right cell `(m − 1, n − 1)`, where the score of a path is the minimum value on it. You may move up, down, left or right, and a path never revisits a cell.",
  example: {
    input: "grid = [[5,4,5],[1,2,6],[7,4,6]]",
    output: "4",
    explanation:
      "The path 5 → 4 → 5 → 6 → 6 scores min = 4, and no path can score 5 because both neighbors of the start (4 and 1) are smaller than 5.",
  },
  tags: ["Matrix", "Depth-First Search", "Breadth-First Search", "Binary Search", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "dfs-all-paths",
      name: "Enumerate every path (DFS)",
      tagline: "Walk every simple path to the corner and keep the best weakest cell. Exact, but exponential.",
      time: "exponential",
      space: "O(m·n)",
      pseudocode: [
        "def dfs(r, c, seen):",
        "    if (r, c) is the end:",
        "        return grid[r][c]",
        "    best = 0",
        "    for each neighbor (nr, nc) in bounds and not seen:",
        "        seen.add((nr, nc))",
        "        best = max(best, min(grid[r][c], dfs(nr, nc, seen)))",
        "        seen.remove((nr, nc))",
        "    return best",
        "return dfs(0, 0, {(0, 0)})",
      ],
      code: `def maximum_minimum_path(grid):
    m, n = len(grid), len(grid[0])

    def dfs(r, c, seen):
        if r == m - 1 and c == n - 1:
            return grid[r][c]
        best = 0
        for nr, nc in ((r, c+1), (r+1, c), (r, c-1), (r-1, c)):
            if 0 <= nr < m and 0 <= nc < n and (nr, nc) not in seen:
                seen.add((nr, nc))
                best = max(best, min(grid[r][c], dfs(nr, nc, seen)))
                seen.remove((nr, nc))
        return best

    return dfs(0, 0, {(0, 0)})`,
      steps: [
        {
          title: "Every path has a weakest cell",
          body:
            "The score of a path is its smallest cell, so we want the path whose weakest cell is as large as possible.\n\n`dfs(r, c)` returns the best score any path from `(r, c)` to the corner can achieve. It tries every in-bounds neighbor that is not already on the current path - that is the whole brute force.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "0,0": "active", "2,2": "compare" },
              caption: "start (0,0) → end (2,2), four directions allowed",
            },
            {
              kind: "vars",
              items: [
                { name: "grid[0][0]", value: "5" },
                { name: "grid[2][2]", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Dive right: 5 → 4 → 5 → 6",
          body:
            "The first neighbor tried is always to the right, so the search dives along the top row: `(0,0) → (0,1) → (0,2) → (1,2)`, then down to `(2,2)`.\n\nEach call is pushed onto the recursion stack. Nothing is scored yet - the minimum is computed on the way back up.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,2": "visited", "2,2": "active" },
              caption: "one path is being followed, cell by cell",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2,2)", args: "r=2, c=2", state: "active" },
                { name: "dfs(1,2)", args: "r=1, c=2", state: "waiting" },
                { name: "dfs(0,2)", args: "r=0, c=2", state: "waiting" },
                { name: "dfs(0,1)", args: "r=0, c=1", state: "waiting" },
                { name: "dfs(0,0)", args: "r=0, c=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Corner reached → return 6",
          body:
            "`(2,2)` is the end, so the base case returns its own value, `grid[2][2] = 6`. No minimum yet - this is just the first number bubbling up.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "2,2": "found" },
            },
            { kind: "vars", items: [{ name: "dfs(2, 2)", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Unwind: min(6, 6) = 6 at (1,2)",
          body:
            "Back inside `dfs(1,2)` the child call returned 6. The score of any path through `(1,2)` is capped by its own cell: `min(grid[1][2], 6) = min(6, 6) = 6`.\n\nSo `best` for this call is 6, and 6 is returned upward.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "1,2": "active", "2,2": "found" },
            },
            { kind: "calc", label: "min(grid[1][2], dfs(2,2))", left: "6", op: "min", right: "6", result: "6" },
            { kind: "vars", items: [{ name: "best at (1,2)", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Unwind: min(5, 6) = 5 at (0,2)",
          body:
            "`dfs(0,2)` receives 6, but its own cell is 5. `min(5, 6) = 5` - the path can never score more than its smallest cell, and 5 is now the bottleneck.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "0,2": "active", "1,2": "found", "2,2": "found" },
            },
            { kind: "calc", label: "min(grid[0][2], dfs(1,2))", left: "5", op: "min", right: "6", result: "5" },
            { kind: "vars", items: [{ name: "best at (0,2)", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Unwind: min(4, 5) = 4 at (0,1)",
          body:
            "One level up: the cell is 4 and the branch below returned 5, so `min(4, 5) = 4`.\n\nThe best complete path so far scores 4: 5 → 4 → 5 → 6 → 6.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "0,1": "active", "0,2": "found", "1,2": "found", "2,2": "found" },
            },
            { kind: "calc", label: "min(grid[0][1], dfs(0,2))", left: "4", op: "min", right: "5", result: "4" },
            { kind: "vars", items: [{ name: "best at (0,1)", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Start: min(5, 4) = 4, other branch ≤ 1",
          body:
            "At `(0,0)`: the right branch scored 4, so `min(5, 4) = 4`. Then the down branch is tried: it starts at 1, and every path through it contains that 1, so `min(5, 1) = 1` cannot beat 4.\n\nAll paths have now been tried.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "0,0": "active", "0,1": "found", "0,2": "found", "1,2": "found", "2,2": "found", "1,0": "out" },
            },
            { kind: "calc", label: "right branch", left: "5", op: "min", right: "4", result: "4" },
            {
              kind: "calc",
              label: "down branch",
              left: "5",
              op: "min",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < best 4 - cannot win",
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The search is exhaustive, so the maximum over all paths is 4. The answer is exact - the price is that the number of paths explodes on bigger grids.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,2": "found",
                "2,2": "found",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "muted",
                "2,1": "muted",
              },
              caption: "the winning path: 5 → 4 → 5 → 6 → 6",
            },
            { kind: "answer", label: "return", value: "4", sub: "best minimum over all paths" },
          ],
        },
      ],
    },
    {
      id: "binary-search-reach",
      name: "Binary search the score + DFS",
      tagline: "Guess a score, ask a simple yes/no: can we reach the corner using only cells at least that big?",
      time: "O(m·n·log(m·n))",
      space: "O(m·n)",
      pseudocode: [
        "values = sorted unique grid values <= min(start, end)",
        "can_reach(v): DFS from (0,0) using only cells >= v",
        "lo, hi = 0, len(values) - 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if can_reach(values[mid]):",
        "        lo = mid + 1",
        "    else:",
        "        hi = mid - 1",
        "return values[hi]",
      ],
      code: `def maximum_minimum_path(grid):
    m, n = len(grid), len(grid[0])
    values = sorted({v for row in grid for v in row if v <= min(grid[0][0], grid[-1][-1])})

    def can_reach(v):
        stack, seen = [(0, 0)], {(0, 0)}
        if grid[0][0] < v:
            return False
        while stack:
            r, c = stack.pop()
            if (r, c) == (m - 1, n - 1):
                return True
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < m and 0 <= nc < n and (nr, nc) not in seen and grid[nr][nc] >= v:
                    seen.add((nr, nc))
                    stack.append((nr, nc))
        return False

    lo, hi = 0, len(values) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if can_reach(values[mid]):
            lo = mid + 1
        else:
            hi = mid - 1
    return values[hi]`,
      steps: [
        {
          title: "Candidate scores: values ≤ 5",
          body:
            "The answer must be a cell value on some path, so it is one of the grid's own numbers. It also cannot exceed the smaller corner: every path contains both corners, so `cap = min(5, 6) = 5`.\n\nCollecting the values ≤ 5 gives `[1, 2, 4, 5]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "0,0": "active", "2,2": "compare", "1,2": "muted", "2,0": "muted" },
              caption: "cells above the cap 5 can never be the bottleneck",
            },
            { kind: "calc", label: "cap = min(start, end)", left: "5", op: "min", right: "6", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "values", value: "[1, 2, 4, 5]" },
                { name: "lo", value: "0" },
                { name: "hi", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Probe 1: mid = (0 + 3) // 2 = 1",
          body:
            "Binary search assumes monotonicity: if the corner is reachable with cells ≥ v, it is also reachable with cells ≥ anything smaller. So the set of reachable thresholds is a prefix of `values`.\n\nFirst probe: `mid = 1`, threshold `values[1] = 2`.",
          pseudoLine: 5,
          codeLine: 22,
          visual: [
            { kind: "calc", label: "mid", left: "(0 + 3)", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "0" },
                { name: "hi", value: "3" },
                { name: "v", value: "values[1] = 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Reachable at v = 2",
          body:
            "Start at `(0,0) = 5 ≥ 2` and DFS over cells ≥ 2. One valid walk is 5 → 4 → 5 → 6 → 6, so the corner is reached.\n\nThat means threshold 2 is not too high - the answer is at least 2.",
          pseudoLine: 2,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid (threshold 2)",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,2": "visited",
                "2,2": "found",
                "1,0": "out",
              },
              caption: "one path the search can follow - any path is enough",
            },
            { kind: "vars", items: [{ name: "can_reach(2)", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Reachable → lo = 2",
          body:
            "A reachable threshold is a lower bound, so discard everything at or below it: `lo = mid + 1 = 2`.\n\nThe answer now lies in `values[2..3]`.",
          pseudoLine: 7,
          codeLine: 24,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2", state: "active" },
                { name: "hi", value: "3" },
                { name: "next v", value: "values[2] = 4" },
              ],
            },
          ],
        },
        {
          title: "Probe 2: mid = (2 + 3) // 2 = 2",
          body:
            "The remaining window is indexes 2..3, so `mid = 2` and the threshold to test is `values[2] = 4`.",
          pseudoLine: 5,
          codeLine: 22,
          visual: [
            { kind: "calc", label: "mid", left: "(2 + 3)", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "hi", value: "3" },
                { name: "v", value: "values[2] = 4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Reachable at v = 4",
          body:
            "Same walk, higher bar: 5 → 4 → 5 → 6 → 6 - every cell is ≥ 4, so the corner is still reachable.\n\nScore 4 is therefore possible, and the answer is at least 4.",
          pseudoLine: 2,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid (threshold 4)",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,2": "visited",
                "2,2": "found",
                "1,0": "out",
                "1,1": "out",
              },
              caption: "the bottleneck 4 still lets the path through",
            },
            { kind: "vars", items: [{ name: "can_reach(4)", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Reachable → lo = 3",
          body:
            "Again raise the floor: `lo = mid + 1 = 3`. Only `values[3] = 5` is left to test.",
          pseudoLine: 7,
          codeLine: 24,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3", state: "active" },
                { name: "hi", value: "3" },
                { name: "next v", value: "values[3] = 5" },
              ],
            },
          ],
        },
        {
          title: "Probe 3: mid = (3 + 3) // 2 = 3",
          body: "One index remains in the window, so `mid = 3` and the threshold is `values[3] = 5`.",
          pseudoLine: 5,
          codeLine: 22,
          visual: [
            { kind: "calc", label: "mid", left: "(3 + 3)", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "3" },
                { name: "v", value: "values[3] = 5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Not reachable at v = 5",
          body:
            "The start is 5, which passes, but its only neighbors are 4 and 1 - both below 5 - so the stack empties without ever reaching the corner.\n\nScore 5 is impossible: the path must leave the start, and every exit is cheaper.",
          pseudoLine: 2,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid (threshold 5)",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "0,0": "active", "0,1": "out", "1,0": "out" },
              caption: "both exits from the start are below 5",
            },
            { kind: "vars", items: [{ name: "can_reach(5)", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Not reachable → hi = 2",
          body:
            "The threshold was too high, so everything at or above it is discarded: `hi = mid - 1 = 2`.\n\nNow `lo = 3` is greater than `hi = 2`, and the loop is done.",
          pseudoLine: 9,
          codeLine: 26,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "2", state: "active" },
                { name: "window", value: "empty" },
              ],
            },
          ],
        },
        {
          title: "Return values[2] = 4",
          body:
            "After the loop `hi` points at the largest reachable threshold - index 2 - so the answer is `values[2] = 4`.\n\nThree reachability checks replaced exploring every path, and the count only grows logarithmically with the number of distinct values.",
          pseudoLine: 10,
          codeLine: 27,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,2": "found", "2,2": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(m·n·log(m·n)) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap best-first",
      tagline: "Always expand the most promising frontier cell. The first time the corner pops, its score is the answer.",
      time: "O(m·n·log(m·n))",
      space: "O(m·n)",
      pseudocode: [
        "heap = [(-grid[0][0], 0, 0)]",
        "seen = {(0, 0)}",
        "while heap:",
        "    score, r, c = pop the largest score",
        "    if (r, c) is the end:",
        "        return score",
        "    for each neighbor (nr, nc) not seen:",
        "        seen.add((nr, nc))",
        "        push (-min(score, grid[nr][nc]), nr, nc)",
      ],
      code: `import heapq

def maximum_minimum_path(grid):
    m, n = len(grid), len(grid[0])
    heap = [(-grid[0][0], 0, 0)]
    seen = {(0, 0)}
    while heap:
        neg, r, c = heapq.heappop(heap)
        score = -neg
        if r == m - 1 and c == n - 1:
            return score
        for nr, nc in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
            if 0 <= nr < m and 0 <= nc < n and (nr, nc) not in seen:
                seen.add((nr, nc))
                heapq.heappush(heap, (-min(score, grid[nr][nc]), nr, nc))`,
      steps: [
        {
          title: "Seed the heap with the start",
          body:
            "Each heap entry carries the **best bottleneck** of a known path to a cell. The heap is a max-heap (Python has a min-heap, so scores are stored negated), and the start's score is simply `grid[0][0] = 5`.\n\nWe always pop the largest score - the most promising path - like Dijkstra, but the \"distance\" is a minimum.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "0,0": "active", "2,2": "compare" },
            },
            { kind: "stack", label: "max-heap (score · cell)", topLabel: "next pop", items: [{ value: "5 · (0,0)", state: "active" }] },
            { kind: "vars", items: [{ name: "seen", value: "{(0,0)}" }] },
          ],
        },
        {
          title: "Pop 5 · expand (0,0): min(5, 4) and min(5, 1)",
          body:
            "The start pops with score 5. For each unseen neighbor the new bottleneck is `min(score, grid[neighbor])`: right is `min(5, 4) = 4`, down is `min(5, 1) = 1`.\n\nBoth are pushed. The 4 goes on top of the heap - it is the best path we know.",
          pseudoLine: 9,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "First push is final",
            text: "Pops happen in decreasing score order, so any later path into a cell can only have a lower bottleneck. The moment a cell is pushed, its score is already the best it will ever get - that is why `seen` can be updated immediately.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "0,0": "visited", "0,1": "compare", "1,0": "compare" },
            },
            { kind: "calc", label: "right neighbor", left: "5", op: "min", right: "4", result: "4" },
            { kind: "calc", label: "down neighbor", left: "5", op: "min", right: "1", result: "1" },
            { kind: "stack", label: "max-heap", topLabel: "next pop", items: [{ value: "1 · (1,0)" }, { value: "4 · (0,1)", state: "active" }] },
          ],
        },
        {
          title: "Pop 4 · expand (0,1): min(4, 5) and min(4, 2)",
          body:
            "The largest score is 4 at `(0,1)`. Its unseen neighbors are `(0,2) = 5` and `(1,1) = 2`.\n\n`min(4, 5) = 4` - the bottleneck cannot rise above the 4 we entered with - and `min(4, 2) = 2`. Both are pushed.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "0,1": "visited", "0,2": "compare", "1,1": "compare", "0,0": "muted" },
            },
            { kind: "calc", label: "right neighbor", left: "4", op: "min", right: "5", result: "4" },
            { kind: "calc", label: "down neighbor", left: "4", op: "min", right: "2", result: "2" },
            {
              kind: "stack",
              label: "max-heap",
              topLabel: "next pop",
              items: [{ value: "1 · (1,0)" }, { value: "2 · (1,1)" }, { value: "4 · (0,2)", state: "active" }],
            },
          ],
        },
        {
          title: "Pop 4 · expand (0,2): min(4, 6) = 4",
          body:
            "Next largest is `4` at `(0,2)`. Its only unseen neighbor is `(1,2) = 6`, and `min(4, 6) = 4`.\n\nNotice the 6 does not raise the score: the path already had to cross the 4.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "0,2": "visited", "1,2": "compare", "0,1": "muted", "0,0": "muted" },
            },
            { kind: "calc", label: "down neighbor", left: "4", op: "min", right: "6", result: "4" },
            {
              kind: "stack",
              label: "max-heap",
              topLabel: "next pop",
              items: [{ value: "1 · (1,0)" }, { value: "2 · (1,1)" }, { value: "4 · (1,2)", state: "active" }],
            },
          ],
        },
        {
          title: "Pop 4 · expand (1,2): min(4, 6) = 4",
          body:
            "Pop `4` at `(1,2)`. Its unseen neighbor is the corner `(2,2) = 6`: `min(4, 6) = 4` is pushed.\n\nThe corner is now in the heap - and it is on top.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: { "1,2": "visited", "2,2": "compare", "0,0": "muted", "0,1": "muted", "0,2": "muted" },
            },
            { kind: "calc", label: "down neighbor", left: "4", op: "min", right: "6", result: "4" },
            {
              kind: "stack",
              label: "max-heap",
              topLabel: "next pop",
              items: [{ value: "1 · (1,0)" }, { value: "2 · (1,1)" }, { value: "4 · (2,2)", state: "active" }],
            },
          ],
        },
        {
          title: "Pop the corner → return 4",
          body:
            "The popped cell is `(2,2)`, the end - so its score is the answer: **4**.\n\nWhy is it safe to stop? The heap always pops the path with the largest bottleneck first, so no other path to the corner can score higher. Greedy, and exact.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [5, 4, 5],
                [1, 2, 6],
                [7, 4, 6],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,2": "found",
                "2,2": "found",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "muted",
                "2,1": "muted",
              },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(m·n·log(m·n)) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
