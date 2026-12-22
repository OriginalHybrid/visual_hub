import type { Lesson } from "../../lib/types";

/** dp table rows used by the time-layer approach - one row per time layer. */
const DP_HEADER: (string | number)[] = ["time", "0", "1", "2", "3", "4", "5"];
const DP_T0: (string | number)[] = ["t=0", 5, "∞", "∞", "∞", "∞", "∞"];
const DP_T1: (string | number)[] = ["t=1", "∞", "∞", "∞", 25, "∞", "∞"];
const DP_T2: (string | number)[] = ["t=2", 30, "∞", "∞", "∞", "∞", "∞"];
const DP_T10: (string | number)[] = ["t=10", "∞", 6, "∞", "∞", "∞", "∞"];
const DP_T11: (string | number)[] = ["t=11", "∞", "∞", "∞", "∞", 45, "∞"];
const DP_T20: (string | number)[] = ["t=20", 11, "∞", 8, "∞", "∞", "∞"];
const DP_T21: (string | number)[] = ["t=21", "∞", "∞", "∞", 31, "∞", 48];
const DP_T30: (string | number)[] = ["t=30", "∞", 9, "∞", "∞", "∞", 11];

/** The cities rendered as a row of cells, with the current city outlined. */
const CITIES = [0, 1, 2, 3, 4, 5];

