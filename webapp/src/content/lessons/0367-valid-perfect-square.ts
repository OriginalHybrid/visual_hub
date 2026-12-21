import type { Lesson } from "../../lib/types";

export const validPerfectSquare: Lesson = {
  question: 367,
  statement:
    "Given a positive integer `num`, return `true` if `num` is a perfect square, otherwise `false`. A perfect square is an integer `k` with `k * k == num` - built-in square-root functions are not allowed.",
  example: {
    input: "num = 16",
    output: "true",
    explanation: "4 · 4 = 16, so 16 is a perfect square. 14 is not: 3² = 9 < 14 < 16 = 4².",
  },
  tags: ["Math", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Square 1, 2, 3, ... until the square reaches num - the first exact hit wins.",
      time: "O(√num)",
      space: "O(1)",
      pseudocode: [
        "k = 1",
        "while k * k <= num:",
        "    if k * k == num:",
        "        return True",
        "    k += 1",
        "return False",
      ],
      code: `def is_perfect_square(num):
    k = 1
    while k * k <= num:
        if k * k == num:
            return True
        k += 1
    return False`,
      steps: [
        {
          title: "Count k upward from 1",
          body:
            "A perfect square is simply a number in the sequence 1, 4, 9, 16, 25, ... - the squares of the integers. The most literal solution squares `k = 1, 2, 3, ...` and stops once `k * k` reaches `num`.\n\nThe bars show those squares; the target 16 sits four steps in.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "k²",
              values: [1, 4, 9, 16, 25],
              pointers: [{ name: "k", index: 0 }],
              caption: "1², 2², 3², 4², 5² - where does 16 appear?",
            },
            { kind: "vars", items: [{ name: "num", value: "16" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "k = 1: 1 × 1 = 1",
          body:
            "Compute the square first: `1 * 1 = 1`.\n\nThe while condition compares it with `num`: `1 <= 16` is true, so the loop body runs. The if then asks whether it is exactly 16 - it is not, so k moves on.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "1", result: "1", verdict: "too-small", verdictText: "1 ≤ 16 → keep looping" },
            { kind: "bars", label: "k²", values: [1, 4, 9, 16, 25], states: { 0: "compare" }, pointers: [{ name: "k", index: 0 }] },
          ],
        },
        {
          title: "No match → k = 2",
          body:
            "Because `1 != 16`, the only thing left to do is increment: `k = 1 + 1 = 2`. The first bar is retired - 1 can never be the square root of 16.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "bars", label: "k²", values: [1, 4, 9, 16, 25], states: { 0: "out", 1: "active" }, pointers: [{ name: "k", index: 1 }] },
            { kind: "vars", items: [{ name: "k", value: "2", state: "active" }] },
          ],
        },
        {
          title: "k = 2: 2 × 2 = 4",
          body:
            "`2 * 2 = 4`, and `4 <= 16` still holds - loop again. `4 != 16`, so still no answer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "too-small", verdictText: "4 ≤ 16 → keep looping" },
            { kind: "bars", label: "k²", values: [1, 4, 9, 16, 25], states: { 0: "out", 1: "compare" }, pointers: [{ name: "k", index: 1 }] },
          ],
        },
        {
          title: "No match → k = 3",
          body: "`4 != 16`, so increment again: `k = 3`. Two bars are now ruled out.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "bars", label: "k²", values: [1, 4, 9, 16, 25], states: { 0: "out", 1: "out", 2: "active" }, pointers: [{ name: "k", index: 2 }] },
            { kind: "vars", items: [{ name: "k", value: "3", state: "active" }] },
          ],
        },
        {
          title: "k = 3: 3 × 3 = 9",
          body:
            "`3 * 3 = 9`, and `9 <= 16` is still true. The if fails again - 9 is close, but not 16.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "too-small", verdictText: "9 ≤ 16 → keep looping" },
            { kind: "bars", label: "k²", values: [1, 4, 9, 16, 25], states: { 0: "out", 1: "out", 2: "compare" }, pointers: [{ name: "k", index: 2 }] },
          ],
        },
        {
          title: "No match → k = 4",
          body: "Increment once more: `k = 4`. The next square in the sequence is exactly the target.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "bars", label: "k²", values: [1, 4, 9, 16, 25], states: { 0: "out", 1: "out", 2: "out", 3: "active" }, pointers: [{ name: "k", index: 3 }] },
            { kind: "vars", items: [{ name: "k", value: "4", state: "active" }] },
          ],
        },
        {
          title: "k = 4: 4 × 4 = 16 → match",
          body:
            "`4 * 4 = 16` equals `num` exactly - the if succeeds for the first time.\n\nNotice how the scan had to rule out 1, 4 and 9 before reaching 16.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "4", result: "16", verdict: "match", verdictText: "16 == 16 → perfect square" },
            { kind: "bars", label: "k²", values: [1, 4, 9, 16, 25], states: { 0: "out", 1: "out", 2: "out", 3: "compare" }, pointers: [{ name: "k", index: 3 }] },
          ],
        },
        {
          title: "Return True",
          body:
            "The function returns `True` immediately - no further k is needed.\n\nIf `num` were 14, the next square would overshoot: `4 * 4 = 16 > 14` ends the while loop and the function returns `False`. The scan is correct but costs up to √num iterations.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "k²", values: [1, 4, 9, 16, 25], states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "out" } },
            { kind: "answer", label: "return", value: "true", sub: "4 · 4 = 16" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search",
      tagline: "Squares are monotone, so binary search for the boundary instead of walking to it.",
      time: "O(log num)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 1, num",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    square = mid * mid",
        "    if square == num:",
        "        return True",
        "    if square < num:",
        "        lo = mid + 1",
        "    else:",
        "        hi = mid - 1",
        "return False",
      ],
      code: `def is_perfect_square(num):
    lo, hi = 1, num
    while lo <= hi:
        mid = (lo + hi) // 2
        square = mid * mid
        if square == num:
            return True
        if square < num:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`,
      steps: [
        {
          title: "Search the answer in [1, 16]",
          body:
            "Squares are monotone: once `k * k` is too big, every larger k is too big as well. So the valid k form a prefix `1..answer`, and we can binary search the boundary.\n\n`lo` and `hi` bound the still-possible k - the whole array is the initial range.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "candidate k",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 15, tone: "mint" },
              ],
              window: { from: 0, to: 15 },
            },
            { kind: "vars", items: [{ name: "num", value: "16" }] },
          ],
        },
        {
          title: "mid = (1 + 16) // 2 = 8",
          body:
            "Probe the middle of the range: `(1 + 16) // 2 = 17 // 2 = 8`.\n\nCompute the index first - squaring it happens in the next step.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidate k",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
              states: { 7: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 15, tone: "mint" },
                { name: "mid", index: 7 },
              ],
              window: { from: 0, to: 15 },
            },
            { kind: "calc", label: "mid", left: "(1 + 16)", op: "//", right: "2", result: "8" },
          ],
        },
        {
          title: "8 × 8 = 64",
          body:
            "Now square the probe: `8 * 8 = 64`.\n\n64 is far above 16, so the answer must be smaller than 8 - the comparison decision gets its own step.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "8", op: "×", right: "8", result: "64", verdict: "too-big", verdictText: "64 > 16" },
            {
              kind: "array",
              label: "candidate k",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
              states: { 7: "compare" },
              pointers: [{ name: "mid", index: 7 }],
            },
            { kind: "vars", items: [{ name: "mid", value: "8" }, { name: "square", value: "64" }] },
          ],
        },
        {
          title: "64 > 16 → hi = 7",
          body:
            "Because `64 > 16`, 8 and every larger k are impossible: `hi = mid - 1 = 7`. Eight candidates vanish in one move.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidate k",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
              states: { 7: "out", 8: "out", 9: "out", 10: "out", 11: "out", 12: "out", 13: "out", 14: "out", 15: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 0, to: 6 },
            },
            { kind: "calc", left: "64", op: ">", right: "16", result: "True", verdict: "too-big", verdictText: "overshot → go left" },
          ],
        },
        {
          title: "mid = (1 + 7) // 2 = 4",
          body:
            "The range is now [1, 7], so the next probe is `(1 + 7) // 2 = 8 // 2 = 4`.\n\nHalf of the candidates are already gone.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidate k",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
              states: { 3: "compare", 7: "out", 8: "out", 9: "out", 10: "out", 11: "out", 12: "out", 13: "out", 14: "out", 15: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 6, tone: "mint" },
                { name: "mid", index: 3 },
              ],
              window: { from: 0, to: 6 },
            },
            { kind: "calc", label: "mid", left: "(1 + 7)", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "4 × 4 = 16 → match",
          body:
            "`4 * 4 = 16` equals `num`. The if succeeds, so the function can return immediately.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "4", result: "16", verdict: "match", verdictText: "16 == 16" },
            {
              kind: "array",
              label: "candidate k",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
              states: { 3: "compare", 7: "out", 8: "out", 9: "out", 10: "out", 11: "out", 12: "out", 13: "out", 14: "out", 15: "out" },
              pointers: [{ name: "mid", index: 3 }],
            },
            { kind: "vars", items: [{ name: "square", value: "16", state: "found" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "Return `True` - 4 is the exact square root.\n\nFor `num = 14` the same loop ends differently: mid 4 gives `16 > 14` → `hi = 3`, and then `lo = 4 > hi = 3` - the range is empty, so it returns `False`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "candidate k",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
              states: {
                0: "out", 1: "out", 2: "out", 3: "found", 4: "out", 5: "out", 6: "out",
                7: "out", 8: "out", 9: "out", 10: "out", 11: "out", 12: "out", 13: "out", 14: "out", 15: "out",
              },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(log num) probes · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "newton",
      name: "Newton's method",
      tagline: "Average x with num / x - each update roughly doubles the correct digits.",
      time: "O(log num) worst case, quadratic near the root",
      space: "O(1)",
      pseudocode: ["x = num", "while x * x > num:", "    x = (x + num // x) // 2", "return x * x == num"],
      code: `def is_perfect_square(num):
    x = num
    while x * x > num:
        x = (x + num // x) // 2
    return x * x == num`,
      steps: [
        {
          title: "Start deliberately high: x = 16",
          body:
            "Newton's method finds √num by solving `x² = num`. From any positive guess, averaging `x` with `num / x` moves closer: one of the two is too big, the other too small.\n\nInteger division keeps it exact. Start at `x = num = 16`, far above √16 = 4 - the guesses will shrink 16 → 8 → 5 → 4.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "guesses",
              values: [16, 8, 5, 4],
              pointers: [{ name: "x", index: 0 }],
              caption: "each update lands closer to 4",
            },
            { kind: "vars", items: [{ name: "num", value: "16" }, { name: "x", value: "16" }] },
          ],
        },
        {
          title: "Check 16 × 16 = 256",
          body:
            "Compute the square of the guess: `16 * 16 = 256`.\n\n`256 > 16`, so x is too big and the loop continues.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "16", op: "×", right: "16", result: "256", verdict: "too-big", verdictText: "256 > 16 → refine" },
            { kind: "array", label: "guesses", values: [16, 8, 5, 4], states: { 0: "compare" }, pointers: [{ name: "x", index: 0 }] },
          ],
        },
        {
          title: "Update: (16 + 16 // 16) // 2 = 8",
          body:
            "First `num // x = 16 // 16 = 1`, then average: `(16 + 1) // 2 = 17 // 2 = 8`.\n\nThe guess plunges from 16 to 8.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "num // x", left: "16", op: "//", right: "16", result: "1" },
            { kind: "calc", label: "new x", left: "17", op: "//", right: "2", result: "8" },
            { kind: "array", label: "guesses", values: [16, 8, 5, 4], states: { 0: "out", 1: "active" }, pointers: [{ name: "x", index: 1 }] },
            { kind: "vars", items: [{ name: "x", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Check 8 × 8 = 64",
          body: "`8 * 8 = 64` is still above 16 → refine again.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "8", op: "×", right: "8", result: "64", verdict: "too-big", verdictText: "64 > 16 → refine" },
            { kind: "array", label: "guesses", values: [16, 8, 5, 4], states: { 0: "out", 1: "compare" }, pointers: [{ name: "x", index: 1 }] },
          ],
        },
        {
          title: "Update: (8 + 16 // 8) // 2 = 5",
          body:
            "`16 // 8 = 2`, then `(8 + 2) // 2 = 10 // 2 = 5`.\n\nWe are closing in on 4 from above.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "num // x", left: "16", op: "//", right: "8", result: "2" },
            { kind: "calc", label: "new x", left: "10", op: "//", right: "2", result: "5" },
            { kind: "array", label: "guesses", values: [16, 8, 5, 4], states: { 0: "out", 1: "out", 2: "active" }, pointers: [{ name: "x", index: 2 }] },
            { kind: "vars", items: [{ name: "x", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Check 5 × 5 = 25",
          body: "`5 * 5 = 25 > 16` - one more refinement.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "5", op: "×", right: "5", result: "25", verdict: "too-big", verdictText: "25 > 16 → refine" },
            { kind: "array", label: "guesses", values: [16, 8, 5, 4], states: { 0: "out", 1: "out", 2: "compare" }, pointers: [{ name: "x", index: 2 }] },
          ],
        },
        {
          title: "Update: (5 + 16 // 5) // 2 = 4",
          body:
            "`16 // 5 = 3` (integer division drops the remainder), then `(5 + 3) // 2 = 8 // 2 = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "num // x", left: "16", op: "//", right: "5", result: "3" },
            { kind: "calc", label: "new x", left: "8", op: "//", right: "2", result: "4" },
            { kind: "array", label: "guesses", values: [16, 8, 5, 4], states: { 0: "out", 1: "out", 2: "out", 3: "active" }, pointers: [{ name: "x", index: 3 }] },
            { kind: "vars", items: [{ name: "x", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Check 4 × 4 = 16 → stop",
          body:
            "`4 * 4 = 16` is not greater than 16, so the while loop stops with `x = 4`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "4", op: "×", right: "4", result: "16", verdict: "match", verdictText: "16 ≤ 16 → exit loop" },
            { kind: "array", label: "guesses", values: [16, 8, 5, 4], states: { 0: "out", 1: "out", 2: "out", 3: "compare" }, pointers: [{ name: "x", index: 3 }] },
          ],
        },
        {
          title: "Return 16 == 16 → True",
          body:
            "The final check is `x * x == num`: `16 == 16` → `True`.\n\nFor `num = 14` the loop would land on x = 4 with `16 > 14`, update to `(4 + 3) // 2 = 3`, stop at `9 <= 14`, and return `9 == 14` → `False`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "guesses", values: [16, 8, 5, 4], states: { 0: "out", 1: "out", 2: "out", 3: "found" } },
            { kind: "answer", label: "return", value: "true", sub: "4² = 16 · O(log num) iterations" },
          ],
        },
      ],
    },
  ],
};
