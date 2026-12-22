import type { Lesson } from "../../lib/types";

export const countWaysToDistributeCandies: Lesson = {
  question: 1692,
  statement:
    "There are `n` unique candies and `k` identical bags. Distribute all candies so that every bag gets at least one candy, and return the number of different distributions modulo `10^9 + 7`. The order of the bags and of the candies inside a bag does not matter - only which candies end up together.",
  example: {
    input: "n = 4, k = 2",
    output: "7",
    explanation:
      "The seven distributions are (1)(2,3,4), (1,2)(3,4), (1,3)(2,4), (1,4)(2,3), (1,2,3)(4), (1,2,4)(3), (1,3,4)(2).",
  },
  tags: ["Dynamic Programming", "Math", "Combinatorics"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Place one candy at a time: join one of the open bags or start a new one - with no memory.",
      time: "O(2^n)",
      space: "O(n)",
      pseudocode: [
        "def count(i, j):              # i candies, exactly j non-empty bags",
        "    if i == 0:",
        "        return 1 if j == 0 else 0",
        "    if j == 0 or j > i:",
        "        return 0",
        "    join = j * count(i - 1, j)",
        "    open = count(i - 1, j - 1)",
        "    return join + open",
        "return count(n, k)",
      ],
      code: `def ways_to_distribute(n, k):
    def count(i, j):
        if i == 0:
            return 1 if j == 0 else 0
        if j == 0 or j > i:
            return 0
        join = j * count(i - 1, j)
        open = count(i - 1, j - 1)
        return join + open
    return count(n, k)`,
      steps: [
        {
          title: "Root call: count(4, 2)",
          body:
            "`count(i, j)` asks: in how many ways can the first `i` candies be split into exactly `j` non-empty bags?\n\nThe answer we want is `count(4, 2)` - four candies, two bags.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "candies", values: [1, 2, 3, 4], caption: "each candy is unique" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count(4, 2)", args: "i = 4 · j = 2", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "No base case applies",
          body:
            "`i = 4` is not 0, so the first guard is skipped. `j = 2` is not 0 either, and `2 > 4` is false, so the second guard is skipped too.\n\nThe call must be split into smaller calls. The `j > i` guard matters: 1 candy can never fill 2 non-empty bags.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count(4, 2)", args: "guards passed", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i == 0", value: "False" },
                { name: "j == 0", value: "False" },
                { name: "j > i", value: "2 > 4 = False" },
              ],
            },
          ],
        },
        {
          title: "Split: join or open",
          body:
            "Candy 4 has two kinds of home: it can join any of the `j = 2` bags that are already open (`2 × count(3, 2)`), or it can start a brand-new bag (`count(3, 1)`).\n\nBoth terms are queued; Python evaluates the left one first.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(3, 2)", args: "join branch", state: "active" },
                { name: "count(4, 2)", args: "waiting for 2 × ... + ...", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "join", value: "2 × count(3, 2)" },
                { name: "open", value: "count(3, 1)" },
              ],
            },
          ],
        },
        {
          title: "count(3, 2) splits too",
          body:
            "Inside `count(3, 2)`: candy 3 can join one of the 2 open bags, or open bag 2. The open branch of this call is `count(2, 1)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2, 2)", args: "join branch", state: "active" },
                { name: "count(3, 2)", args: "waiting", state: "waiting" },
                { name: "count(4, 2)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "join", value: "2 × count(2, 2)" },
                { name: "open", value: "count(2, 1)" },
              ],
            },
          ],
        },
        {
          title: "count(2, 2) splits again",
          body:
            "`count(2, 2)`: two candies, two bags. Joining gives `2 × count(1, 2)`; opening gives `count(1, 1)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(1, 2)", args: "join branch", state: "active" },
                { name: "count(2, 2)", args: "waiting", state: "waiting" },
                { name: "count(3, 2)", args: "waiting", state: "waiting" },
                { name: "count(4, 2)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "join", value: "2 × count(1, 2)" },
                { name: "open", value: "count(1, 1)" },
              ],
            },
          ],
        },
        {
          title: "count(1, 2): more bags than candies",
          body:
            "One candy cannot fill two non-empty bags. Compute the guard: `2 > 1` is true, so the call returns 0 without recursing.\n\nThis is the base case that keeps the recursion finite.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(1, 2)", args: "j > i → return 0", state: "returning" },
                { name: "count(2, 2)", args: "waiting", state: "waiting" },
                { name: "count(3, 2)", args: "waiting", state: "waiting" },
                { name: "count(4, 2)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "too-big",
              verdictText: "more bags than candies → 0",
            },
          ],
        },
        {
          title: "count(1, 1) hits i == 0",
          body:
            "Back in `count(2, 2)`, the open branch runs `count(1, 1) = 1 × count(0, 1) + count(0, 0)`.\n\nThe base case `i == 0` answers both instantly: `count(0, 1) = 0` (no candies left but a bag is still required non-empty) and `count(0, 0) = 1` (the empty distribution). So `count(1, 1) = 0 + 1 = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(1, 1)", args: "→ 1", state: "returning" },
                { name: "count(2, 2)", args: "waiting", state: "waiting" },
                { name: "count(3, 2)", args: "waiting", state: "waiting" },
                { name: "count(4, 2)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 × count(0, 1) + count(0, 0)", op: "=", right: "1 × 0 + 1", result: "1" },
          ],
        },
        {
          title: "count(2, 2) = 2 × 0 + 1",
          body:
            "Both children of `count(2, 2)` are known: the join branch returned 0 and the open branch returned 1.\n\n`2 × 0 + 1 = 1`: two candies in two bags is only possible as one candy each.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2, 2)", args: "→ 1", state: "returning" },
                { name: "count(3, 2)", args: "waiting", state: "waiting" },
                { name: "count(4, 2)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2 × count(1, 2) + count(1, 1)", op: "=", right: "2 × 0 + 1", result: "1" },
          ],
        },
        {
          title: "count(2, 1): computed twice",
          body:
            "`count(3, 2)` still needs its open branch: `count(2, 1) = 1 × count(1, 1) + count(1, 0) = 1 × 1 + 0 = 1`.\n\nBut `count(1, 1)` was already solved a moment ago - and it is solved again from scratch. This repeated work is exactly what the DP removes.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Same subproblem, second time",
            text: "The recursion tree recomputes overlapping subproblems. count(1, 1) appears in two branches; in bigger inputs the same cell can appear exponentially many times.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(2, 1)", args: "→ 1", state: "returning" },
                { name: "count(3, 2)", args: "waiting", state: "waiting" },
                { name: "count(4, 2)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 × count(1, 1) + count(1, 0)", op: "=", right: "1 × 1 + 0", result: "1" },
          ],
        },
        {
          title: "count(3, 2) = 3",
          body:
            "Now `count(3, 2)` has both children: `2 × count(2, 2) + count(2, 1) = 2 × 1 + 1 = 3`.\n\nThree ways to put three candies into two bags.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(3, 2)", args: "→ 3", state: "returning" },
                { name: "count(4, 2)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2 × count(2, 2) + count(2, 1)", op: "=", right: "2 × 1 + 1", result: "3" },
          ],
        },
        {
          title: "count(3, 1) = 1",
          body:
            "The last pending branch of the root: `count(3, 1) = 1 × count(2, 1) + count(2, 0)`. The join child was just computed as 1, and `count(2, 0) = 0` because zero bags cannot hold two candies.\n\n`1 × 1 + 0 = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(3, 1)", args: "→ 1", state: "returning" },
                { name: "count(4, 2)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 × count(2, 1) + count(2, 0)", op: "=", right: "1 × 1 + 0", result: "1" },
          ],
        },
        {
          title: "count(4, 2) = 7",
          body:
            "Finally the root: `2 × count(3, 2) + count(3, 1) = 2 × 3 + 1 = 7`. That is exactly the seven distributions listed in the example.\n\nCorrect - but the tree was walked branch by branch, recomputing shared subproblems. (The count is exact; the DP approaches below apply the modulus as they go.)",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count(4, 2)", args: "→ 7", state: "returning" }],
            },
            { kind: "calc", left: "2 × count(3, 2) + count(3, 1)", op: "=", right: "2 × 3 + 1", result: "7" },
            { kind: "answer", label: "return", value: "7", sub: "the Stirling number S(4, 2)" },
          ],
        },
      ],
    },
    {
      id: "dp-table",
      name: "2D DP table",
      tagline: "Fill a table once: dp[i][j] = j · dp[i-1][j] + dp[i-1][j-1].",
      time: "O(n · k)",
      space: "O(n · k)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "dp = (n+1) × (k+1) table of zeros",
        "dp[0][0] = 1",
        "for i in 1..n:",
        "    for j in 1..min(i, k):",
        "        dp[i][j] = (j * dp[i-1][j] + dp[i-1][j-1]) % MOD",
        "return dp[n][k]",
      ],
      code: `def ways_to_distribute(n, k):
    MOD = 10**9 + 7
    dp = [[0] * (k + 1) for _ in range(n + 1)]
    dp[0][0] = 1
    for i in range(1, n + 1):
        for j in range(1, min(i, k) + 1):
            dp[i][j] = (j * dp[i - 1][j] + dp[i - 1][j - 1]) % MOD
    return dp[n][k]`,
      steps: [
        {
          title: "A table of subproblems",
          body:
            "`dp[i][j]` = ways to split `i` candies into exactly `j` non-empty bags. Every cell is computed once from the row above - no call tree.\n\nRows are the candy count `i = 0..4`, columns are the bag count `j = 0..2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "·", "·", "·"],
                ["1", "·", "·", "·"],
                ["2", "·", "·", "·"],
                ["3", "·", "·", "·"],
                ["4", "·", "·", "·"],
              ],
              caption: "dp[4][2] (bottom right) will be the answer",
            },
          ],
        },
        {
          title: "Seed dp[0][0] = 1",
          body:
            "Zero candies into zero bags: one way - the empty distribution. This single 1 is the seed every other cell grows from.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "1", "·", "·"],
                ["1", "·", "·", "·"],
                ["2", "·", "·", "·"],
                ["3", "·", "·", "·"],
                ["4", "·", "·", "·"],
              ],
              states: { "1,1": "found" },
              caption: "dp[0][0] = 1",
            },
          ],
        },
        {
          title: "Row i = 1: dp[1][1] = 1",
          body:
            "For `dp[1][1]`: the one candy either joins the one existing bag (`1 × dp[0][1]`) or opens it (`dp[0][0]`).\n\n`1 × 0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "1", "0", "0"],
                ["1", "0", "1", "·"],
                ["2", "·", "·", "·"],
                ["3", "·", "·", "·"],
                ["4", "·", "·", "·"],
              ],
              states: { "2,2": "active", "1,2": "compare", "1,1": "compare" },
              caption: "target dp[1][1] · sources dp[0][1] and dp[0][0]",
            },
            { kind: "calc", label: "dp[1][1]", left: "1 × dp[0][1] + dp[0][0]", op: "=", right: "1 × 0 + 1", result: "1" },
          ],
        },
        {
          title: "Row i = 2",
          body:
            "`dp[2][1] = 1 × dp[1][1] + dp[1][0] = 1 × 1 + 0 = 1` - two candies can all go in one bag.\n\n`dp[2][2] = 2 × dp[1][2] + dp[1][1] = 2 × 0 + 1 = 1` - or one in each bag.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "1", "0", "0"],
                ["1", "0", "1", "0"],
                ["2", "0", "1", "1"],
                ["3", "·", "·", "·"],
                ["4", "·", "·", "·"],
              ],
              states: { "3,2": "active", "3,3": "active", "2,2": "compare", "2,1": "compare", "2,3": "compare" },
            },
            { kind: "calc", label: "dp[2][1]", left: "1 × dp[1][1] + dp[1][0]", op: "=", right: "1 × 1 + 0", result: "1" },
            { kind: "calc", label: "dp[2][2]", left: "2 × dp[1][2] + dp[1][1]", op: "=", right: "2 × 0 + 1", result: "1" },
          ],
        },
        {
          title: "Row i = 3",
          body:
            "`dp[3][1] = 1 × dp[2][1] + dp[2][0] = 1 × 1 + 0 = 1`.\n\n`dp[3][2] = 2 × dp[2][2] + dp[2][1] = 2 × 1 + 1 = 3` - three candies into two bags has three splits.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "1", "0", "0"],
                ["1", "0", "1", "0"],
                ["2", "0", "1", "1"],
                ["3", "0", "1", "3"],
                ["4", "·", "·", "·"],
              ],
              states: { "4,2": "active", "4,3": "active", "3,2": "compare", "3,1": "compare", "3,3": "compare" },
            },
            { kind: "calc", label: "dp[3][1]", left: "1 × dp[2][1] + dp[2][0]", op: "=", right: "1 × 1 + 0", result: "1" },
            { kind: "calc", label: "dp[3][2]", left: "2 × dp[2][2] + dp[2][1]", op: "=", right: "2 × 1 + 1", result: "3" },
          ],
        },
        {
          title: "Row i = 4",
          body:
            "`dp[4][1] = 1 × dp[3][1] + dp[3][0] = 1 × 1 + 0 = 1`.\n\n`dp[4][2] = 2 × dp[3][2] + dp[3][1] = 2 × 3 + 1 = 7` - the answer appears in the last cell.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "1", "0", "0"],
                ["1", "0", "1", "0"],
                ["2", "0", "1", "1"],
                ["3", "0", "1", "3"],
                ["4", "0", "1", "7"],
              ],
              states: { "5,2": "active", "5,3": "active", "4,2": "compare", "4,1": "compare", "4,3": "compare" },
            },
            { kind: "calc", label: "dp[4][1]", left: "1 × dp[3][1] + dp[3][0]", op: "=", right: "1 × 1 + 0", result: "1" },
            { kind: "calc", label: "dp[4][2]", left: "2 × dp[3][2] + dp[3][1]", op: "=", right: "2 × 3 + 1", result: "7" },
          ],
        },
        {
          title: "Return dp[4][2] = 7",
          body:
            "The bottom-right cell holds the answer: `dp[4][2] = 7`.\n\nEvery cell was filled exactly once, so the whole table costs `n · k` additions instead of an exponential tree.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["i \\ j", "0", "1", "2"],
                ["0", "1", "0", "0"],
                ["1", "0", "1", "0"],
                ["2", "0", "1", "1"],
                ["3", "0", "1", "3"],
                ["4", "0", "1", "7"],
              ],
              states: { "5,3": "found" },
              caption: "the answer cell",
            },
            { kind: "answer", label: "return", value: "7", sub: "O(n · k) time · O(n · k) space" },
          ],
        },
      ],
    },
    {
      id: "one-row-dp",
      name: "1D rolling DP",
      tagline: "The same recurrence with one row: update j backwards so dp[j-1] is still the old row.",
      time: "O(n · k)",
      space: "O(k)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "dp = [0] * (k + 1)",
        "dp[0] = 1                       # seed for the empty prefix",
        "for i in 1..n:",
        "    for j in min(i, k) down to 1:   # backwards!",
        "        dp[j] = (j * dp[j] + dp[j-1]) % MOD",
        "    dp[0] = 0                   # only i = 0 has 0 bags",
        "return dp[k]",
      ],
      code: `def ways_to_distribute(n, k):
    MOD = 10**9 + 7
    dp = [0] * (k + 1)
    dp[0] = 1
    for i in range(1, n + 1):
        for j in range(min(i, k), 0, -1):
            dp[j] = (j * dp[j] + dp[j - 1]) % MOD
        dp[0] = 0
    return dp[k]`,
      steps: [
        {
          title: "One row instead of a table",
          body:
            "After processing `i` candies, `dp[j]` holds `S(i, j)` - exactly one row of the 2D table.\n\nThe next row is written over the same cells, so the whole table collapses to `k + 1` slots.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              caption: "k = 2 → three slots",
            },
          ],
        },
        {
          title: "Seed dp[0] = 1",
          body:
            "This is the `i = 0` row: the empty distribution of 0 candies into 0 bags. It is the only 1 in the seed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0],
              states: { 0: "found" },
              indexLabels: ["j = 0", "j = 1", "j = 2"],
            },
          ],
        },
        {
          title: "i = 1: dp[1] = 1 × 0 + 1",
          body:
            "The first row has a single j: `j = 1`. Compute `dp[1] = 1 × dp[1] + dp[0] = 1 × 0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 0],
              states: { 1: "active", 0: "compare" },
              pointers: [{ name: "j", index: 1 }],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
            },
            { kind: "calc", left: "1 × dp[1] + dp[0]", op: "=", right: "1 × 0 + 1", result: "1" },
          ],
        },
        {
          title: "After the row: dp[0] = 0",
          body:
            "The seed was only valid for `i = 0`. If `dp[0]` stayed 1, every later `dp[1]` would gain a phantom `+1` and become 2.\n\nSo the row ends by zeroing it.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 0],
              states: { 0: "out" },
              indexLabels: ["j = 0", "j = 1", "j = 2"],
              caption: "i = 1 finished",
            },
          ],
        },
        {
          title: "i = 2: j = 2 goes first",
          body:
            "`j` runs **downwards**: 2, then 1. At `j = 2`: `dp[2] = 2 × dp[2] + dp[1] = 2 × 0 + 1 = 1`.\n\nGoing backwards guarantees `dp[1]` is still the previous row's value when it is read.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1],
              states: { 2: "active", 1: "compare" },
              pointers: [{ name: "j", index: 2 }],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
            },
            { kind: "calc", left: "2 × dp[2] + dp[1]", op: "=", right: "2 × 0 + 1", result: "1" },
          ],
        },
        {
          title: "i = 2: then j = 1",
          body:
            "At `j = 1`: `dp[1] = 1 × dp[1] + dp[0] = 1 × 1 + 0 = 1`.\n\nIf the loop went left to right, the `j = 2` step would have read the **new** `dp[1]` instead of the old one - the same row feeding itself.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 1],
              states: { 1: "active", 0: "compare" },
              pointers: [{ name: "j", index: 1 }],
              indexLabels: ["j = 0", "j = 1", "j = 2"],
            },
            { kind: "calc", left: "1 × dp[1] + dp[0]", op: "=", right: "1 × 1 + 0", result: "1" },
          ],
        },
        {
          title: "i = 3: dp[2] = 2 × 1 + 1",
          body:
            "`j = 2`: `dp[2] = 2 × dp[2] + dp[1] = 2 × 1 + 1 = 3`, then `j = 1` keeps `dp[1] = 1`.\n\nThe row now reads `[0, 1, 3]` - identical to row 3 of the 2D table.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 3],
              states: { 2: "active" },
              indexLabels: ["j = 0", "j = 1", "j = 2"],
            },
            { kind: "calc", left: "2 × dp[2] + dp[1]", op: "=", right: "2 × 1 + 1", result: "3" },
          ],
        },
        {
          title: "i = 4: dp[2] = 2 × 3 + 1",
          body:
            "Final row: `dp[2] = 2 × dp[2] + dp[1] = 2 × 3 + 1 = 7`.\n\nReturn `dp[k] = dp[2] = 7` - the same answer as the full table, from three slots instead of fifteen.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 7],
              states: { 2: "found" },
              indexLabels: ["j = 0", "j = 1", "j = 2"],
            },
            { kind: "calc", left: "2 × dp[2] + dp[1]", op: "=", right: "2 × 3 + 1", result: "7" },
            { kind: "answer", label: "return", value: "7", sub: "O(n · k) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "inclusion-exclusion",
      name: "Inclusion-exclusion",
      tagline: "Count assignments onto k labeled bags, then divide by k! because bags are interchangeable.",
      time: "O(k log n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "total = 0",
        "for j in 0..k:                  # j bags forced empty",
        "    term = C(k, j) * (k - j)**n",
        "    total += term if j is even else -term",
        "return total % MOD * inverse(k!) % MOD",
      ],
      code: `from math import comb, factorial
def ways_to_distribute(n, k):
    MOD = 10**9 + 7
    total = 0
    for j in range(k + 1):
        term = comb(k, j) * pow(k - j, n, MOD)
        total += term if j % 2 == 0 else -term
    return total % MOD * pow(factorial(k), MOD - 2, MOD) % MOD`,
      steps: [
        {
          title: "Label the bags first",
          body:
            "Pretend the `k` bags are distinguishable: each of the `n` candies picks one, giving `k^n` assignments - but some bags may stay empty.\n\nInclusion-exclusion removes those: for each `j`, force `j` chosen bags to be empty, count `C(k, j) · (k - j)^n`, and alternate the sign.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "k", value: "2" },
                { name: "total", value: "0" },
              ],
            },
            {
              kind: "array",
              label: "candies",
              values: [1, 2, 3, 4],
              caption: "each candy chooses a labeled bag",
            },
          ],
        },
        {
          title: "j = 0: 1 × 2⁴ = 16",
          body:
            "No bag is forced empty: `C(2, 0) × 2⁴ = 1 × 16 = 16` assignments to two labeled bags.\n\n`j` is even, so the term is added: `total = 16`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "j = 0", left: "C(2, 0) × 2⁴", op: "=", right: "1 × 16", result: "16" },
            { kind: "vars", items: [{ name: "total", value: "16" }] },
          ],
        },
        {
          title: "j = 1: subtract 2 × 1⁴ = 2",
          body:
            "One forced-empty bag: `C(2, 1) × 1⁴ = 2 × 1 = 2`. `j` is odd, so subtract: `total = 16 - 2 = 14`.\n\nThese are the assignments where at least one bag was empty (a candy has only 1 bag to go to).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "j = 1", left: "C(2, 1) × 1⁴", op: "=", right: "2 × 1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "16 − 2 = 14" }] },
          ],
        },
        {
          title: "j = 2: add 1 × 0⁴ = 0",
          body:
            "Both bags forced empty: `C(2, 2) × 0⁴ = 1 × 0 = 0` - no candy can be placed, so nothing is added.\n\n`total = 14` assignments that use **both** labeled bags.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "j = 2", left: "C(2, 2) × 0⁴", op: "=", right: "1 × 0", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "14" }] },
          ],
        },
        {
          title: "Divide by 2!",
          body:
            "Labeled bags over-count: the distribution (1)(2,3,4) appears twice - once with the bags named A/B, once B/A. Every distribution appears exactly `k! = 2` times.\n\n`14 ÷ 2 = 7`. In modular arithmetic the division is a multiplication by `2^(MOD-2) mod MOD` (Fermat's little theorem, valid since `k < MOD`).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "14", op: "÷", right: "2!", result: "7" },
            {
              kind: "hash",
              label: "two labelings of one distribution",
              entries: [
                { key: "A = {1}, B = {2,3,4}", value: "labeling 1" },
                { key: "A = {2,3,4}, B = {1}", value: "labeling 2" },
              ],
            },
          ],
        },
        {
          title: "Return 7",
          body:
            "Modulo arithmetic returns 7. The loop ran `k + 1` times with a `log n` power each - no table at all.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "7", sub: "O(k log n) time · O(1) space" }],
        },
      ],
    },
  ],
};
