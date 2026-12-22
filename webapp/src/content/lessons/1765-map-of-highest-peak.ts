import type { Lesson } from "../../lib/types";

export const mapOfHighestPeak: Lesson = {
  question: 1765,
  statement:
    "You are given an `m × n` matrix `isWater` where `1` marks a water cell and `0` marks land. Assign every cell a non-negative height so that every water cell is height `0`, side-adjacent cells differ by at most `1`, and the tallest peak is as high as possible. Return the height matrix.",
  example: {
    input: "isWater = [[0,1],[0,0]]",
    output: "[[1,0],[2,1]]",
    explanation:
      "The water cell (0,1) is height 0. Its neighbours (0,0) and (1,1) are one step away, and (1,0) is two steps away - the highest peak possible.",
  },
  tags: ["Array", "Breadth-First Search", "Matrix"],
  approaches: [
    {
      id: "nearest-water-scan",
      name: "Brute force: nearest water",
      tagline: "For each cell, measure the Manhattan distance to every water cell and keep the smallest.",
      time: "O((m · n)²)",
      space: "O(m · n)",
      pseudocode: [
        "water = every cell with isWater == 1",
        "height = zeros of the same shape",
        "for each (r, c):",
        "    best = infinity",
        "    for (wr, wc) in water:",
        "        best = min(best, |r−wr| + |c−wc|)",
        "    height[r][c] = best",
        "return height",
      ],
      code: `def highest_peak(isWater):
    m, n = len(isWater), len(isWater[0])
    water = [(r, c) for r in range(m) for c in range(n) if isWater[r][c]]
    height = [[0] * n for _ in range(m)]
    for r in range(m):
        for c in range(n):
            best = float("inf")
            for wr, wc in water:
                best = min(best, abs(r - wr) + abs(c - wc))
            height[r][c] = best
    return height`,
      steps: [
        {
          title: "Water cells are the sources",
          body:
            "A water cell is pinned at height 0, and each step away from water can raise the height by at most 1. So no cell can ever be higher than its distance to the nearest water - and setting every cell to exactly that distance achieves the maximum.\n\nThis brute force computes those distances the most literal way: collect the water cells once, then measure every cell against every water cell.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "isWater",
              rows: [
                [0, 1],
                [0, 0],
              ],
              states: { "0,1": "found" },
              caption: "1 = water · 0 = land",
            },
            {
              kind: "vars",
              items: [
                { name: "water", value: "[(0, 1)]" },
                { name: "cells to fill", value: "4" },
              ],
            },
          ],
        },
        {
          title: "(0,0): distance to water",
          body:
            "Cell (0,0) is land. The only water cell is (0,1), so compute the Manhattan distance first: `|0−0| + |0−1| = 0 + 1 = 1`.\n\nNothing is written yet - the arithmetic comes before the decision.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "isWater",
              rows: [
                [0, 1],
                [0, 0],
              ],
              states: { "0,0": "active", "0,1": "compare" },
            },
            {
              kind: "calc",
              label: "|r−wr| + |c−wc|",
              left: "|0−0|",
              op: "+",
              right: "|0−1|",
              result: "1",
            },
          ],
        },
        {
          title: "height[0][0] = 1",
          body:
            "The smallest distance for (0,0) is 1, so it is written into the height map. The water cell keeps its 0; unprocessed cells are still unknown.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "height (partial)",
              rows: [
                [1, 0],
                ["?", "?"],
              ],
              states: { "0,0": "found", "0,1": "found" },
              caption: "? = not computed yet",
            },
          ],
        },
        {
          title: "(0,1) is water → distance 0",
          body:
            "The water cell measures itself: `|0−0| + |1−1| = 0`.\n\nThe water rule needs no special case - the distance formula already gives 0 to a cell that is its own nearest water.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "isWater",
              rows: [
                [0, 1],
                [0, 0],
              ],
              states: { "0,1": "active" },
            },
            {
              kind: "calc",
              label: "|r−wr| + |c−wc|",
              left: "|0−0|",
              op: "+",
              right: "|1−1|",
              result: "0",
            },
          ],
        },
        {
          title: "(1,0): the far corner costs 2",
          body:
            "Cell (1,0) sits diagonally opposite the water: `|1−0| + |0−1| = 1 + 1 = 2`.\n\nTwo steps are needed to reach water, so this cell becomes the eventual peak.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "isWater",
              rows: [
                [0, 1],
                [0, 0],
              ],
              states: { "1,0": "active", "0,1": "compare" },
            },
            {
              kind: "calc",
              label: "|r−wr| + |c−wc|",
              left: "|1−0|",
              op: "+",
              right: "|0−1|",
              result: "2",
            },
          ],
        },
        {
          title: "(1,1): one step from water",
          body:
            "The last cell, (1,1), touches the water vertically: `|1−0| + |1−1| = 1 + 0 = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "isWater",
              rows: [
                [0, 1],
                [0, 0],
              ],
              states: { "1,1": "active", "0,1": "compare" },
            },
            {
              kind: "calc",
              label: "|r−wr| + |c−wc|",
              left: "|1−0|",
              op: "+",
              right: "|1−1|",
              result: "1",
            },
          ],
        },
        {
          title: "Return the distance map",
          body:
            "Every cell was compared against every water cell, producing `[[1,0],[2,1]]`.\n\nIt is correct, but on a big map each of the m · n cells repeats the same distances over and over. The next approaches reuse work instead of recomputing it.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "height (final)",
              rows: [
                [1, 0],
                [2, 1],
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,0],[2,1]]",
              sub: "O((m · n)²) time · O(m · n) space",
            },
          ],
        },
      ],
    },
    {
      id: "two-pass-dp",
      name: "Two-pass DP",
      tagline: "Sweep forward with up/left, then backward with down/right - each cell sees all four directions.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "dist = 0 on water, infinity on land",
        "for r from 0 to m-1:                 # forward pass",
        "    for c from 0 to n-1:",
        "        if r > 0: dist[r][c] = min(dist[r][c], dist[r-1][c] + 1)",
        "        if c > 0: dist[r][c] = min(dist[r][c], dist[r][c-1] + 1)",
        "for r from m-1 down to 0:            # backward pass",
        "    for c from n-1 down to 0:",
        "        if r < m-1: dist[r][c] = min(dist[r][c], dist[r+1][c] + 1)",
        "        if c < n-1: dist[r][c] = min(dist[r][c], dist[r][c+1] + 1)",
        "return dist",
      ],
      code: `def highest_peak(isWater):
    m, n = len(isWater), len(isWater[0])
    dist = [[0 if isWater[r][c] else float("inf") for c in range(n)] for r in range(m)]
    for r in range(m):
        for c in range(n):
            if r > 0:
                dist[r][c] = min(dist[r][c], dist[r-1][c] + 1)
            if c > 0:
                dist[r][c] = min(dist[r][c], dist[r][c-1] + 1)
    for r in range(m - 1, -1, -1):
        for c in range(n - 1, -1, -1):
            if r < m - 1:
                dist[r][c] = min(dist[r][c], dist[r+1][c] + 1)
            if c < n - 1:
                dist[r][c] = min(dist[r][c], dist[r][c+1] + 1)
    return dist`,
      steps: [
        {
          title: "Seed water with 0, land with ∞",
          body:
            "Instead of searching from each cell, let each cell ask its already-solved neighbours. Water starts at 0; every land cell starts at infinity so any real distance will replace it.\n\nOne forward sweep and one backward sweep are enough for the information to travel in all four directions.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["∞", 0],
                ["∞", "∞"],
              ],
              states: { "0,1": "found" },
              caption: "0 at water · ∞ = not solved yet",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "n", value: "2" },
              ],
            },
          ],
        },
        {
          title: "(1,1) from above: 0 + 1 = 1",
          body:
            "The forward pass visits cells top-to-bottom, left-to-right. At (1,1) the cell above is water with value 0, so the candidate is `dp[0][1] + 1 = 0 + 1 = 1`.\n\n`min(∞, 1) = 1` - write it.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["∞", 0],
                ["∞", 1],
              ],
              states: { "1,1": "found", "0,1": "compare" },
            },
            { kind: "calc", label: "dist[r-1][c] + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "(1,1) from the left: ∞ + 1 stays 1",
          body:
            "Then the left neighbour is checked: `dist[1][0] + 1 = ∞ + 1`, still infinity.\n\n`min(1, ∞) = 1`, so the cell keeps 1. The arithmetic is shown before the non-update.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["∞", 0],
                ["∞", 1],
              ],
              states: { "1,1": "active", "1,0": "compare" },
            },
            {
              kind: "calc",
              label: "dist[r][c-1] + 1",
              left: "∞",
              op: "+",
              right: "1",
              result: "∞",
              verdict: "too-big",
              verdictText: "∞ > 1 · keep 1",
            },
          ],
        },
        {
          title: "Backward: (1,0) from the right → 2",
          body:
            "The backward pass starts at (1,1), which has no neighbour below or to its right, so it keeps 1. Next is (1,0): its right neighbour is 1, so `1 + 1 = 2`.\n\nThis is the first time (1,0) learns anything - the forward pass only looked up and left.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["∞", 0],
                [2, 1],
              ],
              states: { "1,0": "found", "1,1": "compare" },
            },
            { kind: "calc", label: "dist[r][c+1] + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "(0,0) from below: 2 + 1 = 3",
          body:
            "Now (0,0). The cell below is 2, giving `2 + 1 = 3`, so `dist[0][0]` becomes 3 for the moment.\n\nBut the right neighbour has not been checked yet - and it is water.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [3, 0],
                [2, 1],
              ],
              states: { "0,0": "active", "1,0": "compare" },
            },
            { kind: "calc", label: "dist[r+1][c] + 1", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "(0,0) from the right: 0 + 1 = 1 wins",
          body:
            "The right neighbour is the water cell: `0 + 1 = 1`.\n\n`min(3, 1) = 1` - the candidate is smaller, so 3 is overwritten with 1. Both passes together have now propagated every water distance correctly.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [1, 0],
                [2, 1],
              ],
              states: { "0,0": "found", "0,1": "compare" },
            },
            {
              kind: "calc",
              label: "dist[r][c+1] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < 3 · overwrite",
            },
          ],
        },
        {
          title: "Return dist",
          body:
            "Each cell was touched a constant number of times in each pass - O(m · n) total - and the final map is `[[1,0],[2,1]]`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dist (final)",
              rows: [
                [1, 0],
                [2, 1],
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,0],[2,1]]",
              sub: "O(m · n) time · O(m · n) space",
            },
          ],
        },
      ],
    },
    {
      id: "multi-source-bfs",
      name: "Multi-source BFS",
      tagline: "Seed every water cell at height 0 and let one wavefront fill the whole map.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "height = -1 everywhere; queue = empty",
        "for each (r, c):",
        "    if isWater[r][c] == 1:",
        "        height[r][c] = 0",
        "        queue.push((r, c))",
        "while queue:",
        "    (r, c) = queue.pop front",
        "    for each (dr, dc) in up, down, left, right:",
        "        (nr, nc) = (r + dr, c + dc)",
        "        if inside the grid and height[nr][nc] == -1:",
        "            height[nr][nc] = height[r][c] + 1",
        "            queue.push((nr, nc))",
        "return height",
      ],
      code: `from collections import deque

def highest_peak(isWater):
    m, n = len(isWater), len(isWater[0])
    height = [[-1] * n for _ in range(m)]
    queue = deque()
    for r in range(m):
        for c in range(n):
            if isWater[r][c]:
                height[r][c] = 0
                queue.append((r, c))
    dirs = [(1, 0), (-1, 0), (0, 1), (0, -1)]
    while queue:
        r, c = queue.popleft()
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < m and 0 <= nc < n and height[nr][nc] == -1:
                height[nr][nc] = height[r][c] + 1
                queue.append((nr, nc))
    return height`,
      steps: [
        {
          title: "Every water cell is a source",
          body:
            "All water cells enter the queue at once with height 0, and `-1` marks cells the wave has not reached. This is what makes it multi-source BFS: many starting points, one shared wavefront.\n\nBecause a queue is FIFO, cells leave in height order - the first time a cell is reached is already its shortest distance.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "height",
              rows: [
                ["?", 0],
                ["?", "?"],
              ],
              states: { "0,1": "found" },
              caption: "? marks -1 · not reached yet",
            },
            {
              kind: "array",
              label: "queue",
              values: ["(0, 1)"],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop (0,1): two unvisited neighbours",
          body:
            "The front of the queue is (0,1). Look at its four neighbours in order - down, up, right, left - and keep the in-bounds ones still marked `-1`: (1,1) and (0,0).\n\nBoth are about to receive `height[0][1] + 1`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "height",
              rows: [
                ["?", 0],
                ["?", "?"],
              ],
              states: { "0,1": "active", "0,0": "compare", "1,1": "compare" },
            },
            {
              kind: "array",
              label: "queue",
              values: ["(0, 1)"],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "(1,1) = 0 + 1 = 1",
          body:
            "The neighbour below (0,1) is (1,1). Compute first: `height[1][1] = height[0][1] + 1 = 0 + 1 = 1`.\n\nThen write 1 and push (1,1) onto the queue.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "height",
              rows: [
                ["?", 0],
                ["?", 1],
              ],
              states: { "0,1": "active", "1,1": "found" },
            },
            { kind: "calc", label: "height[1][1] = height[r][c] + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "(0,0) = 0 + 1 = 1",
          body:
            "The neighbour to the left, (0,0), is also unvisited: `0 + 1 = 1`.\n\nThe queue now holds `[(1,1), (0,0)]` - both at height 1, in the order they were discovered.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "height",
              rows: [
                [1, 0],
                ["?", 1],
              ],
              states: { "0,1": "active", "0,0": "found" },
            },
            {
              kind: "array",
              label: "queue",
              values: ["(1, 1)", "(0, 0)"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,1) at height 1 → (1,0) = 2",
          body:
            "FIFO order means all height-1 cells leave before any height-2 cell. From (1,1), the only unvisited neighbour is (1,0): `1 + 1 = 2`.\n\nThis is the peak cell the brute force had to search for - here the wavefront hands it over.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "height",
              rows: [
                [1, 0],
                [2, 1],
              ],
              states: { "1,1": "active", "1,0": "found" },
            },
            { kind: "calc", label: "height[1][0] = height[r][c] + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Pop (0,0): (1,0) is already 2",
          body:
            "From (0,0) the neighbour (1,0) is checked, but `height[1][0] == -1` is false - it is already 2. The guard rejects it and nothing is overwritten.\n\nBFS never needs to fix a distance: the first value written is always the shortest.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "height",
              rows: [
                [1, 0],
                [2, 1],
              ],
              states: { "0,0": "active", "1,0": "muted" },
              caption: "2 is already final",
            },
          ],
        },
        {
          title: "Queue empty → return height",
          body:
            "The remaining pops only touch solved neighbours, the queue drains, and the map is complete: `[[1,0],[2,1]]`.\n\nEvery cell is enqueued once, so the whole wavefront costs O(m · n) - optimal for reading the entire grid.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "height (final)",
              rows: [
                [1, 0],
                [2, 1],
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,0],[2,1]]",
              sub: "O(m · n) time · O(m · n) space",
            },
          ],
        },
      ],
    },
  ],
};
