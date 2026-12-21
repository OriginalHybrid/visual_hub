import type { Lesson } from "../../lib/types";

export const partitionEqualSubsetSum: Lesson = {
  question: 416,
  statement:
    "Given an integer array `nums`, return `true` if it can be split into two subsets whose sums are equal. Every element belongs to exactly one of the two subsets.",
  example: {
    input: "nums = [1,5,11,5]",
    output: "true",
    explanation: "[1,5,5] sums to 11 and [11] sums to 11.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force-recursion",
      name: "Brute force recursion",
      tagline: "Try taking or skipping every number; succeed as soon as a subset hits half the total.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "total = sum(nums)",
        "if total % 2: return False",
        "target = total // 2",
        "dfs(i, remaining):",
        "    if remaining == 0: return True",
        "    if i == len(nums) or remaining < 0: return False",
        "    take = dfs(i + 1, remaining - nums[i])",
        "    skip = dfs(i + 1, remaining)",
        "    return take or skip",
        "return dfs(0, target)",
      ],
      code: `def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2

    def dfs(i, remaining):
        if remaining == 0:
            return True
        if i == len(nums) or remaining < 0:
            return False
        take = dfs(i + 1, remaining - nums[i])
        skip = dfs(i + 1, remaining)
        return take or skip

    return dfs(0, target)`,
      steps: [
        {
          title: "Add the numbers first",
          body:
            "Before any partition talk, compute the total: `1 + 5 + 11 + 5 = 22`.\n\nTwo equal halves must add up to this total, so this one number decides everything that follows.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 11, 5],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "sum = 1 + 5 + 11 + 5 = 22",
            },
            { kind: "vars", items: [{ name: "total", value: "22", state: "found" }] },
          ],
        },
        {
          title: "22 is even → each half is 11",
          body:
            "An odd total can never split into two equal halves, so the guard `total % 2` runs first: `22 % 2 = 0`, it passes.\n\nEach half must then be exactly `22 // 2 = 11` - the question becomes *can some subset of nums reach 11?*",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "22",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → target = 11",
            },
            { kind: "vars", items: [{ name: "target", value: "11", state: "active" }] },
          ],
        },
        {
          title: "dfs(0, 11): take 1 → 10 left",
          body:
            "The recursion starts at index 0 with `remaining = 11`. First branch: **take** `nums[0] = 1`, so the remainder becomes `11 - 1 = 10` and the call descends to `dfs(1, 10)`.\n\nThe parent frame stays on the stack, waiting for the result.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 11, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "11", op: "−", right: "1", result: "10" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 10)", args: "took 1", state: "active" },
                { name: "dfs(0, 11)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take 5 as well → 5 left",
          body:
            "Same move at index 1: take `5`, so `10 - 5 = 5` and the call becomes `dfs(2, 5)`.\n\nThe chosen subset so far is `[1, 5]`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 11, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "10", op: "−", right: "5", result: "5" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 5)", args: "took 5", state: "active" },
                { name: "dfs(1, 10)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 11)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Try 11: 5 − 11 = −6",
          body:
            "At index 2 the next number is 11, much bigger than the 5 still needed. The arithmetic first: `5 - 11 = -6`.\n\nA negative remainder can never be repaired by taking more numbers, so the guard `remaining < 0` kills this branch immediately.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 11, 5],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "11",
              result: "−6",
              verdict: "too-big",
              verdictText: "negative remainder → dead branch",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, −6)", args: "remaining < 0 → False", state: "returning" },
                { name: "dfs(2, 5)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Backtrack, skip 11 → still 5",
          body:
            "The take-branch returned False, so `take or skip` tries the **skip** branch: `dfs(3, 5)` - same remainder, next index.\n\nNow the last number, 5, is considered.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 11, 5],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 5)", args: "skipped 11", state: "active" },
                { name: "dfs(2, 5)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 − 5 = 0 → success",
          body:
            "Taking the last 5 leaves `5 - 5 = 0`. The next call checks `remaining == 0` first and returns True.\n\nThe subset `[1, 5, 5]` sums to 11 and the rest `[11]` sums to 11 - a valid partition.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 5, 11, 5],
              states: { 0: "found", 1: "found", 2: "out", 3: "found" },
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "5",
              result: "0",
              verdict: "match",
              verdictText: "remaining == 0 → True",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 0)", args: "returns True", state: "returning" },
                { name: "dfs(3, 5)", args: "gets True", state: "returning" },
                { name: "dfs(2, 5)", args: "gets True", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "True bubbles all the way up",
          body:
            "Every frame returns that True through `take or skip`, so the top-level `dfs(0, 11)` returns True.\n\nThe catch: when the target is unreachable, all 2ⁿ subsets are explored before giving up.",
          pseudoLine: 10,
          codeLine: 16,
          note: {
            kind: "warn",
            title: "Exponential",
            text: "n = 30 already gives over a billion branches - the DP approaches below fix exactly this.",
          },
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(2ⁿ) time · O(n) stack" },
          ],
        },
      ],
    },
    {
      id: "dp-2d",
      name: "2D DP table",
      tagline: "Row i = first i numbers, column s = sum s. Each cell is true if s was possible without the item or with it.",
      time: "O(n · target)",
      space: "O(n · target)",
      pseudocode: [
        "if sum(nums) % 2: return False",
        "target = sum(nums) // 2",
        "dp = (n+1) x (target+1) table of False",
        "dp[i][0] = True for every row i",
        "for i in 1..n:",
        "    for s in 1..target:",
        "        dp[i][s] = dp[i-1][s]",
        "        if s >= nums[i-1]:",
        "            dp[i][s] = dp[i][s] or dp[i-1][s - nums[i-1]]",
        "return dp[n][target]",
      ],
      code: `def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    n = len(nums)
    dp = [[False] * (target + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        dp[i][0] = True
    for i in range(1, n + 1):
        for s in range(1, target + 1):
            dp[i][s] = dp[i - 1][s]
            if s >= nums[i - 1]:
                dp[i][s] = dp[i][s] or dp[i - 1][s - nums[i - 1]]
    return dp[n][target]`,
      steps: [
        {
          title: "One row per number, one column per sum",
          body:
            "`dp[i][s]` = can the first `i` numbers make sum `s`? Row 0 uses no numbers, so only sum 0 is possible.\n\nTotal 22 is even → `target = 11`: the table is `n + 1 = 5` rows by `target + 1 = 12` columns, and column 0 is True in every row (the empty subset).",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found", "3,0": "found", "4,0": "found" },
              caption: "columns are sums 0..11 · row 0 = no numbers used",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "target", value: "11" },
              ],
            },
          ],
        },
        {
          title: "Row 1, s = 1: 1 − 1 = 0",
          body:
            "First working cell. Two candidates decide it: **skip** 1 → `dp[0][1] = F`; **take** 1 → the previous sum must have been `1 - 1 = 0`, and `dp[0][0] = T`.\n\n`F or T = T`, so the cell is about to become True.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp (before the write)",
              rows: [
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              ],
              states: { "0,0": "found", "0,1": "compare", "1,1": "active" },
              caption: "take nums[0] = 1: dp[0][0] is True → dp[1][1] becomes True",
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "Row 2, s = 1: copy from above",
          body:
            "Now the second number, 5. For `s = 1` the item is too big to contribute (`1 < 5`), so the cell simply copies `dp[1][1] = T`.\n\nThis is the *skip* half of the recurrence - it keeps earlier sums alive.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp (before the write)",
              rows: [
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              ],
              states: { "1,1": "found", "2,1": "active" },
              caption: "s = 1 < 5, so only the value above matters",
            },
            {
              kind: "vars",
              items: [
                { name: "s", value: "1" },
                { name: "num", value: "5" },
                { name: "s ≥ num", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Row 2, s = 5: 5 − 5 = 0",
          body:
            "At `s = 5` the item fits exactly: `5 - 5 = 0` and `dp[1][0] = T`.\n\nSo `dp[2][5] = F or T = T` - the subset `[5]` alone reaches 5.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp (before the write)",
              rows: [
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              ],
              states: { "1,0": "found", "1,5": "compare", "2,5": "active" },
            },
            { kind: "calc", left: "5", op: "−", right: "5", result: "0" },
          ],
        },
        {
          title: "Row 2, s = 6: 6 − 5 = 1",
          body:
            "One column further: `6 - 5 = 1`, and `dp[1][1]` was made True by the first number.\n\n`dp[2][6] = T` - sum 6 is `1 + 5`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp (before the write)",
              rows: [
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              ],
              states: { "1,1": "found", "1,6": "compare", "2,6": "active" },
            },
            { kind: "calc", left: "6", op: "−", right: "5", result: "1" },
          ],
        },
        {
          title: "Row 3, s = 11: 11 − 11 = 0",
          body:
            "The third number is 11 - exactly the target. `11 - 11 = 0` and `dp[2][0] = T`, so `dp[3][11]` is about to become True.\n\nOne element already reaches 11, but the algorithm does not stop - it still fills the remaining rows.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp (before the write)",
              rows: [
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "T", "T", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              ],
              states: { "2,0": "found", "2,11": "compare", "3,11": "active" },
            },
            { kind: "calc", left: "11", op: "−", right: "11", result: "0" },
          ],
        },
        {
          title: "Row 4, s = 11: copy T from above",
          body:
            "Last number 5. For `s = 11` the cell above is already True, so the copy `dp[4][11] = dp[3][11]` decides it before the item is even considered.\n\n(And if it were not, `11 - 5 = 6` with `dp[3][6] = T` would work too.)",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp (before the write)",
              rows: [
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "T", "T", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "T", "T", "F", "F", "F", "F", "T"],
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              ],
              states: { "3,11": "found", "4,11": "active", "3,6": "compare" },
            },
            { kind: "calc", left: "11", op: "−", right: "5", result: "6" },
          ],
        },
        {
          title: "Return dp[4][11] = True",
          body:
            "The target cell in the last row is True: `[1, 5, 5]` and `[11]` are the two halves.\n\nRoughly `n · target` cells were computed once each - polynomial instead of exponential.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "T", "T", "F", "F", "F", "F", "F"],
                ["T", "T", "F", "F", "F", "T", "T", "F", "F", "F", "F", "T"],
                ["T", "T", "F", "F", "F", "T", "T", "F", "F", "F", "T", "T"],
              ],
              states: { "4,11": "found" },
              caption: "dp[4][11] = True → there is a subset summing to 11",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n·target) time · O(n·target) space" },
          ],
        },
      ],
    },
    {
      id: "dp-1d",
      name: "1D DP (rolling array)",
      tagline: "One array of reachable sums, updated in place - iterate sums high to low so each number is used once.",
      time: "O(n · target)",
      space: "O(target)",
      pseudocode: [
        "if sum(nums) % 2: return False",
        "target = sum(nums) // 2",
        "dp = [False] * (target + 1)",
        "dp[0] = True",
        "for num in nums:",
        "    for s in range(target, num - 1, -1):",
        "        dp[s] = dp[s] or dp[s - num]",
        "return dp[target]",
      ],
      code: `def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    dp = [False] * (target + 1)
    dp[0] = True
    for num in nums:
        for s in range(target, num - 1, -1):
            dp[s] = dp[s] or dp[s - num]
    return dp[target]`,
      steps: [
        {
          title: "dp[0] = True: the empty subset",
          body:
            "The 2D table is overkill: row `i` is computed only from row `i - 1`. Keep one array `dp[s]` = *some subset makes s*, of length `target + 1 = 12`.\n\nOnly `dp[0]` is True at the start - the empty subset sums to 0.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "found" },
              caption: "index = sum · value = reachable?",
            },
          ],
        },
        {
          title: "num = 1, s = 1: 1 − 1 = 0",
          body:
            "For each number, sums are visited from 11 down to `num`. At `s = 1`: the old `dp[1]` is False, but `dp[1 - 1] = dp[0]` is True.\n\n`F or T = T` - sum 1 becomes reachable.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp (before the write)",
              values: ["T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "s", index: 1 }],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "dp[1] or dp[0]", value: "F or T = T", state: "found" }] },
          ],
        },
        {
          title: "num = 5: 6 − 5 = 1, 5 − 5 = 0",
          body:
            "Descending again. At `s = 6`: `dp[6] or dp[1]` = `F or T = T`. At `s = 5`: `dp[5] or dp[0]` = `F or T = T`.\n\nAfter this number the reachable sums are 0, 1, 5, 6.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp (before the pass over 5)",
              values: ["T", "T", "F", "F", "F", "F", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "compare", 1: "compare", 5: "active", 6: "active" },
            },
            { kind: "calc", left: "6", op: "−", right: "5", result: "1" },
            { kind: "vars", items: [{ name: "dp[5] or dp[0]", value: "F or T = T", state: "found" }] },
          ],
        },
        {
          title: "Why descending order?",
          body:
            "If the loop ran upward, the `dp[5]` just written would be reused at `s = 10`: `dp[10] or dp[5]` would flip to True from a value produced by this same 5 - counting 5 twice.\n\nGoing down means `dp[s - num]` is always from *before* this number, so each number is used at most once.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The same 5 twice",
            text: "With an ascending loop, 10 = 5 + 5 would be claimed although there is only one 5 left in this row.",
          },
          visual: [
            {
              kind: "array",
              label: "dp (hypothetical, ascending)",
              values: ["T", "T", "F", "F", "F", "T", "F", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 5: "active", 10: "compare" },
            },
            { kind: "calc", left: "10", op: "−", right: "5", result: "5" },
          ],
        },
        {
          title: "num = 11: 11 − 11 = 0",
          body:
            "Only `s = 11` is in range for 11. `dp[11] or dp[0]` = `F or T = T`.\n\nThe target is reachable now - but the loop keeps going, because the answer is read only at the end.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp (before the pass over 11)",
              values: ["T", "T", "F", "F", "F", "T", "T", "F", "F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "compare", 11: "active" },
              pointers: [{ name: "s", index: 11 }],
            },
            { kind: "calc", left: "11", op: "−", right: "11", result: "0" },
          ],
        },
        {
          title: "num = 5 again: dp[11] stays True",
          body:
            "The last 5 fills more slots: `10 - 5 = 5` turns 10 True, and at `s = 11` the value is already True, so `T or dp[6]` stays True.\n\nA slot never turns back to False - reachability only grows.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dp (before the last pass)",
              values: ["T", "T", "F", "F", "F", "T", "T", "F", "F", "F", "F", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 5: "compare", 6: "compare", 10: "active", 11: "active" },
            },
            { kind: "calc", left: "10", op: "−", right: "5", result: "5" },
          ],
        },
        {
          title: "Return dp[11] = True",
          body:
            "`dp[target]` is True, so `[1, 5, 5]` and `[11]` are the two halves.\n\nSame `O(n · target)` time as the 2D table, but only 12 slots instead of 60.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: ["T", "T", "F", "F", "F", "T", "T", "F", "F", "F", "T", "T"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 11: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n·target) time · O(target) space" },
          ],
        },
      ],
    },
    {
      id: "bitset-dp",
      name: "Bitset DP",
      tagline: "Pack the reachable sums into the bits of one integer: adding a number is a shift and an OR.",
      time: "O(n · target / word)",
      space: "O(target / word)",
      pseudocode: [
        "if sum(nums) % 2: return False",
        "target = sum(nums) // 2",
        "bits = 1                      # bit s set ⇔ sum s reachable",
        "for num in nums:",
        "    bits |= bits << num       # every sum s also gives s + num",
        "return (bits >> target) & 1 == 1",
      ],
      code: `def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    bits = 1
    for num in nums:
        bits |= bits << num
    return (bits >> target) & 1 == 1`,
      steps: [
        {
          title: "One integer, one bit per sum",
          body:
            "`bits` is a binary number where bit `s` is 1 exactly when sum `s` is reachable. Start with `bits = 1` - only bit 0, the empty subset.\n\nThe array shows sums 0..11; higher bits exist but never matter for the answer.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "bits (sums 0..11)",
              values: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "found" },
              caption: "bit s = 1 ⇔ sum s is reachable",
            },
            { kind: "vars", items: [{ name: "bits", value: "0b1" }] },
          ],
        },
        {
          title: "num = 1: shift bit 0 → bit 1",
          body:
            "`bits << 1` moves every set bit one place left: sum `s` becomes `s + 1`. Here `0 + 1 = 1`.\n\nOR-ing the shifted copy back keeps the old sums - bits 0 and 1 will both be set.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits (before the OR)",
              values: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "bits << 1", value: "0b10" }] },
          ],
        },
        {
          title: "Union: bits = 0b11",
          body:
            "`0b1 or 0b10 = 0b11` - sums 0 and 1 are reachable. The reachable set is written as the set bits of a single integer.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "bits", value: "0b11", state: "found" }] },
          ],
        },
        {
          title: "num = 5: {0, 1} shifts to {5, 6}",
          body:
            "Shifting by 5 sends `0 → 5` and `1 → 6`. Those two target bits are what the shift will set.\n\nFirst the shift is computed, then it is merged.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits (before the OR)",
              values: [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "compare", 1: "compare", 5: "compare", 6: "compare" },
            },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6" },
            { kind: "vars", items: [{ name: "bits << 5", value: "0b1100000" }] },
          ],
        },
        {
          title: "Union: reachable 0, 1, 5, 6",
          body:
            "`0b11 or 0b1100000 = 0b1100011`. Exactly the set the 1D DP had after two numbers - but stored in one integer.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 1: "found", 5: "found", 6: "found" },
            },
            { kind: "vars", items: [{ name: "bits", value: "0b1100011", state: "found" }] },
          ],
        },
        {
          title: "num = 11: bit 0 → bit 11",
          body:
            "The shift by 11 sets bits 11, 12, 16 and 17 from `{0, 1, 5, 6}`. Only sums up to `target = 11` are shown - bit 11 appears because `0 + 11 = 11`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits (before the OR)",
              values: [1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 0: "compare", 11: "compare" },
            },
            { kind: "calc", left: "0", op: "+", right: "11", result: "11" },
          ],
        },
        {
          title: "Union: bit 11 is set",
          body:
            "`11 - 11 = 0` and bit 0 was set, so bit 11 becomes set. The target sum is reachable after three numbers.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits",
              values: [1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 11: "found" },
            },
            { kind: "vars", items: [{ name: "bit 11", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Last 5: 5 + 5 = 10, 11 unchanged",
          body:
            "The final 5 shifts `5 → 10` and `6 → 11`. Bit 11 was already set; bit 10 is new.\n\nThe answer bit can no longer change - OR only ever adds bits.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bits (final)",
              values: [1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 6: "compare", 10: "found", 11: "found" },
            },
            { kind: "calc", left: "5", op: "+", right: "5", result: "10" },
          ],
        },
        {
          title: "Test the target bit",
          body:
            "The answer is bit 11 of `bits`: shift right by 11 and mask with 1 → `1`, so it is True.\n\nOne shift-and-OR per number, on machine words - the hardware handles 64 bits at a time.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "bits (final)",
              values: [1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
              states: { 11: "found" },
            },
            { kind: "vars", items: [{ name: "(bits >> 11) & 1", value: "1", state: "found" }] },
            { kind: "answer", label: "return", value: "true", sub: "O(n·target/word) time · O(target/word) space" },
          ],
        },
      ],
    },
  ],
};
