import type { Lesson } from "../../lib/types";

export const makeTheXOROfAllSegmentsEqualToZero: Lesson = {
  question: 1787,
  statement:
    "You are given an integer array `nums` and an integer `k`. The XOR of a segment `[left, right]` is the XOR of every element from `nums[left]` to `nums[right]`. In one change you may replace any element by any integer. Return the minimum number of changes needed so that **every** segment of length `k` has XOR 0.",
  example: {
    input: "nums = [1,2,4,1,2,5,1,2,6], k = 3",
    output: "3",
    explanation:
      "Change the last column to 3: [1,2,3,1,2,3,1,2,3]. Every window of length 3 is then a permutation of 1, 2, 3 and XORs to 1 ^ 2 ^ 3 = 0.",
  },
  tags: ["Array", "Bit Manipulation", "Dynamic Programming"],
  approaches: [
    {
      id: "brute",
      name: "Brute force recursion",
      tagline: "Assign every column every possible value and keep the cheapest assignment whose XOR is 0.",
      time: "O(1024^k · n)",
      space: "O(k)",
      pseudocode: [
        "cols = [nums[i::k] for i in range(k)]",
        "best = infinity",
        "def dfs(i, x, cost):",
        "    if i == k:",
        "        if x == 0: best = min(best, cost)",
        "        return",
        "    for v in 0 .. 1023:",
        "        dfs(i + 1, x ^ v, cost + mismatches(i, v))",
        "dfs(0, 0, 0)",
        "return best",
      ],
      code: `def min_changes(nums, k):
    cols = [nums[i::k] for i in range(k)]
    best = float("inf")

    def dfs(i, x, cost):
        nonlocal best
        if i == k:
            if x == 0:
                best = min(best, cost)
            return
        for v in range(1024):
            dfs(i + 1, x ^ v, cost + sum(t != v for t in cols[i]))

    dfs(0, 0, 0)
    return best`,
      steps: [
        {
          title: "One column per residue class",
          body:
            "Every window of length `k` contains exactly one index of each residue class `i % k`. If each class is constant and the `k` class values XOR to 0, every window XORs to 0 - and comparing two neighbouring windows forces `nums[i] == nums[i+k]`.\n\nSo we choose one value per column, make the chosen values XOR to 0, and pay 1 for every cell that disagrees. Values fit in 10 bits (0..1023), so there are 1024 possible choices per column.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 4, 1, 2, 5, 1, 2, 6],
              caption: "k = 3: indices 0, 3, 6 form column 0, and so on",
            },
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              caption: "row i = nums[i::k] - one value per column must be chosen",
            },
          ],
        },
        {
          title: "Start: dfs(0, 0, 0)",
          body:
            "The recursion decides one column at a time. `i` is the current column, `x` is the XOR of the values chosen so far, and `cost` counts changes already paid.\n\nAt the root nothing is chosen yet.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 0, 0)", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "x", value: "0" },
                { name: "cost", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Column 0: try v = 1",
          body:
            "The loop tries `v = 0, 1, 2, …` for column 0. With `v = 1` all three cells already match, so `mismatches = 0`.\n\nRecurse with `x = 0 ^ 1 = 1` and `cost = 0`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "active" },
            },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1, 0)", state: "active" },
                { name: "dfs(0, 0, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Column 1: try v = 2",
          body:
            "Column 1 is `[2, 2, 2]`, so `v = 2` is free as well. The running XOR becomes `1 ^ 2 = 3`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found", "2,0": "active" },
            },
            { kind: "calc", left: "1", op: "^", right: "2", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 3, 0)", state: "active" },
                { name: "dfs(1, 1, 0)", state: "waiting" },
                { name: "dfs(0, 0, 0)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Column 2: only v = 3 closes it",
          body:
            "The leaf requires `x == 0`, so here `v` must satisfy `3 ^ v = 0`, i.e. `v = 3`.\n\nColumn 2 is `[4, 5, 6]` - it contains no 3, so all three cells would change.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              states: { "2,0": "compare", "2,1": "compare", "2,2": "compare" },
            },
            { kind: "calc", left: "3", op: "^", right: "3", result: "0", verdict: "match", verdictText: "leaf XOR is 0" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "v needed", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Leaf: cost 3 → best = 3",
          body:
            "At `i == k` the XOR is 0, so record `cost = 0 + 0 + 3 = 3`: `best = 3`.\n\nThe call returns and the loops keep trying other values.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              states: { "2,0": "out", "2,1": "out", "2,2": "out" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 0, 3)", state: "returning" },
                { name: "dfs(2, 3, 0)", state: "returning" },
                { name: "dfs(1, 1, 0)", state: "waiting" },
                { name: "dfs(0, 0, 0)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Next branch: v = 4 in column 1",
          body:
            "Back at column 1 the loop continues with `v = 4`: all three cells change (none is 4), and `x = 1 ^ 4 = 5`. Column 2 would then need `v = 5`, costing 2 more - a total of 5, worse than 3.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              states: { "1,0": "compare", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", left: "1", op: "^", right: "4", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3" },
                { name: "this branch", value: "5", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Answer: 3",
          body:
            "All `1024^k` assignments are explored and 3 is the best one. Correct - but exponential in `k`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "exponential search" }],
        },
      ],
    },
    {
      id: "xor-dp",
      name: "XOR-state DP",
      tagline: "Keep only the XOR so far: dp[x] = cheapest cost for each of the 1024 states.",
      time: "O(k · 1024²)",
      space: "O(1024)",
      pseudocode: [
        "cnts = [Counter(nums[i::k]) for i in range(k)]",
        "dp = [inf] * 1024; dp[0] = 0",
        "for cnt in cnts:",
        "    size = sum(cnt.values())",
        "    ndp = [inf] * 1024",
        "    for x where dp[x] < inf:",
        "        for v in 0 .. 1023:",
        "            ndp[x ^ v] = min(ndp[x ^ v], dp[x] + size - cnt[v])",
        "    dp = ndp",
        "return dp[0]",
      ],
      code: `from collections import Counter

def min_changes(nums, k):
    cnts = [Counter(nums[i::k]) for i in range(k)]
    dp = [float("inf")] * 1024
    dp[0] = 0
    for cnt in cnts:
        size = sum(cnt.values())
        ndp = [float("inf")] * 1024
        for x in range(1024):
            if dp[x] == float("inf"):
                continue
            for v in range(1024):
                ndp[x ^ v] = min(ndp[x ^ v], dp[x] + size - cnt[v])
        dp = ndp
    return dp[0]`,
      steps: [
        {
          title: "Count each column",
          body:
            "Instead of remembering whole assignments, remember only the XOR of the choices so far. First count how often each value appears in each column: changing column `i` to `v` costs `size - count[v]`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              caption: "row i = nums[i::k]",
            },
            { kind: "hash", label: "cnts[0]", entries: [{ key: "1", value: "3", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "size 0", value: "3" },
                { name: "size 1", value: "3" },
                { name: "size 2", value: "3" },
              ],
            },
          ],
        },
        {
          title: "dp: cheapest cost per XOR state",
          body:
            "`dp[x]` is the minimum changes so that the columns processed so far XOR to `x`. Before any column only `x = 0` is reachable, for free; the other 1023 states are infinity.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0", value: "0", state: "found" },
                { key: "1", value: "∞", state: "muted" },
                { key: "…", value: "∞", state: "muted" },
                { key: "1023", value: "∞", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Column 0: v = 1 → XOR 1, cost 0",
          body:
            "For every reachable `x` and every `v` we relax `ndp[x ^ v]`. From `x = 0`, `v = 1` gives XOR 1 at cost `3 - 3 = 0`.\n\nEvery other `v` does not appear in the column, so it costs the full 3.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            { kind: "calc", label: "cost = size − count[1]", left: "3", op: "−", right: "3", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "v", value: "1" },
                { name: "x ^ v", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "dp after column 0",
          body:
            "`ndp` becomes the new `dp`: state 1 costs 0, every other state costs 3 (change the single element to that value).",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "0", value: "3" },
                { key: "2", value: "3" },
                { key: "…", value: "3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Column 1: carry the 2s forward",
          body:
            "From `x = 1` with `v = 2`: XOR `1 ^ 2 = 3`, cost `0 + (3 - 3) = 0`. State 3 becomes the cheapest.\n\nState 0 is also reachable: from `x = 1` change the column to `v = 1`, cost 3.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            { kind: "calc", left: "1", op: "^", right: "2", result: "3" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "3", value: "0", state: "found" },
                { key: "0", value: "3" },
                { key: "1", value: "3" },
                { key: "…", value: "3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Column 2: try v = 4",
          body:
            "Column 2 counts `{4: 1, 5: 1, 6: 1}`. From `x = 3` with `v = 4`: XOR `3 ^ 4 = 7`, cost `0 + (3 - 1) = 2`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              states: { "2,0": "active", "2,1": "compare", "2,2": "compare" },
            },
            {
              kind: "hash",
              label: "cnts[2]",
              entries: [
                { key: "4", value: "1", state: "active" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
            { kind: "calc", left: "3", op: "^", right: "4", result: "7" },
            { kind: "calc", label: "cost", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Reaching XOR 0 needs v = 3",
          body:
            "The answer is `dp[0]`, so we need `x ^ v = 0` - from `x = 3` that means `v = 3`, a value that is *not* in the column. Cost `3 - 0 = 3`.\n\nThe DP scans all 1024 values for every state, though only a handful are in the column - that waste is what the next approach removes.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "3", op: "^", right: "3", result: "0", verdict: "match", verdictText: "target state" },
            { kind: "calc", label: "cost", left: "3", op: "−", right: "0", result: "3" },
            { kind: "hash", label: "dp[0]", entries: [{ key: "0", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Answer: dp[0] = 3",
          body:
            "The minimum over all assignments is 3 - for example `[1,2,3,1,2,3,1,2,3]`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(k · 1024²)" }],
        },
      ],
    },
    {
      id: "count-dp",
      name: "Per-slot count DP",
      tagline: "A column's absent values are all equivalent: start every state at min(dp) + size, then refine with the values that exist.",
      time: "O(n + k · 1024 · m)",
      space: "O(1024)",
      pseudocode: [
        "cnts = [Counter(nums[i::k]) for i in range(k)]",
        "dp = [inf] * 1024; dp[0] = 0",
        "for cnt in cnts:",
        "    size = sum(cnt.values())",
        "    base = min(dp) + size          # change the whole column",
        "    ndp = [base] * 1024",
        "    for x where dp[x] < inf:",
        "        for v, c in cnt.items():",
        "            ndp[x ^ v] = min(ndp[x ^ v], dp[x] + size - c)",
        "    dp = ndp",
        "return dp[0]",
      ],
      code: `from collections import Counter

def min_changes(nums, k):
    cnts = [Counter(nums[i::k]) for i in range(k)]
    dp = [float("inf")] * 1024
    dp[0] = 0
    for cnt in cnts:
        size = sum(cnt.values())
        base = min(dp) + size
        ndp = [base] * 1024
        for x in range(1024):
            if dp[x] == float("inf"):
                continue
            for v, c in cnt.items():
                ndp[x ^ v] = min(ndp[x ^ v], dp[x] + size - c)
        dp = ndp
    return dp[0]`,
      steps: [
        {
          title: "Columns and counts",
          body:
            "Same setup: one column per residue class, each with a counter of its values. Keeping `c` copies of `v` in a column of size `size` costs `size - c`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              caption: "row i = nums[i::k]",
            },
            {
              kind: "hash",
              label: "cnts[2]",
              entries: [
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "The shortcut: base = min(dp) + size",
          body:
            "If a column takes a value it does not contain, every element of that column changes - and every XOR state becomes reachable, because we may pick the value after choosing the target.\n\nSo all 1024 states start at `min(dp) + size`: take the best state so far and pay for the whole column. This one line replaces 1024 inner iterations per state.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "dp before", entries: [{ key: "0", value: "0", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "min(dp)", value: "0" },
                { name: "size", value: "3" },
                { name: "base", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Column 0: keeping the 1s beats the base",
          body:
            "From `x = 0`, `v = 1` appears 3 times: cost `3 - 3 = 0`, XOR 1. So `ndp[1] = 0`, better than the base 3.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found" },
            },
            { kind: "calc", label: "cost", left: "3", op: "−", right: "3", result: "0" },
            {
              kind: "hash",
              label: "ndp",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "others", value: "3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "dp after column 0",
          body:
            "`dp = {1: 0, everything else: 3}`. State 1 is free; any other XOR needs exactly one change.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "0", value: "3" },
                { key: "2", value: "3" },
                { key: "…", value: "3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Column 1: dp[3] = 0",
          body:
            "`base = min(dp) + 3 = 0 + 3 = 3`. Then from `x = 1`, `v = 2` (count 3) gives XOR 3 at cost 0.\n\n`dp = {3: 0, everything else: 3}`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "1", op: "^", right: "2", result: "3" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "3", value: "0", state: "found" },
                { key: "0", value: "3" },
                { key: "1", value: "3" },
                { key: "…", value: "3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Column 2: base = 0 + 3 = 3",
          body:
            "`min(dp) = 0` (state 3), so the base is 3: change all three cells of `[4, 5, 6]` to `3`, and the total XOR becomes `1 ^ 2 ^ 3 = 0`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "cols",
              rows: [
                [1, 1, 1],
                [2, 2, 2],
                [4, 5, 6],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "calc", left: "1", op: "^", right: "2", result: "3" },
            { kind: "calc", left: "3", op: "^", right: "3", result: "0", verdict: "match", verdictText: "total XOR" },
            { kind: "vars", items: [{ name: "base", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Column values cost 2 but miss XOR 0",
          body:
            "Keeping any of 4, 5, 6 costs only `3 - 1 = 2`, but the final XOR would be 7, 6 or 5 - never 0. So `dp[0]` keeps the base value 3.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "cnts[2]",
              entries: [
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
              ],
            },
            { kind: "calc", left: "3", op: "^", right: "4", result: "7" },
            { kind: "calc", label: "cost", left: "3", op: "−", right: "1", result: "2" },
            { kind: "hash", label: "dp[0]", entries: [{ key: "0", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Answer: dp[0] = 3",
          body:
            "The minimum is 3 - achieved by `[1,2,3,1,2,3,1,2,3]`. Only values that actually appear in a column are ever tried, so the inner work is `1024 × m` per column instead of `1024 × 1024`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n + k · 1024 · m)" }],
        },
      ],
    },
  ],
};
