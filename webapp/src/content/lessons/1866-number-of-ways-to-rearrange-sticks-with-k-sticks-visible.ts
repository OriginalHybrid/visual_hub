import type { Lesson } from "../../lib/types";

export const numberOfWaysToRearrangeSticks: Lesson = {
  question: 1866,
  statement:
    "There are `n` sticks of distinct lengths `1` to `n`. Arrange them in a row. A stick is visible from the left if no stick to its left is taller. Return the number of arrangements that show exactly `k` sticks, modulo `10^9 + 7`.",
  example: {
    input: "n = 3, k = 2",
    output: "3",
    explanation: "[1,3,2], [2,1,3] and [2,3,1] each show exactly 2 sticks from the left.",
  },
  tags: ["Dynamic Programming", "Combinatorics", "Math"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "List every ordering, scan it left to right, and count the ones with exactly k visible sticks.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "for perm in permutations(1..n):",
        "    tallest = visible = 0",
        "    for stick in perm:",
        "        if stick > tallest:",
        "            tallest = stick",
        "            visible += 1",
        "    if visible == k: total += 1",
        "return total",
      ],
      code: `from itertools import permutations
def rearrange_sticks(n, k):
    total = 0
    for perm in permutations(range(1, n + 1)):
        tallest = visible = 0
        for stick in perm:
            if stick > tallest:
                tallest = stick
                visible += 1
        if visible == k:
            total += 1
    return total`,
      steps: [
        {
          title: "Try every arrangement",
          body:
            "The most literal solution: generate all `n!` orderings of the sticks and count how many show exactly `k` sticks from the left.\n\nWith `n = 3` there are only `3! = 6` orderings, so every one can be checked by hand.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sticks",
              values: [1, 2, 3],
              caption: "each ordering is a permutation of 1..3",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "2" },
                { name: "orderings", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Scan [1, 2, 3] from the left",
          body:
            "For one ordering, walk left to right keeping the `tallest` stick seen so far. A stick is visible exactly when it beats that record.\n\nHere 1 sets the record, 2 beats 1, and 3 beats 2 - all three sticks are visible.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "[1, 2, 3]",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "tallest", index: 2 }],
              caption: "green = visible",
            },
            {
              kind: "vars",
              items: [
                { name: "tallest", value: "3" },
                { name: "visible", value: "3" },
              ],
            },
          ],
        },
        {
          title: "3 visible ≠ 2 → skip",
          body:
            "The target is `k = 2`, but this ordering shows 3 sticks. It does not count, `total` stays 0, and the loop moves to the next permutation.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "[1, 2, 3]",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "visible", value: "3" },
                { name: "k", value: "2" },
                { name: "match", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "[1, 3, 2] → 2 visible",
          body:
            "Next ordering: 1 sets the record, 3 beats it, and 2 never beats 3 - it is hidden behind a taller stick. `visible = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "[1, 3, 2]",
              values: [1, 3, 2],
              states: { 0: "found", 1: "found", 2: "out" },
              pointers: [{ name: "tallest", index: 1 }],
              caption: "grey = hidden",
            },
            {
              kind: "vars",
              items: [
                { name: "tallest", value: "3" },
                { name: "visible", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Match → total = 1",
          body:
            "`visible == k`, so this ordering counts: `total += 1` → 1. The code never stops early - it has to count every arrangement.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "[1, 3, 2]",
              values: [1, 3, 2],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "visible", value: "2", state: "found" },
                { name: "k", value: "2" },
                { name: "total", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "[2, 1, 3] → total = 2",
          body:
            "2 sets the record, 1 hides behind it, and 3 beats 2. Again 2 visible, so `total` becomes 2.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "[2, 1, 3]",
              values: [2, 1, 3],
              states: { 0: "found", 1: "out", 2: "found" },
              pointers: [{ name: "tallest", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "visible", value: "2", state: "found" },
                { name: "total", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "[2, 3, 1] → total = 3",
          body:
            "2 visible, 3 visible, 1 hidden: 2 visible again → `total = 3`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "[2, 3, 1]",
              values: [2, 3, 1],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "visible", value: "2", state: "found" },
                { name: "total", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Last two: only 1 visible",
          body:
            "`[3, 1, 2]` and `[3, 2, 1]` both start with the tallest stick, which blocks everything after it - each shows only 1 stick and is skipped.\n\nAll 6 orderings checked: `total = 3`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "[3, 1, 2]",
              values: [3, 1, 2],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            {
              kind: "array",
              label: "[3, 2, 1]",
              values: [3, 2, 1],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "3 of the 6 orderings show exactly 2 sticks",
            },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "DP table",
      tagline: "Count arrangements by placing the shortest stick: first or hidden. Fill a table of (sticks, visible) cells.",
      time: "O(n · k)",
      space: "O(n · k)",
      pseudocode: [
        "dp = (n+1) × (k+1) table of zeros",
        "dp[0][0] = 1",
        "for i in 1..n:",
        "    for j in 1..min(i, k):",
        "        dp[i][j] = dp[i-1][j-1] + (i-1) * dp[i-1][j]",
        "        dp[i][j] %= 10**9 + 7",
        "return dp[n][k]",
      ],
      code: `def rearrange_sticks(n, k):
    MOD = 10**9 + 7
    dp = [[0] * (k + 1) for _ in range(n + 1)]
    dp[0][0] = 1
    for i in range(1, n + 1):
        for j in range(1, min(i, k) + 1):
            dp[i][j] = (dp[i - 1][j - 1] + (i - 1) * dp[i - 1][j]) % MOD
    return dp[n][k]`,
      steps: [
        {
          title: "Base case: dp[0][0] = 1",
          body:
            "Define `dp[i][j]` as the number of arrangements of sticks `1..i` that show exactly `j` sticks from the left.\n\nWith no sticks there is exactly one arrangement - the empty row - showing 0 sticks, so `dp[0][0] = 1` and every other cell starts at 0. Rows are `i`, columns are `j`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "j=0", "j=1", "j=2"],
                ["i=0", "1", "0", "0"],
                ["i=1", "·", "·", "·"],
                ["i=2", "·", "·", "·"],
                ["i=3", "·", "·", "·"],
              ],
              states: { "1,1": "found" },
              caption: "dp[i][j] = ways to arrange i sticks with j visible",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Where can the shortest stick go?",
          body:
            "Take the shortest stick 1 and look at its position in an arrangement of `i` sticks:\n\n- If it is **first**, it is visible, so the other `i-1` sticks must show `j-1` → `dp[i-1][j-1]`.\n- If it is **anywhere else**, something taller stands in front of it, so it is hidden. There are `i-1` such slots, and the rest must show `j` → `(i-1)·dp[i-1][j]`.\n\nAdding both cases gives `dp[i][j] = dp[i-1][j-1] + (i-1)·dp[i-1][j]` - the unsigned Stirling numbers of the first kind.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "stick 1 goes first",
              values: [1, 2, 3],
              states: { 0: "found" },
              caption: "visible → the other i−1 sticks need j−1 visible",
            },
            {
              kind: "array",
              label: "stick 1 goes later",
              values: [2, 1, 3],
              states: { 0: "active", 1: "out" },
              caption: "hidden behind 2 → i−1 slots like this",
            },
            {
              kind: "vars",
              items: [
                { name: "stick 1 first", value: "dp[i−1][j−1]", state: "found" },
                { name: "stick 1 hidden", value: "(i−1) · dp[i−1][j]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: one stick, one way",
          body:
            "`dp[1][1] = dp[0][0] + 0·dp[0][1] = 1 + 0 = 1`. The single stick is visible, and the second case contributes nothing because there is no other slot.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "j=0", "j=1", "j=2"],
                ["i=0", "1", "0", "0"],
                ["i=1", "0", "1", "0"],
                ["i=2", "·", "·", "·"],
                ["i=3", "·", "·", "·"],
              ],
              states: { "2,2": "active", "1,1": "compare", "1,2": "compare" },
              caption: "dp[1][1] = dp[0][0] + 0 · dp[0][1]",
            },
            { kind: "calc", left: "dp[0][0]", op: "+", right: "0 · dp[0][1]", result: "1" },
          ],
        },
        {
          title: "i = 2, j = 1: 0 + 1·1",
          body:
            "Two sticks, exactly 1 visible: `dp[2][1] = dp[1][0] + 1·dp[1][1] = 0 + 1 = 1` - the ordering `[2, 1]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "j=0", "j=1", "j=2"],
                ["i=0", "1", "0", "0"],
                ["i=1", "0", "1", "0"],
                ["i=2", "0", "1", "·"],
                ["i=3", "·", "·", "·"],
              ],
              states: { "3,2": "active", "2,1": "compare", "2,2": "compare" },
              caption: "dp[2][1] = dp[1][0] + 1 · dp[1][1]",
            },
            { kind: "calc", left: "dp[1][0]", op: "+", right: "1 · dp[1][1]", result: "1" },
          ],
        },
        {
          title: "i = 2, j = 2: 1 + 1·0",
          body:
            "Both sticks visible means the shortest one is first: `dp[2][2] = dp[1][1] + 1·dp[1][2] = 1 + 0 = 1` - the ordering `[1, 2]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "j=0", "j=1", "j=2"],
                ["i=0", "1", "0", "0"],
                ["i=1", "0", "1", "0"],
                ["i=2", "0", "1", "1"],
                ["i=3", "·", "·", "·"],
              ],
              states: { "3,3": "active", "2,2": "compare", "2,3": "compare" },
              caption: "dp[2][2] = dp[1][1] + 1 · dp[1][2]",
            },
            { kind: "calc", left: "dp[1][1]", op: "+", right: "1 · dp[1][2]", result: "1" },
          ],
        },
        {
          title: "i = 3, j = 1: 0 + 2·1",
          body:
            "With three sticks, exactly 1 visible forces the tallest to be first: `dp[3][1] = dp[2][0] + 2·dp[2][1] = 0 + 2·1 = 2` - `[3, 1, 2]` and `[3, 2, 1]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "j=0", "j=1", "j=2"],
                ["i=0", "1", "0", "0"],
                ["i=1", "0", "1", "0"],
                ["i=2", "0", "1", "1"],
                ["i=3", "0", "2", "·"],
              ],
              states: { "4,2": "active", "3,1": "compare", "3,2": "compare" },
              caption: "dp[3][1] = dp[2][0] + 2 · dp[2][1]",
            },
            { kind: "calc", left: "dp[2][0]", op: "+", right: "2 · dp[2][1]", result: "2" },
          ],
        },
        {
          title: "i = 3, j = 2: 1 + 2·1 = 3",
          body:
            "The target cell: `dp[3][2] = dp[2][1] + 2·dp[2][2] = 1 + 2·1 = 3`. Exactly the three arrangements from the example.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "j=0", "j=1", "j=2"],
                ["i=0", "1", "0", "0"],
                ["i=1", "0", "1", "0"],
                ["i=2", "0", "1", "1"],
                ["i=3", "0", "2", "3"],
              ],
              states: { "4,3": "active", "3,2": "compare", "3,3": "compare" },
              caption: "dp[3][2] = dp[2][1] + 2 · dp[2][2]",
            },
            { kind: "calc", left: "dp[2][1]", op: "+", right: "2 · dp[2][2]", result: "3" },
          ],
        },
        {
          title: "Return dp[3][2] = 3",
          body:
            "Every cell was computed once from the row above - `O(n·k)` time and `O(n·k)` memory.\n\nThe table is only read one row back, so the next approach shrinks it to a single row.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["i \\ j", "j=0", "j=1", "j=2"],
                ["i=0", "1", "0", "0"],
                ["i=1", "0", "1", "0"],
                ["i=2", "0", "1", "1"],
                ["i=3", "0", "2", "3"],
              ],
              states: { "4,3": "found" },
              caption: "answer = dp[3][2]",
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(n · k) time · O(n · k) space",
            },
          ],
        },
      ],
    },
    {
      id: "rolling-row",
      name: "Rolling row (1D DP)",
      tagline: "Keep one array and fill it right to left: each cell reads only values from the previous row.",
      time: "O(n · k)",
      space: "O(k)",
      pseudocode: [
        "dp = [0] * (k + 1)",
        "dp[1] = 1                  # i = 1: one stick, one visible",
        "for i in 2..n:",
        "    for j in min(i, k) down to 1:",
        "        dp[j] = dp[j-1] + (i-1) * dp[j]",
        "        dp[j] %= 10**9 + 7",
        "return dp[k]",
      ],
      code: `def rearrange_sticks(n, k):
    MOD = 10**9 + 7
    dp = [0] * (k + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        for j in range(min(i, k), 0, -1):
            dp[j] = (dp[j - 1] + (i - 1) * dp[j]) % MOD
    return dp[k]`,
      steps: [
        {
          title: "One row is enough",
          body:
            "Every row of the table only reads the row above it, so keep a single array: `dp[j]` is overwritten in place.\n\nBefore the loop `dp[1] = 1` (one stick, one visible) and everything else is 0: `[0, 1, 0]`. Index `j` is the visible count.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 0],
              indexLabels: [0, 1, 2],
              states: { 1: "found" },
              caption: "dp[j] = ways for the previous i with j visible",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 2, j = 2: 1 + 1·0",
          body:
            "`dp[2] = dp[1] + 1·dp[2] = 1 + 1·0 = 1`.\n\nWe fill right to left on purpose: at this moment `dp[1]` still holds the previous row's value, which is exactly what the formula needs.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1],
              indexLabels: [0, 1, 2],
              states: { 2: "active", 1: "compare" },
            },
            { kind: "calc", left: "dp[1]", op: "+", right: "1 · dp[2]", result: "1" },
          ],
        },
        {
          title: "i = 2, j = 1: 0 + 1·1",
          body:
            "`dp[1] = dp[0] + 1·dp[1] = 0 + 1 = 1`. Row done: `[0, 1, 1]` - exactly row `i = 2` of the table.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1],
              indexLabels: [0, 1, 2],
              states: { 1: "active", 2: "visited" },
            },
            { kind: "calc", left: "dp[0]", op: "+", right: "1 · dp[1]", result: "1" },
          ],
        },
        {
          title: "i = 3, j = 2: 1 + 2·1",
          body:
            "Now `i - 1 = 2`: `dp[2] = dp[1] + 2·dp[2] = 1 + 2·1 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 3],
              indexLabels: [0, 1, 2],
              states: { 2: "active", 1: "compare" },
            },
            { kind: "calc", left: "dp[1]", op: "+", right: "2 · dp[2]", result: "3" },
          ],
        },
        {
          title: "i = 3, j = 1: 0 + 2·1",
          body:
            "`dp[1] = dp[0] + 2·dp[1] = 0 + 2·1 = 2`. The array is now `[0, 2, 3]` - row `i = 3` of the table.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 1: "active", 2: "visited" },
            },
            { kind: "calc", left: "dp[0]", op: "+", right: "2 · dp[1]", result: "2" },
          ],
        },
        {
          title: "Return dp[2] = 3",
          body:
            "The answer sits in the last index: `dp[k] = dp[2] = 3`.\n\nSame `O(n·k)` time as the table, but only `O(k)` memory - and `k ≤ n`, so the array is small.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [0, 2, 3],
              indexLabels: [0, 1, 2],
              states: { 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(n · k) time · O(k) space",
            },
          ],
        },
      ],
    },
  ],
};
