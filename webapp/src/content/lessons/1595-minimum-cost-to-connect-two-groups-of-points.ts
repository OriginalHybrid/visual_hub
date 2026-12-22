import type { Lesson } from "../../lib/types";

const COST = [
  [15, 96],
  [36, 2],
];

export const minimumCostToConnectTwoGroupsOfPoints: Lesson = {
  question: 1595,
  statement:
    "You are given `cost`, an `m × n` matrix where `cost[i][j]` is the price of connecting point `i` of group 1 with point `j` of group 2. Every point of group 1 must be connected to at least one point of group 2, and every point of group 2 must be connected to at least one point of group 1. Return the minimum total cost of such a set of connections.",
  example: {
    input: "cost = [[15, 96], [36, 2]]",
    output: "17",
    explanation:
      "Connect point 0 of group 1 with point 0 (15), and point 1 with point 1 (2). Both groups are fully covered for 15 + 2 = 17.",
  },
  tags: ["Array", "Dynamic Programming", "Bitmask", "Matrix"],
  approaches: [
    {
      id: "all-assignments",
      name: "Try every assignment",
      tagline: "Each group-1 point picks one partner; any group-2 point left over buys its cheapest link.",
      time: "O(n^m · m)",
      space: "O(m + n)",
      pseudocode: [
        "cheapest[j] = min over i of cost[i][j]",
        "best = inf",
        "for choice in product(range(n), repeat=m):",
        "    total = sum(cost[i][choice[i]] for i in range(m))",
        "    covered = set of chosen points in group 2",
        "    for j not in covered:",
        "        total += cheapest[j]",
        "    best = min(best, total)",
        "return best",
      ],
      code: `from itertools import product

def connect_two_groups(cost):
    m, n = len(cost), len(cost[0])
    cheapest = [min(cost[i][j] for i in range(m)) for j in range(n)]
    best = float("inf")
    for choice in product(range(n), repeat=m):
        total = sum(cost[i][choice[i]] for i in range(m))
        covered = set(choice)
        total += sum(cheapest[j] for j in range(n) if j not in covered)
        best = min(best, total)
    return best`,
      steps: [
        {
          title: "Why assignments are enough",
          body:
            "Any valid plan is a set of edges where every point has degree at least 1. Pick one edge per group-1 point as its **primary** link - then any group-2 point not hit by a primary link still needs one edge, and the cheapest it can get is `cheapest[j]`.\n\nSo we can enumerate all `n^m` assignments and top them up. Here there are 2² = **4 assignments**.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "cost", rows: COST, caption: "rows = group 1, columns = group 2" },
            {
              kind: "vars",
              items: [
                { name: "cheapest", value: "[15, 2]" },
                { name: "best", value: "∞" },
                { name: "assignments", value: "4" },
              ],
            },
          ],
        },
        {
          title: "choice = (0, 0): 15 + 36",
          body:
            "Both group-1 points pick point 0: `total = cost[0][0] + cost[1][0] = 15 + 36 = 51`. Only point 0 of group 2 is covered, so point 1 must still be linked: `+ cheapest[1] = 2`.\n\n`total = 53`, and `best` becomes 53.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "cost",
              rows: COST,
              states: { "0,0": "active", "1,0": "active" },
            },
            { kind: "calc", left: "15", op: "+", right: "36", result: "51" },
            {
              kind: "vars",
              items: [
                { name: "covered", value: "{0}" },
                { name: "leftover", value: "cheapest[1] = 2" },
                { name: "total", value: "53" },
              ],
            },
          ],
        },
        {
          title: "choice = (0, 1): 15 + 2 = 17",
          body:
            "Point 0 takes column 0, point 1 takes column 1: `15 + 2 = 17`. Both group-2 points are covered, so nothing is added.\n\nThis beats 53 - `best = 17`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "cost",
              rows: COST,
              states: { "0,0": "found", "1,1": "found" },
              caption: "a perfect matching covers both sides",
            },
            { kind: "calc", left: "15", op: "+", right: "2", result: "17" },
            {
              kind: "vars",
              items: [
                { name: "covered", value: "{0, 1}" },
                { name: "leftover", value: "0" },
                { name: "best", value: "17", state: "found" },
              ],
            },
          ],
        },
        {
          title: "choice = (1, 0): 96 + 36",
          body:
            "Now point 0 takes column 1 and point 1 takes column 0: `96 + 36 = 132`. Both columns are covered, so no top-up is needed - but 132 is far above 17.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "cost",
              rows: COST,
              states: { "0,1": "active", "1,0": "active" },
            },
            { kind: "calc", left: "96", op: "+", right: "36", result: "132" },
            { kind: "vars", items: [{ name: "best", value: "17" }] },
          ],
        },
        {
          title: "choice = (1, 1): 96 + 2 + 15",
          body:
            "Both pick column 1: `96 + 2 = 98`. Column 0 is uncovered, so add `cheapest[0] = 15` → `113`. Still worse than 17.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "cost",
              rows: COST,
              states: { "0,1": "active", "1,1": "active" },
            },
            { kind: "calc", left: "96", op: "+", right: "2", result: "98" },
            {
              kind: "vars",
              items: [
                { name: "leftover", value: "cheapest[0] = 15" },
                { name: "total", value: "113" },
                { name: "best", value: "17" },
              ],
            },
          ],
        },
        {
          title: "Best of the four: 17",
          body:
            "The four totals were 53, 17, 132 and 113 - the minimum is **17**.\n\nCorrect, but `n^m` grows brutally: with m = n = 12 that is 12¹² ≈ 9 · 10¹² assignments.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "17", sub: "min(53, 17, 132, 113)" }],
        },
      ],
    },
    {
      id: "memo-search",
      name: "Memoized search",
      tagline: "Same choices, but the state (point, covered mask) is solved once and cached.",
      time: "O(m · n · 2^n)",
      space: "O(m · 2^n)",
      pseudocode: [
        "cheapest[j] = min over i of cost[i][j]",
        "solve(i, mask):        # mask = group-2 points already covered",
        "    if i == m:",
        "        return sum(cheapest[j] for j not in mask)",
        "    best = inf",
        "    for j in range(n):",
        "        best = min(best, cost[i][j] + solve(i + 1, mask | 1 << j))",
        "    return best",
        "return solve(0, 0)",
      ],
      code: `from functools import lru_cache

def connect_two_groups(cost):
    m, n = len(cost), len(cost[0])
    cheapest = [min(cost[i][j] for i in range(m)) for j in range(n)]

    @lru_cache(None)
    def solve(i, mask):
        if i == m:
            return sum(cheapest[j] for j in range(n) if not mask >> j & 1)
        best = float("inf")
        for j in range(n):
            best = min(best, cost[i][j] + solve(i + 1, mask | (1 << j)))
        return best

    return solve(0, 0)`,
      steps: [
        {
          title: "State = (point i, covered mask)",
          body:
            "Instead of enumerating assignments, describe the situation: which group-1 point we are at (`i`) and which group-2 points are already connected (`mask`).\n\n`mask` is a bitmask - bit `j` is 1 when point `j` is covered. Start at `solve(0, 00)`: no point covered yet.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 00)", args: "i = 0 · mask = 00", state: "active" }],
            },
            {
              kind: "array",
              label: "mask = 00",
              values: [0, 0],
              indexLabels: ["j=0", "j=1"],
              caption: "one bit per group-2 point",
            },
          ],
        },
        {
          title: "Point 0 picks j = 0",
          body:
            "At `i = 0` we try every partner `j`. For `j = 0` the edge costs 15 and the mask gains bit 0: `01`. The call is made and we cannot return its value yet - the parent frame waits.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 01)", args: "i = 1 · mask = 01", state: "active" },
                { name: "solve(0, 00)", args: "waiting on 15 + ...", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "mask = 01",
              values: [1, 0],
              indexLabels: ["j=0", "j=1"],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "cost[0][0]", value: "15" }] },
          ],
        },
        {
          title: "i = 2 hits the base",
          body:
            "From `(1, 01)` the branch `j = 0` calls `solve(2, 01)`. Now `i == m`: no group-1 points left, so the only thing to pay is the uncovered group-2 points - bit 1 is 0, so add `cheapest[1] = 2` and return 2.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(2, 01)", args: "i == m → return 2", state: "returning" },
                { name: "solve(1, 01)", args: "waiting on 36 + ...", state: "waiting" },
                { name: "solve(0, 00)", args: "waiting on 15 + ...", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "uncovered", value: "{1} → cheapest[1] = 2" }] },
          ],
        },
        {
          title: "Back in (1, 01): try j = 1",
          body:
            "The first branch gave `36 + 2 = 38`. The second branch is `j = 1`: `2 + solve(2, 11)`. Mask `11` covers everything, so the base returns 0 and this branch is just `2 + 0 = 2`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(2, 11)", args: "all covered → 0", state: "returning" },
                { name: "solve(1, 01)", args: "waiting", state: "waiting" },
                { name: "solve(0, 00)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", label: "branch j = 1", left: "2", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "solve(1, 01) = min(38, 2) = 2",
          body:
            "The two branches are compared and the frame returns 2. The pair `(1, 01)` is now cached - if any other path reaches it, the answer is free.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 01)", args: "returns 2", state: "returning" },
                { name: "solve(0, 00)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "hash", label: "cache", entries: [{ key: "solve(1, 01)", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Back at (0, 00): 17",
          body:
            "The first top-level branch is complete: `cost[0][0] + solve(1, 01) = 15 + 2 = 17`.\n\n`solve(0, 00)` keeps it as the best so far, then tries `j = 1`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(0, 00)", args: "best = 17, trying j = 1", state: "active" }],
            },
            { kind: "calc", left: "15", op: "+", right: "2", result: "17" },
          ],
        },
        {
          title: "j = 1: 96 + solve(1, 10)",
          body:
            "`solve(1, 10)` tries `j = 0` → `36 + 15 = 51`, then `j = 1` → `2 + solve(2, 11)`. That state was already solved, so the cache returns **0** instantly: the second branch is 2, and `solve(1, 10) = 2`.\n\nSo the top-level branch is `96 + 2 = 98`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(1, 10)", args: "cache hit on (2, 11)", state: "active" }],
            },
            {
              kind: "hash",
              label: "cache",
              entries: [
                { key: "solve(1, 01)", value: "2" },
                { key: "solve(2, 11)", value: "0", state: "found" },
                { key: "solve(1, 10)", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "96", op: "+", right: "2", result: "98" },
          ],
        },
        {
          title: "Return min(17, 98) = 17",
          body:
            "Every distinct `(i, mask)` state is solved once, so the work is bounded by `m · 2^n` states with `n` choices each - the same answer, without the `n^m` explosion.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "17", sub: "solve(0, 0)" }],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP",
      tagline: "Fill the (point, covered mask) states bottom-up in one array.",
      time: "O(m · n · 2^n)",
      space: "O(2^n)",
      pseudocode: [
        "cheapest[j] = min over i of cost[i][j]",
        "dp[0] = 0, everything else inf",
        "for i in range(m):",
        "    ndp = [inf] * 2^n",
        "    for mask in range(2^n):",
        "        for j in range(n):",
        "            ndp[mask | 1 << j] = min(ndp[mask | 1 << j], dp[mask] + cost[i][j])",
        "    dp = ndp",
        "return min(dp[mask] + sum(cheapest[j] for j not in mask) for mask in range(2^n))",
      ],
      code: `def connect_two_groups(cost):
    m, n = len(cost), len(cost[0])
    cheapest = [min(cost[i][j] for i in range(m)) for j in range(n)]
    dp = [float("inf")] * (1 << n)
    dp[0] = 0
    for i in range(m):
        ndp = [float("inf")] * (1 << n)
        for mask in range(1 << n):
            for j in range(n):
                nm = mask | (1 << j)
                ndp[nm] = min(ndp[nm], dp[mask] + cost[i][j])
        dp = ndp
    return min(dp[mask] + sum(cheapest[j] for j in range(n) if not mask >> j & 1)
               for mask in range(1 << n))`,
      steps: [
        {
          title: "dp[0] = 0, the rest ∞",
          body:
            "`dp[mask]` = the cheapest way to place the first `i` group-1 points so that exactly the points in `mask` are covered. Before any point: mask 0 costs 0, every other mask is unreachable.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp[mask]",
              values: ["0", "∞", "∞", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 0: "active" },
              caption: "mask written in binary, bit j = point j covered",
            },
          ],
        },
        {
          title: "Point 0 → j = 0: ndp[01] = 15",
          body:
            "For `i = 0` we push every state forward. From mask `00`, connecting point 0 to `j = 0` costs 15 and sets bit 0: `ndp[01] = min(∞, 0 + 15) = 15`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ndp[mask]",
              values: ["∞", "15", "∞", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 1: "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "15", result: "15" },
          ],
        },
        {
          title: "Point 0 → j = 1: ndp[10] = 96",
          body:
            "The other partner for point 0: bit 1 is set, `ndp[10] = 0 + 96 = 96`. Row 0 is done: `dp = [∞, 15, 96, ∞]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp[mask] after i = 0",
              values: ["∞", "15", "96", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 2: "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "96", result: "96" },
          ],
        },
        {
          title: "Point 1 from 01 → j = 0: 51",
          body:
            "Now `i = 1` and mask `01` has value 15. Connecting point 1 to `j = 0` costs 36, and bit 0 is already set: `ndp[01] = min(∞, 15 + 36) = 51`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ndp[mask]",
              values: ["∞", "51", "∞", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 1: "found" },
            },
            { kind: "calc", left: "15", op: "+", right: "36", result: "51" },
          ],
        },
        {
          title: "Point 1 from 01 → j = 1: 17",
          body:
            "From the same mask, `j = 1` adds bit 1 and costs 2: `ndp[11] = 15 + 2 = 17`. This is the matching we saw earlier.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ndp[mask]",
              values: ["∞", "51", "∞", "17"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 3: "found" },
            },
            { kind: "calc", left: "15", op: "+", right: "2", result: "17" },
          ],
        },
        {
          title: "Point 1 from 10 → j = 1: 98",
          body:
            "The last push: mask `10` holds 96, and `j = 1` gives `96 + 2 = 98`. Final `dp = [∞, 51, 98, 17]`.\n\nMask `00` stays ∞ - after point 0 every state has at least one bit set.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp[mask] after i = 1",
              values: ["∞", "51", "98", "17"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 2: "active", 3: "found" },
            },
            { kind: "calc", left: "96", op: "+", right: "2", result: "98" },
          ],
        },
        {
          title: "Top up the uncovered points",
          body:
            "A mask may still miss points of group 2 - they get their cheapest edge to any group-1 point. Mask `01` misses point 1: `51 + 2 = 53`. Mask `10` misses point 0: `98 + 15 = 113`. Mask `11` misses nothing: `17 + 0 = 17`.\n\nThe minimum is **17**.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "dp[mask] + leftovers",
              entries: [
                { key: "01 · 51 + 2", value: "53" },
                { key: "10 · 98 + 15", value: "113" },
                { key: "11 · 17 + 0", value: "17", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cheapest", value: "[15, 2]" },
                { name: "min", value: "17", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 17",
          body:
            "Each of the `m` points pushes `2^n · n` transitions: O(m · n · 2^n) time and O(2^n) memory - the standard solution for m, n ≤ 12.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "17", sub: "O(m · n · 2^n) time · O(2^n) space" },
          ],
        },
      ],
    },
  ],
};
