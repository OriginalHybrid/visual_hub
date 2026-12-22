import type { Lesson } from "../../lib/types";

export const minimumIncompatibility: Lesson = {
  question: 1681,
  statement:
    "Split `nums` into `k` subsets of equal size `n / k` so that every number is used exactly once and no subset contains duplicates. A subset's incompatibility is `max - min`; return the minimum possible sum of incompatibilities, or `-1` if no valid split exists.",
  example: {
    input: "nums = [1,2,1,4], k = 2",
    output: "4",
    explanation: "Best split: [1,2] and [1,4] -> (2 - 1) + (4 - 1) = 4.",
  },
  tags: ["Array", "Dynamic Programming", "Bit Manipulation", "Backtracking"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Try every legal group of size d, recurse on what is left, keep the cheapest total.",
      time: "O(n! / (d!^k * k!))",
      space: "O(n)",
      pseudocode: [
        "d = n // k",
        "solve(remaining):",
        "    if remaining is empty: return 0",
        "    best = INF",
        "    for group in sorted(set(combinations(remaining, d))):",
        "        if group has duplicates: continue",
        "        cost = max(group) - min(group)",
        "        best = min(best, cost + solve(remaining - group))",
        "    return best",
        "answer = solve(sorted(nums))",
        "return answer if answer < INF else -1",
      ],
      code: `from itertools import combinations

def minimum_incompatibility(nums, k):
    d = len(nums) // k
    def solve(remaining):
        if not remaining:
            return 0
        best = float("inf")
        for group in sorted(set(combinations(remaining, d))):
            if len(set(group)) < d:
                continue
            rest = list(remaining)
            for x in group:
                rest.remove(x)
            cost = max(group) - min(group)
            best = min(best, cost + solve(tuple(rest)))
        return best
    ans = solve(tuple(sorted(nums)))
    return -1 if ans == float("inf") else ans`,
      steps: [
        {
          title: "Each group holds d = 2",
          body:
            "`n = 4` numbers and `k = 2` groups, so every group has exactly `d = n / k = 2` values. The split must use every number once, and no group may repeat a value.\n\nA group's incompatibility is just `max - min`, so we want each group's values to sit as close together as possible.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 1, 4] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "k", value: "2" },
                { name: "d", value: "2" },
              ],
            },
          ],
        },
        {
          title: "First candidate: [1, 1]",
          body:
            "The recursion tries every group of 2 values from what is left, in sorted order. The first is `[1, 1]` - two equal values in one group, which the rules forbid.\n\nSkip it: this branch can never be part of a valid split.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 4],
              states: { 0: "compare", 2: "compare" },
            },
            {
              kind: "matrix",
              label: "candidate group",
              rows: [["1", "1"]],
              states: { "0,0": "compare", "0,1": "compare" },
              caption: "rejected: the value 1 appears twice",
            },
          ],
        },
        {
          title: "Next candidate [1, 2]: cost 1",
          body:
            "`[1, 2]` has distinct values, so it is a legal group. Its incompatibility is `max - min = 2 - 1 = 1`.\n\nThe numbers left over - `[1, 4]` - are handed to a smaller recursive call.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 4],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "candidate group",
              rows: [["1", "2"]],
              states: { "0,0": "active", "0,1": "active" },
            },
          ],
        },
        {
          title: "Recurse on the rest [1, 4]",
          body:
            "Inside the call, the only legal group of 2 from `[1, 4]` is `[1, 4]` itself (this 1 is the second 1 of the array), with cost `4 - 1 = 3`. The remaining multiset then becomes empty.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "(1, 4)", state: "active" },
                { name: "solve", args: "(1, 1, 2, 4)", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 4],
              states: { 0: "out", 1: "out", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Empty rest returns 0",
          body:
            "With nothing left to place, the base case returns `0`. So the inner call finishes with `3 + 0 = 3`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "()", state: "active" },
                { name: "solve", args: "(1, 4)", state: "waiting" },
                { name: "solve", args: "(1, 1, 2, 4)", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "0", result: "3" },
          ],
        },
        {
          title: "Branch total: 1 + 3 = 4",
          body:
            "Back in the top call: group cost `1` plus the inner result `3` gives `4`. That is the best total so far.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "matrix",
              label: "groups so far",
              rows: [["1", "2"], ["1", "4"]],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Candidate [1, 4]: cost 3",
          body:
            "The next candidate is `[1, 4]`: `max - min = 4 - 1 = 3`. The numbers left over are `[1, 2]`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 4],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "active" },
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "3 + 1 = 4: a tie, not an improvement",
          body:
            "The rest `[1, 2]` costs `1`, so this branch also totals `3 + 1 = 4`. The minimum stays `4` - many different splits tie.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "[2, 4] leaves [1, 1]: dead end",
          body:
            "Last candidate: `[2, 4]` costs `2`, but the rest is `[1, 1]` - duplicates again, so the recursion returns infinity and this branch is thrown away.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 4],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "active" },
            },
            {
              kind: "matrix",
              label: "candidate groups",
              rows: [["1", "2"], ["1", "4"], ["2", "4"]],
              states: { "2,0": "out", "2,1": "out" },
              caption: "the leftover [1, 1] cannot form a group",
            },
          ],
        },
        {
          title: "Smallest total is 4",
          body:
            "Every branch was explored; the minimum is `4`, from `[1, 2]` plus `[1, 4]`. Plain backtracking is correct but re-explores the same remaining multisets over and over - that is what the next approach fixes.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "[1, 2] + [1, 4] -> 1 + 3",
            },
          ],
        },
      ],
    },
    {
      id: "backtracking-memo",
      name: "Backtracking + memo",
      tagline: "Same search, but remember the answer for every remaining multiset so repeats are free.",
      time: "O(#distinct multisets * n)",
      space: "O(#distinct multisets)",
      pseudocode: [
        "d = n // k; memo = {}",
        "solve(remaining):",
        "    if remaining is empty: return 0",
        "    if remaining in memo: return memo[remaining]",
        "    best = INF",
        "    for group in sorted(set(combinations(remaining, d))):",
        "        if group has duplicates: continue",
        "        cost = max(group) - min(group)",
        "        best = min(best, cost + solve(remaining - group))",
        "    memo[remaining] = best",
        "    return best",
        "answer = solve(sorted(nums))",
        "return answer if answer < INF else -1",
      ],
      code: `from itertools import combinations

def minimum_incompatibility(nums, k):
    d, memo = len(nums) // k, {}
    def solve(remaining):
        if not remaining:
            return 0
        if remaining in memo:
            return memo[remaining]
        best = float("inf")
        for group in sorted(set(combinations(remaining, d))):
            if len(set(group)) < d:
                continue
            rest = list(remaining)
            for x in group:
                rest.remove(x)
            cost = max(group) - min(group)
            best = min(best, cost + solve(tuple(rest)))
        memo[remaining] = best
        return best
    ans = solve(tuple(sorted(nums)))
    return -1 if ans == float("inf") else ans`,
      steps: [
        {
          title: "Same search, plus a memo",
          body:
            "The recursion tree repeats itself: different orders of picking groups can leave the *same* multiset behind. Store each solved multiset's answer in a dictionary `memo` and return it instantly next time.\n\n`memo` starts empty; keys are tuples like `(1, 4)`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 1, 4] },
            { kind: "hash", label: "memo", entries: [], emptyHint: "memo is empty" },
            { kind: "vars", items: [{ name: "d", value: "2" }] },
          ],
        },
        {
          title: "solve([1,1,2,4]): not cached",
          body:
            "The top call checks `memo` first: `(1, 1, 2, 4)` is not there, so it must be computed. That check is one dictionary lookup - cheap even when the answer is huge.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve", args: "(1, 1, 2, 4)", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no entry for (1, 1, 2, 4)" },
          ],
        },
        {
          title: "Candidate [1, 1] rejected",
          body:
            "As before, the first combination has a duplicate, so it is skipped without any recursive call.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 4],
              states: { 0: "compare", 2: "compare" },
            },
            {
              kind: "matrix",
              label: "candidate group",
              rows: [["1", "1"]],
              states: { "0,0": "compare", "0,1": "compare" },
              caption: "duplicate values - skipped",
            },
          ],
        },
        {
          title: "Candidate [1, 2]: cost 1",
          body:
            "A legal group with `max - min = 2 - 1 = 1`. The remaining multiset `(1, 4)` is passed to `solve`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 4],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "(1, 4)", state: "active" },
                { name: "solve", args: "(1, 1, 2, 4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "solve([1, 4]) costs 3",
          body:
            "Inside: group `[1, 4]` has `max - min = 4 - 1 = 3`, and the rest is empty so it contributes `0`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "(1, 4)", state: "active" },
                { name: "solve", args: "(1, 1, 2, 4)", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 4],
              states: { 0: "out", 1: "out", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "memo[(1, 4)] = 3",
          body:
            "The inner call finishes with `3` and writes it into the memo. Any future call that has exactly `(1, 4)` left will get `3` in O(1) instead of recursing again.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(1, 4)", value: "3", state: "new" }] },
            { kind: "calc", left: "3", op: "+", right: "0", result: "3" },
          ],
        },
        {
          title: "Back up: 1 + 3 = 4",
          body:
            "The outer call adds its group cost to the cached inner answer: `1 + 3 = 4`, the best total so far.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve", args: "(1, 1, 2, 4)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Last candidate [2, 4] -> infinity",
          body:
            "`[2, 4]` costs `2`, but the rest `[1, 1]` has duplicates, so that call returns infinity and the branch is discarded. The memo also holds `(1, 2) = 1` from the `[1, 4]` branch.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 4],
              states: { 0: "muted", 1: "active", 2: "muted", 3: "active" },
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 4)", value: "3", state: "found" },
                { key: "(1, 2)", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer 4",
          body:
            "With memoization the same multiset is solved once. On bigger inputs with many duplicates this collapses an exponential tree into a much smaller DAG.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "memoized backtracking" }],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP",
      tagline: "Encode a subset as bits, then dp[mask] = cheapest split of exactly that subset.",
      time: "O(3^n)",
      space: "O(2^n)",
      pseudocode: [
        "d = n // k; full = 2^n - 1",
        "cost[mask] = max - min for valid masks of size d, else INF",
        "dp[0] = 0, all other dp = INF",
        "for mask in 0 .. full:",
        "    if popcount(mask) % d != 0: continue",
        "    for each non-empty submask of mask:",
        "        dp[mask] = min(dp[mask], dp[mask ^ submask] + cost[submask])",
        "return dp[full] if dp[full] < INF else -1",
      ],
      code: `def minimum_incompatibility(nums, k):
    n, d = len(nums), len(nums) // k
    INF = float("inf")
    full = (1 << n) - 1
    cost = [INF] * (full + 1)
    for mask in range(full + 1):
        vals = [nums[i] for i in range(n) if mask >> i & 1]
        if len(vals) == d == len(set(vals)):
            cost[mask] = max(vals) - min(vals)
    dp = [INF] * (full + 1)
    dp[0] = 0
    for mask in range(full + 1):
        if bin(mask).count("1") % d:
            continue
        sub = mask
        while sub:
            dp[mask] = min(dp[mask], dp[mask ^ sub] + cost[sub])
            sub = (sub - 1) & mask
    return dp[full] if dp[full] < INF else -1`,
      steps: [
        {
          title: "A bitmask is a set of indices",
          body:
            "`n <= 16`, so a subset of indices fits in one integer: bit `i` set means `nums[i]` is used. The whole array is `full = 2^4 - 1 = 1111` (15).\n\nAny group is a mask with exactly `d = 2` bits set.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 1, 4] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "d", value: "2" },
                { name: "full", value: "1111 = 15" },
                { name: "INF", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Precompute each group's cost",
          body:
            "For every mask, collect its values and, if there are exactly `d` distinct ones, store `max - min`. Later \"what does this group cost?\" becomes an array lookup.\n\nMask `0011` picks indices 0 and 1: `[1, 2]` -> cost `1`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 4],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "hash",
              label: "cost",
              entries: [
                { key: "0011", value: "1", state: "found" },
                { key: "0110", value: "1" },
                { key: "1010", value: "2" },
                { key: "1001", value: "3" },
                { key: "1100", value: "3" },
              ],
              emptyHint: "binary masks, bit i = index i",
            },
          ],
        },
        {
          title: "Duplicate masks stay INF",
          body:
            "Mask `0101` picks indices 0 and 2 - both are `1`. `len(vals) == d` holds, but `len(set(vals))` is 1, so `cost[0101]` keeps the sentinel `INF` (infinity).\n\nInfinity is larger than any real total, so an impossible mask can never win a `min`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 1, 4],
              states: { 0: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0101" },
                { name: "vals", value: "(1, 1)" },
                { name: "distinct", value: "1 ≠ 2" },
                { name: "cost", value: "INF", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Base case: dp[0] = 0",
          body:
            "`dp[mask]` is the cheapest way to split exactly the indices in `mask` into full groups. Using no indices costs nothing - the empty split is free.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "dp", entries: [{ key: "0000", value: "0", state: "new" }] },
            { kind: "vars", items: [{ name: "dp[0]", value: "0" }] },
          ],
        },
        {
          title: "One group: dp[0011] = 0 + 1",
          body:
            "For a mask with `d` bits, the only submask that is a full group is the mask itself: `dp[0011] = dp[0] + cost[0011] = 0 + 1 = 1`.\n\nThe same pass fills `dp[0110] = 1`, `dp[1010] = 2`, `dp[1001] = 3`, `dp[1100] = 3`, while `dp[0101]` stays at infinity.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0000", value: "0" },
                { key: "0011", value: "1", state: "new" },
                { key: "0110", value: "1", state: "new" },
                { key: "1010", value: "2" },
                { key: "1001", value: "3" },
                { key: "1100", value: "3" },
                { key: "0101", value: "INF", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Mask 1111: try submask 0011",
          body:
            "For the full mask, enumerate every submask `sub` and combine: the best split of the rest plus the cost of `sub`. With `sub = 0011`: `dp[1100] + cost[0011] = 3 + 1 = 4`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "1111" },
                { name: "sub", value: "0011" },
                { name: "dp[mask]", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Submask 0110: 3 + 1 = 4 again",
          body:
            "`dp[1001] + cost[0110] = 3 + 1 = 4`. Equal, not better - `min` keeps `4`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "sub", value: "0110" },
                { name: "dp[mask]", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Submask 1010: INF + 2 is still INF",
          body:
            "`dp[0101]` is still the sentinel `INF`, so this candidate is `INF + 2` - no finite value at all, so it is discarded.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "INF",
              op: "+",
              right: "2",
              result: "INF",
              verdict: "too-big",
              verdictText: "still worse than 4",
            },
            { kind: "vars", items: [{ name: "sub", value: "1010" }] },
          ],
        },
        {
          title: "dp[full] = 4",
          body:
            "No submask beats 4, so the answer is `dp[1111] = 4`. Enumerating submasks of every mask is `O(3^n)` in total - comfortably fast for `n = 16`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "O(3^n) time · O(2^n) space",
            },
          ],
        },
      ],
    },
  ],
};
