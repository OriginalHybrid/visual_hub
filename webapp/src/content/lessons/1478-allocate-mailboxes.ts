import type { Lesson } from "../../lib/types";

export const allocateMailboxes: Lesson = {
  question: 1478,
  statement:
    "You are given an array `houses` with the positions of houses on a number line and an integer `k`. Place `k` mailboxes anywhere on the line so that each house walks to its nearest mailbox. Return the minimum possible total walking distance.",
  example: {
    input: "houses = [1, 4, 8, 10, 20], k = 3",
    output: "5",
    explanation:
      "Mailboxes at 1, 9 and 20: [1, 4] costs 3, [8, 10] costs 2 and [20] costs 0, for a total of 5.",
  },
  tags: ["Array", "Math", "Dynamic Programming", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every way of cutting the sorted houses into k groups.",
      time: "O(nᵏ)",
      space: "O(n)",
      pseudocode: [
        "sort houses",
        "cost(i, j) = Σ |houses[p] − median|  for p in i..j",
        "solve(start, boxes):",
        "    if boxes == 1: return cost(start, n−1)",
        "    best = ∞",
        "    for end in start..n−boxes:",
        "        best = min(best, cost(start, end) + solve(end+1, boxes−1))",
        "    return best",
        "return solve(0, k)",
      ],
      code: `def min_distance(houses, k):
    houses.sort()
    def cost(i, j):
        m = (i + j) // 2
        return sum(abs(houses[p] - houses[m]) for p in range(i, j + 1))
    def solve(start, boxes):
        if boxes == 1:
            return cost(start, len(houses) - 1)
        best = float("inf")
        for end in range(start, len(houses) - boxes + 1):
            best = min(best, cost(start, end) + solve(end + 1, boxes - 1))
        return best
    return solve(0, k)`,
      steps: [
        {
          title: "Sort first - order never hurts",
          body:
            "Mailboxes can sit anywhere, and each house walks to its nearest one. After sorting, the houses served by one mailbox always form a contiguous group `houses[i..j]`.\n\n`[1, 4, 8, 10, 20]` is already sorted, so we can plan group by group.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "array", label: "houses", values: [1, 4, 8, 10, 20] }],
        },
        {
          title: "One mailbox for a group sits at its median",
          body:
            "For a group `houses[i..j]` the best mailbox position is the **median** house: half the group is on each side, so moving the box left helps one side exactly as much as it hurts the other.\n\nFor `[1, 4]` put it at 1: `|1 - 1| + |4 - 1| = 0 + 3 = 3`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 4, 8, 10, 20],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "median", index: 0 }],
            },
            { kind: "calc", label: "cost(0, 1)", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "solve(0, 3): first split, end = 0",
          body:
            "`solve(start, boxes)` is the best cost for houses `start..n-1` using `boxes` mailboxes. It tries every possible end of the first group.\n\nFirst candidate: house 0 alone, then `solve(1, 2)` handles the remaining four houses.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 3)", args: "end = 0", state: "active" }],
            },
            {
              kind: "array",
              label: "houses",
              values: [1, 4, 8, 10, 20],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
          ],
        },
        {
          title: "solve(1, 2) explores its own splits",
          body:
            "The inner call tries `[4] + [8, 10, 20]`, `[4, 8] + [10, 20]` and `[4, 8, 10] + [20]`.\n\nThe last wins: `[4, 8, 10]` around its median 8 costs `4 + 0 + 2 = 6`, and `[20]` costs 0.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 2)", args: "returns 6", state: "returning" },
                { name: "solve(0, 3)", args: "waiting on end = 0", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "houses",
              values: [1, 4, 8, 10, 20],
              states: { 1: "active", 2: "active", 3: "active", 4: "muted" },
              pointers: [{ name: "median", index: 2 }],
            },
            { kind: "calc", label: "cost(1, 3)", left: "4 + 0", op: "+", right: "2", result: "6" },
          ],
        },
        {
          title: "0 + 6 = 6 → best = 6",
          body:
            "Back in the top call: the first group costs 0 and the rest costs 6, so this split totals 6.\n\n`best` becomes 6 - but the loop is not done.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 3)", args: "best = 6", state: "active" }],
            },
            { kind: "calc", left: "0", op: "+", right: "6", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "end = 1: [1, 4] costs 3",
          body:
            "Next split: the first group is `[1, 4]`, whose median mailbox at 1 costs `0 + 3 = 3`.\n\nThe remaining `[8, 10, 20]` gets 2 mailboxes, and `solve(2, 2)` returns 2 (`[8, 10]` around 9 costs 2, `[20]` costs 0).",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 4, 8, 10, 20],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "median", index: 0 }],
            },
            { kind: "calc", label: "cost(0, 1)", left: "0", op: "+", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "solve(2, 2)", value: "2" }] },
          ],
        },
        {
          title: "3 + 2 = 5 beats 6",
          body:
            "Combine the two halves: `cost(0, 1) + solve(2, 2) = 3 + 2 = 5`.\n\nSmaller than 6, so `best = 5`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "2", result: "5", verdict: "too-small", verdictText: "5 < 6 → new best" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "end = 2: 7 + 0 = 7 → no improvement",
          body:
            "Last top-level split: `[1, 4, 8]` around 4 costs 7, and `solve(3, 2)` gives `[10]` and `[20]` a mailbox each → 0.\n\n`7 > 5`, so `best` stays 5.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 4, 8, 10, 20],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "median", index: 1 }],
            },
            { kind: "calc", left: "7", op: "+", right: "0", result: "7", verdict: "too-big", verdictText: "7 > 5 → keep 5" },
          ],
        },
        {
          title: "Return 5",
          body:
            "Every split was tried and the minimum was 5 - the grouping `[1, 4]`, `[8, 10]`, `[20]`.\n\nCorrect, but the recursion revisits the same ranges over and over.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "mailboxes at 1, 9 and 20" }],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "Same split search, but every (start, boxes) state is cached and solved once.",
      time: "O(k · n²)",
      space: "O(k · n)",
      pseudocode: [
        "sort houses",
        "cost(i, j) = Σ |houses[p] − median|",
        "dp(start, boxes) = min over end of",
        "    cost(start, end) + dp(end + 1, boxes − 1)",
        "dp(start, 1) = cost(start, n − 1)",
        "memoize dp: each (start, boxes) is solved once",
        "return dp(0, k)",
      ],
      code: `from functools import lru_cache
def min_distance(houses, k):
    houses.sort()
    n = len(houses)
    def cost(i, j):
        m = (i + j) // 2
        return sum(abs(houses[p] - houses[m]) for p in range(i, j + 1))
    @lru_cache(None)
    def dp(start, boxes):
        if boxes == 1:
            return cost(start, n - 1)
        return min(cost(start, end) + dp(end + 1, boxes - 1)
                   for end in range(start, n - boxes + 1))
    return dp(0, k)`,
      steps: [
        {
          title: "The same subproblem appears many times",
          body:
            "Without memoization, the recursion recomputes whole subtrees for the same `(start, boxes)` pair again and again.\n\n`@lru_cache` stores every result, turning the tree into a table of at most `n·k` states.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dp(0, 3)", args: "memoized", state: "active" }],
            },
            { kind: "hash", label: "cache", entries: [], emptyHint: "nothing cached yet" },
          ],
        },
        {
          title: "cost(1, 3): median 8",
          body:
            "`houses[1..3] = [4, 8, 10]`. The median is 8, so the cost is `|4 - 8| + |8 - 8| + |10 - 8| = 4 + 0 + 2 = 6`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 4, 8, 10, 20],
              states: { 1: "active", 2: "active", 3: "active" },
              pointers: [{ name: "median", index: 2 }],
            },
            { kind: "calc", left: "4 + 0", op: "+", right: "2", result: "6" },
          ],
        },
        {
          title: "dp(1, 2): try all ends → 6",
          body:
            "`dp(1, 2)` covers `[4, 8, 10, 20]` with 2 mailboxes. Candidates: `0 + 12`, `4 + 10`, `6 + 0`.\n\nThe last wins: `[4, 8, 10]` around 8 plus `[20]` → 6. Cache it.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(1, 2)", args: "= 6", state: "returning" },
                { name: "dp(0, 3)", args: "end = 0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "6", op: "+", right: "0", result: "6" },
            { kind: "hash", label: "cache", entries: [{ key: "dp(1, 2)", value: "6", state: "new" }] },
          ],
        },
        {
          title: "dp(0, 3), end = 0: 0 + 6",
          body:
            "Back at the top: house 0 alone costs 0, and `dp(1, 2) = 6` comes straight from the cache.\n\nCandidate 6, so `best = 6`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "6", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "dp(2, 2): [8, 10] then [20] → 2",
          body:
            "For `[8, 10, 20]` with 2 mailboxes: `[8] + [10, 20]` gives `0 + 10`, while `[8, 10] + [20]` gives `2 + 0 = 2`.\n\nMinimum 2 - cached, so it will never be recomputed.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "0", result: "2" },
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "dp(1, 2)", value: "6" },
                { key: "dp(2, 2)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "end = 1: 3 + 2 = 5 → best",
          body:
            "`cost(0, 1) = 3` plus the cached `dp(2, 2) = 2` gives 5.\n\nBetter than 6, so `best = 5`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "2", result: "5", verdict: "too-small", verdictText: "5 < 6 → new best" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "dp(3, 2) = 0 → end = 2 gives 7",
          body:
            "`[10]` and `[20]` each get their own mailbox, so `dp(3, 2) = 0`. With `cost(0, 2) = 7` the total is 7 - no improvement.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "7", op: "+", right: "0", result: "7", verdict: "too-big", verdictText: "7 > 5 → keep 5" },
          ],
        },
        {
          title: "Return dp(0, 3) = 5",
          body:
            "Each state is computed once, so the whole search costs O(k·n²) time instead of re-exploring the same splits.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "dp(0, 3) with the cache" }],
        },
      ],
    },
    {
      id: "interval-dp",
      name: "Interval DP with medians",
      tagline: "dp[j] = best cost for the first j+1 houses, filled right to left for each extra mailbox.",
      time: "O(k · n²)",
      space: "O(n)",
      pseudocode: [
        "sort houses; pre[i] = houses[0] + ... + houses[i−1]",
        "cost(i, j): m = (i + j) // 2      # the median",
        "    left  = houses[m]·(m − i) − (pre[m] − pre[i])",
        "    right = (pre[j+1] − pre[m+1]) − houses[m]·(j − m)",
        "    return left + right",
        "dp[j] = cost(0, j)                 # 1 mailbox",
        "for boxes in 2..k:",
        "    for j from n−1 down to boxes−1:",
        "        dp[j] = min(dp[i−1] + cost(i, j)) for i in boxes−1..j",
        "return dp[n−1]",
      ],
      code: `def min_distance(houses, k):
    houses.sort()
    n = len(houses)
    pre = [0] * (n + 1)
    for i, h in enumerate(houses):
        pre[i + 1] = pre[i] + h
    def cost(i, j):
        m = (i + j) // 2
        left = houses[m] * (m - i) - (pre[m] - pre[i])
        right = (pre[j + 1] - pre[m + 1]) - houses[m] * (j - m)
        return left + right
    dp = [cost(0, j) for j in range(n)]
    for boxes in range(2, k + 1):
        for j in range(n - 1, boxes - 2, -1):
            dp[j] = min(dp[i - 1] + cost(i, j) for i in range(boxes - 1, j + 1))
    return dp[-1]`,
      steps: [
        {
          title: "Prefix sums make any group cost O(1)",
          body:
            "After sorting, `pre[i]` is the sum of the first `i` houses. The distance sum of a group then follows from two range sums instead of a loop.\n\n`pre = [0, 1, 5, 13, 23, 43]`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "array", label: "houses", values: [1, 4, 8, 10, 20] },
            {
              kind: "array",
              label: "pre",
              values: [0, 1, 5, 13, 23, 43],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "pre[i] = houses[0] + ... + houses[i−1]",
            },
          ],
        },
        {
          title: "cost(0, 1): median 1",
          body:
            "`m = (0 + 1) // 2 = 0`, so the mailbox goes at `houses[0] = 1`.\n\n`left = 1·(0 − 0) − (pre[0] − pre[0]) = 0` and `right = (pre[2] − pre[1]) − 1·(1 − 0) = 4 − 1 = 3`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 4, 8, 10, 20],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "median", index: 0 }],
            },
            { kind: "calc", label: "cost(0, 1) = left + right", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "One mailbox: dp = [0, 3, 7, 13, 25]",
          body:
            "`dp[j] = cost(0, j)` for every prefix: one mailbox serves houses `0..j` from their median.\n\nThese are the starting costs for the whole prefix.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 3, 7, 13, 25],
              indexLabels: ["j=0", "j=1", "j=2", "j=3", "j=4"],
              caption: "1 mailbox for the first j+1 houses",
            },
          ],
        },
        {
          title: "boxes = 2, j = 4: try every last group",
          body:
            "The loop runs **right to left**, so `dp[i-1]` still holds the previous round's value. For `j = 4` the last group is `[i..4]` for `i = 1..4`: `0 + 18`, `3 + 12`, `7 + 10`, `13 + 0`.\n\nMinimum 13, so `dp[4]` drops from 25 to 13.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 3, 7, 13, 25],
              states: { 4: "active" },
              indexLabels: ["j=0", "j=1", "j=2", "j=3", "j=4"],
            },
            { kind: "calc", left: "13", op: "+", right: "0", result: "13", verdict: "too-small", verdictText: "13 < 25 → update dp[4]" },
          ],
        },
        {
          title: "j = 3: 3 + 2 = 5 is the best",
          body:
            "Last group `[i..3]` for `i = 2..3`: `3 + 2 = 5` and `7 + 0 = 7`.\n\n`dp[3]` drops from 13 to 5.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 3, 7, 5, 13],
              states: { 3: "found" },
              indexLabels: ["j=0", "j=1", "j=2", "j=3", "j=4"],
            },
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
          ],
        },
        {
          title: "j = 2: dp[2] = 3",
          body:
            "Only `i = 2`: `dp[1] + cost(2, 2) = 3 + 0 = 3`.\n\nAfter the round `dp = [0, 3, 3, 5, 13]` - two mailboxes for every prefix.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 3, 3, 5, 13],
              states: { 2: "found" },
              indexLabels: ["j=0", "j=1", "j=2", "j=3", "j=4"],
            },
            { kind: "calc", left: "3", op: "+", right: "0", result: "3" },
          ],
        },
        {
          title: "boxes = 3, j = 4: 5 + 0 = 5",
          body:
            "One more mailbox. For the full array: `dp[1] + cost(2, 4) = 0 + 12`, `dp[2] + cost(3, 4) = 3 + 10`, `dp[3] + cost(4, 4) = 5 + 0`.\n\nMinimum 5: `[1, 4]`, `[8, 10]` and `[20]`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 3, 5, 5],
              states: { 4: "found" },
              indexLabels: ["j=0", "j=1", "j=2", "j=3", "j=4"],
            },
            { kind: "calc", left: "5", op: "+", right: "0", result: "5", verdict: "match", verdictText: "dp[4] = 5" },
          ],
        },
        {
          title: "Return dp[4] = 5",
          body:
            "The rolling array keeps only one row, so memory is O(n) while the nested loops cost O(k·n²) time. `dp[-1]` is 5.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(k·n²) time · O(n) space" }],
        },
      ],
    },
  ],
};
