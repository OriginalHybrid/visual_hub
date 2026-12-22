import type { Lesson } from "../../lib/types";

export const maximumNumberOfPointsWithCost: Lesson = {
  question: 1937,
  statement:
    "You are given an `m × n` matrix `points`. Pick exactly one cell in every row: the cell `(r, c)` adds `points[r][c]` to your score, but moving between two adjacent rows from column `c1` to `c2` subtracts `|c1 - c2|`. Return the maximum score you can get.",
  example: {
    input: "points = [[1,2,3],[1,5,1],[3,1,1]]",
    output: "9",
    explanation: "Pick (0,2)=3, (1,1)=5 and (2,0)=3: 3 + 5 + 3 − 1 − 1 = 9.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "row-dp",
      name: "Row DP, every pair",
      tagline: "For each cell, try every cell of the row above and pay the column distance.",
      time: "O(m · n²)",
      space: "O(n)",
      pseudocode: [
        "dp = points[0]                    # best total ending in each column",
        "for i in 1..m-1:",
        "    new_dp = [0] * n",
        "    for j in 0..n-1:",
        "        best = 0",
        "        for k in 0..n-1:",
        "            best = max(best, dp[k] - abs(j - k))",
        "        new_dp[j] = points[i][j] + best",
        "    dp = new_dp",
        "return max(dp)",
      ],
      code: `def max_points(points):
    m, n = len(points), len(points[0])
    dp = points[0]
    for i in range(1, m):
        new_dp = [0] * n
        for j in range(n):
            best = 0
            for k in range(n):
                best = max(best, dp[k] - abs(j - k))
            new_dp[j] = points[i][j] + best
        dp = new_dp
    return max(dp)`,
      steps: [
        {
          title: "One dp value per column",
          body:
            "`dp[c]` is the best total for the rows seen so far, ending in column `c`. The first row has nothing above it, so no distance is paid: `dp = [1, 2, 3]`.\n\nEach following row rebuilds `dp` from the previous one.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "row 0 is free - nothing above it to pay for",
            },
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "best total ending in each column",
            },
          ],
        },
        {
          title: "The transition: try every k",
          body:
            "For a target column `j`, the cell above could be any column `k`: coming from there is worth `dp[k] − |j − k|` - the stored total minus one point per column travelled.\n\nFor `j = 0` and `k = 1`: `dp[1] − |0 − 1| = 2 − 1 = 1`. The inner loop takes the max over all three `k`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "compare", "1,0": "active" },
              caption: "target (1,0): which cell of row 0 is the best source?",
            },
            {
              kind: "array",
              label: "dp (row above)",
              values: [1, 2, 3],
              pointers: [
                { name: "j", index: 0 },
                { name: "k", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 0, label: "|0−1| = 1", tone: "amber" }],
            },
            { kind: "calc", label: "candidate from k = 1", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "j = 0: 1 + max(1, 1, 1)",
          body:
            "All three sources are worth 1 for column 0: `1−0`, `2−1` and `3−2`. Add the cell's own value `points[1][0] = 1` → `new_dp[0] = 2`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "1,0": "active" },
            },
            { kind: "array", label: "dp (row above)", values: [1, 2, 3], states: { 0: "compare", 1: "compare", 2: "compare" } },
            { kind: "array", label: "new_dp", values: [2, "·", "·"], states: { 0: "found" } },
            { kind: "calc", left: "1", op: "+", right: "max(1, 1, 1)", result: "2" },
          ],
        },
        {
          title: "j = 1: 5 + max(0, 2, 2)",
          body:
            "Now the sources give `1−1 = 0`, `2−0 = 2` and `3−1 = 2`, so the best is 2. `new_dp[1] = 5 + 2 = 7`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "1,1": "active" },
            },
            { kind: "array", label: "dp (row above)", values: [1, 2, 3], pointers: [{ name: "j", index: 1 }], states: { 1: "found" } },
            { kind: "array", label: "new_dp", values: [2, 7, "·"], states: { 1: "found" } },
            { kind: "calc", left: "5", op: "+", right: "max(0, 2, 2)", result: "7" },
          ],
        },
        {
          title: "j = 2: 1 + max(-1, 1, 3)",
          body:
            "Candidates: `1−2 = -1`, `2−1 = 1`, `3−0 = 3`. Column 0 has value 1 but is two columns away, so it only offers -1; the best source is `k = 2` with 3. `new_dp[2] = 1 + 3 = 4`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "1,2": "active" },
            },
            { kind: "array", label: "dp (row above)", values: [1, 2, 3], pointers: [{ name: "j", index: 2 }], states: { 2: "found" } },
            { kind: "array", label: "new_dp", values: [2, 7, 4], states: { 2: "found" } },
            { kind: "calc", left: "1", op: "+", right: "max(-1, 1, 3)", result: "4" },
          ],
        },
        {
          title: "Row 1 done: dp = [2, 7, 4]",
          body:
            "`dp = new_dp`. Column 1 scored 7 - it sits on the 5 and only pays 2 to reach the best cell above.\n\nThe last row now repeats the same all-pairs scan against `[2, 7, 4]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "1,0": "visited", "1,1": "found", "1,2": "visited" },
            },
            { kind: "array", label: "dp", values: [2, 7, 4], states: { 1: "found" } },
          ],
        },
        {
          title: "j = 0: 3 + max(2, 6, 2)",
          body:
            "Against `dp = [2, 7, 4]`: `2−0 = 2`, `7−1 = 6`, `4−2 = 2`. The 7 from column 1 is still worth 6 after paying the distance. `new_dp[0] = 3 + 6 = 9`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "2,0": "active" },
            },
            { kind: "array", label: "dp (row above)", values: [2, 7, 4], pointers: [{ name: "j", index: 0 }], states: { 1: "found" } },
            { kind: "array", label: "new_dp", values: [9, "·", "·"], states: { 0: "found" } },
            { kind: "calc", left: "3", op: "+", right: "max(2, 6, 2)", result: "9" },
          ],
        },
        {
          title: "j = 1: 1 + max(1, 7, 3)",
          body:
            "`2−1 = 1`, `7−0 = 7`, `4−1 = 3` → best 7. `new_dp[1] = 1 + 7 = 8`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "2,1": "active" },
            },
            { kind: "array", label: "dp (row above)", values: [2, 7, 4], pointers: [{ name: "j", index: 1 }], states: { 1: "found" } },
            { kind: "array", label: "new_dp", values: [9, 8, "·"], states: { 1: "found" } },
            { kind: "calc", left: "1", op: "+", right: "max(1, 7, 3)", result: "8" },
          ],
        },
        {
          title: "j = 2: 1 + max(0, 6, 4)",
          body:
            "`2−2 = 0`, `7−1 = 6`, `4−0 = 4` → best 6. `new_dp[2] = 1 + 6 = 7`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "2,2": "active" },
            },
            { kind: "array", label: "dp (row above)", values: [2, 7, 4], pointers: [{ name: "j", index: 2 }], states: { 1: "found" } },
            { kind: "array", label: "new_dp", values: [9, 8, 7], states: { 2: "found" } },
            { kind: "calc", left: "1", op: "+", right: "max(0, 6, 4)", result: "7" },
          ],
        },
        {
          title: "Return max(dp) = 9",
          body:
            "The last row is `dp = [9, 8, 7]`, so the answer is 9. The winning picks are (0,2)=3, (1,1)=5, (2,0)=3: `3 + 5 + 3 − 1 − 1 = 9`.\n\nEvery cell compares against every column above it - `O(m · n²)` in total.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "0,2": "found", "1,1": "found", "2,0": "found" },
              caption: "the winning picks",
            },
            { kind: "array", label: "dp", values: [9, 8, 7], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "9", sub: "best ending column: 0" },
          ],
        },
      ],
    },
    {
      id: "sweeps",
      name: "Left and right sweeps",
      tagline: "The best score from the left decays by 1 per column - one pass each way finds it.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "dp = points[0]",
        "for i in 1..m-1:",
        "    left = dp copy",
        "    for j in 1..n-1:",
        "        left[j] = max(left[j], left[j-1] - 1)",
        "    right = dp copy",
        "    for j in n-2..0:",
        "        right[j] = max(right[j], right[j+1] - 1)",
        "    for j in 0..n-1:",
        "        dp[j] = points[i][j] + max(left[j], right[j])",
        "return max(dp)",
      ],
      code: `def max_points(points):
    dp = points[0][:]
    for i in range(1, len(points)):
        left = dp[:]
        for j in range(1, len(dp)):
            left[j] = max(left[j], left[j - 1] - 1)
        right = dp[:]
        for j in range(len(dp) - 2, -1, -1):
            right[j] = max(right[j], right[j + 1] - 1)
        for j in range(len(dp)):
            dp[j] = points[i][j] + max(left[j], right[j])
    return max(dp)`,
      steps: [
        {
          title: "Two passes replace the inner loop",
          body:
            "The best predecessor for column `j` is `max over k of dp[k] − |j − k|`. Split by side: coming from the left, that value decays by 1 per column; from the right it does the same mirrored.\n\nTwo sweeps compute both sides, and a third pass combines them. Start again with `dp = [1, 2, 3]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "array", label: "dp", values: [1, 2, 3], states: { 0: "visited", 1: "visited", 2: "visited" } },
          ],
        },
        {
          title: "Left sweep: carry the best",
          body:
            "`left[j] = max(dp[j], left[j−1] − 1)`: whatever was best on the left loses one point per column travelled.\n\nAt `j = 2` the carried value is `left[1] − 1 = 2 − 1 = 1`, but `dp[2] = 3` is bigger → `left[2] = 3`. Row 0 is increasing, so `left = [1, 2, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "dp", values: [1, 2, 3], pointers: [{ name: "j", index: 2 }] },
            { kind: "array", label: "left", values: [1, 2, 3], states: { 2: "active" }, caption: "best score reaching j from the left" },
            {
              kind: "calc",
              label: "left[2]",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "too-small",
              verdictText: "dp[2] = 3 stays",
            },
          ],
        },
        {
          title: "Right sweep: mirrored",
          body:
            "`right[j] = max(dp[j], right[j+1] − 1)`. At `j = 0`: `right[1] − 1 = 2 − 1 = 1`, which ties `dp[0] = 1` → `right = [1, 2, 3]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "dp", values: [1, 2, 3], pointers: [{ name: "j", index: 0 }] },
            { kind: "array", label: "right", values: [1, 2, 3], states: { 0: "active" }, caption: "best score reaching j from the right" },
            { kind: "calc", label: "right[0]", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Combine: dp = [2, 7, 4]",
          body:
            "For each column take `max(left[j], right[j])` and add the row value: `1 + max(1,1) = 2`, `5 + max(2,2) = 7`, `1 + max(3,3) = 4`.\n\nSame row as the all-pairs DP - but each column looked at two numbers instead of three.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "1,0": "visited", "1,1": "active", "1,2": "visited" },
            },
            { kind: "array", label: "dp", values: [2, 7, 4], states: { 1: "found" } },
            { kind: "calc", label: "dp[1]", left: "5", op: "+", right: "max(2, 2)", result: "7" },
          ],
        },
        {
          title: "Row 2 left sweep: 7 travels to 6",
          body:
            "Reset `left = dp = [2, 7, 4]`. At `j = 1`: `max(7, 2 − 1) = 7`. At `j = 2`: `left[1] − 1 = 7 − 1 = 6`, which beats `dp[2] = 4` → `left = [2, 7, 6]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "dp", values: [2, 7, 4], pointers: [{ name: "j", index: 2 }] },
            { kind: "array", label: "left", values: [2, 7, 6], states: { 2: "found" } },
            {
              kind: "calc",
              label: "left[2]",
              left: "7",
              op: "−",
              right: "1",
              result: "6",
              verdictText: "beats dp[2] = 4",
            },
          ],
        },
        {
          title: "Row 2 right sweep: 7 travels left",
          body:
            "`right = dp[:]` and sweep from the right: at `j = 1`, `max(7, 4 − 1) = 7`; at `j = 0`, `max(2, 7 − 1) = 6` → `right = [6, 7, 4]`.\n\nColumn 0 now sees the 7 from the right, discounted by one column.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "dp", values: [2, 7, 4], pointers: [{ name: "j", index: 0 }] },
            { kind: "array", label: "right", values: [6, 7, 4], states: { 0: "found" } },
            { kind: "calc", label: "right[0]", left: "7", op: "−", right: "1", result: "6" },
          ],
        },
        {
          title: "Combine the last row",
          body:
            "`dp[0] = 3 + max(2, 6) = 9`, `dp[1] = 1 + max(7, 7) = 8`, `dp[2] = 1 + max(6, 4) = 7`.\n\nColumn 0 is the payoff: its own predecessor was only 2, but the 7 two columns away still contributes 6 - exactly what the quadratic loop computed.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "2,0": "active", "2,1": "visited", "2,2": "visited" },
            },
            { kind: "array", label: "dp", values: [9, 8, 7], states: { 0: "found" } },
            { kind: "calc", label: "dp[0]", left: "3", op: "+", right: "max(2, 6)", result: "9" },
          ],
        },
        {
          title: "Return 9",
          body:
            "`max([9, 8, 7]) = 9`. Each row costs three linear passes instead of n² comparisons: `O(m · n)` time and `O(n)` space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "points",
              rows: [
                [1, 2, 3],
                [1, 5, 1],
                [3, 1, 1],
              ],
              states: { "0,2": "found", "1,1": "found", "2,0": "found" },
            },
            { kind: "answer", label: "return", value: "9", sub: "O(m·n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
