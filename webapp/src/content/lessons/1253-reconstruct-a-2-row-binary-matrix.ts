import type { Lesson } from "../../lib/types";

export const reconstructA2RowBinaryMatrix: Lesson = {
  question: 1253,
  statement:
    "Given the integers `upper` and `lower` and an array `colsum`, reconstruct a binary matrix with exactly 2 rows and `colsum.length` columns. Column `i` must hold `colsum[i]` ones, the first row exactly `upper` ones and the second row exactly `lower` ones. Return `[top, bottom]` - any valid matrix - or `[]` if no such matrix exists.",
  example: {
    input: "upper = 2, lower = 1, colsum = [1,1,1]",
    output: "[[1,1,0],[0,0,1]]",
    explanation:
      "Each column sums to 1. The top row has two ones and the bottom row one, so upper = 2 and lower = 1 are both satisfied.",
  },
  tags: ["Array", "Matrix", "Greedy"],
  approaches: [
    {
      id: "try-every-split",
      name: "Try every split",
      tagline: "A column with sum 1 can go to either row - branch on every choice and backtrack when a budget runs out.",
      time: "O(2ⁿ) worst case",
      space: "O(n)",
      pseudocode: [
        "options = {0: [(0,0)], 1: [(1,0), (0,1)], 2: [(1,1)]}",
        "place(i, up, low):",
        "    if i == n: return up == 0 and low == 0",
        "    for (t, b) in options[colsum[i]]:",
        "        if t <= up and b <= low:",
        "            top[i], bottom[i] = t, b",
        "            if place(i+1, up-t, low-b): return True",
        "    return False",
        "return [top, bottom] if place(0, upper, lower) else []",
      ],
      code: `def reconstruct_matrix(upper, lower, colsum):
    n = len(colsum)
    top, bottom = [0] * n, [0] * n
    options = {0: [(0, 0)], 1: [(1, 0), (0, 1)], 2: [(1, 1)]}

    def place(i, up, low):
        if i == n:
            return up == 0 and low == 0
        for t, b in options[colsum[i]]:
            if t <= up and b <= low:
                top[i], bottom[i] = t, b
                if place(i + 1, up - t, low - b):
                    return True
        return False

    if not place(0, upper, lower):
        return []
    return [top, bottom]`,
      steps: [
        {
          title: "Start with the full budget",
          body:
            "The two rows must spend exactly `upper = 2` and `lower = 1` ones. Each column is forced by its sum: 0 → `(0,0)`, 2 → `(1,1)`, while 1 → `(1,0)` or `(0,1)`.\n\nBacktracking walks the columns left to right, tries each legal split, and undoes it when the rest cannot be completed.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "colsum",
              values: [1, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "matrix",
              label: "result",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              caption: "top row above, bottom row below",
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "2" },
                { name: "low", value: "1" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Column 0: two possible splits",
          body:
            "`colsum[0] = 1`, so the menu is `(1,0)` first, `(0,1)` second. Before placing anything the guard checks the budget: the first option needs `1 ≤ up = 2` and `0 ≤ low = 1` - both true.\n\nSo the recursion tries a one in the top row first, keeping the bottom-row option as a backup.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "colsum",
              values: [1, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "matrix",
              label: "result",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
            },
            {
              kind: "hash",
              label: "options for colsum[0] = 1",
              entries: [
                { key: "(1,0)", value: "1 ≤ 2 and 0 ≤ 1 → try", state: "active" },
                { key: "(0,1)", value: "kept as backup", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "up", value: "2" }, { name: "low", value: "1" }] },
          ],
        },
        {
          title: "Place top[0] = 1",
          body:
            "The option is legal, so column 0 becomes `(1,0)`: `top[0] = 1` and `bottom[0] = 0`.\n\nThe budgets shrink to `up = 2 - 1 = 1` and `low = 1 - 0 = 1`, and the recursion moves on to column 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "colsum",
              values: [1, 1, 1],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, "·", "·"],
                [0, "·", "·"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "calc", label: "up after this column", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "up", value: "1", state: "active" }, { name: "low", value: "1" }] },
          ],
        },
        {
          title: "Column 1: top still fits",
          body:
            "`colsum[1] = 1` again. The guard for `(1,0)` asks `1 ≤ up = 1` and `0 ≤ low = 1` - still true, though only just.\n\nOne more top-row one will use the last unit of `up`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "colsum",
              values: [1, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, "·", "·"],
                [0, "·", "·"],
              ],
              states: { "0,0": "found" },
            },
            {
              kind: "hash",
              label: "guard for (1,0)",
              entries: [
                { key: "t ≤ up", value: "1 ≤ 1 ✓", state: "found" },
                { key: "b ≤ low", value: "0 ≤ 1 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Place top[1] = 1 → up = 0",
          body:
            "Column 1 is `(1,0)` too. Now `up = 1 - 1 = 0` while `low` is still 1.\n\nThe top row is full, so every remaining column with sum 1 must be paid by the bottom row.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "colsum",
              values: [1, 1, 1],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 1, "·"],
                [0, 0, "·"],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            { kind: "vars", items: [{ name: "up", value: "0", state: "active" }, { name: "low", value: "1" }] },
          ],
        },
        {
          title: "Column 2: top rejected",
          body:
            "`colsum[2] = 1` and the first option is `(1,0)` again - but the guard now computes `1 ≤ up = 0`, which is False, so that option is skipped.\n\nThe loop falls through to `(0,1)`, which needs `0 ≤ up = 0` and `1 ≤ low = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "colsum",
              values: [1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 1, "·"],
                [0, 0, "·"],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            {
              kind: "hash",
              label: "guard at column 2",
              entries: [
                { key: "(1,0)", value: "1 > up 0 → reject", state: "muted" },
                { key: "(0,1)", value: "0 ≤ 0, 1 ≤ 1 → ok", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "up", value: "0" }, { name: "low", value: "1" }] },
          ],
        },
        {
          title: "Place bottom[2] = 1",
          body:
            "The second option fits, so column 2 becomes `(0,1)`: `bottom[2] = 1` and `low = 1 - 1 = 0`.\n\nAll three columns are assigned and both budgets are exactly zero.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "colsum",
              values: [1, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,2": "found", "0,2": "muted", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "vars", items: [{ name: "up", value: "0" }, { name: "low", value: "0", state: "found" }] },
          ],
        },
        {
          title: "All columns filled → return",
          body:
            "At `i = n = 3` the base case checks `up == 0 and low == 0` - true - so `place` returns True and every caller returns at once. The matrix is the answer.\n\nIf this branch had failed, the assignment would be undone and the next option tried. That backtracking is what makes the search exhaustive.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,2": "found" },
            },
            { kind: "answer", label: "return", value: "[[1,1,0],[0,0,1]]", sub: "top: 2 ones · bottom: 1 one" },
          ],
        },
      ],
    },
    {
      id: "count-validate-fill",
      name: "Count, validate, then fill",
      tagline: "Two passes: prove the totals can work, then hand each sum-1 column to a row that still has capacity.",
      time: "O(n)",
      space: "O(n) for the output",
      pseudocode: [
        "twos, ones = colsum.count(2), colsum.count(1)",
        "if twos > upper or twos > lower: return []",
        "if upper + lower != 2 * twos + ones: return []",
        "up, low = upper - twos, lower - twos",
        "for i, s in enumerate(colsum):",
        "    if s == 2: top[i] = bottom[i] = 1",
        "    elif s == 1 and up > 0: top[i], up = 1, up - 1",
        "    elif s == 1: bottom[i], low = 1, low - 1",
        "return [top, bottom]",
      ],
      code: `def reconstruct_matrix(upper, lower, colsum):
    twos = colsum.count(2)
    ones = colsum.count(1)
    if twos > upper or twos > lower:
        return []
    if upper + lower != 2 * twos + ones:
        return []
    top, bottom = [0] * len(colsum), [0] * len(colsum)
    up, low = upper - twos, lower - twos
    for i, s in enumerate(colsum):
        if s == 2:
            top[i] = bottom[i] = 1
        elif s == 1 and up > 0:
            top[i], up = 1, up - 1
        elif s == 1:
            bottom[i], low = 1, low - 1
    return [top, bottom]`,
      steps: [
        {
          title: "Count the columns by sum",
          body:
            "Before filling anything, count how many columns are already decided: `colsum = [1,1,1]` contains `twos = 0` columns with sum 2 and `ones = 3` columns with sum 1.\n\nA sum-2 column forces a one in **both** rows; a sum-1 column needs exactly one row.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "colsum", values: [1, 1, 1], caption: "0 twos · 3 ones" },
            { kind: "vars", items: [{ name: "twos", value: "0" }, { name: "ones", value: "3" }, { name: "upper", value: "2" }, { name: "lower", value: "1" }] },
          ],
        },
        {
          title: "Check the forced ones fit",
          body:
            "Each sum-2 column takes one one from each row, so we need `twos ≤ upper` and `twos ≤ lower`: `0 ≤ 2` and `0 ≤ 1` both hold.\n\nIf either failed, no matrix could exist and we would return `[]` right here.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "budget check",
              entries: [
                { key: "twos ≤ upper", value: "0 ≤ 2 ✓", state: "found" },
                { key: "twos ≤ lower", value: "0 ≤ 1 ✓", state: "found" },
                { key: "verdict", value: "continue", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "twos", value: "0" }, { name: "upper", value: "2" }, { name: "lower", value: "1" }] },
          ],
        },
        {
          title: "Check the total number of ones",
          body:
            "The matrix must contain `upper + lower = 2 + 1 = 3` ones, and `colsum` demands `2·twos + ones = 2·0 + 3 = 3`. The totals agree, so a solution is still possible.\n\nThis second check catches inputs that pass the first test but can never balance, such as `upper = 2, lower = 0, colsum = [1,1,1]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "ones available vs demanded",
              entries: [
                { key: "upper + lower", value: "2 + 1 = 3" },
                { key: "2·twos + ones", value: "2·0 + 3 = 3", state: "found" },
                { key: "verdict", value: "equal → continue", state: "active" },
              ],
            },
            { kind: "calc", left: "3", op: "=", right: "3", result: "balanced", verdict: "match", verdictText: "the counts agree" },
          ],
        },
        {
          title: "Reserve the forced ones",
          body:
            "After the sum-2 columns are paid for, the top row still needs `up = upper - twos = 2 - 0 = 2` ones and the bottom row `low = lower - twos = 1 - 0 = 1`.\n\nTogether that is 3, exactly the number of sum-1 columns.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "up = upper − twos", value: "2 − 0 = 2", state: "active" },
                { name: "low = lower − twos", value: "1 − 0 = 1", state: "active" },
              ],
            },
            { kind: "hash", label: "remaining demand", entries: [{ key: "up + low", value: "3" }, { key: "sum-1 columns", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Column 0: up = 2 > 0 → top",
          body:
            "`s = 1`. The `elif` tests `up > 0` first: `2 > 0`, so the one goes to the top row. Afterwards `up = 2 - 1 = 1`; `low` is untouched.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "array", label: "colsum", values: [1, 1, 1], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, "·", "·"],
                [0, "·", "·"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "vars", items: [{ name: "s", value: "1" }, { name: "up before", value: "2" }, { name: "up after", value: "1", state: "active" }, { name: "low", value: "1" }] },
          ],
        },
        {
          title: "Column 1: up = 1 > 0 → top again",
          body:
            "Same test, still true: `up = 1 > 0`, so the second one also lands on top and `up` becomes 0.\n\nThe bottom row is still owed one one.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "array", label: "colsum", values: [1, 1, 1], states: { 0: "visited", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 1, "·"],
                [0, 0, "·"],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            { kind: "vars", items: [{ name: "up before", value: "1" }, { name: "up after", value: "0", state: "active" }, { name: "low", value: "1" }] },
          ],
        },
        {
          title: "Column 2: up = 0 → bottom",
          body:
            "The test `up > 0` now sees 0 and is False, so the next `elif s == 1` branch runs: the one goes to the bottom row and `low = 1 - 1 = 0`.\n\nNo guesswork was needed - once the counts were validated, every column had exactly one legal home.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "array", label: "colsum", values: [1, 1, 1], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,2": "found" },
            },
            { kind: "vars", items: [{ name: "up", value: "0" }, { name: "low before", value: "1" }, { name: "low after", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Return the matrix",
          body:
            "Every column is filled and both rows spent exactly their budget. Return `[top, bottom]`.\n\nCounting first costs one extra pass but rejects impossible inputs before a single cell is written.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,2": "found" },
            },
            { kind: "answer", label: "return", value: "[[1,1,0],[0,0,1]]", sub: "O(n) time · O(n) output" },
          ],
        },
      ],
    },
    {
      id: "greedy-one-pass",
      name: "Greedy one pass",
      tagline: "Give each column's one to the top row while it still needs one, otherwise to the bottom - then verify the budgets.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "top, bottom = [], []",
        "for s in colsum:",
        "    t = 1 if upper > 0 and s != 0 else 0",
        "    b = s - t",
        "    upper -= t; lower -= b",
        "    top.append(t); bottom.append(b)",
        "return [top, bottom] if upper == 0 and lower == 0 else []",
      ],
      code: `def reconstruct_matrix(upper, lower, colsum):
    top, bottom = [], []
    for s in colsum:
        t = 1 if upper > 0 and s != 0 else 0
        b = s - t
        upper -= t
        lower -= b
        top.append(t)
        bottom.append(b)
    if upper == 0 and lower == 0:
        return [top, bottom]
    return []`,
      steps: [
        {
          title: "Top row takes first while it can",
          body:
            "Look at one column: its top cell `t` is the only real choice, because the bottom cell is then forced: `b = s - t`.\n\nThe greedy rule is simple: set `t = 1` when `upper > 0` **and** the column needs a one (`s != 0`). The top row is served first; the bottom row gets whatever is left over.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "colsum", values: [1, 1, 1], pointers: [{ name: "s", index: 0 }] },
            { kind: "matrix", label: "result", rows: [["·", "·", "·"], ["·", "·", "·"]] },
            { kind: "vars", items: [{ name: "upper", value: "2" }, { name: "lower", value: "1" }] },
          ],
        },
        {
          title: "Column 0: upper = 2 > 0 → t = 1",
          body:
            "First evaluate the condition: `upper > 0` is `2 > 0` = true and `s != 0` is `1 != 0` = true, so `t = 1`.\n\nNothing is placed yet - the decision for the top cell is made from the budget **before** spending it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "colsum", values: [1, 1, 1], states: { 0: "active" }, pointers: [{ name: "s", index: 0 }] },
            {
              kind: "hash",
              label: "condition",
              entries: [
                { key: "upper > 0", value: "2 > 0 → true", state: "found" },
                { key: "s != 0", value: "1 != 0 → true", state: "found" },
                { key: "t", value: "1", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "upper", value: "2" }, { name: "lower", value: "1" }] },
          ],
        },
        {
          title: "Place (1,0): b = 1 − 1 = 0",
          body:
            "The bottom cell is the remainder: `b = s - t = 1 - 1 = 0`. Then both budgets are updated: `upper = 2 - 1 = 1`, `lower = 1 - 0 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "colsum", values: [1, 1, 1], states: { 0: "visited" }, pointers: [{ name: "s", index: 1 }] },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, "·", "·"],
                [0, "·", "·"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "calc", label: "b = s − t", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "upper", value: "1", state: "active" }, { name: "lower", value: "1" }] },
          ],
        },
        {
          title: "Column 1: upper = 1 > 0 → t = 1",
          body:
            "Check again before placing: `upper > 0` is `1 > 0` = true, `s = 1`, so the top row takes this one too.\n\nAfterwards `upper` becomes 0 - the top row is exhausted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "colsum", values: [1, 1, 1], states: { 0: "visited", 1: "active" }, pointers: [{ name: "s", index: 1 }] },
            {
              kind: "hash",
              label: "condition",
              entries: [
                { key: "upper > 0", value: "1 > 0 → true", state: "found" },
                { key: "s != 0", value: "1 != 0 → true", state: "found" },
                { key: "t", value: "1", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "upper", value: "1" }, { name: "lower", value: "1" }] },
          ],
        },
        {
          title: "Place (1,0) again → upper = 0",
          body:
            "`b = 1 - 1 = 0`, then `upper = 1 - 1 = 0` and `lower` stays 1.\n\nThe top row has no capacity left, so the last column must go to the bottom.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "colsum", values: [1, 1, 1], states: { 0: "visited", 1: "visited" }, pointers: [{ name: "s", index: 2 }] },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 1, "·"],
                [0, 0, "·"],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            { kind: "vars", items: [{ name: "upper", value: "0", state: "active" }, { name: "lower", value: "1" }] },
          ],
        },
        {
          title: "Column 2: upper = 0 → t = 0",
          body:
            "Now `upper > 0` is `0 > 0` = false, so `t = 0` even though the column still needs a one.\n\nThe whole column shifts to the bottom row: `b = s - t = 1 - 0 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "colsum", values: [1, 1, 1], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "s", index: 2 }] },
            {
              kind: "hash",
              label: "condition",
              entries: [
                { key: "upper > 0", value: "0 > 0 → false", state: "muted" },
                { key: "t", value: "0", state: "active" },
                { key: "b = s − t", value: "1 − 0 = 1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "upper", value: "0" }, { name: "lower", value: "1" }] },
          ],
        },
        {
          title: "Place (0,1) → lower = 0",
          body:
            "`lower = 1 - 1 = 0`, and the matrix is complete: `[[1,1,0],[0,0,1]]`.\n\nNotice there was never a branch to undo - the greedy rule alone produced the split.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "colsum", values: [1, 1, 1], states: { 0: "visited", 1: "visited", 2: "visited" } },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 1, 0],
                [0, 0, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,2": "found", "0,2": "muted", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "vars", items: [{ name: "upper", value: "0" }, { name: "lower", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Final check → return",
          body:
            "The last test is `upper == 0 and lower == 0` - both budgets were spent exactly, so return the matrix.\n\nIf `colsum` demanded more ones than the rows can hold, `lower` would end up negative, the check would fail, and the function would return `[]` instead.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "upper", value: "0", state: "found" }, { name: "lower", value: "0", state: "found" }] },
            { kind: "answer", label: "return", value: "[[1,1,0],[0,0,1]]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