export const minCostToReachDestinationInTime: Lesson = {
  question: 1928,
  statement:
    "There are `n` cities numbered `0` to `n-1` connected by roads, where `edges[i] = [u, v, time]` is a road between `u` and `v` that takes `time` to drive. You start in city 0 at time 0 and must reach city `n-1` within `maxTime`. Entering city `i` (including the start and the destination) costs `passingFees[i]`. Return the minimum total fee of a route that arrives in time, or `-1` if no such route exists.",
  example: {
    input:
      "maxTime = 30, edges = [[0,1,10],[1,2,10],[2,5,10],[0,3,1],[3,4,10],[4,5,10]], passingFees = [5,1,2,20,20,3]",
    output: "11",
    explanation:
      "Route 0 → 1 → 2 → 5 takes 10 + 10 + 10 = 30 time and costs 5 + 1 + 2 + 3 = 11. The only other route, 0 → 3 → 4 → 5, arrives at time 21 but costs 5 + 20 + 20 + 3 = 48.",
  },
  tags: ["Graph", "Shortest Path", "Heap (Priority Queue)", "Dynamic Programming"],
  approaches: [
    {
      id: "dfs",
      name: "Depth-first search",
      tagline: "Drive every possible route, keep the cheapest one that arrives in time.",
      time: "O(n!) worst case",
      space: "O(n)",
      pseudocode: [
        "adj = adjacency list of (neighbour, time)",
        "best = infinity",
        "dfs(0, time=0, cost=fee[0], seen={0})",
        "    if time > maxTime or cost >= best: return",
        "    if u == destination: best = cost; return",
        "    for v, t in adj[u]:",
        "        if v not in seen:",
        "            dfs(v, time + t, cost + fee[v], seen + {v})",
        "return -1 if best == infinity else best",
      ],
      code: `def min_cost(max_time, edges, passing_fees):
    n = len(passing_fees)
    adj = [[] for _ in range(n)]
    for u, v, t in edges:
        adj[u].append((v, t))
        adj[v].append((u, t))
    best = float("inf")

    def dfs(u, time, cost, seen):
        nonlocal best
        if time > max_time or cost >= best:
            return
        if u == n - 1:
            best = cost
            return
        for v, t in adj[u]:
            if v not in seen:
                seen.add(v)
                dfs(v, time + t, cost + passing_fees[v], seen)
                seen.remove(v)

    dfs(0, 0, passing_fees[0], {0})
    return -1 if best == float("inf") else best`,
      steps: [
        {
          title: "Build the road map",
          body:
            "Every road is usable in both directions, so each edge `[u, v, t]` is appended to both `adj[u]` and `adj[v]`.\n\nThe canonical example has six roads and six cities.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "adj · city → (neighbour, time)",
              entries: [
                { key: "0", value: "→ 1 (10) · 3 (1)" },
                { key: "1", value: "→ 0 (10) · 2 (10)" },
                { key: "2", value: "→ 1 (10) · 5 (10)" },
                { key: "3", value: "→ 0 (1) · 4 (10)" },
                { key: "4", value: "→ 3 (10) · 5 (10)" },
                { key: "5", value: "→ 2 (10) · 4 (10)" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "maxTime", value: "30" },
                { name: "passingFees", value: "[5, 1, 2, 20, 20, 3]" },
              ],
            },
          ],
        },
        {
          title: "Start at city 0",
          body:
            "`dfs(0, 0, 5, {0})`: we stand in city 0 at time 0, already having paid its fee of 5. `best` is still infinity.\n\n`seen` prevents driving in circles - with positive fees a repeated city can never help.",
          pseudoLine: 3,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: CITIES,
              states: { 0: "active" },
              pointers: [{ name: "at", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "time", value: "0" },
                { name: "cost", value: "5" },
                { name: "best", value: "∞" },
                { name: "seen", value: "{0}" },
              ],
            },
          ],
        },
        {
          title: "Drive 0 → 1: 0 + 10 = 10",
          body:
            "The first road out of 0 leads to city 1 and takes 10. Time becomes `0 + 10 = 10`, and the fee of city 1 is added: `5 + 1 = 6`.\n\n10 is far below `maxTime = 30`, so the call goes through.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: CITIES,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "at", index: 1 }],
            },
            {
              kind: "calc",
              label: "time",
              left: "0",
              op: "+",
              right: "10",
              result: "10",
              verdictText: "10 ≤ maxTime 30",
            },
            { kind: "calc", label: "cost", left: "5", op: "+", right: "1", result: "6" },
          ],
        },
        {
          title: "Drive 1 → 2: 10 + 10 = 20",
          body:
            "From city 1 the only unseen neighbour is city 2. Time `10 + 10 = 20`, cost `6 + 2 = 8`.\n\nStill within the budget, so the search keeps going deeper.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: CITIES,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "at", index: 2 }],
            },
            {
              kind: "calc",
              label: "time",
              left: "10",
              op: "+",
              right: "10",
              result: "20",
              verdictText: "20 ≤ maxTime 30",
            },
            { kind: "calc", label: "cost", left: "6", op: "+", right: "2", result: "8" },
          ],
        },
        {
          title: "Reach city 5: time 30, cost 11",
          body:
            "From city 2 the road to 5 takes another 10: `20 + 10 = 30`, exactly `maxTime`, so it is allowed. Cost `8 + 3 = 11`.\n\nCity 5 is the destination, so `best = 11` - and this whole branch unwinds.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: CITIES,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "muted", 4: "muted", 5: "found" },
              pointers: [{ name: "at", index: 5 }],
            },
            {
              kind: "calc",
              label: "time",
              left: "20",
              op: "+",
              right: "10",
              result: "30",
              verdictText: "30 ≤ maxTime 30 - just in time",
            },
            { kind: "calc", label: "cost", left: "8", op: "+", right: "3", result: "11" },
            { kind: "vars", items: [{ name: "best", value: "11", state: "found" }] },
          ],
        },
        {
          title: "Backtrack and try 0 → 3",
          body:
            "After the first route finishes, the recursion returns to city 0 and takes the other road: to city 3, time `0 + 1 = 1`, cost `5 + 20 = 25`.\n\nThis route is still cheap in time - but expensive in fees.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: CITIES,
              states: { 0: "active", 1: "muted", 2: "muted", 3: "active", 5: "muted" },
              pointers: [{ name: "at", index: 3 }],
            },
            { kind: "calc", label: "time", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "cost", left: "5", op: "+", right: "20", result: "25" },
            { kind: "vars", items: [{ name: "best", value: "11" }] },
          ],
        },
        {
          title: "Drive 3 → 4: 1 + 10 = 11",
          body:
            "City 4 is reached at time `1 + 10 = 11` with cost `25 + 20 = 45`.\n\nBefore entering, remember that `best` is already 11.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: CITIES,
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "at", index: 4 }],
            },
            { kind: "calc", label: "time", left: "1", op: "+", right: "10", result: "11" },
            { kind: "calc", label: "cost", left: "25", op: "+", right: "20", result: "45" },
          ],
        },
        {
          title: "45 ≥ best 11 → prune",
          body:
            "The first check in `dfs` sees `cost >= best` and returns immediately: any road out of city 4 would only add more fees, so this branch cannot beat 11.\n\nA tougher `maxTime` would make this pruning the difference between fast and hopeless.",
          pseudoLine: 4,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why giving up is safe",
            text: "Fees are positive, so extending a route never makes it cheaper. Once a branch costs at least the best complete route, it can be abandoned.",
          },
          visual: [
            {
              kind: "calc",
              left: "45",
              op: "−",
              right: "11",
              result: "34",
              verdict: "too-big",
              verdictText: "45 ≥ best 11 → return",
            },
          ],
        },
        {
          title: "Answer: 11",
          body:
            "All routes have been tried (or pruned) and the cheapest one that arrives in time costs 11, via `0 → 1 → 2 → 5`.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "11",
              sub: "0 → 1 → 2 → 5 · time 30 · fee 11",
            },
          ],
        },
      ],
    },
    {
      id: "time-layers",
      name: "Time-layer DP",
      tagline: "dp[t][v] = cheapest way to be in city v at exactly time t - fill the layers in increasing time.",
      time: "O(maxTime · (n + m))",
      space: "O(maxTime · n)",
      pseudocode: [
        "adj = adjacency list of (neighbour, time)",
        "dp[t][v] = min cost to be at city v exactly at time t",
        "dp[0][0] = fee[0], everything else infinity",
        "for t from 0 to maxTime:",
        "    for v where dp[t][v] < infinity:",
        "        for u, w in adj[v]:",
        "            if t + w <= maxTime:",
        "                dp[t + w][u] = min(dp[t + w][u], dp[t][v] + fee[u])",
        "answer = min(dp[t][destination] for t in 0..maxTime)",
        "return -1 if answer is infinity else answer",
      ],
      code: `def min_cost(max_time, edges, passing_fees):
    n = len(passing_fees)
    adj = [[] for _ in range(n)]
    for u, v, t in edges:
        adj[u].append((v, t))
        adj[v].append((u, t))
    INF = float("inf")
    dp = [[INF] * n for _ in range(max_time + 1)]
    dp[0][0] = passing_fees[0]
    for t in range(max_time + 1):
        for v in range(n):
            if dp[t][v] == INF:
                continue
            for u, w in adj[v]:
                if t + w <= max_time:
                    dp[t + w][u] = min(dp[t + w][u],
                                      dp[t][v] + passing_fees[u])
    answer = min(dp[t][n - 1] for t in range(max_time + 1))
    return -1 if answer == INF else answer`,
      steps: [
        {
          title: "Lay out the time layers",
          body:
            "Rows are seconds `t = 0 … maxTime`, columns are cities. `dp[t][v]` answers: what is the cheapest way to stand in city `v` after exactly `t` time?\n\nOnly `dp[0][0] = 5` is known - the start, with city 0's fee paid.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "dp[time][city]",
              rows: [DP_HEADER, DP_T0],
              states: { "1,1": "active" },
              caption: "one row per second · one column per city · only layers in play are shown",
            },
            {
              kind: "vars",
              items: [
                { name: "maxTime", value: "30" },
                { name: "start", value: "city 0, time 0, fee 5" },
              ],
            },
          ],
        },
        {
          title: "t = 0 → city 1: time 10, cost 6",
          body:
            "From `dp[0][0] = 5` take the road to city 1. Arrival time `0 + 10 = 10` is within 30, so the layer `t = 10` gets `5 + 1 = 6`.\n\nThat is the first entry of a new row.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              rows: [DP_HEADER, DP_T0, DP_T10],
              states: { "1,1": "active", "2,2": "found" },
            },
            { kind: "calc", label: "time", left: "0", op: "+", right: "10", result: "10" },
            { kind: "calc", label: "cost", left: "5", op: "+", right: "1", result: "6" },
          ],
        },
        {
          title: "t = 0 → city 3: time 1, cost 25",
          body:
            "The other road out of 0 is short: `0 + 1 = 1` and `5 + 20 = 25`. So `dp[1][3] = 25`.\n\nTwo seconds of driving, but 20 extra fee.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              rows: [DP_HEADER, DP_T0, DP_T1, DP_T10],
              states: { "1,1": "active", "2,4": "found" },
            },
            { kind: "calc", label: "time", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "cost", left: "5", op: "+", right: "20", result: "25" },
          ],
        },
        {
          title: "t = 1 → city 4: time 11, cost 45",
          body:
            "Layer `t = 1` is processed next. City 3 has an unseen road to city 4: `1 + 10 = 11`, cost `25 + 20 = 45`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              rows: [DP_HEADER, DP_T0, DP_T1, DP_T10, DP_T11],
              states: { "2,4": "active", "4,5": "found" },
            },
            { kind: "calc", label: "time", left: "1", op: "+", right: "10", result: "11" },
            { kind: "calc", label: "cost", left: "25", op: "+", right: "20", result: "45" },
          ],
        },
        {
          title: "t = 1 → city 0: time 2, cost 30",
          body:
            "The road back to city 0 is allowed too: `1 + 1 = 2` and `25 + 5 = 30`. The DP happily stores it.\n\nUnlike DFS, nothing forbids revisiting a city - the time dimension makes every state unique, and bad states simply never win.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              rows: [DP_HEADER, DP_T0, DP_T1, DP_T2, DP_T10, DP_T11],
              states: { "2,4": "active", "3,1": "found" },
              caption: "dp[2][0] = 30 - a loop that costs more than it can ever give back",
            },
            { kind: "calc", label: "time", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "cost", left: "25", op: "+", right: "5", result: "30" },
          ],
        },
        {
          title: "t = 10 → city 2: time 20, cost 8",
          body:
            "Layer `t = 10` holds the cheap state `dp[10][1] = 6`. Its road to city 2 arrives at `10 + 10 = 20` with cost `6 + 2 = 8`.\n\nThis is the promising route: only 8 spent so far.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              rows: [DP_HEADER, DP_T0, DP_T1, DP_T2, DP_T10, DP_T11, DP_T20],
              states: { "4,2": "active", "6,3": "found" },
            },
            { kind: "calc", label: "time", left: "10", op: "+", right: "10", result: "20" },
            { kind: "calc", label: "cost", left: "6", op: "+", right: "2", result: "8" },
          ],
        },
        {
          title: "t = 11 → city 5: time 21, cost 48",
          body:
            "The expensive detour also reaches the destination: from `dp[11][4] = 45`, city 5 is `11 + 10 = 21` away and costs `45 + 3 = 48`.\n\nSo city 5 already has a candidate - an expensive one.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              rows: [DP_HEADER, DP_T0, DP_T1, DP_T2, DP_T10, DP_T11, DP_T20, DP_T21],
              states: { "5,5": "active", "7,6": "found" },
            },
            { kind: "calc", label: "time", left: "11", op: "+", right: "10", result: "21" },
            { kind: "calc", label: "cost", left: "45", op: "+", right: "3", result: "48" },
          ],
        },
        {
          title: "t = 20 → city 5: time 30, cost 11",
          body:
            "From `dp[20][2] = 8` the last road takes 10: `20 + 10 = 30` - exactly the limit, so the check `t + w <= maxTime` passes. Cost `8 + 3 = 11`.\n\nCity 5 now has two entries: 48 at t = 21 and 11 at t = 30.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              rows: [DP_HEADER, DP_T0, DP_T1, DP_T2, DP_T10, DP_T11, DP_T20, DP_T21, DP_T30],
              states: { "6,3": "active", "8,6": "found", "7,6": "muted" },
            },
            {
              kind: "calc",
              label: "time",
              left: "20",
              op: "+",
              right: "10",
              result: "30",
              verdictText: "30 ≤ maxTime 30",
            },
            { kind: "calc", label: "cost", left: "8", op: "+", right: "3", result: "11" },
          ],
        },
        {
          title: "Answer: the best destination entry",
          body:
            "Every layer is filled, so take the minimum over `dp[t][5]`: `min(48, 11) = 11`.\n\nThe DP never prunes, which is why it is simple and safe - and why the whole table, not just one path, is the answer.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              rows: [DP_HEADER, DP_T0, DP_T1, DP_T2, DP_T10, DP_T11, DP_T20, DP_T21, DP_T30],
              states: { "8,6": "found", "7,6": "muted" },
              caption: "the destination column is 6 - the smallest entry in it is 11",
            },
            {
              kind: "answer",
              label: "return",
              value: "11",
              sub: "min over every arrival time ≤ 30",
            },
          ],
        },
      ],
    },
    {
      id: "dijkstra-cost",
      name: "Dijkstra on (cost, time)",
      tagline: "Pop states cheapest-first; a state is only worth pushing if it reaches its city faster than any earlier one.",
      time: "O(m log n)",
      space: "O(n + m)",
      pseudocode: [
        "best[v] = infinity, best[0] = 0      # least time seen at v",
        "heap = [(fee[0], 0, 0)]              # (cost, city, time)",
        "while heap:",
        "    cost, u, time = pop the cheapest entry",
        "    if time > maxTime: continue",
        "    if u == destination: return cost",
        "    for v, w in adj[u]:",
        "        if time + w < best[v]:",
        "            best[v] = time + w",
        "            push (cost + fee[v], v, time + w)",
        "return -1",
      ],
      code: `import heapq

def min_cost(max_time, edges, passing_fees):
    n = len(passing_fees)
    adj = [[] for _ in range(n)]
    for u, v, t in edges:
        adj[u].append((v, t))
        adj[v].append((u, t))
    best = [float("inf")] * n
    best[0] = 0
    heap = [(passing_fees[0], 0, 0)]   # (cost, city, time)
    while heap:
        cost, u, time = heapq.heappop(heap)
        if time > max_time:
            continue
        if u == n - 1:
            return cost
        for v, w in adj[u]:
            if time + w < best[v]:
                best[v] = time + w
                heapq.heappush(heap, (cost + passing_fees[v], v, time + w))
    return -1`,
      steps: [
        {
          title: "Seed the heap with city 0",
          body:
            "The heap is ordered by **cost**, so the first destination that pops out is automatically the cheapest reachable one.\n\n`best` stores the smallest time each city was ever reached with - a city reached slower than before is a wasted state.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "min-heap (cost, city, time)",
              values: ["(5, 0, 0)"],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "best time per city",
              values: [0, "∞", "∞", "∞", "∞", "∞"],
              indexLabels: CITIES,
            },
            {
              kind: "vars",
              items: [
                { name: "maxTime", value: "30" },
                { name: "fees", value: "[5, 1, 2, 20, 20, 3]" },
              ],
            },
          ],
        },
        {
          title: "Pop (5, 0, 0) and look at its roads",
          body:
            "The cheapest state is the start itself: cost 5, city 0, time 0. It is not the destination, so we relax both roads leaving city 0.\n\nRelaxing means: compute the arrival time, and push the road only if it improves `best`.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "min-heap",
              values: ["(5, 0, 0)"],
              states: { 0: "out" },
              caption: "popped",
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "5" },
                { name: "u", value: "0" },
                { name: "time", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Road 0 → 1: 0 + 10 = 10 < ∞",
          body:
            "Arrival time `0 + 10 = 10` beats `best[1] = ∞`, so record `best[1] = 10` and push the state with the new cost `5 + 1 = 6`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "best time per city",
              values: [0, 10, "∞", "∞", "∞", "∞"],
              indexLabels: CITIES,
              states: { 1: "found" },
            },
            {
              kind: "calc",
              label: "time",
              left: "0",
              op: "+",
              right: "10",
              result: "10",
              verdictText: "10 < ∞ → push",
            },
            { kind: "calc", label: "cost", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "array",
              label: "min-heap",
              values: ["(6, 1, 10)"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Road 0 → 3: 0 + 1 = 1 < ∞",
          body:
            "The second road is faster but pricier: `best[3] = 1`, and the heap gains `(5 + 20, 3, 1) = (25, 3, 1)`. Two states are waiting now.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "best time per city",
              values: [0, 10, "∞", 1, "∞", "∞"],
              indexLabels: CITIES,
              states: { 3: "found" },
            },
            {
              kind: "calc",
              label: "time",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "1 < ∞ → push",
            },
            { kind: "calc", label: "cost", left: "5", op: "+", right: "20", result: "25" },
            {
              kind: "array",
              label: "min-heap",
              values: ["(6, 1, 10)", "(25, 3, 1)"],
              states: { 0: "active", 1: "compare" },
            },
          ],
        },
        {
          title: "Pop the cheapest: (6, 1, 10)",
          body:
            "Cost 6 beats cost 25, even though the other state is much earlier in time. The heap decides by cost - that is the whole point.\n\nNow relax the roads out of city 1.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "min-heap",
              values: ["(25, 3, 1)"],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "6" },
                { name: "u", value: "1" },
                { name: "time", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Road 1 → 0: 10 + 10 = 20 ≥ best[0] = 0",
          body:
            "Driving back to city 0 would take 20 time, but city 0 was already reached at time 0. The condition `time + w < best[v]` is false, so nothing is pushed.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "best time per city",
              values: [0, 10, "∞", 1, "∞", "∞"],
              indexLabels: CITIES,
              states: { 0: "out" },
            },
            {
              kind: "calc",
              left: "10",
              op: "+",
              right: "10",
              result: "20",
              verdict: "too-big",
              verdictText: "20 ≥ best[0] = 0 → skip",
            },
          ],
        },
        {
          title: "Road 1 → 2: 10 + 10 = 20 < ∞",
          body:
            "The road to city 2 is new: `best[2] = 20` and the heap receives `(6 + 2, 2, 20) = (8, 2, 20)`.\n\nIt is now the cheapest waiting state.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "best time per city",
              values: [0, 10, 20, 1, "∞", "∞"],
              indexLabels: CITIES,
              states: { 2: "found" },
            },
            {
              kind: "calc",
              label: "time",
              left: "10",
              op: "+",
              right: "10",
              result: "20",
              verdictText: "20 < ∞ → push",
            },
            { kind: "calc", label: "cost", left: "6", op: "+", right: "2", result: "8" },
            {
              kind: "array",
              label: "min-heap",
              values: ["(8, 2, 20)", "(25, 3, 1)"],
              states: { 0: "active", 1: "compare" },
            },
          ],
        },
        {
          title: "Pop (8, 2, 20) → road 2 → 5: 20 + 10 = 30",
          body:
            "30 is not greater than `maxTime`, so city 5 is entered: `best[5] = 30` and the heap gets `(8 + 3, 5, 30) = (11, 5, 30)`.\n\nThe other road out of 2 goes back to 1 at time 30 ≥ `best[1] = 10`, so it is skipped.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "best time per city",
              values: [0, 10, 20, 1, "∞", 30],
              indexLabels: CITIES,
              states: { 5: "found" },
            },
            {
              kind: "calc",
              label: "time",
              left: "20",
              op: "+",
              right: "10",
              result: "30",
              verdictText: "30 ≤ maxTime → push",
            },
            { kind: "calc", label: "cost", left: "8", op: "+", right: "3", result: "11" },
            {
              kind: "array",
              label: "min-heap",
              values: ["(11, 5, 30)", "(25, 3, 1)"],
              states: { 0: "active", 1: "compare" },
            },
          ],
        },
        {
          title: "Pop (11, 5, 30): destination → return 11",
          body:
            "City 5 is the destination, so the first time it pops is final: every other heap entry has cost ≥ 11 (the remaining one costs 25), so no cheaper route can exist.\n\nReturn 11 - matching the 0 → 1 → 2 → 5 route.",
          pseudoLine: 6,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Why a time array is enough",
            text: "States are popped cheapest-first. If a city is reached with no less time at no more cost, the new state can never lead to a better answer - that is why one best time per city suffices.",
          },
          visual: [
            {
              kind: "array",
              label: "min-heap",
              values: ["(11, 5, 30)", "(25, 3, 1)"],
              states: { 0: "found", 1: "muted" },
              caption: "11 is the smallest cost left",
            },
            {
              kind: "answer",
              label: "return",
              value: "11",
              sub: "cheapest arrival within maxTime",
            },
          ],
        },
      ],
    },
  ],
};
