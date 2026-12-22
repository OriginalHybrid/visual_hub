import type { Lesson } from "../../lib/types";

export const longestLineOfConsecutiveOne: Lesson = {
  question: 562,
  statement:
    "Given an `m × n` binary matrix `mat`, return the length of the longest line of consecutive `1`s in it. A line is straight and contiguous - horizontal, vertical, diagonal (↘) or anti-diagonal (↙).",
  example: {
    input: "mat = [[0,1,1,0],[0,1,1,0],[0,0,0,1]]",
    output: "3",
    explanation: "The diagonal (0,1) → (1,2) → (2,3) holds three consecutive ones, and no line holds four.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "walk-from-every-one",
      name: "Walk from every 1",
      tagline: "For each 1-cell, walk in all four directions until the run breaks and keep the longest.",
      time: "O(m · n · (m + n))",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for every cell (i, j) with mat[i][j] == 1:",
        "    for (di, dj) in [(0,1), (1,0), (1,1), (1,-1)]:",
        "        length = 1; (r, c) = (i + di, j + dj)",
        "        while (r, c) is inside and mat[r][c] == 1:",
        "            length += 1; (r, c) = (r + di, c + dj)",
        "        best = max(best, length)",
        "return best",
      ],
      code: `def longest_line(mat):
    m, n = len(mat), len(mat[0])
    best = 0
    for i in range(m):
        for j in range(n):
            if mat[i][j] != 1:
                continue
            for di, dj in [(0, 1), (1, 0), (1, 1), (1, -1)]:
                length = 1
                r, c = i + di, j + dj
                while 0 <= r < m and 0 <= c < n and mat[r][c] == 1:
                    length += 1
                    r, c = r + di, c + dj
                best = max(best, length)
    return best`,
      steps: [
        {
          title: "Every 1 starts four walks",
          body:
            "A line of ones can only be counted from a 1-cell, and it can only continue in four directions: right `(0,1)`, down `(1,0)`, down-right `(1,1)` and down-left `(1,-1)`.\n\nThe scan is row-major, so the first start is `(0, 1)`. The length begins at 1 - the cell itself.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "(0, 1)", state: "active" },
                { name: "length", value: "1" },
                { name: "directions", value: "→ ↓ ↘ ↙" },
              ],
            },
          ],
        },
        {
          title: "Right: (0,2) extends it → 2",
          body:
            "Walk right from `(0, 1)`: `(0, 2)` is also 1, so the length grows to 2. Then `(0, 3)` is 0 and the run breaks.\n\nWith `best = 0`, `max(0, 2) = 2` is the new record.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "active", "0,2": "compare", "0,3": "muted" },
            },
            { kind: "calc", label: "length to the right", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "max(0, 2) = 2", state: "found" }] },
          ],
        },
        {
          title: "Down: (1,1) extends it → 2",
          body:
            "The same start, now walking down: `(1, 1)` is 1 → length 2, and `(2, 1)` is 0 → stop.\n\n`max(2, 2) = 2`, so `best` does not change.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "visited", "1,1": "compare", "2,1": "muted" },
            },
            { kind: "calc", label: "length down", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "max(2, 2) = 2" }] },
          ],
        },
        {
          title: "Down-right: 2 + 1 = 3",
          body:
            "Diagonal down-right: `(1, 2)` is 1 → 2, `(2, 3)` is 1 → 3, then the next cell leaves the matrix.\n\nThree consecutive ones on one straight line - compute the length before touching `best`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "active", "1,2": "compare", "2,3": "compare" },
            },
            { kind: "calc", label: "length after (2,3)", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "New record → best = 3",
          body:
            "Compare with the old best: `max(2, 3) = 3`. The three diagonal cells are now the best line seen.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "found", "1,2": "found", "2,3": "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "max(2, 3) = 3", state: "found" }] },
          ],
        },
        {
          title: "Down-left: (1,0) is 0 → 1",
          body:
            "The last direction from `(0, 1)` lands on `(1, 0)`, which is 0, so this walk ends immediately with length 1 - far from 3.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "active", "1,0": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "1" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "The next 1 recounts the same cells",
          body:
            "The scan moves on to `(1, 2)` - also 1 - and starts all four walks over. Down-right from `(1, 2)` visits `(2, 3)` again: the same cell, counted a second time.\n\nOn a matrix full of ones every cell walks to the border: m · n cells × (m + n) steps = O(m · n · (m + n)).",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "visited", "1,2": "active", "2,3": "visited" },
            },
            { kind: "vars", items: [{ name: "(2,3) counted", value: "again", state: "muted" }] },
          ],
        },
        {
          title: "Return best = 3",
          body: "No start and no direction ever produced more than 3, so the answer is 3.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "found", "1,2": "found", "2,3": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m · n · (m + n)) worst case" },
          ],
        },
      ],
    },
    {
      id: "four-direction-dp",
      name: "Four-direction DP",
      tagline: "Each 1-cell stores four counters - one per direction - and every counter is just its neighbor plus one.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "best = 0",
        "dp = m × n table of 4 counters (→, ↓, ↘, ↙)",
        "for i in 0..m-1:",
        "    for j in 0..n-1:",
        "        if mat[i][j] == 0: continue",
        "        dp[i][j][→] = left counter + 1",
        "        dp[i][j][↓] = above counter + 1",
        "        dp[i][j][↘] = up-left counter + 1",
        "        dp[i][j][↙] = up-right counter + 1",
        "        best = max(best, max(dp[i][j]))",
        "return best",
      ],
      code: `def longest_line(mat):
    m, n = len(mat), len(mat[0])
    dp = [[[0] * 4 for _ in range(n)] for _ in range(m)]
    best = 0
    for i in range(m):
        for j in range(n):
            if mat[i][j] == 0:
                continue
            dp[i][j][0] = (dp[i][j - 1][0] if j > 0 else 0) + 1
            dp[i][j][1] = (dp[i - 1][j][1] if i > 0 else 0) + 1
            dp[i][j][2] = (dp[i - 1][j - 1][2] if i > 0 and j > 0 else 0) + 1
            dp[i][j][3] = (dp[i - 1][j + 1][3] if i > 0 and j < n - 1 else 0) + 1
            best = max(best, max(dp[i][j]))
    return best`,
      steps: [
        {
          title: "Four counters per cell",
          body:
            "Instead of re-walking, store for every 1-cell how long its line would be if it **ended** there - one counter per direction: `→`, `↓`, `↘`, `↙`.\n\nEach counter extends its neighbor: `dp[i][j][dir] = dp[neighbor][dir] + 1`, and a neighbor outside the matrix counts as 0. Every cell is filled once.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              caption: "zero cells never get counters - they break every line",
            },
            {
              kind: "matrix",
              label: "dp (→ / ↓ / ↘ / ↙)",
              rows: [
                ["·", "·", "·", "·"],
                ["·", "·", "·", "·"],
                ["·", "·", "·", "·"],
              ],
              caption: "· = not processed yet",
            },
          ],
        },
        {
          title: "(0,1): all four counters = 1",
          body:
            "At `(0, 1)` every predecessor is out of bounds or 0, so each counter is `0 + 1 = 1`.\n\nThe largest counter is 1, and `max(0, 1) = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp (→ / ↓ / ↘ / ↙)",
              rows: [
                ["·", "1/1/1/1", "·", "·"],
                ["·", "·", "·", "·"],
                ["·", "·", "·", "·"],
              ],
              states: { "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "→", value: "0 + 1 = 1" },
                { name: "↓", value: "0 + 1 = 1" },
                { name: "↘", value: "0 + 1 = 1" },
                { name: "↙", value: "0 + 1 = 1" },
                { name: "best", value: "max(0, 1) = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(0,2): → = 1 + 1 = 2",
          body:
            "The horizontal counter looks left: `dp[0][1][→] = 1`, so `→ = 1 + 1 = 2`. Row 0 has nothing above it, so `↓`, `↘`, `↙` stay 1.\n\n`max(1, 2) = 2` - a new best.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp (→ / ↓ / ↘ / ↙)",
              rows: [
                ["·", "1/1/1/1", "2/1/1/1", "·"],
                ["·", "·", "·", "·"],
                ["·", "·", "·", "·"],
              ],
              states: { "0,2": "active", "0,1": "compare" },
            },
            { kind: "calc", label: "→", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "max(1, 2) = 2", state: "found" }] },
          ],
        },
        {
          title: "(1,1): ↓ = 1 + 1 = 2",
          body:
            "Move to `(1, 1)`. The vertical counter reads the cell above: `dp[0][1][↓] = 1`, so `↓ = 1 + 1 = 2`.\n\nThe anti-diagonal also reaches 2 here (`↙ = dp[0][2][↙] + 1 = 2`), so the cell max is 2 and `best` stays 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp (→ / ↓ / ↘ / ↙)",
              rows: [
                ["·", "1/1/1/1", "2/1/1/1", "·"],
                ["·", "1/2/1/2", "·", "·"],
                ["·", "·", "·", "·"],
              ],
              states: { "1,1": "active", "0,1": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "↓", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "max(2, 2) = 2" }] },
          ],
        },
        {
          title: "(1,2): ↘ = 1 + 1 = 2",
          body:
            "The diagonal counter reads up-left: `dp[0][1][↘] = 1`, so `↘ = 1 + 1 = 2`. Horizontal and vertical also reach 2 at this cell, but none beats the record.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp (→ / ↓ / ↘ / ↙)",
              rows: [
                ["·", "1/1/1/1", "2/1/1/1", "·"],
                ["·", "1/2/1/2", "2/2/2/1", "·"],
                ["·", "·", "·", "·"],
              ],
              states: { "1,2": "active", "0,1": "compare" },
            },
            { kind: "calc", label: "↘", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "max(2, 2) = 2" }] },
          ],
        },
        {
          title: "(2,3): ↘ = 2 + 1 = 3",
          body:
            "The last 1. Its up-left neighbor `(1, 2)` already stores `↘ = 2` - the chain `(0,1) → (1,2)` - so `↘ = 2 + 1 = 3`.\n\nThe whole diagonal is counted with one addition. No other counter at `(2, 3)` is above 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "2,3": "active", "1,2": "visited", "0,1": "visited" },
            },
            {
              kind: "matrix",
              label: "dp (→ / ↓ / ↘ / ↙)",
              rows: [
                ["·", "1/1/1/1", "2/1/1/1", "·"],
                ["·", "1/2/1/2", "2/2/2/1", "·"],
                ["·", "·", "·", "1/1/3/1"],
              ],
              states: { "2,3": "active" },
            },
            { kind: "calc", label: "↘", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "best = max(2, 3) = 3",
          body: "The largest counter of the cell is 3, and `max(2, 3) = 3` updates the answer.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "found", "1,2": "found", "2,3": "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "max(2, 3) = 3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Every cell was processed once with four constant-time updates: O(m · n) time. The table costs O(m · n) space - and since only the previous row is ever read, two rows would be enough (O(n)).",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["·", "1/1/1/1", "2/1/1/1", "·"],
                ["·", "1/2/1/2", "2/2/2/1", "·"],
                ["·", "·", "·", "1/1/3/1"],
              ],
              states: { "2,3": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m · n) time · O(m · n) space (O(n) with rolling rows)" },
          ],
        },
      ],
    },
    {
      id: "run-start-scan",
      name: "Run-start scan",
      tagline: "Same four walks, but only start where a run begins - every 1 is then walked once per direction.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for every cell (i, j) with mat[i][j] == 1:",
        "    for (di, dj) in [(0,1), (1,0), (1,1), (1,-1)]:",
        "        if the cell behind (i, j) is 1: continue    # not a run start",
        "        length = 1; (r, c) = (i + di, j + dj)",
        "        while (r, c) is inside and mat[r][c] == 1:",
        "            length += 1; (r, c) = (r + di, c + dj)",
        "        best = max(best, length)",
        "return best",
      ],
      code: `def longest_line(mat):
    m, n = len(mat), len(mat[0])
    best = 0
    dirs = [(0, 1), (1, 0), (1, 1), (1, -1)]
    for i in range(m):
        for j in range(n):
            if mat[i][j] != 1:
                continue
            for di, dj in dirs:
                pr, pc = i - di, j - dj
                if 0 <= pr < m and 0 <= pc < n and mat[pr][pc] == 1:
                    continue
                length = 1
                r, c = i + di, j + dj
                while 0 <= r < m and 0 <= c < n and mat[r][c] == 1:
                    length += 1
                    r, c = r + di, c + dj
                best = max(best, length)
    return best`,
      steps: [
        {
          title: "Only start where a run starts",
          body:
            "The brute force recounts the middle of every run. Fix: before walking from `(i, j)` in direction `(di, dj)`, check the cell **behind** it, `(i - di, j - dj)` - if that is also 1, then `(i, j)` is not the start of this run, so skip.\n\nEvery 1 belongs to exactly one run per direction, so each is walked at most once per direction: O(m · n) total, with no extra memory.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "active" },
            },
            { kind: "vars", items: [{ name: "guard", value: "mat[i-di][j-dj] == 1 → skip" }] },
          ],
        },
        {
          title: "(0,1) → and ↓: both runs are 2",
          body:
            "For `(0, 1)` the cell behind is outside the matrix in every direction, so all four walks are allowed. Right: `(0, 2)` is 1 → 2. Down: `(1, 1)` is 1 → 2.\n\n`best = max(0, 2) = 2`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "active", "0,2": "compare", "1,1": "compare" },
            },
            { kind: "calc", label: "length of each run", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "max(0, 2) = 2", state: "found" }] },
          ],
        },
        {
          title: "(0,1) ↘: 2 + 1 = 3",
          body:
            "Down-right: `(1, 2)` is 1 → 2, `(2, 3)` is 1 → 3, then out of bounds. The same three cells as the brute force found - but this time nobody else will walk them.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "active", "1,2": "compare", "2,3": "compare" },
            },
            { kind: "calc", label: "length ↘", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "best = max(2, 3) = 3",
          body:
            "Update the record. The down-left walk from `(0, 1)` reaches `(1, 0) = 0` and returns 1, which changes nothing.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "found", "1,2": "found", "2,3": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "max(2, 3) = 3", state: "found" },
                { name: "↙ length", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(1,2): three directions are skipped",
          body:
            "Now the guard pays off. For `(1, 2)`: the cell to the left `(1, 1)` is 1 → skip `→`; above `(0, 2)` is 1 → skip `↓`; up-left `(0, 1)` is 1 → skip `↘`.\n\nOnly `↙` starts here (up-right `(0, 3)` is 0): it walks `(2, 1) = 0` and ends at length 1.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "1,2": "active", "1,1": "visited", "0,2": "visited", "0,1": "visited", "0,3": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "skipped", value: "→ ↓ ↘", state: "muted" },
                { name: "started", value: "↙ → length 1" },
              ],
            },
          ],
        },
        {
          title: "(2,3): the 3-run is not recounted",
          body:
            "At `(2, 3)` the up-left cell `(1, 2)` is 1, so `↘` is skipped - the run of 3 was already counted from its start `(0, 1)`.\n\nThe other directions are run starts, but each reaches only length 1.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "2,3": "active", "1,2": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "↘", value: "skipped", state: "muted" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Each 1 was walked at most once per direction, so the whole scan is O(m · n) time with O(1) extra space - the best of both worlds.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "mat",
              rows: [
                [0, 1, 1, 0],
                [0, 1, 1, 0],
                [0, 0, 0, 1],
              ],
              states: { "0,1": "found", "1,2": "found", "2,3": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m · n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
