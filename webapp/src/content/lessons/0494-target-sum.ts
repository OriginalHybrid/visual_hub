import type { Lesson } from "../../lib/types";

export const targetSum: Lesson = {
  question: 494,
  statement:
    "You are given an integer array `nums` and an integer `target`. Put a `+` or `-` sign before each number and count how many expressions evaluate to `target`.",
  example: {
    input: "nums = [1, 1, 1, 1, 1], target = 3",
    output: "5",
    explanation: "Exactly one of the five 1s is negated, so there are 5 expressions - e.g. +1 +1 +1 +1 −1 = 3.",
  },
  tags: ["Array", "Dynamic Programming", "Backtracking", "Memoization"],
  approaches: [
    {
      id: "brute-force-recursion",
      name: "Brute force recursion",
      tagline: "Try both signs for every number and count the leaves that land on target.",
      time: "O(2ⁿ)",
      space: "O(n) call stack",
      pseudocode: [
        "dfs(i, total):",
        "    if i == n: return 1 if total == target else 0",
        "    plus = dfs(i+1, total + nums[i])",
        "    minus = dfs(i+1, total - nums[i])",
        "    return plus + minus",
        "return dfs(0, 0)",
      ],
      code: `def find_target_sum_ways(nums, target):
    def dfs(i, total):
        if i == len(nums):
            return 1 if total == target else 0
        return dfs(i + 1, total + nums[i]) + dfs(i + 1, total - nums[i])
    return dfs(0, 0)`,
      steps: [
        {
          title: "dfs(0, 0) branches two ways",
          body:
            "Try every sign assignment with recursion: `dfs(i, total)` decides the sign of `nums[i]`, then moves on. A leaf (`i == n`) is one complete expression.\n\nAt the root total is 0, and there are two choices: `0 + 1 = 1` or `0 − 1 = −1`. With n = 5 the tree has 2⁵ = 32 leaves - one per expression.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0, total=0", state: "active" }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1" },
            {
              kind: "vars",
              items: [
                { name: "target", value: "3" },
                { name: "n", value: "5" },
                { name: "leaves", value: "32" },
              ],
            },
          ],
        },
        {
          title: "Follow +: dfs(1, 1) → 2 or 0",
          body:
            "Python evaluates the plus call first. Inside `dfs(1, 1)` the same split happens: `1 + 1 = 2` and `1 − 1 = 0`.\n\nNo leaf yet - each frame waits for both children before it can add them.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=1, total=1", state: "active" },
                { name: "dfs", args: "i=0, total=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Four pluses deep: total 4",
          body:
            "Keeping to the leftmost branch: `dfs(2, 2)` → `dfs(3, 3)` → `dfs(4, 4)`. The stack is five frames deep.\n\nAt `i = 4` the last 1 still branches: `4 + 1 = 5` and `4 − 1 = 3`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=4, total=4", state: "active" },
                { name: "dfs", args: "i=3, total=3", state: "waiting" },
                { name: "dfs", args: "i=2, total=2", state: "waiting" },
                { name: "dfs", args: "i=1, total=1", state: "waiting" },
                { name: "dfs", args: "i=0, total=0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Leaf 5: 5 == 3 is false → 0",
          body:
            "First leaf reached: every sign was `+`, so total 5. The base case returns `1 if total == target else 0`: `5 == 3` is false, so 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=5, total=5 → 0", state: "returning" },
                { name: "dfs", args: "i=4, total=4", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "5 ≠ 3 → this expression fails",
            },
          ],
        },
        {
          title: "Leaf 3: 3 == 3 → 1",
          body:
            "The sibling leaf flips only the last sign: `+1 +1 +1 +1 −1 = 3`. `3 == 3` is true → it counts as 1.\n\nThis leaf is the expression `4 + (−1)`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=5, total=3 → 1", state: "returning" },
                { name: "dfs", args: "i=4, total=4", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "one expression found",
            },
          ],
        },
        {
          title: "Unwind: dfs(4, 4) = 0 + 1 = 1",
          body: "`dfs(4, 4)` now has both children's results and adds them: `0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=4, total=4 → 1", state: "returning" },
                { name: "dfs", args: "i=3, total=3", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Which leaves reach 3?",
          body:
            "A leaf total is `(#plus) − (#minus)`, and the signs always cover 5 numbers: with k pluses the total is `k − (5 − k) = 2k − 5`. Setting `2k − 5 = 3` gives `k = 4`.\n\nSo an expression reaches 3 exactly when four of the five 1s are positive: `4 − 1 = 3`. There are 5 ways to choose which one is negative.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "total", left: "2 × 4", op: "−", right: "5", result: "3" },
            { kind: "calc", label: "four + and one −", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "pluses k", value: "4", state: "found" },
                { name: "expressions", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return dfs(0, 0) = 5",
          body:
            "The recursion visits all 32 leaves and 5 of them return 1. Exponential work for an answer that only depends on counts - the next approaches fix that.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 1, 1, 1] },
            { kind: "answer", label: "return", value: "5", sub: "5 of 32 expressions" },
          ],
        },
      ],
    },
    {
      id: "memoization",
      name: "Memoization (top-down DP)",
      tagline: "Cache each (i, total) state the first time it is solved - different sign orders reuse the same state.",
      time: "O(n · S)",
      space: "O(n · S)",
      pseudocode: [
        "dfs(i, total):",
        "    if i == n: return 1 if total == target else 0",
        "    key = (i, total)",
        "    if key in memo: return memo[key]",
        "    memo[key] = dfs(i+1, total+nums[i]) + dfs(i+1, total-nums[i])",
        "    return memo[key]",
        "return dfs(0, 0)",
      ],
      code: `def find_target_sum_ways(nums, target):
    memo = {}
    def dfs(i, total):
        if i == len(nums):
            return 1 if total == target else 0
        key = (i, total)
        if key in memo:
            return memo[key]
        memo[key] = dfs(i + 1, total + nums[i]) + dfs(i + 1, total - nums[i])
        return memo[key]
    return dfs(0, 0)`,
      steps: [
        {
          title: "Same recursion + a cache",
          body:
            "Every state is `(i, total)`. Different sign orders reach the same state: at `i = 2`, one plus and one minus (in either order) both give total 0. Memoizing on `(i, total)` computes each state once.\n\nAt the root, key `(0, 0)` is not in the empty memo - miss.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0, total=0", state: "active" }],
            },
            { kind: "hash", label: "memo (i, total) → ways", entries: [], emptyHint: "nothing cached yet" },
          ],
        },
        {
          title: "Descend: (1,1), (2,2), (3,3), (4,4)",
          body:
            "All four keys are new, so each frame recurses into its plus child. The memo stays empty - entries are written only when a call finishes.\n\nFrom `(4, 4)` the leaves are `(5, 5) → 0` and `(5, 3) → 1`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=4, total=4", state: "active" },
                { name: "dfs", args: "i=3, total=3", state: "waiting" },
                { name: "dfs", args: "i=2, total=2", state: "waiting" },
                { name: "dfs", args: "i=1, total=1", state: "waiting" },
                { name: "dfs", args: "i=0, total=0", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo (i, total) → ways", entries: [], emptyHint: "still empty - nothing returned yet" },
          ],
        },
        {
          title: "memo[(4, 4)] = 0 + 1 = 1",
          body:
            "The two leaves compare `5 == 3` (false → 0) and `3 == 3` (true → 1). Their parent stores the sum: `memo[(4, 4)] = 1`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=4, total=4 → 1", state: "returning" },
                { name: "dfs", args: "i=3, total=3", state: "waiting" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "memo (i, total) → ways",
              entries: [{ key: "(4, 4)", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "(4, 2) = 1, then (3, 3) = 1 + 1 = 2",
          body:
            "The next child `(4, 2)` explores leaves `(5, 3)` and `(5, 1)`: `1 + 0 = 1`, stored. Now `(3, 3)` has both children: `1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=3, total=3 → 2", state: "returning" },
                { name: "dfs", args: "i=2, total=2", state: "waiting" },
              ],
            },
            { kind: "calc", label: "memo[(4, 2)]", left: "1", op: "+", right: "0", result: "1" },
            { kind: "calc", label: "memo[(3, 3)]", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo (i, total) → ways",
              entries: [
                { key: "(4, 4)", value: "1" },
                { key: "(4, 2)", value: "1", state: "new" },
                { key: "(3, 3)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "(3, 1) asks for (4, 2) → HIT",
          body:
            "`(3, 1)` computes its children: plus gives `(4, 2)` - already in the memo, so line 8 returns 1 immediately instead of exploring the subtree again.\n\nThe row turns green: a cache hit replaces a whole subtree.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=3, total=1", state: "active" },
                { name: "dfs", args: "i=2, total=2", state: "waiting" },
                { name: "dfs", args: "i=1, total=1", state: "waiting" },
                { name: "dfs", args: "i=0, total=0", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "memo (i, total) → ways",
              entries: [
                { key: "(4, 4)", value: "1" },
                { key: "(4, 2)", value: "1", state: "found" },
                { key: "(3, 3)", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "hit", value: "(4, 2) → 1", state: "found" }] },
          ],
        },
        {
          title: "(2, 0) reuses (3, 1) = 1",
          body:
            "`(3, 1)` finishes with `1 + 0 = 1` (its minus child `(4, 0)` gives 0), so `memo[(3, 1)] = 1`. Then the sibling `(2, 0)` asks for `(3, 1)`: another hit.\n\nIts minus branch `(3, −1)` also hits `(4, 0) = 0`, so `memo[(2, 0)] = 1 + 0 = 1`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "memo (i, total) → ways",
              entries: [
                { key: "(3, 1)", value: "1", state: "found" },
                { key: "(4, 0)", value: "0", state: "found" },
                { key: "(2, 0)", value: "1", state: "new" },
              ],
            },
            { kind: "calc", label: "memo[(3, 1)]", left: "1", op: "+", right: "0", result: "1" },
            { kind: "calc", label: "memo[(2, 0)]", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "Unwind: (2, 2) = 3, (1, 1) = 4",
          body: "`(2, 2)` adds plus 2 and minus 1 → `2 + 1 = 3`. Then `(1, 1)` adds `3 + 1 = 4`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "memo[(2, 2)]", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "memo[(1, 1)]", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "hash",
              label: "memo (i, total) → ways",
              entries: [
                { key: "(2, 2)", value: "3", state: "new" },
                { key: "(1, 1)", value: "4", state: "new" },
                { key: "(3, 3)", value: "2" },
                { key: "(2, 0)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Root: 4 + 1 = 5",
          body:
            "The minus subtree of the root reuses `(2, 0) = 1` and finishes with 1. Finally `(0, 0) = 4 + 1 = 5`.\n\nOnly 15 internal states get cached - the 32 leaves collapse onto them.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "dfs(1, −1)", left: "1", op: "+", right: "0", result: "1" },
            { kind: "calc", label: "dfs(0, 0)", left: "4", op: "+", right: "1", result: "5" },
            { kind: "answer", label: "return", value: "5", sub: "O(n · S) states" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Build a map total → ways one number at a time; every sign choice adds its ways to a new total.",
      time: "O(n · S)",
      space: "O(S)",
      pseudocode: [
        "dp = {0: 1}",
        "for x in nums:",
        "    nxt = {}",
        "    for total, ways in dp.items():",
        "        nxt[total + x] += ways",
        "        nxt[total - x] += ways",
        "    dp = nxt",
        "return dp.get(target, 0)",
      ],
      code: `def find_target_sum_ways(nums, target):
    dp = {0: 1}
    for x in nums:
        nxt = {}
        for total, ways in dp.items():
            nxt[total + x] = nxt.get(total + x, 0) + ways
            nxt[total - x] = nxt.get(total - x, 0) + ways
        dp = nxt
    return dp.get(target, 0)`,
      steps: [
        {
          title: "dp = {0: 1}",
          body:
            "Flip the recursion around: build a map `total → number of ways` one number at a time. Before any number, only total 0 exists, in exactly 1 way (the empty expression).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 1, 1, 1] },
            { kind: "hash", label: "dp (total → ways)", entries: [{ key: "0", value: "1" }] },
          ],
        },
        {
          title: "x = 1: 0 + 1 = 1 and 0 − 1 = −1",
          body:
            "For the only entry both signs create a new total: `0 + 1 = 1` and `0 − 1 = −1`, each with 1 way. `dp` becomes `{1: 1, −1: 1}`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1" },
            {
              kind: "hash",
              label: "dp (total → ways)",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "−1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "x = 1 again: totals collide",
          body:
            "From 1: `1 + 1 = 2` and `1 − 1 = 0`. From −1: `−1 + 1 = 0` and `−1 − 1 = −2`.\n\nTotal 0 is reached twice, so `nxt[0] = 1 + 1 = 2`. `dp` becomes `{2: 1, 0: 2, −2: 1}`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", left: "−1", op: "+", right: "1", result: "0" },
            { kind: "calc", label: "nxt[0]", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "two paths meet" },
            {
              kind: "hash",
              label: "dp (total → ways)",
              entries: [
                { key: "2", value: "1" },
                { key: "0", value: "2", state: "active" },
                { key: "−2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Third 1: dp[1] = 1 + 2 = 3",
          body:
            "Total 1 can come from `2 − 1` (1 way) or `0 + 1` (2 ways): `1 + 2 = 3`. `dp` becomes `{3: 1, 1: 3, −1: 3, −3: 1}` - still symmetric around 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "dp[1]", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "hash",
              label: "dp (total → ways)",
              entries: [
                { key: "3", value: "1" },
                { key: "1", value: "3", state: "active" },
                { key: "−1", value: "3", state: "active" },
                { key: "−3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Fourth 1: dp[2] = 1 + 3 = 4",
          body:
            "`2` comes from `3 − 1` (1 way) plus `1 + 1` (3 ways): `1 + 3 = 4`. `dp` becomes `{4: 1, 2: 4, 0: 6, −2: 4, −4: 1}` - note `dp[0] = 3 + 3 = 6`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "dp[2]", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "hash",
              label: "dp (total → ways)",
              entries: [
                { key: "4", value: "1" },
                { key: "2", value: "4", state: "active" },
                { key: "0", value: "6" },
                { key: "−2", value: "4" },
                { key: "−4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Fifth 1: dp[3] = 1 + 4 = 5",
          body:
            "`3` comes from `4 − 1` (1 way) plus `2 + 1` (4 ways): `1 + 4 = 5`. `dp` becomes `{5: 1, 3: 5, 1: 10, −1: 10, −3: 5, −5: 1}`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "1", result: "1" },
            { kind: "calc", label: "dp[3]", left: "1", op: "+", right: "4", result: "5", verdict: "match", verdictText: "the answer" },
            {
              kind: "hash",
              label: "dp (total → ways)",
              entries: [
                { key: "5", value: "1" },
                { key: "3", value: "5", state: "found" },
                { key: "1", value: "10" },
                { key: "−1", value: "10" },
                { key: "−3", value: "5" },
                { key: "−5", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return dp.get(3, 0) = 5",
          body:
            "After all five numbers the map holds 6 totals; looking up 3 gives 5. Each layer has at most `2i + 1` totals with O(1) dict work each: O(n · S) time, O(S) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "5", sub: "O(n · S) time · O(S) space" },
          ],
        },
      ],
    },
    {
      id: "subset-sum",
      name: "Subset-sum reduction",
      tagline: "A sign split is a choice of which numbers get +, so count subsets summing to (target + total) // 2.",
      time: "O(n · P)",
      space: "O(P)",
      pseudocode: [
        "total = sum(nums)",
        "P = (target + total) // 2",
        "if abs(target) > total or (target + total) is odd: return 0",
        "dp = [0] * (P + 1); dp[0] = 1",
        "for x in nums:",
        "    for s from P down to x:",
        "        dp[s] += dp[s - x]",
        "return dp[P]",
      ],
      code: `def find_target_sum_ways(nums, target):
    total = sum(nums)
    if abs(target) > total or (target + total) % 2:
        return 0
    P = (target + total) // 2
    dp = [0] * (P + 1)
    dp[0] = 1
    for x in nums:
        for s in range(P, x - 1, -1):
            dp[s] += dp[s - x]
    return dp[P]`,
      steps: [
        {
          title: "Rewrite the expression as two groups",
          body:
            "Let `P` be the sum of the numbers with `+` and `N` the sum of the ones with `−`. Then `P + N = total` (every number is used once) and `P − N = target` (the expression's value).\n\nHere `total = 1 + 1 + 1 + 1 + 1 = 5`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 1, 1, 1, 1] },
            { kind: "calc", label: "P + N = total", left: "P", op: "+", right: "N", result: "5" },
            { kind: "calc", label: "P − N = target", left: "P", op: "−", right: "N", result: "3" },
            { kind: "vars", items: [{ name: "target", value: "3" }] },
          ],
        },
        {
          title: "Guard: target + total must be even",
          body:
            "Adding the two equations cancels N: `2P = target + total = 8`. If that were odd, no integer P could exist and the answer is 0. For example target 2 gives `2 + 5 = 7`, and `7 % 2 = 1` - impossible.\n\nAlso `abs(target) > total` means no expression can reach it. Here `8 % 2 = 0`, so continue.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "impossible case", left: "2", op: "+", right: "5", result: "7" },
            { kind: "calc", left: "7", op: "%", right: "2", result: "1", verdict: "too-big", verdictText: "odd → return 0" },
            { kind: "calc", label: "our case", left: "8", op: "%", right: "2", result: "0", verdict: "match", verdictText: "even → continue" },
          ],
        },
        {
          title: "P = 8 // 2 = 4",
          body:
            "Solve for the plus-sum: `P = 8 // 2 = 4`. So the task becomes: count the subsets of `nums` whose sum is 4 - a plain subset-sum count.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "8", op: "//", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "P", value: "4", state: "found" }] },
          ],
        },
        {
          title: "dp[s] = ways to sum to s",
          body:
            "Start `dp = [1, 0, 0, 0, 0]`: `dp[0] = 1` (the empty subset), every other sum impossible so far. Process each number and update sums **backwards**, so each number is used at most once per subset.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp (sum → subsets)",
              values: [1, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "x = 1: dp[1] += dp[0] = 1",
          body:
            "Walk `s` from 4 down to 1. For s = 4, 3, 2 the source `dp[s − 1]` is still 0. For s = 1: `dp[1] += dp[0] = 0 + 1 = 1`.\n\nGoing backwards matters: forwards, this fresh 1 would be reused within the same number.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "array",
              label: "dp (sum → subsets)",
              values: [1, 1, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "x = 1 again: dp[2] = 1, dp[1] = 2",
          body:
            "Backwards from 4: `dp[2] += dp[1] = 0 + 1 = 1` (the old dp[1]), then `dp[1] += dp[0] = 1 + 1 = 2`.\n\n`dp` is now `[1, 2, 1, 0, 0]` - binomial coefficients for choosing from two 1s.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "array",
              label: "dp (sum → subsets)",
              values: [1, 2, 1, 0, 0],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 1: "visited", 2: "active" },
            },
          ],
        },
        {
          title: "After all five: [1, 5, 10, 10, 5]",
          body:
            "Each 1 spreads the counts one cell further: after five numbers `dp[s]` is C(5, s), the fifth row of Pascal's triangle.\n\n`dp[4] = 5` - exactly the five subsets that leave out one 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp (sum → subsets)",
              values: [1, 5, 10, 10, 5],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
            },
          ],
        },
        {
          title: "Return dp[4] = 5",
          body:
            "The number of subsets summing to 4 equals the number of sign expressions evaluating to 3 - the same 5 as the DP approach, with a smaller state range (0..4 instead of sums −5..5).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "5", sub: "O(n · P) time · O(P) space" },
          ],
        },
      ],
    },
  ],
};
