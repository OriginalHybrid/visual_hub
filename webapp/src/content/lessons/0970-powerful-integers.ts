import type { Lesson } from "../../lib/types";

export const powerfulIntegers: Lesson = {
  question: 970,
  statement:
    "Given three integers `x`, `y` and `bound`, return every distinct integer that can be written as `x^i + y^j` with `i, j >= 0` and is at most `bound`. The answer may be in any order, but each powerful integer must appear exactly once.",
  example: {
    input: "x = 2, y = 3, bound = 10",
    output: "[2, 3, 4, 5, 7, 9, 10]",
    explanation:
      "Powers of 2: 1, 2, 4, 8. Powers of 3: 1, 3, 9. The sums that stay <= 10 are 2, 3, 4, 5, 7, 9, 10 - 5 comes from both 2+3 and 4+1, so it counts once.",
  },
  tags: ["Math", "Hash Table", "Enumeration"],
  approaches: [
    {
      id: "every-pair",
      name: "Every pair of powers",
      tagline: "List all powers below bound, add every pair that fits, and let a set remove duplicates.",
      time: "O(log² bound)",
      space: "O(log bound + answer)",
      pseudocode: [
        "powers_x = [1]   # grow while next power < bound, stop if x == 1",
        "powers_y = [1]   # grow while next power < bound, stop if y == 1",
        "result = set()",
        "for px in powers_x:",
        "    for py in powers_y:",
        "        total = px + py",
        "        if total <= bound:",
        "            result.add(total)",
        "return sorted(result)",
      ],
      code: `def powerful_integers(x, y, bound):
    powers_x = [1]
    while powers_x[-1] * x < bound and x > 1:
        powers_x.append(powers_x[-1] * x)
    powers_y = [1]
    while powers_y[-1] * y < bound and y > 1:
        powers_y.append(powers_y[-1] * y)
    result = set()
    for px in powers_x:
        for py in powers_y:
            total = px + py
            if total <= bound:
                result.add(total)
    return sorted(result)`,
      steps: [
        {
          title: "Grow the powers of x",
          body:
            "A powerful integer is a power of `x` plus a power of `y`. Start each list at `1` (that is x⁰) and keep multiplying while the next power is still below `bound` - a power that already reaches `bound` can never fit, because the other term is at least 1.\n\nFor x = 2: 1, 2, 4, 8, and 8 × 2 = 16 is not below 10, so growth stops at 8. If `x` were 1 the growth must stop immediately, otherwise 1 × 1 = 1 would loop forever.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "powers of x",
              values: [1, 2, 4, 8],
              caption: "x = 2 · the next power would be 16",
            },
            {
              kind: "calc",
              label: "next power",
              left: "8",
              op: "×",
              right: "2",
              result: "16",
              verdict: "too-big",
              verdictText: "16 >= bound 10 → stop",
            },
            { kind: "vars", items: [{ name: "x", value: "2" }, { name: "bound", value: "10" }] },
          ],
        },
        {
          title: "Grow the powers of y",
          body:
            "Same for y = 3: 1, 3, 9, then 9 × 3 = 27 is not below 10.\n\nNow every powerful integer is some `px + py` from these two lists - 4 × 3 = 12 pairs to test.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "powers of y",
              values: [1, 3, 9],
              caption: "y = 3 · the next power would be 27",
            },
            {
              kind: "calc",
              label: "next power",
              left: "9",
              op: "×",
              right: "3",
              result: "27",
              verdict: "too-big",
              verdictText: "27 >= bound 10 → stop",
            },
            { kind: "vars", items: [{ name: "y", value: "3" }, { name: "bound", value: "10" }] },
          ],
        },
        {
          title: "1 + 1 = 2 → add 2",
          body:
            "The double loop starts at the two smallest powers. Compute the sum before deciding anything: `1 + 1 = 2`.\n\nNow compare with `bound`: 2 <= 10, so 2 is powerful. `result.add(2)` stores it.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "powers of x",
              values: [1, 2, 4, 8],
              states: { 0: "active" },
              pointers: [{ name: "px", index: 0 }],
            },
            {
              kind: "array",
              label: "powers of y",
              values: [1, 3, 9],
              states: { 0: "active" },
              pointers: [{ name: "py", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 <= 10 → fits",
            },
            { kind: "hash", label: "result", entries: [{ key: "2", value: "added", state: "new" }] },
          ],
        },
        {
          title: "1 + 3 = 4 → add 4",
          body: "Next pair: `1 + 3 = 4`, and 4 <= 10, so 4 is added too.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "powers of x",
              values: [1, 2, 4, 8],
              states: { 0: "active" },
              pointers: [{ name: "px", index: 0 }],
            },
            {
              kind: "array",
              label: "powers of y",
              values: [1, 3, 9],
              states: { 1: "active" },
              pointers: [{ name: "py", index: 1 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-small",
              verdictText: "4 <= 10 → fits",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "1 + 9 = 10 → add 10",
          body:
            "`1 + 9 = 10` equals `bound` exactly. The test is `<=`, not `<`, so 10 still counts.\n\nThe first row is done: 2, 4 and 10 are in the set.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "powers of x",
              values: [1, 2, 4, 8],
              states: { 0: "active" },
              pointers: [{ name: "px", index: 0 }],
            },
            {
              kind: "array",
              label: "powers of y",
              values: [1, 3, 9],
              states: { 2: "active" },
              pointers: [{ name: "py", index: 2 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "9",
              result: "10",
              verdict: "match",
              verdictText: "10 = bound → still fits",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2 + 1 = 3 → add 3",
          body:
            "`px` moves to the next power of 2 while `py` restarts at 1. Compute `2 + 1 = 3`, and 3 <= 10, so 3 is added.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "powers of x",
              values: [1, 2, 4, 8],
              states: { 1: "active" },
              pointers: [{ name: "px", index: 1 }],
            },
            {
              kind: "array",
              label: "powers of y",
              values: [1, 3, 9],
              states: { 0: "active" },
              pointers: [{ name: "py", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-small",
              verdictText: "3 <= 10 → fits",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "kept" },
                { key: "3", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2 + 3 = 5 → add 5",
          body:
            "`2 + 3 = 5` fits, so add it. Keep 5 in mind: it will show up again later as `4 + 1`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "powers of x",
              values: [1, 2, 4, 8],
              states: { 1: "active" },
              pointers: [{ name: "px", index: 1 }],
            },
            {
              kind: "array",
              label: "powers of y",
              values: [1, 3, 9],
              states: { 1: "active" },
              pointers: [{ name: "py", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "too-small",
              verdictText: "5 <= 10 → fits",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "kept" },
                { key: "3", value: "kept" },
                { key: "5", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2 + 9 = 11 → skip",
          body:
            "`2 + 9 = 11` is greater than 10, so nothing is added. The test runs first; the add only happens when it passes.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "powers of x",
              values: [1, 2, 4, 8],
              states: { 1: "active" },
              pointers: [{ name: "px", index: 1 }],
            },
            {
              kind: "array",
              label: "powers of y",
              values: [1, 3, 9],
              states: { 2: "compare" },
              pointers: [{ name: "py", index: 2 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "9",
              result: "11",
              verdict: "too-big",
              verdictText: "11 > 10 → skip",
            },
            {
              kind: "hash",
              label: "result (unchanged)",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "kept" },
                { key: "3", value: "kept" },
                { key: "5", value: "kept" },
              ],
            },
          ],
        },
        {
          title: "4 + 1 = 5 → already present",
          body:
            "`4 + 1 = 5` fits, but 5 was already added from `2 + 3`. `set.add` is a no-op for an existing value - that is exactly why the answer has no duplicates.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "powers of x",
              values: [1, 2, 4, 8],
              states: { 2: "active" },
              pointers: [{ name: "px", index: 2 }],
            },
            {
              kind: "array",
              label: "powers of y",
              values: [1, 3, 9],
              states: { 0: "active" },
              pointers: [{ name: "py", index: 0 }],
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "kept" },
                { key: "3", value: "kept" },
                { key: "5", value: "already here", state: "found" },
              ],
            },
          ],
        },
        {
          title: "4 + 3 = 7 → add 7",
          body: "`4 + 3 = 7 <= 10`, so 7 joins the set.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "powers of x",
              values: [1, 2, 4, 8],
              states: { 2: "active" },
              pointers: [{ name: "px", index: 2 }],
            },
            {
              kind: "array",
              label: "powers of y",
              values: [1, 3, 9],
              states: { 1: "active" },
              pointers: [{ name: "py", index: 1 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "3",
              result: "7",
              verdict: "too-small",
              verdictText: "7 <= 10 → fits",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "kept" },
                { key: "3", value: "kept" },
                { key: "5", value: "kept" },
                { key: "7", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "8 + 1 = 9 → add 9",
          body:
            "The last row begins: `8 + 1 = 9 <= 10`, so 9 is added. The set now holds seven values.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "powers of x",
              values: [1, 2, 4, 8],
              states: { 3: "active" },
              pointers: [{ name: "px", index: 3 }],
            },
            {
              kind: "array",
              label: "powers of y",
              values: [1, 3, 9],
              states: { 0: "active" },
              pointers: [{ name: "py", index: 0 }],
            },
            {
              kind: "calc",
              left: "8",
              op: "+",
              right: "1",
              result: "9",
              verdict: "too-small",
              verdictText: "9 <= 10 → fits",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "kept" },
                { key: "3", value: "kept" },
                { key: "5", value: "kept" },
                { key: "7", value: "kept" },
                { key: "9", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The last two sums are too big",
          body:
            "The final row still has `8 + 3 = 11` and `8 + 9 = 17`, both over the bound, so neither is added.\n\nAll 12 pairs were tested. `sorted(result)` returns the seven powerful integers.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "all pairs · px + py",
              rows: [
                [2, 4, 10],
                [3, 5, 11],
                [5, 7, 13],
                [9, 11, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "out",
                "2,0": "found",
                "2,1": "found",
                "2,2": "out",
                "3,0": "found",
                "3,1": "out",
                "3,2": "out",
              },
              caption: "row = power of x · column = power of y · green fits, grey is over bound",
            },
            { kind: "calc", left: "8", op: "+", right: "3", result: "11", verdict: "too-big", verdictText: "11 > 10 → skip" },
            { kind: "calc", left: "8", op: "+", right: "9", result: "17", verdict: "too-big", verdictText: "17 > 10 → skip" },
            { kind: "answer", label: "return", value: "[2, 3, 4, 5, 7, 9, 10]", sub: "sorted set of all fitting sums" },
          ],
        },
      ],
    },
    {
      id: "nested-powers",
      name: "Nested powers, early stop",
      tagline: "Multiply inside the loop and break as soon as a sum passes bound.",
      time: "O(log² bound)",
      space: "O(answer)",
      pseudocode: [
        "result = set()",
        "px = 1",
        "while px < bound:",
        "    py = 1",
        "    while px + py <= bound:",
        "        result.add(px + py)",
        "        py *= y        # stop if y == 1",
        "    px *= x            # stop if x == 1",
        "return sorted(result)",
      ],
      code: `def powerful_integers(x, y, bound):
    result = set()
    px = 1
    while px < bound:
        py = 1
        while px + py <= bound:
            result.add(px + py)
            if y == 1:
                break
            py *= y
        if x == 1:
            break
        px *= x
    return sorted(result)`,
      steps: [
        {
          title: "px = 1, py = 1 · 1 + 1 = 2 → add",
          body:
            "This version multiplies inside the loops instead of precomputing lists. Start with `px = py = 1` and check the inner while: `1 + 1 = 2 <= 10`, so 2 is added.\n\nAfter adding, `py` grows by a factor of `y`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "px", value: "1" }, { name: "py", value: "1" }] },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 <= 10 → add",
            },
            { kind: "hash", label: "result", entries: [{ key: "2", value: "added", state: "new" }] },
          ],
        },
        {
          title: "py = 3 · 1 + 3 = 4 → add",
          body: "`py` was just multiplied: `1 × 3 = 3`. The check `1 + 3 = 4 <= 10` passes, so 4 joins the set.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "px", value: "1" }, { name: "py", value: "3", state: "new" }] },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-small",
              verdictText: "4 <= 10 → add",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "py = 9 · 1 + 9 = 10 → add",
          body:
            "`3 × 3 = 9`, and `1 + 9 = 10` is exactly `bound` - the condition is `<=`, so 10 still counts.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "px", value: "1" }, { name: "py", value: "9", state: "new" }] },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "9",
              result: "10",
              verdict: "match",
              verdictText: "10 = bound → still fits",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "py = 27 · 1 + 27 = 28 > 10 → row ends",
          body:
            "`9 × 3 = 27`, but now `1 + 27 = 28` is over the bound. The inner while fails and the row stops - this is the early exit the precomputed version did not have.\n\nNext `px` grows: `1 × 2 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "px", value: "1" }, { name: "py", value: "27", state: "muted" }] },
            { kind: "calc", label: "grow py", left: "9", op: "×", right: "3", result: "27" },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "27",
              result: "28",
              verdict: "too-big",
              verdictText: "28 > 10 → stop this row",
            },
          ],
        },
        {
          title: "px = 2 · 2 + 1 = 3 → add",
          body:
            "`px` becomes `1 × 2 = 2` (still < 10) and `py` resets to 1. The sum `2 + 1 = 3` fits, so add it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "px", value: "2", state: "new" }, { name: "py", value: "1" }] },
            { kind: "calc", label: "grow px", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-small",
              verdictText: "3 <= 10 → add",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "kept" },
                { key: "3", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "py = 3 · 2 + 3 = 5 → add",
          body: "`2 + 3 = 5 <= 10` → add 5.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "px", value: "2" }, { name: "py", value: "3" }] },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "too-small",
              verdictText: "5 <= 10 → add",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "kept" },
                { key: "3", value: "kept" },
                { key: "5", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "py = 9 · 2 + 9 = 11 > 10 → row ends",
          body: "`11 > 10`, so the inner loop stops. `px` becomes `2 × 2 = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "px", value: "2" }, { name: "py", value: "9" }] },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "9",
              result: "11",
              verdict: "too-big",
              verdictText: "11 > 10 → stop this row",
            },
          ],
        },
        {
          title: "px = 4 · 4 + 1 = 5 → already in the set",
          body:
            "`4 + 1 = 5` fits, but 5 is already in `result` from `2 + 3`. A set silently ignores a second add - no duplicate ever reaches the answer.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "px", value: "4" }, { name: "py", value: "1" }] },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "kept" },
                { key: "3", value: "kept" },
                { key: "5", value: "already here", state: "found" },
              ],
            },
          ],
        },
        {
          title: "py = 3 · 4 + 3 = 7 → add",
          body: "`4 + 3 = 7 <= 10` → add 7.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "px", value: "4" }, { name: "py", value: "3" }] },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "3",
              result: "7",
              verdict: "too-small",
              verdictText: "7 <= 10 → add",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "kept" },
                { key: "3", value: "kept" },
                { key: "5", value: "kept" },
                { key: "7", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "py = 9 · 4 + 9 = 13 > 10 → row ends",
          body: "`13 > 10` stops the row; `px` becomes `4 × 2 = 8`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "px", value: "4" }, { name: "py", value: "9" }] },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "9",
              result: "13",
              verdict: "too-big",
              verdictText: "13 > 10 → stop this row",
            },
          ],
        },
        {
          title: "px = 8 · 8 + 1 = 9 → add",
          body: "`8 + 1 = 9 <= 10` → add 9. It is the last value that will fit.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "px", value: "8" }, { name: "py", value: "1" }] },
            {
              kind: "calc",
              left: "8",
              op: "+",
              right: "1",
              result: "9",
              verdict: "too-small",
              verdictText: "9 <= 10 → add",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "kept" },
                { key: "4", value: "kept" },
                { key: "10", value: "kept" },
                { key: "3", value: "kept" },
                { key: "5", value: "kept" },
                { key: "7", value: "kept" },
                { key: "9", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "8 + 3 = 11 → px = 16 ends everything",
          body:
            "`8 + 3 = 11 > 10` stops the row, then `px = 8 × 2 = 16` fails `px < bound` and the outer loop ends too.\n\nThe set holds exactly the seven powerful integers - every row stopped at its first hopeless sum.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: "+",
              right: "3",
              result: "11",
              verdict: "too-big",
              verdictText: "11 > 10 → stop this row",
            },
            {
              kind: "calc",
              label: "grow px",
              left: "8",
              op: "×",
              right: "2",
              result: "16",
              verdict: "too-big",
              verdictText: "16 >= bound → outer loop ends",
            },
            { kind: "answer", label: "return", value: "[2, 3, 4, 5, 7, 9, 10]", sub: "the set, sorted" },
          ],
        },
      ],
    },
    {
      id: "log-bounded",
      name: "Log-bounded loops",
      tagline: "Count exactly how many powers fit with logarithms, then walk a fixed grid.",
      time: "O(log² bound)",
      space: "O(answer)",
      pseudocode: [
        "count_x = 1 if x == 1 else floor(log(bound, x)) + 1",
        "count_y = 1 if y == 1 else floor(log(bound, y)) + 1",
        "result = set()",
        "px = 1",
        "for i in range(count_x):",
        "    py = 1",
        "    for j in range(count_y):",
        "        total = px + py",
        "        if total <= bound:",
        "            result.add(total)",
        "        py *= y",
        "    px *= x",
        "return sorted(result)",
      ],
      code: `import math
def powerful_integers(x, y, bound):
    if bound < 1:
        return []
    count_x = 1 if x == 1 else int(math.log(bound, x)) + 1
    count_y = 1 if y == 1 else int(math.log(bound, y)) + 1
    result = set()
    px = 1
    for _ in range(count_x):
        py = 1
        for _ in range(count_y):
            total = px + py
            if total <= bound:
                result.add(total)
            py *= y
        px *= x
    return sorted(result)`,
      steps: [
        {
          title: "How many powers of x fit?",
          body:
            "The grid has one row per power of `x` below `bound`. Solve `2^i < 10`: `i < log₂(10) ≈ 3.32`, so i = 0, 1, 2, 3 - four rows. In general `floor(log(bound, x)) + 1`.\n\nIf `x == 1` there is exactly one power (1 itself), so the count is fixed at 1. `bound = 0` is guarded earlier because `log(0)` is undefined.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "count of powers",
              left: "⌊log₂ 10⌋",
              op: "+",
              right: "1",
              result: "4",
            },
            { kind: "vars", items: [{ name: "x", value: "2" }, { name: "bound", value: "10" }, { name: "count_x", value: "4" }] },
          ],
        },
        {
          title: "How many powers of y fit?",
          body:
            "Same question for 3: `log₃(10) ≈ 2.09`, floor 2, plus 1 gives 3 columns (1, 3, 9).\n\nThe grid is 4 × 3 = 12 sums - the entire search space, known before any multiplication happens.",
          pseudoLine: 2,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why an off-by-one is harmless",
            text: "math.log is a float, so near exact powers the count can be one too small. That is safe: a power equal to bound can never be used anyway, because the other term is at least 1.",
          },
          visual: [
            {
              kind: "calc",
              label: "count of powers",
              left: "⌊log₃ 10⌋",
              op: "+",
              right: "1",
              result: "3",
            },
            { kind: "vars", items: [{ name: "count_y", value: "3" }, { name: "grid", value: "4 × 3 = 12" }] },
          ],
        },
        {
          title: "Row px = 1: 1+1, 1+3, 1+9",
          body:
            "Now walk the fixed grid. Row one computes `1 + 1 = 2`, `1 + 3 = 4` and `1 + 9 = 10` - each sum is compared with 10 and added only when it is <=, so all three pass, including 10 itself.\n\nThe table keeps every computed sum: green cells made it into the set.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "sums px + py",
              rows: [[2, 4, 10]],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
              caption: "row = power of x · column = power of y",
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "9",
              result: "10",
              verdict: "match",
              verdictText: "10 = bound → included",
            },
          ],
        },
        {
          title: "Row px = 2: 2+1, 2+3, 2+9",
          body:
            "Next row: `2 + 1 = 3` and `2 + 3 = 5` fit, but `2 + 9 = 11` is over the bound and stays out.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "sums px + py",
              rows: [
                [2, 4, 10],
                [3, 5, 11],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "out",
              },
              caption: "the new row is added below the finished ones",
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "9",
              result: "11",
              verdict: "too-big",
              verdictText: "11 > 10 → excluded",
            },
          ],
        },
        {
          title: "Row px = 4: 4+1 is a duplicate",
          body:
            "`4 + 1 = 5` was already added from `2 + 3`, so the set keeps one copy. `4 + 3 = 7` is new, and `4 + 9 = 13` is too big.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "sums px + py",
              rows: [
                [2, 4, 10],
                [3, 5, 11],
                [5, 7, 13],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "out",
                "2,0": "found",
                "2,1": "found",
                "2,2": "out",
              },
              caption: "5 appears twice in the table but once in the answer",
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "calc", left: "4", op: "+", right: "9", result: "13", verdict: "too-big", verdictText: "13 > 10 → excluded" },
          ],
        },
        {
          title: "Row px = 8: only 8+1 fits",
          body:
            "Last row: `8 + 1 = 9` fits, `8 + 3 = 11` and `8 + 9 = 17` do not. Every cell of the 4 × 3 grid has now been computed exactly once.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "sums px + py",
              rows: [
                [2, 4, 10],
                [3, 5, 11],
                [5, 7, 13],
                [9, 11, 17],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "1,0": "found",
                "1,1": "found",
                "1,2": "out",
                "2,0": "found",
                "2,1": "found",
                "2,2": "out",
                "3,0": "found",
                "3,1": "out",
                "3,2": "out",
              },
              caption: "the full grid: 12 sums, 7 distinct fitting values",
            },
            {
              kind: "calc",
              left: "8",
              op: "+",
              right: "3",
              result: "11",
              verdict: "too-big",
              verdictText: "11 > 10 → excluded",
            },
          ],
        },
        {
          title: "Return the sorted set",
          body:
            "No breaks, no wasted iterations: the loop ranges were sized from the logarithms, so the grid is exactly as big as it needs to be.\n\n`sorted(result)` returns [2, 3, 4, 5, 7, 9, 10].",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "2", value: "1 + 1" },
                { key: "3", value: "2 + 1" },
                { key: "4", value: "1 + 3" },
                { key: "5", value: "2 + 3 = 4 + 1" },
                { key: "7", value: "4 + 3" },
                { key: "9", value: "8 + 1" },
                { key: "10", value: "1 + 9" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 3, 4, 5, 7, 9, 10]", sub: "O(log² bound) time · O(answer) space" },
          ],
        },
      ],
    },
  ],
};
