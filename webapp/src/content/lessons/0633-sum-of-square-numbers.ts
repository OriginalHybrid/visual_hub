import type { Lesson } from "../../lib/types";

export const sumOfSquareNumbers: Lesson = {
  question: 633,
  statement:
    "Given a non-negative integer `c`, decide whether there are two integers `a` and `b` such that `a² + b² = c`. Both `a` and `b` may be zero, and the same value may be used twice.",
  example: {
    input: "c = 5",
    output: "true",
    explanation: "1² + 2² = 1 + 4 = 5.",
  },
  tags: ["Math", "Two Pointers", "Binary Search"],
  approaches: [
    {
      id: "all-pairs",
      name: "Brute force: every pair",
      tagline: "Try every a and every b up to √c and check the sum of squares.",
      time: "O(c)",
      space: "O(1)",
      pseudocode: [
        "limit = floor(sqrt(c))",
        "for a in 0..limit:",
        "    for b in 0..limit:",
        "        if a² + b² == c: return True",
        "return False",
      ],
      code: `import math

def judge_square_sum(c):
    limit = math.isqrt(c)
    for a in range(limit + 1):
        for b in range(limit + 1):
            if a * a + b * b == c:
                return True
    return False`,
      steps: [
        {
          title: "Neither a nor b can exceed √c",
          body:
            "If `a² + b² = c` then `a² ≤ c`, so `a ≤ √c` - and the same holds for `b`. So both only need to run from 0 to `⌊√5⌋ = 2`.\n\nThe grid shows every candidate sum `a² + b²` in advance: cell (a, b) holds the value the check would compute. 9 pairs in total.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "a² + b² for a, b in 0..2",
              rows: [
                [0, 1, 4],
                [1, 2, 5],
                [4, 5, 8],
              ],
              caption: "cell (a, b) = a² + b² - only the 5s can match c = 5",
            },
            { kind: "vars", items: [{ name: "c", value: "5" }, { name: "limit", value: "⌊√5⌋ = 2" }, { name: "pairs", value: "3 × 3 = 9" }] },
          ],
        },
        {
          title: "a = 0: check b = 0, 1, 2",
          body:
            "With `a = 0` the sums are `0² + 0² = 0`, `0² + 1² = 1` and `0² + 2² = 4`.\n\nShown are the first and the last: none of 0, 1, 4 equals 5, so the whole row is rejected.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "a² + b²",
              rows: [
                [0, 1, 4],
                [1, 2, 5],
                [4, 5, 8],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out" },
            },
            { kind: "calc", left: "0²", op: "+", right: "0²", result: "0", verdictText: "0 ≠ 5" },
            { kind: "calc", left: "0²", op: "+", right: "2²", result: "4", verdictText: "4 ≠ 5 → next a" },
          ],
        },
        {
          title: "a = 1: check b = 0, 1",
          body:
            "Next row: `1² + 0² = 1` and `1² + 1² = 2`.\n\nStill below 5 - the inner loop moves on to `b = 2`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "a² + b²",
              rows: [
                [0, 1, 4],
                [1, 2, 5],
                [4, 5, 8],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out", "1,0": "out", "1,1": "out" },
            },
            { kind: "calc", left: "1²", op: "+", right: "0²", result: "1", verdictText: "1 ≠ 5" },
            { kind: "calc", left: "1²", op: "+", right: "1²", result: "2", verdictText: "2 ≠ 5" },
          ],
        },
        {
          title: "a = 1, b = 2: 1 + 4 = 5 → found",
          body:
            "Compute the last candidate of the row: `1² + 2² = 1 + 4 = 5`.\n\nIt equals `c`, so return `True` immediately - the remaining pairs never need to be checked.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "a² + b²",
              rows: [
                [0, 1, 4],
                [1, 2, 5],
                [4, 5, 8],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out", "1,0": "out", "1,1": "out", "1,2": "found" },
            },
            { kind: "calc", left: "1²", op: "+", right: "2²", result: "5", verdict: "match", verdictText: "equals c → return True" },
            { kind: "answer", label: "return", value: "true", sub: "1² + 2² = 5" },
          ],
        },
      ],
    },
    {
      id: "sqrt-check",
      name: "One loop + square check",
      tagline: "For each a, only the largest possible b = ⌊√(c − a²)⌋ can work - check exactly that one.",
      time: "O(√c · log c)",
      space: "O(1)",
      pseudocode: [
        "for a in 0..floor(sqrt(c)):",
        "    b = floor(sqrt(c - a²))    # the only b that can work",
        "    if a² + b² == c: return True",
        "return False",
      ],
      code: `import math

def judge_square_sum(c):
    for a in range(math.isqrt(c) + 1):
        b = math.isqrt(c - a * a)
        if a * a + b * b == c:
            return True
    return False`,
      steps: [
        {
          title: "Only the largest b per a matters",
          body:
            "For a fixed `a`, `b²` can be at most `c − a²`, so `b ≤ ⌊√(c − a²)⌋`. Call that maximum `b_max`.\n\nIf any b satisfies `a² + b² = c`, then `c − a²` is exactly `b²` - a perfect square - so `b_max` is precisely that b. Checking `b_max` alone decides the row: 3 checks instead of 9.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "the one cell checked per row",
              rows: [
                [0, 1, 4],
                [1, 2, 5],
                [4, 5, 8],
              ],
              states: { "0,2": "compare", "1,2": "compare", "2,1": "compare" },
              caption: "a = 0 → b = 2 · a = 1 → b = 2 · a = 2 → b = 1",
            },
          ],
        },
        {
          title: "a = 0: remaining 5 → b = 2",
          body:
            "First compute what is left for `b²`: `c − a² = 5 − 0 = 5`.\n\nThe largest square that fits is `2² = 4`, so `b = ⌊√5⌋ = 2`. That is the only b worth testing.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "c − a²", left: "5", op: "−", right: "0", result: "5" },
            {
              kind: "bars",
              label: "squares b²",
              values: [0, 1, 4, 9],
              states: { 2: "compare", 3: "out" },
              caption: "0, 1, 4 ≤ 5 · 9 is too big → b = 2",
            },
            { kind: "vars", items: [{ name: "a", value: "0" }, { name: "b", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Check 0² + 2² = 4 → miss",
          body:
            "`0² + 2² = 4`, and `4 ≠ 5`.\n\nBecause b was already the largest possible, no other b can reach 5 for this a - move on to `a = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0²", op: "+", right: "2²", result: "4", verdict: "too-small", verdictText: "4 < 5 → next a" },
            {
              kind: "matrix",
              label: "a² + b²",
              rows: [
                [0, 1, 4],
                [1, 2, 5],
                [4, 5, 8],
              ],
              states: { "0,2": "out", "1,2": "compare" },
            },
          ],
        },
        {
          title: "a = 1: remaining 4 → b = 2",
          body:
            "`c − a² = 5 − 1 = 4`.\n\n4 is itself a perfect square, so `b = ⌊√4⌋ = 2` - the remaining allowance is exactly `2²`, so the check should land on c.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "c − a²", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "bars",
              label: "squares b²",
              values: [0, 1, 4, 9],
              states: { 2: "found", 3: "out" },
              caption: "4 ≤ 4 < 9 → b = 2",
            },
            { kind: "vars", items: [{ name: "a", value: "1" }, { name: "b", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Check 1² + 2² = 5 → return True",
          body:
            "`1² + 2² = 1 + 4 = 5` equals `c`.\n\nReturn `True`. Each a costs one integer square root, so the loop is O(√c · log c) - already fast, but the next approach avoids the root entirely.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1²", op: "+", right: "2²", result: "5", verdict: "match", verdictText: "equals c → return True" },
            {
              kind: "matrix",
              label: "a² + b²",
              rows: [
                [0, 1, 4],
                [1, 2, 5],
                [4, 5, 8],
              ],
              states: { "0,2": "out", "1,2": "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "1² + 2² = 5" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Start with the smallest a and largest b, then squeeze: the sum tells you which pointer to move.",
      time: "O(√c)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, floor(sqrt(c))",
        "while lo <= hi:",
        "    total = lo² + hi²",
        "    if total == c: return True",
        "    if total < c: lo += 1",
        "    else: hi -= 1",
        "return False",
      ],
      code: `import math

def judge_square_sum(c):
    lo, hi = 0, math.isqrt(c)
    while lo <= hi:
        total = lo * lo + hi * hi
        if total == c:
            return True
        if total < c:
            lo += 1
        else:
            hi -= 1
    return False`,
      steps: [
        {
          title: "Pointers at the two extremes",
          body:
            "Keep the possible values of `a` and `b` in one sorted line `0..⌊√c⌋`. Start with `lo = 0` (smallest a) and `hi = 2` (largest b).\n\nThe sum `lo² + hi²` is the largest sum for this `lo` and the largest for this `hi` - that is exactly what makes the squeeze decisions safe.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candidates 0..⌊√5⌋",
              values: [0, 1, 2],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 2, tone: "mint" },
              ],
              caption: "lo and hi are the current a and b",
            },
            { kind: "vars", items: [{ name: "c", value: "5" }, { name: "hi start", value: "⌊√5⌋ = 2" }] },
          ],
        },
        {
          title: "Compute 0² + 2²",
          body:
            "First just compute the sum of squares at the pointers: `0² + 2² = 0 + 4 = 4`.\n\nNothing moves yet - the next step compares this with c.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [0, 1, 2],
              states: { 0: "active", 2: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0²", op: "+", right: "2²", result: "4" },
          ],
        },
        {
          title: "4 < 5 → lo must grow",
          body:
            "The sum 4 is too small. For this `lo`, `hi` is already the largest b allowed, so no b can ever make the sum bigger - `lo = 0` is dead and `lo` becomes 1.\n\nThe same logic mirrored: if the sum were too large, `hi` would shrink instead.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [0, 1, 2],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0²", op: "+", right: "2²", result: "4", verdict: "too-small", verdictText: "4 < 5 → lo += 1" },
          ],
        },
        {
          title: "Compute 1² + 2²",
          body:
            "With `lo = 1` and `hi = 2`: `1² + 2² = 1 + 4 = 5`.\n\nThis time the sum lands exactly on c.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [0, 1, 2],
              states: { 0: "out", 1: "active", 2: "active" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1²", op: "+", right: "2²", result: "5", verdict: "match", verdictText: "equals c" },
          ],
        },
        {
          title: "Return True",
          body:
            "`total == c`, so return `True`.\n\nEach step moves one pointer inward, so at most `2 · √c` sums are computed with plain integer arithmetic - no square root needed inside the loop.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: [0, 1, 2],
              states: { 0: "out", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(√c) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
