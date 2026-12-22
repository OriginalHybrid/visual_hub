import type { Lesson } from "../../lib/types";

export const minimumCostTreeFromLeafValues: Lesson = {
  question: 1130,
  statement:
    "Given an array `arr` of positive integers, consider every binary tree where each node has 0 or 2 children and the leaves are exactly `arr` in order. Each non-leaf node's value is the product of the largest leaf in its left subtree and the largest leaf in its right subtree. Return the smallest possible sum of all non-leaf node values.",
  example: {
    input: "arr = [6, 2, 4]",
    output: "32",
    explanation:
      "Split 6 | [2, 4]: the inner node costs 2 × 4 = 8 and the root costs 6 × 4 = 24, total 32. Splitting [6, 2] | 4 costs 12 + 24 = 36.",
  },
  tags: ["Array", "Dynamic Programming", "Stack", "Greedy"],
  approaches: [
    {
      id: "interval-dp",
      name: "Interval DP",
      tagline: "Try every top split for every range; shorter ranges are already solved, so each split is just three numbers.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "mx[i][j] = max(arr[i..j])   # tabulate first",
        "dp = n×n zeros (a single leaf costs nothing)",
        "for length in 2..n:",
        "    for i in 0..n-length:",
        "        j = i + length - 1",
        "        dp[i][j] = ∞",
        "        for k in i..j-1:   # top split between k and k+1",
        "            cost = dp[i][k] + dp[k+1][j] + mx[i][k] * mx[k+1][j]",
        "            dp[i][j] = min(dp[i][j], cost)",
        "return dp[0][n-1]",
      ],
      code: `def mct_from_leaf_values(arr):
    n = len(arr)
    mx = [[0] * n for _ in range(n)]        # mx[i][j] = max(arr[i..j])
    for i in range(n):
        mx[i][i] = arr[i]
        for j in range(i + 1, n):
            mx[i][j] = max(mx[i][j - 1], arr[j])
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            dp[i][j] = float("inf")
            for k in range(i, j):
                cost = dp[i][k] + dp[k + 1][j] + mx[i][k] * mx[k + 1][j]
                dp[i][j] = min(dp[i][j], cost)
    return dp[0][n - 1]`,
      steps: [
        {
          title: "Tabulate every range maximum",
          body:
            "The DP needs `max(arr[i..j])` over and over, so compute it once: `mx[i][i] = arr[i]`, and each longer range extends the previous one - `mx[i][j] = max(mx[i][j-1], arr[j])`.\n\nFor [6, 2, 4]: row 0 = [6, 6, 6], row 1 = [·, 2, 4], row 2 = [·, ·, 4].",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            { kind: "array", label: "arr", values: [6, 2, 4] },
            {
              kind: "matrix",
              label: "mx",
              rows: [
                [6, 6, 6],
                ["·", 2, 4],
                ["·", "·", 4],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,1": "found", "1,2": "found", "2,2": "found" },
              caption: "mx[i][j] = max of arr[i..j] · filled in O(n²)",
            },
          ],
        },
        {
          title: "dp: a single leaf is free",
          body:
            "`dp[i][j]` = cheapest tree for `arr[i..j]`. A range holding one leaf needs no merge, so the diagonal is 0; every longer range starts at ∞ when its turn comes.\n\nAny tree over `arr[i..j]` has a top split: leaves `i..k` left, `k+1..j` right. The root costs `mx[i][k] × mx[k+1][j]`, and the two halves are independent subproblems.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "·", "·"],
                ["·", 0, "·"],
                ["·", "·", 0],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found" },
              caption: "dp[i][j] = min cost for arr[i..j]",
            },
          ],
        },
        {
          title: "Length 2 · [6, 2]: 6 × 2",
          body:
            "Shorter ranges first. For `i = 0, j = 1` the only split is `k = 0`: `mx[0][0] = 6` and `mx[1][1] = 2`, so the root costs `6 × 2 = 12`.\n\nBoth halves are single leaves: `cost = 0 + 0 + 12 = 12`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "arr", values: [6, 2, 4], states: { 0: "active", 1: "compare" } },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, "·", "·"],
                ["·", 0, "·"],
                ["·", "·", 0],
              ],
              states: { "0,0": "found", "1,1": "found", "0,1": "compare" },
            },
            { kind: "calc", label: "root = mx[0][0] × mx[1][1]", left: "6", op: "×", right: "2", result: "12" },
            {
              kind: "vars",
              items: [
                { name: "dp[0][0] + dp[1][1]", value: "0 + 0" },
                { name: "cost", value: "0 + 0 + 12 = 12" },
              ],
            },
          ],
        },
        {
          title: "dp[0][1] = 12",
          body: "`dp[0][1]` held ∞, so the candidate 12 wins: merging the pair [6, 2] costs 12.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 12, "·"],
                ["·", 0, "·"],
                ["·", "·", 0],
              ],
              states: { "0,1": "found" },
            },
            { kind: "calc", left: "12", op: "<", right: "∞", result: "True", verdict: "match", verdictText: "new best for dp[0][1]" },
          ],
        },
        {
          title: "Length 2 · [2, 4]: 2 × 4",
          body:
            "Next range `i = 1, j = 2`, split `k = 1`: `mx[1][1] = 2` and `mx[2][2] = 4`.\n\n`2 × 4 = 8`, and both halves are single leaves, so `cost = 0 + 0 + 8 = 8`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "arr", values: [6, 2, 4], states: { 1: "active", 2: "compare" } },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 12, "·"],
                ["·", 0, "·"],
                ["·", "·", 0],
              ],
              states: { "1,1": "found", "2,2": "found", "1,2": "compare" },
            },
            { kind: "calc", label: "root = mx[1][1] × mx[2][2]", left: "2", op: "×", right: "4", result: "8" },
            { kind: "vars", items: [{ name: "cost", value: "0 + 0 + 8 = 8" }] },
          ],
        },
        {
          title: "dp[1][2] = 8",
          body: "8 < ∞, so store it. The range [2, 4] is settled at 8.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 12, "·"],
                ["·", 0, 8],
                ["·", "·", 0],
              ],
              states: { "1,2": "found" },
            },
            { kind: "calc", left: "8", op: "<", right: "∞", result: "True", verdict: "match", verdictText: "new best for dp[1][2]" },
          ],
        },
        {
          title: "Length 3 · k = 0: 0 + 8 + 24 = 32",
          body:
            "Now the full range [6, 2, 4]. Split `k = 0`: root `mx[0][0] × mx[1][2] = 6 × 4 = 24`.\n\nAdd the sub-costs `dp[0][0] = 0` and `dp[1][2] = 8`: `cost = 0 + 8 + 24 = 32`, better than ∞.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "arr", values: [6, 2, 4], states: { 0: "active", 1: "compare", 2: "compare" } },
            {
              kind: "matrix",
              label: "mx",
              rows: [
                [6, 6, 6],
                ["·", 2, 4],
                ["·", "·", 4],
              ],
              states: { "0,0": "found", "1,2": "found" },
              caption: "left max 6 · right max 4",
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 12, "·"],
                ["·", 0, 8],
                ["·", "·", 0],
              ],
              states: { "0,0": "found", "1,2": "found", "0,2": "compare" },
            },
            { kind: "calc", label: "root cost", left: "6", op: "×", right: "4", result: "24" },
            { kind: "calc", label: "cost", left: "0 + 8", op: "+", right: "24", result: "32" },
          ],
        },
        {
          title: "dp[0][2] = 32 (best so far)",
          body: "32 < ∞ → store it. The full range currently costs 32.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 12, 32],
                ["·", 0, 8],
                ["·", "·", 0],
              ],
              states: { "0,2": "found" },
            },
            { kind: "calc", left: "32", op: "<", right: "∞", result: "True", verdict: "match", verdictText: "new best for dp[0][2]" },
          ],
        },
        {
          title: "k = 1: 12 + 0 + 24 = 36",
          body:
            "The other split: root `mx[0][1] × mx[2][2] = 6 × 4 = 24` again.\n\nBut now the left subproblem costs `dp[0][1] = 12` and the right one is a single leaf: `cost = 12 + 0 + 24 = 36`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "arr", values: [6, 2, 4], states: { 0: "compare", 1: "compare", 2: "active" } },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 12, 32],
                ["·", 0, 8],
                ["·", "·", 0],
              ],
              states: { "0,1": "found", "2,2": "found", "0,2": "compare" },
            },
            { kind: "calc", label: "root cost", left: "6", op: "×", right: "4", result: "24" },
            { kind: "calc", label: "cost", left: "12 + 0", op: "+", right: "24", result: "36" },
          ],
        },
        {
          title: "36 > 32 → keep 32",
          body: "The minimum keeps the better candidate: `dp[0][2] = min(32, 36) = 32`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 12, 32],
                ["·", 0, 8],
                ["·", "·", 0],
              ],
              states: { "0,2": "found" },
            },
            { kind: "calc", left: "36", op: "<", right: "32", result: "False", verdict: "too-big", verdictText: "keep 32" },
          ],
        },
        {
          title: "Return dp[0][2] = 32",
          body:
            "All ranges are filled and the answer sits in the top-right corner. Every split of every range was tried: O(n²) ranges × O(n) splits.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                [0, 12, 32],
                ["·", 0, 8],
                ["·", "·", 0],
              ],
              states: { "0,2": "found" },
            },
            { kind: "answer", label: "return", value: "32", sub: "O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "greedy-smallest",
      name: "Merge the smallest first",
      tagline: "The smallest leaf is cheapest to consume - merge it with its smaller neighbor and repeat.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "a = arr[:] · total = 0",
        "while len(a) > 1:",
        "    i = index of the smallest value",
        "    left = neighbor left of i, or ∞",
        "    right = neighbor right of i, or ∞",
        "    total += a[i] * min(left, right)",
        "    remove a[i]",
        "return total",
      ],
      code: `def mct_from_leaf_values(arr):
    a = arr[:]
    total = 0
    while len(a) > 1:
        i = a.index(min(a))
        left = a[i - 1] if i > 0 else float("inf")
        right = a[i + 1] if i + 1 < len(a) else float("inf")
        total += a[i] * min(left, right)
        a.pop(i)
    return total`,
      steps: [
        {
          title: "Peel off the smallest leaf",
          body:
            "Every merge consumes one leaf, and the smallest leaf is the cheapest to consume: it costs `smallest × partner`, so we want the smallest possible partner.\n\nIn [6, 2, 4] the smallest value is 2 at index 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "a", values: [6, 2, 4], states: { 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "min", value: "2", state: "found" },
                { name: "index", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Neighbors of 2: 6 and 4",
          body: "A leaf can only merge with a neighbor adjacent to it in the current array. Left of index 1 is 6, right of index 1 is 4.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "a", values: [6, 2, 4], states: { 0: "compare", 1: "active", 2: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "left", value: "6" },
                { name: "right", value: "4" },
              ],
            },
          ],
        },
        {
          title: "min(6, 4) = 4 → 2 × 4 = 8",
          body:
            "The partner is the smaller neighbor: `min(6, 4) = 4`. Adding `2 × 4 = 8` to `total` (still 0) gives 8.\n\nUsing 4 can only be cheaper than using 6 - 2 must merge with something, and 4 is the cheapest available something.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "a", values: [6, 2, 4], states: { 0: "compare", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "min(left, right)", value: "4", state: "new" }] },
            { kind: "calc", left: "2", op: "×", right: "4", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "0 + 8 = 8", state: "new" }] },
          ],
        },
        {
          title: "Remove 2 → [6, 4]",
          body: "The smallest leaf is consumed and the array shrinks. `total = 8` is locked in.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "a", values: [6, 4] },
            { kind: "vars", items: [{ name: "total", value: "8" }] },
          ],
        },
        {
          title: "Next smallest: 4",
          body:
            "Again find the minimum of the remaining array: 4 at index 1. Its left neighbor is 6; there is no right neighbor, so that side counts as ∞.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "a", values: [6, 4], states: { 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "min", value: "4", state: "found" },
                { name: "index", value: "1" },
              ],
            },
          ],
        },
        {
          title: "min(6, ∞) = 6 → 4 × 6 = 24",
          body: "The only real neighbor is 6, so the partner is `min(6, ∞) = 6`. Add `4 × 6 = 24`: `total = 8 + 24 = 32`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "a", values: [6, 4], states: { 0: "compare", 1: "found" } },
            { kind: "vars", items: [{ name: "min(left, right)", value: "6", state: "new" }] },
            { kind: "calc", left: "4", op: "×", right: "6", result: "24" },
            { kind: "vars", items: [{ name: "total", value: "8 + 24 = 32", state: "new" }] },
          ],
        },
        {
          title: "Remove 4 → one value left",
          body: "The array is [6]. `len(a) > 1` is now false, so the loop ends - a single leaf needs no merge.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "a", values: [6] },
            { kind: "vars", items: [{ name: "total", value: "32" }] },
          ],
        },
        {
          title: "Return 32",
          body: "Sum of every merge: 8 + 24 = 32 - the same optimum the DP found, without trying any split.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "32", sub: "O(n²) time · O(n) space" }],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "One decreasing stack; a bigger value arriving settles every trapped top at once, with its cheaper neighbor.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = 0",
        "stk = [∞]   # sentinel: guarantees a left neighbor",
        "for x in arr:",
        "    while stk[-1] <= x:",
        "        mid = stk.pop()",
        "        result += mid * min(stk[-1], x)",
        "    stk.append(x)",
        "while len(stk) > 2:",
        "    mid = stk.pop()",
        "    result += mid * stk[-1]",
        "return result",
      ],
      code: `def mct_from_leaf_values(arr):
    result = 0
    stk = [float("inf")]
    for x in arr:
        while stk[-1] <= x:
            mid = stk.pop()
            result += mid * min(stk[-1], x)
        stk.append(x)
    while len(stk) > 2:
        mid = stk.pop()
        result += mid * stk[-1]
    return result`,
      steps: [
        {
          title: "A decreasing stack with a sentinel",
          body:
            "The stack keeps values in decreasing order from bottom to top, with an ∞ sentinel at the bottom so even the first real value has a left neighbor.\n\nWhen `x` arrives, every top ≤ x is trapped between a bigger value on its left and `x` on its right - it should merge with the smaller of the two.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "∞", state: "muted" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "result", value: "0" }] },
          ],
        },
        {
          title: "x = 6: ∞ ≤ 6 is false → push",
          body:
            "Compare the top with the incoming value before doing anything. ∞ is not ≤ 6, so the while loop is skipped.\n\nPush 6 - the stack stays decreasing: [∞, 6].",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "∞", op: "≤", right: "6", result: "False", verdictText: "no pop" },
            { kind: "stack", label: "stack", items: [{ value: "∞", state: "muted" }, { value: "6", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "x = 2: 6 ≤ 2 is false → push",
          body: "6 is not ≤ 2, so 2 simply joins on top: [∞, 6, 2]. Nothing is settled yet - 2 may still be smaller than what comes next.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "6", op: "≤", right: "2", result: "False", verdictText: "no pop" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "∞", state: "muted" }, { value: "6" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "x = 4: 2 ≤ 4 → pop",
          body:
            "Now the top 2 **is** ≤ 4. This is 2's moment: it sits between 6 on the left and 4 on the right, so it will merge with `min(6, 4)`.\n\nFirst only the comparison - the pop and its cost come next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2", op: "≤", right: "4", result: "True", verdict: "match", verdictText: "top trapped → pop" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "∞", state: "muted" }, { value: "6" }, { value: "2", state: "compare" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "min(6, 4) = 4 → 2 × 4 = 8",
          body:
            "Pop 2: the new top is 6 and the incoming value is 4, so the smaller neighbor is 4.\n\nAdd `2 × 4 = 8` to `result`; the stack becomes [∞, 6].",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "∞", state: "muted" }, { value: "6", state: "compare" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "mid", value: "2" },
                { name: "min(6, 4)", value: "4", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "4", result: "8" },
            { kind: "vars", items: [{ name: "result", value: "8", state: "new" }] },
          ],
        },
        {
          title: "6 ≤ 4 is false → push 4",
          body: "The while loop checks again: 6 is not ≤ 4, so it stops. Push 4: [∞, 6, 4].",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "6", op: "≤", right: "4", result: "False", verdictText: "stop popping" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "∞", state: "muted" }, { value: "6" }, { value: "4", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Array done → drain: 4 × 6 = 24",
          body:
            "No more values arrive, so the rest is drained: while more than two items remain, pop the top and multiply it by the new top.\n\nPop 4 → `4 × 6 = 24`, so `result = 8 + 24 = 32`. The stack is [∞, 6], length 2 → stop.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "∞", state: "muted" }, { value: "6", state: "compare" }], topLabel: "top" },
            { kind: "calc", left: "4", op: "×", right: "6", result: "24" },
            { kind: "vars", items: [{ name: "result", value: "8 + 24 = 32", state: "new" }] },
          ],
        },
        {
          title: "Return 32",
          body: "Every value is pushed once and popped at most once → O(n). The sentinel ∞ is never popped; it only guarantees that a left neighbor exists.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "32", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
