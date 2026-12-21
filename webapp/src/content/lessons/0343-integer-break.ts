import type { Lesson } from "../../lib/types";

export const integerBreak: Lesson = {
  question: 343,
  statement:
    "Given an integer `n`, break it into the sum of `k >= 2` positive integers and return the maximum product of those integers.",
  example: {
    input: "n = 10",
    output: "36",
    explanation: "10 = 3 + 3 + 2 + 2 and 3 · 3 · 2 · 2 = 36 (3 + 3 + 4 gives the same product).",
  },
  tags: ["Math", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute-force recursion",
      tagline:
        "Try the first piece k, recurse on the rest, and keep the best product - with no memory of past results.",
      time: "O(2ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "best(x):                     # x may stay whole",
        "    if x == 1: return 1",
        "    top = x",
        "    for k in 1..x-1:",
        "        top = max(top, k * best(x - k))",
        "    return top",
        "answer = 0",
        "for k in 1..n-1:",
        "    answer = max(answer, k * best(n - k))",
        "return answer",
      ],
      code: `def integer_break(n):
    def best(x):
        if x == 1:
            return 1
        top = x
        for k in range(1, x):
            top = max(top, k * best(x - k))
        return top
    answer = 0
    for k in range(1, n):
        answer = max(answer, k * best(n - k))
    return answer`,
      steps: [
        {
          title: "Outer loop: first cut k = 1",
          body:
            "The outer loop must cut n at least once: pick the first piece `k`, then the rest `n - k = 9` is solved by `best()`.\n\n`best(x)` answers an easier question - the best product from parts summing to x, where x may also stay in one piece.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "x=9", state: "active" },
                { name: "integer_break", args: "n=10", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "10" },
                { name: "k", value: "1" },
                { name: "answer", value: "0" },
              ],
            },
          ],
        },
        {
          title: "best(9): keeping 9 whole is an option",
          body:
            "`top = x` records the choice of not cutting any further: 9 alone. Every cut is compared against it.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "x=9", state: "active" },
                { name: "integer_break", args: "n=10", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "9" },
                { name: "top", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "best(9) cuts k = 1 → best(8)",
          body:
            "The first cut is `k = 1`: the candidate is `1 * best(8)`, so the helper calls itself on 8 before it can compare anything.\n\nEach call becomes a frame waiting for the one above it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "x=8", state: "active" },
                { name: "best", args: "x=9", state: "waiting" },
                { name: "integer_break", args: "n=10", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "9" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Base case: best(1) = 1",
          body:
            "Every level also starts at `k = 1`, so best(8) calls best(7), which calls best(6)... all the way down. At `x = 1` there is nothing left to cut: the helper returns 1 and the value travels back up to best(2).\n\nNothing has been multiplied yet - the stack just grew.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack (top frames)",
              frames: [
                { name: "best", args: "x=1 → return 1", state: "returning" },
                { name: "best", args: "x=2", state: "waiting" },
                { name: "best", args: "x=3", state: "waiting" },
                { name: "best", args: "x=4", state: "waiting" },
                { name: "best", args: "… up to x=9", state: "waiting" },
                { name: "integer_break", args: "n=10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Small values settle: best(2) = 2, best(3) = 3",
          body:
            "In best(2) the only cut gives `1 * best(1) = 1 * 1 = 1` - smaller than keeping 2 whole, so best(2) stays 2.\n\nIn best(3): `1 * best(2) = 2` and `2 * best(1) = 2`, both below 3, so best(3) = 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "1 < 2 → top stays 2",
            },
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < 3 → top stays 3",
            },
            {
              kind: "vars",
              items: [
                { name: "best(2)", value: "2" },
                { name: "best(3)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "best(4) = max(4, 2 × best(2)) = 4",
          body:
            "A few frames up, best(4) reaches `k = 2`: `2 * best(2) = 2 * 2 = 4` - exactly tying the whole number 4.\n\nThat is 4 = 2 + 2, the best way to write 4.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "ties 4 → best(4) = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "top", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best(6) = 3 × best(3) = 9",
          body:
            "Further up: in best(6), the cut `k = 3` gives `3 * best(3) = 3 * 3 = 9`, beating 6 itself and every other cut.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "3",
              result: "9",
              verdict: "match",
              verdictText: "9 > 6 → best(6) = 9",
            },
            {
              kind: "vars",
              items: [{ name: "best(6) = 3 + 3", value: "9", state: "found" }],
            },
          ],
        },
        {
          title: "best(9) = 3 × best(6) = 27",
          body:
            "Back near the top, best(9) tries `k = 3`: `3 * best(6) = 3 * 9 = 27`. That beats 9 whole and every other cut, so best(9) = 27.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "×",
              right: "9",
              result: "27",
              verdict: "match",
              verdictText: "27 > 9 → best(9) = 27",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best", args: "x=9 → return 27", state: "returning" },
                { name: "integer_break", args: "n=10", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "k = 2 recomputes best(8) = 2 × 9 = 18",
          body:
            "The outer loop moves to `k = 2` and calls best(8) - a value that was already computed inside best(9) and then thrown away.\n\nRecomputing it: `2 * best(6) = 2 * 9 = 18`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "9",
              result: "18",
              verdict: "match",
              verdictText: "best(8) = 18, computed again",
            },
            {
              kind: "vars",
              items: [
                { name: "best(8) earlier", value: "18", state: "muted" },
                { name: "best(8) now", value: "18", state: "new" },
              ],
            },
          ],
        },
        {
          title: "k = 2 gives 2 × 18 = 36",
          body:
            "With best(8) = 18 the outer candidate is `2 * 18 = 36` - better than the 27 from `k = 1`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "×",
              right: "18",
              result: "36",
              verdict: "match",
              verdictText: "36 > 27 → answer = 36",
            },
            {
              kind: "vars",
              items: [
                { name: "answer", value: "36", state: "found" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return the best: 36",
          body:
            "The outer loop keeps going - k = 3 gives `3 * 12 = 36` and k = 4 gives `4 * 9 = 36` - but nothing beats 36, so the function returns it.\n\nCorrect, but exponential: the same best(8) is recomputed many times. The next approach stores those results.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "12", result: "36" },
            { kind: "calc", left: "4", op: "×", right: "9", result: "36" },
            {
              kind: "answer",
              label: "return",
              value: "36",
              sub: "exponential work, correct answer",
            },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline:
        "Store the best product for every smaller sum and reuse it - each cell only looks at cells before it.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "if n == 2: return 1",
        "dp = [0] * (n + 1)",
        "dp[1], dp[2], dp[3] = 1, 1, 2",
        "for i in 4..n:",
        "    for j in 1..i-1:",
        "        dp[i] = max(dp[i], j * max(i - j, dp[i - j]))",
        "return dp[n]",
      ],
      code: `def integer_break(n):
    if n == 2:
        return 1
    dp = [0] * (n + 1)
    dp[1], dp[2], dp[3] = 1, 1, 2
    for i in range(4, n + 1):
        for j in range(1, i):
            dp[i] = max(dp[i], j * max(i - j, dp[i - j]))
    return dp[n]`,
      steps: [
        {
          title: "Seed the table",
          body:
            "`dp[i]` will hold the best product for a sum of i using at least two parts. The small values are seeds: `dp[2] = 1` (2 = 1+1) and `dp[3] = 2` (3 = 1+2); `dp[1] = 1` is just a helper base.\n\n`n = 2` is special-cased because 1+1 is its only split.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "dp",
              values: [0, 1, 1, 2, 0, 0, 0, 0, 0, 0, 0],
              states: { 1: "found", 2: "found", 3: "found" },
              caption: "dp[0..10] left to right",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "10" },
                { name: "dp[2]", value: "1" },
                { name: "dp[3]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 4, j = 1: 1 × max(3, dp[3]) = 3",
          body:
            "For each i, cut off `j` from 1 to i-1. The rest `i - j` can stay whole (3) or be split further (`dp[3] = 2`) - take the larger: `max(3, 2) = 3`.\n\nSo this cut is worth `1 × 3 = 3`, and dp[4] starts at 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "j", value: "1" },
                { name: "i - j", value: "3" },
                { name: "dp[3]", value: "2" },
                { name: "max", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
          ],
        },
        {
          title: "i = 4, j = 2: 2 × 2 = 4 → dp[4] = 4",
          body:
            "j = 2: the rest is 2 and `max(2, dp[2]) = max(2, 1) = 2`. The candidate `2 × 2 = 4` beats 3, so dp[4] becomes 4.\n\nIndeed 4 = 2 + 2 is the best split of 4.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "2", result: "4", verdict: "match", verdictText: "4 > 3 → dp[4] = 4" },
            {
              kind: "bars",
              label: "dp",
              values: [0, 1, 1, 2, 4, 0, 0, 0, 0, 0, 0],
              states: { 4: "found" },
              caption: "dp[4] is now 4",
            },
          ],
        },
        {
          title: "i = 5: dp[5] = 6",
          body:
            "i = 5 tries j = 1..4. The best cuts: j = 2 gives `2 × max(3, dp[3]) = 2 × 3 = 6`, and j = 3 gives `3 × max(2, dp[2]) = 3 × 2 = 6`. So dp[5] = 6.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            { kind: "calc", left: "3", op: "×", right: "2", result: "6" },
            {
              kind: "bars",
              label: "dp",
              values: [0, 1, 1, 2, 4, 6, 0, 0, 0, 0, 0],
              states: { 5: "found" },
              caption: "dp[5] = 6",
            },
          ],
        },
        {
          title: "i = 6: dp[6] = 9",
          body:
            "The winner is j = 3 - the rest 3 can stay whole, so `3 × 3 = 9`. dp[6] = 9.\n\nA pattern is emerging: for i ≥ 4 the best cut keeps producing 3s.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdict: "match", verdictText: "best cut for i = 6" },
            {
              kind: "bars",
              label: "dp",
              values: [0, 1, 1, 2, 4, 6, 9, 0, 0, 0, 0],
              states: { 6: "found" },
              caption: "dp[6] = 9",
            },
          ],
        },
        {
          title: "i = 7: dp[7] = 12",
          body:
            "j = 3: `3 × max(4, dp[4]) = 3 × 4 = 12`. No other cut beats it, so dp[7] = 12.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "4", result: "12", verdict: "match", verdictText: "best cut for i = 7" },
            {
              kind: "bars",
              label: "dp",
              values: [0, 1, 1, 2, 4, 6, 9, 12, 0, 0, 0],
              states: { 7: "found" },
              caption: "dp[7] = 12",
            },
          ],
        },
        {
          title: "i = 8: dp[8] = 18",
          body:
            "The cut j = 2 gives `2 × max(6, dp[6]) = 2 × 9 = 18` - the new best. dp[8] = 18.\n\nThe table is built bottom-up: every dp value only uses strictly smaller ones.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "9", result: "18", verdict: "match", verdictText: "best cut for i = 8" },
            {
              kind: "bars",
              label: "dp",
              values: [0, 1, 1, 2, 4, 6, 9, 12, 18, 0, 0],
              states: { 8: "found" },
              caption: "dp[8] = 18",
            },
          ],
        },
        {
          title: "i = 9: dp[9] = 27",
          body:
            "j = 3: `3 × max(6, dp[6]) = 3 × 9 = 27`. Nine is best written as 3 + 3 + 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "9", result: "27", verdict: "match", verdictText: "best cut for i = 9" },
            {
              kind: "bars",
              label: "dp",
              values: [0, 1, 1, 2, 4, 6, 9, 12, 18, 27, 0],
              states: { 9: "found" },
              caption: "dp[9] = 27",
            },
          ],
        },
        {
          title: "i = 10, j = 2: 2 × max(8, dp[8]) = 36",
          body:
            "Now the target. j = 2: the rest 8 is better split (`dp[8] = 18`) than whole, so `2 × 18 = 36`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i - j", value: "8" },
                { name: "dp[8]", value: "18" },
                { name: "max", value: "18", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "18", result: "36" },
          ],
        },
        {
          title: "j = 3 and j = 4 also give 36",
          body:
            "j = 3: `3 × max(7, dp[7]) = 3 × 12 = 36`. j = 4: `4 × max(6, dp[6]) = 4 × 9 = 36`. Three cuts tie - the maximum is stable.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "12", result: "36" },
            { kind: "calc", left: "4", op: "×", right: "9", result: "36" },
          ],
        },
        {
          title: "Return dp[10] = 36",
          body:
            "The table is complete: dp[10] = 36. Every cell scans O(n) cuts, so the DP is O(n²) - exponentially better than the bare recursion.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "dp (final)",
              values: [0, 1, 1, 2, 4, 6, 9, 12, 18, 27, 36],
              states: { 10: "found" },
              caption: "dp[10] = 36",
            },
            {
              kind: "answer",
              label: "return",
              value: "36",
              sub: "O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "math-threes",
      name: "Math: as many 3s as possible",
      tagline:
        "Splitting into 3s is optimal - any bigger part grows when cut, and three 2s are worse than two 3s. Only the remainder needs care.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "if n < 4: return n - 1",
        "if n % 3 == 0:",
        "    return 3 ** (n // 3)",
        "if n % 3 == 2:",
        "    return 3 ** (n // 3) * 2",
        "return 3 ** (n // 3 - 1) * 4",
      ],
      code: `def integer_break(n):
    if n < 4:
        return n - 1
    if n % 3 == 0:
        return 3 ** (n // 3)
    if n % 3 == 2:
        return 3 ** (n // 3) * 2
    return 3 ** (n // 3 - 1) * 4`,
      steps: [
        {
          title: "n = 10 is past the small case",
          body:
            "For n = 2 or 3 the only legal split is 1+1 or 1+2, so the answer is n - 1: 1 and 2.\n\n`10 < 4` is False, so we continue.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "10" },
                { name: "n < 4", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "10 % 3 = 1 → not a multiple of 3",
          body:
            "Compute the remainder once: `10 = 3 · 3 + 1`, so `10 % 3 = 1`. It is not 0, so the all-3s branch does not fire.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "10",
              op: "%",
              right: "3",
              result: "1",
              verdictText: "1 ≠ 0 → skip this branch",
            },
          ],
        },
        {
          title: "10 % 3 = 2? No - same remainder 1",
          body:
            "The next condition asks the same remainder against 2 - and 1 is not 2. Only the last branch is left.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "10",
              op: "%",
              right: "3",
              result: "1",
              verdictText: "1 ≠ 2 → skip this branch",
            },
          ],
        },
        {
          title: "Remainder 1 → use one 4: 3² × 4 = 36",
          body:
            "The only remainder left is 1. A leftover 1 is a useless factor, so trade one 3 for 2 + 2: 3 + 1 and 2 + 2 both sum to 4, but `2 · 2 = 4` beats `3 · 1 = 3`.\n\nSo use q - 1 threes plus one 4, with q = 10 // 3 = 3: `3² · 4 = 9 · 4 = 36`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "q = 10 // 3", value: "3" }] },
            { kind: "calc", left: "3", op: "**", right: "2", result: "9" },
            { kind: "calc", left: "9", op: "×", right: "4", result: "36" },
          ],
        },
        {
          title: "Why 3s: 5 → 3 + 2 and 2+2+2 → 3+3",
          body:
            "Any part ≥ 5 is better split: `3 · (x - 3) >= x` for x ≥ 5, so 5 becomes 3 + 2 with product 6. And three 2s are better as two 3s: 2·2·2 = 8 < 9 = 3·3.\n\nSo an optimal product uses only 3s and at most two 2s - or one 4, which is the same two 2s.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "2", result: "6", verdict: "match", verdictText: "6 > 5 → split 5" },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9", verdictText: "9 > 8 = 2·2·2" },
          ],
        },
        {
          title: "The naive 3s leave a 1: 27 < 36",
          body:
            "If you just take as many 3s as fit, 10 = 3+3+3+1 and the product is 27 - the leftover 1 wastes a whole 3. Trading 3+1 for 2+2 gives 3+3+2+2 with product 36.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "3+3+3+1", value: "27", state: "muted" },
                { name: "3+3+2+2", value: "36", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "27",
              op: "<",
              right: "36",
              result: "True",
              verdict: "too-small",
              verdictText: "the leftover 1 loses",
            },
          ],
        },
        {
          title: "Return 36",
          body:
            "The function returns `3 ** (10 // 3 - 1) * 4 = 9 * 4 = 36`.\n\nOne division, one power and one multiplication - O(log n) for the power, O(1) space.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "36",
              sub: "36 = 3 · 3 · 2 · 2",
            },
          ],
        },
      ],
    },
  ],
};
