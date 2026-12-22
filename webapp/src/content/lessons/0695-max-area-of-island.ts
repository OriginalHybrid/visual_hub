import type { Lesson } from "../../lib/types";

/** Canonical LeetCode example grid (8 × 13). */
const GRID: number[][] = [
  [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
  [0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0],
  [0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
];

export const maxAreaOfIsland: Lesson = {
  question: 695,
  statement:
    "Given an `m × n` binary matrix `grid`, return the maximum area of an island. An island is a group of `1`s connected 4-directionally (up, down, left, right) and its area is the number of cells it contains. If there is no island, return 0.",
  example: {
    input:
      "grid = [[0,0,1,0,0,0,0,1,0,0,0,0,0], [0,0,0,0,0,0,0,1,1,1,0,0,0], [0,1,1,0,1,0,0,0,0,0,0,0,0], [0,1,0,0,1,1,0,0,1,0,1,0,0], [0,1,0,0,1,1,0,0,1,1,1,0,0], [0,0,0,0,0,0,0,0,0,0,1,0,0], [0,0,0,0,0,0,0,1,1,1,0,0,0], [0,0,0,0,0,0,0,1,1,0,0,0,0]]",
    output: "6",
    explanation:
      "The largest island has 6 cells: (3,8), (4,8), (4,9), (4,10), (3,10) and (5,10). All other islands are smaller.",
  },
  tags: ["Array", "Matrix", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "recount-every-cell",
      name: "Recount from every cell",
      tagline: "No memory: every land cell re-explores its whole island and counts it again.",
      time: "O((m·n)²)",
      space: "O(m·n)",
      pseudocode: [
        "best = 0",
        "for r in rows, for c in cols:",
        "    if grid[r][c] == 1:",
        "        area = recount(r, c)      # fresh search every time",
        "        best = max(best, area)    # area is known first",
        "return best",
        "",
        "recount(r, c):",
        "    seen = set(); stack = [(r, c)]",
        "    while stack:",
        "        i, j = stack.pop()",
        "        if (i, j) in seen or grid[i][j] == 0: continue",
        "        seen.add((i, j))",
        "        push the 4 in-bounds neighbours",
        "    return len(seen)",
      ],
      code: `def max_area_of_island(grid):
    rows, cols = len(grid), len(grid[0])

    def recount(r, c):
        seen, stack = set(), [(r, c)]
        while stack:
            i, j = stack.pop()
            if (i, j) in seen or grid[i][j] == 0:
                continue
            seen.add((i, j))
            for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                ni, nj = i + di, j + dj
                if 0 <= ni < rows and 0 <= nj < cols:
                    stack.append((ni, nj))
        return len(seen)

    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                best = max(best, recount(r, c))
    return best`,
      steps: [
        {
          title: "Every land cell recounts its island",
          body:
            "The most literal plan: scan the grid, and whenever a cell holds `1`, measure its island with a completely fresh search - a new `seen` set and a new stack. Nothing is remembered between searches, so an island is measured once for every cell it contains.\n\n`best` starts at 0 and only grows.",
          pseudoLine: 2,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "active" },
              caption: "1 = land · 0 = water · the scan runs in reading order",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "(0,2) is land → seed the search",
          body:
            "The scan reaches (0,2), the first `1` in reading order. `recount(0,2)` starts with `stack = [(0,2)]` and an empty `seen` set.\n\nThe stack is the to-do list - nothing has been counted yet.",
          pseudoLine: 9,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,2": "active" } },
            { kind: "stack", label: "stack", items: [{ value: "(0,2)" }], topLabel: "pop" },
          ],
        },
        {
          title: "Pop (0,2): one cell counted",
          body:
            "Pop (0,2): it is not in `seen` and it is land, so it is added. All four neighbours are water, so nothing new is pushed and the stack empties.\n\n`recount` returns `len(seen) = 1`.",
          pseudoLine: 15,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,2": "visited" } },
            { kind: "stack", label: "stack", items: [], topLabel: "pop" },
            { kind: "vars", items: [{ name: "len(seen)", value: "1", state: "active" }] },
          ],
        },
        {
          title: "best = max(0, 1) = 1",
          body:
            "The area is already known - now compare it with the record: `max(0, 1) = 1`, so `best` becomes 1.\n\nOne island measured; the scan moves on.",
          pseudoLine: 5,
          codeLine: 21,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,2": "found" } },
            {
              kind: "calc",
              left: "0",
              op: "max",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "best was 0 → now 1",
            },
          ],
        },
        {
          title: "(0,7): area 4 → best 4",
          body:
            "The next `1` is (0,7). This search reaches (1,7), then (1,8) and (1,9) - four cells - so `len(seen) = 4`.\n\nOnly then the comparison: `max(1, 4) = 4`.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "found", "0,7": "visited", "1,7": "visited", "1,8": "visited", "1,9": "visited" },
            },
            { kind: "vars", items: [{ name: "len(seen)", value: "4", state: "active" }] },
            { kind: "calc", left: "1", op: "max", right: "4", result: "4", verdict: "match", verdictText: "new best" },
          ],
        },
        {
          title: "(2,4): area 5 → best 5",
          body:
            "Further along, the island around (2,4) measures 5 cells (the small one at (2,1) also measured 4 and changed nothing). `max(4, 5) = 5` - the record improves again.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,2": "found",
                "0,7": "found",
                "1,7": "found",
                "1,8": "found",
                "1,9": "found",
                "2,1": "found",
                "2,2": "found",
                "3,1": "found",
                "4,1": "found",
                "2,4": "visited",
                "3,4": "visited",
                "3,5": "visited",
                "4,4": "visited",
                "4,5": "visited",
              },
            },
            { kind: "vars", items: [{ name: "len(seen)", value: "5", state: "active" }] },
            { kind: "calc", left: "4", op: "max", right: "5", result: "5", verdict: "match", verdictText: "new best" },
          ],
        },
        {
          title: "(3,8): the winner, area 6",
          body:
            "The island that starts at (3,8) is the largest: (4,8), (4,9), (4,10), (3,10) and (5,10) are all reachable - six cells in total.\n\n`max(5, 6) = 6`. No later island measures more.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,2": "found",
                "0,7": "found",
                "1,7": "found",
                "1,8": "found",
                "1,9": "found",
                "2,1": "found",
                "2,2": "found",
                "3,1": "found",
                "4,1": "found",
                "2,4": "found",
                "3,4": "found",
                "3,5": "found",
                "4,4": "found",
                "4,5": "found",
                "3,8": "visited",
                "3,10": "visited",
                "4,8": "visited",
                "4,9": "visited",
                "4,10": "visited",
                "5,10": "visited",
              },
            },
            { kind: "vars", items: [{ name: "len(seen)", value: "6", state: "active" }] },
            { kind: "calc", left: "5", op: "max", right: "6", result: "6", verdict: "match", verdictText: "new best" },
          ],
        },
        {
          title: "Same island, counted again from (4,9)",
          body:
            "This is the cost of having no memory: the scan later reaches (4,9), part of the same island, and `recount(4,9)` explores the same six cells from scratch. It returns 6 again.\n\n`max(6, 6) = 6` - all that work changed nothing.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,2": "found",
                "0,7": "found",
                "1,7": "found",
                "1,8": "found",
                "1,9": "found",
                "2,1": "found",
                "2,2": "found",
                "3,1": "found",
                "4,1": "found",
                "2,4": "found",
                "3,4": "found",
                "3,5": "found",
                "4,4": "found",
                "4,5": "found",
                "3,8": "visited",
                "3,10": "visited",
                "4,8": "visited",
                "4,9": "active",
                "4,10": "visited",
                "5,10": "visited",
              },
            },
            { kind: "calc", left: "6", op: "max", right: "6", result: "6", verdictText: "no change" },
          ],
        },
        {
          title: "Return best = 6",
          body:
            "The scan ends after the last island and returns `best = 6`.\n\nAll 25 land cells triggered a full search, and the big island alone was measured six separate times - correct, but quadratic in the worst case.",
          pseudoLine: 6,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "grid (final)",
              rows: GRID,
              states: {
                "0,2": "found",
                "0,7": "found",
                "1,7": "found",
                "1,8": "found",
                "1,9": "found",
                "2,1": "found",
                "2,2": "found",
                "3,1": "found",
                "4,1": "found",
                "2,4": "found",
                "3,4": "found",
                "3,5": "found",
                "4,4": "found",
                "4,5": "found",
                "3,8": "found",
                "3,10": "found",
                "4,8": "found",
                "4,9": "found",
                "4,10": "found",
                "5,10": "found",
                "6,7": "found",
                "6,8": "found",
                "6,9": "found",
                "7,7": "found",
                "7,8": "found",
              },
            },
            { kind: "answer", label: "return", value: "6", sub: "the largest island has 6 cells" },
          ],
        },
      ],
    },
    {
      id: "dfs-flood-fill",
      name: "DFS flood fill",
      tagline: "Scan for land, then sink the whole island recursively and return its area.",
      time: "O(m·n)",
      space: "O(m·n) worst case for the call stack",
      pseudocode: [
        "best = 0",
        "for r in rows, for c in cols:",
        "    if grid[r][c] == 1:",
        "        area = sink(r, c)",
        "        best = max(best, area)",
        "return best",
        "",
        "sink(r, c):",
        "    if outside grid or grid[r][c] == 0: return 0",
        "    grid[r][c] = 0            # sunk: never counted again",
        "    area = 1",
        "    for each of 4 directions:",
        "        area += sink(r + dr, c + dc)",
        "    return area",
      ],
      code: `def max_area_of_island(grid):
    rows, cols = len(grid), len(grid[0])

    def sink(r, c):
        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] == 0:
            return 0
        grid[r][c] = 0
        area = 1
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            area += sink(r + dr, c + dc)
        return area

    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                best = max(best, sink(r, c))
    return best`,
      steps: [
        {
          title: "Sink each island exactly once",
          body:
            "Same scan, but the search now *mutates* the grid: every land cell it visits is overwritten with 0. An island literally disappears the first time it is measured, so no cell can ever start a second search.\n\n`sink` returns the area it collected; `best` keeps the record.",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "active" },
              caption: "visited cells will turn 0 in the code - the shading shows it here",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "(0,2): sink it, area 1",
          body:
            "At (0,2) the guard passes - inside the grid and still `1` - so the cell is set to 0 and `area` starts at 1. Its neighbours are all water, so no recursive call is made.\n\nThe frame returns 1.",
          pseudoLine: 10,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,2": "visited" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "sink(0, 2)", args: "area = 1 → return 1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "area", value: "1", state: "active" }] },
          ],
        },
        {
          title: "best = max(0, 1) = 1",
          body:
            "The returned area is compared with the record: `max(0, 1) = 1`.\n\nNote the order - the call finished and produced 1 before the max ran.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,2": "found" } },
            {
              kind: "calc",
              left: "0",
              op: "max",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "best was 0 → now 1",
            },
          ],
        },
        {
          title: "(0,7): the recursion collects 4",
          body:
            "sink(0,7) marks its cell, then recurses down into (1,7), which recurses right into (1,8), then (1,9). Each frame adds its own 1 on the way back: `1 + 1 + 1 + 1 = 4`.\n\nThe stack below shows the deepest moment - the top frame is the one running.",
          pseudoLine: 13,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "found", "0,7": "visited", "1,7": "visited", "1,8": "visited", "1,9": "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sink(1, 9)", args: "no land left", state: "active" },
                { name: "sink(1, 8)", args: "waiting on right", state: "waiting" },
                { name: "sink(1, 7)", args: "waiting on right", state: "waiting" },
                { name: "sink(0, 7)", args: "waiting on down", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "area", value: "4", state: "active" }] },
          ],
        },
        {
          title: "best = max(1, 4) = 4",
          body:
            "The recursion unwinds with 4, and only now the record is updated: `max(1, 4) = 4`.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,2": "found", "0,7": "found", "1,7": "found", "1,8": "found", "1,9": "found" } },
            { kind: "calc", left: "1", op: "max", right: "4", result: "4", verdict: "match", verdictText: "new best" },
          ],
        },
        {
          title: "(2,4): area 5 → best 5",
          body:
            "The next island, around (2,4), sinks to five cells. `max(4, 5) = 5` - a new record.",
          pseudoLine: 13,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,2": "found",
                "0,7": "found",
                "1,7": "found",
                "1,8": "found",
                "1,9": "found",
                "2,1": "found",
                "2,2": "found",
                "3,1": "found",
                "4,1": "found",
                "2,4": "visited",
                "3,4": "visited",
                "3,5": "visited",
                "4,4": "visited",
                "4,5": "visited",
              },
            },
            { kind: "vars", items: [{ name: "area", value: "5", state: "active" }] },
            { kind: "calc", left: "4", op: "max", right: "5", result: "5", verdict: "match", verdictText: "new best" },
          ],
        },
        {
          title: "(3,8): the deepest island, area 6",
          body:
            "From (3,8) the search reaches (4,8), (4,9), (4,10), then down to (5,10) and up to (3,10) - six cells. At the bottom, the call stack is five frames deep.\n\nEvery visited cell is now 0, so the scan will never enter this island again.",
          pseudoLine: 12,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,2": "found",
                "0,7": "found",
                "1,7": "found",
                "1,8": "found",
                "1,9": "found",
                "2,1": "found",
                "2,2": "found",
                "3,1": "found",
                "4,1": "found",
                "2,4": "found",
                "3,4": "found",
                "3,5": "found",
                "4,4": "found",
                "4,5": "found",
                "3,8": "visited",
                "3,10": "visited",
                "4,8": "visited",
                "4,9": "visited",
                "4,10": "visited",
                "5,10": "visited",
              },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sink(5, 10)", args: "no land left", state: "active" },
                { name: "sink(4, 10)", args: "waiting on down", state: "waiting" },
                { name: "sink(4, 9)", args: "waiting on right", state: "waiting" },
                { name: "sink(4, 8)", args: "waiting on right", state: "waiting" },
                { name: "sink(3, 8)", args: "waiting on down", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "area", value: "6", state: "active" }] },
          ],
        },
        {
          title: "best = max(5, 6) = 6",
          body:
            "The six cells unwind back to the scan line and `max(5, 6) = 6` takes the record.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "3,8": "found", "3,10": "found", "4,8": "found", "4,9": "found", "4,10": "found", "5,10": "found" },
            },
            { kind: "calc", left: "5", op: "max", right: "6", result: "6", verdict: "match", verdictText: "new best" },
          ],
        },
        {
          title: "Last island: 5 → best stays 6",
          body:
            "The final island around (6,7) measures 5. `max(6, 5) = 6` - the record does not move.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,2": "found",
                "0,7": "found",
                "1,7": "found",
                "1,8": "found",
                "1,9": "found",
                "2,1": "found",
                "2,2": "found",
                "3,1": "found",
                "4,1": "found",
                "2,4": "found",
                "3,4": "found",
                "3,5": "found",
                "4,4": "found",
                "4,5": "found",
                "3,8": "found",
                "3,10": "found",
                "4,8": "found",
                "4,9": "found",
                "4,10": "found",
                "5,10": "found",
                "6,7": "visited",
                "6,8": "visited",
                "6,9": "visited",
                "7,7": "visited",
                "7,8": "visited",
              },
            },
            { kind: "calc", left: "6", op: "max", right: "5", result: "6", verdictText: "no change" },
          ],
        },
        {
          title: "Return best = 6",
          body:
            "Every cell is scanned once and sunk at most once, so the whole grid costs O(m·n).\n\nThe recursion depth can still reach m·n on a snake-shaped island - the next approach removes that risk.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid (final)",
              rows: GRID,
              states: {
                "0,2": "found",
                "0,7": "found",
                "1,7": "found",
                "1,8": "found",
                "1,9": "found",
                "2,1": "found",
                "2,2": "found",
                "3,1": "found",
                "4,1": "found",
                "2,4": "found",
                "3,4": "found",
                "3,5": "found",
                "4,4": "found",
                "4,5": "found",
                "3,8": "found",
                "3,10": "found",
                "4,8": "found",
                "4,9": "found",
                "4,10": "found",
                "5,10": "found",
                "6,7": "found",
                "6,8": "found",
                "6,9": "found",
                "7,7": "found",
                "7,8": "found",
              },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(m·n) time · O(m·n) stack" },
          ],
        },
      ],
    },
    {
      id: "bfs-flood-fill",
      name: "BFS flood fill",
      tagline: "Sink an island with a queue - same O(m·n), no recursion depth to worry about.",
      time: "O(m·n)",
      space: "O(m·n) worst case for the queue",
      pseudocode: [
        "best = 0",
        "for r in rows, for c in cols:",
        "    if grid[r][c] == 0: continue",
        "    grid[r][c] = 0; q = [(r, c)]; area = 1",
        "    while q:",
        "        i, j = q.popleft()",
        "        for each neighbour (ni, nj):",
        "            if in bounds and grid[ni][nj] == 1:",
        "                grid[ni][nj] = 0",
        "                area += 1",
        "                q.append((ni, nj))",
        "    best = max(best, area)",
        "return best",
      ],
      code: `from collections import deque

def max_area_of_island(grid):
    rows, cols = len(grid), len(grid[0])
    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 0:
                continue
            grid[r][c] = 0
            q = deque([(r, c)])
            area = 1
            while q:
                i, j = q.popleft()
                for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    ni, nj = i + di, j + dj
                    if 0 <= ni < rows and 0 <= nj < cols and grid[ni][nj] == 1:
                        grid[ni][nj] = 0
                        area += 1
                        q.append((ni, nj))
            best = max(best, area)
    return best`,
      steps: [
        {
          title: "A queue instead of a call stack",
          body:
            "The same sinking idea, but the frontier lives in a deque: seed it with one cell, then repeatedly pop the front and push every land neighbour. Marking happens on **enqueue**, so a cell can never enter the queue twice.\n\nNo recursion means no depth limit - on a huge snake-shaped island DFS could overflow the stack, BFS cannot.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "active" },
              caption: "the scan starts at the first land cell in reading order",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "(0,2): seed, pop, done - area 1",
          body:
            "(0,2) is land: mark it 0, set `q = [(0,2)]` and `area = 1`. Popping it finds only water around, so nothing is appended and the queue empties.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,2": "visited" } },
            { kind: "array", label: "queue", values: [], caption: "front on the left · popleft() takes index 0" },
            { kind: "vars", items: [{ name: "area", value: "1", state: "active" }] },
          ],
        },
        {
          title: "best = max(0, 1) = 1",
          body: "The island is fully drained, so only now the area is compared: `max(0, 1) = 1`.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,2": "found" } },
            {
              kind: "calc",
              left: "0",
              op: "max",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "best was 0 → now 1",
            },
          ],
        },
        {
          title: "(0,7): the wave spreads to (1,7)",
          body:
            "Seed the queue at (0,7) and pop it: the down neighbour (1,7) is land, so it is marked and appended, and `area` becomes 2.\n\nThe queue now holds the next frontier.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "0,2": "found", "0,7": "visited", "1,7": "active" } },
            { kind: "array", label: "queue", values: ["(1,7)"] },
            { kind: "vars", items: [{ name: "area", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Queue drains: area 4 → best 4",
          body:
            "Pop (1,7): its right neighbour (1,8) is land → mark it, `area = 3`, append. Pop (1,8): (1,9) → `area = 4`. Pop (1,9): nothing. Queue empty.\n\nThen `max(1, 4) = 4`.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,2": "found", "0,7": "visited", "1,7": "visited", "1,8": "visited", "1,9": "visited" },
            },
            { kind: "array", label: "queue", values: [], caption: "empty → while ends" },
            { kind: "vars", items: [{ name: "area", value: "4", state: "active" }] },
            { kind: "calc", left: "1", op: "max", right: "4", result: "4", verdict: "match", verdictText: "new best" },
          ],
        },
        {
          title: "(2,4): area 5 → best 5",
          body: "The island around (2,4) drains to five cells. `max(4, 5) = 5`.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,2": "found",
                "0,7": "found",
                "1,7": "found",
                "1,8": "found",
                "1,9": "found",
                "2,1": "found",
                "2,2": "found",
                "3,1": "found",
                "4,1": "found",
                "2,4": "visited",
                "3,4": "visited",
                "3,5": "visited",
                "4,4": "visited",
                "4,5": "visited",
              },
            },
            { kind: "vars", items: [{ name: "area", value: "5", state: "active" }] },
            { kind: "calc", left: "4", op: "max", right: "5", result: "5", verdict: "match", verdictText: "new best" },
          ],
        },
        {
          title: "(3,8): area 6 → best 6",
          body:
            "The queue flattens the biggest island level by level: (4,8), then (4,9), then (4,10), then (5,10) and (3,10) together - at that moment the queue holds two cells. Six cells in total.\n\n`max(5, 6) = 6`.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,2": "found",
                "0,7": "found",
                "1,7": "found",
                "1,8": "found",
                "1,9": "found",
                "2,1": "found",
                "2,2": "found",
                "3,1": "found",
                "4,1": "found",
                "2,4": "found",
                "3,4": "found",
                "3,5": "found",
                "4,4": "found",
                "4,5": "found",
                "3,8": "visited",
                "3,10": "visited",
                "4,8": "visited",
                "4,9": "visited",
                "4,10": "visited",
                "5,10": "visited",
              },
            },
            { kind: "array", label: "queue", values: ["(5,10)", "(3,10)"], caption: "two neighbours of (4,10) waiting" },
            { kind: "calc", left: "5", op: "max", right: "6", result: "6", verdict: "match", verdictText: "new best" },
          ],
        },
        {
          title: "Last island: 5 → best stays 6",
          body: "The final island around (6,7) drains to 5 cells. `max(6, 5) = 6` - no change.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: {
                "0,2": "found",
                "0,7": "found",
                "1,7": "found",
                "1,8": "found",
                "1,9": "found",
                "2,1": "found",
                "2,2": "found",
                "3,1": "found",
                "4,1": "found",
                "2,4": "found",
                "3,4": "found",
                "3,5": "found",
                "4,4": "found",
                "4,5": "found",
                "3,8": "found",
                "3,10": "found",
                "4,8": "found",
                "4,9": "found",
                "4,10": "found",
                "5,10": "found",
                "6,7": "visited",
                "6,8": "visited",
                "6,9": "visited",
                "7,7": "visited",
                "7,8": "visited",
              },
            },
            { kind: "calc", left: "6", op: "max", right: "5", result: "6", verdictText: "no change" },
          ],
        },
        {
          title: "Return best = 6",
          body:
            "Every cell is enqueued at most once and dequeued at most once, so the grid is processed in O(m·n) time with no recursion at all.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "grid (final)",
              rows: GRID,
              states: {
                "0,2": "found",
                "0,7": "found",
                "1,7": "found",
                "1,8": "found",
                "1,9": "found",
                "2,1": "found",
                "2,2": "found",
                "3,1": "found",
                "4,1": "found",
                "2,4": "found",
                "3,4": "found",
                "3,5": "found",
                "4,4": "found",
                "4,5": "found",
                "3,8": "found",
                "3,10": "found",
                "4,8": "found",
                "4,9": "found",
                "4,10": "found",
                "5,10": "found",
                "6,7": "found",
                "6,8": "found",
                "6,9": "found",
                "7,7": "found",
                "7,8": "found",
              },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(m·n) time · O(m·n) queue" },
          ],
        },
      ],
    },
  ],
};
