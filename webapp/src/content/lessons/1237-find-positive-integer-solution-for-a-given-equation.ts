import type { Lesson } from "../../lib/types";

export const findPositiveIntegerSolution: Lesson = {
  question: 1237,
  statement:
    "Given a hidden function `f(x, y)` that is strictly increasing in both arguments, and an integer `z`, return every pair of positive integers `(x, y)` with `f(x, y) == z`. You may only call `f` - its formula is unknown - but you know `f(x+1, y) > f(x, y)` and `f(x, y+1) > f(x, y)` for all `x, y >= 1`.",
  example: {
    input: "z = 5, f(x, y) = x + y",
    output: "[[1,4],[2,3],[3,2],[4,1]]",
    explanation:
      "Every pair of positive integers that adds to 5. The pairs may be returned in any order - f(5, 0) is not valid because 0 is not positive.",
  },
  tags: ["Math", "Binary Search", "Two Pointers", "Interactive"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Call f on every (x, y) in the 1..z grid and collect the hits.",
      time: "O(z²)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for x in 1..z:",
        "    for y in 1..z:",
        "        if f(x, y) == z:",
        "            result.append([x, y])",
        "return result",
      ],
      code: `def find_solution(f, z):
    result = []
    for x in range(1, z + 1):
        for y in range(1, z + 1):
            if f(x, y) == z:
                result.append([x, y])
    return result`,
      steps: [
        {
          title: "Every pair in the grid",
          body:
            "No cleverness yet: `x` and `y` are positive, so try every combination from 1 to `z`. That is `z²` = 25 calls for `z = 5`.\n\nThe grid below shows the example `f(x, y) = x + y` - row is `x`, column is `y`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: { "0,0": "active" },
              caption: "row = x, column = y, cell = f(x, y)",
            },
            {
              kind: "vars",
              items: [
                { name: "z", value: "5" },
                { name: "pairs to try", value: "25" },
              ],
            },
          ],
        },
        {
          title: "Compute f(1, 1) = 2",
          body:
            "Read the first cell: `f(1, 1) = 1 + 1 = 2`. Only now do we compare with `z`: `2 != 5`, so `y` advances.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: { "0,0": "compare" },
            },
            {
              kind: "calc",
              label: "f(1, 1)",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < z = 5",
            },
          ],
        },
        {
          title: "Row 1: f(1, 4) = 5 → record [1, 4]",
          body:
            "`y = 2` gives 3 and `y = 3` gives 4 - both below 5. Then `y = 4`: `f(1, 4) = 1 + 4 = 5`. Equal! Append `[1, 4]` to `result`.\n\nThe inner loop does not stop: `y = 5` is still tested.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "found" },
            },
            {
              kind: "calc",
              label: "f(1, 4)",
              left: "1",
              op: "+",
              right: "4",
              result: "5",
              verdict: "match",
              verdictText: "= z = 5",
            },
            { kind: "hash", label: "result", entries: [{ key: "[1, 4]", value: "pair 1", state: "new" }] },
          ],
        },
        {
          title: "f(1, 5) = 6 overshoots - loop continues",
          body:
            "`f(1, 5) = 6 > 5`. Brute force does not care: monotonicity is not used, so `x` moves to 2 and the whole next row is scanned anyway.\n\nThis wasted work is exactly what the next approaches remove.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: { "0,3": "found", "0,4": "compare" },
            },
            {
              kind: "calc",
              label: "f(1, 5)",
              left: "1",
              op: "+",
              right: "5",
              result: "6",
              verdict: "too-big",
              verdictText: "6 > z = 5",
            },
          ],
        },
        {
          title: "Row 2 finds [2, 3]",
          body:
            "`x = 2`: `2 + 1 = 3`, `2 + 2 = 4`, then `2 + 3 = 5` → append `[2, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: {
                "0,3": "found",
                "0,4": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "found",
              },
            },
            {
              kind: "calc",
              label: "f(2, 3)",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "= z = 5",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "[1, 4]", value: "pair 1" },
                { key: "[2, 3]", value: "pair 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Rows 3 and 4 find the mirror pairs",
          body:
            "The pattern repeats: `f(3, 2) = 5` and `f(4, 1) = 5`, so `result` grows to four pairs. Row 5 finds nothing - `f(5, 1) = 6` is already too big.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: { "0,3": "found", "1,2": "found", "2,1": "found", "3,0": "found", "4,0": "compare" },
            },
            { kind: "calc", label: "f(3, 2)", left: "3", op: "+", right: "2", result: "5", verdict: "match" },
            { kind: "calc", label: "f(4, 1)", left: "4", op: "+", right: "1", result: "5", verdict: "match" },
          ],
        },
        {
          title: "Return all pairs",
          body:
            "All 25 calls were made and four matched. Correct, but `O(z²)` - for `z = 1000` that is a million calls to a black box.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: { "0,3": "found", "1,2": "found", "2,1": "found", "3,0": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,4],[2,3],[3,2],[4,1]]",
              sub: "any order accepted",
            },
          ],
        },
      ],
    },
    {
      id: "binary-search-per-row",
      name: "Binary search each row",
      tagline: "f is increasing in y, so each row is sorted - binary search it instead of scanning.",
      time: "O(z log z)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for x in 1..z:",
        "    lo, hi = 1, z",
        "    while lo <= hi:",
        "        mid = (lo + hi) // 2",
        "        value = f(x, mid)",
        "        if value == z:",
        "            result.append([x, mid])",
        "            break",
        "        if value < z: lo = mid + 1",
        "        else: hi = mid - 1",
        "return result",
      ],
      code: `def find_solution(f, z):
    result = []
    for x in range(1, z + 1):
        lo, hi = 1, z
        while lo <= hi:
            mid = (lo + hi) // 2
            value = f(x, mid)
            if value == z:
                result.append([x, mid])
                break
            if value < z:
                lo = mid + 1
            else:
                hi = mid - 1
    return result`,
      steps: [
        {
          title: "x = 1 · search y in [1, 5]",
          body:
            "Fix `x`. Then `f(x, ·)` is strictly increasing in `y`, so the row is sorted - and a sorted row can be binary searched.\n\n`lo = 1, hi = 5`: the whole row is the candidate window.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "y candidates",
              values: [1, 2, 3, 4, 5],
              window: { from: 0, to: 4 },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "z", value: "5" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 5) // 2 = 3",
          body:
            "Compute the middle before looking at anything. First `lo + hi`, then the integer division.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "y candidates",
              values: [1, 2, 3, 4, 5],
              states: { 2: "active" },
              window: { from: 0, to: 4 },
              pointers: [{ name: "mid", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "lo + hi", left: "1", op: "+", right: "5", result: "6" },
            { kind: "calc", label: "mid = 6 // 2", left: "6", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "f(1, 3) = 1 + 3 = 4",
          body:
            "Evaluate the hidden function at the middle: `f(1, 3) = 4`. Compare with `z` only after computing it.\n\n`4 < 5`, so the answer must be further right.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "y candidates",
              values: [1, 2, 3, 4, 5],
              states: { 2: "compare" },
              window: { from: 0, to: 4 },
              pointers: [{ name: "mid", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "f(1, 3)",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < z = 5",
            },
          ],
        },
        {
          title: "4 < 5 → lo = mid + 1 = 4",
          body:
            "Because `f` grows with `y`, every `y <= 3` gives at most 4. Discard them: `lo` becomes 4, and the window shrinks to `[4, 5]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "y candidates",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out" },
              window: { from: 3, to: 4 },
              pointers: [
                { name: "lo", index: 3 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "f(1, 3)",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-small",
              verdictText: "still < 5 · move lo",
            },
          ],
        },
        {
          title: "mid = (4 + 5) // 2 = 4",
          body: "Second probe: `9 // 2 = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "y candidates",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              window: { from: 3, to: 4 },
              pointers: [{ name: "mid", index: 3, tone: "mint" }],
            },
            { kind: "calc", label: "lo + hi", left: "4", op: "+", right: "5", result: "9" },
            { kind: "calc", label: "mid = 9 // 2", left: "9", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "f(1, 4) = 1 + 4 = 5",
          body: "Evaluate: `5`. Now compare: `5 == z` - this row is solved.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "y candidates",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
              window: { from: 3, to: 4 },
              pointers: [{ name: "mid", index: 3, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "f(1, 4)",
              left: "1",
              op: "+",
              right: "4",
              result: "5",
              verdict: "match",
              verdictText: "= z = 5",
            },
          ],
        },
        {
          title: "Match → append [1, 4], break",
          body:
            "Append `[x, mid] = [1, 4]` and break out of the `while`: `f` is strictly increasing, so no other `y` in this row can also give 5. Then `x` moves to 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "y candidates",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
              window: { from: 3, to: 4 },
            },
            { kind: "hash", label: "result", entries: [{ key: "[1, 4]", value: "pair 1", state: "new" }] },
            { kind: "vars", items: [{ name: "break", value: "row done", state: "muted" }] },
          ],
        },
        {
          title: "Remaining rows",
          body:
            "`x = 2` hits on the first probe (`mid = 3` → `[2, 3]`). `x = 3` needs two halvings before `f(3, 2) = 5`; `x = 4` finds `f(4, 1) = 5`; `x = 5` never equals 5.\n\nEach row costs at most `log z` calls, so the whole loop is `O(z log z)`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "matches",
              rows: [
                ["x=1", "y=4"],
                ["x=2", "y=3"],
                ["x=3", "y=2"],
                ["x=4", "y=1"],
              ],
              states: { "0,1": "found", "1,1": "found", "2,1": "found", "3,1": "found" },
              caption: "x = 5 finds nothing",
            },
            { kind: "calc", label: "f(3, 2)", left: "3", op: "+", right: "2", result: "5", verdict: "match" },
            { kind: "calc", label: "f(4, 1)", left: "4", op: "+", right: "1", result: "5", verdict: "match" },
          ],
        },
        {
          title: "Return result",
          body: "All rows searched - four pairs found.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "[1, 4]", value: "pair 1" },
                { key: "[2, 3]", value: "pair 2" },
                { key: "[3, 2]", value: "pair 3" },
                { key: "[4, 1]", value: "pair 4" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,4],[2,3],[3,2],[4,1]]",
              sub: "O(z log z) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Walk the top-right corner: too big → move left, too small → move down, equal → record and step diagonally.",
      time: "O(z)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "x, y = 1, z                     # top-right corner",
        "while x <= z and y >= 1:",
        "    value = f(x, y)",
        "    if value == z:",
        "        result.append([x, y])",
        "        x, y = x + 1, y - 1",
        "    elif value < z:",
        "        x += 1",
        "    else:",
        "        y -= 1",
        "return result",
      ],
      code: `def find_solution(f, z):
    result = []
    x, y = 1, z
    while x <= z and y >= 1:
        value = f(x, y)
        if value == z:
            result.append([x, y])
            x, y = x + 1, y - 1
        elif value < z:
            x += 1
        else:
            y -= 1
    return result`,
      steps: [
        {
          title: "Start at the corner (1, 5)",
          body:
            "Two pointers replace binary search: `x` starts at the smallest row, `y` at the largest column - the top-right corner. Every possible pair lies down-left of it.\n\nBecause `f` increases in both directions, the two moves (`x += 1` down, `y -= 1` left) can never jump over a solution.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: { "0,4": "active" },
              caption: "row = x, column = y",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "y", value: "5" },
                { name: "z", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Compute f(1, 5) = 1 + 5 = 6",
          body: "Always compute first: `6`. Only then compare with `z = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: { "0,4": "compare" },
            },
            {
              kind: "calc",
              label: "f(1, 5)",
              left: "1",
              op: "+",
              right: "5",
              result: "6",
              verdict: "too-big",
              verdictText: "6 > z = 5",
            },
          ],
        },
        {
          title: "6 > 5 → y -= 1 = 4",
          body:
            "If `f(1, 5) > 5`, the whole column `y = 5` is useless: for larger `x` the value only grows. Move left to `y = 4` and grey out column 5 forever.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: { "0,4": "muted", "1,4": "muted", "2,4": "muted", "3,4": "muted", "4,4": "muted", "0,3": "active" },
            },
            {
              kind: "calc",
              label: "f(1, 5)",
              left: "1",
              op: "+",
              right: "5",
              result: "6",
              verdict: "too-big",
              verdictText: "still > 5 · move left",
            },
          ],
        },
        {
          title: "Compute f(1, 4) = 1 + 4 = 5",
          body: "New corner: `f(1, 4) = 5`. Computed, then compared: `5 == z` - a match.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: { "0,3": "compare", "0,4": "muted", "1,4": "muted", "2,4": "muted", "3,4": "muted", "4,4": "muted" },
            },
            {
              kind: "calc",
              label: "f(1, 4)",
              left: "1",
              op: "+",
              right: "4",
              result: "5",
              verdict: "match",
              verdictText: "= z = 5",
            },
          ],
        },
        {
          title: "Record [1, 4]",
          body: "Append the pair to `result`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: { "0,3": "found", "0,4": "muted", "1,4": "muted", "2,4": "muted", "3,4": "muted", "4,4": "muted" },
            },
            { kind: "hash", label: "result", entries: [{ key: "[1, 4]", value: "pair 1", state: "new" }] },
          ],
        },
        {
          title: "Move both → (2, 3)",
          body:
            "In row `x = 1` no other `y` can give 5 (`f` grows with `y`), and in column `y = 4` no other `x` can give 5. So both pointers move: `x = 2, y = 3`.\n\nRow 1 and column 4 are done.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "found",
                "0,4": "muted",
                "1,3": "muted",
                "2,3": "muted",
                "3,3": "muted",
                "4,3": "muted",
                "1,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2", state: "active" },
                { name: "y", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Compute f(2, 3) = 2 + 3 = 5",
          body: "Another match at the new corner: `5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "found",
                "0,4": "muted",
                "1,3": "muted",
                "2,3": "muted",
                "3,3": "muted",
                "4,3": "muted",
                "1,2": "compare",
              },
            },
            {
              kind: "calc",
              label: "f(2, 3)",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "= z = 5",
            },
          ],
        },
        {
          title: "Record [2, 3]",
          body: "Second pair appended - `result` now holds two pairs.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "[1, 4]", value: "pair 1" },
                { key: "[2, 3]", value: "pair 2", state: "new" },
              ],
            },
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "found",
                "0,4": "muted",
                "1,2": "found",
                "1,3": "muted",
                "2,3": "muted",
                "3,3": "muted",
                "4,3": "muted",
              },
            },
          ],
        },
        {
          title: "Move both → (3, 2)",
          body: "Same reasoning: row 2 and column 3 are finished. The corner becomes `(3, 2)`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "0,3": "found",
                "0,4": "muted",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "found",
                "1,3": "muted",
                "1,4": "muted",
                "2,3": "muted",
                "3,3": "muted",
                "4,3": "muted",
                "2,1": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3", state: "active" },
                { name: "y", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Finish the walk",
          body:
            "`f(3, 2) = 5` and `f(4, 1) = 5` are recorded too, then `y = 0` ends the loop. Four matches from 5 calls - `O(z)` instead of `O(z²)`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "f(3, 2)", left: "3", op: "+", right: "2", result: "5", verdict: "match" },
            { kind: "calc", label: "f(4, 1)", left: "4", op: "+", right: "1", result: "5", verdict: "match" },
            {
              kind: "matrix",
              label: "f(x, y) = x + y",
              rows: [
                [2, 3, 4, 5, 6],
                [3, 4, 5, 6, 7],
                [4, 5, 6, 7, 8],
                [5, 6, 7, 8, 9],
                [6, 7, 8, 9, 10],
              ],
              states: { "0,3": "found", "1,2": "found", "2,1": "found", "3,0": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,4],[2,3],[3,2],[4,1]]",
              sub: "O(z) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
