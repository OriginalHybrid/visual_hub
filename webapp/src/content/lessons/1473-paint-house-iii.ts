import type { Lesson } from "../../lib/types";

export const paintHouseIII: Lesson = {
  question: 1473,
  statement:
    "There is a row of `m` houses, each already painted one of `n` colors (1..n) or still unpainted (0). Paint every house so that no two adjacent houses share a color and the row has exactly `target` neighborhoods - a neighborhood is a maximal run of adjacent houses with the same color. `cost[i][j-1]` is the price to paint house `i` with color `j`. Return the minimum total cost, or -1 if it is impossible.",
  example: {
    input:
      "houses = [0,0,0,0,0], cost = [[1,10],[10,1],[10,1],[1,10],[5,1]], m = 5, n = 2, target = 3",
    output: "9",
    explanation:
      "Paint colors [1,2,2,2,1]: 1 + 1 + 1 + 1 + 5 = 9, forming the neighborhoods [1], [2,2,2], [1] - exactly 3.",
  },
  tags: ["Array", "Dynamic Programming", "Memoization"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force DFS",
      tagline: "Try every legal color for every house, count groups as you go, keep the cheapest complete painting.",
      time: "O(n^m)",
      space: "O(m)",
      pseudocode: [
        "best = infinity",
        "def dfs(i, prev, groups, spent):",
        "    if groups > target: return",
        "    if i == m:",
        "        if groups == target: best = min(best, spent)",
        "        return",
        "    for color in 1..n:",
        "        if houses[i] and houses[i] != color: continue",
        "        extra = cost[i][color-1] if houses[i] == 0 else 0",
        "        dfs(i+1, color, groups + (color != prev), spent + extra)",
        "dfs(0, 0, 0, 0)",
        "return -1 if best == infinity else best",
      ],
      code: `def min_cost(houses, cost, m, n, target):
    best = float("inf")

    def dfs(i, prev, groups, spent):
        nonlocal best
        if groups > target:
            return
        if i == m:
            if groups == target:
                best = min(best, spent)
            return
        for color in range(1, n + 1):
            if houses[i] and houses[i] != color:
                continue
            extra = 0 if houses[i] else cost[i][color - 1]
            dfs(i + 1, color, groups + (color != prev), spent + extra)

    dfs(0, 0, 0, 0)
    return -1 if best == float("inf") else best`,
      steps: [
        {
          title: "Root call: dfs(0, 0, 0, 0)",
          body:
            "The search walks houses left to right. `prev` is the previous house's color (0 = none yet), `groups` counts neighborhoods opened so far, and `spent` is the money committed on this path.\n\n`best` starts at infinity - no complete painting has been priced yet.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [0, 0, 0, 0, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "0 = unpainted",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "prev", value: "0" },
                { name: "groups", value: "0" },
                { name: "spent", value: "0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0, 0, 0)", args: "i=0 · prev=0 · groups=0 · spent=0", state: "active" }],
            },
          ],
        },
        {
          title: "House 0 → color 1: first group",
          body:
            "Both colors are allowed here. Try color 1: it differs from `prev = 0`, so a neighborhood opens - `groups = 0 + 1 = 1`. Painting costs `cost[0][0] = 1`, so `spent = 1`.\n\nThe call becomes `dfs(1, 1, 1, 1)`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 0, 0, 0, 0],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
              caption: "the path has painted house 0 with color 1",
            },
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [1, 10],
                [10, 1],
                [10, 1],
                [1, 10],
                [5, 1],
              ],
              states: { "0,0": "active" },
              caption: "cost[i][color − 1]",
            },
            {
              kind: "calc",
              label: "groups + (color ≠ prev)",
              left: "0",
              op: "+",
              right: "(1 ≠ 0)",
              result: "1",
              verdictText: "new group",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 1, 1, 1)", args: "spent = 0 + 1", state: "active" },
                { name: "dfs(0, 0, 0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "House 1 → color 1: same group, +10",
          body:
            "First try the same color: `prev = 1`, so no new group - `groups` stays 1. But house 1 charges `cost[1][0] = 10`, pushing `spent` to `1 + 10 = 11`.\n\nExpensive. This branch is still explored, but the other color looks much better.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 1, 0, 0, 0],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [1, 10],
                [10, 1],
                [10, 1],
                [1, 10],
                [5, 1],
              ],
              states: { "1,0": "active" },
            },
            { kind: "calc", label: "spent + cost[1][0]", left: "1", op: "+", right: "10", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "groups", value: "1" },
                { name: "spent", value: "11", state: "active" },
              ],
            },
          ],
        },
        {
          title: "House 1 → color 2: switch for +1",
          body:
            "Backtrack and try color 2 instead: it differs from `prev = 1`, so `groups = 2`, and `cost[1][1] = 1` keeps `spent = 1 + 1 = 2`.\n\n`dfs(2, 2, 2, 2)` is now the cheapest path - follow it.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 0, 0, 0],
              states: { 0: "visited", 1: "found" },
            },
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [1, 10],
                [10, 1],
                [10, 1],
                [1, 10],
                [5, 1],
              ],
              states: { "1,1": "active" },
            },
            {
              kind: "calc",
              label: "groups + (color ≠ prev)",
              left: "1",
              op: "+",
              right: "(2 ≠ 1)",
              result: "2",
              verdictText: "new group · spent = 1 + 1 = 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2, 2, 2)", args: "the cheap branch", state: "active" },
                { name: "dfs(1, 1, 1, 1)", args: "color 1 gave 11", state: "waiting" },
                { name: "dfs(0, 0, 0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "House 2 → color 2: stay, +1",
          body:
            "Keeping color 2 adds no group: `groups` stays 2. The cost is `cost[2][1] = 1`, so `spent = 2 + 1 = 3`.\n\nWe are now at `dfs(3, 2, 2, 3)`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 2, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [1, 10],
                [10, 1],
                [10, 1],
                [1, 10],
                [5, 1],
              ],
              states: { "2,1": "active" },
            },
            { kind: "calc", label: "spent + cost[2][1]", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "House 3 → color 2: stay again",
          body:
            "Same color again - still 2 groups - and `cost[3][1] = 1` makes `spent = 3 + 1 = 4`.\n\nOne house left: if house 4 switches color, the third group is complete.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 2, 2, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [1, 10],
                [10, 1],
                [10, 1],
                [1, 10],
                [5, 1],
              ],
              states: { "3,1": "active" },
            },
            { kind: "calc", label: "spent + cost[3][1]", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "House 4 → color 1 completes 3 groups",
          body:
            "At the last house, switching to color 1 opens group 3 and costs `cost[4][0] = 5`: `spent = 4 + 5 = 9`. The recursive call reaches `i == m` with `groups == target`, so `best` is updated to 9 - no earlier candidate was lower.\n\nThat is a complete painting worth remembering.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 2, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [1, 10],
                [10, 1],
                [10, 1],
                [1, 10],
                [5, 1],
              ],
              states: { "4,0": "active" },
            },
            {
              kind: "calc",
              label: "spent + cost[4][0]",
              left: "4",
              op: "+",
              right: "5",
              result: "9",
              verdict: "match",
              verdictText: "groups = 3 = target",
            },
            { kind: "vars", items: [{ name: "best", value: "9", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5, 1, 3, 9)", args: "i = m → record 9", state: "returning" },
                { name: "dfs(4, 1, 3, 4)", args: "waiting", state: "waiting" },
                { name: "dfs(3, 2, 2, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Prune: 4 groups > target",
          body:
            "Other branches are explored too. Take the path `[1, 2, 1, 2]`: at house 3 it has already opened 4 neighborhoods, one more than `target = 3`. No finishing move can remove a group, so the call returns immediately.\n\nThis pruning keeps the exponential tree from exploring hopeless suffixes.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 1, 2, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "muted" },
            },
            {
              kind: "calc",
              label: "groups + 1",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > target 3 → return",
            },
          ],
        },
        {
          title: "All branches done → 9",
          body:
            "The recursion finishes every legal painting and keeps the minimum. No painting beat 9, so the answer is 9.\n\nThe tree is exponential, though - the same suffix state is recomputed from many different paths. That waste is exactly what memoization removes.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "O(n^m) time · O(m) stack" }],
        },
      ],
    },
    {
      id: "memoized-dp",
      name: "Memoized DFS",
      tagline: "Same recursion, but remember each (house, previous color, groups) state so it is solved once.",
      time: "O(m · target · n²)",
      space: "O(m · target · n)",
      pseudocode: [
        "memo = {}",
        "def dp(i, prev, groups):",
        "    if groups > target: return infinity",
        "    if i == m: return 0 if groups == target else infinity",
        "    if (i, prev, groups) in memo: return memo[(i, prev, groups)]",
        "    best = infinity",
        "    for color in 1..n:",
        "        if houses[i] and houses[i] != color: continue",
        "        extra = cost[i][color-1] if houses[i] == 0 else 0",
        "        best = min(best, extra + dp(i+1, color, groups + (color != prev)))",
        "    memo[(i, prev, groups)] = best",
        "    return best",
        "ans = dp(0, 0, 0)",
        "return -1 if ans == infinity else ans",
      ],
      code: `def min_cost(houses, cost, m, n, target):
    memo = {}

    def dp(i, prev, groups):
        if groups > target:
            return float("inf")
        if i == m:
            return 0 if groups == target else float("inf")
        if (i, prev, groups) in memo:
            return memo[(i, prev, groups)]
        best = float("inf")
        for color in range(1, n + 1):
            if houses[i] and houses[i] != color:
                continue
            extra = 0 if houses[i] else cost[i][color - 1]
            best = min(best, extra + dp(i + 1, color, groups + (color != prev)))
        memo[(i, prev, groups)] = best
        return best

    ans = dp(0, 0, 0)
    return -1 if ans == float("inf") else ans`,
      steps: [
        {
          title: "State = (house, prev color, groups)",
          body:
            "`dp(i, prev, groups)` is the cheapest way to paint houses `i..m-1`, given the previous color and the neighborhoods used so far. The whole answer is `dp(0, 0, 0)`.\n\nSame state, same answer - so each state only ever needs to be computed once.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [0, 0, 0, 0, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "0 = unpainted",
            },
            {
              kind: "vars",
              items: [
                { name: "memo", value: "{}" },
                { name: "prev", value: "0" },
                { name: "groups", value: "0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dp(0, 0, 0)", state: "active" }],
            },
          ],
        },
        {
          title: "House 0, color 1: 1 + dp(1, 1, 1)",
          body:
            "Try color 1 at house 0. It opens the first group and costs `cost[0][0] = 1`, so this branch is worth `1 + dp(1, 1, 1)`.\n\nThe value is not known yet - the recursion must solve `dp(1, 1, 1)` first.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 0, 0, 0, 0],
              states: { 0: "found" },
              caption: "colors chosen on this path",
            },
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [1, 10],
                [10, 1],
                [10, 1],
                [1, 10],
                [5, 1],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", label: "groups + (color ≠ prev)", left: "0", op: "+", right: "(1 ≠ 0)", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(1, 1, 1)", args: "cost so far 1", state: "active" },
                { name: "dp(0, 0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "House 1, switch to 2: 1 + dp(2, 2, 2)",
          body:
            "At house 1 with `prev = 1`, color 2 opens group 2 for `cost[1][1] = 1`. The other choice - color 1 - keeps one group but costs 10, so this side looks far cheaper.\n\nPush `dp(2, 2, 2)`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 0, 0, 0],
              states: { 0: "visited", 1: "found" },
            },
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [1, 10],
                [10, 1],
                [10, 1],
                [1, 10],
                [5, 1],
              ],
              states: { "1,1": "active" },
            },
            { kind: "calc", label: "groups + (color ≠ prev)", left: "1", op: "+", right: "(2 ≠ 1)", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(2, 2, 2)", args: "cost so far 2", state: "active" },
                { name: "dp(1, 1, 1)", args: "waiting", state: "waiting" },
                { name: "dp(0, 0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "House 2, keep 2: +1",
          body:
            "Same color, same group count. `cost[2][1] = 1` brings the path total to 3, and the call becomes `dp(3, 2, 2)`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 2, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [1, 10],
                [10, 1],
                [10, 1],
                [1, 10],
                [5, 1],
              ],
              states: { "2,1": "active" },
            },
            { kind: "calc", label: "spent + cost[2][1]", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "House 3, switch to 1: group 3",
          body:
            "`prev = 2`, so color 1 opens the third and last allowed group. `cost[3][0] = 1` makes the path cost 4, and `dp(4, 1, 3)` is one house from the end.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 2, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [1, 10],
                [10, 1],
                [10, 1],
                [1, 10],
                [5, 1],
              ],
              states: { "3,0": "active" },
            },
            { kind: "calc", label: "spent + cost[3][0]", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Base case: i = m, groups = target → 0",
          body:
            "From `dp(4, 1, 3)`, keeping color 1 costs `cost[4][0] = 5` and lands on `dp(5, 1, 3)`. No houses are left and exactly 3 groups exist, so the base case returns 0.\n\nTherefore `dp(4, 1, 3) = 5 + 0 = 5`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
            },
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [1, 10],
                [10, 1],
                [10, 1],
                [1, 10],
                [5, 1],
              ],
              states: { "4,0": "active" },
            },
            { kind: "calc", label: "cost[4][0] + base", left: "5", op: "+", right: "0", result: "5" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(5, 1, 3)", args: "i = m · groups = 3 → 0", state: "returning" },
                { name: "dp(4, 1, 3)", args: "gets 0 back", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Memoize (4, 1, 3) → 5",
          body:
            "Store the finished state: `memo[(4, 1, 3)] = 5`. Its sibling `(4, 2, 2)` is also 5 - at the last house, switching from color 2 to color 1 completes the target for `cost[4][0] = 5`, while staying on color 2 ends with only 2 groups.\n\nFrom now on both are O(1) lookups.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "memo · (i, prev, groups) → cost",
              entries: [
                { key: "(4, 1, 3)", value: "5", state: "found" },
                { key: "(4, 2, 2)", value: "5" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "answer for (4, 1, 3)", value: "5" },
                { name: "answer for (4, 2, 2)", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Back up: dp(3, 2, 2) = 6",
          body:
            "Returning to house 3: color 1 gives `1 + dp(4, 1, 3) = 1 + 5 = 6`. Color 2 would give `10 + dp(4, 2, 2) = 15`.\n\n`min(6, 15) = 6`, memoized as `(3, 2, 2) → 6`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              label: "1 + dp(4, 1, 3)",
              left: "1",
              op: "+",
              right: "5",
              result: "6",
              verdict: "match",
              verdictText: "the smaller of 6 and 15",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(4, 1, 3)", value: "5", state: "found" },
                { key: "(4, 2, 2)", value: "5", state: "found" },
                { key: "(3, 2, 2)", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dp(2, 2, 2) = 7",
          body:
            "At house 2: keeping color 2 costs `1 + dp(3, 2, 2) = 1 + 6 = 7`; switching to color 1 costs `10 + dp(3, 1, 3) = 16`.\n\nThe cheap chain wins: `(2, 2, 2) → 7`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              label: "1 + dp(3, 2, 2)",
              left: "1",
              op: "+",
              right: "6",
              result: "7",
              verdict: "match",
              verdictText: "beats 10 + 6 = 16",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(3, 2, 2)", value: "6", state: "found" },
                { key: "(3, 1, 3)", value: "6" },
                { key: "(2, 2, 2)", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dp(1, 1, 1) = 8",
          body:
            "Back at house 1: color 2 gives `1 + dp(2, 2, 2) = 1 + 7 = 8`, while color 1 gives `10 + dp(2, 1, 1) = 17`.\n\nSo `dp(1, 1, 1) = 8`, and the first root branch is worth `1 + 8 = 9`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              label: "1 + dp(2, 2, 2)",
              left: "1",
              op: "+",
              right: "7",
              result: "8",
              verdict: "match",
              verdictText: "beats 10 + 7 = 17",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 2, 2)", value: "7", state: "found" },
                { key: "(2, 1, 1)", value: "7" },
                { key: "(1, 1, 1)", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second branch hits the cache",
          body:
            "The root's other child is `dp(1, 2, 1)`. It also needs `dp(2, 2, 2)` - but that state is already memoized, so it returns 7 instantly instead of re-exploring its subtree.\n\nWith `dp(2, 1, 2) = 12`, the result is `min(10 + 12, 1 + 7) = 8`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "1 + dp(2, 2, 2)", left: "1", op: "+", right: "7", result: "8", verdictText: "cache hit · beats 10 + 12 = 22" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2, 1, 2)", value: "12" },
                { key: "(2, 2, 2)", value: "7", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "recomputed subtree", value: "none", state: "found" },
                { name: "dp(1, 2, 1)", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Root: min(1 + 8, 10 + 8) = 9",
          body:
            "Color 1 at house 0: `1 + dp(1, 1, 1) = 9`. Color 2: `10 + dp(1, 2, 1) = 18`.\n\n`min(9, 18) = 9`. Each state was solved at most once - O(m · target · n) states with n transitions each.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "8",
              result: "9",
              verdict: "match",
              verdictText: "beats 10 + 8 = 18",
            },
            { kind: "answer", label: "return", value: "9", sub: "dp(0, 0, 0) · memoized" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Process one house at a time, keeping the best cost for every (groups, last color) pair.",
      time: "O(m · target · n²)",
      space: "O(target · n)",
      pseudocode: [
        "dp = {(0, 0): 0}          # (groups, last color) -> cost",
        "for i in range(m):",
        "    nxt = {}",
        "    for color in 1..n:",
        "        if houses[i] and houses[i] != color: continue",
        "        paint = cost[i][color-1] if houses[i] == 0 else 0",
        "        for (groups, prev), spent in dp:",
        "            g = groups + (color != prev)",
        "            if g > target: continue",
        "            nxt[(g, color)] = min(nxt.get((g, color), infinity), spent + paint)",
        "    dp = nxt",
        "return min(value for (g, _), value in dp if g == target, default=-1)",
      ],
      code: `def min_cost(houses, cost, m, n, target):
    dp = {(0, 0): 0}          # (groups, last color) -> min cost
    for i in range(m):
        nxt = {}
        for color in range(1, n + 1):
            if houses[i] and houses[i] != color:
                continue
            paint = 0 if houses[i] else cost[i][color - 1]
            for (groups, prev), spent in dp.items():
                g = groups + (color != prev)
                if g > target:
                    continue
                cand = spent + paint
                if cand < nxt.get((g, color), float("inf")):
                    nxt[(g, color)] = cand
        dp = nxt
    return min((v for (g, _), v in dp.items() if g == target), default=-1)`,
      steps: [
        {
          title: "Start: dp = {(0, 0): 0}",
          body:
            "The key is `(groups, last color)` and the value is the cheapest way to reach it. Before any house: 0 groups, no last color (0), cost 0.\n\nEvery row below is a group count; every column is the last color.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "dp[groups][last color]",
              rows: [
                ["·", "·"],
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted", "2,0": "muted", "2,1": "muted" },
              caption: "rows: groups 1-3 · columns: colors 1-2",
            },
            {
              kind: "vars",
              items: [
                { name: "dp", value: "{(0, 0): 0}", state: "new" },
                { name: "target", value: "3" },
              ],
            },
          ],
        },
        {
          title: "House 0: two colors, two entries",
          body:
            "Both colors are allowed. Each one opens group 1 because `prev = 0`: color 1 costs `cost[0][0] = 1`, color 2 costs `cost[0][1] = 10`.\n\n`dp` becomes `{(1, 1): 1, (1, 2): 10}`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "cost",
              rows: [
                [1, 10],
                [10, 1],
                [10, 1],
                [1, 10],
                [5, 1],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "matrix",
              label: "dp after house 0",
              rows: [
                [1, 10],
                ["·", "·"],
                ["·", "·"],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            { kind: "calc", label: "groups for both colors", left: "0", op: "+", right: "(color ≠ 0)", result: "1" },
          ],
        },
        {
          title: "House 1: same color vs switch",
          body:
            "For every old entry and every color: staying keeps the group count, switching adds one. So `(1, 1) = 1` becomes `(1, 1) = 11` with color 1 and `(2, 2) = 2` with color 2 - the cheapest cell so far.\n\nMeanwhile `(1, 2) = 10` gives `(2, 1) = 20` and `(1, 2) = 11`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp after house 1",
              rows: [
                [11, 11],
                [20, 2],
                ["·", "·"],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "found" },
            },
            { kind: "calc", label: "from (1, 1): switch to color 2", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "new group · cheapest cell" },
          ],
        },
        {
          title: "House 2: the cheap chain keeps winning",
          body:
            "From `(2, 2) = 2`: staying on color 2 costs `2 + 1 = 3`, and switching to color 1 opens group 3 for `2 + 10 = 12`.\n\nEvery other cell is larger - the whole row 3 is now reachable.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp after house 2",
              rows: [
                [21, 12],
                [21, 3],
                [12, 21],
              ],
              states: { "1,1": "found", "2,0": "active", "0,0": "visited", "0,1": "visited", "1,0": "visited", "2,1": "visited" },
            },
            { kind: "calc", label: "from (2, 2): stay on color 2", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "beats 12" },
          ],
        },
        {
          title: "House 3: (3, 1) drops to 4",
          body:
            "`(2, 2) = 3` switches to color 1 for `cost[3][0] = 1`: `3 + 1 = 4`. The old route to `(3, 1)` was `12 + 1 = 13`, so 4 replaces it.\n\nGroups 1 and 2 are now just expensive leftovers.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dp after house 3",
              rows: [
                [22, 22],
                [13, 13],
                [4, 31],
              ],
              states: { "2,0": "found", "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted", "2,1": "muted" },
            },
            { kind: "calc", label: "from (2, 2): switch to color 1", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "beats 13" },
          ],
        },
        {
          title: "House 4: the final row",
          body:
            "Last house. `(3, 1) = 4` stays on color 1 for `4 + 5 = 9`. `(2, 1) = 13` switches to color 2 for `13 + 1 = 14`, giving the other row-3 cell.\n\nEverything below row 3 is irrelevant: only 3 groups can be accepted.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp after house 4",
              rows: [
                [27, 23],
                [18, 14],
                [9, 14],
              ],
              states: { "2,0": "found", "2,1": "compare", "0,0": "muted", "0,1": "muted", "1,0": "muted", "1,1": "muted" },
            },
            { kind: "calc", label: "from (3, 1): stay on color 1", left: "4", op: "+", right: "5", result: "9", verdict: "match", verdictText: "lowest 3-group cost" },
          ],
        },
        {
          title: "Answer: min(9, 14) = 9",
          body:
            "Take the minimum over the row where `groups == target`: `min(9, 14) = 9`.\n\nEvery cell is computed once from at most `n` predecessors, so the table costs O(m · target · n²) time and only O(target · n) memory.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "row groups = 3",
              rows: [[9, 14]],
              states: { "0,0": "found", "0,1": "compare" },
              caption: "color 1 wins",
            },
            { kind: "answer", label: "return", value: "9", sub: "min over groups = 3" },
          ],
        },
      ],
    },
  ],
};
