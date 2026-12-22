import type { Lesson } from "../../lib/types";

export const profitableSchemes: Lesson = {
  question: 879,
  statement:
    "There is a group of `n` members and a list of crimes they could commit. The `i`th crime generates `profit[i]` and requires `group[i]` members. A scheme is any subset of these crimes that uses at most `n` members and generates at least `minProfit` profit. Return the number of schemes, modulo `10^9 + 7`.",
  example: {
    input: "n = 5, minProfit = 3, group = [2, 2], profit = [2, 3]",
    output: "2",
    explanation:
      "Two schemes qualify: {crime 0, crime 1} (4 members, profit 5) and {crime 1} alone (2 members, profit 3).",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "enumerate-subsets",
      name: "Enumerate every subset",
      tagline: "Try all 2^m masks, sum members and profit for each, and count the valid ones.",
      time: "O(2^m · m)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for mask in range(1 << m):",
        "    members = earned = 0",
        "    for i in range(m):",
        "        if mask >> i & 1:",
        "            members += group[i]",
        "            earned += profit[i]",
        "    if members <= n and earned >= minProfit:",
        "        count += 1",
        "return count % (10**9 + 7)",
      ],
      code: `def profitable_schemes(n, min_profit, group, profit):
    m = len(group)
    count = 0
    for mask in range(1 << m):
        members = 0
        earned = 0
        for i in range(m):
            if mask >> i & 1:
                members += group[i]
                earned += profit[i]
        if members <= n and earned >= min_profit:
            count += 1
    return count % (10**9 + 7)`,
      steps: [
        {
          title: "Every subset is one scheme",
          body:
            "A scheme is any subset of the crimes, so the whole search space is all 2^m masks - here 2^2 = 4: 00 (none), 01 (crime 0), 10 (crime 1), 11 (both).\n\nFor each mask the inner loop reads bit i: if it is set, crime i contributes group[i] members and profit[i] profit. Then the subset is checked against the two limits.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "group",
              values: [2, 2],
              indexLabels: ["crime 0", "crime 1"],
            },
            {
              kind: "array",
              label: "profit",
              values: [2, 3],
              indexLabels: ["crime 0", "crime 1"],
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "masks", value: "4" },
                { name: "n", value: "5" },
                { name: "minProfit", value: "3" },
              ],
            },
          ],
        },
        {
          title: "mask = 00 → 0 members, 0 profit",
          body:
            "The empty subset: members = 0, earned = 0. It fits in n = 5 members, but 0 < 3 - no scheme. `count` stays 0.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "group",
              values: [2, 2],
              states: { 0: "muted", 1: "muted" },
            },
            {
              kind: "array",
              label: "profit",
              values: [2, 3],
              states: { 0: "muted", 1: "muted" },
            },
            { kind: "calc", label: "members ≤ n", left: "0", op: "≤", right: "5", result: "True" },
            { kind: "calc", label: "earned ≥ minProfit", left: "0", op: "≥", right: "3", result: "False", verdict: "too-small", verdictText: "no profit yet" },
          ],
        },
        {
          title: "mask = 01 → crime 0: 2 members, 2 profit",
          body:
            "Bit 0 is set, so members = group[0] = 2 and earned = profit[0] = 2. It fits (2 ≤ 5) but 2 < 3 - rejected again.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "group",
              values: [2, 2],
              states: { 0: "active", 1: "muted" },
            },
            {
              kind: "array",
              label: "profit",
              values: [2, 3],
              states: { 0: "active", 1: "muted" },
            },
            { kind: "calc", label: "members ≤ n", left: "2", op: "≤", right: "5", result: "True" },
            { kind: "calc", label: "earned ≥ minProfit", left: "2", op: "≥", right: "3", result: "False", verdict: "too-small", verdictText: "2 < 3" },
          ],
        },
        {
          title: "mask = 10 → crime 1: 2 members, 3 profit",
          body:
            "Bit 1 is set this time: members = 2, earned = profit[1] = 3. Now 2 ≤ 5 and 3 ≥ 3 - both conditions hold, so `count` becomes 1.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "group",
              values: [2, 2],
              states: { 0: "muted", 1: "active" },
            },
            {
              kind: "array",
              label: "profit",
              values: [2, 3],
              states: { 0: "muted", 1: "active" },
            },
            { kind: "calc", label: "members ≤ n", left: "2", op: "≤", right: "5", result: "True" },
            { kind: "calc", label: "earned ≥ minProfit", left: "3", op: "≥", right: "3", result: "True", verdict: "match", verdictText: "first valid scheme" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "mask = 11 → both: 4 members, 5 profit",
          body:
            "Both bits are set: members = 2 + 2 = 4 and earned = 2 + 3 = 5. Both limits hold again, so `count` becomes 2.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "group",
              values: [2, 2],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "array",
              label: "profit",
              values: [2, 3],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", label: "members", left: "2 + 2", op: "=", right: "4", result: "4" },
            { kind: "calc", label: "earned", left: "2 + 3", op: "=", right: "5", result: "5" },
            { kind: "calc", label: "earned ≥ minProfit", left: "5", op: "≥", right: "3", result: "True", verdict: "match", verdictText: "valid" },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "All four masks were checked and two schemes qualified. The modulo is a no-op at this size.\n\nExhaustive search is correct but exponential: with m = 100 crimes it would test 2^100 subsets - the next two approaches never enumerate a single one.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "valid schemes",
              values: ["{0, 1}", "{1}"],
              states: { 0: "found", 1: "found" },
              caption: "crime indices included",
            },
            { kind: "answer", label: "return", value: "2", sub: "2 valid schemes" },
          ],
        },
      ],
    },
    {
      id: "memoized-dfs",
      name: "Memoized recursion",
      tagline: "Decide each crime once - skip or take - and cache the answer for every (i, members, profit) state.",
      time: "O(m · n · minProfit)",
      space: "O(m · n · minProfit)",
      pseudocode: [
        "memo = {}",
        "def dfs(i, members, earned):",
        "    if i == m:",
        "        return 1 if earned >= minProfit else 0",
        "    key = (i, members, earned)",
        "    if key in memo: return memo[key]",
        "    ways = dfs(i + 1, members, earned)        # skip crime i",
        "    if members >= group[i]:                   # take crime i",
        "        gain = min(minProfit, earned + profit[i])",
        "        ways += dfs(i + 1, members - group[i], gain)",
        "    memo[key] = ways % (10**9 + 7)",
        "    return memo[key]",
        "return dfs(0, n, 0)",
      ],
      code: `def profitable_schemes(n, min_profit, group, profit):
    MOD = 10**9 + 7
    m = len(group)
    memo = {}

    def dfs(i, members, earned):
        if i == m:
            return 1 if earned >= min_profit else 0
        key = (i, members, earned)
        if key in memo:
            return memo[key]
        ways = dfs(i + 1, members, earned)
        if members >= group[i]:
            gain = min(min_profit, earned + profit[i])
            ways += dfs(i + 1, members - group[i], gain)
        memo[key] = ways % MOD
        return memo[key]

    return dfs(0, n, 0)`,
      steps: [
        {
          title: "Decide one crime at a time",
          body:
            "dfs(i, members, earned) answers: how many valid completions are there when crimes i..m-1 are still undecided, `members` slots are free, and `earned` profit is already made?\n\nProfit is capped at minProfit - once it reaches 3 it stays 3, because any extra profit no longer changes the outcome. That cap keeps the state space small, and the memo dict stores every distinct triple so it is solved once.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [],
              emptyHint: "nothing cached yet",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "minProfit", value: "3" },
                { name: "m", value: "2" },
              ],
            },
          ],
        },
        {
          title: "dfs(0, 5, 0): skip crime 0 first",
          body:
            "At crime 0 the first branch is always *skip*: ways = dfs(1, 5, 0). Nothing is cached yet - the result of this call is stored only after both branches return.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 5, 0)", args: "i = 0 · members = 5 · earned = 0", state: "active" }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [],
              emptyHint: "still empty",
            },
          ],
        },
        {
          title: "dfs(1, 5, 0): skip crime 1 too",
          body:
            "The same first branch again: ways = dfs(2, 5, 0). The parent call is paused, waiting for the sum of its two branches.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 5, 0)", args: "i = 1 · members = 5 · earned = 0", state: "active" },
                { name: "dfs(0, 5, 0)", args: "waiting for ways", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case dfs(2, 5, 0): 0 < 3 → 0",
          body:
            "i = 2 = m, so there are no crimes left to decide. The profit made is 0, which is below minProfit = 3, so this path contributes 0.\n\nBase cases return before the cache write - only the triples with i < m are memoized.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "earned ≥ minProfit", left: "0", op: "≥", right: "3", result: "False", verdict: "too-small" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 5, 0)", args: "return 0", state: "returning" },
                { name: "dfs(1, 5, 0)", args: "waiting", state: "waiting" },
                { name: "dfs(0, 5, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take crime 1: 5 − 2 = 3 members left",
          body:
            "Back in dfs(1, 5, 0), the second branch: members 5 ≥ group[1] = 2, so crime 1 can be taken. It costs 2 members (5 − 2 = 3 remain) and its profit is capped: gain = min(3, 0 + 3) = 3.\n\nThat calls dfs(2, 3, 3), whose base case returns 1 because 3 ≥ 3. So ways = 0 + 1.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "members left", left: "5", op: "−", right: "2", result: "3" },
            { kind: "calc", label: "gain", left: "min(3, 0 + 3)", op: "=", right: "3", result: "3" },
            { kind: "calc", label: "base case", left: "3", op: "≥", right: "3", result: "True", verdict: "match", verdictText: "dfs(2, 3, 3) = 1" },
          ],
        },
        {
          title: "dfs(1, 5, 0) = 0 + 1 = 1 → cached",
          body:
            "Both branches are done: 0 from skipping crime 1, 1 from taking it. The result 1 is stored under the key (1, 5, 0) before returning.\n\nAny later call with the same triple would return 1 instantly.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "0 + 1", op: "=", right: "1", result: "1" },
            { kind: "hash", label: "memo", entries: [{ key: "(1, 5, 0)", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 5, 0)", args: "return 1", state: "returning" },
                { name: "dfs(0, 5, 0)", args: "ways = 1 so far", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root takes crime 0 → dfs(1, 3, 2)",
          body:
            "Now the root's second branch: members 5 ≥ 2, so crime 0 is taken - 3 members remain and gain = min(3, 0 + 2) = 2.\n\nInside dfs(1, 3, 2) the skip branch runs first: dfs(2, 3, 2) hits the base case with 2 < 3 and returns 0.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "members left", left: "5", op: "−", right: "2", result: "3" },
            { kind: "calc", label: "gain", left: "min(3, 0 + 2)", op: "=", right: "2", result: "2" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 3, 2)", args: "skip → dfs(2, 3, 2) = 0", state: "active" },
                { name: "dfs(0, 5, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 3, 2): take crime 1 too",
          body:
            "The second branch of dfs(1, 3, 2): 3 ≥ 2, so crime 1 is taken - 1 member remains and gain = min(3, 2 + 3) = 3. dfs(2, 1, 3) returns 1 at the base case.\n\nSo dfs(1, 3, 2) = 0 + 1 = 1, cached as (1, 3, 2) → 1.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "members left", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "gain", left: "min(3, 2 + 3)", op: "=", right: "3", result: "3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 5, 0)", value: "1" },
                { key: "(1, 3, 2)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root: 1 + 1 = 2",
          body:
            "dfs(0, 5, 0) = skip + take = 1 + 1 = 2. Each state was computed at most once and cached; on harder inputs many different subsets land on the same (i, members, earned) triple and the cache turns exponential work into m · n · minProfit states.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "1 + 1", op: "=", right: "2", result: "2" },
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(1, 5, 0)", value: "1" },
                { key: "(1, 3, 2)", value: "1" },
                { key: "(0, 5, 0)", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "dfs(0, n, 0)" },
          ],
        },
      ],
    },
    {
      id: "dp-2d-knapsack",
      name: "2D knapsack DP",
      tagline: "dp[profit][members] counts the schemes: for each crime, push every state to (profit + p, members + g).",
      time: "O(m · n · minProfit)",
      space: "O(n · minProfit)",
      pseudocode: [
        "dp = (minProfit + 1) × (n + 1) table of zeros",
        "dp[0][0] = 1                        # the empty scheme",
        "for p, g in zip(profit, group):",
        "    for i from minProfit down to 0:",
        "        for j from n - g down to 0:",
        "            dp[min(i + p, minProfit)][j + g] += dp[i][j]",
        "return sum(dp[minProfit]) % (10**9 + 7)",
      ],
      code: `def profitable_schemes(n, min_profit, group, profit):
    MOD = 10**9 + 7
    dp = [[0] * (n + 1) for _ in range(min_profit + 1)]
    dp[0][0] = 1
    for p, g in zip(profit, group):
        for i in range(min_profit, -1, -1):
            for j in range(n - g, -1, -1):
                dp[min(i + p, min_profit)][j + g] += dp[i][j]
    return sum(dp[min_profit]) % MOD`,
      steps: [
        {
          title: "dp[profit][members] = number of schemes",
          body:
            "Flip the recursion into a table: dp[i][j] counts schemes with exactly j members and profit bucket i. Row minProfit means profit ≥ minProfit - the same cap as before, applied when writing.\n\nStart with only the empty scheme: dp[0][0] = 1. Here minProfit = 3 and n = 5, so the table is 4 rows × 6 columns.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["profit \\ members", "0", "1", "2", "3", "4", "5"],
                ["0", 1, 0, 0, 0, 0, 0],
                ["1", 0, 0, 0, 0, 0, 0],
                ["2", 0, 0, 0, 0, 0, 0],
                ["3", 0, 0, 0, 0, 0, 0],
              ],
              states: { "1,1": "found" },
              caption: "dp[0][0] = 1 - the empty scheme",
            },
            {
              kind: "vars",
              items: [
                { name: "rows", value: "minProfit + 1 = 4" },
                { name: "cols", value: "n + 1 = 6" },
              ],
            },
          ],
        },
        {
          title: "Crime 0 (p = 2, g = 2): dp[2][2] += 1",
          body:
            "Every crime updates the table by pushing schemes forward. The only non-zero source is dp[0][0] = 1: target row min(0 + 2, 3) = 2, target column 0 + 2 = 2.\n\nSo dp[2][2] becomes 1: one scheme with profit 2 and 2 members.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "row", left: "min(0 + 2, 3)", op: "=", right: "2", result: "2" },
            { kind: "calc", label: "column", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "matrix",
              label: "dp after crime 0",
              rows: [
                ["profit \\ members", "0", "1", "2", "3", "4", "5"],
                ["0", 1, 0, 0, 0, 0, 0],
                ["1", 0, 0, 0, 0, 0, 0],
                ["2", 0, 0, 1, 0, 0, 0],
                ["3", 0, 0, 0, 0, 0, 0],
              ],
              states: { "1,1": "compare", "3,3": "active" },
              caption: "dp[0][0] was read, dp[2][2] was written",
            },
          ],
        },
        {
          title: "Why both loops run backwards",
          body:
            "If j ran upward, the cell just written could be read again in the same crime's pass - and the crime would be counted twice. With ascending loops, dp[2][2] = 1 would later be used as a source and write dp[min(2+2, 3)][2+2] = dp[3][4], as if crime 0 had 4 members and profit 4.\n\nDescending j (and descending i) visits every source before it can be modified, so each crime is used at most once - the 0/1 knapsack trick.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "dp if the loops ran forward",
              rows: [
                ["profit \\ members", "0", "1", "2", "3", "4", "5"],
                ["0", 1, 0, 0, 0, 0, 0],
                ["1", 0, 0, 0, 0, 0, 0],
                ["2", 0, 0, 1, 0, 0, 0],
                ["3", 0, 0, 0, 0, 1, 0],
              ],
              states: { "3,3": "compare", "4,5": "out" },
              caption: "dp[3][4] should not exist - crime 0 counted twice",
            },
            {
              kind: "vars",
              items: [
                { name: "wrong", value: "profit 4, members 4" },
                { name: "reality", value: "one crime only" },
              ],
            },
          ],
        },
        {
          title: "Crime 1 (p = 3, g = 2): dp[3][4] += 1",
          body:
            "Now i = 2, j = 2 is reached before dp[0][0] (i descends): source dp[2][2] = 1. Target row min(2 + 3, 3) = 3 - clamped from 5 - and column 2 + 2 = 4.\n\ndp[3][4] becomes 1: {crime 0, crime 1} with 4 members and profit 5 ≥ 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "row (clamped)", left: "min(2 + 3, 3)", op: "=", right: "3", result: "3" },
            { kind: "calc", label: "column", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["profit \\ members", "0", "1", "2", "3", "4", "5"],
                ["0", 1, 0, 0, 0, 0, 0],
                ["1", 0, 0, 0, 0, 0, 0],
                ["2", 0, 0, 1, 0, 0, 0],
                ["3", 0, 0, 0, 0, 1, 0],
              ],
              states: { "3,3": "compare", "4,5": "active" },
              caption: "dp[2][2] was read, dp[3][4] was written",
            },
          ],
        },
        {
          title: "Crime 1: dp[3][2] += 1 from dp[0][0]",
          body:
            "The i loop continues down to 0: source dp[0][0] = 1. Target row min(0 + 3, 3) = 3 and column 0 + 2 = 2.\n\ndp[3][2] becomes 1: {crime 1} alone with 2 members and profit 3 ≥ 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "row", left: "min(0 + 3, 3)", op: "=", right: "3", result: "3" },
            { kind: "calc", label: "column", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "matrix",
              label: "dp after crime 1",
              rows: [
                ["profit \\ members", "0", "1", "2", "3", "4", "5"],
                ["0", 1, 0, 0, 0, 0, 0],
                ["1", 0, 0, 0, 0, 0, 0],
                ["2", 0, 0, 1, 0, 0, 0],
                ["3", 0, 0, 1, 0, 1, 0],
              ],
              states: { "1,1": "compare", "4,3": "active" },
              caption: "dp[0][0] was read, dp[3][2] was written",
            },
          ],
        },
        {
          title: "Sum row 3: 1 + 1 = 2",
          body:
            "Every scheme with profit ≥ minProfit lives in the last row, for any member count ≤ n. Sum it: 0 + 0 + 1 + 0 + 1 + 0 = 2, then reduce modulo 10^9 + 7.\n\nEach cell is touched once per crime - O(m · n · minProfit) time with only O(n · minProfit) memory.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["profit \\ members", "0", "1", "2", "3", "4", "5"],
                ["0", 1, 0, 0, 0, 0, 0],
                ["1", 0, 0, 0, 0, 0, 0],
                ["2", 0, 0, 1, 0, 0, 0],
                ["3", 0, 0, 1, 0, 1, 0],
              ],
              states: { "4,3": "found", "4,5": "found" },
              caption: "sum of row 3 = 2",
            },
            { kind: "answer", label: "return", value: "2", sub: "sum(dp[minProfit]) % (10^9 + 7)" },
          ],
        },
      ],
    },
  ],
};
