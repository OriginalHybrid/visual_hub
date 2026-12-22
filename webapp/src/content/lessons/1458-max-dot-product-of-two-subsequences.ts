import type { Lesson } from "../../lib/types";

export const maxDotProductOfTwoSubsequences: Lesson = {
  question: 1458,
  statement:
    "Given two integer arrays `nums1` and `nums2`, return the maximum dot product between a non-empty subsequence of `nums1` and a non-empty subsequence of `nums2`. A subsequence keeps the original order and may skip elements; the two chosen subsequences must have the same length.",
  example: {
    input: "nums1 = [2,1,-2,5], nums2 = [3,0,-6]",
    output: "18",
    explanation: "Take [2,-2] from nums1 and [3,-6] from nums2: 2·3 + (-2)·(-6) = 6 + 12 = 18.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "enumerate-all",
      name: "Enumerate all pairs",
      tagline: "List every subsequence of every length in both arrays and keep the best dot product.",
      time: "O(2^m · 2^n)",
      space: "O(min(m, n))",
      pseudocode: [
        "best = -infinity",
        "for k in 1 .. min(m, n):",
        "    for a in subsequences(nums1, k):",
        "        for b in subsequences(nums2, k):",
        "            best = max(best, dot(a, b))",
        "return best",
      ],
      code: `from itertools import combinations

def max_dot_product(nums1, nums2):
    best = float('-inf')
    for k in range(1, min(len(nums1), len(nums2)) + 1):
        for a in combinations(nums1, k):
            for b in combinations(nums2, k):
                best = max(best, sum(x * y for x, y in zip(a, b)))
    return best`,
      steps: [
        {
          title: "Every pair of subsequences",
          body:
            "A valid answer picks a subsequence `a` from `nums1` and a subsequence `b` from `nums2` with `len(a) == len(b)`, and scores them with `dot(a, b) = a0·b0 + a1·b1 + ...`. The most literal solution generates them all and keeps the maximum.\n\nFor `k = 1` there are 4·3 = 12 pairs, for `k = 2` 6·3 = 18 and for `k = 3` 4·1 = 4 - **34 pairs** in total. Start with `best = -infinity`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5] },
            { kind: "array", label: "nums2", values: [3, 0, -6] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "-inf" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "First pair: 2 · 3",
          body:
            "`k = 1` means single elements, so the dot product is just a multiplication. The first pair is `a = (2,)` and `b = (3,)`: `2 · 3 = 6` becomes the first candidate.\n\n`best` jumps from `-inf` to 6.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 0: "active" } },
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 0: "active" } },
            { kind: "calc", left: "2", op: "·", right: "3", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6", state: "new" }] },
          ],
        },
        {
          title: "2 against its other partners",
          body:
            "Keep `a = (2,)` and move `b` on: against `0` the product is `0`, against `-6` it is `-12`. Neither beats 6, so `best` stays 6.\n\nOnly a pair that beats the current best changes anything.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 0: "active" } },
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 0: "visited", 1: "compare", 2: "compare" } },
            {
              kind: "calc",
              left: "2",
              op: "·",
              right: "(-6)",
              result: "-12",
              verdict: "too-small",
              verdictText: "-12 < best 6",
            },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "1 · 3 = 3 → still below",
          body:
            "Next `a = (1,)`: its best partner is `3`, giving `1 · 3 = 3`. Still below the best 6.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 0: "compare" } },
            {
              kind: "calc",
              left: "1",
              op: "·",
              right: "3",
              result: "3",
              verdict: "too-small",
              verdictText: "3 < best 6",
            },
          ],
        },
        {
          title: "(-2) · (-6) = 12 → new best",
          body:
            "Now `a = (-2,)`: paired with `-6` the product is `(-2) · (-6) = 12`. Two negatives multiply to a positive, and 12 beats 6.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 1: "visited", 2: "active" } },
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 2: "compare" } },
            {
              kind: "calc",
              left: "(-2)",
              op: "·",
              right: "(-6)",
              result: "12",
              verdict: "match",
              verdictText: "12 > best 6 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "12", state: "new" }] },
          ],
        },
        {
          title: "5 · 3 = 15 → new best",
          body:
            "Last single element `a = (5,)`: the best partner is `3`, so `5 · 3 = 15`. Length 1 is exhausted with `best = 15`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 2: "visited", 3: "active" } },
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 0: "compare" } },
            {
              kind: "calc",
              left: "5",
              op: "·",
              right: "3",
              result: "15",
              verdict: "match",
              verdictText: "15 > best 12 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "15", state: "new" }, { name: "k", value: "1 done" }] },
          ],
        },
        {
          title: "k = 2: [2,-2] · [3,-6]",
          body:
            "Now subsequences of length 2. For `a = (2, -2)` and `b = (3, -6)`: `2·3 + (-2)·(-6) = 6 + 12 = 18`.\n\nThat beats 15 - the two negatives are worth more together than any single pair.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 0: "active", 1: "out", 2: "active", 3: "out" } },
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 0: "active", 1: "out", 2: "active" } },
            {
              kind: "calc",
              left: "2·3",
              op: "+",
              right: "(-2)·(-6)",
              result: "18",
              verdict: "match",
              verdictText: "18 > best 15 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "18", state: "new" }] },
          ],
        },
        {
          title: "k = 3: nothing beats 18",
          body:
            "The last length is `k = 3`: `[2,1,-2] · [3,0,-6] = 6 + 0 + 12 = 18`, a tie. Every other triple is smaller.\n\nAll 34 pairs have now been checked and `best` stays 18.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 0: "active", 1: "active", 2: "active", 3: "out" } },
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 0: "active", 1: "active", 2: "active" } },
            {
              kind: "calc",
              left: "2·3 + 1·0",
              op: "+",
              right: "(-2)·(-6)",
              result: "18",
              verdict: "match",
              verdictText: "ties best 18",
            },
            { kind: "vars", items: [{ name: "best", value: "18" }, { name: "pairs checked", value: "34" }] },
          ],
        },
        {
          title: "Return 18",
          body:
            "`best` holds the maximum over every pair of equal-length non-empty subsequences, so the function returns 18.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "18", sub: "[2,-2] · [3,-6] = 6 + 12" }],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP over prefixes",
      tagline: "dp[i][j] = the best dot product using only nums1[:i+1] and nums2[:j+1].",
      time: "O(m · n)",
      space: "O(m · n)",
      pseudocode: [
        "m, n = len(nums1), len(nums2)",
        "dp = m × n table",
        "for i in 0 .. m-1:",
        "    for j in 0 .. n-1:",
        "        pair = nums1[i] * nums2[j]",
        "        diag = dp[i-1][j-1] if i > 0 and j > 0 else 0",
        "        top = dp[i-1][j] if i > 0 else -infinity",
        "        left = dp[i][j-1] if j > 0 else -infinity",
        "        dp[i][j] = max(pair + max(diag, 0), top, left)",
        "return dp[m-1][n-1]",
      ],
      code: `def max_dot_product(nums1, nums2):
    m, n = len(nums1), len(nums2)
    dp = [[0] * n for _ in range(m)]
    for i in range(m):
        for j in range(n):
            pair = nums1[i] * nums2[j]
            diag = dp[i - 1][j - 1] if i and j else 0
            top = dp[i - 1][j] if i else float('-inf')
            left = dp[i][j - 1] if j else float('-inf')
            dp[i][j] = max(pair + max(diag, 0), top, left)
    return dp[m - 1][n - 1]`,
      steps: [
        {
          title: "A table of prefix answers",
          body:
            "Define `dp[i][j]` as the best dot product using only `nums1[0..i]` and `nums2[0..j]` - both subsequences non-empty.\n\nA cell has exactly three sources: extend the **diagonal** with the pair `nums1[i]·nums2[j]`, or inherit from the **top** (skip `nums1[i]`) or the **left** (skip `nums2[j]`). Rows are `nums1`, columns are `nums2`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5] },
            { kind: "array", label: "nums2", values: [3, 0, -6] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              caption: "rows = nums1 · columns = nums2 · dp[3][2] will be the answer",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "4" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Seed dp[0][0] = 2 · 3",
          body:
            "At `(0, 0)` there is no diagonal, top or left, so the only candidate is the pair itself: `2 · 3 = 6`.\n\nThe `max(diag, 0)` means: either attach the pair to a previous subsequence, or start a fresh one with just this pair.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 0: "active" }, pointers: [{ name: "j", index: 0 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["6", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "calc", left: "max(2·3, -inf, -inf)", op: "=", right: "6", result: "6" },
          ],
        },
        {
          title: "Row 0: only the left neighbour",
          body:
            "`i = 0` disables the top and the diagonal, so a row-0 cell can only extend the cell to its left.\n\n`dp[0][1] = max(2·0, 6) = 6` and `dp[0][2] = max(2·(-6), 6) = 6`: one element of `nums1` paired with any prefix of `nums2` never beats the best product seen so far in the row.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 2: "active" }, pointers: [{ name: "j", index: 2 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["6", "6", "6"],
                ["·", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "0,1": "active", "0,2": "active", "0,0": "visited" },
            },
            { kind: "calc", left: "max(2·(-6), 6)", op: "=", right: "max(-12, 6)", result: "6" },
          ],
        },
        {
          title: "dp[1][0]: only the top neighbour",
          body:
            "`j = 0` mirrors it: no left and no diagonal, only the top. `dp[1][0] = max(1·3, top 6) = 6` - the pair `1·3 = 3` is smaller than the 6 above it.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["6", "6", "6"],
                ["6", "·", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "1,0": "active", "0,0": "compare" },
            },
            { kind: "calc", left: "max(1·3, 6)", op: "=", right: "max(3, 6)", result: "6" },
          ],
        },
        {
          title: "dp[1][1]: extend the diagonal",
          body:
            "Now all three neighbours exist. `pair = 1·0 = 0` and the diagonal `dp[0][0] = 6` is positive, so `take = 0 + 6 = 6`.\n\nTop and left are also 6, so the cell settles at 6.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 1: "active" }, pointers: [{ name: "j", index: 1 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["6", "6", "6"],
                ["6", "6", "·"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "1,1": "active", "0,0": "compare" },
            },
            { kind: "calc", left: "max(1·0 + 6, 6, 6)", op: "=", right: "max(6, 6, 6)", result: "6" },
          ],
        },
        {
          title: "dp[1][2]: diagonal gives 0, top wins",
          body:
            "`pair = 1·(-6) = -6`, diagonal 6 → `take = 0`. Top `dp[0][2] = 6` and left `dp[1][1] = 6` both beat it.\n\nRows 0 and 1 are now identical: `[6, 6, 6]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 2: "active" }, pointers: [{ name: "j", index: 2 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["6", "6", "6"],
                ["6", "6", "6"],
                ["·", "·", "·"],
                ["·", "·", "·"],
              ],
              states: { "1,2": "active", "0,1": "compare", "0,2": "compare", "1,1": "compare" },
            },
            { kind: "calc", left: "max(1·(-6) + 6, 6, 6)", op: "=", right: "max(0, 6, 6)", result: "6" },
          ],
        },
        {
          title: "Row 2, first two cells",
          body:
            "`dp[2][0] = max(-2·3, top 6) = max(-6, 6) = 6`.\n\nFor `dp[2][1]`: `pair = -2·0 = 0`, diagonal 6 → `take = 6`; top and left are 6 too, so it is 6 again.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 1: "active" }, pointers: [{ name: "j", index: 1 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["6", "6", "6"],
                ["6", "6", "6"],
                ["6", "6", "·"],
                ["·", "·", "·"],
              ],
              states: { "2,0": "active", "2,1": "active", "1,0": "compare", "1,1": "compare" },
            },
            { kind: "calc", left: "max(-2·0 + 6, 6, 6)", op: "=", right: "max(6, 6, 6)", result: "6" },
          ],
        },
        {
          title: "dp[2][2]: the diagonal pays off",
          body:
            "The interesting cell. `pair = (-2)·(-6) = 12` is positive, and the diagonal `dp[1][1] = 6` is positive too, so `take = 12 + 6 = 18`.\n\nTop and left are only 6, so `dp[2][2] = 18` - two negatives just became the best answer so far.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 2: "active" }, pointers: [{ name: "j", index: 2 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["6", "6", "6"],
                ["6", "6", "6"],
                ["6", "6", "18"],
                ["·", "·", "·"],
              ],
              states: { "2,2": "found", "1,1": "compare", "1,2": "muted", "2,1": "muted" },
            },
            { kind: "calc", left: "max((-2)·(-6) + 6, 6, 6)", op: "=", right: "max(18, 6, 6)", result: "18" },
          ],
        },
        {
          title: "dp[3][0] = 15",
          body:
            "Row 3 starts with `pair = 5·3 = 15`, which beats the top 6 outright: the cell becomes 15.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 3: "active" }, pointers: [{ name: "i", index: 3 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["6", "6", "6"],
                ["6", "6", "6"],
                ["6", "6", "18"],
                ["15", "·", "·"],
              ],
              states: { "3,0": "active", "2,0": "compare" },
            },
            { kind: "calc", left: "max(5·3, 6)", op: "=", right: "max(15, 6)", result: "15" },
          ],
        },
        {
          title: "dp[3][1] = 15",
          body:
            "`pair = 5·0 = 0`, diagonal 6 → `take = 6`. Top is 6 and left is 15, so the cell is 15.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 1: "active" }, pointers: [{ name: "j", index: 1 }] },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["6", "6", "6"],
                ["6", "6", "6"],
                ["6", "6", "18"],
                ["15", "15", "·"],
              ],
              states: { "3,1": "active", "2,1": "compare", "3,0": "compare" },
            },
            { kind: "calc", left: "max(5·0 + 6, 6, 15)", op: "=", right: "max(6, 6, 15)", result: "15" },
          ],
        },
        {
          title: "Last cell: 5·(-6) + 6 vs 18",
          body:
            "`pair = 5·(-6) = -30`, diagonal 6 → `take = -24`. Top `dp[2][2] = 18` and left `dp[3][1] = 15` both win.\n\n`dp[3][2] = 18` - the bottom-right cell holds the answer.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["6", "6", "6"],
                ["6", "6", "6"],
                ["6", "6", "18"],
                ["15", "15", "18"],
              ],
              states: { "3,2": "active", "2,2": "compare", "3,1": "compare" },
            },
            { kind: "calc", left: "max(5·(-6) + 6, 18, 15)", op: "=", right: "max(-24, 18, 15)", result: "18" },
          ],
        },
        {
          title: "Return dp[3][2]",
          body:
            "The table is full and the bottom-right cell is the answer: `dp[m-1][n-1] = dp[3][2] = 18`.\n\nEvery cell was computed once from three neighbours - `m·n = 12` cells with constant work each.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "18", sub: "dp[3][2] · O(m·n) time" }],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row (1D)",
      tagline: "Keep only the current row - the diagonal that gets overwritten is saved in prev.",
      time: "O(m · n)",
      space: "O(min(m, n))",
      pseudocode: [
        "if nums2 is longer: swap so nums2 is shorter",
        "dp = [0] * len(nums2)",
        "for i, x in enumerate(nums1):",
        "    prev = 0                  # dp[i-1][j-1]",
        "    for j, y in enumerate(nums2):",
        "        top = dp[j]           # dp[i-1][j], saved before overwrite",
        "        dp[j] = x * y",
        "        if i > 0 and j > 0:",
        "            dp[j] += max(prev, 0)   # extend the diagonal",
        "        if i > 0: dp[j] = max(dp[j], top)",
        "        if j > 0: dp[j] = max(dp[j], dp[j-1])",
        "        prev = top            # next column's diagonal",
        "return dp[-1]",
      ],
      code: `def max_dot_product(nums1, nums2):
    if len(nums1) < len(nums2):
        nums1, nums2 = nums2, nums1
    dp = [0] * len(nums2)
    for i in range(len(nums1)):
        prev = 0
        for j in range(len(nums2)):
            top = dp[j]
            dp[j] = nums1[i] * nums2[j]
            if i and j:
                dp[j] += max(prev, 0)
            if i:
                dp[j] = max(dp[j], top)
            if j:
                dp[j] = max(dp[j], dp[j - 1])
            prev = top
    return dp[-1]`,
      steps: [
        {
          title: "One row is enough",
          body:
            "Cell `(i, j)` needs three values: top `dp[i-1][j]`, left `dp[i][j-1]` and diagonal `dp[i-1][j-1]`. Processing row by row, a single row is enough - `dp[j]` still holds the top value until it is overwritten.\n\nTwo values are at risk: before writing `dp[j]` we save it as `top`, and the old `dp[j-1]` (the diagonal) is carried in `prev`. First swap so `nums2` is the shorter array.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5] },
            { kind: "array", label: "nums2", values: [3, 0, -6] },
            { kind: "array", label: "dp", values: [0, 0, 0], caption: "one row, reused for every i" },
            { kind: "vars", items: [{ name: "prev", value: "0" }] },
          ],
        },
        {
          title: "i = 0, j = 0: 2 · 3 = 6",
          body:
            "`top = dp[0] = 0` is saved, then `dp[0] = 2·3 = 6`. No `i > 0` or `j > 0` branch runs, and `prev` becomes the old top, 0.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 0: "active" }, pointers: [{ name: "j", index: 0 }] },
            { kind: "array", label: "dp", values: [6, 0, 0], states: { 0: "active" } },
            { kind: "calc", left: "2", op: "·", right: "3", result: "6" },
          ],
        },
        {
          title: "j = 1, 2: left neighbour keeps 6",
          body:
            "`j = 1`: `dp[1] = 2·0 = 0`, then the left neighbour `dp[0] = 6` wins → 6.\n\n`j = 2`: `dp[2] = 2·(-6) = -12`, left 6 wins again → 6. Row 0 ends `[6, 6, 6]`, with `prev = 0` after each cell.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 2: "active" }, pointers: [{ name: "j", index: 2 }] },
            { kind: "array", label: "dp", values: [6, 6, 6], states: { 1: "visited", 2: "active" } },
            { kind: "calc", left: "max(2·(-6), 6)", op: "=", right: "max(-12, 6)", result: "6" },
          ],
        },
        {
          title: "i = 1, j = 0: save top 6",
          body:
            "A new row starts, so `prev` resets to 0. `top = dp[0] = 6` is saved, `dp[0] = 1·3 = 3`, and the top branch restores 6.\n\n`prev` leaves this cell as 6 - that is the diagonal for the next one.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "dp", values: [6, 6, 6], states: { 0: "active" } },
            { kind: "calc", left: "max(1·3, 6)", op: "=", right: "max(3, 6)", result: "6" },
            { kind: "vars", items: [{ name: "top", value: "6" }, { name: "prev", value: "6", state: "new" }] },
          ],
        },
        {
          title: "j = 1: the diagonal lives in prev",
          body:
            "`top = dp[1] = 6`; `dp[1] = 1·0 = 0`; the diagonal `prev = 6` is positive → `0 + 6 = 6`; top and left are also 6.\n\n`prev` is exactly the `dp[0][0]` from the row above that a plain 1D array would already have overwritten.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 1: "active" }, pointers: [{ name: "j", index: 1 }] },
            { kind: "array", label: "dp", values: [6, 6, 6], states: { 1: "active" } },
            { kind: "calc", left: "max(1·0 + 6, 6, 6)", op: "=", right: "max(6, 6, 6)", result: "6" },
            { kind: "vars", items: [{ name: "prev", value: "6" }] },
          ],
        },
        {
          title: "j = 2: 1·(-6) + 6 = 0, top wins",
          body:
            "`dp[2] = 1·(-6) + 6 = 0`, then the top value 6 wins → 6. Row 1 is `[6, 6, 6]` again.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "dp", values: [6, 6, 6], states: { 2: "active" } },
            { kind: "calc", left: "max(1·(-6) + 6, 6, 6)", op: "=", right: "max(0, 6, 6)", result: "6" },
          ],
        },
        {
          title: "i = 2, j = 0: -2 · 3 = -6, top wins",
          body:
            "`top = dp[0] = 6`, `dp[0] = -2·3 = -6`, then `max(-6, 6) = 6`. `prev` leaves as 6.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "array", label: "dp", values: [6, 6, 6], states: { 0: "active" } },
            { kind: "calc", left: "max(-2·3, 6)", op: "=", right: "max(-6, 6)", result: "6" },
          ],
        },
        {
          title: "i = 2, j = 1: 0 + 6 = 6",
          body:
            "`dp[1] = -2·0 + prev 6 = 6`; top and left are 6 as well, so nothing changes.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "dp", values: [6, 6, 6], states: { 1: "active" } },
            { kind: "calc", left: "max(-2·0 + 6, 6, 6)", op: "=", right: "max(6, 6, 6)", result: "6" },
          ],
        },
        {
          title: "i = 2, j = 2: 12 + 6 = 18",
          body:
            "`dp[2] = (-2)·(-6) + prev 6 = 12 + 6 = 18`, and top 6 / left 6 lose. The `prev` handoff is what makes this exact.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums2", values: [3, 0, -6], states: { 2: "active" }, pointers: [{ name: "j", index: 2 }] },
            { kind: "array", label: "dp", values: [6, 6, 18], states: { 2: "found" } },
            { kind: "calc", left: "max(12 + 6, 6, 6)", op: "=", right: "max(18, 6, 6)", result: "18" },
          ],
        },
        {
          title: "Row 3: 15, then 15",
          body:
            "`j = 0`: `dp[0] = 5·3 = 15` beats top 6 → 15, `prev = 6`.\n\n`j = 1`: `dp[1] = 5·0 + 6 = 6`, but left `dp[0] = 15` wins → 15.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "nums1", values: [2, 1, -2, 5], states: { 3: "active" }, pointers: [{ name: "i", index: 3 }] },
            { kind: "array", label: "dp", values: [15, 15, 18], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "max(5·0 + 6, 6, 15)", op: "=", right: "max(6, 6, 15)", result: "15" },
          ],
        },
        {
          title: "j = 2: -24 loses to 18 → return",
          body:
            "`dp[2] = 5·(-6) + 6 = -24`; the top value is still the 18 from row 2 and the left is 15.\n\nThe row ends `[15, 15, 18]`, so `return dp[-1]` gives 18.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "array", label: "dp", values: [15, 15, 18], states: { 2: "found" } },
            { kind: "calc", left: "max(5·(-6) + 6, 18, 15)", op: "=", right: "max(-24, 18, 15)", result: "18" },
            { kind: "answer", label: "return", value: "18", sub: "dp[-1] · O(min(m,n)) space" },
          ],
        },
      ],
    },
  ],
};
