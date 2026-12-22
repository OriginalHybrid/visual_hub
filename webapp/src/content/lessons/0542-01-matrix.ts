import type { Lesson } from "../../lib/types";

export const zeroOneMatrix: Lesson = {
  question: 542,
  statement:
    "Given an `m × n` binary matrix `mat`, return a matrix of the same shape where each cell holds the distance to the nearest `0`. A step moves up, down, left or right, so the distance is the length of the shortest such path.",
  example: {
    input: "mat = [[0,0,0],[0,1,0],[1,1,1]]",
    output: "[[0,0,0],[0,1,0],[1,2,1]]",
    explanation:
      "The `1` at (1,1) touches a `0` on every side, so it stays `1`. At (2,1) the nearest `0` is two steps away, while (2,0) and (2,2) are one step from a `0`.",
  },
  tags: ["Array", "Breadth-First Search", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "scan-every-zero",
      name: "Scan every zero",
      tagline: "For each 1-cell, compare it with all zeros and keep the smallest Manhattan distance.",
      time: "O((m · n)²)",
      space: "O(m · n)",
      pseudocode: [
        "rows, cols = shape of mat",
        "result = zeros with the same shape",
        "for each (r, c):",
        "    if mat[r][c] == 0: continue",
        "    best = rows + cols",
        "    for each (rr, cc):",
        "        if mat[rr][cc] == 0:",
        "            best = min(best, |rr−r| + |cc−c|)",
        "    result[r][c] = best",
        "return result",
      ],
      code: `def update_matrix(mat):
    rows, cols = len(mat), len(mat[0])
    result = [[0] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if mat[r][c] == 0:
                continue
            best = rows + cols
            for rr in range(rows):
                for cc in range(cols):
                    if mat[rr][cc] == 0:
                        best = min(best, abs(rr - r) + abs(cc - c))
            result[r][c] = best
    return result`,
      steps: [
        {
          title: "Zeros need no work",
          body:
            "`result` starts as an all-zero grid. A cell that already holds 0 is its own nearest zero, so the scan skips it with `continue`.\n\nOnly 1-cells need to search.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "0,0": "found" },
              caption: "first cell (0,0) = 0",
            },
            {
              kind: "vars",
              items: [
                { name: "cell", value: "(0, 0)" },
                { name: "value", value: "0" },
              ],
            },
          ],
        },
        {
          title: "(1,1): best starts at rows + cols",
          body:
            "Inside a 1-cell, `best` begins at `rows + cols = 3 + 3 = 6` - safely larger than any real distance, so the first zero found always wins.\n\nThe inner double loop now visits every cell looking for zeros.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "1,1": "active" },
            },
            {
              kind: "calc",
              label: "best upper bound",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
            },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "(1,1) → zero (0,0): distance 2",
          body:
            "The first zero found is (0,0). Its distance to (1,1) is `|0−1| + |0−1| = 1 + 1 = 2`.\n\n`best = min(6, 2) = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "1,1": "active", "0,0": "compare", "0,1": "muted", "0,2": "muted", "1,0": "muted", "1,2": "muted" },
            },
            {
              kind: "calc",
              label: "|rr−r| + |cc−c|",
              left: "|0−1|",
              op: "+",
              right: "|0−1|",
              result: "2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "(1,1) → zero (0,1): distance 1",
          body:
            "The next zero in scan order is (0,1): `|0−1| + |1−1| = 1 + 0 = 1`.\n\nOne is smaller than 2, so `best` drops to 1. The zeros still ahead can only tie or lose.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "1,1": "active", "0,1": "compare", "0,0": "muted" },
            },
            {
              kind: "calc",
              label: "|rr−r| + |cc−c|",
              left: "|0−1|",
              op: "+",
              right: "|1−1|",
              result: "1",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "(1,1) → result[1][1] = 1",
          body:
            "The remaining zeros give 2, 1 and 1 - none beats 1 - so after the inner loops finish, `best = 1` is written into the result grid.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [0, 0, 0],
              ],
              states: { "1,1": "found" },
              caption: "only the processed cells are meaningful so far",
            },
            { kind: "vars", items: [{ name: "result[1][1]", value: "1", state: "new" }] },
          ],
        },
        {
          title: "(2,1) → zero (0,1): distance 2",
          body:
            "The scan reaches (2,1), another 1-cell, and resets `best = 6`. The nearest zero above is (0,1): `|0−2| + |1−1| = 2 + 0 = 2`.\n\n`best` becomes 2.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "2,1": "active", "0,1": "compare" },
            },
            {
              kind: "calc",
              label: "|rr−r| + |cc−c|",
              left: "|0−2|",
              op: "+",
              right: "|1−1|",
              result: "2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "(2,1) → zero (1,0): distance 2, a tie",
          body:
            "The next zero is (1,0): `|1−2| + |0−1| = 1 + 1 = 2`.\n\n`min(2, 2) = 2` - the candidate ties the best, so nothing changes.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 1, 1],
              ],
              states: { "2,1": "active", "1,0": "compare", "0,1": "muted" },
            },
            {
              kind: "calc",
              label: "|rr−r| + |cc−c|",
              left: "|1−2|",
              op: "+",
              right: "|0−1|",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "2" },
                { name: "best", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(2,1) → result[2][1] = 2",
          body:
            "Zero (1,2) also gives `|1−2| + |2−1| = 2`, so the final best for (2,1) is 2 - the only cell in the example that is not 0 or 1.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 2, 0],
              ],
              states: { "2,1": "found" },
              caption: "partial grid · cells still to scan keep 0",
            },
            { kind: "vars", items: [{ name: "result[2][1]", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Return the result",
          body:
            "Every 1-cell repeated the same search against all zeros. The final grid is the expected `[[0,0,0],[0,1,0],[1,2,1]]`.\n\nCorrect - but each of the m · n cells can scan m · n others, which is why this is only the easy version.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "result (final)",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 2, 1],
              ],
              states: { "2,1": "found" },
            },
            { kind: "answer", label: "return", value: "[[0,0,0],[0,1,0],[1,2,1]]", sub: "O((m · n)²) time" },
          ],
        },
      ],
    },
    {
      id: "two-pass-dp",
      name: "Two-pass DP",
      tagline: "Sweep forward using up/left, then sweep backward using down/right - each cell sees all four directions.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "rows, cols = shape of mat",
        "dp = inf with the same shape",
        "for each (r, c), top→bottom, left→right:      # forward pass",
        "    if mat[r][c] == 0: dp[r][c] = 0; continue",
        "    if r > 0: dp[r][c] = min(dp[r][c], dp[r-1][c] + 1)",
        "    if c > 0: dp[r][c] = min(dp[r][c], dp[r][c-1] + 1)",
        "for each (r, c), bottom→top, right→left:      # backward pass",
        "    if r < rows-1: dp[r][c] = min(dp[r][c], dp[r+1][c] + 1)",
        "    if c < cols-1: dp[r][c] = min(dp[r][c], dp[r][c+1] + 1)",
        "return dp",
      ],
      code: `def update_matrix(mat):
    rows, cols = len(mat), len(mat[0])
    dp = [[float("inf")] * cols for _ in range(rows)]
    for r in range(rows):
        for c in range(cols):
            if mat[r][c] == 0:
                dp[r][c] = 0
                continue
            if r > 0:
                dp[r][c] = min(dp[r][c], dp[r-1][c] + 1)
            if c > 0:
                dp[r][c] = min(dp[r][c], dp[r][c-1] + 1)
    for r in range(rows - 1, -1, -1):
        for c in range(cols - 1, -1, -1):
            if r < rows - 1:
                dp[r][c] = min(dp[r][c], dp[r+1][c] + 1)
            if c < cols - 1:
                dp[r][c] = min(dp[r][c], dp[r][c+1] + 1)
    return dp`,
      steps: [
        {
          title: "dp starts at infinity",
          body:
            "Instead of searching from every cell, let each cell ask its already-solved neighbours. `dp` is filled with infinity so any real distance will replace it.\n\nZeros are the base case: their distance is 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              caption: "nothing solved yet",
            },
            {
              kind: "vars",
              items: [
                { name: "rows", value: "3" },
                { name: "cols", value: "3" },
              ],
            },
          ],
        },
        {
          title: "A zero → dp = 0",
          body:
            "The forward pass meets (0,0), and `mat[0][0]` is 0, so `dp[0][0] = 0` and the cell is skipped.\n\nThe same happens for every zero the scan reaches - they anchor the whole grid.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "0,0": "found" },
              caption: "zeros are copied straight in",
            },
          ],
        },
        {
          title: "(1,1): from above → 1",
          body:
            "By the time the scan reaches (1,1), the zeros above and to its left are already 0 in `dp`. A 1-cell looks up first: `dp[0][1] + 1 = 0 + 1 = 1`.\n\n`dp[1][1] = min(∞, 1) = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "1,1": "active", "0,1": "compare" },
            },
            { kind: "calc", label: "dp[r-1][c] + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "(1,1): from the left → still 1",
          body:
            "Then it looks left: `dp[1][0] + 1 = 0 + 1 = 1`.\n\n`min(1, 1) = 1`, so the value stays 1 - both directions agreed.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 1, "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "1,1": "active", "1,0": "compare" },
            },
            { kind: "calc", label: "dp[r][c-1] + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "(2,0): from above → 1",
          body:
            "Row 2 begins with (2,0), a 1-cell with no left neighbour. Above it, `dp[1][0] = 0`, so `dp[2][0] = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, "∞", "∞"],
              ],
              states: { "2,0": "active", "1,0": "compare" },
            },
            { kind: "calc", label: "dp[r-1][c] + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "(2,1): from above → 2",
          body:
            "At (2,1) the upper neighbour is already solved: `dp[1][1] + 1 = 1 + 1 = 2`.\n\n`dp[2][1] = min(∞, 2) = 2`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, "∞", "∞"],
              ],
              states: { "2,1": "active", "1,1": "compare" },
            },
            { kind: "calc", label: "dp[r-1][c] + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "(2,1): from the left → also 2",
          body:
            "The left neighbour gives `dp[2][0] + 1 = 1 + 1 = 2` as well.\n\n`min(2, 2) = 2` - no change, but the forward pass is now complete.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 2, "∞"],
              ],
              states: { "2,1": "active", "2,0": "compare" },
            },
            { kind: "calc", label: "dp[r][c-1] + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Backward pass starts at (2,2)",
          body:
            "The last forward cell (2,2) took 1 from the zero above it, so the grid already looks right - but only because every zero here happens to sit above or left of its cells. A zero below-right is invisible to the first pass.\n\nSo the second pass walks in reverse order, letting each cell look **down** and **right**. (2,2) is first: it has no such neighbours and keeps 1.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 2, 1],
              ],
              states: { "2,2": "active" },
              caption: "after the forward pass",
            },
          ],
        },
        {
          title: "(2,1) checked from the right: 1 + 1 = 2",
          body:
            "The right neighbour is `dp[2][2] = 1`, so the candidate is `1 + 1 = 2`.\n\n`min(2, 2) = 2`: not smaller, keep 2. The computation happens before the (non-)update.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 2, 1],
              ],
              states: { "2,1": "active", "2,2": "compare" },
            },
            {
              kind: "calc",
              label: "dp[r][c+1] + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "equals current 2 · keep",
            },
          ],
        },
        {
          title: "(1,1) checked from below: 2 + 1 = 3",
          body:
            "Now (1,1): below it sits `dp[2][1] = 2`, giving `2 + 1 = 3`.\n\n`min(1, 3) = 1` - the candidate is larger, so the cell keeps 1. The right neighbour (a zero at (1,2)) gives 1 as well.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 2, 1],
              ],
              states: { "1,1": "active", "2,1": "compare" },
            },
            {
              kind: "calc",
              label: "dp[r+1][c] + 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 > 1 · no update",
            },
          ],
        },
        {
          title: "Return dp",
          body:
            "Both passes together touch each cell a constant number of times - O(m · n) - and every cell has now seen all four directions.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 2, 1],
              ],
            },
            { kind: "answer", label: "return", value: "[[0,0,0],[0,1,0],[1,2,1]]", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
    {
      id: "multi-source-bfs",
      name: "Multi-source BFS",
      tagline: "Put every zero in one queue at once - the wavefront assigns each cell its distance in a single pass.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "rows, cols = shape of mat",
        "dist = -1 with the same shape; queue = empty",
        "for each (r, c):",
        "    if mat[r][c] == 0:",
        "        dist[r][c] = 0; queue.push((r, c))",
        "dirs = up, down, left, right",
        "while queue:",
        "    (r, c) = queue.pop front",
        "    for each (dr, dc) in dirs:",
        "        (nr, nc) = (r + dr, c + dc)",
        "        if inside the grid and dist[nr][nc] == -1:",
        "            dist[nr][nc] = dist[r][c] + 1",
        "            queue.push((nr, nc))",
        "return dist",
      ],
      code: `from collections import deque

def update_matrix(mat):
    rows, cols = len(mat), len(mat[0])
    dist = [[-1] * cols for _ in range(rows)]
    queue = deque()
    for r in range(rows):
        for c in range(cols):
            if mat[r][c] == 0:
                dist[r][c] = 0
                queue.append((r, c))
    dirs = [(-1, 0), (1, 0), (0, -1), (0, 1)]
    while queue:
        r, c = queue.popleft()
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                queue.append((nr, nc))
    return dist`,
      steps: [
        {
          title: "Every zero is a source",
          body:
            "All zeros enter the queue at once with distance 0 - that is what makes this multi-source BFS. `-1` marks cells that have not been reached yet.\n\nFrom here the queue expands like a wavefront: distance 1 first, then 2, and so on.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0, 0],
                [0, "?", 0],
                ["?", "?", "?"],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,2": "found", "1,1": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
              caption: "? marks -1 · not reached yet",
            },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "(0,0) (0,1) (0,2) (1,0) (1,2)" },
                { name: "front", value: "(0,0)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,0): neighbours already solved",
          body:
            "The only in-bounds neighbours of (0,0) are (1,0) and (0,1). Both already hold a distance - `0`, not `-1` - so the guard rejects them and nothing is queued.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0, 0],
                [0, "?", 0],
                ["?", "?", "?"],
              ],
              states: { "0,0": "active", "1,0": "compare", "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(0,0)" },
                { name: "dist[r][c]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pop (0,1): (1,1) is unvisited → 1",
          body:
            "Now (0,1) comes out. Its neighbour (1,1) still holds `-1`, so it is reachable. Compute first: `dist[1][1] = dist[0][1] + 1 = 0 + 1 = 1`.\n\nOnly then write 1 and enqueue (1,1).",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                ["?", "?", "?"],
              ],
              states: { "0,1": "active", "1,1": "found" },
            },
            {
              kind: "calc",
              label: "dist[1][1] = dist[r][c] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "Pop (0,2): nothing new",
          body:
            "The neighbours of (0,2) are (0,1) and (1,2) - both zeros with distance 0, both rejected by the `== -1` guard.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                ["?", "?", "?"],
              ],
              states: { "0,2": "active", "0,1": "compare", "1,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(0,2)" },
                { name: "new cells", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop (1,0): (2,0) → 1",
          body:
            "From (1,0) the neighbour (2,0) is still `-1`. Compute `0 + 1 = 1`, write it and enqueue (2,0).\n\nAll of this happens before the queue moves on.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, "?", "?"],
              ],
              states: { "1,0": "active", "2,0": "found" },
            },
            { kind: "calc", label: "dist[2][0] = dist[r][c] + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Pop (1,2): (2,2) → 1",
          body:
            "Same story on the right edge: (2,2) is unvisited, so `dist[2][2] = 0 + 1 = 1`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, "?", 1],
              ],
              states: { "1,2": "active", "2,2": "found" },
            },
            { kind: "calc", label: "dist[2][2] = dist[r][c] + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Pop (1,1) at distance 1: (2,1) → 2",
          body:
            "FIFO order means every distance-1 cell leaves the queue before any distance-2 cell. (1,1) was written as 1, so its unvisited neighbour (2,1) gets `1 + 1 = 2`.\n\nThis is the cell the brute force had to search for - here it is handed over by the wavefront.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 2, 1],
              ],
              states: { "1,1": "active", "2,1": "found" },
            },
            { kind: "calc", label: "dist[2][1] = dist[r][c] + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Pop (2,0): (2,1) already has 2",
          body:
            "The guard asks `dist[2][1] == -1` - it is 2, so the answer is false and the cell is skipped.\n\nThe first distance written is always the shortest, because BFS reaches cells in increasing distance order - it never needs to overwrite.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 2, 1],
              ],
              states: { "2,0": "active", "2,1": "muted" },
              caption: "2 is already final",
            },
          ],
        },
        {
          title: "Queue empty → return dist",
          body:
            "The remaining cells only touch solved neighbours, the queue drains, and `dist` is complete: `[[0,0,0],[0,1,0],[1,2,1]]`.\n\nEach cell enters the queue once, so the total work is O(m · n).",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "dist (final)",
              rows: [
                [0, 0, 0],
                [0, 1, 0],
                [1, 2, 1],
              ],
            },
            { kind: "answer", label: "return", value: "[[0,0,0],[0,1,0],[1,2,1]]", sub: "O(m · n) time · O(m · n) space" },
          ],
        },
      ],
    },
  ],
};
