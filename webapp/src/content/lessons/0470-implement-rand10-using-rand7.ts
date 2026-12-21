import type { Lesson } from "../../lib/types";

const grid = [
  [1, 2, 3, 4, 5, 6, 7],
  [8, 9, 10, 11, 12, 13, 14],
  [15, 16, 17, 18, 19, 20, 21],
  [22, 23, 24, 25, 26, 27, 28],
  [29, 30, 31, 32, 33, 34, 35],
  [36, 37, 38, 39, 40, 41, 42],
  [43, 44, 45, 46, 47, 48, 49],
];

export const implementRand10: Lesson = {
  question: 470,
  statement:
    "`rand7()` returns a uniform integer in `[1, 7]`. Implement `rand10()` to return a uniform integer in `[1, 10]` using only `rand7()` - no other source of randomness.",
  example: {
    input: "rand7() = uniform in [1, 7]",
    output: "rand10() = uniform in [1, 10]",
    explanation:
      "There is no fixed answer to print: the judge calls rand10() many times and checks that each value 1..10 appears with probability 1/10.",
  },
  tags: ["Math", "Randomized", "Rejection Sampling"],
  approaches: [
    {
      id: "rejection-49",
      name: "Rejection sampling",
      tagline: "Two calls give 49 equally likely outcomes; keep the first 40 and fold them onto 1..10.",
      time: "O(1) expected",
      space: "O(1)",
      pseudocode: [
        "while True:",
        "    x = (rand7() - 1) * 7 + rand7()    # uniform 1..49",
        "    if x <= 40:                      # 40 is a multiple of 10",
        "        return (x - 1) % 10 + 1       # fold 1..40 onto 1..10",
      ],
      code: `def rand10():
    while True:
        x = (rand7() - 1) * 7 + rand7()
        if x <= 40:
            return (x - 1) % 10 + 1`,
      steps: [
        {
          title: "One call covers 7 of 10",
          body:
            "`rand7()` has only 7 outcomes but `rand10()` needs 10. Whatever mapping you try, at least three results would be unreachable - so one call can never be uniform.\n\nWe need more randomness per decision than a single call provides.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "results rand10 must reach",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 7: "out", 8: "out", 9: "out" },
              caption: "a single rand7() only lands on 1..7",
            },
          ],
        },
        {
          title: "Two calls → 49 outcomes",
          body:
            "Combine two calls as `x = (rand7() − 1) · 7 + rand7()`: the first call picks a row 0..6, the second a column 1..7. That is a 7 × 7 table of 49 values, each pair with probability `1/7 · 1/7 = 1/49`.\n\nExample: first call 5, second call 2 → `(5 − 1) · 7 + 2 = 30`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "x = (row − 1) · 7 + col",
              rows: grid,
              caption: "row = first rand7(), column = second rand7()",
            },
            {
              kind: "calc",
              label: "example: rand7() = 5, then 2",
              left: "(5 − 1) · 7",
              op: "+",
              right: "2",
              result: "30",
            },
          ],
        },
        {
          title: "Adding is not uniform",
          body:
            "`rand7() + rand7()` looks tempting, but the sum is triangular: the middle sum 8 appears in 7 pairs while 2 appears in only one. Modulo tricks (`sum % 10 + 1`) inherit that bias.\n\nThe 49-cell table above is flat instead - every value 1..49 appears exactly once - and rejection sampling keeps it flat.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "warn",
            title: "Bias hides easily",
            text: "A biased generator still returns values in 1..10 - it just returns some of them more often. Only the shape of the distribution reveals it.",
          },
          visual: [
            {
              kind: "bars",
              label: "ways to make each sum of two rand7()",
              values: [1, 2, 3, 4, 5, 6, 7, 6, 5, 4, 3, 2, 1],
              caption: "sums 2..14 - peaked in the middle, nothing like a flat line",
            },
          ],
        },
        {
          title: "Keep 1..40, drop the rest",
          body:
            "40 is the largest multiple of 10 inside 1..49. Keep exactly 1..40 and throw away 41..49.\n\nBecause all 49 cells were equally likely, the 40 survivors are equally likely too - and 40 = 4 × 10 splits evenly into 1..10.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "keep ≤ 40",
              rows: grid,
              states: {
                "5,5": "out",
                "5,6": "out",
                "6,0": "out",
                "6,1": "out",
                "6,2": "out",
                "6,3": "out",
                "6,4": "out",
                "6,5": "out",
                "6,6": "out",
              },
              caption: "9 rejected cells, 40 accepted",
            },
            {
              kind: "vars",
              items: [
                { name: "accepted", value: "40", state: "found" },
                { name: "rejected", value: "9", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The expected number of calls",
          body:
            "Each attempt is accepted with `p = 40/49 ≈ 0.816`, independently. The expected number of attempts is the geometric series `1 + q + q² + … = 1/(1 − q) = 1/p` with `q = 9/49`:\n\n`E[attempts] = 49/40 = 1.225`, and each attempt costs 2 calls → `E[rand7 calls] = 2.45`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "P(accept)",
              left: "40",
              op: "÷",
              right: "49",
              result: "0.816",
            },
            {
              kind: "calc",
              label: "E[attempts] = 1/p",
              left: "1",
              op: "÷",
              right: "0.816",
              result: "1.225",
            },
            {
              kind: "calc",
              label: "E[rand7 calls]",
              left: "2",
              op: "×",
              right: "1.225",
              result: "2.45",
            },
          ],
        },
        {
          title: "Fold 1..40 onto 1..10",
          body:
            "`(x − 1) % 10 + 1` sends 1..10 → 1..10, 11..20 → 1..10, and so on. Each result is produced by exactly 4 values of x - 7, 17, 27 and 37 all give 7 - so the result is uniform.\n\nExample: `x = 30 → (30 − 1) % 10 + 1 = 9 + 1 = 10`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "x = 1..20 → result",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
              states: { 0: "active", 10: "active" },
              caption: "x = 1 and x = 11 both give 1 · the cycle repeats 4 times",
            },
            {
              kind: "calc",
              label: "x = 30",
              left: "(30 − 1) % 10",
              op: "+",
              right: "1",
              result: "10",
            },
          ],
        },
        {
          title: "Retry until accepted",
          body:
            "Suppose the first attempt gives `x = 42` - inside the rejected tail, so the loop simply draws again. Second attempt: `x = 30`, accepted, returns 10.\n\nOn average only 1.225 attempts are needed, and the output stays uniform no matter how many retries happen.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "two attempts",
              rows: grid,
              states: { "5,6": "out", "4,1": "found" },
              caption: "x = 42 rejected → redraw → x = 30 accepted",
            },
            {
              kind: "answer",
              label: "return",
              value: "10",
              sub: "x = 30 → (30 − 1) % 10 + 1",
            },
          ],
        },
      ],
    },
    {
      id: "digit-cache",
      name: "Base-7 digit cache",
      tagline: "One huge uniform number in base 7 is a bucket of base-10 digits - peel them off instead of throwing randomness away.",
      time: "O(1) expected",
      space: "O(1)",
      pseudocode: [
        "cache = []",
        "def rand10():",
        "    while not cache:",
        "        curr, rang = 0, 7 ** 32",
        "        repeat 32 times:",
        "            curr = curr * 7 + (rand7() - 1)     # uniform in [0, 7^32)",
        "        while curr < rang // 10 * 10:            # largest multiple of 10",
        "            cache.append(curr % 10 + 1)",
        "            curr //= 10",
        "            rang //= 10",
        "    return cache.pop()",
      ],
      code: `cache = []

def rand10():
    while not cache:
        curr, rang = 0, 7 ** 32
        for _ in range(32):
            curr = curr * 7 + (rand7() - 1)
        while curr < rang // 10 * 10:
            cache.append(curr % 10 + 1)
            curr //= 10
            rang //= 10
    return cache.pop()`,
      steps: [
        {
          title: "Reuse the whole draw",
          body:
            "Plain rejection discards 9 of every 49 draws - almost 18% of all randomness. A base-7 number with 32 digits is uniform over `[0, 7^32)`, a range with about 27 decimal digits: plenty of entropy for roughly 27 rand10 results.\n\nIf we peel decimal digits off that number carefully, one batch of 32 calls serves many results.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "range", value: "7^32 ≈ 1.1 × 10^27" },
                { name: "decimal digits", value: "≈ 27" },
                { name: "results per batch", value: "≈ 27", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Build a base-7 bucket",
          body:
            "`rand7() − 1` is a digit 0..6. Reading 32 of them as `curr = curr · 7 + digit` hits every integer in `[0, 7^32)` exactly once - a perfectly uniform bucket.\n\nSmall example with digits 1, 0, 3: `((1) · 7 + 0) · 7 + 3 = 52` out of `7³ = 343` equally likely values.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits (rand7 − 1)",
              values: [1, 0, 3],
              caption: "3 digits → 343 equally likely values",
            },
            {
              kind: "calc",
              left: "(1 · 7 + 0) · 7",
              op: "+",
              right: "3",
              result: "52",
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "52" },
                { name: "rang", value: "343" },
              ],
            },
          ],
        },
        {
          title: "Peel only when it is safe",
          body:
            "`rang // 10 * 10` is the largest multiple of 10 that fits in `rang`. While `curr` is below it, `curr % 10` is uniform over 0..9 - each digit appears exactly `rang // 10` times.\n\nHere `343 // 10 * 10 = 340`, and `52 < 340`, so peeling is safe.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "rang", value: "343" },
                { name: "threshold", value: "343 // 10 · 10 = 340" },
                { name: "curr", value: "52" },
                { name: "check", value: "52 < 340 → safe", state: "found" },
              ],
            },
          ],
        },
        {
          title: "First digit out: 3",
          body:
            "Peel one digit: `52 % 10 = 2`, so the result is `2 + 1 = 3`. Then shrink - `curr //= 10 → 5`, `rang //= 10 → 34` - and `curr` stays uniform in `[0, 34)`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "52 % 10",
              op: "+",
              right: "1",
              result: "3",
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "5" },
                { name: "rang", value: "34" },
                { name: "cache", value: "[3]" },
              ],
            },
          ],
        },
        {
          title: "Second digit out: 6",
          body:
            "New threshold: `34 // 10 * 10 = 30`, and `5 < 30` → safe again. `5 % 10 + 1 = 6`, then `curr = 0`, `rang = 3`.\n\nNow `3 // 10 * 10 = 0` and `0 < 0` is false - stop. One 343-value draw produced two results, 3 and 6.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "5 % 10",
              op: "+",
              right: "1",
              result: "6",
            },
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "3", value: "queued", state: "found" },
                { key: "6", value: "queued", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "0" },
                { name: "rang", value: "3" },
                { name: "threshold", value: "0" },
                { name: "check", value: "0 < 0 → stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Why the digits stay uniform",
          body:
            "Invariant: `curr` is uniform on `[0, rang)`. We peel only while `curr < (rang // 10) · 10`, a multiple of 10, so `curr % 10` is uniform and the leftover `curr // 10` is uniform on `[0, rang // 10)`. The invariant survives every peel - by induction every output is uniform.\n\nThe `+ 1` only shifts 0..9 to 1..10.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [{ name: "invariant", value: "curr ~ U[0, rang)" }],
            },
            {
              kind: "calc",
              label: "P(each digit)",
              left: "1",
              op: "÷",
              right: "10",
              result: "0.1",
            },
          ],
        },
        {
          title: "Cost per result",
          body:
            "A batch spends 32 calls and yields about `log₁₀(7^32) ≈ 27` results → `32 / 27 ≈ 1.19` calls each. The information-theoretic floor is `log 10 / log 7 ≈ 1.183` - no generator can beat it, and this scheme is within 1% of it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "this scheme",
              left: "32",
              op: "÷",
              right: "27",
              result: "1.19",
            },
            {
              kind: "calc",
              label: "theoretical floor",
              left: "log 10",
              op: "÷",
              right: "log 7",
              result: "1.183",
            },
            {
              kind: "answer",
              label: "returns",
              value: "uniform 1..10",
              sub: "≈ 1.19 rand7 calls per result",
            },
          ],
        },
      ],
    },
  ],
};
