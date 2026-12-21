import type { Lesson } from "../../lib/types";

/** Canonical LeetCode example matrix. */
const matrix: number[][] = [
  [9, 9, 4],
  [6, 6, 8],
  [2, 1, 1],
];

export const longestIncreasingPathInMatrix: Lesson = {
  question: 329,
  statement:
    "Given an `m × n` integer `matrix`, return the length of the longest strictly increasing path. From each cell you may move up, down, left or right - no diagonals, and no wrapping around the edges.",
  example: {
    input: "matrix = [[9,9,4],[6,6,8],[2,1,1]]",
    output: "4",
    explanation: "One longest path is 1 → 2 → 6 → 9: (2,1) → (2,0) → (1,0) → (0,0).",
  },
  tags: ["Array", "Dynamic Programming", "Depth-First Search", "Breadth-First Search", "Matrix", "Memoization"],
  approaches: [
    {
      id: "brute-dfs",
      name: "Brute-force DFS",
      tagline: "From every cell, try every strictly greater neighbour recursively and keep the deepest branch.",
      time: "O(4^(m·n)) worst case",
      space: "O(m·n) recursion depth",
      pseudocode: [
        "dfs(i, j):",
        "    best = 0",
        "    for (di, dj) in ((0,-1), (0,1), (-1,0), (1,0)):",
        "        x, y = i + di, j + dj",
        "        if (x, y) on the grid and matrix[x][y] > matrix[i][j]:",
        "            best = max(best, dfs(x, y))",
        "    return best + 1",
        "",
        "result = 0",
        "for i, j in every cell:",
        "    result = max(result, dfs(i, j))",
        "return result",
      ],
      code: `def longest_increasing_path(matrix):
    rows, cols = len(matrix), len(matrix[0])

    def dfs(i, j):
        best = 0
        for di, dj in ((0, -1), (0, 1), (-1, 0), (1, 0)):
            x, y = i + di, j + dj
            if 0 <= x < rows and 0 <= y < cols and matrix[x][y] > matrix[i][j]:
                best = max(best, dfs(x, y))
        return best + 1

    result = 0
    for i in range(rows):
        for j in range(cols):
            result = max(result, dfs(i, j))
    return result`,
      steps: [
        {
          title: "Every cell is a starting point",
          body:
            "The outer loop tries each of the 9 cells as the start of a path, and `dfs` returns the longest increasing path beginning there. `result` keeps the maximum seen so far.\n\nNo memo yet - every call explores on its own.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "0,0": "active" } },
            { kind: "vars", items: [{ name: "result", value: "0" }, { name: "cells", value: "9" }] },
          ],
        },
        {
          title: "Start (0,0) = 9: test neighbours",
          body:
            "From (0,0) only two neighbours exist: (0,1) = 9 and (1,0) = 6. A path may only step to a strictly greater value, so each one is checked.\n\n`9 > 9` is False and `6 > 9` is False - neither can be entered.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "0,0": "active", "0,1": "compare", "1,0": "compare" },
            },
            {
              kind: "hash",
              label: "neighbour checks",
              entries: [
                { key: "(0,1) = 9", value: "9 > 9 → False", state: "muted" },
                { key: "(1,0) = 6", value: "6 > 9 → False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "No greater neighbour → return 1",
          body:
            "With an empty `best`, the call returns `best + 1 = 1`: the longest path starting at 9 is the cell itself.\n\n`result` becomes `max(0, 1) = 1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "0,0": "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0)", args: "9 → returns 1", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "result", value: "1" }] },
          ],
        },
        {
          title: "Start (2,1) = 1: left is 2",
          body:
            "A more interesting start is (2,1) = 1. Its first neighbour in direction order is (2,0) = 2, and `2 > 1` is True - this branch can be entered.\n\nChecking before recursing is what keeps the path increasing.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "2,1": "active", "2,0": "compare" },
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "greater → descend",
            },
          ],
        },
        {
          title: "Descend 1 → 2",
          body:
            "`best = max(best, dfs(2, 0))` pushes the next level. The parent frame waits on the stack while the child explores.\n\nPath so far: `1 → 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "2,1": "visited", "2,0": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 0)", args: "from 1", state: "active" },
                { name: "dfs(2, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "From 2: up is 6",
          body:
            "At (2,0) = 2, left is off the grid and right is (2,1) = 1, which is not greater. Up is (1,0) = 6: `6 > 2` is True → descend.\n\nDown is off the grid as well.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "2,1": "visited", "2,0": "active", "1,0": "compare" },
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "greater → descend",
            },
          ],
        },
        {
          title: "Descend 2 → 6",
          body:
            "Another call is pushed. The stack is three frames deep and the path is `1 → 2 → 6`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "2,1": "visited", "2,0": "visited", "1,0": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 0)", args: "from 2", state: "active" },
                { name: "dfs(2, 0)", args: "waiting", state: "waiting" },
                { name: "dfs(2, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "From 6: up is 9",
          body:
            "At (1,0) = 6: right is (1,1) = 6 (not greater), up is (0,0) = 9 and `9 > 6` is True → descend.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "2,1": "visited", "2,0": "visited", "1,0": "active", "0,0": "compare" },
            },
            {
              kind: "calc",
              left: "9",
              op: ">",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "greater → descend",
            },
          ],
        },
        {
          title: "Descend 6 → 9: (0,0) is redone",
          body:
            "The fourth frame calls `dfs(0, 0)` - the exact cell solved at the start. Nothing remembers that answer, so all of its neighbour checks run again.\n\nThis repeat is the flaw the next approach fixes.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "2,1": "visited", "2,0": "visited", "1,0": "visited", "0,0": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 0)", args: "computed before!", state: "active" },
                { name: "dfs(1, 0)", args: "waiting", state: "waiting" },
                { name: "dfs(2, 0)", args: "waiting", state: "waiting" },
                { name: "dfs(2, 1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 6 → 2, 2 → 3, 1 → 4",
          body:
            "(0,0) has no greater neighbour, so it returns 1. Each waiting frame takes `max(best, child) + 1`: 6 becomes 2, 2 becomes 3 and 1 becomes 4.\n\n`result = max(1, 4) = 4`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "2,1": "found", "2,0": "found", "1,0": "found", "0,0": "found" },
            },
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [
                { name: "dfs(0, 0)", args: "returns 1", state: "returning" },
                { name: "dfs(1, 0)", args: "returns 2", state: "returning" },
                { name: "dfs(2, 0)", args: "returns 3", state: "returning" },
                { name: "dfs(2, 1)", args: "returns 4", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "Answer 4 - but paths are recomputed",
          body:
            "Other starts are still tried: (2,2) = 1 reaches 8, (1,1) = 6 reaches 9, and each one re-explores suffixes that some other call already solved.\n\nWithout memoization the work can grow exponentially with the number of cells.",
          pseudoLine: 12,
          codeLine: 16,
          note: {
            kind: "warn",
            title: "Why this is the “easy” approach",
            text: "A cell can be reached from many different starts, and every visit redoes its whole subtree. Correct, but far too slow.",
          },
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "2,1": "found", "2,0": "found", "1,0": "found", "0,0": "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "1 → 2 → 6 → 9" },
          ],
        },
      ],
    },
    {
      id: "dfs-memo",
      name: "DFS + memoization",
      tagline: "Keep the DFS, but store each cell's answer the first time - later calls return it instantly.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "memo = [[0] * cols for _ in range(rows)]",
        "",
        "dfs(i, j):",
        "    if memo[i][j]:",
        "        return memo[i][j]",
        "    best = 0",
        "    for (di, dj) in directions:",
        "        x, y = i + di, j + dj",
        "        if (x, y) on the grid and matrix[x][y] > matrix[i][j]:",
        "            best = max(best, dfs(x, y))",
        "    memo[i][j] = best + 1",
        "    return memo[i][j]",
        "",
        "result = 0",
        "for i, j in every cell:",
        "    result = max(result, dfs(i, j))",
        "return result",
      ],
      code: `def longest_increasing_path(matrix):
    rows, cols = len(matrix), len(matrix[0])
    memo = [[0] * cols for _ in range(rows)]

    def dfs(i, j):
        if memo[i][j]:
            return memo[i][j]
        best = 0
        for di, dj in ((0, -1), (0, 1), (-1, 0), (1, 0)):
            x, y = i + di, j + dj
            if 0 <= x < rows and 0 <= y < cols and matrix[x][y] > matrix[i][j]:
                best = max(best, dfs(x, y))
        memo[i][j] = best + 1
        return memo[i][j]

    result = 0
    for i in range(rows):
        for j in range(cols):
            result = max(result, dfs(i, j))
    return result`,
      steps: [
        {
          title: "A memo grid, all zeros",
          body:
            "Same DFS, one addition: `memo[i][j]` stores the answer for a cell once it is computed. 0 means *unknown* - a real path is never 0, since a single cell already counts as 1.\n\nSo `if memo[i][j]:` is a cheap miss/hit test.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix },
            {
              kind: "matrix",
              label: "memo",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              caption: "0 = not computed yet",
            },
          ],
        },
        {
          title: "(0,0) = 9: memo miss → compute",
          body:
            "First start is (0,0). `memo[0][0]` is 0 → falsy, so the recursion does its work instead of returning early.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "0,0": "active" } },
            {
              kind: "matrix",
              label: "memo",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "active" },
            },
            { kind: "vars", items: [{ name: "memo[0][0]", value: "0 → compute", state: "active" }] },
          ],
        },
        {
          title: "9 has no greater neighbour → memo 1",
          body:
            "Neighbours (0,1) = 9 and (1,0) = 6 are both ≤ 9, so `best` stays 0 and `memo[0][0] = 0 + 1 = 1`.\n\nThe cell is solved forever - any later call returns 1 instantly.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "0,0": "found" } },
            {
              kind: "hash",
              label: "neighbour checks",
              entries: [
                { key: "(0,1) = 9", value: "9 > 9 → False", state: "muted" },
                { key: "(1,0) = 6", value: "6 > 9 → False", state: "muted" },
              ],
            },
            {
              kind: "matrix",
              label: "memo",
              rows: [
                [1, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 0)", args: "returns 1", state: "returning" }] },
          ],
        },
        {
          title: "(0,2) = 4: down is 8 → recurse",
          body:
            "The outer loop reaches (0,2) = 4. Its down neighbour is (1,2) = 8: `8 > 4` is True, so `dfs(1, 2)` is called.\n\n`memo[1][2]` is still 0 - this is a real computation.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "0,2": "active", "1,2": "compare" } },
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "greater → descend",
            },
            {
              kind: "matrix",
              label: "memo",
              rows: [
                [1, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,2": "active", "1,2": "active" },
            },
          ],
        },
        {
          title: "8 has no greater neighbour → memo 1",
          body:
            "From 8 every neighbour is smaller or equal (4, 6, 1), so `memo[1][2] = 1` and the call returns. Back in (0,2), `best = 1`, so `memo[0][2] = 2`.\n\nTwo cells solved with one descent.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "1,2": "found", "0,2": "found" } },
            {
              kind: "matrix",
              label: "memo",
              rows: [
                [1, 0, 2],
                [0, 0, 1],
                [0, 0, 0],
              ],
              states: { "0,2": "found", "1,2": "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 2)", args: "returns 1", state: "returning" },
                { name: "dfs(0, 2)", args: "best = 1 → memo 2", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "(1,0) = 6: up is 9 → memo hit",
          body:
            "At (1,0) = 6 the up neighbour is (0,0) = 9, which is greater → `dfs(0, 0)` is called. But `memo[0][0]` is already 1, so the function returns immediately - no neighbour checks, no recursion.\n\nThis is exactly the repeat the brute force redid.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "1,0": "active", "0,0": "compare" } },
            {
              kind: "hash",
              label: "memo lookup",
              entries: [{ key: "memo[0][0]", value: "1 → hit", state: "found" }],
            },
            {
              kind: "matrix",
              label: "memo",
              rows: [
                [1, 1, 2],
                [0, 0, 1],
                [0, 0, 0],
              ],
              states: { "0,0": "found", "1,0": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 0)", args: "memo hit → 1", state: "returning" },
                { name: "dfs(1, 0)", args: "gets 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "memo[1][0] = 2",
          body:
            "With `best = 1`, the cell records `memo[1][0] = 2`. The next time anything needs 6, this value is returned without a single neighbour check.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "1,0": "found" } },
            {
              kind: "matrix",
              label: "memo",
              rows: [
                [1, 1, 2],
                [2, 0, 1],
                [0, 0, 0],
              ],
              states: { "1,0": "found" },
            },
          ],
        },
        {
          title: "(2,0) = 2: lookup 6 → 2 → memo 3",
          body:
            "The only greater neighbour of 2 is (1,0) = 6, and its memo is 2 - returned instantly. So `memo[2][0] = 2 + 1 = 3`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "2,0": "active", "1,0": "compare" } },
            {
              kind: "hash",
              label: "memo lookup",
              entries: [{ key: "memo[1][0]", value: "2 → hit", state: "found" }],
            },
            {
              kind: "matrix",
              label: "memo",
              rows: [
                [1, 1, 2],
                [2, 2, 1],
                [3, 0, 0],
              ],
              states: { "2,0": "found" },
            },
          ],
        },
        {
          title: "(2,1) = 1: best neighbour 2 → memo 4",
          body:
            "Greater neighbours of 1: (2,0) = 2 with memo 3, and (1,1) = 6 with memo 2. `best = max(3, 2) = 3`, so `memo[2][1] = 4`.\n\nThe answer is found - and every cell was computed at most once.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix, states: { "2,1": "active", "2,0": "compare", "1,1": "compare" } },
            {
              kind: "hash",
              label: "memo lookups",
              entries: [
                { key: "memo[2][0]", value: "3", state: "found" },
                { key: "memo[1][1]", value: "2" },
                { key: "best", value: "max(3, 2) = 3", state: "active" },
              ],
            },
            {
              kind: "matrix",
              label: "memo",
              rows: [
                [1, 1, 2],
                [2, 2, 1],
                [3, 4, 0],
              ],
              states: { "2,1": "found" },
            },
          ],
        },
        {
          title: "Return result = 4",
          body:
            "The outer loop still visits (2,2), which hits `memo[1][2] = 1` and records 2 - but `result` stays 4.\n\nEach of the m·n cells is computed once and then reused: O(m·n) time, O(m·n) space. The last approach removes even the recursion.",
          pseudoLine: 17,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "memo (final)",
              rows: [
                [1, 1, 2],
                [2, 2, 1],
                [3, 4, 2],
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
    {
      id: "topological-peel",
      name: "Topological peel",
      tagline: "Count greater neighbours, then remove peaks layer by layer - the number of layers is the answer.",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "indegree = [[0] * cols for _ in range(rows)]",
        "for i, j in every cell:",
        "    for (di, dj) in directions:",
        "        x, y = i + di, j + dj",
        "        if (x, y) on the grid and matrix[x][y] > matrix[i][j]:",
        "            indegree[i][j] += 1",
        "",
        "layer = [cells with indegree 0]",
        "result = 0",
        "while layer:",
        "    next_layer = []",
        "    for i, j in layer:",
        "        for (di, dj) in directions:",
        "            x, y = i + di, j + dj",
        "            if (x, y) on the grid and matrix[i][j] > matrix[x][y]:",
        "                indegree[x][y] -= 1",
        "                if indegree[x][y] == 0:",
        "                    next_layer.append((x, y))",
        "    layer = next_layer",
        "    result += 1",
        "return result",
      ],
      code: `def longest_increasing_path(matrix):
    rows, cols = len(matrix), len(matrix[0])
    dirs = ((0, -1), (0, 1), (-1, 0), (1, 0))
    indegree = [[0] * cols for _ in range(rows)]
    for i in range(rows):
        for j in range(cols):
            for di, dj in dirs:
                x, y = i + di, j + dj
                if 0 <= x < rows and 0 <= y < cols and matrix[x][y] > matrix[i][j]:
                    indegree[i][j] += 1
    layer = [(i, j) for i in range(rows) for j in range(cols) if indegree[i][j] == 0]
    result = 0
    while layer:
        next_layer = []
        for i, j in layer:
            for di, dj in dirs:
                x, y = i + di, j + dj
                if 0 <= x < rows and 0 <= y < cols and matrix[i][j] > matrix[x][y]:
                    indegree[x][y] -= 1
                    if indegree[x][y] == 0:
                        next_layer.append((x, y))
        layer = next_layer
        result += 1
    return result`,
      steps: [
        {
          title: "Indegree = number of greater neighbours",
          body:
            "Think of an arrow from every cell to each strictly smaller neighbour. Then `indegree[i][j]` counts the arrows pointing into (i, j) from above - how many greater neighbours it has.\n\nFor (0,2) = 4: (0,1) = 9 is greater and (1,2) = 8 is greater → indegree 2.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "0,2": "active", "0,1": "compare", "1,2": "compare" },
            },
            {
              kind: "hash",
              label: "neighbours of 4",
              entries: [
                { key: "(0,1) = 9", value: "9 > 4 → +1", state: "found" },
                { key: "(1,2) = 8", value: "8 > 4 → +1", state: "found" },
              ],
            },
            {
              kind: "matrix",
              label: "indegree",
              rows: [
                ["-", "-", 2],
                ["-", "-", "-"],
                ["-", "-", "-"],
              ],
              states: { "0,2": "active" },
            },
          ],
        },
        {
          title: "Full indegree grid, layer of zeros",
          body:
            "Every cell is counted. Cells with indegree 0 have no greater neighbour - they are the peaks (9, 9, 8) and any increasing path ends there.\n\nThey form the first layer of a peel: remove peaks, and their smaller neighbours lose one incoming arrow.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "matrix", rows: matrix },
            {
              kind: "matrix",
              label: "indegree",
              rows: [
                [0, 0, 2],
                [1, 2, 0],
                [1, 2, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,2": "found" },
              caption: "green = 0 → no greater neighbour",
            },
            {
              kind: "array",
              label: "layer",
              values: ["(0,0) 9", "(0,1) 9", "(1,2) 8"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "Peel (0,0) = 9: 6 reaches zero",
          body:
            "The only smaller neighbour of 9 at (0,0) is (1,0) = 6. Its indegree drops `1 → 0`, so it joins the next layer.\n\n(0,1) = 9 is not smaller, so the right neighbour is untouched.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "0,0": "out", "1,0": "active", "0,1": "muted" },
            },
            {
              kind: "matrix",
              label: "indegree",
              rows: [
                [0, 0, 2],
                [0, 2, 0],
                [1, 2, 1],
              ],
              states: { "0,0": "muted", "1,0": "active" },
            },
            { kind: "vars", items: [{ name: "(1,0)", value: "1 → 0 → queued", state: "found" }] },
          ],
        },
        {
          title: "Peel (0,1) = 9: 4 and 6 drop to 1",
          body:
            "From (0,1) = 9 the smaller neighbours are (0,2) = 4 and (1,1) = 6. Neither reaches zero yet: each goes `2 → 1`.\n\nThey still wait for one more incoming arrow to be removed.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "0,1": "out", "0,2": "active", "1,1": "active" },
            },
            {
              kind: "matrix",
              label: "indegree",
              rows: [
                [0, 0, 1],
                [0, 1, 0],
                [1, 2, 1],
              ],
              states: { "0,2": "active", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "(0,2)", value: "2 → 1" },
                { name: "(1,1)", value: "2 → 1" },
              ],
            },
          ],
        },
        {
          title: "Peel (1,2) = 8: three cells reach zero",
          body:
            "The smaller neighbours of 8 are (0,2) = 4, (1,1) = 6 and (2,2) = 1. Each goes `1 → 0`, so all three join the next layer.\n\nLayer 1 is fully processed.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "1,2": "out", "0,2": "found", "1,1": "found", "2,2": "found" },
            },
            {
              kind: "matrix",
              label: "indegree",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [1, 2, 0],
              ],
              states: { "0,2": "found", "1,1": "found", "2,2": "found" },
            },
          ],
        },
        {
          title: "Layer 1 done → result = 1",
          body:
            "`layer = next_layer` swaps in the four newly freed cells: (1,0), (0,2), (1,1), (2,2). `result` increments to 1 - every removed cell so far sits one step below a peak.\n\nIn general the number of layers equals the longest path.",
          pseudoLine: 20,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "indegree",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [1, 2, 0],
              ],
            },
            {
              kind: "array",
              label: "layer (2)",
              values: ["(1,0) 6", "(0,2) 4", "(1,1) 6", "(2,2) 1"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "vars", items: [{ name: "result", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Layer 2: 2 and 1 lose one arrow",
          body:
            "Peeling the four cells of layer 2: (1,0) = 6 frees (2,0) = 2 (`1 → 0`), and (1,1) = 6 takes (2,1) = 1 from 2 to 1. (0,2) = 4 and (2,2) = 1 have no smaller neighbours.\n\nOnly (2,0) enters the next layer; `result` becomes 2.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "1,0": "out", "0,2": "out", "1,1": "out", "2,2": "out", "2,0": "active", "2,1": "compare" },
            },
            {
              kind: "matrix",
              label: "indegree",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 1, 0],
              ],
              states: { "2,0": "found", "2,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "(2,0)", value: "1 → 0 → queued", state: "found" },
                { name: "(2,1)", value: "2 → 1" },
                { name: "result", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Layer 3: 2 frees 1 → result 3",
          body:
            "From (2,0) = 2 the only smaller neighbour is (2,1) = 1: `1 → 0`, queued. `result` becomes 3 and the next layer is just [(2,1)].",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "2,0": "out", "2,1": "active" },
            },
            {
              kind: "matrix",
              label: "indegree",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "2,1": "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "3" }, { name: "layer (4)", value: "[(2,1)]" }] },
          ],
        },
        {
          title: "Layer 4: (2,1) = 1 has nothing below",
          body:
            "Peeling the last cell removes no arrows - it is the smallest value with no smaller neighbour. `next_layer` stays empty, `result` becomes 4, and `while layer` stops.\n\nEvery cell was processed exactly once: O(m·n) time and O(m·n) space, with no recursion at all.",
          pseudoLine: 21,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "matrix",
              rows: matrix,
              states: { "2,1": "found", "2,0": "found", "1,0": "found", "0,0": "found" },
            },
            {
              kind: "matrix",
              label: "indegree (all peeled)",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
