import type { Lesson } from "../../lib/types";

export const maximumVacationDays: Lesson = {
  question: 568,
  statement:
    "You have `n` cities and `k` weeks of vacation. `flights[i][j] == 1` means there is a flight from city `i` to city `j`, and `days[i][w]` is the number of vacation days you may spend in city `i` during week `w`. You start in city 0; each week you may stay or take one flight, then collect that city's days. Return the maximum total vacation days over the `k` weeks.",
  example: {
    input: "flights = [[0,1,1],[1,0,1],[1,1,0]], days = [[1,3,1],[6,0,3],[3,3,3]]",
    output: "12",
    explanation:
      "Fly 0 → 1 for week 0 (6 days), then 1 → 2 for week 1 (3 days) and stay in 2 for week 2 (3 days): 6 + 3 + 3 = 12.",
  },
  tags: ["Array", "Dynamic Programming", "Matrix"],
  approaches: [
    {
      id: "enumerate-trips",
      name: "Enumerate every trip",
      tagline: "Try every reachable city in every week and keep the best total.",
      time: "O(n^k)",
      space: "O(k)",
      pseudocode: [
        "n, k = number of cities, number of weeks",
        "def dfs(week, city):",
        "    if week == k: return 0",
        "    best = 0",
        "    for dest in 0..n-1:",
        "        if dest == city or flights[city][dest]:",
        "            best = max(best, days[dest][week] + dfs(week + 1, dest))",
        "    return best",
        "return dfs(0, 0)",
      ],
      code: `def max_vacation_days(flights, days):
    n, k = len(flights), len(days[0])

    def dfs(week, city):
        if week == k:
            return 0
        best = 0
        for dest in range(n):
            if dest == city or flights[city][dest]:
                trip = days[dest][week] + dfs(week + 1, dest)
                best = max(best, trip)
        return best

    return dfs(0, 0)`,
      steps: [
        {
          title: "Each week: stay or fly",
          body:
            "You start in city 0 before week 0. For each week you pick a city: stay put, or take any flight out of the current city. `flights[0] = [0,1,1]` offers city 1 and city 2 in week 0 - and staying in 0 is always allowed, even though `flights[0][0] = 0` (a flight is only needed to *move*).\n\nThe recursion tries every choice and keeps the best total.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "flights",
              rows: [
                [0, 1, 1],
                [1, 0, 1],
                [1, 1, 0],
              ],
              states: { "0,1": "active", "0,2": "active" },
              caption: "flights[from][to] · row 0 = where city 0 can fly",
            },
            {
              kind: "matrix",
              label: "days",
              rows: [
                [1, 3, 1],
                [6, 0, 3],
                [3, 3, 3],
              ],
              caption: "days[city][week] · what each city pays",
            },
            {
              kind: "vars",
              items: [
                { name: "week", value: "0" },
                { name: "city", value: "0" },
              ],
            },
          ],
        },
        {
          title: "3 × 3 × 3 = 27 trips",
          body:
            "Every week branches up to 3 ways and there are 3 weeks, so the call tree has up to `3³ = 27` leaves. Each leaf is one complete trip - and many leaves share the same suffix (same week, same city).\n\nThat repeated suffix work is exactly what brute force wastes.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "leaves = n^k", left: "3", op: "^", right: "3", result: "27" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0)", args: "week 0 · city 0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "paths", value: "27" }] },
          ],
        },
        {
          title: "Trip [0,0,0]: 1 + 3 + 1 = 5",
          body:
            "First leaf: never move. City 0 pays 1, then 3, then 1 vacation days - `1 + 3 + 1 = 5`.\n\nThe very first complete trip becomes the initial `best = 5`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "city each week",
              values: [0, 0, 0],
              indexLabels: ["week 0", "week 1", "week 2"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "no flights - stay in city 0",
            },
            { kind: "calc", left: "1 + 3", op: "+", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Trip [1,2,2]: 6 + 3 + 3 = 12",
          body:
            "Fly 0 → 1 before week 0 (6 days), fly 1 → 2 before week 1 (3 days), stay in 2 for week 2 (3 days): `6 + 3 + 3 = 12`.\n\n12 > 5, so `best` becomes 12.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "city each week",
              values: [1, 2, 2],
              indexLabels: ["week 0", "week 1", "week 2"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "start 0 → fly to 1 → fly to 2 → stay",
            },
            {
              kind: "calc",
              left: "6 + 3",
              op: "+",
              right: "3",
              result: "12",
              verdict: "match",
              verdictText: "12 > 5 → new best",
            },
            { kind: "vars", items: [{ name: "best", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Trip [2,2,2]: 9 is not better",
          body:
            "Fly 0 → 2 once, then stay: `3 + 3 + 3 = 9`.\n\n9 < 12, so this leaf is discarded and `best` stays 12.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "city each week",
              values: [2, 2, 2],
              indexLabels: ["week 0", "week 1", "week 2"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "calc",
              left: "3 + 3",
              op: "+",
              right: "3",
              result: "9",
              verdict: "too-small",
              verdictText: "9 < best 12",
            },
            { kind: "vars", items: [{ name: "best", value: "12" }] },
          ],
        },
        {
          title: "Return 12",
          body:
            "After all 27 leaves, the best total is 12. Brute force is correct but exponential - the next approach remembers suffixes instead of recomputing them.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "12", sub: "O(n^k) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "memoized-dfs",
      name: "Memoized DFS",
      tagline: "The same recursion, but every (week, city) answer is stored once and reused.",
      time: "O(k·n²)",
      space: "O(k·n)",
      pseudocode: [
        "n, k = number of cities, number of weeks",
        "memo = {}",
        "def dfs(week, city):",
        "    if week == k: return 0",
        "    if (week, city) in memo: return memo[(week, city)]",
        "    best = 0",
        "    for dest in 0..n-1:",
        "        if dest == city or flights[city][dest]:",
        "            best = max(best, days[dest][week] + dfs(week + 1, dest))",
        "    memo[(week, city)] = best",
        "    return best",
        "return dfs(0, 0)",
      ],
      code: `def max_vacation_days(flights, days):
    n, k = len(flights), len(days[0])
    memo = {}

    def dfs(week, city):
        if week == k:
            return 0
        if (week, city) in memo:
            return memo[(week, city)]
        best = 0
        for dest in range(n):
            if dest == city or flights[city][dest]:
                best = max(best, days[dest][week] + dfs(week + 1, dest))
        memo[(week, city)] = best
        return best

    return dfs(0, 0)`,
      steps: [
        {
          title: "Same recursion + a notebook",
          body:
            "`dfs(week, city)` depends only on those two numbers - so its answer can be cached. `memo[(week, city)]` stores it the first time and returns it instantly afterwards.\n\nAt the top, `dfs(0, 0)` branches to week 0 in city 0, 1 or 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "flights",
              rows: [
                [0, 1, 1],
                [1, 0, 1],
                [1, 1, 0],
              ],
              states: { "0,1": "active", "0,2": "active" },
              caption: "flights[from][to] · row 0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0)", args: "week 0 · city 0", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty at the start" },
          ],
        },
        {
          title: "Last week first: dfs(2, 0) = 3",
          body:
            "The deepest calls are the cheapest. In week 2 from city 0: stay → `1 + 0 = 1`; fly to 1 → `3 + 0 = 3`; fly to 2 → `3 + 0 = 3`. The maximum is 3.\n\nCity 1 and city 2 start the last week with 3 days, and no flight beats 3, so all three week-2 states memoize to 3.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "days",
              rows: [
                [1, 3, 1],
                [6, 0, 3],
                [3, 3, 3],
              ],
              states: { "0,2": "active", "1,2": "compare", "2,2": "compare" },
              caption: "week 2 column · rows are cities",
            },
            {
              kind: "calc",
              label: "stay in 0",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdict: "too-small",
            },
            {
              kind: "calc",
              label: "fly to 1",
              left: "3",
              op: "+",
              right: "0",
              result: "3",
              verdict: "match",
              verdictText: "best for week 2",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,0)", value: "3", state: "new" },
                { key: "(2,1)", value: "3", state: "new" },
                { key: "(2,2)", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "dfs(1, 0): 3 + 3 = 6",
          body:
            "One week earlier, from city 0: stay → `3 + memo[2,0] = 3 + 3 = 6`; fly to 1 → `0 + 3 = 3`; fly to 2 → `3 + 3 = 6`. Max 6.\n\n`memo[1,0] = 6` - and note the child values came from the cache, not from new recursion.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "days",
              rows: [
                [1, 3, 1],
                [6, 0, 3],
                [3, 3, 3],
              ],
              states: { "0,1": "active", "1,1": "compare", "2,1": "compare" },
              caption: "week 1 column",
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "match",
              verdictText: "stay in 0 = fly to 2",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,0)", value: "3", state: "found" },
                { key: "(2,1)", value: "3" },
                { key: "(2,2)", value: "3" },
                { key: "(1,0)", value: "6", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "dfs(1,0)", value: "6" }] },
          ],
        },
        {
          title: "Back to week 0: stay = 1 + 6 = 7",
          body:
            "The first branch of `dfs(0, 0)` was staying in city 0. Its suffix is `dfs(1, 0) = 6`, so the trip is worth `1 + 6 = 7`.\n\n`best` starts at 7 while the other two branches are still open.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "days",
              rows: [
                [1, 3, 1],
                [6, 0, 3],
                [3, 3, 3],
              ],
              states: { "0,0": "active", "0,1": "compare" },
              caption: "week 0 · days[0][0] = 1",
            },
            { kind: "calc", left: "1", op: "+", right: "6", result: "7" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0, 0)", args: "stay branch done", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: "7" }] },
          ],
        },
        {
          title: "Fly to 1: 6 + 6 = 12",
          body:
            "`dfs(1, 1)`: stay → 3; fly to 0 → 6; fly to 2 → 6, so `memo[1,1] = 6` (all children already cached). Then week 0 pays `days[1][0] = 6`: `6 + 6 = 12`.\n\n12 > 7 → new best.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "days",
              rows: [
                [1, 3, 1],
                [6, 0, 3],
                [3, 3, 3],
              ],
              states: { "1,0": "active", "1,1": "compare" },
              caption: "week 0 · days[1][0] = 6",
            },
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "6",
              result: "12",
              verdict: "match",
              verdictText: "12 > 7 → new best",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1,0)", value: "6" },
                { key: "(1,1)", value: "6", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Fly to 2: 3 + 6 = 9 → keep 12",
          body:
            "`dfs(1, 2) = 6` too (stay 6, fly to 0 6, fly to 1 3). The last branch is `3 + 6 = 9`.\n\n9 < 12, so the answer stays 12.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "6",
              result: "9",
              verdict: "too-small",
              verdictText: "9 < best 12",
            },
            { kind: "vars", items: [{ name: "best", value: "12" }] },
          ],
        },
        {
          title: "Return 12",
          body:
            "Only `k·n = 9` states were ever solved, each scanning at most n cities → **O(k·n²)** instead of O(n^k). The memo holds all of them.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: "(2,0)", value: "3" },
                { key: "(2,1)", value: "3" },
                { key: "(2,2)", value: "3" },
                { key: "(1,0)", value: "6" },
                { key: "(1,1)", value: "6" },
                { key: "(1,2)", value: "6" },
                { key: "(0,0)", value: "12" },
              ],
            },
            { kind: "answer", label: "return", value: "12", sub: "O(k·n²) time · O(k·n) space" },
          ],
        },
      ],
    },
    {
      id: "dp-over-weeks",
      name: "DP over weeks",
      tagline: "Fill a table backwards: dp[week][city] = best days from here on, one row at a time.",
      time: "O(k·n²)",
      space: "O(n)",
      pseudocode: [
        "n, k = number of cities, number of weeks",
        "next_week = [0] * n              # dp for the week after the last one",
        "for week in k-1 down to 0:",
        "    cur = [0] * n",
        "    for city in 0..n-1:",
        "        best = days[city][week] + next_week[city]          # stay",
        "        for dest in 0..n-1:",
        "            if flights[city][dest]:",
        "                best = max(best, days[dest][week] + next_week[dest])",
        "        cur[city] = best",
        "    next_week = cur",
        "return next_week[0]",
      ],
      code: `def max_vacation_days(flights, days):
    n, k = len(flights), len(days[0])
    next_week = [0] * n

    for week in range(k - 1, -1, -1):
        cur = [0] * n
        for city in range(n):
            best = days[city][week] + next_week[city]
            for dest in range(n):
                if flights[city][dest]:
                    best = max(best, days[dest][week] + next_week[dest])
            cur[city] = best
        next_week = cur

    return next_week[0]`,
      steps: [
        {
          title: "Fill the table backwards",
          body:
            "`dp[week][city]` = the best number of days from the start of `week`, standing in `city`. After the last week nothing remains, so row 3 is all zeros - then weeks 2, 1, 0 are filled from the row below.\n\n`next_week` keeps only the row below, so the table needs O(n) memory.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "dp table",
              rows: [
                ["?", "?", "?"],
                ["?", "?", "?"],
                ["?", "?", "?"],
                [0, 0, 0],
              ],
              states: { "3,0": "found", "3,1": "found", "3,2": "found" },
              caption: "row = week · column = city · row 3 = after the last week",
            },
            {
              kind: "matrix",
              label: "days",
              rows: [
                [1, 3, 1],
                [6, 0, 3],
                [3, 3, 3],
              ],
              caption: "days[city][week]",
            },
            { kind: "vars", items: [{ name: "next_week", value: "[0, 0, 0]" }] },
          ],
        },
        {
          title: "Week 2 · city 0: 3 wins",
          body:
            "One week left. Stay in 0: `1 + 0 = 1`. Fly to 1: `3 + 0 = 3`. Fly to 2: `3 + 0 = 3`.\n\nThe maximum is 3, so `dp[2][0] = 3`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "days",
              rows: [
                [1, 3, 1],
                [6, 0, 3],
                [3, 3, 3],
              ],
              states: { "0,2": "active", "1,2": "compare", "2,2": "compare" },
              caption: "week 2 · city 0 can reach any city",
            },
            {
              kind: "matrix",
              label: "dp table",
              rows: [
                ["?", "?", "?"],
                ["?", "?", "?"],
                ["?", "?", "?"],
                [0, 0, 0],
              ],
              states: { "3,0": "visited", "3,1": "visited", "3,2": "visited", "2,0": "active" },
            },
            {
              kind: "calc",
              label: "stay",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdict: "too-small",
            },
            {
              kind: "calc",
              label: "fly to 1",
              left: "3",
              op: "+",
              right: "0",
              result: "3",
              verdict: "match",
              verdictText: "best for this cell",
            },
          ],
        },
        {
          title: "Week 2 done: [3, 3, 3]",
          body:
            "From city 1: stay `3 + 0 = 3`, and no flight beats 3. From city 2: stay `3 + 0 = 3`, no flight beats it either.\n\nThe last row is [3, 3, 3] - every city can end the vacation with 3 days.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp table",
              rows: [
                ["?", "?", "?"],
                ["?", "?", "?"],
                [3, 3, 3],
                [0, 0, 0],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            { kind: "calc", label: "city 1", left: "3", op: "+", right: "0", result: "3" },
            { kind: "calc", label: "city 2", left: "3", op: "+", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "next_week", value: "[3, 3, 3]", state: "found" }] },
          ],
        },
        {
          title: "Week 1 · city 0: 3 + 3 = 6",
          body:
            "Now the row below is [3, 3, 3]. Stay in 0: `3 + 3 = 6`. Fly to 1: `0 + 3 = 3`. Fly to 2: `3 + 3 = 6`.\n\nMax 6 → `dp[1][0] = 6`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "days",
              rows: [
                [1, 3, 1],
                [6, 0, 3],
                [3, 3, 3],
              ],
              states: { "0,1": "active", "1,1": "compare", "2,1": "compare" },
              caption: "week 1 · days[city][1]",
            },
            {
              kind: "matrix",
              label: "dp table",
              rows: [
                ["?", "?", "?"],
                ["?", "?", "?"],
                [3, 3, 3],
                [0, 0, 0],
              ],
              states: { "1,0": "active", "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "match",
              verdictText: "stay ties with fly to 2",
            },
            { kind: "vars", items: [{ name: "best", value: "6" }] },
          ],
        },
        {
          title: "Week 1 · city 1: 0 + 3 = 3 vs 3 + 3 = 6",
          body:
            "Stay in 1: `0 + 3 = 3`. Fly to 0 (or 2): `3 + 3 = 6`.\n\nMax 6 → `dp[1][1] = 6`. Flying is worth 3 more than staying here.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp table",
              rows: [
                ["?", "?", "?"],
                ["?", "?", "?"],
                [3, 3, 3],
                [0, 0, 0],
              ],
              states: { "1,1": "active", "2,0": "found", "2,1": "found", "2,2": "found" },
            },
            {
              kind: "calc",
              label: "stay",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
              verdict: "too-small",
            },
            {
              kind: "calc",
              label: "fly",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "match",
            },
          ],
        },
        {
          title: "Week 1 · city 2 → row [6, 6, 6]",
          body:
            "City 2: stay `3 + 3 = 6`; fly to 0 `3 + 3 = 6`; fly to 1 `0 + 3 = 3`. Max 6.\n\nAll cities reach 6 in week 1, so the next row is [6, 6, 6].",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "dp table",
              rows: [
                ["?", "?", "?"],
                [6, 6, 6],
                [3, 3, 3],
                [0, 0, 0],
              ],
              states: { "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdictText: "stay ties with fly to 0" },
            { kind: "vars", items: [{ name: "next_week", value: "[6, 6, 6]", state: "found" }] },
          ],
        },
        {
          title: "Week 0 · city 0: fly to 1 → 12",
          body:
            "The last row to fill - and only city 0 matters for the answer. Stay: `1 + 6 = 7`. Fly to 1: `6 + 6 = 12`. Fly to 2: `3 + 6 = 9`.\n\nThe maximum is 12 → `dp[0][0] = 12`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "days",
              rows: [
                [1, 3, 1],
                [6, 0, 3],
                [3, 3, 3],
              ],
              states: { "0,0": "active", "1,0": "compare", "2,0": "compare" },
              caption: "week 0 · days[city][0]",
            },
            {
              kind: "matrix",
              label: "dp table",
              rows: [
                ["?", "?", "?"],
                [6, 6, 6],
                [3, 3, 3],
                [0, 0, 0],
              ],
              states: { "0,0": "active", "1,0": "found", "1,1": "found", "1,2": "found" },
            },
            {
              kind: "calc",
              label: "stay",
              left: "1",
              op: "+",
              right: "6",
              result: "7",
              verdict: "too-small",
            },
            {
              kind: "calc",
              label: "fly to 1",
              left: "6",
              op: "+",
              right: "6",
              result: "12",
              verdict: "match",
              verdictText: "new best",
            },
            {
              kind: "calc",
              label: "fly to 2",
              left: "3",
              op: "+",
              right: "6",
              result: "9",
              verdict: "too-small",
            },
          ],
        },
        {
          title: "Return 12",
          body:
            "`next_week[0] = 12` is the answer. Each of the k·n cells is computed once with an O(n) scan → **O(k·n²)** time, and the rolling row keeps only O(n) values.\n\nCities 1 and 2 also end week 0 at 12, but the return statement reads only index 0.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dp table (final)",
              rows: [
                [12, 12, 12],
                [6, 6, 6],
                [3, 3, 3],
                [0, 0, 0],
              ],
              states: { "0,0": "found" },
              caption: "only the top-left cell is returned",
            },
            { kind: "answer", label: "return", value: "12", sub: "O(k·n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
