import type { Lesson } from "../../lib/types";

export const arrangingCoins: Lesson = {
  question: 441,
  statement:
    "You have `n` coins and want to build a staircase: row 1 uses 1 coin, row 2 uses 2, row 3 uses 3, and so on. The last row may be incomplete. Return the number of complete rows you can build.",
  example: {
    input: "n = 5",
    output: "2",
    explanation: "Rows 1 and 2 use 1 + 2 = 3 coins; the 2 coins left cannot fill row 3, which needs 3.",
  },
  tags: ["Math", "Binary Search"],
  approaches: [
    {
      id: "row-by-row",
      name: "Row-by-row simulation",
      tagline: "Pay for the next row while you can afford it - the most literal reading of the problem.",
      time: "O(√n)",
      space: "O(1)",
      pseudocode: [
        "row = 1",
        "while n >= row:",
        "    n -= row",
        "    row += 1",
        "return row - 1",
      ],
      code: `def arrange_coins(n):
    row = 1
    while n >= row:
        n -= row
        row += 1
    return row - 1`,
      steps: [
        {
          title: "Build rows while coins last",
          body:
            "Row `i` costs exactly `i` coins, so the greedy move is obvious: if the remaining coins can pay for the next row, build it and subtract its price.\n\nStart with `n = 5` coins remaining and `row = 1` as the next row to try.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "coins per row",
              values: [1, 2, 3],
              states: { 0: "active", 1: "muted", 2: "muted" },
              caption: "row i costs i coins",
            },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: "5" },
                { name: "row", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Can row 1 be paid? 5 >= 1",
          body:
            "Before subtracting anything, evaluate the loop condition: `5 >= 1` is true, so row 1 is affordable.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "coins per row",
              values: [1, 2, 3],
              states: { 0: "active", 1: "muted", 2: "muted" },
            },
            {
              kind: "calc",
              left: "5",
              op: ">=",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "row 1 is affordable",
            },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: "5" },
                { name: "row", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pay row 1: 5 − 1 = 4",
          body:
            "Subtract the price of the row from the coins: `5 - 1 = 4` left. Row 1 is complete, so it turns solid.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "coins per row",
              values: [1, 2, 3],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: "4", state: "active" },
                { name: "row", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Advance to row 2",
          body: "The next row costs one more coin: `row = 1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "coins per row",
              values: [1, 2, 3],
              states: { 0: "found", 1: "active", 2: "muted" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: "4" },
                { name: "row", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Can row 2 be paid? 4 >= 2",
          body: "`4 >= 2` is true - two coins are available, so row 2 can be completed as well.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "coins per row",
              values: [1, 2, 3],
              states: { 0: "found", 1: "active", 2: "muted" },
            },
            {
              kind: "calc",
              left: "4",
              op: ">=",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "row 2 is affordable",
            },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: "4" },
                { name: "row", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Pay row 2: 4 − 2 = 2",
          body: "`4 - 2 = 2` coins remain. Two complete rows are built, using 1 + 2 = 3 coins in total.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "coins per row",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: "2", state: "active" },
                { name: "row", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Advance to row 3",
          body: "`row = 2 + 1 = 3`. The next row would need 3 coins.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "coins per row",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: "2" },
                { name: "row", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 3 needs 3, only 2 left",
          body:
            "Evaluate the condition before subtracting: `2 >= 3` is false. The 2 remaining coins cannot fill row 3, so the loop stops - a partial row does not count.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "coins per row",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "compare" },
            },
            {
              kind: "calc",
              left: "2",
              op: ">=",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "cannot afford row 3",
            },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: "2" },
                { name: "row", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return row − 1 = 2",
          body:
            "`row` stopped at 3 - the first row we could not afford - so the number of complete rows is `3 - 1 = 2`.\n\nThe loop runs about √(2n) times, because the coins needed grow quadratically with the row count.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "coins per row",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "answer", label: "return", value: "2", sub: "rows 1 + 2 used 3 of the 5 coins" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search on the row count",
      tagline: "If k rows fit then every smaller k fits too - so binary search the largest k.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, n",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    used = mid * (mid + 1) // 2",
        "    if used == n: return mid",
        "    if used < n: lo = mid + 1",
        "    else: hi = mid - 1",
        "return hi",
      ],
      code: `def arrange_coins(n):
    lo, hi = 0, n
    while lo <= hi:
        mid = (lo + hi) // 2
        used = mid * (mid + 1) // 2
        if used == n:
            return mid
        if used < n:
            lo = mid + 1
        else:
            hi = mid - 1
    return hi`,
      steps: [
        {
          title: "Search rows 0..5",
          body:
            "The answer `k` is the largest row count with `k(k+1)/2 <= n`. That predicate is monotone - if k rows fit, every smaller count fits too - so the range `[0, n]` can be binary searched.\n\nStart with `lo = 0`, `hi = 5`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "candidate rows k",
              values: [0, 1, 2, 3, 4, 5],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "mid = (0 + 5) // 2 = 2",
          body: "Compute the middle of the current range - we will test whether 2 rows fit.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidate rows k",
              values: [0, 1, 2, 3, 4, 5],
              states: { 2: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(0 + 5)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "used = 2 × 3 // 2 = 3",
          body: "Two rows cost `1 + 2 = 3` coins, computed as `2 * 3 // 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate rows k",
              values: [0, 1, 2, 3, 4, 5],
              states: { 2: "active" },
              pointers: [{ name: "mid", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "2 × 3", op: "//", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "used", value: "3", state: "active" }] },
          ],
        },
        {
          title: "3 < 5 → lo = mid + 1 = 3",
          body:
            "`used = 3` is not equal to 5, and it is smaller: 2 rows are not too many, so the answer is at least 2. Try a bigger count and discard `0..2` by setting `lo = 3`.\n\nIf 2 turns out to be the answer after all, `hi` will settle back on it at the end.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "candidate rows k",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "hi", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "5",
              result: "True",
              verdict: "too-small",
              verdictText: "3 coins fit → try more rows",
            },
          ],
        },
        {
          title: "mid = (3 + 5) // 2 = 4",
          body: "The range is now `[3, 5]`; its middle is 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidate rows k",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 4: "active" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "mid", index: 4, tone: "mint" },
                { name: "hi", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(3 + 5)", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "used = 4 × 5 // 2 = 10",
          body: "Four rows cost `1 + 2 + 3 + 4 = 10` coins - far more than 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate rows k",
              values: [0, 1, 2, 3, 4, 5],
              states: { 4: "active" },
              pointers: [{ name: "mid", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "4 × 5", op: "//", right: "2", result: "10" },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "used", value: "10", state: "active" }] },
          ],
        },
        {
          title: "10 > 5 → hi = mid − 1 = 3",
          body:
            "`used = 10` is not equal to 5 and it is too big: 4 rows need more coins than we have. Discard `4..5` and set `hi = 3`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidate rows k",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 4: "out", 5: "out" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "10",
              op: ">",
              right: "5",
              result: "True",
              verdict: "too-big",
              verdictText: "too many coins → fewer rows",
            },
          ],
        },
        {
          title: "mid = (3 + 3) // 2 = 3",
          body: "`lo == hi == 3` - a single candidate remains. Test it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidate rows k",
              values: [0, 1, 2, 3, 4, 5],
              states: { 3: "active" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "mid", index: 3, tone: "mint" },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(3 + 3)", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "used = 3 × 4 // 2 = 6",
          body: "Three rows cost `1 + 2 + 3 = 6` coins - one more than we have.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate rows k",
              values: [0, 1, 2, 3, 4, 5],
              states: { 3: "active" },
              pointers: [{ name: "mid", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "3 × 4", op: "//", right: "2", result: "6" },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "used", value: "6", state: "active" }] },
          ],
        },
        {
          title: "6 > 5 → hi = 2, search ends",
          body:
            "Too big again, so `hi = 3 - 1 = 2`. Now `lo = 3 > hi = 2`: the range is empty and the loop exits.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidate rows k",
              values: [0, 1, 2, 3, 4, 5],
              states: { 3: "out" },
              pointers: [
                { name: "hi", index: 2, tone: "mint" },
                { name: "lo", index: 3 },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "5",
              result: "True",
              verdict: "too-big",
              verdictText: "3 rows do not fit",
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Return hi = 2",
          body:
            "`hi` is the largest count that was never ruled out: 2 rows fit, 3 do not.\n\nEach probe halved the range, so the loop ran O(log n) times - much better than paying row by row.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidate rows k",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "out", 4: "out", 5: "out" },
            },
            { kind: "answer", label: "return", value: "2", sub: "2 rows use 3 coins · 3 rows need 6" },
          ],
        },
      ],
    },
    {
      id: "math",
      name: "Closed-form math",
      tagline: "Solve k(k+1)/2 <= n with the quadratic formula - one integer square root and done.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "# k rows cost k * (k + 1) // 2 coins: find the largest k with that <= n",
        "k = (isqrt(8 * n + 1) - 1) // 2",
        "return k",
      ],
      code: `from math import isqrt

def arrange_coins(n):
    return (isqrt(8 * n + 1) - 1) // 2`,
      steps: [
        {
          title: "Rows cost triangular numbers",
          body:
            "Complete rows `k` use `1 + 2 + ... + k = k(k+1)/2` coins. For n = 5: 2 rows use 3 coins, 3 rows need 6 - so the answer must be 2.\n\nSolving `k(k+1)/2 <= n` directly gives `k = (√(8n+1) - 1) / 2`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "total coins after k rows",
              values: [1, 3, 6, 10],
              states: { 0: "found", 1: "found", 2: "compare", 3: "muted" },
              caption: "row totals: 1, 3, 6, 10 - five coins cover only the first two",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "8n + 1 = 41",
          body:
            "The inequality `k² + k - 2n <= 0` is a quadratic. Its positive root is `(-1 + √(1 + 8n)) / 2`. Compute the discriminant first: `8 × 5 + 1 = 41`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "8n + 1", left: "8 × 5", op: "+", right: "1", result: "41" },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "√41 ≈ 6.40 → isqrt = 6",
          body:
            "The real square root is about 6.40. `math.isqrt` returns the exact integer floor, 6, because `6² = 36 <= 41 < 49 = 7²`.\n\nInteger arithmetic avoids floating-point rounding surprises for huge n.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "6 × 6", op: "≤", right: "41", result: "True" },
            { kind: "calc", left: "7 × 7", op: ">", right: "41", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "√41", value: "≈ 6.40", state: "muted" },
                { name: "isqrt(41)", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "k = (6 − 1) // 2 = 2",
          body: "Finish the formula: subtract 1, then halve with integer division. `(6 - 1) // 2 = 2`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "6 − 1", op: "//", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "k", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Verify: 2 fits, 3 does not",
          body:
            "Check both sides of the boundary: 2 rows cost `2 × 3 // 2 = 3 <= 5`, while 3 rows cost `3 × 4 // 2 = 6 > 5`. So 2 is exactly the largest k that fits.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "2 × 3",
              op: "//",
              right: "2",
              result: "3",
              verdict: "too-small",
              verdictText: "3 ≤ 5 → 2 rows fit",
            },
            {
              kind: "calc",
              left: "3 × 4",
              op: "//",
              right: "2",
              result: "6",
              verdict: "too-big",
              verdictText: "6 > 5 → 3 rows do not fit",
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "One integer square root and a couple of arithmetic operations - no loop at all. `arrange_coins(5)` returns 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "closed form · 2 rows use 3 coins" },
          ],
        },
      ],
    },
  ],
};
