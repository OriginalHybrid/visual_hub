import type { Lesson } from "../../lib/types";

export const gridIllumination: Lesson = {
  question: 1001,
  statement:
    "An `n × n` grid has lamps at given cells. A lamp lights its own cell, its whole row, its whole column and both diagonals. For each query cell return `1` if it is lit, then switch off every lamp in the 3×3 block around it. Return all answers in query order.",
  example: {
    input: "n = 5, lamps = [[0,0],[4,4]], queries = [[1,1],[1,0]]",
    output: "[1, 0]",
    explanation:
      "(1,1) shares the diagonal r − c = 0 with lamp (0,0) → 1, and (0,0) is switched off; (1,0) is lit by nothing → 0.",
  },
  tags: ["Array", "Hash Table", "Matrix"],
  approaches: [
    {
      id: "scan-all-lamps",
      name: "Scan all lamps",
      tagline: "For every query, test each lamp for a shared row, column or diagonal, then delete the 3×3 block.",
      time: "O(l · q + l)",
      space: "O(l)",
      pseudocode: [
        "lamps = set of lamp positions        # duplicates removed",
        "result = []",
        "for each query (qr, qc):",
        "    lit = any lamp with r == qr or c == qc or r-c == qr-qc or r+c == qr+qc",
        "    result.append(1 if lit else 0)",
        "    for nr in qr-1 .. qr+1:",
        "        for nc in qc-1 .. qc+1:",
        "            remove (nr, nc) from lamps if present",
        "return result",
      ],
      code: `def grid_illumination(n, lamps, queries):
    lamps = set(map(tuple, lamps))
    result = []
    for qr, qc in queries:
        lit = any(r == qr or c == qc or r - c == qr - qc or r + c == qr + qc for r, c in lamps)
        result.append(1 if lit else 0)
        for nr in range(max(qr - 1, 0), min(qr + 1, n - 1) + 1):
            for nc in range(max(qc - 1, 0), min(qc + 1, n - 1) + 1):
                lamps.discard((nr, nc))
    return result`,
      steps: [
        {
          title: "Lamps as a set",
          body:
            "A lamp lights four whole lines through its cell: its row, its column, and both diagonals (where `r − c` or `r + c` is constant).\n\nThe two lamps sit at `(0,0)` and `(4,4)`. A set makes removal O(1) and silently drops duplicate lamps.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid n = 5",
              rows: [
                ["L", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "L"],
              ],
              states: { "0,0": "found", "4,4": "found" },
              caption: "L = lamp on",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "lamps", value: "{(0,0), (4,4)}" }] },
          ],
        },
        {
          title: "Query (1,1) · test lamp (0,0)",
          body:
            "For each lamp, test four lines: same row (`r == qr`), same column (`c == qc`), same diagonal (`r − c == qr − qc`), same anti-diagonal (`r + c == qr + qc`).\n\nRow `0 ≠ 1` and column `0 ≠ 1`, but `0 − 0 = 0` and `1 − 1 = 0` - the diagonal matches.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["L", "·", "·", "·", "·"],
                ["·", "Q", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "L"],
              ],
              states: { "0,0": "found", "1,1": "active" },
              caption: "Q = query cell",
            },
            { kind: "calc", label: "row", left: "0", op: "==", right: "1", result: "False" },
            {
              kind: "calc",
              label: "diagonal",
              left: "0 − 0",
              op: "==",
              right: "1 − 1",
              result: "True",
              verdict: "match",
              verdictText: "shares r − c = 0",
            },
          ],
        },
        {
          title: "Append 1",
          body: "`any` found a matching line, so the query is illuminated: append 1 to the result.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "lit", value: "True", state: "found" }, { name: "result", value: "[1]" }] },
          ],
        },
        {
          title: "Switch off the 3×3 block",
          body:
            "Every lamp inside rows 0..2 × columns 0..2 is turned off - the query cell and its eight neighbours (clamped to the grid).\n\nLamp `(0,0)` lies inside and is discarded; `(4,4)` survives.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["L", "·", "·", "·", "·"],
                ["·", "Q", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "L"],
              ],
              states: {
                "0,0": "out",
                "1,1": "active",
                "4,4": "found",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,2": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
              },
              caption: "the 3×3 block around the query is cleared",
            },
          ],
        },
        {
          title: "Query (1,0) · test lamp (4,4)",
          body:
            "Only `(4,4)` is still on. Row `4 ≠ 1`, column `4 ≠ 0`, diagonal `4 − 4 = 0` vs `1 − 0 = 1`, anti-diagonal `4 + 4 = 8` vs `1 + 0 = 1`.\n\nNothing matches - the cell is dark.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·", "·", "·", "·"],
                ["Q", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "L"],
              ],
              states: { "1,0": "active", "4,4": "found" },
            },
            { kind: "calc", label: "row", left: "4", op: "==", right: "1", result: "False" },
            { kind: "calc", label: "diagonal", left: "4 − 4", op: "==", right: "1 − 0", result: "False" },
          ],
        },
        {
          title: "Append 0 and return [1, 0]",
          body:
            "No line matches, so append 0. The 3×3 block around `(1,0)` holds no lamps, so nothing changes.\n\nScanning every lamp per query costs O(l) each - the next approach answers a query in O(1).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "result", value: "[1, 0]" }] },
            { kind: "answer", label: "return", value: "[1, 0]", sub: "first query lit, second dark" },
          ],
        },
      ],
    },
    {
      id: "line-counters",
      name: "Line counters",
      tagline: "Count lamps per row, column and diagonal once; each query is four dictionary lookups.",
      time: "O(l + q)",
      space: "O(l)",
      pseudocode: [
        "on = set(); row, col, diag, anti = counters",
        "for each lamp (r, c):",
        "    if (r, c) already on: skip",
        "    on.add((r, c))",
        "    row[r] += 1; col[c] += 1",
        "    diag[r-c] += 1; anti[r+c] += 1",
        "result = []",
        "for each query (qr, qc):",
        "    lit = row[qr] or col[qc] or diag[qr-qc] or anti[qr+qc]",
        "    result.append(1 if lit else 0)",
        "    for each cell (nr, nc) in 3×3 around query:",
        "        if (nr, nc) not on: continue",
        "        remove it and decrement the four counters",
        "return result",
      ],
      code: `from collections import defaultdict
def grid_illumination(n, lamps, queries):
    on = set()
    row, col, diag, anti = defaultdict(int), defaultdict(int), defaultdict(int), defaultdict(int)
    for r, c in lamps:
        if (r, c) not in on:
            on.add((r, c))
            row[r] += 1; col[c] += 1
            diag[r - c] += 1; anti[r + c] += 1
    result = []
    for qr, qc in queries:
        lit = row[qr] or col[qc] or diag[qr - qc] or anti[qr + qc]
        result.append(1 if lit else 0)
        for nr in (qr - 1, qr, qr + 1):
            for nc in (qc - 1, qc, qc + 1):
                if (nr, nc) in on:
                    on.remove((nr, nc))
                    row[nr] -= 1; col[nc] -= 1
                    diag[nr - nc] -= 1; anti[nr + nc] -= 1
    return result`,
      steps: [
        {
          title: "Count lamps per line",
          body:
            "Instead of testing every lamp per query, keep four counters: `row[r]`, `col[c]`, `diag[r−c]`, `anti[r+c]` - how many lamps light each line. A line is lit iff its count is positive.\n\nWith `(0,0)` and `(4,4)`: both share the main diagonal, so `diag[0] = 2`, not just True.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["L", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "L"],
              ],
              states: { "0,0": "found", "4,4": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row[0]", value: "1" },
                { name: "row[4]", value: "1" },
                { name: "col[0]", value: "1" },
                { name: "col[4]", value: "1" },
                { name: "diag[0]", value: "2", state: "active" },
                { name: "anti[0]", value: "1" },
                { name: "anti[8]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Query (1,1): four lookups",
          body:
            "`row[1] = 0`, `col[1] = 0`, `diag[1 − 1] = diag[0] = 2`, `anti[1 + 1] = anti[2] = 0`.\n\nThe third lookup is non-zero, so the OR is truthy - no need to inspect anything else.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["L", "·", "·", "·", "·"],
                ["·", "Q", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "L"],
              ],
              states: { "0,0": "found", "1,1": "active", "4,4": "found" },
            },
            { kind: "calc", label: "diagonal", left: "diag[1 − 1]", op: "=", right: "diag[0]", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "row[1]", value: "0" },
                { name: "col[1]", value: "0" },
                { name: "anti[2]", value: "0" },
                { name: "lit", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append 1",
          body: "The query is lit, so the first answer is 1.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [{ kind: "vars", items: [{ name: "result", value: "[1]" }] }],
        },
        {
          title: "Remove (0,0) · decrement 4 counters",
          body:
            "`(0,0)` is inside the 3×3 block around `(1,1)`, so it is removed and every counter it fed goes down by one: `row[0]` 1→0, `col[0]` 1→0, `diag[0]` 2→1, `anti[0]` 1→0.\n\n`diag[0]` stays 1 - `(4,4)` still lights that diagonal. That is exactly why counters beat booleans.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["L", "·", "·", "·", "·"],
                ["·", "Q", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "L"],
              ],
              states: {
                "0,0": "out",
                "1,1": "active",
                "4,4": "found",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,2": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
              },
            },
            {
              kind: "hash",
              label: "after the removal",
              entries: [
                { key: "row[0]", value: "1 → 0", state: "muted" },
                { key: "col[0]", value: "1 → 0", state: "muted" },
                { key: "diag[0]", value: "2 → 1", state: "active" },
                { key: "anti[0]", value: "1 → 0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Query (1,0): all four counters 0",
          body:
            "`row[1] = 0`, `col[0] = 0` (the lamp that used it is off), `diag[1 − 0] = diag[1] = 0`, `anti[1 + 0] = anti[1] = 0`.\n\nEvery term of the OR is 0, so the cell is dark.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["·", "·", "·", "·", "·"],
                ["Q", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "L"],
              ],
              states: { "1,0": "active", "4,4": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "row[1]", value: "0" },
                { name: "col[0]", value: "0" },
                { name: "diag[1]", value: "0" },
                { name: "anti[1]", value: "0" },
                { name: "lit", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Append 0 and return [1, 0]",
          body:
            "The second answer is 0 and no lamps sit in its 3×3 block, so nothing else changes.\n\nEach lamp is counted once and removed at most once: O(l + q) total.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            { kind: "vars", items: [{ name: "result", value: "[1, 0]" }] },
            { kind: "answer", label: "return", value: "[1, 0]", sub: "O(l + q) time · O(l) space" },
          ],
        },
      ],
    },
  ],
};
