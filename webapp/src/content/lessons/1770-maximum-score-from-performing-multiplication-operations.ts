import type { Lesson } from "../../lib/types";

export const maximumScoreFromPerformingMultiplicationOperations: Lesson = {
  question: 1770,
  statement:
    "You are given two integer arrays `nums` and `multipliers` of sizes `n` and `m` (`n >= m`). You perform exactly `m` operations: in operation `i`, pick one integer `x` from either the beginning or the end of `nums`, remove it, and add `multipliers[i] * x` to your score. Return the maximum score after all `m` operations.",
  example: {
    input: "nums = [1, 2, 3], multipliers = [3, 2, 1]",
    output: "14",
    explanation: "An optimal order is 3×3 + 2×2 + 1×1 = 9 + 4 + 1 = 14.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute",
      name: "Brute force recursion",
      tagline: "Try both ends at every operation and keep the best total.",
      time: "O(2^m)",
      space: "O(m)",
      pseudocode: [
        "best(i, left, right):",
        "    if i == m: return 0",
        "    take_left = nums[left] * multipliers[i] + best(i+1, left+1, right)",
        "    take_right = nums[right] * multipliers[i] + best(i+1, left, right-1)",
        "    return max(take_left, take_right)",
        "answer = best(0, 0, n-1)",
      ],
      code: `def maximum_score(nums, multipliers):
    m = len(multipliers)

    def best(i, left, right):
        if i == m:
            return 0
        take_left = nums[left] * multipliers[i] + best(i + 1, left + 1, right)
        take_right = nums[right] * multipliers[i] + best(i + 1, left, right - 1)
        return max(take_left, take_right)

    return best(0, 0, len(nums) - 1)`,
      steps: [
        {
          title: "Start: best(0, 0, 2)",
          body:
            "At operation 0 the whole array `[1, 2, 3]` is available and the multiplier is 3. The recursion will try **both** ends and return the better branch.\n\n`left` and `right` mark the window still in play.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 0, to: 2 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "multiplier", value: "3" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "best(0, 0, 2)", state: "active" }] },
          ],
        },
        {
          title: "Try left: 1 × 3 = 3",
          body:
            "First branch: take `nums[left] = 1`, score `1 × 3 = 3`, and recurse on the remaining `[2, 3]`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 1, to: 2 },
              states: { 0: "out", 1: "active", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "score so far", value: "3" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(1, 1, 2)", args: "score 3", state: "active" },
                { name: "best(0, 0, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Again left: 2 × 2 = 4",
          body:
            "Inside `[2, 3]` with multiplier 2, take the left end: `2 × 2 = 4`. The running total becomes `3 + 4 = 7`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 1, to: 2 },
              states: { 0: "out", 1: "compare", 2: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", left: "3", op: "+", right: "4", result: "7" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(2, 2, 2)", state: "active" },
                { name: "best(1, 1, 2)", state: "waiting" },
                { name: "best(0, 0, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Last pick: 3 × 1 = 3",
          body:
            "Only `[3]` remains and the multiplier is 1: `3 × 1 = 3`.\n\nThis branch scores `7 + 3 = 10` - remember 10 as the best so far.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 2, to: 2 },
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "1", result: "3" },
            { kind: "calc", left: "7", op: "+", right: "3", result: "10" },
            { kind: "vars", items: [{ name: "best", value: "10" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best(3, ·, ·)", args: "i == m → return 0", state: "returning" }],
            },
          ],
        },
        {
          title: "Backtrack: right at depth 1",
          body:
            "The left-first path gave 10. Now undo the last choice and try the other end from `[2, 3]`: `3 × 2 = 6`, total `3 + 6 = 9`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 1, to: 2 },
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "2", result: "6" },
            { kind: "calc", left: "3", op: "+", right: "6", result: "9" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(1, 1, 2)", state: "active" },
                { name: "best(0, 0, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Then 2 × 1 = 2 → 11",
          body:
            "Only `[2]` is left: `2 × 1 = 2`, so this branch totals `9 + 2 = 11`.\n\n11 beats 10, so the root's left choice is worth 11.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 1, to: 1 },
              states: { 0: "out", 1: "active", 2: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "calc", left: "9", op: "+", right: "2", result: "11" },
            { kind: "vars", items: [{ name: "best", value: "11", state: "active" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best(1, 1, 2)", args: "returns 11", state: "returning" }],
            },
          ],
        },
        {
          title: "Root takes right: 3 × 3 = 9",
          body:
            "Back at the root, the other choice: `nums[right] = 3`, score `3 × 3 = 9`, and recurse on `[1, 2]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active", 2: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9" },
            { kind: "vars", items: [{ name: "score so far", value: "9" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(1, 0, 1)", args: "score 9", state: "active" },
                { name: "best(0, 0, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Then left: 1 × 2 = 2",
          body: "Inside `[1, 2]` with multiplier 2: take `1`: `1 × 2 = 2`, total `9 + 2 = 11`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 0, to: 1 },
              states: { 0: "compare", 1: "active", 2: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            { kind: "calc", left: "9", op: "+", right: "2", result: "11" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(2, 1, 1)", state: "active" },
                { name: "best(1, 0, 1)", state: "waiting" },
                { name: "best(0, 0, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Last: 2 × 1 = 2 → 13",
          body:
            "`[2]` remains: `2 × 1 = 2`, branch total `11 + 2 = 13`. That beats 11.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 1, to: 1 },
              states: { 0: "out", 1: "active", 2: "out" },
              pointers: [{ name: "right", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
            { kind: "calc", left: "11", op: "+", right: "2", result: "13" },
            { kind: "vars", items: [{ name: "best", value: "13", state: "active" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best(1, 0, 1)", args: "returns 13", state: "returning" }],
            },
          ],
        },
        {
          title: "Instead right: 2 × 2 = 4",
          body:
            "Backtrack once more: from `[1, 2]` take the right end `2`: `2 × 2 = 4`, total `9 + 4 = 13`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "compare", 2: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            { kind: "calc", left: "9", op: "+", right: "4", result: "13" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(1, 0, 1)", state: "active" },
                { name: "best(0, 0, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Last: 1 × 1 = 1 → 14",
          body:
            "`[1]` remains: `1 × 1 = 1`, so this branch reaches `13 + 1 = 14`.\n\nThat beats every other branch explored so far.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 0, to: 0 },
              states: { 0: "active", 1: "out", 2: "out" },
              pointers: [{ name: "left", index: 0 }],
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            { kind: "calc", left: "13", op: "+", right: "1", result: "14" },
            { kind: "vars", items: [{ name: "best", value: "14", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best(1, 0, 1)", args: "returns 14", state: "returning" }],
            },
          ],
        },
        {
          title: "Return max = 14",
          body:
            "Every left/right sequence of the 3 operations was explored and the best was 14: `3×3 + 2×2 + 1×1`.\n\nThe number of branches doubles per operation - that is why this only works for small `m`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "14", sub: "best of 2^m branches" },
          ],
        },
      ],
    },
    {
      id: "memoized",
      name: "Memoized recursion",
      tagline: "The same recursion, but each (operation, left picks) state is solved once.",
      time: "O(m²)",
      space: "O(m²)",
      pseudocode: [
        "memo = {}",
        "dp(i, left):",
        "    if i == m: return 0",
        "    key = (i, left)",
        "    if key in memo: return memo[key]",
        "    right = n - 1 - (i - left)",
        "    take_left = nums[left] * multipliers[i] + dp(i+1, left+1)",
        "    take_right = nums[right] * multipliers[i] + dp(i+1, left)",
        "    memo[key] = max(take_left, take_right)",
        "    return memo[key]",
        "answer = dp(0, 0)",
      ],
      code: `def maximum_score(nums, multipliers):
    n, m = len(nums), len(multipliers)
    memo = {}

    def dp(i, left):
        if i == m:
            return 0
        key = (i, left)
        if key in memo:
            return memo[key]
        right = n - 1 - (i - left)
        take_left = nums[left] * multipliers[i] + dp(i + 1, left + 1)
        take_right = nums[right] * multipliers[i] + dp(i + 1, left)
        memo[key] = max(take_left, take_right)
        return memo[key]

    return dp(0, 0)`,
      steps: [
        {
          title: "dp(0, 0): compute right",
          body:
            "A state is `(i, left)`: the operation index and how many picks came from the left. The right index follows from them: `right = n - 1 - (i - left) = 3 - 1 - 0 = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 0, to: 2 },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "left", value: "0" },
                { name: "right", value: "2" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no states solved yet" },
            { kind: "frames", label: "call stack", frames: [{ name: "dp(0, 0)", state: "active" }] },
          ],
        },
        {
          title: "Take left: 1 × 3 = 3",
          body:
            "`nums[0] × multipliers[0] = 1 × 3 = 3`, then ask `dp(1, 1)` for the rest.\n\nThe callee goes on top of the stack while the caller waits.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 0, to: 2 },
              states: { 0: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(1, 1)", state: "active" },
                { name: "dp(0, 0)", args: "left branch pending", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Deeper: 2 × 2 = 4",
          body:
            "Inside `dp(1, 1)`: `right = 3 - 1 - (1 - 1) = 2`. Take the left end `2`: `2 × 2 = 4`, then recurse into `dp(2, 2)`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 1, to: 2 },
              states: { 0: "out", 1: "compare", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(2, 2)", state: "active" },
                { name: "dp(1, 1)", state: "waiting" },
                { name: "dp(0, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Bottom: dp(2, 2) = 3",
          body:
            "`i = 2`, `left = 2` → `right = 2`, so both ends are `nums[2] = 3`. Either choice gives `3 × 1 + dp(3, ·) = 3 + 0 = 3`.\n\nStore `(2, 2) → 3` in the memo.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 2, to: 2 },
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "×", right: "1", result: "3" },
            { kind: "hash", label: "memo", entries: [{ key: "(2, 2)", value: "3", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dp(2, 2)", args: "returns 3", state: "returning" }],
            },
          ],
        },
        {
          title: "Back in dp(1, 1): 4 + 3 = 7",
          body:
            "The left branch returns: `4 + 3 = 7`.\n\nNow try the right branch `3 × 2 + dp(2, 1)` and keep whichever is larger.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "3", result: "7" },
            { kind: "hash", label: "memo", entries: [{ key: "(2, 2)", value: "3" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(1, 1)", state: "active" },
                { name: "dp(0, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right branch: 6 + 2 = 8",
          body:
            "`right = 2` → `3 × 2 = 6`. The call `dp(2, 1)` is a new state: `i = 2`, `left = 1` → right index 1, value 2 → it returns 2.\n\n`6 + 2 = 8` beats 7, so memoize `(1, 1) → 8`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 1, to: 2 },
              states: { 0: "out", 1: "active", 2: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "6", op: "+", right: "2", result: "8" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 2)", value: "3" },
                { key: "(2, 1)", value: "2", state: "new" },
                { key: "(1, 1)", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root left branch: 3 + 8 = 11",
          body:
            "Back in `dp(0, 0)`: the left choice is worth `3 + 8 = 11`.\n\nNow the root explores the right choice.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "8", result: "11" },
            { kind: "vars", items: [{ name: "left branch", value: "11" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dp(0, 0)", state: "active" }],
            },
          ],
        },
        {
          title: "dp(1, 0): cache hit on (2, 1)",
          body:
            "`right = 3 - 1 - (1 - 0) = 1`. Take left `1 × 2 = 2` + `dp(2, 1)` - already solved in the memo with value 2.\n\n`2 + 2 = 4`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "compare", 2: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 2)", value: "3" },
                { key: "(2, 1)", value: "2", state: "found" },
                { key: "(1, 1)", value: "8" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(1, 0)", state: "active" },
                { name: "dp(0, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dp(1, 0) right: 4 + 1 = 5",
          body:
            "Right end is `nums[1] = 2`: `2 × 2 = 4`, plus `dp(2, 0) = 1 × 1 = 1`.\n\n`4 + 1 = 5` beats 4, so `(1, 0) → 5`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 2)", value: "3" },
                { key: "(2, 1)", value: "2" },
                { key: "(1, 1)", value: "8" },
                { key: "(2, 0)", value: "1", state: "new" },
                { key: "(1, 0)", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Answer: max(11, 14) = 14",
          body:
            "The root right branch: `3 × 3 + dp(1, 0) = 9 + 5 = 14`.\n\n`max(11, 14) = 14`, and each `(i, left)` state was solved exactly once - O(m²) states.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "5", result: "14" },
            { kind: "answer", label: "return", value: "14", sub: "O(m²) time · O(m²) space" },
          ],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Bottom-up interval DP",
      tagline: "Fill a table backwards over operations: each state is the best of the two ends.",
      time: "O(m²)",
      space: "O(m)",
      pseudocode: [
        "dp = [0] * (m + 1)            # dp[l] for the current operation",
        "for i from m-1 down to 0:",
        "    for l in range(i + 1):",
        "        r = i - l",
        "        take_left = nums[l] * multipliers[i] + dp[l + 1]",
        "        take_right = nums[n - 1 - r] * multipliers[i] + dp[l]",
        "        dp[l] = max(take_left, take_right)",
        "return dp[0]",
      ],
      code: `def maximum_score(nums, multipliers):
    n, m = len(nums), len(multipliers)
    dp = [0] * (m + 1)
    for i in range(m - 1, -1, -1):
        for l in range(i + 1):
            r = i - l
            take_left = nums[l] * multipliers[i] + dp[l + 1]
            take_right = nums[n - 1 - r] * multipliers[i] + dp[l]
            dp[l] = max(take_left, take_right)
    return dp[0]`,
      steps: [
        {
          title: "One row past the end",
          body:
            "Process operations backwards. `dp[l]` is the best score for operations `i..m-1` when `l` picks were already taken from the left.\n\nAfter the last operation nothing is left, so every entry starts at 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0],
              indexLabels: ["l=0", "l=1", "l=2", "l=3"],
              caption: "base row: no operations remain",
            },
            { kind: "vars", items: [{ name: "i", value: "2 (last op)" }] },
          ],
        },
        {
          title: "i = 2 (×1), l = 0",
          body:
            "`r = i - l = 2`, so the window is `[l, n-1-r] = [0, 0]` - only `nums[0]` is reachable.\n\n`take_left = 1×1 + dp[1] = 1` and `take_right = 1×1 + dp[0] = 1`, so `dp[0] = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 0, to: 0 },
              states: { 0: "active" },
            },
            { kind: "calc", label: "left", left: "1", op: "+", right: "0", result: "1" },
            { kind: "calc", label: "right", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "array",
              label: "dp",
              values: [1, 0, 0, 0],
              indexLabels: ["l=0", "l=1", "l=2", "l=3"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "l = 1 → dp[1] = 2",
          body:
            "`r = 1`: window `[1, 1]`. Both ends are 2: `2×1 + dp[2] = 2` and `2×1 + dp[1] = 2` → `dp[1] = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 1, to: 1 },
              states: { 1: "active" },
            },
            { kind: "calc", label: "left", left: "2", op: "+", right: "0", result: "2" },
            { kind: "calc", label: "right", left: "2", op: "+", right: "0", result: "2" },
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 0, 0],
              indexLabels: ["l=0", "l=1", "l=2", "l=3"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "l = 2 → dp[2] = 3",
          body:
            "`r = 0`: window `[2, 2]`, value 3. `3×1 + dp[3] = 3` vs `3×1 + dp[2] = 3` → `dp[2] = 3`.\n\nThe row for multiplier 1 is complete: `[1, 2, 3, 0]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 2, to: 2 },
              states: { 2: "active" },
            },
            { kind: "calc", label: "left", left: "3", op: "+", right: "0", result: "3" },
            { kind: "calc", label: "right", left: "3", op: "+", right: "0", result: "3" },
            {
              kind: "array",
              label: "dp",
              values: [1, 2, 3, 0],
              indexLabels: ["l=0", "l=1", "l=2", "l=3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "i = 1 (×2), l = 0",
          body:
            "`r = 1`: window `[0, 1]`. Left: `1×2 + dp[1] = 2 + 2 = 4`. Right: `2×2 + dp[0] = 4 + 1 = 5`.\n\n`dp[0] = max(4, 5) = 5`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", label: "left", left: "2", op: "+", right: "2", result: "4" },
            { kind: "calc", label: "right", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "array",
              label: "dp",
              values: [5, 2, 3, 0],
              indexLabels: ["l=0", "l=1", "l=2", "l=3"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "l = 1 → dp[1] = 8",
          body:
            "`r = 0`: window `[1, 2]`. Left: `2×2 + dp[2] = 4 + 3 = 7`. Right: `3×2 + dp[1] = 6 + 2 = 8`.\n\n`dp[1] = 8`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 1, to: 2 },
              states: { 1: "active", 2: "active" },
            },
            { kind: "calc", label: "left", left: "4", op: "+", right: "3", result: "7" },
            { kind: "calc", label: "right", left: "6", op: "+", right: "2", result: "8" },
            {
              kind: "array",
              label: "dp",
              values: [5, 8, 3, 0],
              indexLabels: ["l=0", "l=1", "l=2", "l=3"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "i = 0 (×3), l = 0",
          body:
            "`r = 0`: window `[0, 2]`. Left: `1×3 + dp[1] = 3 + 8 = 11`. Right: `3×3 + dp[0] = 9 + 5 = 14`.\n\n`dp[0] = max(11, 14) = 14`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              window: { from: 0, to: 2 },
              states: { 0: "active", 2: "active" },
            },
            { kind: "calc", label: "left", left: "3", op: "+", right: "8", result: "11" },
            { kind: "calc", label: "right", left: "9", op: "+", right: "5", result: "14" },
            {
              kind: "array",
              label: "dp",
              values: [14, 8, 3, 0],
              indexLabels: ["l=0", "l=1", "l=2", "l=3"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Return dp[0] = 14",
          body:
            "Only `l = 0` is a legal start, so the answer is `dp[0] = 14`.\n\nEach of the O(m²) states is filled once, and only one row of `m + 1` entries is kept.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [14, 8, 3, 0],
              indexLabels: ["l=0", "l=1", "l=2", "l=3"],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "14", sub: "O(m²) time · O(m) space" },
          ],
        },
      ],
    },
  ],
};
