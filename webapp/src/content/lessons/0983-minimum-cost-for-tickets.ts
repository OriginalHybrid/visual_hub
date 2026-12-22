import type { Lesson } from "../../lib/types";

export const minimumCostForTickets: Lesson = {
  question: 983,
  statement:
    "You have planned a year of train travel. `days` lists the days you will travel (sorted, 1..365) and `costs = [c1, c7, c30]` are the prices of a 1-day, 7-day and 30-day pass. A pass bought on day `d` covers days `d` through `d + length - 1`. Return the minimum cost that covers every travel day.",
  example: {
    input: "days = [1, 4, 6, 7, 8, 20], costs = [2, 7, 15]",
    output: "11",
    explanation: "A 7-day pass on day 1 covers 1, 4, 6, 7; 1-day passes on 8 and 20 cost 7 + 2 + 2 = 11.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute force recursion",
      tagline: "On every travel day, try all three passes and take the cheapest branch.",
      time: "O(3ⁿ)",
      space: "O(M) call depth",
      pseudocode: [
        "travel, last = set(days), days[-1]",
        "def solve(d):",
        "    if d > last: return 0",
        "    if d not in travel: return solve(d + 1)",
        "    buy1  = costs[0] + solve(d + 1)",
        "    buy7  = costs[1] + solve(d + 7)",
        "    buy30 = costs[2] + solve(d + 30)",
        "    return min(buy1, buy7, buy30)",
        "return solve(1)",
      ],
      code: `def min_cost_tickets(days, costs):
    travel = set(days)
    last = days[-1]
    def solve(d):
        if d > last:
            return 0
        if d not in travel:
            return solve(d + 1)
        return min(
            costs[0] + solve(d + 1),
            costs[1] + solve(d + 7),
            costs[2] + solve(d + 30),
        )
    return solve(1)`,
      steps: [
        {
          title: "Day 1: three pass choices",
          body:
            "The recursion walks the calendar day by day. On a travel day a pass **must** be bought, and there are three lengths to try: 1, 7 and 30 days.\n\nEach choice covers a different span, so the answer is the cheapest of the three branches.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 4, 6, 7, 8, 20],
              states: { 0: "active" },
              pointers: [{ name: "d", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve(1)", args: "cover travel days 1..20", state: "active" }],
            },
            { kind: "vars", items: [{ name: "costs", value: "1d 2 · 7d 7 · 30d 15" }] },
          ],
        },
        {
          title: "30-day pass: 15 + 0",
          body:
            "Buying the 30-day pass on day 1 covers every remaining travel day, so the next call is `solve(31)`. There `31 > last = 20`, the base case returns 0.\n\nThat branch costs `15 + 0 = 15`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(31)", args: "31 > 20 → return 0", state: "returning" },
                { name: "solve(1)", args: "min( ... ) waiting", state: "waiting" },
              ],
            },
            { kind: "calc", label: "30-day branch", left: "15", op: "+", right: "0", result: "15" },
          ],
        },
        {
          title: "1-day pass: walk to day 4",
          body:
            "The 1-day pass covers only day 1, so the next call is `solve(2)`. Days 2 and 3 have no travel: `solve` forwards to `solve(3)` and then `solve(4)` without branching.\n\nOnly the six travel days can create a branch.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 4, 6, 7, 8, 20],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "d", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(4)", args: "next travel day", state: "active" },
                { name: "solve(2)", args: "2, 3 not in travel", state: "waiting" },
                { name: "solve(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "7-day pass: 1 + 7 = 8",
          body:
            "A 7-day pass bought on day 1 covers days 1 through 1 + 7 - 1 = 7 - here 1, 4, 6 and 7. The next uncovered day is 8, so the branch continues at `solve(8)`.\n\nThe price 7 is added when the branch returns.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 4, 6, 7, 8, 20],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [{ name: "d", index: 4 }],
              window: { from: 0, to: 3 },
              caption: "covered by the 7-day pass",
            },
            { kind: "calc", label: "next day", left: "1", op: "+", right: "7", result: "8" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(8)", state: "active" },
                { name: "solve(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Deepest travel day: 20",
          body:
            "Every branch eventually reaches day 20. Its three choices are `2 + solve(21)`, `7 + solve(27)` and `15 + solve(50)` - all three recursive calls hit the base case and return 0.\n\nSo day 20 costs `min(2, 7, 15) = 2`: one 1-day pass.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 4, 6, 7, 8, 20],
              states: { 5: "active" },
              pointers: [{ name: "d", index: 5 }],
            },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "1-day", value: "2 + 0 = 2", state: "found" },
                { name: "7-day", value: "7 + 0 = 7" },
                { name: "30-day", value: "15 + 0 = 15" },
                { name: "min", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "No memory: the same days return",
          body:
            "`solve(8)` is reached from day 1 through the 7-day pass, and again from day 7 through the 1-day pass. `solve(20)` is reached from every branch. Nothing is cached, so every visit re-runs its whole subtree.\n\nWith up to 3 branches per travel day and 6 travel days, the tree has up to 3⁶ = 729 leaves - all to answer one number.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "shared subproblems",
              entries: [
                { key: "solve(8)", value: "needed from day 1 and from day 7", state: "active" },
                { key: "solve(20)", value: "needed from every branch", state: "active" },
                { key: "memo", value: "none - every visit recomputes", state: "muted" },
              ],
            },
            {
              kind: "bars",
              label: "worst-case calls per level",
              values: [3, 9, 27, 81, 243, 729],
              caption: "upper bound: 3 branches per travel day, 6 travel days",
            },
          ],
        },
        {
          title: "Cheapest combination: 7 + 2 + 2",
          body:
            "The best plan the tree finds: a 7-day pass on day 1 (covers 1, 4, 6, 7), a 1-day pass on day 8 and a 1-day pass on day 20.\n\n`7 + 2 + 2 = 11`. The 1-day branch at day 1 also returns 11 and the 30-day branch returns 15, so `min(11, 11, 15) = 11`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              label: "winning passes",
              items: [
                { name: "7-day at 1", value: "7" },
                { name: "1-day at 8", value: "2" },
                { name: "1-day at 20", value: "2" },
              ],
            },
            { kind: "calc", left: "7 + 2", op: "+", right: "2", result: "11" },
            { kind: "answer", label: "return", value: "11", sub: "min(11, 11, 15)" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "The same tree, but every day is solved once and then reused from a cache.",
      time: "O(M)",
      space: "O(M)",
      pseudocode: [
        "travel, last = set(days), days[-1]",
        "memo = {}",
        "def solve(d):",
        "    if d > last: return 0",
        "    if d in memo: return memo[d]",
        "    if d not in travel: memo[d] = solve(d + 1)",
        "    else: memo[d] = min(costs[0] + solve(d + 1),",
        "                           costs[1] + solve(d + 7),",
        "                           costs[2] + solve(d + 30))",
        "    return memo[d]",
        "return solve(1)",
      ],
      code: `def min_cost_tickets(days, costs):
    travel = set(days)
    last = days[-1]
    memo = {}
    def solve(d):
        if d > last:
            return 0
        if d in memo:
            return memo[d]
        if d not in travel:
            memo[d] = solve(d + 1)
        else:
            memo[d] = min(
                costs[0] + solve(d + 1),
                costs[1] + solve(d + 7),
                costs[2] + solve(d + 30),
            )
        return memo[d]
    return solve(1)`,
      steps: [
        {
          title: "Same recursion, plus a cache",
          body:
            "The recursion is correct, it just repeats itself. Add `memo`: the first time `solve(d)` is computed, store it; every later call returns it in O(1).\n\nThe first branch still dives all the way to day 20 before anything is cached.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(20)", args: "deepest travel day", state: "active" },
                { name: "solve(9)", args: "no travel → forward", state: "waiting" },
                { name: "solve(8)", state: "waiting" },
                { name: "solve(1)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
            {
              kind: "array",
              label: "days",
              values: [1, 4, 6, 7, 8, 20],
              states: { 5: "active" },
              pointers: [{ name: "d", index: 5 }],
            },
          ],
        },
        {
          title: "Day 20 → memo[20] = 2",
          body:
            "At day 20 the options are `2 + 0 = 2`, `7 + 0 = 7` and `15 + 0 = 15`, so the cheapest is 2. Store it: `memo[20] = 2`.\n\nEvery other branch will reuse this value.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 4, 6, 7, 8, 20],
              states: { 5: "active" },
              pointers: [{ name: "d", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "1-day", value: "2 + 0 = 2", state: "found" },
                { name: "7-day", value: "7 + 0 = 7" },
                { name: "30-day", value: "15 + 0 = 15" },
              ],
            },
            { kind: "hash", label: "memo", entries: [{ key: "20", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Memo hit: day 20 revisited",
          body:
            "The 7-day branch of day 8 calls `solve(15)`, which walks to day 20 - and this time `d in memo` is true, so it returns 2 instantly.\n\nNo subtree is re-run for a day that is already solved.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(20)", args: "memo[20] → 2", state: "returning" },
                { name: "solve(15)", args: "forward to 20", state: "waiting" },
                { name: "solve(8)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [{ key: "20", value: "2", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "lookup", value: "memo[20] → 2", state: "found" },
                { name: "work redone", value: "none" },
              ],
            },
          ],
        },
        {
          title: "Day 8 → memo[8] = 4",
          body:
            "Back at day 8: the 1-day pass leads to day 20 for `2 + 2 = 4`; the 7-day pass uses the cached day 20 for `7 + 2 = 9`; the 30-day pass is `15 + 0 = 15`.\n\n`min(4, 9, 15) = 4` → `memo[8] = 4`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 4, 6, 7, 8, 20],
              states: { 4: "active" },
              pointers: [{ name: "d", index: 4 }],
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "7-day", value: "7 + 2 = 9" },
                { name: "30-day", value: "15 + 0 = 15" },
                { name: "min", value: "4", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "20", value: "2" },
                { key: "8", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 7 → memo[7] = 6",
          body:
            "Day 7 now sees the cached day 8: `2 + 4 = 6`. The 7-day pass reaches day 20 for `7 + 2 = 9`, the 30-day pass is 15.\n\n`min(6, 9, 15) = 6` → `memo[7] = 6`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 4, 6, 7, 8, 20],
              states: { 3: "active" },
              pointers: [{ name: "d", index: 3 }],
            },
            { kind: "calc", left: "2", op: "+", right: "4", result: "6" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "20", value: "2" },
                { key: "8", value: "4" },
                { key: "7", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 6 → memo[6] = 8",
          body:
            "`2 + memo[7] = 2 + 6 = 8`; the 7-day pass again finds day 20 for 9; the 30-day pass is 15.\n\n`min(8, 9, 15) = 8` → `memo[6] = 8`. Day 5 has no travel, so it simply inherits 8.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 4, 6, 7, 8, 20],
              states: { 2: "active" },
              pointers: [{ name: "d", index: 2 }],
            },
            { kind: "calc", left: "2", op: "+", right: "6", result: "8" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "20", value: "2" },
                { key: "8", value: "4" },
                { key: "7", value: "6" },
                { key: "6", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day 4 → the 7-day pass wins",
          body:
            "Day 4: the 1-day option is `2 + memo[5] = 2 + 8 = 10`, but the 7-day pass jumps to day 11, which walks to day 20 for `7 + 2 = 9`. The 30-day pass is 15.\n\n`min(10, 9, 15) = 9` → `memo[4] = 9`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 4, 6, 7, 8, 20],
              states: { 1: "active" },
              pointers: [{ name: "d", index: 1 }],
            },
            { kind: "calc", left: "7", op: "+", right: "2", result: "9", verdict: "match", verdictText: "cheapest at day 4" },
            {
              kind: "vars",
              items: [
                { name: "1-day", value: "2 + 8 = 10" },
                { name: "30-day", value: "15 + 0 = 15" },
                { name: "min", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Day 1 → min(11, 11, 15) = 11",
          body:
            "Finally day 1: the 1-day option is `2 + memo[2]`, and day 2 inherits `memo[4] = 9` → `2 + 9 = 11`. The 7-day pass gives `7 + memo[8] = 7 + 4 = 11`. The 30-day pass is 15.\n\n`min(11, 11, 15) = 11` → `memo[1] = 11`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 4, 6, 7, 8, 20],
              states: { 0: "active" },
              pointers: [{ name: "d", index: 0 }],
            },
            { kind: "calc", left: "7", op: "+", right: "4", result: "11" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "20", value: "2" },
                { key: "8", value: "4" },
                { key: "7", value: "6" },
                { key: "6", value: "8" },
                { key: "4", value: "9" },
                { key: "1", value: "11", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return 11 - each day once",
          body:
            "`return memo[1]` gives 11. Every day 0..20 is solved at most once, so the work is linear in the last travel day instead of exponential in the number of travel days.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "11", sub: "O(M) time · O(M) space · M = 20" }],
        },
      ],
    },
    {
      id: "dp-over-days",
      name: "DP over days",
      tagline: "Fill one table left to right: dp[d] is the cheapest way to cover every travel day up to d.",
      time: "O(M)",
      space: "O(M)",
      pseudocode: [
        "travel = set(days)",
        "dp[0] = 0                    # nothing to cover yet",
        "for d in 1..days[-1]:",
        "    if d not in travel:",
        "        dp[d] = dp[d - 1]",
        "        continue",
        "    dp[d] = min(dp[d - 1] + costs[0],",
        "               dp[max(0, d - 7)] + costs[1],",
        "               dp[max(0, d - 30)] + costs[2])",
        "return dp[days[-1]]",
      ],
      code: `def min_cost_tickets(days, costs):
    travel = set(days)
    last = days[-1]
    dp = [0] * (last + 1)
    for d in range(1, last + 1):
        if d not in travel:
            dp[d] = dp[d - 1]
            continue
        dp[d] = min(
            dp[d - 1] + costs[0],
            dp[max(0, d - 7)] + costs[1],
            dp[max(0, d - 30)] + costs[2],
        )
    return dp[last]`,
      steps: [
        {
          title: "A table with one slot per day",
          body:
            "`dp[d]` = the minimum cost to cover every travel day up to day `d`. `dp[0] = 0`: nothing to cover, nothing to pay.\n\nWe fill the table left to right - the array below grows as slots become known.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0],
              states: { 0: "found" },
              caption: "dp[d] = cheapest way to cover days 1..d",
            },
            { kind: "vars", items: [{ name: "last day", value: "20" }] },
          ],
        },
        {
          title: "d = 1: min(2, 7, 15) = 2",
          body:
            "Day 1 is a travel day. The three passes read `dp[1-1]`, `dp[max(0, 1-7)]` and `dp[max(0, 1-30)]` - all clamp to `dp[0] = 0`.\n\nThe candidates are `0 + 2 = 2`, `0 + 7 = 7` and `0 + 15 = 15`, so `dp[1] = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2],
              states: { 0: "compare", 1: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "1-day", value: "dp[0] + 2 = 2", state: "found" },
                { name: "7-day", value: "dp[0] + 7 = 7" },
                { name: "30-day", value: "dp[0] + 15 = 15" },
              ],
            },
          ],
        },
        {
          title: "d = 2, 3: no travel → copy",
          body:
            "Days 2 and 3 have no travel, so buying a pass then cannot help: `dp[2] = dp[1] = 2` and `dp[3] = dp[2] = 2`.\n\nNon-travel days only carry the previous value forward.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 2, 2],
              states: { 1: "visited", 2: "visited", 3: "active" },
              caption: "days 2 and 3 copy the value of the day before",
            },
          ],
        },
        {
          title: "d = 4: min(4, 7, 15) = 4",
          body:
            "At day 4 the lookbacks are `dp[3] = 2` (1-day), `dp[max(0, -3)] = dp[0] = 0` (7-day) and `dp[0]` (30-day).\n\nCandidates: `2 + 2 = 4`, `0 + 7 = 7`, `0 + 15 = 15` → `dp[4] = 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 2, 2, 4],
              states: { 3: "compare", 0: "compare", 4: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "1-day", value: "dp[3] + 2 = 4", state: "found" },
                { name: "7-day", value: "dp[0] + 7 = 7" },
                { name: "30-day", value: "dp[0] + 15 = 15" },
              ],
            },
          ],
        },
        {
          title: "d = 6: min(6, 7, 15) = 6",
          body:
            "Day 5 had no travel, so `dp[5] = dp[4] = 4`. At day 6: `dp[5] + 2 = 6`, `dp[0] + 7 = 7`, `dp[0] + 15 = 15`.\n\n`dp[6] = 6` - still the 1-day passes winning.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 2, 2, 4, 4, 6],
              states: { 5: "compare", 0: "compare", 6: "active" },
            },
            { kind: "calc", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "1-day", value: "dp[5] + 2 = 6", state: "found" },
                { name: "7-day", value: "dp[0] + 7 = 7" },
                { name: "30-day", value: "dp[0] + 15 = 15" },
              ],
            },
          ],
        },
        {
          title: "d = 7: the 7-day pass wins",
          body:
            "At day 7: `dp[6] + 2 = 8`, `dp[0] + 7 = 7`, `dp[0] + 15 = 15`.\n\nFor the first time the 7-day pass is cheapest: one pass bought on day 1 covers days 1 through 7, so `dp[7] = 7`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 2, 2, 4, 4, 6, 7],
              states: { 6: "compare", 0: "compare", 7: "active" },
              window: { from: 0, to: 7 },
              caption: "a 7-day pass covers this whole window",
            },
            { kind: "calc", left: "0", op: "+", right: "7", result: "7", verdict: "match", verdictText: "cheapest at day 7" },
            {
              kind: "vars",
              items: [
                { name: "1-day", value: "dp[6] + 2 = 8" },
                { name: "7-day", value: "dp[0] + 7 = 7", state: "found" },
                { name: "30-day", value: "dp[0] + 15 = 15" },
              ],
            },
          ],
        },
        {
          title: "d = 8: a tie at 9",
          body:
            "At day 8: `dp[7] + 2 = 9`, `dp[1] + 7 = 9`, `dp[0] + 15 = 15`.\n\nThe 1-day and 7-day options tie: cover days 1..7 with one 7-day pass and buy a 1-day pass for day 8, or pay 2 for day 1 and cover days 2..8 with a 7-day pass bought on day 2. `dp[8] = 9`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 2, 2, 4, 4, 6, 7, 9],
              states: { 7: "compare", 1: "compare", 0: "compare", 8: "active" },
            },
            { kind: "calc", left: "7", op: "+", right: "2", result: "9" },
            { kind: "calc", left: "2", op: "+", right: "7", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "1-day", value: "dp[7] + 2 = 9", state: "found" },
                { name: "7-day", value: "dp[1] + 7 = 9", state: "found" },
                { name: "30-day", value: "dp[0] + 15 = 15" },
              ],
            },
          ],
        },
        {
          title: "d = 9..19: flat at 9",
          body:
            "Days 9 to 19 are not travel days: each copies its predecessor, so the table stays flat at 9 all the way to day 19.\n\nNothing is added until the next travel day.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 2, 2, 4, 4, 6, 7, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9],
              states: { 19: "active" },
              window: { from: 9, to: 19 },
              caption: "days 9..19 copy 9 forward",
            },
          ],
        },
        {
          title: "d = 20: min(11, 16, 15) = 11",
          body:
            "The last travel day: `dp[19] + 2 = 11`, `dp[13] + 7 = 16`, `dp[0] + 15 = 15`.\n\nA 1-day pass on day 20 is cheapest - the pass for day 8 is long expired - so `dp[20] = 11`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 2, 2, 4, 4, 6, 7, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 11],
              states: { 19: "compare", 13: "compare", 0: "compare", 20: "active" },
            },
            { kind: "calc", left: "9", op: "+", right: "2", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "1-day", value: "dp[19] + 2 = 11", state: "found" },
                { name: "7-day", value: "dp[13] + 7 = 16" },
                { name: "30-day", value: "dp[0] + 15 = 15" },
              ],
            },
          ],
        },
        {
          title: "Return dp[20] = 11",
          body:
            "`return dp[last]` gives 11. Each day is filled once with three O(1) lookups - O(M) time and space, and the table could even be trimmed to the last 30 entries since older days are never read.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [0, 2, 2, 2, 4, 4, 6, 7, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 11],
              states: { 20: "found" },
            },
            { kind: "answer", label: "return", value: "11", sub: "O(M) time · O(M) space · M = 20" },
          ],
        },
      ],
    },
  ],
};
