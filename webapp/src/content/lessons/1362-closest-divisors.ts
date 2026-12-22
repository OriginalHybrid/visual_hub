import type { Lesson } from "../../lib/types";

export const closestDivisors: Lesson = {
  question: 1362,
  statement:
    "Given an integer `num`, find the closest two integers in absolute difference whose product equals `num + 1` or `num + 2`. Return the two integers in any order.",
  example: {
    input: "num = 123",
    output: "[5, 25]",
    explanation: "124 = 4 × 31 has difference 27, but 125 = 5 × 25 has difference 20 - the best available.",
  },
  tags: ["Math", "Enumeration"],
  approaches: [
    {
      id: "brute-force",
      name: "Try every divisor",
      tagline: "For every d up to num+2, factor both candidates and keep the tightest pair.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best, best_diff = (1, num+1), num",
        "for d from 1 to num+2:",
        "    for n in (num+1, num+2):",
        "        if n % d == 0 and n//d - d < best_diff:",
        "            best, best_diff = (d, n//d), n//d - d",
        "return best",
      ],
      code: `def closest_divisors(num):
    best, best_diff = [1, num + 1], num
    for d in range(1, num + 3):
        for n in (num + 1, num + 2):
            if n % d == 0 and n // d - d < best_diff:
                best, best_diff = [d, n // d], n // d - d
    return best`,
      steps: [
        {
          title: "Two numbers to factor",
          body:
            "Every divisor pair `d × e` of 124 or 125 is a candidate, scored by `|e - d|`. Start with `best = [1, 124]`, a real pair of 124 with difference 123.\n\n`d` will now sweep from 1 to 125, checking both numbers at every value.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "num", value: "123" },
                { name: "num + 1", value: "124" },
                { name: "num + 2", value: "125" },
                { name: "best", value: "[1, 124]" },
                { name: "best_diff", value: "123" },
              ],
            },
          ],
        },
        {
          title: "d = 1 divides everything",
          body:
            "`124 ÷ 1 = 124` gives the pair `(1, 124)`, difference 123 - not smaller than the current best, so nothing changes. `125 ÷ 1 = 125` gives difference 124, also no gain.\n\nEvery number is divisible by 1, so the first check is always wasted work.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "124", op: "÷", right: "1", result: "124", verdictText: "pair (1, 124) · diff 123 - no gain" },
            { kind: "calc", left: "125", op: "÷", right: "1", result: "125", verdictText: "pair (1, 125) · diff 124 - no gain" },
          ],
        },
        {
          title: "d = 2: 124 = 2 × 62",
          body:
            "2 divides 124: `124 ÷ 2 = 62`, so the pair is `(2, 62)` with difference `62 - 2 = 60`. Since `60 < 123`, best becomes `[2, 62]`.\n\n125 is odd, so d = 2 skips it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "124", op: "÷", right: "2", result: "62", verdictText: "diff 60 < 123 → new best" },
            {
              kind: "hash",
              label: "best pair",
              entries: [{ key: "[2, 62]", value: "diff 60", state: "new" }],
            },
          ],
        },
        {
          title: "d = 4: 124 = 4 × 31",
          body:
            "4 divides 124: `124 ÷ 4 = 31`, pair `(4, 31)`, difference `31 - 4 = 27`. Better again, so best becomes `[4, 31]`.\n\nNotice the pair is tightening as d climbs toward √124 ≈ 11.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "124", op: "÷", right: "4", result: "31", verdictText: "diff 27 < 60 → new best" },
            {
              kind: "hash",
              label: "best pair",
              entries: [
                { key: "[2, 62]", value: "diff 60", state: "muted" },
                { key: "[4, 31]", value: "diff 27", state: "new" },
              ],
            },
          ],
        },
        {
          title: "d = 5: 125 = 5 × 25",
          body:
            "5 divides 125: `125 ÷ 5 = 25`, pair `(5, 25)`, difference `25 - 5 = 20` - the best so far.\n\nThis is the pair the example returns, but the loop has no idea yet: it must keep scanning.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "125", op: "÷", right: "5", result: "25", verdictText: "diff 20 < 27 → new best" },
            {
              kind: "hash",
              label: "best pair",
              entries: [
                { key: "[2, 62]", value: "diff 60", state: "muted" },
                { key: "[4, 31]", value: "diff 27", state: "muted" },
                { key: "[5, 25]", value: "diff 20", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The rest only repeats pairs",
          body:
            "At `d = 25` we get `(25, 5)` - the same pair reversed, same difference. At `d = 31`, `(31, 4)`. At `d = 125`, `(125, 1)`. None of them can beat 20.\n\nThe brute force grinds through all 125 values anyway, because it never uses the fact that a divisor above √n is just the mirror of one below it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "125", op: "÷", right: "125", result: "1", verdictText: "pair (125, 1) · diff 124 - already seen as (1, 125)" },
            {
              kind: "hash",
              label: "best pair",
              entries: [{ key: "[5, 25]", value: "diff 20", state: "found" }],
            },
          ],
        },
        {
          title: "Return [5, 25]",
          body:
            "After d = 125 the loop ends and the smallest difference ever seen was 20, from `125 = 5 × 25`.\n\nCorrect, but O(num) checks - the next approaches cut that down.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "[5, 25]", sub: "125 = 5 × 25 · diff 20" }],
        },
      ],
    },
    {
      id: "sqrt-scan",
      name: "Scan to the square root",
      tagline: "Only d up to √(num+2) can be the small half of a pair - check just those.",
      time: "O(√n)",
      space: "O(1)",
      pseudocode: [
        "best, best_diff = (1, num+1), num",
        "for d from 1 to isqrt(num+2):",
        "    for n in (num+1, num+2):",
        "        if n % d == 0 and n//d - d < best_diff:",
        "            best, best_diff = (d, n//d), n//d - d",
        "return best",
      ],
      code: `from math import isqrt

def closest_divisors(num):
    best, best_diff = [1, num + 1], num
    for d in range(1, isqrt(num + 2) + 1):
        for n in (num + 1, num + 2):
            if n % d == 0 and n // d - d < best_diff:
                best, best_diff = [d, n // d], n // d - d
    return best`,
      steps: [
        {
          title: "11 is far enough",
          body:
            "In a pair `d × e` with `d ≤ e`, the smaller factor satisfies `d ≤ √(d·e) ≤ √125 ≈ 11.18`. So every pair of 124 or 125 has its small half at most 11.\n\n`isqrt(125) = 11` - scanning d = 1..11 already visits every distinct pair. Same bookkeeping as before, 11 iterations instead of 125.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "11", op: "×", right: "11", result: "121", verdictText: "121 ≤ 125 · d never needs to pass 11" },
            {
              kind: "vars",
              items: [
                { name: "limit", value: "isqrt(125) = 11" },
                { name: "checks", value: "11 × 2" },
              ],
            },
          ],
        },
        {
          title: "d = 1: no gain",
          body:
            "`124 ÷ 1 = 124` → difference 123, not smaller than the starting best 123. `125 ÷ 1 = 125` → difference 124.\n\nNo update.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [{ kind: "calc", left: "124", op: "÷", right: "1", result: "124", verdictText: "diff 123 - no gain" }],
        },
        {
          title: "d = 2 → best [2, 62]",
          body:
            "`124 ÷ 2 = 62`, difference 60. That beats 123, so best becomes `[2, 62]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "124", op: "÷", right: "2", result: "62", verdictText: "diff 60 < 123 → new best" },
            { kind: "hash", label: "best pair", entries: [{ key: "[2, 62]", value: "diff 60", state: "new" }] },
          ],
        },
        {
          title: "d = 4 → best [4, 31]",
          body:
            "`124 ÷ 4 = 31`, difference 27 - smaller again.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "124", op: "÷", right: "4", result: "31", verdictText: "diff 27 < 60 → new best" },
            {
              kind: "hash",
              label: "best pair",
              entries: [
                { key: "[2, 62]", value: "diff 60", state: "muted" },
                { key: "[4, 31]", value: "diff 27", state: "new" },
              ],
            },
          ],
        },
        {
          title: "d = 5 → best [5, 25]",
          body:
            "`125 ÷ 5 = 25`, difference 20 - the winner.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "125", op: "÷", right: "5", result: "25", verdictText: "diff 20 < 27 → new best" },
            {
              kind: "hash",
              label: "best pair",
              entries: [
                { key: "[2, 62]", value: "diff 60", state: "muted" },
                { key: "[4, 31]", value: "diff 27", state: "muted" },
                { key: "[5, 25]", value: "diff 20", state: "new" },
              ],
            },
          ],
        },
        {
          title: "d = 6..11: nothing left",
          body:
            "No value from 6 to 11 divides 124 or 125 (`124 mod 11 = 3`, `125 mod 11 = 4`, and the others miss too). The loop ends.\n\nWe checked both numbers at every d - but we still wasted the tail of the range.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "d checked",
              values: [6, 7, 8, 9, 10, 11],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out" },
              caption: "no divisors of 124 or 125 in this range",
            },
          ],
        },
        {
          title: "Return [5, 25]",
          body: "The best pair found within the square-root range is the true answer.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "[5, 25]", sub: "O(√n) time" }],
        },
      ],
    },
    {
      id: "sqrt-down",
      name: "Scan down from the root",
      tagline: "Walk d down from √n - the first divisor you hit is already the closest pair. Stop immediately.",
      time: "O(√n)",
      space: "O(1)",
      pseudocode: [
        "def closest_pair(n):",
        "    for d from isqrt(n) down to 1:",
        "        if n % d == 0: return (d, n // d)",
        "a = closest_pair(num + 1)",
        "b = closest_pair(num + 2)",
        "return min(a, b, by difference)",
      ],
      code: `from math import isqrt

def closest_pair(n):
    for d in range(isqrt(n), 0, -1):
        if n % d == 0:
            return [d, n // d]
def closest_divisors(num):
    a = closest_pair(num + 1)
    b = closest_pair(num + 2)
    return min(a, b, key=lambda p: p[1] - p[0])`,
      steps: [
        {
          title: "Start at the square root of 124",
          body:
            "For a fixed n, the pair closest to √n has the smallest difference - so scan d downward from `isqrt(n)` and stop at the first divisor.\n\nFor 124, `isqrt(124) = 11`. Check 11 down: `124 mod 11 = 3`, then remainders 4, 7, 4, 5, 4, 4 for 10..5 - none divide.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "n = 124 · d from 11 down",
              values: [11, 10, 9, 8, 7, 6, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out" },
              caption: "remainders: 3, 4, 7, 4, 5, 4, 4 - all miss",
            },
          ],
        },
        {
          title: "d = 4 divides 124",
          body:
            "`124 ÷ 4 = 31` is exact, so `a = [4, 31]` and the scan stops right there - 7 values checked instead of 124.\n\nAnything below 4 would give a pair further from √124, so skipping it is safe.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "124", op: "÷", right: "4", result: "31", verdictText: "first hit from the top → closest pair" },
            { kind: "vars", items: [{ name: "a", value: "[4, 31]" }, { name: "a diff", value: "27" }] },
          ],
        },
        {
          title: "Now 125, from 11 down",
          body:
            "`isqrt(125) = 11`. `125 mod 11 = 4`, then remainders 5, 8, 5, 6, 5 for 10..6 - no divisor yet.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "n = 125 · d from 11 down",
              values: [11, 10, 9, 8, 7, 6],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out" },
              caption: "remainders: 4, 5, 8, 5, 6, 5 - all miss",
            },
          ],
        },
        {
          title: "d = 5 divides 125",
          body:
            "`125 ÷ 5 = 25` is exact → `b = [5, 25]` with difference 20.\n\nBoth candidates are now known: `a` with diff 27, `b` with diff 20.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "125", op: "÷", right: "5", result: "25", verdictText: "first hit → closest pair for 125" },
            { kind: "vars", items: [{ name: "a", value: "[4, 31]" }, { name: "b", value: "[5, 25]" }, { name: "b diff", value: "20" }] },
          ],
        },
        {
          title: "Compare the two differences",
          body:
            "`27 > 20`, so `min` picks b. The comparison is the only decision the code makes - everything else was just the first-hit scan.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "27", op: ">", right: "20", result: "True", verdictText: "b is closer → return b" },
          ],
        },
        {
          title: "Return [5, 25]",
          body:
            "Two downward scans, each stopping at its first divisor: the optimal approach for this problem.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "[5, 25]", sub: "125 = 5 × 25 · diff 20 · O(√n) with early exit" }],
        },
      ],
    },
  ],
};
