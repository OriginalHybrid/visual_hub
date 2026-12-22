import type { Lesson } from "../../lib/types";

export const countAllPossibleRoutes: Lesson = {
  question: 1575,
  statement:
    "You are given `locations`, where `locations[i]` is the position of city `i`, plus `start`, `finish` and `fuel`. Driving from city `i` to city `j` costs `abs(locations[i] - locations[j])` fuel. Count the routes that begin at `start` and end at `finish` without ever running out of fuel - a route may revisit cities, and every arrival at `finish` counts. Return the count modulo `10^9 + 7`.",
  example: {
    input: "locations = [2,3,6,8,4], start = 1, finish = 3, fuel = 5",
    output: "4",
    explanation:
      "Each route burns exactly 5 fuel: 1→3 (5), 1→2→3 (3+2), 1→4→3 (1+4) and 1→4→2→3 (1+2+2).",
  },
  tags: ["Array", "Dynamic Programming", "Memoization"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every next city that is affordable, and count a route each time you stand on the finish.",
      time: "O(n^fuel)",
      space: "O(fuel)",
      pseudocode: [
        "def dfs(city, fuel_left):",
        "    total = 1 if city == finish else 0",
        "    for nxt in every other city:",
        "        cost = abs(locations[city] - locations[nxt])",
        "        if cost <= fuel_left:",
        "            total += dfs(nxt, fuel_left - cost)",
        "    return total",
        "return dfs(start, fuel)",
      ],
      code: `def count_routes(locations, start, finish, fuel):
    MOD = 10**9 + 7
    def dfs(city, fuel_left):
        total = 1 if city == finish else 0
        for nxt in range(len(locations)):
            cost = abs(locations[city] - locations[nxt])
            if nxt != city and cost <= fuel_left:
                total += dfs(nxt, fuel_left - cost)
        return total % MOD
    return dfs(start, fuel)`,
      steps: [
        {
          title: "A route counter: dfs(city, fuel_left)",
          body:
            "`dfs(city, fuel_left)` counts the routes that begin at `city` with `fuel_left` fuel and eventually stop at `finish`. Standing on `finish` already counts as one route - that is the `1` in `total = 1 if city == finish else 0`.\n\nThe whole answer is `dfs(1, 5)`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              pointers: [{ name: "city", index: 1 }],
              states: { 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1, 5)", args: "city = 1 · fuel_left = 5", state: "active" }],
            },
          ],
        },
        {
          title: "Price every road out of city 1",
          body:
            "From city 1 (`locations[1] = 3`) the road to city `j` costs `abs(3 - locations[j])`. Compute all four: to 0 it is 1, to 2 it is 3, to 3 it is 5, to 4 it is 1.\n\nAll four costs are ≤ 5, so the loop will recurse into every one of them.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              pointers: [{ name: "city", index: 1 }],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              label: "road costs from city 1",
              items: [
                { name: "→ 0", value: "|3 − 2| = 1" },
                { name: "→ 2", value: "|3 − 6| = 3" },
                { name: "→ 3", value: "|3 − 8| = 5", state: "active" },
                { name: "→ 4", value: "|3 − 4| = 1" },
              ],
            },
          ],
        },
        {
          title: "Road 1→3 costs 5 - just affordable",
          body:
            "Take the road straight to the finish: `abs(3 - 8) = 5`. The guard is `cost <= fuel_left`, and `5 <= 5` passes, so the call `dfs(3, 0)` happens with zero fuel left.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "city", index: 1 },
                { name: "nxt", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "5 fuel", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "≤",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "cost fits exactly → recurse",
            },
          ],
        },
        {
          title: "dfs(3, 0): standing on the finish",
          body:
            "`city == finish`, so `total` starts at 1 - this route already counts. With 0 fuel no road is affordable, so the loop does nothing and the call returns 1.\n\nThat 1 travels back up to `dfs(1, 5)`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              states: { 3: "found" },
              pointers: [{ name: "city", index: 3, tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 0)", args: "city == finish → total = 1", state: "returning" },
                { name: "dfs(1, 5)", args: "waiting for the sum", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The road 1→2 leaves 2 fuel",
          body:
            "Back in the loop: `abs(3 - 6) = 3`, and `5 - 3 = 2` fuel remains. The call `dfs(2, 2)` runs the very same routine from city 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "city", index: 1 },
                { name: "nxt", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "3 fuel", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "fuel after the move",
              left: "5",
              op: "−",
              right: "3",
              result: "2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2)", args: "fuel_left = 2", state: "active" },
                { name: "dfs(1, 5)", args: "waiting for the sum", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "From city 2, two roads fit",
          body:
            "With 2 fuel left, two roads are affordable: 2→3 costs `abs(6 - 8) = 2` and 2→4 costs `abs(6 - 4) = 2`. The road to 3 lands on the finish (worth 1); the road to 4 lands with 0 fuel and no finish (worth 0).\n\nSo `dfs(2, 2) = 1 + 0 = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              states: { 2: "active", 3: "compare", 4: "compare" },
              pointers: [{ name: "city", index: 2 }],
              connectors: [
                { from: 2, to: 3, label: "2", tone: "amber" },
                { from: 2, to: 4, label: "2", tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "dfs(3, 0)", value: "1", state: "found" },
                { name: "dfs(4, 0)", value: "0", state: "muted" },
                { name: "dfs(2, 2)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "From city 4, dfs(2, 2) is solved again",
          body:
            "The road 1→4 costs 1, so `dfs(4, 4)` starts. From city 4 the road to 2 costs `abs(4 - 6) = 2` - it asks for `dfs(2, 2)`, the exact subproblem we just finished.\n\nNothing remembers the answer, so the whole subtree runs a second time. On bigger inputs this repetition explodes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              states: { 4: "active", 2: "compare" },
              pointers: [{ name: "city", index: 4 }],
              connectors: [{ from: 4, to: 2, label: "2 fuel", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2)", args: "same state, computed again", state: "active" },
                { name: "dfs(4, 4)", args: "fuel_left = 4", state: "waiting" },
                { name: "dfs(1, 5)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Four routes - correct but repetitive",
          body:
            "Summing every branch gives 4: the routes are 1→3, 1→2→3, 1→4→3 and 1→4→2→3. The answer is right, but `dfs(3, 0)` was computed three times and `dfs(2, 2)` twice in this tiny example alone.\n\nThe next approach fixes exactly that.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "same subproblems solved again and again" },
          ],
        },
      ],
    },
    {
      id: "memoized-dfs",
      name: "Memoized DFS",
      tagline: "The same recursion, but every (city, fuel_left) answer is stored the first time.",
      time: "O(n² · fuel)",
      space: "O(n · fuel)",
      pseudocode: [
        "memo = {}                # (city, fuel_left) -> routes",
        "def dfs(city, fuel_left):",
        "    if (city, fuel_left) in memo: return memo[...]",
        "    total = 1 if city == finish else 0",
        "    for nxt in every other city:",
        "        cost = abs(locations[city] - locations[nxt])",
        "        if cost <= fuel_left: total += dfs(nxt, fuel_left - cost)",
        "    memo[(city, fuel_left)] = total",
        "    return total",
        "return dfs(start, fuel)",
      ],
      code: `def count_routes(locations, start, finish, fuel):
    MOD = 10**9 + 7
    memo = {}
    def dfs(city, fuel_left):
        key = (city, fuel_left)
        if key in memo:
            return memo[key]
        total = 1 if city == finish else 0
        for nxt in range(len(locations)):
            cost = abs(locations[city] - locations[nxt])
            if nxt != city and cost <= fuel_left:
                total += dfs(nxt, fuel_left - cost)
        memo[key] = total % MOD
        return memo[key]
    return dfs(start, fuel)`,
      steps: [
        {
          title: "One dictionary for repeated states",
          body:
            "The same `(city, fuel_left)` pair is asked for again and again. Keep a dictionary: before computing, look the key up; after computing, store it.\n\n`memo` starts empty and the call `dfs(1, 5)` is made.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              pointers: [{ name: "city", index: 1 }],
              states: { 1: "active" },
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing stored yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1, 5)", args: "city = 1 · fuel_left = 5", state: "active" }],
            },
          ],
        },
        {
          title: "City 1: four affordable roads",
          body:
            "Compute the four road costs from city 1 (`locations[1] = 3`): 1, 3, 5 and 1. All of them fit in 5 fuel, so all four neighbours will be tried.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              pointers: [{ name: "city", index: 1 }],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              label: "road costs from city 1",
              items: [
                { name: "→ 0", value: "1" },
                { name: "→ 2", value: "3" },
                { name: "→ 3", value: "5" },
                { name: "→ 4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "First road: 1→0 costs 1",
          body:
            "The loop starts with the lowest index: `abs(3 - 2) = 1`, so `dfs(0, 4)` is called with 4 fuel left.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              states: { 1: "active", 0: "compare" },
              pointers: [
                { name: "city", index: 1 },
                { name: "nxt", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 0, label: "1 fuel", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 4)", args: "fuel_left = 4", state: "active" },
                { name: "dfs(1, 5)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(0, 4) dies: every road returns 0",
          body:
            "From city 0 the reachable roads lead to `(1, 3)`, `(2, 0)` and `(4, 2)` - and none of those can ever reach city 3, so each returns 0. The road straight to 3 costs 6, more than 4 fuel.\n\nSo `dfs(0, 4) = 0 + 0 + 0 = 0`, and it is stored as `memo[(0, 4)] = 0`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 3)", value: "0", state: "muted" },
                { key: "(2, 0)", value: "0", state: "muted" },
                { key: "(4, 2)", value: "0", state: "muted" },
                { key: "(0, 4)", value: "0", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "dfs(0, 4)",
              left: "0 + 0",
              op: "+",
              right: "0",
              result: "0",
            },
          ],
        },
        {
          title: "Second road: 1→2 costs 3",
          body:
            "`abs(3 - 6) = 3`, leaving 2 fuel: `dfs(2, 2)`. It is a new key, so the recursion runs - but everything it learns will be kept.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "city", index: 1 },
                { name: "nxt", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "3 fuel", tone: "amber" }],
            },
            { kind: "hash", label: "memo", entries: [{ key: "(0, 4)", value: "0" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 2)", args: "fuel_left = 2", state: "active" },
                { name: "dfs(1, 5)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside dfs(2, 2): road 2→3 costs 2",
          body:
            "`abs(6 - 8) = 2` fits exactly. `dfs(3, 0)` is called: city 3 is the finish, so the base case returns 1 immediately.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "city", index: 2 },
                { name: "nxt", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "2 fuel", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3, 0)", args: "city == finish → 1", state: "returning" },
                { name: "dfs(2, 2)", args: "waiting", state: "waiting" },
                { name: "dfs(1, 5)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Store dfs(2, 2) = 1",
          body:
            "The other affordable road from 2 is 2→4 (also 2 fuel); it lands with 0 fuel and returns 0. So `dfs(2, 2) = 1 + 0 = 1`, and the pair `(2, 2)` is written to the dictionary.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 4)", value: "0" },
                { key: "(3, 0)", value: "1" },
                { key: "(4, 0)", value: "0", state: "muted" },
                { key: "(2, 2)", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "dfs(2, 2)", op: "=", right: "1 + 0", result: "1" },
          ],
        },
        {
          title: "Third road: 1→3 - memo hit",
          body:
            "`abs(3 - 8) = 5` would call `dfs(3, 0)`, but that key is already in `memo`. Line 6 finds it and returns 1 without any recursion.\n\nOne dictionary probe replaces an entire subtree.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              states: { 1: "active", 3: "found" },
              pointers: [{ name: "city", index: 1 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 4)", value: "0" },
                { key: "(3, 0)", value: "1", state: "found" },
                { key: "(2, 2)", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "no recursion",
              left: "dfs(3, 0)",
              op: "=",
              right: "memo[(3, 0)]",
              result: "1",
              verdict: "match",
              verdictText: "already solved",
            },
          ],
        },
        {
          title: "Fourth road: 1→4 → dfs(4, 4)",
          body:
            "`abs(3 - 4) = 1` leads to `dfs(4, 4)`. From city 4 the roads cost 2, 1, 2 and 4: the first two end in dead states (0), while 4→2 and 4→3 land on `(2, 2)` and `(3, 0)` - both already solved, both worth 1.\n\nSo `dfs(4, 4) = 0 + 0 + 1 + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              states: { 4: "active", 2: "found", 3: "found" },
              pointers: [{ name: "city", index: 4 }],
              connectors: [
                { from: 4, to: 2, label: "2", tone: "mint" },
                { from: 4, to: 3, label: "4", tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 4)", value: "0" },
                { key: "(3, 0)", value: "1", state: "found" },
                { key: "(2, 2)", value: "1", state: "found" },
                { key: "(0, 2)", value: "0", state: "muted" },
                { key: "(1, 3)", value: "0", state: "muted" },
                { key: "(4, 4)", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "dfs(4, 4)", op: "=", right: "0 + 0 + 1 + 1", result: "2" },
          ],
        },
        {
          title: "Root total: 0 + 1 + 1 + 2 = 4",
          body:
            "Back at `dfs(1, 5)`: road to 0 gave 0, road to 2 gave 1, road to 3 gave 1, road to 4 gave 2.\n\nEvery `(city, fuel_left)` pair was computed at most once, so the work is bounded by `n · (fuel + 1)` states with `n` roads each - `O(n² · fuel)`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              label: "four roads from city 1",
              items: [
                { name: "→ 0", value: "0", state: "muted" },
                { name: "→ 2", value: "1" },
                { name: "→ 3", value: "1" },
                { name: "→ 4", value: "2" },
              ],
            },
            { kind: "calc", left: "dfs(1, 5)", op: "=", right: "0 + 1 + 1 + 2", result: "4" },
            { kind: "answer", label: "return", value: "4", sub: "each state solved once" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill a table of (city, fuel spent) from low fuel to high - no recursion at all.",
      time: "O(n² · fuel)",
      space: "O(n · fuel)",
      pseudocode: [
        "n = len(locations)",
        "dp = n × (fuel + 1) table of 0",
        "dp[start][0] = 1        # at start, no fuel spent",
        "for used in 0..fuel:",
        "    for city in 0..n-1:",
        "        for prev in 0..n-1:",
        "            cost = abs(locations[city] - locations[prev])",
        "            if city != prev and used >= cost:",
        "                dp[city][used] += dp[prev][used - cost]",
        "return sum(dp[finish])",
      ],
      code: `def count_routes(locations, start, finish, fuel):
    MOD = 10**9 + 7
    n = len(locations)
    dp = [[0] * (fuel + 1) for _ in range(n)]
    dp[start][0] = 1
    for used in range(fuel + 1):
        for city in range(n):
            for prev in range(n):
                cost = abs(locations[city] - locations[prev])
                if city != prev and used >= cost:
                    dp[city][used] += dp[prev][used - cost]
    return sum(dp[finish]) % MOD`,
      steps: [
        {
          title: "dp[city][used] = ways to be here",
          body:
            "Instead of asking “from here, where can I go?”, flip the direction: `dp[city][used]` is the number of routes that end at `city` having burned exactly `used` fuel.\n\nThe base is `dp[1][0] = 1` - standing at the start before any move. Every other cell starts at 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              pointers: [{ name: "start", index: 1 }],
              states: { 1: "active" },
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["city \\ used", "0", "1", "2", "3", "4", "5"],
                ["0 · pos 2", "0", "0", "0", "0", "0", "0"],
                ["1 · pos 3", "1", "0", "0", "0", "0", "0"],
                ["2 · pos 6", "0", "0", "0", "0", "0", "0"],
                ["3 · pos 8", "0", "0", "0", "0", "0", "0"],
                ["4 · pos 4", "0", "0", "0", "0", "0", "0"],
              ],
              states: { "2,1": "found" },
              caption: "one column per fuel spent · start cell set to 1",
            },
          ],
        },
        {
          title: "used = 1: only length-1 roads",
          body:
            "In column 1 the only predecessors are cells from column 0 - i.e. the start. A route can end at `city` if the last road costs exactly 1: `dp[0][1] = dp[1][0] = 1` and `dp[4][1] = dp[1][0] = 1`, because both cities are 1 away from city 1.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "locations",
              values: [2, 3, 6, 8, 4],
              states: { 1: "active", 0: "compare", 4: "compare" },
              pointers: [{ name: "start", index: 1 }],
              connectors: [
                { from: 1, to: 0, label: "1", tone: "amber" },
                { from: 1, to: 4, label: "1", tone: "amber" },
              ],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["city \\ used", "0", "1", "2", "3", "4", "5"],
                ["0 · pos 2", "0", "1", "0", "0", "0", "0"],
                ["1 · pos 3", "1", "0", "0", "0", "0", "0"],
                ["2 · pos 6", "0", "0", "0", "0", "0", "0"],
                ["3 · pos 8", "0", "0", "0", "0", "0", "0"],
                ["4 · pos 4", "0", "1", "0", "0", "0", "0"],
              ],
              states: { "1,2": "active", "5,2": "active", "2,1": "compare" },
              caption: "dp[0][1] and dp[4][1] both inherit the single start route",
            },
          ],
        },
        {
          title: "used = 2: two 1-fuel roads meet at city 1",
          body:
            "`dp[1][2]` collects every route that ends at city 1 after 2 fuel. Both `dp[0][1]` and `dp[4][1]` are 1, and both cities are 1 away from city 1: `1 + 1 = 2`.\n\nThe routes are 1→0→1 and 1→4→1.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["city \\ used", "0", "1", "2", "3", "4", "5"],
                ["0 · pos 2", "0", "1", "0", "0", "0", "0"],
                ["1 · pos 3", "1", "0", "2", "0", "0", "0"],
                ["2 · pos 6", "0", "0", "0", "0", "0", "0"],
                ["3 · pos 8", "0", "0", "0", "0", "0", "0"],
                ["4 · pos 4", "0", "1", "0", "0", "0", "0"],
              ],
              states: { "2,3": "active", "1,2": "compare", "5,2": "compare" },
              caption: "dp[1][2] = dp[0][1] + dp[4][1]",
            },
            { kind: "calc", left: "dp[1][2]", op: "=", right: "1 + 1", result: "2" },
          ],
        },
        {
          title: "used = 3: a column takes from several rows",
          body:
            "For `dp[2][3]` the code tries every `prev`: city 1 is 3 away and holds `dp[1][0] = 1`; city 4 is 2 away and holds `dp[4][1] = 1`; the rest contribute 0.\n\nSo `dp[2][3] = 1 + 1 = 2` - the routes 1→2 and 1→4→2. The same sweep also gives `dp[0][3] = 3` and `dp[4][3] = 3`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["city \\ used", "0", "1", "2", "3", "4", "5"],
                ["0 · pos 2", "0", "1", "0", "3", "0", "0"],
                ["1 · pos 3", "1", "0", "2", "0", "0", "0"],
                ["2 · pos 6", "0", "0", "0", "2", "0", "0"],
                ["3 · pos 8", "0", "0", "0", "0", "0", "0"],
                ["4 · pos 4", "0", "1", "0", "3", "0", "0"],
              ],
              states: { "3,4": "active", "2,1": "compare", "5,2": "compare" },
              caption: "dp[2][3] gathers from (1, 0) and (4, 1)",
            },
            { kind: "calc", left: "dp[2][3]", op: "=", right: "dp[1][0] + dp[4][1]", result: "2" },
          ],
        },
        {
          title: "used = 4: dp[1][4] = 3 + 3",
          body:
            "Column 4 at city 1: city 0 is 1 away with `dp[0][3] = 3`, city 4 is 1 away with `dp[4][3] = 3`, and city 2 is 3 away but `dp[2][1] = 0`.\n\n`dp[1][4] = 3 + 3 = 6` routes reach city 1 after exactly 4 fuel.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["city \\ used", "0", "1", "2", "3", "4", "5"],
                ["0 · pos 2", "0", "1", "0", "3", "0", "0"],
                ["1 · pos 3", "1", "0", "2", "0", "6", "0"],
                ["2 · pos 6", "0", "0", "0", "2", "0", "0"],
                ["3 · pos 8", "0", "0", "0", "0", "0", "0"],
                ["4 · pos 4", "0", "1", "0", "3", "0", "0"],
              ],
              states: { "2,5": "active", "1,4": "compare", "5,4": "compare" },
              caption: "dp[1][4] = dp[0][3] + dp[4][3]",
            },
            { kind: "calc", left: "dp[1][4]", op: "=", right: "3 + 3", result: "6" },
          ],
        },
        {
          title: "used = 5: the finish cell",
          body:
            "The last column fills the same way. At `dp[3][5]` the predecessors are city 1 (5 away, `dp[1][0] = 1`), city 2 (2 away, `dp[2][3] = 2`) and city 4 (4 away, `dp[4][1] = 1`).\n\n`1 + 2 + 1 = 4` - exactly the four routes.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["city \\ used", "0", "1", "2", "3", "4", "5"],
                ["0 · pos 2", "0", "1", "0", "3", "0", "9"],
                ["1 · pos 3", "1", "0", "2", "0", "6", "0"],
                ["2 · pos 6", "0", "0", "0", "2", "0", "6"],
                ["3 · pos 8", "0", "0", "0", "0", "0", "4"],
                ["4 · pos 4", "0", "1", "0", "3", "0", "11"],
              ],
              states: { "4,6": "active", "2,1": "compare", "3,4": "compare", "5,2": "compare" },
              caption: "dp[3][5] = dp[1][0] + dp[2][3] + dp[4][1]",
            },
            { kind: "calc", left: "dp[3][5]", op: "=", right: "1 + 2 + 1", result: "4" },
          ],
        },
        {
          title: "Return the whole finish row: 4",
          body:
            "A route may stop at `finish` with fuel to spare, so the answer is the sum of the entire row `dp[3]`: `0 + 0 + 0 + 0 + 0 + 4 = 4`.",
          pseudoLine: 10,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why column order is safe",
            text: "Locations are distinct, so every road costs at least 1: a cell in column used only reads from earlier columns. One left-to-right sweep is enough.",
          },
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["city \\ used", "0", "1", "2", "3", "4", "5"],
                ["0 · pos 2", "0", "1", "0", "3", "0", "9"],
                ["1 · pos 3", "1", "0", "2", "0", "6", "0"],
                ["2 · pos 6", "0", "0", "0", "2", "0", "6"],
                ["3 · pos 8", "0", "0", "0", "0", "0", "4"],
                ["4 · pos 4", "0", "1", "0", "3", "0", "11"],
              ],
              states: { "4,1": "muted", "4,2": "muted", "4,3": "muted", "4,4": "muted", "4,5": "muted", "4,6": "found" },
              caption: "sum(dp[finish]) = sum of row 3",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n² · fuel) time · O(n · fuel) space" },
          ],
        },
      ],
    },
  ],
};
