import type { Lesson } from "../../lib/types";

export const combinationSumIV: Lesson = {
  question: 377,
  statement:
    "Given an array of distinct integers `nums` and a target integer `target`, return the number of possible combinations that add up to `target`. The order of the numbers matters: `[1, 2]` and `[2, 1]` are two different combinations. The answer fits in a 32-bit integer.",
  example: {
    input: "nums = [1, 2, 3], target = 4",
    output: "7",
    explanation: "The seven sequences are [1,1,1,1], [1,1,2], [1,2,1], [1,3], [2,1,1], [2,2] and [3,1].",
  },
  tags: ["Array", "Dynamic Programming", "Memoization"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute force recursion",
      tagline: "Try every number as the last step and recurse on the rest - with no memory, the same amounts are solved again and again.",
      time: "Exponential in target",
      space: "O(target) call stack",
      pseudocode: [
        "count(remaining):",
        "    if remaining == 0: return 1",
        "    if remaining < 0: return 0",
        "    total = 0",
        "    for num in nums:",
        "        total += count(remaining - num)",
        "    return total",
        "return count(target)",
      ],
      code: `def combination_sum4(nums, target):
    def count(remaining):
        if remaining == 0:
            return 1
        if remaining < 0:
            return 0
        total = 0
        for num in nums:
            total += count(remaining - num)
        return total
    return count(target)`,
      steps: [
        {
          title: "count(4) splits into three calls",
          body:
            "Read the recurrence from the end: a sequence summing to 4 ends with 1, 2 or 3, and everything before that last number must sum to `4 - num`. Compute the three remainders first.\n\nNothing is chosen yet - the loop is only preparing the calls.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            { kind: "frames", label: "call stack", frames: [{ name: "count", args: "remaining=4", state: "active" }] },
          ],
        },
        {
          title: "First call: count(3)",
          body:
            "`num = 1` gives `4 - 1 = 3`, so the first recursive call is `count(3)`. A new frame sits on top and `count(4)` waits for its value.\n\nInside, the same split happens: `3 - 1 = 2`, `3 - 2 = 1`, `3 - 3 = 0`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "remaining=3", state: "active" },
                { name: "count", args: "remaining=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Follow the first branch down to 0",
          body:
            "`count(3)` calls `count(2)`, which calls `count(1)`, which computes `1 - 1 = 0` and calls `count(0)`.\n\nThe stack is five frames deep - every subtraction happened before its call.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "remaining=0", state: "active" },
                { name: "count", args: "remaining=1", state: "waiting" },
                { name: "count", args: "remaining=2", state: "waiting" },
                { name: "count", args: "remaining=3", state: "waiting" },
                { name: "count", args: "remaining=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "remaining == 0 → base case returns 1",
          body:
            "`count(0)` hits the first base case: the empty suffix completes the sequence, so it counts as exactly one way.\n\nThe 1 is returned into `count(1)`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "0 → 1", state: "returning" },
                { name: "count", args: "remaining=1", state: "active" },
                { name: "count", args: "remaining=2", state: "waiting" },
                { name: "count", args: "remaining=3", state: "waiting" },
                { name: "count", args: "remaining=4", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "1", state: "found" }] },
          ],
        },
        {
          title: "count(1) = 1 + 0 + 0 = 1",
          body:
            "`count(1)` received 1 from `count(0)`. Its other calls need `count(-1)` and `count(-2)` - remaining is negative, so the second base case returns 0 for each.\n\nOnly [1] sums to 1, so `count(1) = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "count(0) + count(-1)", left: "1", op: "+", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1 + 0 + 0 = 1", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "1 → 1", state: "returning" },
                { name: "count", args: "remaining=2", state: "waiting" },
                { name: "count", args: "remaining=3", state: "waiting" },
                { name: "count", args: "remaining=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(2) = 1 + 1 = 2",
          body:
            "Back in `count(2)`: `count(2 - 1) = count(1) = 1` and `count(2 - 2) = count(0) = 1`, while `count(-1)` adds 0.\n\n`1 + 1 = 2` - the sequences [1, 1] and [2].",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "2 → 2", state: "returning" },
                { name: "count", args: "remaining=3", state: "waiting" },
                { name: "count", args: "remaining=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(3) = 2 + 1 + 1 = 4",
          body:
            "`count(3)` adds its three children: `count(2) = 2`, `count(1) = 1`, `count(0) = 1`.\n\n`2 + 1 = 3`, then `3 + 1 = 4` - the sequences [1,1,1], [1,2], [2,1] and [3].",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "3 → 4", state: "returning" },
                { name: "count", args: "remaining=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(4) = 4 + 2 + 1 = 7",
          body:
            "The top frame adds its three results: `count(3) = 4`, `count(2) = 2`, `count(1) = 1`.\n\n`4 + 2 = 6`, `6 + 1 = 7` - the answer. But notice count(2) was solved twice and count(1) three times on the way here.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Exponential recomputation",
            text:
              "For target 4 alone this tiny tree makes 25 calls. Each new target multiplies the work because every repeated subproblem re-explores its whole subtree.",
          },
          visual: [
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
            { kind: "calc", left: "6", op: "+", right: "1", result: "7" },
            { kind: "answer", label: "count(4)", value: "7", sub: "brute force · the small amounts were recomputed" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "Cache each amount the first time it is solved, then answer every repeat with one dictionary lookup.",
      time: "O(target · n)",
      space: "O(target)",
      pseudocode: [
        "count(remaining):",
        "    if remaining == 0: return 1",
        "    if remaining < 0: return 0",
        "    if remaining in memo: return memo[remaining]",
        "    total = 0",
        "    for num in nums:",
        "        total += count(remaining - num)",
        "    memo[remaining] = total",
        "    return total",
        "return count(target)",
      ],
      code: `def combination_sum4(nums, target):
    memo = {}
    def count(remaining):
        if remaining == 0:
            return 1
        if remaining < 0:
            return 0
        if remaining in memo:
            return memo[remaining]
        total = 0
        for num in nums:
            total += count(remaining - num)
        memo[remaining] = total
        return total
    return count(target)`,
      steps: [
        {
          title: "Same tree, plus a memo",
          body:
            "The recurrence is unchanged - a dictionary is added: before computing `count(remaining)`, check whether it was already solved.\n\nStart `count(4)` with `memo = {}`. The three calls still need `4 - 1 = 3`, `4 - 2 = 2`, `4 - 3 = 1`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            { kind: "frames", label: "call stack", frames: [{ name: "count", args: "remaining=4", state: "active" }] },
          ],
        },
        {
          title: "Deepest call: 1 − 1 = 0",
          body:
            "Following the first branch: count(3) → count(2) → count(1). At `count(1)` the subtraction `1 - 1 = 0` calls `count(0)`, which returns 1 for the empty sequence.\n\n`count(-1)` and `count(-2)` will return 0, so `count(1)` is about to be 1.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "0 → 1", state: "returning" },
                { name: "count", args: "remaining=1", state: "active" },
                { name: "count", args: "remaining=2", state: "waiting" },
                { name: "count", args: "remaining=3", state: "waiting" },
                { name: "count", args: "remaining=4", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "Cache count(1) = 1",
          body:
            "Before returning, `count(1)` writes `memo[1] = 1`. Every later request for 1 is now one dictionary lookup instead of a whole subtree.\n\n`count(1)` returns 1 to `count(2)`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "1 → 1", state: "returning" },
                { name: "count", args: "remaining=2", state: "active" },
                { name: "count", args: "remaining=3", state: "waiting" },
                { name: "count", args: "remaining=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(2): 2 − 1 = 1 → cache hit",
          body:
            "`count(2)` needs `count(2 - 1)`. Compute the key first: `2 - 1 = 1`, then look it up - `memo[1]` is already there, so the call returns 1 immediately and its whole subtree is skipped.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "1", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "remaining=2", state: "active" },
                { name: "count", args: "remaining=3", state: "waiting" },
                { name: "count", args: "remaining=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(2) = 1 + 1 = 2 → cached",
          body:
            "The remaining calls: `count(2 - 2) = count(0) = 1`, and `count(-1) = 0`.\n\n`1 + 1 = 2`, written as `memo[2] = 2`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "count(3): every remainder is cached",
          body:
            "`3 - 1 = 2` → `memo[2] = 2`; `3 - 2 = 1` → `memo[1] = 1`; `3 - 3 = 0` → base case 1.\n\nEach lookup happens after its subtraction, and no new subtree is explored.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "2", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count", args: "remaining=3", state: "active" },
                { name: "count", args: "remaining=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count(3) = 2 + 1 + 1 = 4 → cached",
          body: "`2 + 1 = 3`, `3 + 1 = 4`, stored as `memo[3] = 4`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "count(4): 4 − 1 = 3, 4 − 2 = 2, 4 − 3 = 1",
          body:
            "The top frame asks for its three remainders - each one is already a key in the memo, so all three calls are instant lookups: 4, 2 and 1.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "count(4) = 4 + 2 + 1 = 7",
          body: "`4 + 2 = 6`, `6 + 1 = 7` - each subproblem was solved exactly once this time.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
            { kind: "calc", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "7", state: "found" },
                { name: "memo size", value: "4 keys (0 not cached)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 7",
          body:
            "`count(target)` returns 7. Each of the target + 1 amounts is computed at most once and costs O(n) work inside its loop - O(target · n) time, O(target) space.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "7", sub: "memoized · every amount solved once" }],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill a table from amount 0 to target: dp[i] is the sum of dp[i - num] over every num that fits.",
      time: "O(target · n)",
      space: "O(target)",
      pseudocode: [
        "dp = [0] * (target + 1)",
        "dp[0] = 1",
        "nums.sort()",
        "for i in 1..target:",
        "    for num in nums:",
        "        if num > i: break",
        "        dp[i] += dp[i - num]",
        "return dp[target]",
      ],
      code: `def combination_sum4(nums, target):
    dp = [0] * (target + 1)
    dp[0] = 1
    nums.sort()
    for i in range(1, target + 1):
        for num in nums:
            if num > i:
                break
            dp[i] += dp[i - num]
    return dp[target]`,
      steps: [
        {
          title: "dp[0] = 1: one way to make 0",
          body:
            "`dp[a]` will count the sequences that sum to `a`. The empty sequence sums to 0, so `dp[0] = 1` - the base case that lets every first number be chosen.\n\nEvery other amount starts at 0 because nothing reaches it yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0, 0],
              states: { 0: "found" },
              caption: "index = amount · value = number of sequences",
            },
            { kind: "array", label: "nums (sorted)", values: [1, 2, 3] },
          ],
        },
        {
          title: "i = 1, num = 1: dp[0] = 1",
          body:
            "For amount 1 ending in 1, the rest must sum to `1 - 1 = 0`. That answer is already solved: `dp[0] = 1`.\n\nAdd it: `dp[1] = 0 + 1 = 1`. Then `2 > 1`, so the sorted inner loop breaks.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdictText: "break" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 0, 0, 0],
              states: { 0: "compare", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "dp[0]", tone: "amber" }],
            },
          ],
        },
        {
          title: "i = 2, num = 1: dp[1] = 1",
          body:
            "Amount 2 ending in 1 leaves `2 - 1 = 1`: `dp[1] = 1`.\n\n`dp[2] = 0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 1, 0, 0],
              states: { 1: "compare", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "dp[1]", tone: "amber" }],
            },
          ],
        },
        {
          title: "i = 2, num = 2: dp[0] = 1 again",
          body:
            "Now the last number is 2, so the rest is `2 - 2 = 0`: `dp[0] = 1`.\n\n`dp[2] = 1 + 1 = 2` - then `3 > 2` breaks the loop.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdictText: "break" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 0, 0],
              states: { 0: "compare", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "dp[0]", tone: "amber" }],
            },
          ],
        },
        {
          title: "i = 3, num = 1: dp[2] = 2",
          body:
            "Amount 3 ending in 1 needs `3 - 1 = 2`: two sequences already sum to 2, and each gets a 1 appended.\n\n`dp[3] = 0 + 2 = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 2, 0],
              states: { 2: "compare", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "dp[2]", tone: "amber" }],
            },
          ],
        },
        {
          title: "i = 3, num = 2: dp[1] = 1",
          body: "`3 - 2 = 1` → `dp[1] = 1`.\n\n`dp[3] = 2 + 1 = 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 3, 0],
              states: { 1: "compare", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 1, to: 3, label: "dp[1]", tone: "amber" }],
            },
          ],
        },
        {
          title: "i = 3, num = 3: dp[0] = 1",
          body:
            "`3 - 3 = 0` → `dp[0] = 1`.\n\n`dp[3] = 3 + 1 = 4` - the sequences [1,1,1], [1,2], [2,1] and [3].",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 4, 0],
              states: { 0: "compare", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 0, to: 3, label: "dp[0]", tone: "amber" }],
            },
          ],
        },
        {
          title: "i = 4, num = 1: dp[3] = 4",
          body: "`4 - 1 = 3` → `dp[3] = 4`.\n\n`dp[4] = 0 + 4 = 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 4, 4],
              states: { 3: "compare", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 3, to: 4, label: "dp[3]", tone: "amber" }],
            },
          ],
        },
        {
          title: "i = 4, num = 2: dp[2] = 2",
          body: "`4 - 2 = 2` → `dp[2] = 2`.\n\n`dp[4] = 4 + 2 = 6`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 4, 6],
              states: { 2: "compare", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 2, to: 4, label: "dp[2]", tone: "amber" }],
            },
          ],
        },
        {
          title: "i = 4, num = 3: dp[1] = 1",
          body: "`4 - 3 = 1` → `dp[1] = 1`.\n\n`dp[4] = 6 + 1 = 7` - the seven sequences of the example.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "6", op: "+", right: "1", result: "7" },
            {
              kind: "array",
              label: "dp",
              values: [1, 1, 2, 4, 7],
              states: { 1: "compare", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 1, to: 4, label: "dp[1]", tone: "amber" }],
            },
          ],
        },
        {
          title: "Return dp[4] = 7",
          body:
            "Every cell reused only smaller amounts, so the table was complete when needed.\n\nO(target · n) time and O(target) space - the same complexity as memoization, without recursion.",
          pseudoLine: 8,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why amounts go outside",
            text:
              "With the amount as the outer loop, dp[i] extends sequences in every possible order, so [1,2] and [2,1] are counted separately. Swapping the loops (coins outside) counts each unordered combination once - the classic coin-change order.",
          },
          visual: [{ kind: "answer", label: "return", value: "7", sub: "O(target · n) time · O(target) space" }],
        },
      ],
    },
  ],
};
