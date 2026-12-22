import type { Lesson } from "../../lib/types";

export const designExcelSumFormula: Lesson = {
  question: 631,
  statement:
    "Design a spreadsheet. `Excel(height, width)` creates a grid with rows `1..height` and columns `'A'..width`, every cell 0. `set(row, column, val)` writes a number into a cell, `get(row, column)` reads a cell, and `sum(row, column, numbers)` turns a cell into a formula: its value is the sum of the cells listed in `numbers` - single cells like `\"A1\"` or inclusive ranges like `\"A1:B2\"` - and returns that sum. Whenever a cell that a formula reads changes, the formula's value must change too.",
  example: {
    input:
      '["Excel", "set", "sum", "set", "get"] with [[3, "C"], [1, "A", 2], [3, "C", ["A1", "A1:B2"]], [2, "B", 2], [3, "C"]]',
    output: "[null, null, 4, null, 6]",
    explanation:
      'C3 = A1 + (A1 + A2 + B1 + B2) = 2 + 2 = 4. Later B2 becomes 2, so C3 updates to 2 + 2 + 0 + 2 + 0 = 6.',
  },
  tags: ["Hash Table", "Design", "Graph"],
  approaches: [
    {
      id: "recompute-on-read",
      name: "Recompute on read",
      tagline: "Store each formula as written and re-expand it on every read - trivial to update, expensive to query.",
      time: "O(2^depth) worst case per get",
      space: "O(depth) stack",
      pseudocode: [
        "cells = {}                     # cell → number or list of ranges",
        "set(row, col, val): cells[(row, col)] = val",
        "get(row, col):",
        "    v = cells.get((row, col), 0)",
        "    if v is a number: return v",
        "    refs = expand every part of v",
        "    return sum(get(ref) for ref in refs)",
        "sum(row, col, numbers):",
        "    cells[(row, col)] = numbers",
        "    return get(row, col)",
      ],
      code: `def expand(part):                        # "A1" or "A1:B2" -> [(row, col), ...]
    a, _, b = part.partition(':')
    b = b or a
    return [(r, chr(c)) for r in range(int(a[1:]), int(b[1:]) + 1)
                         for c in range(ord(a[0]), ord(b[0]) + 1)]

class Excel:
    def __init__(self, height, width):
        self.cells = {}                  # (row, col) -> number or list of ranges

    def set(self, row, col, val):
        self.cells[(row, col)] = val

    def get(self, row, col):
        v = self.cells.get((row, col), 0)
        if isinstance(v, int):
            return v
        refs = [ref for part in v for ref in expand(part)]
        return sum(self.get(r, c) for r, c in refs)

    def sum(self, row, col, numbers):
        self.cells[(row, col)] = list(numbers)
        return self.get(row, col)`,
      steps: [
        {
          title: "A sheet is a dict of cells",
          body:
            "The simplest design stores one entry per cell: either a plain number or the formula's raw text (a list of ranges). `Excel(3, \"C\")` just creates an empty dict - every missing cell reads as 0.\n\nNothing is precomputed: `get` is the only place where values are produced.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "sheet",
              rows: [
                ["", "A", "B", "C"],
                ["1", 0, 0, 0],
                ["2", 0, 0, 0],
                ["3", 0, 0, 0],
              ],
              caption: "rows 1-3, columns A-C",
            },
            { kind: "hash", label: "cells", entries: [], emptyHint: "empty - every cell reads as 0" },
          ],
        },
        {
          title: "set(1, A, 2): store a constant",
          body:
            "`set` is one assignment: `cells[(1, 'A')] = 2`. No dependencies exist yet, so there is nothing to update.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "sheet",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 0, 0],
                ["3", 0, 0, 0],
              ],
              states: { "1,1": "found" },
            },
            { kind: "hash", label: "cells", entries: [{ key: "A1", value: "2", state: "new" }] },
          ],
        },
        {
          title: "sum(3, C, [A1, A1:B2]): store, then evaluate",
          body:
            "`sum` writes the raw ranges into C3 and immediately calls `get(3, C)`. From here on, all the work happens inside evaluation - the stored formula is never touched again.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "sheet",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 0, 0],
                ["3", 0, 0, "?"],
              ],
              states: { "1,1": "found", "3,3": "active" },
              caption: "C3 holds a formula - its value is computed on demand",
            },
            {
              kind: "hash",
              label: "cells",
              entries: [
                { key: "A1", value: "2" },
                { key: "C3", value: '["A1", "A1:B2"]', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Expand both ranges",
          body:
            "`\"A1\"` is a single cell; `\"A1:B2\"` expands to every cell in rows 1-2 and columns A-B: A1, B1, A2, B2.\n\nConcatenated, C3 must read five references: A1, A1, B1, A2, B2 - A1 appears twice, once directly and once inside the range.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "sheet",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 0, 0],
                ["3", 0, 0, "?"],
              ],
              states: { "1,1": "found", "1,2": "active", "2,1": "active", "2,2": "active" },
              caption: "the A1:B2 rectangle is highlighted",
            },
            {
              kind: "array",
              label: "references to read",
              values: ["A1", "A1", "B1", "A2", "B2"],
              indexLabels: ["1", "2", "3", "4", "5"],
              caption: "A1 appears twice",
            },
          ],
        },
        {
          title: "Evaluate: 2 + 2 + 0 + 0 + 0 = 4",
          body:
            "Each reference is another `get`, recursively: A1 holds 2 (twice), the other cells are empty and read 0. The total is 4, so C3 returns 4.\n\nThis is the price of the design: every read walks the whole expansion again.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "values returned",
              values: [2, 2, 0, 0, 0],
              indexLabels: ["A1", "A1", "B1", "A2", "B2"],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "A1 + A1",
            },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "set(2, B, 2): nothing updates",
          body:
            "B2 becomes 2 - but C3 stored only the *text* of its formula, and nobody is notified. There is no cached value to fix, and no dependency to follow.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "sheet",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 2, 0],
                ["3", 0, 0, "?"],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "muted" },
              caption: "C3 is not recomputed yet",
            },
            {
              kind: "hash",
              label: "cells",
              entries: [
                { key: "A1", value: "2" },
                { key: "B2", value: "2", state: "new" },
                { key: "C3", value: '["A1", "A1:B2"]', state: "muted" },
              ],
            },
          ],
        },
        {
          title: "get(3, C) again: 2 + 2 + 0 + 2 + 0 = 6",
          body:
            "The formula is expanded from scratch - five references again - and now B2 contributes 2. The result is 6.\n\nCorrect, but every read redoes everything; without memoization, a diamond of formulas can blow up exponentially.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "values returned",
              values: [2, 2, 0, 2, 0],
              indexLabels: ["A1", "A1", "B1", "A2", "B2"],
              states: { 3: "active" },
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "2",
              result: "6",
              verdict: "match",
              verdictText: "B2 now contributes 2",
            },
            { kind: "answer", label: "get(3, C)", value: "6", sub: "recomputed from scratch after B2 = 2" },
          ],
        },
      ],
    },
    {
      id: "push-updates",
      name: "Push updates (dependency graph)",
      tagline: "Cache every value and, when one changes, push the difference to exactly the cells that depend on it.",
      time: "get: O(1) · set/sum: O(refs + affected)",
      space: "O(r·c)",
      pseudocode: [
        "val, fwd, bwd = zero sheet, {}, {}",
        "get(r, c): return val[(r, c)]",
        "set(r, c, v): reset(r, c); propagate((r, c), v)",
        "sum(r, c, numbers):",
        "    reset(r, c)",
        "    total = 0",
        "    for part in numbers:",
        "        for src in expand(part):",
        "            total += val[src]",
        "            fwd[src][(r, c)] += 1",
        "            bwd[(r, c)].add(src)",
        "    propagate((r, c), total)",
        "    return total",
        "reset(cell):",
        "    for src in bwd[cell]: fwd[src].remove(cell)",
        "propagate(cell, v):",
        "    diff = v - val[cell]; val[cell] = v",
        "    queue = [(cell, diff)]",
        "    while queue:",
        "        cur, d = queue.pop()",
        "        for dep, n in fwd[cur]:",
        "            val[dep] += d * n",
        "            queue.push((dep, d * n))",
      ],
      code: `from collections import defaultdict, deque

class Excel:
    def __init__(self, height, width):
        self.val = defaultdict(int)         # cell -> current value
        self.fwd = defaultdict(dict)        # source -> {dependent: multiplicity}
        self.bwd = defaultdict(set)        # formula cell -> sources it reads

    def get(self, r, c):
        return self.val[(r, c)]

    def set(self, r, c, v):
        self._link((r, c), {})
        self._propagate((r, c), v)

    def sum(self, r, c, numbers):
        refs = defaultdict(int)
        total = 0
        for part in numbers:
            for src in expand(part):
                total += self.val[src]
                refs[src] += 1
        self._link((r, c), refs)
        return self._propagate((r, c), total)

    def _link(self, cell, refs):
        for old in self.bwd.pop(cell, ()):
            del self.fwd[old][cell]
        for src, n in refs.items():
            self.fwd[src][cell] = n
            self.bwd[cell].add(src)

    def _propagate(self, cell, v):
        diff, self.val[cell] = v - self.val[cell], v
        q = deque([(cell, diff)])
        while q:
            cur, d = q.popleft()
            for dep, n in self.fwd[cur].items():
                q.append((dep, d * n))
                self.val[dep] += d * n
        return v`,
      steps: [
        {
          title: "Three structures, one invariant",
          body:
            "`val` caches every cell's current value. `fwd` maps a cell to the cells that depend on it (with how many times), and `bwd` maps a formula cell back to its sources.\n\nThe invariant: `val[cell]` always equals what the cell's formula would compute. Every write repairs it by pushing the *difference* through `fwd`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "sheet (val)",
              rows: [
                ["", "A", "B", "C"],
                ["1", 0, 0, 0],
                ["2", 0, 0, 0],
                ["3", 0, 0, 0],
              ],
            },
            { kind: "hash", label: "fwd (source → dependents)", entries: [], emptyHint: "no dependencies yet" },
            { kind: "hash", label: "bwd (formula → sources)", entries: [], emptyHint: "no formulas yet" },
          ],
        },
        {
          title: "set(1, A, 2): diff = 2 − 0 = 2",
          body:
            "`set` first drops any formula owned by A1 (there is none), then propagates the difference between the new and old value: `2 − 0 = 2`.\n\nA1 has no dependents, so the queue empties immediately and the sheet simply shows A1 = 2.",
          pseudoLine: 17,
          codeLine: 34,
          visual: [
            {
              kind: "matrix",
              label: "sheet (val)",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 0, 0],
                ["3", 0, 0, 0],
              ],
              states: { "1,1": "found" },
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2", verdictText: "new value − old value" },
            { kind: "hash", label: "fwd", entries: [], emptyHint: "A1 has no dependents - stop" },
          ],
        },
        {
          title: "Add the values: 2 + 2 + 0 + 0 + 0 = 4",
          body:
            "The ranges expand to five references: A1, A1, B1, A2, B2, and the loop accumulates their current values: `2 + 2 + 0 + 0 + 0 = 4`.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "sheet (val)",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 0, 0],
                ["3", 0, 0, 0],
              ],
              states: { "1,1": "found", "1,2": "active", "2,1": "active", "2,2": "active" },
            },
            {
              kind: "array",
              label: "val of each reference",
              values: [2, 2, 0, 0, 0],
              indexLabels: ["A1", "A1", "B1", "A2", "B2"],
            },
            { kind: "vars", items: [{ name: "total", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Record the edges: A1 → C3 counted twice",
          body:
            "After the loop, `_link` stores the backward and forward edges. A1 was read twice, so `fwd[A1][C3] = 2` - one change to A1 must move C3 by twice its delta.\n\n`bwd[C3] = {A1, B1, A2, B2}` remembers the sources so a later `sum` can unlink them first.",
          pseudoLine: 10,
          codeLine: 30,
          visual: [
            {
              kind: "hash",
              label: "fwd",
              entries: [
                { key: "A1", value: "→ C3 ×2", state: "new" },
                { key: "B1", value: "→ C3 ×1" },
                { key: "A2", value: "→ C3 ×1" },
                { key: "B2", value: "→ C3 ×1" },
              ],
            },
            { kind: "hash", label: "bwd", entries: [{ key: "C3", value: "{A1, B1, A2, B2}" }] },
          ],
        },
        {
          title: "propagate C3: diff = 4 − 0 = 4",
          body:
            "C3's old value is 0, so the difference is `4 − 0 = 4` and C3 becomes 4. Nobody depends on C3 yet, so the queue drains after one step and `sum` returns 4.",
          pseudoLine: 12,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "sheet (val)",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 0, 0],
                ["3", 0, 0, 4],
              ],
              states: { "1,1": "found", "3,3": "found" },
            },
            { kind: "calc", left: "4", op: "−", right: "0", result: "4", verdict: "match", verdictText: "C3 = 4" },
            { kind: "vars", items: [{ name: "return", value: "4" }] },
          ],
        },
        {
          title: "set(2, B, 2): diff = 2 − 0 = 2",
          body:
            "Same story for B2: `2 − 0 = 2`. But this time B2 is not a leaf - `fwd[B2]` contains C3 with multiplicity 1, so the queue does not stop.",
          pseudoLine: 17,
          codeLine: 34,
          visual: [
            {
              kind: "matrix",
              label: "sheet (val)",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 2, 0],
                ["3", 0, 0, 4],
              ],
              states: { "2,2": "found", "3,3": "active" },
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2" },
            { kind: "hash", label: "fwd[B2]", entries: [{ key: "B2", value: "→ C3 ×1", state: "active" }] },
          ],
        },
        {
          title: "Push: 4 + 2 × 1 = 6",
          body:
            "For each dependent of B2 we add `diff × multiplicity`: `4 + 2 × 1 = 6`. C3 becomes 6 and `(C3, 2)` is queued - C3 has no dependents, so it ends there.\n\nNo formula was re-evaluated: the delta is enough because every formula is linear in its sources.",
          pseudoLine: 22,
          codeLine: 40,
          visual: [
            {
              kind: "matrix",
              label: "sheet (val)",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 2, 0],
                ["3", 0, 0, 6],
              ],
              states: { "2,2": "found", "3,3": "found" },
            },
            { kind: "calc", left: "4", op: "+", right: "2 × 1", result: "6", verdict: "match", verdictText: "C3 updated" },
            { kind: "vars", items: [{ name: "val[C3]", value: "4 → 6", state: "found" }] },
          ],
        },
        {
          title: "get(3, C) → 6 in O(1)",
          body:
            "`get` just reads the cached matrix entry - no formula, no recursion. That is the payoff of push updates: expensive writes, instant reads.\n\nThe two edge maps plus the sheet cost O(r·c) space.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "sheet (val)",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 2, 0],
                ["3", 0, 0, 6],
              ],
              states: { "3,3": "found" },
            },
            { kind: "answer", label: "get(3, C)", value: "6", sub: "a single dict lookup" },
          ],
        },
      ],
    },
    {
      id: "pull-with-memo",
      name: "Formula graph + memoized evaluation",
      tagline: "Store one flat reference list per formula, then evaluate on demand - memoized so repeated references cost nothing.",
      time: "get: O(closure) · set/sum: O(refs)",
      space: "O(r·c)",
      pseudocode: [
        "cells = {}                     # cell → number or list of refs",
        "set(row, col, val): cells[(row, col)] = val",
        "sum(row, col, numbers):",
        "    cells[(row, col)] = refs of numbers",
        "    return get(row, col)",
        "get(row, col): return eval((row, col), {})",
        "eval(cell, memo):",
        "    v = cells.get(cell, 0)",
        "    if v is a number: return v",
        "    if cell not in memo:",
        "        memo[cell] = sum(eval(ref, memo) for ref in v)",
        "    return memo[cell]",
      ],
      code: `def expand(part):                        # "A1" or "A1:B2" -> [(row, col), ...]
    a, _, b = part.partition(':')
    b = b or a
    return [(r, chr(c)) for r in range(int(a[1:]), int(b[1:]) + 1)
                         for c in range(ord(a[0]), ord(b[0]) + 1)]

class Excel:
    def __init__(self, height, width):
        self.cells = {}                  # cell -> int or list of referenced cells

    def set(self, row, col, val):
        self.cells[(row, col)] = val

    def get(self, row, col):
        return self._eval((row, col), {})

    def sum(self, row, col, numbers):
        self.cells[(row, col)] = [k for part in numbers for k in expand(part)]
        return self.get(row, col)

    def _eval(self, cell, memo):
        v = self.cells.get(cell, 0)
        if isinstance(v, int):
            return v
        if cell not in memo:
            memo[cell] = sum(self._eval(k, memo) for k in v)
        return memo[cell]`,
      steps: [
        {
          title: "One graph, evaluation on demand",
          body:
            "Here a formula cell stores a single flat list of the cells it reads - `\"A1:B2\"` is expanded once, at `sum` time, not on every read. `_eval` walks that graph recursively.\n\n`memo` is a per-call cache: if the same cell is reached twice in one evaluation, the second visit is free.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "sheet",
              rows: [
                ["", "A", "B", "C"],
                ["1", 0, 0, 0],
                ["2", 0, 0, 0],
                ["3", 0, 0, 0],
              ],
            },
            { kind: "hash", label: "cells (formula graph)", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "set(1, A, 2): a constant node",
          body: "A1 stores the plain number 2 - a leaf in the graph, with no outgoing references.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "sheet",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 0, 0],
                ["3", 0, 0, 0],
              ],
              states: { "1,1": "found" },
            },
            { kind: "hash", label: "cells", entries: [{ key: "A1", value: "2", state: "new" }] },
          ],
        },
        {
          title: "sum(3, C, ...): normalize the ranges",
          body:
            "The two ranges become one list of references: A1, A1, B1, A2, B2. C3 now points at five cells (A1 twice), and `get(3, C)` starts an evaluation.",
          pseudoLine: 4,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "sheet",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 0, 0],
                ["3", 0, 0, "?"],
              ],
              states: { "1,1": "found", "1,2": "active", "2,1": "active", "2,2": "active", "3,3": "active" },
            },
            { kind: "hash", label: "cells", entries: [{ key: "C3", value: "[A1, A1, B1, A2, B2]", state: "active" }] },
          ],
        },
        {
          title: "eval(C3): memo miss → recurse",
          body:
            "C3 holds a list, not a number, and the memo is empty - so the sum over its five references begins. Each reference becomes a recursive `eval` call.",
          pseudoLine: 11,
          codeLine: 26,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "eval(C3)", args: "formula · memo = {}", state: "active" }],
            },
            { kind: "hash", label: "cells", entries: [{ key: "C3", value: "[A1, A1, B1, A2, B2]" }] },
          ],
        },
        {
          title: "eval(A1): a constant → 2",
          body:
            "A1 is a number, so the recursion stops immediately: return 2. The caller pauses while the callee runs - that is the `waiting` frame.",
          pseudoLine: 9,
          codeLine: 24,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "eval(A1)", args: "constant 2", state: "active" },
                { name: "eval(C3)", args: "waiting for 1st A1", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [{ key: "A1", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Second A1 hits the memo: 2 + 2 + 0 + 0 + 0 = 4",
          body:
            "The next reference is A1 again - but it is already in `memo`, so no recomputation happens. B1, A2 and B2 evaluate to 0. The sum is 4, stored as `memo[C3]` and returned.\n\nWithout the memo a diamond-shaped graph (two formulas sharing a source) would recompute the shared part exponentially often.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "eval(C3)", args: "memo = {A1: 2} · returning 4", state: "returning" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "A1 + A1 (second hit is cached)",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "A1", value: "2" },
                { key: "C3", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "set(2, B, 2): the graph is untouched",
          body:
            "B2 becomes 2. Nothing is recomputed and no edge changes - the graph still says C3 reads B2, so the next evaluation will pick the new value up automatically.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "sheet",
              rows: [
                ["", "A", "B", "C"],
                ["1", 2, 0, 0],
                ["2", 0, 2, 0],
                ["3", 0, 0, "?"],
              ],
              states: { "2,2": "found", "3,3": "muted" },
            },
            {
              kind: "hash",
              label: "cells",
              entries: [
                { key: "A1", value: "2" },
                { key: "B2", value: "2", state: "new" },
                { key: "C3", value: "[A1, A1, B1, A2, B2]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "get(3, C): fresh memo → 2 + 2 + 0 + 2 + 0 = 6",
          body:
            "Every `get` starts with an empty memo, so C3 is evaluated again: A1 = 2 (cached inside this call), A1 again = 2, B1 = 0, A2 = 0, B2 = 2. Total 6.\n\nReads cost the size of the closure, writes are O(1) - the opposite tradeoff of the push approach.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "values returned",
              values: [2, 2, 0, 0, 2],
              indexLabels: ["A1", "A1", "B1", "A2", "B2"],
              states: { 4: "active" },
            },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6", verdict: "match", verdictText: "B2 now contributes 2" },
            { kind: "answer", label: "get(3, C)", value: "6", sub: "memoized pull evaluation" },
          ],
        },
      ],
    },
  ],
};
