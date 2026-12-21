import type { Lesson } from "../../lib/types";

export const houseRobber: Lesson = {
  question: 198,
  statement:
    "You are a professional robber planning to rob houses along a street. Each house `i` holds `nums[i]` dollars, but adjacent houses share a security system - robbing two neighbouring houses in one night alerts the police. Return the maximum amount you can rob without triggering the alarm.",
  example: {
    input: "nums = [1, 2, 3, 1]",
    output: "4",
    explanation: "Rob house 0 (1) and house 2 (3): 1 + 3 = 4. Robbing 0 and 1 would set off the alarm.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "At every house choose skip or take, and let the recursion explore both.",
      time: "O(2^n)",
      space: "O(n)",
      pseudocode: [
        "def rob_from(i):",
        "    if i >= n:",
        "        return 0",
        "    skip = rob_from(i + 1)",
        "    take = nums[i] + rob_from(i + 2)",
        "    return max(skip, take)",
        "return rob_from(0)",
      ],
      code: `def rob(nums):
    def rob_from(i):
        if i >= len(nums):
            return 0
        skip = rob_from(i + 1)
        take = nums[i] + rob_from(i + 2)
        return max(skip, take)
    return rob_from(0)`,
      steps: [
        {
          title: "Skip or take, house by house",
          body:
            "Standing at house `i`, the robber has exactly two moves: **skip** it and continue at `i + 1`, or **take** it, gain `nums[i]`, and jump to `i + 2` because the neighbour is now off-limits.\n\nThe best loot from house `i` onward is therefore `max(rob_from(i + 1), nums[i] + rob_from(i + 2))`. Start at `rob_from(0)` with `n = 4` houses.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "rob_from(0)", args: "i = 0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "Skip first: rob_from(1)",
          body:
            "The code evaluates the skip branch first: `rob_from(i + 1) = rob_from(1)`. House 0 is left behind and house 1 becomes the active one.\n\nThe take branch `nums[0] + rob_from(2)` waits until this call returns.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "skip", tone: "muted" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "rob_from(1)", args: "i = 1", state: "active" },
                { name: "rob_from(0)", args: "i = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Skip all the way to i = 4",
          body:
            "Each skip calls one house further: `rob_from(1) → rob_from(2) → rob_from(3) → rob_from(4)`.\n\nAt `i = 4` the guard `i >= n` is true (4 ≥ 4), so the call returns 0 without touching a house - the base case.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              caption: "i = 4 is past the last house",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "rob_from(4)", args: "i >= n → return 0", state: "returning" },
                { name: "rob_from(3)", state: "waiting" },
                { name: "rob_from(2)", state: "waiting" },
                { name: "rob_from(1)", state: "waiting" },
                { name: "rob_from(0)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "n", value: "4" },
                { name: "return", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "rob_from(3): take 1 + 0 = 1",
          body:
            "Back at the last house, `i = 3`: skip = `rob_from(4)` = 0 and take = `nums[3] + rob_from(5)` = `1 + 0`. Compute the take branch first: 1.\n\nThen `max(0, 1) = 1` - robbing the last house beats skipping it, so `rob_from(3)` returns 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "skip", value: "0" },
                { name: "take", value: "1", state: "found" },
                { name: "max(0, 1)", value: "1", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "rob_from(3)", state: "returning" },
                { name: "rob_from(2)", state: "waiting" },
                { name: "rob_from(1)", state: "waiting" },
                { name: "rob_from(0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "rob_from(2) = 3, rob_from(1) = 3",
          body:
            "`rob_from(2)`: skip = 1, take = `3 + rob_from(4)` = `3 + 0` = 3 → max 3.\n\n`rob_from(1)`: skip = 3, take = `2 + rob_from(3)` = `2 + 1` = 3 → max 3. Both branches tie here.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "active", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "rob_from(2)", left: "3", op: "+", right: "0", result: "3" },
            { kind: "calc", label: "rob_from(1)", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "rob_from(2)", value: "3" },
                { name: "rob_from(1)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "rob_from(0): take = 1 + 3",
          body:
            "At the root: skip = `rob_from(1)` = 3 and take = `nums[0] + rob_from(2)` = `1 + 3`.\n\nCompute the take branch before comparing: `1 + 3 = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "skip", value: "3" },
                { name: "take", value: "4", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "rob_from(0)", args: "i = 0", state: "active" }],
            },
          ],
        },
        {
          title: "max(3, 4) = 4 → return 4",
          body:
            "Taking house 0 wins: `max(3, 4) = 4`. The winning plan is houses 0 and 2: `1 + 3 = 4`.\n\nThe recursion is correct, but `rob_from(2)` was already computed once under `rob_from(1)`, and house 0's take branch calls it again. Longer streets repeat far more - the next approach caches results.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Exponential call tree",
            text: "rob_from(i) is recomputed for every path that reaches i. For 30 houses that is over a million calls.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "found", 2: "found", 1: "muted", 3: "muted" },
              caption: "houses 0 and 2 give 1 + 3 = 4",
            },
            { kind: "answer", label: "return", value: "4", sub: "houses 0 and 2 · O(2^n) time" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Recursion + memo",
      tagline: "Same recurrence, but every index is solved once and remembered in a dictionary.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "memo = {}",
        "def rob_from(i):",
        "    if i >= n:",
        "        return 0",
        "    if i in memo:",
        "        return memo[i]",
        "    skip = rob_from(i + 1)",
        "    take = nums[i] + rob_from(i + 2)",
        "    memo[i] = max(skip, take)",
        "    return memo[i]",
        "return rob_from(0)",
      ],
      code: `def rob(nums):
    memo = {}
    def rob_from(i):
        if i >= len(nums):
            return 0
        if i in memo:
            return memo[i]
        skip = rob_from(i + 1)
        take = nums[i] + rob_from(i + 2)
        memo[i] = max(skip, take)
        return memo[i]
    return rob_from(0)`,
      steps: [
        {
          title: "Cache every answer once",
          body:
            "The plain recursion recomputes `rob_from(i)` many times, yet its answer depends only on `i`. Keep a dictionary `memo: index → best loot from i onward`.\n\nBefore any house is touched: `memo = {}` and the first call is `rob_from(0)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "rob_from(0)", args: "i = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Base case: rob_from(4) returns 0",
          body:
            "The skip chain `rob_from(0) → 1 → 2 → 3 → 4` runs exactly as before - none of these indices is in `memo` yet, so every call does the full work.\n\n`rob_from(4)` hits the base case and returns 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "0, 1, 2, 3 all miss" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "rob_from(4)", args: "i >= n → return 0", state: "returning" },
                { name: "rob_from(3)", state: "waiting" },
                { name: "rob_from(2)", state: "waiting" },
                { name: "rob_from(1)", state: "waiting" },
                { name: "rob_from(0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "rob_from(3): 1 + 0 = 1 → memo[3] = 1",
          body:
            "At `i = 3`: skip = 0, take = `1 + 0 = 1`. The max is 1, stored as `memo[3] = 1`.\n\nFrom now on any call to `rob_from(3)` returns 1 instantly.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            { kind: "hash", label: "memo", entries: [{ key: "3", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "max(0, 1)", value: "1", state: "found" }] },
          ],
        },
        {
          title: "rob_from(2): 3 + 0 = 3 → memo[2] = 3",
          body:
            "`i = 2`: skip = `rob_from(3)` = 1 (just cached), take = `3 + rob_from(4)` = `3 + 0` = 3.\n\nThe max is 3, stored as `memo[2] = 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 2: "active", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "+", right: "0", result: "3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "3", value: "1" },
                { key: "2", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "rob_from(1): rob_from(3) is a hit",
          body:
            "Now the payoff. `rob_from(1)` needs `rob_from(3)` for its take branch - and 3 is already in the memo, so it returns 1 with no recursion.\n\nskip = 3, take = `2 + 1 = 3`, so `rob_from(1)` returns 3 as well.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 1: "active", 3: "found" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 3, label: "memo hit", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "3", value: "1", state: "found" },
                { key: "2", value: "3" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "rob_from(0): take = 1 + 3",
          body:
            "At the root: skip = `rob_from(1)` = 3, and `rob_from(2)` is cached at 3, so take = `1 + 3`.\n\nCompute it: 4.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active", 2: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "3", value: "1" },
                { key: "2", value: "3", state: "found" },
                { key: "1", value: "3" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "max(3, 4) = 4 → return 4",
          body:
            "`memo[0] = max(3, 4) = 4`, and `rob_from(0)` returns it. Every index was solved at most once: O(n) time - but the memo and the call stack still cost O(n) space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "0", value: "4" },
                { key: "1", value: "3" },
                { key: "2", value: "3" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill a table left to right: dp[i] = max(dp[i-1], dp[i-2] + nums[i]).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "dp = [0] * n",
        "dp[0] = nums[0]",
        "dp[1] = max(nums[0], nums[1])",
        "for i in range(2, n):",
        "    dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])",
        "return dp[n - 1]",
      ],
      code: `def rob(nums):
    n = len(nums)
    if n == 1:
        return nums[0]
    dp = [0] * n
    dp[0] = nums[0]
    dp[1] = max(nums[0], nums[1])
    for i in range(2, n):
        dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])
    return dp[n - 1]`,
      steps: [
        {
          title: "dp[i] = best loot up to house i",
          body:
            "Same recurrence, but solved from the left with a table instead of calls: `dp[i]` is the best loot using only houses `0..i`.\n\nEach entry depends only on the two entries before it, so nothing is ever recomputed. Here `n = 4`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "dp", values: ["?", "?", "?", "?"], caption: "filled left to right" },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "Seed: dp[0] = 1",
          body: "With only house 0 available, robbing it is the best (and only) move: `dp[0] = nums[0] = 1`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "dp", values: ["1", "?", "?", "?"], states: { 0: "found" } },
          ],
        },
        {
          title: "Seed: dp[1] = max(1, 2) = 2",
          body:
            "With houses 0 and 1 available, rob the richer one: `dp[1] = max(nums[0], nums[1]) = max(1, 2) = 2`. These two seeds are the only entries outside the loop.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "dp", values: ["1", "2", "?", "?"], states: { 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "nums[0]", value: "1" },
                { name: "nums[1]", value: "2" },
                { name: "chosen", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: dp[0] + 3 = 4 first",
          body:
            "Now the loop. The take option extends the best plan up to `i − 2`: `dp[0] + nums[2] = 1 + 3`. Compute it before comparing: 4.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "2", "?", "?"],
              states: { 0: "compare", 1: "visited" },
              pointers: [
                { name: "i-2", index: 0 },
                { name: "i-1", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "max(2, 4) = 4 → dp[2] = 4",
          body:
            "Taking house 2 on top of house 0 beats robbing only house 1: `max(dp[1], 4) = max(2, 4) = 4`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["1", "2", "4", "?"],
              states: { 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "dp[i-1]", value: "2" },
                { name: "dp[i-2] + nums[i]", value: "4", state: "found" },
                { name: "dp[i]", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: dp[1] + 1 = 3",
          body: "Last house: `dp[1] + nums[3] = 2 + 1 = 3`. Compute it before comparing with `dp[2] = 4`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "2", "4", "?"],
              states: { 1: "compare", 2: "visited" },
              pointers: [
                { name: "i-2", index: 1 },
                { name: "i-1", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "max(4, 3) = 4 → return dp[3]",
          body:
            "`max(dp[2], 3) = max(4, 3) = 4`, so `dp[3] = 4` and the loop ends. Return `dp[n − 1] = 4`.\n\nO(n) time - but the table kept every past answer. The next approach keeps only the last two.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["1", "2", "4", "4"],
              states: { 3: "found" },
              caption: "dp[n-1] = 4 is the answer",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-variables",
      name: "Two variables",
      tagline: "dp[i] only needs dp[i-1] and dp[i-2] - keep those two numbers and slide.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prev2, prev1 = 0, 0",
        "for n in nums:",
        "    rob = max(prev1, prev2 + n)",
        "    prev2, prev1 = prev1, rob",
        "return prev1",
      ],
      code: `def rob(nums):
    prev2, prev1 = 0, 0
    for n in nums:
        rob = max(prev1, prev2 + n)
        prev2, prev1 = prev1, rob
    return prev1`,
      steps: [
        {
          title: "Only the last two dp values matter",
          body:
            "`dp[i]` uses just `dp[i−1]` and `dp[i−2]`, so the whole table collapses into two numbers: `prev1` (best up to the previous house) and `prev2` (best up to the one before).\n\nBoth start at 0 - nothing robbed yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "n", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "0" },
              ],
            },
          ],
        },
        {
          title: "n = 1: 0 + 1 = 1",
          body:
            "For house 0 the take option is `prev2 + n = 0 + 1`. Compute it: 1. The skip option is `prev1 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "n", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "0" },
                { name: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "max(0, 1) = 1 → slide",
          body:
            "`rob = max(prev1, prev2 + n) = max(0, 1) = 1`. Then the pair slides: `prev2, prev1 = prev1, rob = 0, 1`.\n\n`prev1` now means “best up to house 0”.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "n = 2: 0 + 2 = 2",
          body: "Next house: take = `prev2 + n = 0 + 2`, skip = `prev1 = 1`. Compute the take option: 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 1: "active" },
              pointers: [{ name: "n", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "0" },
                { name: "prev1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "max(1, 2) = 2 → slide",
          body: "`rob = 2` wins over 1, then `prev2, prev1 = 1, 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "1" },
                { name: "prev1", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "n = 3: 1 + 3 = 4",
          body:
            "The jump is finally visible: `prev2` is the best up to house 0, so `prev2 + n = 1 + 3 = 4` - robbing houses 0 and 2. Skip stays `prev1 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 2: "active" },
              pointers: [{ name: "n", index: 2 }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "1" },
                { name: "prev1", value: "2" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "max(2, 4) = 4 → slide",
          body: "`rob = 4`; `prev2, prev1 = 2, 4`. The best plan is now worth 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "2" },
                { name: "prev1", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "n = 1: 2 + 1 = 3",
          body: "Last house: take = `prev2 + n = 2 + 1`, skip = `prev1 = 4`. Compute the take option: 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 3: "active" },
              pointers: [{ name: "n", index: 3 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "2" },
                { name: "prev1", value: "4" },
              ],
            },
          ],
        },
        {
          title: "max(4, 3) = 4 → return 4",
          body:
            "`rob = max(4, 3) = 4`, so the pair slides to `prev2 = 4, prev1 = 4`. The loop ends and `return prev1` gives 4.\n\nSanity check on the other example: `[2, 7, 9, 3, 1]` → 12 (houses 2, 9 and 1). One pass, O(1) extra space - nothing better is possible.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 1],
              states: { 0: "found", 2: "found", 1: "muted", 3: "muted" },
              caption: "houses 0 and 2 give 1 + 3 = 4",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
