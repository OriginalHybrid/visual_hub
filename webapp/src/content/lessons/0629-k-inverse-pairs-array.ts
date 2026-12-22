import type { Lesson } from "../../lib/types";

export const kInversePairsArray: Lesson = {
  question: 629,
  statement:
    "For an array `nums`, an inverse pair is a pair of indices `i < j` with `nums[i] > nums[j]`. Given integers `n` and `k`, count the permutations of `1..n` that have exactly `k` inverse pairs, modulo `10^9 + 7`.",
  example: {
    input: "n = 3, k = 1",
    output: "2",
    explanation:
      "The permutations of [1, 2, 3] with exactly one inverse pair are [1, 3, 2] and [2, 1, 3]. With k = 0 the answer is 1 - only [1, 2, 3].",
  },
  tags: ["Dynamic Programming"],
  approaches: [
    {
      id: "enumerate-permutations",
      name: "Enumerate permutations",
      tagline: "List every ordering, count its inverse pairs, and keep the ones that hit k.",
      time: "O(n! · n²)",
      space: "O(n)",
      pseudocode: [
        "for every permutation of 1..n:",
        "    inv = count its inverse pairs",
        "    if inv == k:",
        "        matches += 1",
        "return matches % (10^9 + 7)",
      ],
      code: `from itertools import permutations

def count_inversions(p):
    inv = 0
    for i in range(len(p)):
        for j in range(i + 1, len(p)):
            if p[i] > p[j]:
                inv += 1
    return inv

def k_inverse_pairs(n, k):
    MOD = 10**9 + 7
    matches = 0
    for perm in permutations(range(1, n + 1)):
        inv = count_inversions(perm)
        if inv == k:
            matches += 1
    return matches % MOD`,
      steps: [
        {
          title: "The literal solution: try everything",
          body:
            "A permutation of `1..n` is one possible array; there are `n!` of them - six for `n = 3`. The brute force lists every ordering, counts its inverse pairs (index pairs `i < j` with a bigger value on the left) and keeps those with exactly `k`.\n\n`matches` is the tally and starts at 0.",
          pseudoLine: 1,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "first ordering",
              values: [1, 2, 3],
              caption: "permutations(1..3) yields [1, 2, 3], [1, 3, 2], [2, 1, 3], ...",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "k", value: "1" }, { name: "matches", value: "0" }] },
            { kind: "hash", label: "tally", entries: [], emptyHint: "no permutation checked yet" },
          ],
        },
        {
          title: "Count [1, 3, 2]: one inversion",
          body:
            "Compare all three index pairs: `1 < 3` is fine, `1 < 2` is fine, but `3 > 2` - the pair `(1, 2)` is inverted. So `inv = 1`.\n\nThe nested loops do exactly these comparisons and add 1 for every inversion.",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "current permutation",
              values: [1, 3, 2],
              states: { 1: "active", 2: "compare" },
              connectors: [{ from: 1, to: 2, label: "3 > 2", tone: "amber" }],
            },
            { kind: "calc", left: "inv", op: "=", right: "0 + 1", result: "1" },
          ],
        },
        {
          title: "1 == k → matches = 1",
          body:
            "`inv == k` is `1 == 1`, which is true, so the permutation is counted: `matches` becomes 1.\n\nIf it had been false, the loop would simply move on to the next permutation.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "current permutation",
              values: [1, 3, 2],
              states: { 0: "visited", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "count it" },
            { kind: "vars", items: [{ name: "matches", value: "1", state: "found" }] },
            { kind: "hash", label: "tally", entries: [{ key: "[1, 3, 2]", value: "1 ✓", state: "found" }] },
          ],
        },
        {
          title: "Count [2, 1, 3]: one inversion",
          body:
            "Next ordering: `2 > 1` is inverted while 3 is the largest value and sits in place. Again `inv = 1`.\n\nThe pair `(0, 1)` is the only one out of order.",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "current permutation",
              values: [2, 1, 3],
              states: { 0: "active", 1: "compare", 2: "muted" },
              connectors: [{ from: 0, to: 1, label: "2 > 1", tone: "amber" }],
            },
            { kind: "calc", left: "inv", op: "=", right: "0 + 1", result: "1" },
          ],
        },
        {
          title: "Another match → matches = 2",
          body:
            "`1 == 1` again, so the second permutation is counted and the tally reaches 2.\n\nAt this point the answer for `n = 3, k = 1` is already complete - the remaining orderings cannot match.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "current permutation",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found", 2: "visited" },
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "count it" },
            { kind: "vars", items: [{ name: "matches", value: "2", state: "found" }] },
            {
              kind: "hash",
              label: "tally",
              entries: [
                { key: "[1, 3, 2]", value: "1 ✓", state: "found" },
                { key: "[2, 1, 3]", value: "1 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Worst case [3, 2, 1]: three inversions",
          body:
            "The reversed ordering inverts every pair: `3 > 2`, `3 > 1`, `2 > 1`, so `inv = 3`. That is the maximum for `n = 3`, namely `n(n - 1) / 2 = 3`, and it is not `k = 1`.",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "current permutation",
              values: [3, 2, 1],
              states: { 0: "active", 1: "compare", 2: "compare" },
              connectors: [
                { from: 0, to: 1, label: "3 > 2", tone: "amber" },
                { from: 0, to: 2, label: "3 > 1", tone: "amber" },
                { from: 1, to: 2, label: "2 > 1", tone: "amber" },
              ],
            },
            { kind: "calc", left: "inv", op: "=", right: "1 + 1 + 1", result: "3" },
          ],
        },
        {
          title: "Six orderings checked, two survived",
          body:
            "The final tally has inversion counts 0, 1, 1, 2, 2, 3 - exactly two of them equal `k = 1`.\n\nThis is correct but expensive: `n!` permutations, each costing O(n²) comparisons.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "inversions per permutation",
              entries: [
                { key: "[1, 2, 3]", value: "0" },
                { key: "[1, 3, 2]", value: "1 ✓", state: "found" },
                { key: "[2, 1, 3]", value: "1 ✓", state: "found" },
                { key: "[2, 3, 1]", value: "2" },
                { key: "[3, 1, 2]", value: "2" },
                { key: "[3, 2, 1]", value: "3" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "two permutations with exactly one inverse pair" },
          ],
        },
      ],
    },
    {
      id: "row-dp",
      name: "Row-by-row DP",
      tagline: "Insert the largest value into every smaller permutation: it can add 0 to i-1 new inversions.",
      time: "O(n · k²)",
      space: "O(k)",
      pseudocode: [
        "dp = [1, 0, ..., 0]              # one empty permutation",
        "for i in 1..n:                  # insert the value i",
        "    new_dp = [0] * (k + 1)",
        "    for j in 0..k:",
        "        for t in 0..min(i - 1, j):   # i placed with t elements after it",
        "            new_dp[j] += dp[j - t]",
        "        new_dp[j] %= MOD",
        "    dp = new_dp",
        "return dp[k]",
      ],
      code: `def k_inverse_pairs(n, k):
    MOD = 10**9 + 7
    dp = [1] + [0] * k
    for i in range(1, n + 1):
        new_dp = [0] * (k + 1)
        for j in range(k + 1):
            for t in range(min(i - 1, j) + 1):
                new_dp[j] += dp[j - t]
            new_dp[j] %= MOD
        dp = new_dp
    return dp[k]`,
      steps: [
        {
          title: "Build permutations by insertion",
          body:
            "Take a permutation of `1..i-1` and insert the new largest value `i`. If `t` elements end up to its right, it creates exactly `t` inverse pairs and touches nothing else - so `t` can be anything from 0 to `i - 1`.\n\nThat gives `dp[i][j] = dp[i-1][j] + dp[i-1][j-1] + ... + dp[i-1][j-(i-1)]`: every cell is a window-sum of the row above. The matrix starts with row 0 = `[1, 0]`, the empty permutation.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1"],
                ["0", "1", "0"],
                ["1", "·", "·"],
                ["2", "·", "·"],
                ["3", "·", "·"],
              ],
              states: { "1,1": "found", "1,2": "muted" },
              caption: "dp[i][j] = permutations of 1..i with j inverse pairs",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "k", value: "1" }] },
          ],
        },
        {
          title: "i = 1: a single cell",
          body:
            "Inserting 1 into the empty permutation: `t` can only be 0, so `new_dp[j] = dp[j]`. Row 1 copies row 0: `[1, 0]`.\n\nIn particular `dp[1][1] = dp[0][1] = 0` - one element cannot have an inversion.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1"],
                ["0", "1", "0"],
                ["1", "1", "0"],
                ["2", "·", "·"],
                ["3", "·", "·"],
              ],
              states: { "2,1": "active", "2,2": "active" },
            },
            { kind: "calc", label: "dp[1][1]", left: "dp[1][1]", op: "=", right: "dp[0][1]", result: "0" },
          ],
        },
        {
          title: "i = 2, j = 0: one way",
          body:
            "For `j = 0` the inner loop runs once (`t = 0`): `new_dp[0] = dp[0] = 1`.\n\nZero inversions always has exactly one permutation - the sorted one.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1"],
                ["0", "1", "0"],
                ["1", "1", "0"],
                ["2", "1", "·"],
                ["3", "·", "·"],
              ],
              states: { "3,1": "active" },
            },
            { kind: "calc", label: "new_dp[0]", left: "new_dp[0]", op: "=", right: "dp[0]", result: "1" },
          ],
        },
        {
          title: "i = 2, j = 1: t = 0 or 1",
          body:
            "Now `t` can be 0 or 1: `new_dp[1] = dp[1] + dp[0] = 0 + 1 = 1`.\n\nOf the two permutations of {1, 2}, exactly one has a single inversion - `[2, 1]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1"],
                ["0", "1", "0"],
                ["1", "1", "0"],
                ["2", "1", "1"],
                ["3", "·", "·"],
              ],
              states: { "3,2": "active", "3,1": "compare" },
            },
            { kind: "calc", label: "new_dp[1]", left: "dp[1]", op: "+", right: "dp[0]", result: "1" },
          ],
        },
        {
          title: "i = 3, j = 0: still one",
          body:
            "`new_dp[0] = dp[0] = 1`: inserting 3 at the very end never adds an inversion.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1"],
                ["0", "1", "0"],
                ["1", "1", "0"],
                ["2", "1", "1"],
                ["3", "1", "·"],
              ],
              states: { "4,1": "active" },
            },
            { kind: "calc", label: "new_dp[0]", left: "new_dp[0]", op: "=", right: "dp[0]", result: "1" },
          ],
        },
        {
          title: "i = 3, j = 1: two ways",
          body:
            "`new_dp[1] = dp[1] + dp[0] = 1 + 1 = 2`. Either start from a permutation of {1, 2} with one inversion and append 3, or start from the sorted one and place 3 one slot from the end.\n\nThese are exactly `[1, 3, 2]` and `[2, 1, 3]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1"],
                ["0", "1", "0"],
                ["1", "1", "0"],
                ["2", "1", "1"],
                ["3", "1", "2"],
              ],
              states: { "4,2": "active", "4,1": "compare" },
            },
            { kind: "calc", label: "new_dp[1]", left: "dp[1]", op: "+", right: "dp[0]", result: "2" },
          ],
        },
        {
          title: "Return dp[k] = 2",
          body:
            "After the last row, `dp[1] = 2` is the number of permutations of `1..3` with exactly one inverse pair.\n\nThe triple loop costs O(n · k²); the next approach removes the innermost sum.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["i \\ j", "0", "1"],
                ["0", "1", "0"],
                ["1", "1", "0"],
                ["2", "1", "1"],
                ["3", "1", "2"],
              ],
              states: { "4,2": "found" },
              caption: "bottom right cell = dp[3][1] = 2",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n · k²) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window-dp",
      name: "Sliding-window DP",
      tagline: "Keep a running sum of the window: add the value entering on the right, drop the one leaving on the left.",
      time: "O(n · k)",
      space: "O(k)",
      pseudocode: [
        "dp = [1, 0, ..., 0]",
        "for i in 1..n:",
        "    new_dp = [0] * (k + 1)",
        "    window = 0                    # running sum of the last i values",
        "    for j in 0..k:",
        "        window += dp[j]          # right edge enters",
        "        if j - i >= 0:",
        "            window -= dp[j - i]  # left edge leaves",
        "        new_dp[j] = window % MOD",
        "    dp = new_dp",
        "return dp[k]",
      ],
      code: `def k_inverse_pairs(n, k):
    MOD = 10**9 + 7
    dp = [1] + [0] * k
    for i in range(1, n + 1):
        new_dp = [0] * (k + 1)
        window = 0
        for j in range(k + 1):
            window = (window + dp[j]) % MOD
            if j - i >= 0:
                window = (window - dp[j - i]) % MOD
            new_dp[j] = window
        dp = new_dp
    return dp[k]`,
      steps: [
        {
          title: "Carry the window instead of re-summing",
          body:
            "Each DP cell is a sum of at most `i` consecutive values of the previous row. Recomputing that sum per cell repeats almost all the work.\n\nInstead keep a running `window`: add the value entering on the right, remove the one leaving on the left, and the sum is always ready in O(1).",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp (previous row)",
              values: [1, 0],
              indexLabels: ["j = 0", "j = 1"],
              window: { from: 0, to: 0 },
              caption: "window = sum of dp over the current cell's last i indices",
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "window", value: "0" }] },
          ],
        },
        {
          title: "i = 1, j = 0: enter dp[0]",
          body:
            "`window = 0 + dp[0] = 1`. The window is the single cell `j = 0`, and `j - i = -1 < 0`, so nothing leaves.\n\n`new_dp[0] = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp (previous row)",
              values: [1, 0],
              indexLabels: ["j = 0", "j = 1"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "dp[0] = 1", result: "1" },
            { kind: "vars", items: [{ name: "window", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 1, j = 1: the left edge leaves",
          body:
            "`window = 1 + dp[1] = 1 + 0 = 1`; then `j - i = 0 >= 0`, so subtract `dp[0]`: `window = 1 - 1 = 0`.\n\nThe window for `j = 1` only covers `dp[1]`, so the 1 that entered at `j = 0` must leave.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp (previous row)",
              values: [1, 0],
              indexLabels: ["j = 0", "j = 1"],
              states: { 1: "active", 0: "compare" },
              window: { from: 1, to: 1 },
              connectors: [{ from: 0, to: 1, label: "dp[0] leaves", tone: "muted" }],
            },
            { kind: "calc", left: "1", op: "−", right: "dp[0] = 1", result: "0" },
            { kind: "vars", items: [{ name: "new_dp[1]", value: "0", state: "found" }] },
          ],
        },
        {
          title: "i = 2, j = 0: a fresh row",
          body:
            "`dp` is now `[1, 0]` (row 1) and the window restarts at 0: `window = 0 + dp[0] = 1`.\n\n`new_dp[0] = 1` again.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp (previous row)",
              values: [1, 0],
              indexLabels: ["j = 0", "j = 1"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "dp[0] = 1", result: "1" },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "j", value: "0" }, { name: "window", value: "1" }] },
          ],
        },
        {
          title: "i = 2, j = 1: no removal yet",
          body:
            "`window = 1 + dp[1] = 1 + 0 = 1`. Here `j - i = 1 - 2 = -1`, so the `if` is skipped and nothing is subtracted.\n\nThe window still reaches back past the start of the row, so it simply has fewer than `i` terms.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp (previous row)",
              values: [1, 0],
              indexLabels: ["j = 0", "j = 1"],
              states: { 1: "active", 0: "compare" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "j − i", op: "=", right: "1 − 2", result: "−1" },
            { kind: "vars", items: [{ name: "window", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 3, j = 0: window = 1",
          body:
            "`dp` is now `[1, 1]` (row 2). At `j = 0`: `window = 0 + dp[0] = 1`.\n\nEvery row starts with `dp[0] = 1`: there is exactly one sorted permutation.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp (previous row)",
              values: [1, 1],
              indexLabels: ["j = 0", "j = 1"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "0", op: "+", right: "dp[0] = 1", result: "1" },
          ],
        },
        {
          title: "i = 3, j = 1: window = 2",
          body:
            "`window = 1 + dp[1] = 1 + 1 = 2`; `j - i = -2`, so again nothing leaves.\n\n`dp[3][1] = 2` - the same answer as the row DP, now with O(1) work per cell.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp (previous row)",
              values: [1, 1],
              indexLabels: ["j = 0", "j = 1"],
              states: { 1: "active", 0: "compare" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "1", op: "+", right: "dp[1] = 1", result: "2" },
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["i \\ j", "0", "1"],
                ["0", "1", "0"],
                ["1", "1", "0"],
                ["2", "1", "1"],
                ["3", "1", "2"],
              ],
              states: { "4,2": "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n · k) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
