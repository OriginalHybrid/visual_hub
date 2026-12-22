import type { Lesson } from "../../lib/types";

export const maximumHeightByStackingCuboids: Lesson = {
  question: 1691,
  statement:
    "You are given n cuboids as `[width, length, height]`. Choose a subset and stack them: cuboid i may be placed on cuboid j if all three of its dimensions are at most j's, and any cuboid may be rotated first. Return the maximum total height of a stack.",
  example: {
    input: "cuboids = [[50,45,20],[95,37,53],[45,23,12]]",
    output: "190",
    explanation:
      "Orient them as [12,23,45], [20,45,50] and [37,53,95] (heights 45, 50, 95): 45 + 50 + 95 = 190.",
  },
  tags: ["Array", "Dynamic Programming", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every cuboid, in every order, on every base.",
      time: "O(n! · 6ⁿ)",
      space: "O(n)",
      pseudocode: [
        "cubes = [sorted sides of each cuboid]",
        "stack(base, remaining):    # tallest tower on top of base",
        "    best = 0",
        "    for k in remaining:",
        "        if cubes[k] fits on base:",
        "            best = max(best, h[k] + stack(cubes[k], remaining - {k}))",
        "    return best",
        "return stack(infinite base, all cuboids)",
      ],
      code: `def max_height(cuboids):
    cubes = [sorted(c) for c in cuboids]
    def stack(base, remaining):
        best = 0
        for k in remaining:
            w, d, h = cubes[k]
            if w <= base[0] and d <= base[1] and h <= base[2]:
                best = max(best, h + stack(cubes[k], remaining - {k}))
        return best
    return stack((float("inf"),) * 3, frozenset(range(len(cubes))))`,
      steps: [
        {
          title: "Rotate first: sort each cuboid",
          body:
            "Any face can be the base, so we may rotate each cuboid freely. Sorting its three sides loses nothing: if a rotated cuboid fits somewhere, its sorted sides fit too.\n\nFrom now on `[w, d, h]` is sorted ascending, and the largest side is used as the height - that is never worse.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "cubes",
              rows: [
                ["#", "w", "d", "h"],
                [0, 20, 45, 50],
                [1, 37, 53, 95],
                [2, 12, 23, 45],
              ],
              caption: "sorted sides - the biggest side can always be the height",
            },
          ],
        },
        {
          title: "Try all three as the first layer",
          body:
            "`stack(base, remaining)` puts any remaining cuboid on `base` and recurses. The infinite base accepts everything, so the first call loops over all three: `50 + ...`, `95 + ...`, `45 + ...`.\n\nEvery ordering of every subset gets explored.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "stack(∞, {0, 1, 2})", args: "base = (∞, ∞, ∞)", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "base", value: "(∞, ∞, ∞)" },
                { name: "remaining", value: "{0, 1, 2}" },
              ],
            },
          ],
        },
        {
          title: "Branch k = 0: base [20,45,50]",
          body:
            "Under `[20,45,50]`, cuboid 1 `[37,53,95]` is rejected - 37 exceeds 20 - but cuboid 2 `[12,23,45]` fits in all three sides, adding 45. Nothing fits on `[12,23,45]` afterwards.\n\nSo this branch is `50 + 45 = 95`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "cubes",
              rows: [
                ["#", "w", "d", "h"],
                [0, 20, 45, 50],
                [1, 37, 53, 95],
                [2, 12, 23, 45],
              ],
              states: { "1,0": "active", "2,0": "out", "3,0": "found" },
            },
            {
              kind: "vars",
              label: "fits under [20,45,50]?",
              items: [
                { name: "[37,53,95]", value: "no · 37 > 20", state: "muted" },
                { name: "[12,23,45]", value: "yes", state: "found" },
              ],
            },
            { kind: "calc", label: "branch k = 0", left: "50", op: "+", right: "45", result: "95" },
          ],
        },
        {
          title: "Branch k = 1: base [37,53,95]",
          body:
            "Under `[37,53,95]` both others fit. On `[20,45,50]`, cuboid 2 fits → `50 + 45 = 95`. On `[12,23,45]` nothing else fits → 45.\n\nSo `stack([37,53,95], {0,2}) = max(95, 45) = 95`, and the branch is `95 + 95 = 190`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "stack([37,53,95], {0, 2})", state: "active" },
                { name: "stack(∞, {0, 1, 2})", state: "waiting" },
              ],
            },
            { kind: "calc", label: "via [20,45,50]", left: "50", op: "+", right: "45", result: "95" },
            { kind: "calc", label: "branch k = 1", left: "95", op: "+", right: "95", result: "190" },
          ],
        },
        {
          title: "Branch k = 2: only 45",
          body:
            "Under `[12,23,45]` neither `[20,45,50]` nor `[37,53,95]` fits - both are wider and taller. That branch stops at `45 + 0 = 45`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "cubes",
              rows: [
                ["#", "w", "d", "h"],
                [0, 20, 45, 50],
                [1, 37, 53, 95],
                [2, 12, 23, 45],
              ],
              states: { "3,0": "active", "1,0": "out", "2,0": "out" },
            },
            { kind: "calc", label: "branch k = 2", left: "45", op: "+", right: "0", result: "45" },
          ],
        },
        {
          title: "Best branch → 190",
          body:
            "The three first-layer choices gave 95, 190 and 45. The recursion takes the best: `max(95, 190, 45) = 190`.\n\nThat is the tower `[12,23,45]` on the bottom, `[20,45,50]` above it, `[37,53,95]` on top.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "190",
              op: ">",
              right: "95",
              result: "True",
              verdict: "match",
              verdictText: "best of the three branches",
            },
            { kind: "answer", label: "return", value: "190", sub: "45 + 50 + 95" },
          ],
        },
      ],
    },
    {
      id: "dag-longest-path",
      name: "Dominance graph + DP",
      tagline: "Draw an edge from every cuboid to every cuboid it fits under, then take the longest path.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "cubes = sorted(sorted(c) for c in cuboids)",
        "below[i] = cuboids that fit directly under i",
        "for i in 0..n-1:",
        "    for j in 0..i-1:",
        "        if cubes[j] fits under cubes[i]: below[i].append(j)",
        "best(i):                      # tallest tower with i on top",
        "    if i not in memo:",
        "        memo[i] = h[i] + max(best(j) for j in below[i])",
        "    return memo[i]",
        "return max(best(i) for i in 0..n-1)",
      ],
      code: `def max_height(cuboids):
    cubes = sorted(sorted(c) for c in cuboids)
    n = len(cubes)
    below = [[] for _ in range(n)]
    for i in range(n):
        for j in range(i):
            if all(cubes[j][k] <= cubes[i][k] for k in range(3)):
                below[i].append(j)
    memo = {}
    def best(i):
        if i not in memo:
            memo[i] = cubes[i][2] + max((best(j) for j in below[i]), default=0)
        return memo[i]
    return max(best(i) for i in range(n))`,
      steps: [
        {
          title: "Sort, then index = a DAG",
          body:
            "After sorting each cuboid and then the list, a cuboid can only sit under cuboids with a larger index: if `a` fits under `b`, then `a <= b` in every dimension, so `a` comes first lexicographically.\n\nThat turns the search into a directed acyclic graph - no cycles, no repeated states.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "cubes",
              rows: [
                ["#", "w", "d", "h"],
                [0, 12, 23, 45],
                [1, 20, 45, 50],
                [2, 37, 53, 95],
              ],
            },
          ],
        },
        {
          title: "Test every pair j < i",
          body:
            "For each i, every earlier j is checked: does `cubes[j]` fit under `cubes[i]`? Here all three pairs pass - 12 ≤ 20, 23 ≤ 45, 45 ≤ 50 for (0, 1), and so on.\n\nA failing dimension rejects the edge immediately.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              label: "all three sides ≤?",
              items: [
                { name: "[12,23,45] under [20,45,50]", value: "yes", state: "found" },
                { name: "[12,23,45] under [37,53,95]", value: "yes", state: "found" },
                { name: "[20,45,50] under [37,53,95]", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "below = [[], [0], [0, 1]]",
          body:
            "Collect the edges: `below[0]` is empty (nothing is under the smallest), `below[1] = [0]`, `below[2] = [0, 1]`.\n\nNow the question is just: starting from any node, how heavy is the longest path downward?",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "below",
              entries: [
                { key: "below[0]", value: "[]", state: "muted" },
                { key: "below[1]", value: "[0]", state: "new" },
                { key: "below[2]", value: "[0, 1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "best(0) = 45",
          body:
            "`best(i)` = tallest tower with cuboid i on top. Node 0 has no cuboids below it, so the recursion bottoms out: `best(0) = 45 + 0 = 45`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best(0)", args: "below = []", state: "active" }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "0", value: "45", state: "new" }],
            },
          ],
        },
        {
          title: "best(1) = 50 + best(0) = 95",
          body:
            "Node 1 has one cuboid below it. `best(0)` is already in the memo, so it returns instantly: `best(1) = 50 + 45 = 95`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(1)", args: "below = [0]", state: "active" },
                { name: "best(0)", args: "memo hit", state: "done" },
              ],
            },
            { kind: "calc", left: "50", op: "+", right: "45", result: "95" },
          ],
        },
        {
          title: "best(2) = 95 + max(45, 95) = 190",
          body:
            "Node 2 has both others below it: `max(best(0), best(1)) = max(45, 95) = 95`. Add its own height: `95 + 95 = 190`.\n\nThe longest weighted path in the graph is the tallest stack.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(2)", args: "below = [0, 1]", state: "active" },
                { name: "best(1)", args: "95", state: "done" },
                { name: "best(0)", args: "45", state: "done" },
              ],
            },
            { kind: "calc", left: "95", op: "+", right: "95", result: "190" },
          ],
        },
        {
          title: "Tallest top wins: 190",
          body:
            "Finally take the best over every possible top cuboid: `max(45, 95, 190) = 190`.\n\nEvery node is solved once and each edge is examined once - O(n²) time.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "0", value: "45" },
                { key: "1", value: "95" },
                { key: "2", value: "190", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "190", sub: "longest path in the dominance DAG" },
          ],
        },
      ],
    },
    {
      id: "sort-dp",
      name: "Sort + DP",
      tagline: "Sort everything once, then dp[i] = height[i] + best dp[j] among cuboids j that fit under i.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "sort the sides of every cuboid",
        "add a [0,0,0] floor and sort all cuboids",
        "dp[i] = tallest stack whose top cuboid is i",
        "for i in 1..n-1:",
        "    for j in 0..i-1:",
        "        if cubes[j] fits under cubes[i]:",
        "            dp[i] = max(dp[i], dp[j] + h[i])",
        "return max(dp)",
      ],
      code: `def max_height(cuboids):
    cubes = [sorted(c) for c in cuboids]
    cubes.append([0, 0, 0])
    cubes.sort()
    dp = [0] * len(cubes)
    for i in range(1, len(cubes)):
        for j in range(i):
            if all(cubes[j][k] <= cubes[i][k] for k in range(3)):
                dp[i] = max(dp[i], dp[j] + cubes[i][2])
    return max(dp)`,
      steps: [
        {
          title: "Normalize each cuboid",
          body:
            "Rotating means we can permute each cuboid's sides. Sorting them makes the fit test componentwise: cuboid j fits under i exactly when `cubes[j][k] <= cubes[i][k]` for k = 0, 1, 2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "cubes",
              rows: [
                ["#", "w", "d", "h"],
                [0, 20, 45, 50],
                [1, 37, 53, 95],
                [2, 12, 23, 45],
              ],
            },
          ],
        },
        {
          title: "Add a floor and sort",
          body:
            "Append `[0,0,0]` so every real cuboid has something to stand on, then sort the list. Any valid stack now appears in increasing index order - a subsequence, not a permutation.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "cubes",
              rows: [
                ["#", "w", "d", "h"],
                [0, 0, 0, 0],
                [1, 12, 23, 45],
                [2, 20, 45, 50],
                [3, 37, 53, 95],
              ],
              caption: "index 0 is the floor",
            },
          ],
        },
        {
          title: "dp[i] = best stack ending at i",
          body:
            "`dp[i]` stores the tallest stack whose **top** cuboid is i. The floor starts at height 0, and every other entry begins unknown.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0],
              indexLabels: ["floor", "c0", "c1", "c2"],
              caption: "dp[i] = tallest stack with cuboid i on top",
            },
          ],
        },
        {
          title: "i = 1: only the floor fits",
          body:
            "For `[12,23,45]` the only earlier cuboid is the floor, and `[0,0,0]` fits under everything. So `dp[1] = max(0, dp[0] + 45) = 45`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 45, 0, 0],
              indexLabels: ["floor", "c0", "c1", "c2"],
              states: { 1: "found" },
            },
            { kind: "calc", left: "0", op: "+", right: "45", result: "45" },
          ],
        },
        {
          title: "i = 2: floor or c0",
          body:
            "For `[20,45,50]`, both earlier cuboids fit: the floor gives `0 + 50 = 50`, cuboid 0 gives `45 + 50 = 95`. Keep the max: `dp[2] = 95`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 45, 95, 0],
              indexLabels: ["floor", "c0", "c1", "c2"],
              states: { 1: "compare", 2: "found" },
            },
            { kind: "calc", label: "via floor", left: "0", op: "+", right: "50", result: "50" },
            { kind: "calc", label: "via c0", left: "45", op: "+", right: "50", result: "95" },
          ],
        },
        {
          title: "i = 3: three candidates",
          body:
            "For `[37,53,95]` every earlier cuboid fits: `0 + 95 = 95`, `45 + 95 = 140`, `95 + 95 = 190`. The best is `dp[3] = 190` - the full tower.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 45, 95, 190],
              indexLabels: ["floor", "c0", "c1", "c2"],
              states: { 1: "compare", 2: "compare", 3: "found" },
            },
            { kind: "calc", label: "via c2", left: "95", op: "+", right: "95", result: "190" },
          ],
        },
        {
          title: "Answer: max(dp) = 190",
          body:
            "The tallest stack may end at any cuboid, so return the largest entry: `max(0, 45, 95, 190) = 190`.\n\nOne pass over all pairs after sorting - O(n²) time and O(n) extra space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "190", op: ">", right: "95", result: "True", verdict: "match", verdictText: "largest dp" },
            { kind: "answer", label: "return", value: "190", sub: "45 + 50 + 95" },
          ],
        },
      ],
    },
  ],
};
