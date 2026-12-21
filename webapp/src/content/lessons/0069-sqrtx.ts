import type { Lesson } from "../../lib/types";

export const sqrtX: Lesson = {
  question: 69,
  statement:
    "Given a non-negative integer `x`, return the square root of `x` rounded down to the nearest integer - the largest integer `r` such that `r * r <= x`. Built-in sqrt and exponentiation are not allowed.",
  example: {
    input: "x = 8",
    output: "2",
    explanation: "2 · 2 = 4 ≤ 8, but 3 · 3 = 9 > 8, so floor(sqrt(8)) = 2.",
  },
  tags: ["Math", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Try every r from 0 upward while the next square still fits.",
      time: "O(√x)",
      space: "O(1)",
      pseudocode: ["r = 0", "while (r + 1) * (r + 1) <= x:", "    r += 1", "return r"],
      code: `def my_sqrt(x):
    r = 0
    while (r + 1) * (r + 1) <= x:
        r += 1
    return r`,
      steps: [
        {
          title: "Grow r while the next square fits",
          body:
            "We want the largest `r` with `r * r <= x`. Start at `r = 0` and ask: would `r + 1` still be a valid answer?\n\nFor `x = 8` the squares 1 and 4 fit, and 9 is the first one that is too big - the answer sits right before it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "vars", items: [{ name: "x", value: "8" }, { name: "r", value: "0" }] },
            {
              kind: "bars",
              label: "candidate squares",
              values: [1, 4, 9, 16],
              caption: "1², 2², 3², 4² - 8 falls between 4 and 9",
            },
          ],
        },
        {
          title: "Check (0 + 1)² = 1",
          body:
            "The loop tests the next candidate: `(r + 1) * (r + 1) = 1 * 1 = 1`.\n\nCompute first: `1 <= 8` is true, so 1 is still a valid square root.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "x", value: "8" }, { name: "r", value: "0" }] },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1", verdict: "too-small", verdictText: "1 ≤ 8 → accept" },
            { kind: "bars", label: "candidate squares", values: [1, 4, 9, 16], states: { 0: "compare" } },
          ],
        },
        {
          title: "1 fits → r becomes 1",
          body:
            "Because the check passed, `r += 1`. We have confirmed that `1 * 1 <= 8`, so r = 1 is a safe answer so far.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "x", value: "8" }, { name: "r", value: "1", state: "active" }] },
            { kind: "bars", label: "candidate squares", values: [1, 4, 9, 16], states: { 0: "found" } },
          ],
        },
        {
          title: "Check (1 + 1)² = 4",
          body:
            "Next candidate: `2 * 2 = 4`.\n\n`4 <= 8` is true, so r can grow again.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "x", value: "8" }, { name: "r", value: "1" }] },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "too-small", verdictText: "4 ≤ 8 → accept" },
            { kind: "bars", label: "candidate squares", values: [1, 4, 9, 16], states: { 0: "found", 1: "compare" } },
          ],
        },
        {
          title: "4 fits → r becomes 2",
          body: "`r += 1` again. Both 1 and 4 are confirmed squares below 8, so r = 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "x", value: "8" }, { name: "r", value: "2", state: "active" }] },
            { kind: "bars", label: "candidate squares", values: [1, 4, 9, 16], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Check (2 + 1)² = 9 → stop",
          body:
            "Next candidate: `3 * 3 = 9`.\n\nNow `9 <= 8` is false - 3 is too big. The while loop ends without touching r.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "x", value: "8" }, { name: "r", value: "2" }] },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "too-big", verdictText: "9 > 8 → stop" },
            { kind: "bars", label: "candidate squares", values: [1, 4, 9, 16], states: { 0: "found", 1: "found", 2: "compare" } },
          ],
        },
        {
          title: "Return r = 2",
          body:
            "The last r that passed is the answer: `2`.\n\nThis is correct but slow - for `x = 10⁹` it would loop about 31,000 times.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "candidate squares", values: [1, 4, 9, 16], states: { 0: "found", 1: "found", 2: "out", 3: "out" } },
            { kind: "answer", label: "return", value: "2", sub: "2² = 4 ≤ 8 < 9 = 3²" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search on the answer",
      tagline: "The valid r's form 0, 1, ..., answer - so binary search the boundary.",
      time: "O(log x)",
      space: "O(1)",
      pseudocode: [
        "lo, hi, ans = 0, x, 0",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if mid * mid <= x:",
        "        ans = mid",
        "        lo = mid + 1",
        "    else:",
        "        hi = mid - 1",
        "return ans",
      ],
      code: `def my_sqrt(x):
    lo, hi = 0, x
    ans = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid * mid <= x:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    return ans`,
      steps: [
        {
          title: "Search the answer in [0, 8]",
          body:
            "`r * r <= x` is true for small r and false for large r - a monotone boundary. So the answer is the last true value, and we can binary search for it.\n\n`lo` and `hi` bound the still-possible answers; `ans` remembers the best valid one.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "possible answers",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 8, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "x", value: "8" }, { name: "ans", value: "0" }] },
          ],
        },
        {
          title: "mid = (0 + 8) // 2 = 4",
          body:
            "Probe the middle of the range: `(0 + 8) // 2 = 4`.\n\nOnly compute the index for now - the square check comes next.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "possible answers",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 4: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 8, tone: "mint" },
                { name: "mid", index: 4 },
              ],
            },
            { kind: "calc", label: "mid", left: "(0 + 8)", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "4² = 16 > 8 → hi = 3",
          body:
            "`4 * 4 = 16`, and 16 is bigger than 8, so 4 and everything above it is invalid. Move `hi` to `mid - 1 = 3`.\n\nFive candidates are discarded at once.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "possible answers",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "×", right: "4", result: "16", verdict: "too-big", verdictText: "16 > 8 → go left" },
          ],
        },
        {
          title: "mid = (0 + 3) // 2 = 1",
          body: "Now the range is [0, 3], so the next probe is `(0 + 3) // 2 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "possible answers",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 4: "out", 5: "out", 6: "out", 7: "out", 8: "out", 1: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 3, tone: "mint" },
                { name: "mid", index: 1 },
              ],
            },
            { kind: "calc", label: "mid", left: "(0 + 3)", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "1² = 1 ≤ 8 → ans = 1, lo = 2",
          body:
            "`1 * 1 = 1` is valid, so record it: `ans = 1`. Since 1 works, everything below it is worse than 1 - search above: `lo = mid + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "possible answers",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "out", 1: "found", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1", verdict: "too-small", verdictText: "1 ≤ 8 → record" },
            { kind: "vars", items: [{ name: "ans", value: "1", state: "active" }] },
          ],
        },
        {
          title: "mid = (2 + 3) // 2 = 2",
          body: "Range [2, 3] → probe `(2 + 3) // 2 = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "possible answers",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "found", 2: "compare", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
                { name: "mid", index: 2 },
              ],
            },
            { kind: "calc", label: "mid", left: "(2 + 3)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "2² = 4 ≤ 8 → ans = 2, lo = 3",
          body:
            "`2 * 2 = 4` is valid too, so `ans = 2` and `lo = 3`.\n\nOnly the integer 3 is still unproven.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "possible answers",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "found", 2: "found", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "too-small", verdictText: "4 ≤ 8 → record" },
            { kind: "vars", items: [{ name: "ans", value: "2", state: "active" }] },
          ],
        },
        {
          title: "mid = (3 + 3) // 2 = 3",
          body: "One candidate left: `(3 + 3) // 2 = 3`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "possible answers",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "found", 2: "found", 3: "compare", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "hi", index: 3, tone: "mint" },
                { name: "mid", index: 3 },
              ],
            },
            { kind: "calc", label: "mid", left: "(3 + 3)", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "3² = 9 > 8 → hi = 2",
          body:
            "`3 * 3 = 9` is too big, so `hi = 2`. Now `lo = 3 > hi = 2`: the range is empty and the loop ends.\n\nEvery integer was ruled out or recorded - `ans` is the boundary.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "possible answers",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 1: "found", 2: "found", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "too-big", verdictText: "9 > 8 → go left" },
          ],
        },
        {
          title: "Return ans = 2",
          body:
            "The loop stops when `lo > hi`, and `ans` holds the largest recorded valid value: `2`.\n\nEach probe halves the range, so at most log₂(x + 1) squares are computed.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(log x) time · O(1) space" }],
        },
      ],
    },
    {
      id: "newton",
      name: "Newton's method",
      tagline: "Average r and x/r: each update roughly doubles the correct digits.",
      time: "O(log x) worst case, quadratic near the root",
      space: "O(1)",
      pseudocode: ["r = x", "while r * r > x:", "    r = (r + x // r) // 2", "return r"],
      code: `def my_sqrt(x):
    r = x
    while r * r > x:
        r = (r + x // r) // 2
    return r`,
      steps: [
        {
          title: "Start high: r = x = 8",
          body:
            "Newton's method solves `r² = x`. Starting from any positive guess, the update `r = (r + x / r) / 2` is the average of r and x/r - one of them is too big, the other too small, so the average lands closer.\n\nWe use integer division, which keeps it exact. Start deliberately high: `r = 8`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "vars", items: [{ name: "x", value: "8" }, { name: "r", value: "8" }] },
            {
              kind: "bars",
              label: "r² after each update",
              values: [64, 16, 9, 4],
              caption: "it must drop to ≤ 8 - watch it fall",
            },
          ],
        },
        {
          title: "Check 8² = 64 > 8",
          body:
            "Compute the square of the current guess: `8 * 8 = 64`.\n\n64 is far above 8, so r is too big and must shrink.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "x", value: "8" }, { name: "r", value: "8" }] },
            { kind: "calc", left: "8", op: "×", right: "8", result: "64", verdict: "too-big", verdictText: "64 > 8 → refine" },
            { kind: "bars", label: "r² after each update", values: [64, 16, 9, 4], states: { 0: "compare" } },
          ],
        },
        {
          title: "Update: r = (8 + 8//8) // 2 = 4",
          body:
            "First `x // r = 8 // 8 = 1`, then average: `(8 + 1) // 2 = 9 // 2 = 4`.\n\nThe guess dropped from 8 to 4 - halfway to the true value 2.83.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "x // r", left: "8", op: "//", right: "8", result: "1" },
            { kind: "calc", label: "new r", left: "9", op: "//", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "r", value: "4", state: "active" }] },
            { kind: "bars", label: "r² after each update", values: [64, 16, 9, 4], states: { 0: "out", 1: "compare" } },
          ],
        },
        {
          title: "Check 4² = 16 > 8",
          body: "`4 * 4 = 16` is still above 8, so refine again.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "x", value: "8" }, { name: "r", value: "4" }] },
            { kind: "calc", left: "4", op: "×", right: "4", result: "16", verdict: "too-big", verdictText: "16 > 8 → refine" },
            { kind: "bars", label: "r² after each update", values: [64, 16, 9, 4], states: { 0: "out", 1: "compare" } },
          ],
        },
        {
          title: "Update: (4 + 8//4) // 2 = 3",
          body:
            "`8 // 4 = 2`, then `(4 + 2) // 2 = 6 // 2 = 3`.\n\nWe are closing in on 2.83 from above.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "x // r", left: "8", op: "//", right: "4", result: "2" },
            { kind: "calc", label: "new r", left: "6", op: "//", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "r", value: "3", state: "active" }] },
            { kind: "bars", label: "r² after each update", values: [64, 16, 9, 4], states: { 0: "out", 1: "out", 2: "compare" } },
          ],
        },
        {
          title: "Check 3² = 9 > 8",
          body: "`3 * 3 = 9` - just barely too big. One more update.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "x", value: "8" }, { name: "r", value: "3" }] },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "too-big", verdictText: "9 > 8 → refine" },
            { kind: "bars", label: "r² after each update", values: [64, 16, 9, 4], states: { 0: "out", 1: "out", 2: "compare" } },
          ],
        },
        {
          title: "Update: (3 + 8//3) // 2 = 2",
          body:
            "`8 // 3 = 2` (integer division), then `(3 + 2) // 2 = 5 // 2 = 2`.\n\nWe crossed below 2.83 - r is now a floor candidate.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "x // r", left: "8", op: "//", right: "3", result: "2" },
            { kind: "calc", label: "new r", left: "5", op: "//", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "r", value: "2", state: "active" }] },
            { kind: "bars", label: "r² after each update", values: [64, 16, 9, 4], states: { 0: "out", 1: "out", 2: "out", 3: "compare" } },
          ],
        },
        {
          title: "Check 2² = 4 ≤ 8 → return 2",
          body:
            "`2 * 2 = 4` is finally ≤ 8, so the loop stops and returns r = 2.\n\nFour updates for a tiny x - while r is far above √x each update roughly halves it, and near the root each update roughly doubles the correct digits, so in practice it beats binary search by a wide margin.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "too-small", verdictText: "4 ≤ 8 → stop" },
            { kind: "bars", label: "r² after each update", values: [64, 16, 9, 4], states: { 0: "out", 1: "out", 2: "out", 3: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "O(log log x) iterations · O(1) space" },
          ],
        },
      ],
    },
  ],
};
