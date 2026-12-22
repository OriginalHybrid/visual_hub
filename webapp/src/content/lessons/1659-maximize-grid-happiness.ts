import type { Lesson } from "../../lib/types";

export const maximizeGridHappiness: Lesson = {
  question: 1659,
  statement:
    "You are given `m`, `n`, `introvertsCount` and `extrovertsCount`. In an `m × n` grid, place at most that many introverts and extroverts - the rest of the cells stay empty, and you do not have to place everyone - where an introvert starts at 120 happiness and loses 30 per occupied neighbor while an extrovert starts at 40 and gains 20 per occupied neighbor. Return the maximum total happiness.",
  example: {
    input: "m = 2, n = 3, introvertsCount = 1, extrovertsCount = 2",
    output: "240",
    explanation:
      "Put the introvert at (0,0) - it has no neighbors, so it keeps 120. Put the extroverts at (0,2) and (1,2): they are neighbors, so each scores 40 + 20 = 60. Total: 120 + 60 + 60 = 240.",
  },
  tags: ["Dynamic Programming", "Backtracking", "Bitmask", "Matrix"],
  approaches: [
    {
      id: "brute-force-fillings",
      name: "Brute force fillings",
      tagline: "Try every cell as empty, introvert or extrovert, score each complete grid, keep the best.",
      time: "O(m·n·3^(m·n))",
      space: "O(m·n)",
      pseudocode: [
        "for grid in product((0, 1, 2), repeat=m * n):",
        "    skip if too many introverts or extroverts",
        "    total = 0",
        "    for each cell (r, c):",
        "        if empty: continue",
        "        total += 120 for introvert, 40 for extrovert",
        "        for up and left neighbors that are occupied:",
        "            total += -30 / +20 for this cell's type",
        "            total += -30 / +20 for the neighbor's type",
        "    best = max(best, total)",
        "return best",
      ],
      code: `from itertools import product

def get_max_grid_happiness(m, n, introverts_count, extroverts_count):
    def score(grid):
        total = 0
        for r in range(m):
            for c in range(n):
                t = grid[r * n + c]
                if t == 0:
                    continue
                total += 120 if t == 1 else 40
                for nr, nc in ((r - 1, c), (r, c - 1)):
                    if nr >= 0 and nc >= 0 and grid[nr * n + nc]:
                        total += -30 if t == 1 else 20
                        total += -30 if grid[nr * n + nc] == 1 else 20
        return total

    best = 0
    for grid in product((0, 1, 2), repeat=m * n):
        if grid.count(1) <= introverts_count and grid.count(2) <= extroverts_count:
            best = max(best, score(grid))
    return best`,
      steps: [
        {
          title: "Every cell has 3 options",
          body:
            "A filling is a choice per cell: empty (0), introvert (1) or extrovert (2). For 2 × 3 = 6 cells that is 3⁶ = **729** candidate grids.\n\nWe generate them all, throw away the ones using too many people, and score the rest.",
          pseudoLine: 1,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [".", ".", "."],
                [".", ".", "."],
              ],
              caption: "one candidate filling - here all empty",
            },
            {
              kind: "vars",
              items: [
                { name: "fillings", value: "3^6 = 729" },
                { name: "best", value: "0" },
                { name: "people", value: "1 intro · 2 extro" },
              ],
            },
          ],
        },
        {
          title: "Score only against up and left",
          body:
            "Scan the grid row by row. For each occupied cell, look only at its **up** and **left** neighbors - every edge is then counted exactly once, when its lower or right end is processed.\n\nEach edge changes both endpoints: an introvert endpoint loses 30, an extrovert endpoint gains 20.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "scan order",
              rows: [
                ["→", "→", "→"],
                ["→", "→", "→"],
              ],
              states: { "0,0": "active" },
              caption: "neighbors already scanned are exactly up and left",
            },
            {
              kind: "vars",
              items: [
                { name: "this cell", value: "120 (intro) or 40 (extro)" },
                { name: "per edge", value: "−30 / +20 each side" },
              ],
            },
          ],
        },
        {
          title: "A lone introvert: 120",
          body:
            "Introvert at (0,0) with no neighbors: `120 - 30 × 0 = 120`.\n\nThat is the largest single-person score - extroverts need neighbors to grow.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "."],
                [".", ".", "."],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "calc",
              left: "120",
              op: "−",
              right: "30 × 0",
              result: "120",
            },
          ],
        },
        {
          title: "Two extroverts side by side",
          body:
            "Extroverts at (0,2) and (1,2) are neighbors of each other. Each one scores `40 + 20 × 1 = 60` - the pair contributes **120**, exactly as much as a lonely introvert.\n\nThat is why packing extroverts together is valuable.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [".", ".", "E"],
                [".", ".", "E"],
              ],
              states: { "0,2": "found", "1,2": "found" },
            },
            { kind: "calc", left: "40", op: "+", right: "20", result: "60" },
            { kind: "vars", items: [{ name: "pair total", value: "60 + 60 = 120" }] },
          ],
        },
        {
          title: "A bad filling: 60 + 60 + 60",
          body:
            "Now squeeze the introvert between the two extroverts. The introvert has 2 neighbors: `120 - 60 = 60`. Each extrovert has 1 neighbor: `40 + 20 = 60`.\n\nTotal 180 - placing people next to each other is not automatically good, it depends on **who** is next to whom.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["E", "I", "E"],
                [".", ".", "."],
              ],
              states: { "0,0": "compare", "0,1": "active", "0,2": "compare" },
            },
            { kind: "calc", left: "60 + 60", op: "+", right: "60", result: "180" },
          ],
        },
        {
          title: "The best filling: 240",
          body:
            "The official layout: introvert in the corner (120), the two extroverts together at the right edge (60 + 60).\n\n`120 + 60 + 60 = 240`, and no filling of 729 beats it - `best` keeps the maximum.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "E"],
                [".", ".", "E"],
              ],
              states: { "0,0": "found", "0,2": "found", "1,2": "found" },
            },
            {
              kind: "calc",
              left: "120",
              op: "+",
              right: "120",
              result: "240",
              verdict: "match",
              verdictText: "current best",
            },
          ],
        },
        {
          title: "Return 240",
          body:
            "Correct, but 3^(m·n) explodes: the maximum grid is 5 × 5, which is 3²⁵ ≈ 8.5 × 10¹¹ fillings. The next approaches build the grid cell by cell and prune instead.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [{ kind: "answer", label: "return", value: "240", sub: "max over 729 fillings" }],
        },
      ],
    },
    {
      id: "backtracking-with-pruning",
      name: "Backtracking with pruning",
      tagline: "Fill cells in row-major order, score each placement from its left and up neighbors only, and cut branches that cannot beat the record.",
      time: "O(3^(m·n)) worst case",
      space: "O(m·n)",
      pseudocode: [
        "cells, best = [], 0",
        "def gain(t):",
        "    l, u = left neighbor, up neighbor (0 if missing)",
        "    total = -30 per introvert neighbor + 20 per extrovert neighbor",
        "    if t == 1: total += 120 - 30 * occupied",
        "    if t == 2: total += 40 + 20 * occupied",
        "    return total",
        "def dfs(i, e, total):",
        "    if grid full or i + e == 0:",
        "        best = max(best, total); return",
        "    if total + i * 120 + e * 200 <= best:",
        "        return",
        "    for t in (empty, introvert, extrovert) that are allowed:",
        "        dfs(..., total + gain(t))",
        "dfs(introverts, extroverts, 0)",
        "return best",
      ],
      code: `def get_max_grid_happiness(m, n, introverts_count, extroverts_count):
    cells, best = [], 0

    def gain(t):
        l = cells[-1] if len(cells) % n else 0
        u = cells[-n] if len(cells) >= n else 0
        occ = (l != 0) + (u != 0)
        total = -30 * (l == 1) - 30 * (u == 1) + 20 * (l == 2) + 20 * (u == 2)
        if t == 1:
            total += 120 - 30 * occ
        if t == 2:
            total += 40 + 20 * occ
        return total

    def dfs(i, e, total):
        nonlocal best
        if len(cells) == m * n or i + e == 0:
            best = max(best, total)
            return
        if total + i * 120 + e * 200 <= best:   # optimistic bound
            return
        for t, ok in ((0, True), (1, i), (2, e)):
            if ok:
                g = gain(t) if t else 0
                cells.append(t)
                dfs(i - (t == 1), e - (t == 2), total + g)
                cells.pop()

    dfs(introverts_count, extroverts_count, 0)
    return best`,
      steps: [
        {
          title: "Build the grid in order",
          body:
            "Instead of finishing a whole grid and then scoring it, place cells one at a time in row-major order and keep the running total.\n\n`cells` is the prefix placed so far; at each position we branch into empty, introvert or extrovert (while counts remain).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [".", ".", "."],
                [".", ".", "."],
              ],
              caption: "the next cell is (0,0)",
            },
            {
              kind: "frames",
              label: "calls",
              frames: [{ name: "dfs(1, 2, 0)", args: "1 introvert · 2 extroverts · total 0", state: "active" }],
            },
          ],
        },
        {
          title: "Introvert at (0,0): +120",
          body:
            "No left or up neighbor exists yet, so `gain(1) = 120 - 30 × 0 = 120`. The total becomes 120.\n\nThe same function will handle every later cell - it only ever looks one cell left and one row up.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "."],
                [".", ".", "."],
              ],
              states: { "0,0": "found" },
            },
            { kind: "calc", left: "120", op: "−", right: "30 × 0", result: "120" },
            { kind: "vars", items: [{ name: "total", value: "120", state: "new" }] },
          ],
        },
        {
          title: "Empty cell: +0",
          body:
            "Cell (0,1) is left empty: `gain` is skipped and the total stays 120.\n\nEmpty cells are always an option - sometimes leaving space between two people is worth more than filling it.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "."],
                [".", ".", "."],
              ],
              states: { "0,0": "found", "0,1": "muted" },
            },
            { kind: "vars", items: [{ name: "total", value: "120" }] },
          ],
        },
        {
          title: "Extrovert at (0,2): +40",
          body:
            "Left neighbor (0,1) is empty and there is no cell above: `gain(2) = 40 + 20 × 0 = 40`.\n\nTotal 160. A lone extrovert is cheap, but it lights up when company arrives.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "E"],
                [".", ".", "."],
              ],
              states: { "0,0": "found", "0,2": "found" },
            },
            { kind: "calc", left: "40", op: "+", right: "20 × 0", result: "40" },
            { kind: "vars", items: [{ name: "total", value: "160" }] },
          ],
        },
        {
          title: "Two empties in the second row",
          body:
            "Cells (1,0) and (1,1) stay empty, so the total is still 160.\n\nTheir only job is to not disturb anything - and the left/up window keeps moving past them.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "E"],
                [".", ".", "."],
              ],
              states: { "0,0": "found", "0,2": "found", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "vars", items: [{ name: "total", value: "160" }] },
          ],
        },
        {
          title: "Extrovert at (1,2): +80",
          body:
            "Now the neighbors finally matter. Left is empty, but **above** sits the extrovert at (0,2).\n\nThis cell earns `40 + 20 = 60`, and the extrovert above gains 20 more: `gain(2) = 60 + 20 = 80`. Total 240.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "E"],
                [".", ".", "E"],
              ],
              states: { "0,0": "found", "0,2": "active", "1,2": "found" },
            },
            { kind: "calc", left: "60", op: "+", right: "20", result: "80" },
            { kind: "vars", items: [{ name: "total", value: "240", state: "found" }] },
          ],
        },
        {
          title: "Grid full → record 240",
          body:
            "After six placements the grid is full (or the people run out), so the branch records `best = max(0, 240) = 240` and returns.\n\nEvery other branch is either recorded the same way or cut by the bound `total + i × 120 + e × 200 ≤ best` - no remaining person can add more than 120 (introvert) or 200 (extrovert, including the boost it gives neighbors).",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "E"],
                [".", ".", "E"],
              ],
              states: { "0,0": "found", "0,2": "found", "1,2": "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "240", state: "found" }] },
          ],
        },
        {
          title: "Return 240",
          body:
            "Same maximum as the brute force, but only promising prefixes are explored - empty cells are still a real branch, and hopeless ones are cut early.\n\nThe worst case is still exponential, which is what the memoized DP removes next.",
          pseudoLine: 16,
          codeLine: 30,
          visual: [{ kind: "answer", label: "return", value: "240", sub: "branch and bound · O(m·n) space" }],
        },
      ],
    },
    {
      id: "profile-dp",
      name: "Profile DP",
      tagline: "The future depends only on the last n cells, so cache (position, rolling mask, people left) and reuse it.",
      time: "O(m·n·3^n·i·e)",
      space: "O(m·n·3^n·i·e)",
      pseudocode: [
        "def dp(pos, mask, i, e):",
        "    if pos == m * n: return 0",
        "    if (pos, mask, i, e) in memo: return memo[...]",
        "    best = dp(pos + 1, shift(mask, 0), i, e)                # leave empty",
        "    if i: best = max(best, gain(mask, pos, 1) + dp(pos + 1, shift(mask, 1), i - 1, e))",
        "    if e: best = max(best, gain(mask, pos, 2) + dp(pos + 1, shift(mask, 2), i, e - 1))",
        "    memo[(pos, mask, i, e)] = best",
        "    return best",
        "shift(mask, t) = (mask * 3 + t) % 3^n",
        "return dp(0, 0, introverts, extroverts)",
      ],
      code: `from functools import lru_cache

def get_max_grid_happiness(m, n, introverts_count, extroverts_count):
    pow3 = [3 ** k for k in range(n + 1)]

    def gain(mask, pos, t):
        l = mask % 3 if pos % n else 0
        u = mask // pow3[n - 1] if pos >= n else 0
        occ = (l != 0) + (u != 0)
        total = -30 * (l == 1) - 30 * (u == 1) + 20 * (l == 2) + 20 * (u == 2)
        if t == 1:
            total += 120 - 30 * occ
        if t == 2:
            total += 40 + 20 * occ
        return total

    @lru_cache(None)
    def dp(pos, mask, i, e):
        if pos == m * n:
            return 0
        best = dp(pos + 1, (mask * 3) % pow3[n], i, e)
        if i:
            best = max(best, gain(mask, pos, 1) + dp(pos + 1, (mask * 3 + 1) % pow3[n], i - 1, e))
        if e:
            best = max(best, gain(mask, pos, 2) + dp(pos + 1, (mask * 3 + 2) % pow3[n], i, e - 1))
        return best

    return dp(0, 0, introverts_count, extroverts_count)`,
      steps: [
        {
          title: "State: (pos, mask, i, e)",
          body:
            "A placement only ever touches the cell to the **left** and the cell **above**. So the past can be compressed into `mask`: the last `n` cells' types in base 3, where digit 0 is the most recent cell and digit `n-1` is the cell above the next one.\n\n`dp(pos, mask, i, e)` = best happiness obtainable from `pos` onward.",
          pseudoLine: 1,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "mask digits (newest first)",
              values: [0, 0, 0],
              indexLabels: ["pos−1", "pos−2", "pos−3"],
              caption: "at pos 0 the window is empty",
            },
            {
              kind: "frames",
              label: "calls",
              frames: [{ name: "dp(0, 000, 1, 2)", args: "pos 0 · mask 0 · 1 intro · 2 extro", state: "active" }],
            },
          ],
        },
        {
          title: "pos 0: introvert is worth 120",
          body:
            "With no neighbors, the three branches would add: empty 0, introvert `120 - 30 × 0 = 120`, extrovert 40. One optimal branch is the introvert: `120 + dp(1, 001, 0, 2)`.\n\nThe mask shifts in a 1: `001` means the last cell was an introvert.",
          pseudoLine: 5,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "."],
                [".", ".", "."],
              ],
              states: { "0,0": "found" },
            },
            { kind: "calc", left: "120", op: "−", right: "30 × 0", result: "120" },
            {
              kind: "array",
              label: "mask digits (newest first)",
              values: [1, 0, 0],
              indexLabels: ["pos−1", "pos−2", "pos−3"],
            },
          ],
        },
        {
          title: "pos 1: leave it empty",
          body:
            "Left is the introvert, so an extrovert here would score 60 and cost the introvert 30: net 30. Its best continuation after that is 80 - the branch is worth 110.\n\nLeaving the cell empty is worth `0 + 120`: the extroverts are saved for where they score 40 and 80. Empty wins, 120 versus 110.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "."],
                [".", ".", "."],
              ],
              states: { "0,0": "found", "0,1": "muted" },
            },
            { kind: "calc", left: "60", op: "−", right: "30", result: "30" },
            {
              kind: "array",
              label: "mask digits (newest first)",
              values: [0, 1, 0],
              indexLabels: ["pos−1", "pos−2", "pos−3"],
              caption: "mask = 003 - the introvert moved to digit 1",
            },
          ],
        },
        {
          title: "pos 2: extrovert, +40",
          body:
            "Left (pos 1) is empty and there is no cell above, so `gain(2) = 40 + 20 × 0 = 40`.\n\nMask becomes `011`: digit 0 is the new extrovert, digit 1 the empty cell, digit 2 the introvert.",
          pseudoLine: 6,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "E"],
                [".", ".", "."],
              ],
              states: { "0,0": "found", "0,1": "muted", "0,2": "found" },
            },
            { kind: "calc", left: "40", op: "+", right: "20 × 0", result: "40" },
            {
              kind: "array",
              label: "mask digits (newest first)",
              values: [2, 0, 1],
              indexLabels: ["pos−1", "pos−2", "pos−3"],
            },
          ],
        },
        {
          title: "pos 3 and 4: empties shift the window",
          body:
            "Placing empty cells still shifts the mask: `011 → 020 → 200` (multiply by 3, keep the last `n` digits).\n\nAfter pos 4 the window is `200`: digit 2 holds the extrovert at (0,2), which is exactly the cell above pos 5.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "E"],
                [".", ".", "."],
              ],
              states: { "0,0": "found", "0,2": "found", "1,0": "muted", "1,1": "muted" },
            },
            {
              kind: "array",
              label: "mask digits (newest first)",
              values: [0, 0, 2],
              indexLabels: ["pos−1", "pos−2", "pos−3"],
              states: { 2: "active" },
              caption: "mask = 018 · digit 2 = the cell above",
            },
          ],
        },
        {
          title: "pos 5: extrovert, +80",
          body:
            "Left is empty, up is the extrovert from digit 2. Own score `40 + 20 = 60`, plus 20 for the extrovert above: `gain(2) = 80`.\n\n`dp(6, ...)` hits the base case and returns 0, so this state returns 80.",
          pseudoLine: 6,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["I", ".", "E"],
                [".", ".", "E"],
              ],
              states: { "0,0": "found", "0,2": "active", "1,2": "found" },
            },
            { kind: "calc", left: "60", op: "+", right: "20", result: "80" },
          ],
        },
        {
          title: "Unwind: 240",
          body:
            "The cached states return one by one: `dp(5) = 80`, `dp(4) = 80`, `dp(3) = 80`, `dp(2) = 40 + 80 = 120`, `dp(1) = 120`, `dp(0) = 120 + 120 = 240`.\n\nEach `(pos, mask, i, e)` is computed once - many different fillings share the same window and people left, and `lru_cache` makes them free.",
          pseudoLine: 2,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "dp(6, ...)", value: "0" },
                { key: "dp(5, 018, 0, 1)", value: "80" },
                { key: "dp(4, 006, 0, 1)", value: "80" },
                { key: "dp(3, 011, 0, 1)", value: "80" },
                { key: "dp(2, 003, 0, 2)", value: "120" },
                { key: "dp(1, 001, 0, 2)", value: "120" },
                { key: "dp(0, 000, 1, 2)", value: "240", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 240",
          body:
            "At most `m·n · 3^n · (i+1) · (e+1)` states, each with 3 transitions. With `n ≤ 5` and at most 6 people of each kind that is a few hundred thousand states - fast and exact.\n\nSame answer as brute force, without enumerating 3^(m·n) fillings.",
          pseudoLine: 10,
          codeLine: 28,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "240",
              sub: "dp(0, 0, 1, 2) · O(m·n·3^n·i·e)",
            },
          ],
        },
      ],
    },
  ],
};
