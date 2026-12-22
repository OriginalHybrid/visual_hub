import type { Lesson } from "../../lib/types";

export const asFarFromLandAsPossible: Lesson = {
  question: 1162,
  statement:
    "Given an `n x n` grid containing only 0s (water) and 1s (land), return the largest Manhattan distance from a water cell to its nearest land cell. The distance between two cells is `|x0 - x1| + |y0 - y1|`. If the grid has no land or no water, return `-1`.",
  example: {
    input: "grid = [[1,0,1],[0,0,0],[1,0,1]]",
    output: "2",
    explanation: "The center cell (1, 1) is 2 steps from every corner of land - the furthest any water cell gets.",
  },
  tags: ["Array", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every water cell, measure the distance to every land cell and keep the smallest; then keep the largest of those.",
      time: "O((m·n)²)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "for each water cell (i, j):",
        "    nearest = infinity",
        "    for each land cell (x, y):",
        "        d = |i - x| + |j - y|",
        "        nearest = min(nearest, d)",
        "    best = max(best, nearest)",
        "return best",
      ],
      code: `def max_distance(grid):
    n = len(grid)
    best = -1
    for i in range(n):
        for j in range(n):
            if grid[i][j] == 1:
                continue
            nearest = float("inf")
            for x in range(n):
                for y in range(n):
                    if grid[x][y] == 1:
                        d = abs(i - x) + abs(j - y)
                        nearest = min(nearest, d)
            if nearest < float("inf"):
                best = max(best, nearest)
    return best`,
      steps: [
        {
          title: "First water cell: (0, 1)",
          body:
            "The loops walk the grid in reading order. (0, 0) is land, so it is skipped; the first water cell is (0, 1) on the top edge.\n\nFor this cell we measure the distance to every land cell and keep the smallest one in `nearest`. `best` starts at -1 because no water cell has been scored yet.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found", "0,1": "active" },
              caption: "green = land · outlined = the water cell being scored",
            },
            {
              kind: "vars",
              label: "cell (0, 1)",
              items: [
                { name: "best", value: "-1" },
                { name: "nearest", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Distance to (0,0): 0 + 1 = 1",
          body:
            "Take the first land cell, the top-left corner (0, 0). Manhattan distance is the row gap plus the column gap: |0 - 0| = 0 rows and |1 - 0| = 1 column, so `d = 0 + 1 = 1`.\n\nIt is the first candidate, so `nearest` drops from ∞ to 1.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "compare", "0,1": "active", "0,2": "found", "2,0": "found", "2,2": "found" },
            },
            {
              kind: "calc",
              label: "d = row gap + column gap",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 < ∞ → nearest = 1",
            },
            { kind: "vars", items: [{ name: "nearest", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Distance to (0,2): 0 + 1 = 1",
          body:
            "Next land is (0, 2), same row as the water cell: row gap |0 - 0| = 0, column gap |1 - 2| = 1, so `d = 0 + 1 = 1` again.\n\n`min(1, 1) = 1` - a tie changes nothing.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,1": "active", "0,2": "compare", "2,0": "found", "2,2": "found" },
            },
            {
              kind: "calc",
              label: "d = row gap + column gap",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "too-big",
              verdictText: "not smaller than nearest 1 → keep 1",
            },
            { kind: "vars", items: [{ name: "nearest", value: "1" }] },
          ],
        },
        {
          title: "Bottom corners: 2 + 1 = 3",
          body:
            "The two bottom corners (2, 0) and (2, 2) are 2 rows below and 1 column away from (0, 1): `d = 2 + 1 = 3`.\n\n3 is bigger than 1, so `nearest` stays 1.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,1": "active", "0,2": "found", "2,0": "compare", "2,2": "compare" },
            },
            {
              kind: "calc",
              label: "d = row gap + column gap",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > nearest 1 → keep 1",
            },
            { kind: "vars", items: [{ name: "nearest", value: "1" }] },
          ],
        },
        {
          title: "Score (0,1): best = 1",
          body:
            "Every land cell has been measured, so the nearest land to (0, 1) is 1 step away. Update the global best: `max(-1, 1) = 1`.\n\nThe loops then move on to the next water cell.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,1": "visited", "0,2": "found", "2,0": "found", "2,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "found" },
                { name: "nearest", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Center (1,1): 1 + 1 = 2",
          body:
            "The center is 1 row and 1 column from every corner: row gap |1 - 0| = 1, column gap |1 - 0| = 1, so `d = 1 + 1 = 2` for each of the four lands. `nearest` becomes 2.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "compare", "0,2": "compare", "2,0": "compare", "2,2": "compare", "1,1": "active" },
            },
            {
              kind: "calc",
              label: "d = row gap + column gap",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 < ∞ → nearest = 2",
            },
            { kind: "vars", items: [{ name: "nearest", value: "2", state: "found" }] },
          ],
        },
        {
          title: "best = max(1, 2) = 2",
          body:
            "The center beats the previous best: `max(1, 2) = 2`. The remaining water cells (1, 0), (1, 2) and (2, 1) each touch a corner at distance 1, so they cannot beat 2.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found", "1,0": "visited", "1,2": "visited", "2,1": "visited", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "All water cells have been scored and the largest nearest-distance is 2, achieved by the center. If the grid had no land or no water, `best` would still be -1 - exactly what we would return.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "the center is 2 steps from every land" },
          ],
        },
      ],
    },
    {
      id: "two-pass-dp",
      name: "Two-pass distance transform",
      tagline: "Fill each cell from its top and left neighbor, then from its bottom and right neighbor - like a distance ripple done with min().",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "dist = 0 on land, infinity on water",
        "for each cell in reading order:",
        "    dist = min(dist, top + 1, left + 1)",
        "for each cell in reverse order:",
        "    dist = min(dist, bottom + 1, right + 1)",
        "best = largest value in dist",
        "return -1 if best is 0 or infinity, else best",
      ],
      code: `def max_distance(grid):
    n = len(grid)
    INF = float("inf")
    dist = [[0 if grid[i][j] == 1 else INF for j in range(n)] for i in range(n)]
    for i in range(n):
        for j in range(n):
            if i > 0: dist[i][j] = min(dist[i][j], dist[i-1][j] + 1)
            if j > 0: dist[i][j] = min(dist[i][j], dist[i][j-1] + 1)
    for i in range(n-1, -1, -1):
        for j in range(n-1, -1, -1):
            if i < n-1: dist[i][j] = min(dist[i][j], dist[i+1][j] + 1)
            if j < n-1: dist[i][j] = min(dist[i][j], dist[i][j+1] + 1)
    best = max(max(row) for row in dist)
    return best if 0 < best < INF else -1`,
      steps: [
        {
          title: "Start: 0 on land, ∞ on water",
          body:
            "Every cell begins either at 0 (land - its distance to itself) or ∞ (water - unknown). The same grid now stores a number per cell instead of a bit.\n\nTwo sweeps will replace the ∞s with real distances.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, "∞", 0],
                ["∞", "∞", "∞"],
                [0, "∞", 0],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found" },
              caption: "0 = land · ∞ = not computed yet",
            },
          ],
        },
        {
          title: "Forward (0,1): left 0 + 1 = 1",
          body:
            "The forward sweep runs top-left → bottom-right, so a cell can already trust its top and left neighbors. For (0, 1) only the left neighbor exists: (0, 0) = 0.\n\nCandidate `0 + 1 = 1`, and `min(∞, 1) = 1`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 1, 0],
                ["∞", "∞", "∞"],
                [0, "∞", 0],
              ],
              states: { "0,0": "compare", "0,1": "active", "0,2": "found", "2,0": "found", "2,2": "found" },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 < ∞ → dist[0][1] = 1",
            },
          ],
        },
        {
          title: "Forward (1,0): top 0 + 1 = 1",
          body:
            "Now (1, 0): no left neighbor, but the top neighbor (0, 0) = 0 exists.\n\nCandidate `0 + 1 = 1` → `dist[1][0] = 1`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 1, 0],
                [1, "∞", "∞"],
                [0, "∞", 0],
              ],
              states: { "0,0": "compare", "1,0": "active", "0,1": "found", "0,2": "found", "2,0": "found", "2,2": "found" },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 < ∞ → dist[1][0] = 1",
            },
          ],
        },
        {
          title: "Forward (1,1): min(2, 2) = 2",
          body:
            "The center looks at two neighbors: top (0, 1) = 1 and left (1, 0) = 1. Both give the same candidate: `1 + 1 = 2`.\n\n`min(∞, 2, 2) = 2`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 1, 0],
                [1, 2, "∞"],
                [0, "∞", 0],
              ],
              states: { "0,1": "compare", "1,0": "compare", "1,1": "active", "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found" },
            },
            {
              kind: "calc",
              label: "from top and left",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 < ∞ → dist[1][1] = 2",
            },
          ],
        },
        {
          title: "Forward (1,2): 1 beats 3",
          body:
            "(1, 2) gets two candidates: top (0, 2) = 0 gives `0 + 1 = 1`, left (1, 1) = 2 gives `2 + 1 = 3`.\n\n`min(∞, 1, 3) = 1` - the smaller candidate wins, so the cell takes 1.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 1, 0],
                [1, 2, 1],
                [0, "∞", 0],
              ],
              states: { "0,2": "compare", "1,1": "compare", "1,2": "active", "0,0": "found", "0,1": "found", "1,0": "found", "2,0": "found", "2,2": "found" },
            },
            { kind: "calc", label: "from top", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "smallest so far" },
            { kind: "calc", label: "from left", left: "2", op: "+", right: "1", result: "3", verdict: "too-big", verdictText: "3 > 1 → discarded" },
          ],
        },
        {
          title: "Backward (1,1): still 2",
          body:
            "The backward sweep runs bottom-right → top-left and repeats the same min from the bottom and right neighbors. At the center: bottom (2, 1) = 1 gives 2, right (1, 2) = 1 gives 2.\n\n`min(2, 2, 2) = 2` - nothing improves on this symmetric grid.",
          pseudoLine: 5,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why sweep twice",
            text: "The forward sweep only trusts top and left; the backward sweep adds bottom and right. Land can sit in any of the four quadrants around a water cell, so both sweeps together cover every direction.",
          },
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 1, 0],
                [1, 2, 1],
                [0, 1, 0],
              ],
              states: { "2,1": "compare", "1,2": "compare", "1,1": "active", "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found" },
            },
            {
              kind: "calc",
              label: "from bottom and right",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "same as the current 2 → no change",
            },
          ],
        },
        {
          title: "best = 2 → return 2",
          body:
            "The largest value left in `dist` is 2 at the center. If the grid were all water every value would be ∞; if it were all land every value would be 0 - the guard `0 < best < INF` turns both cases into -1.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dist (final)",
              rows: [
                [0, 1, 0],
                [1, 2, 1],
                [0, 1, 0],
              ],
              states: { "1,1": "found" },
              caption: "the center kept the largest value",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "multi-source-bfs",
      name: "Multi-source BFS",
      tagline: "Put every land cell in the queue at once and let one BFS ripple outward - the last ring reached is the answer.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "queue = every land cell",
        "if queue is empty or holds every cell: return -1",
        "level = 0",
        "while queue is not empty:",
        "    process one whole ring:",
        "        for each cell: add unvisited water neighbors to the queue",
        "    level += 1",
        "return level - 1",
      ],
      code: `import collections

def max_distance(grid):
    n = len(grid)
    q = collections.deque((i, j) for i in range(n) for j in range(n) if grid[i][j] == 1)
    if not q or len(q) == n * n:
        return -1
    level = 0
    while q:
        for _ in range(len(q)):
            x, y = q.popleft()
            for dx, dy in ((0, 1), (1, 0), (0, -1), (-1, 0)):
                nx, ny = x + dx, y + dy
                if 0 <= nx < n and 0 <= ny < n and grid[nx][ny] == 0:
                    grid[nx][ny] = 1
                    q.append((nx, ny))
        level += 1
    return level - 1`,
      steps: [
        {
          title: "Seed the queue with all land",
          body:
            "Instead of running BFS from each land cell separately, put **all** land cells in the queue at once. They all have distance 0, so the search ripples outward from every corner simultaneously.\n\nFour corners → queue size 4.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "active", "0,2": "active", "2,0": "active", "2,2": "active" },
              caption: "every 1 starts in the queue",
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "4 cells" },
                { name: "level", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Guard the degenerate grids",
          body:
            "If the queue is empty there is no land at all; if it holds n·n cells there is no water. Either way the distance is undefined → return -1.\n\nHere 0 < 4 < 9, so we continue.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cells", value: "9" },
                { name: "land", value: "4" },
                { name: "water", value: "5" },
              ],
            },
          ],
        },
        {
          title: "First ripple: 0 + 1 = 1",
          body:
            "Pop each corner and look at its four neighbors. Water neighbors get claimed: (0, 1) and (1, 0) from the top-left corner, and so on. Cells outside the grid are ignored.\n\nA cell reached while processing ring `level` sits at distance `level + 1` = `0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found", "0,1": "active", "1,0": "active", "1,2": "active", "2,1": "active" },
            },
            {
              kind: "calc",
              label: "distance = level + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "ring 0 claims its water neighbors at distance 1",
            },
          ],
        },
        {
          title: "Ring 1 ready · level = 1",
          body:
            "All four corners were processed, so the whole ring at distance 1 is now in the queue and `level` becomes 1.\n\nThe queue always holds exactly one ring - that is what makes the level count equal to the distance.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found", "0,1": "visited", "1,0": "visited", "1,2": "visited", "2,1": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "1", state: "active" },
                { name: "queue", value: "4 cells" },
              ],
            },
          ],
        },
        {
          title: "Second ripple: 1 + 1 = 2",
          body:
            "Pop (0, 1): its neighbors (0, 0) and (0, 2) are already land, but (1, 1) is still water → claim it at distance `level + 1` = `1 + 1 = 2`.\n\nThe other three edge cells find (1, 1) already claimed, so nothing more is added.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found", "0,1": "found", "1,0": "found", "1,2": "found", "2,1": "found", "1,1": "active" },
            },
            {
              kind: "calc",
              label: "distance = level + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "ring 1 claims the center at distance 2",
            },
          ],
        },
        {
          title: "Center pops: nothing new · level = 3",
          body:
            "The center is the only cell in ring 2. All of its neighbors are already claimed, so the queue empties - but `level` still increments one last time to 3.\n\nThat overshoot is exactly why the code returns `level - 1`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 0, 1],
                [0, 0, 0],
                [1, 0, 1],
              ],
              states: { "0,0": "found", "0,2": "found", "2,0": "found", "2,2": "found", "0,1": "found", "1,0": "found", "1,2": "found", "2,1": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "3", state: "active" },
                { name: "queue", value: "0 cells" },
              ],
            },
          ],
        },
        {
          title: "Return 3 - 1 = 2",
          body:
            "The farthest claimed cell was the center at distance 2, and the final increment pushed `level` to 3. `3 - 1 = 2` is the answer.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "level overshoots by one → subtract it",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
