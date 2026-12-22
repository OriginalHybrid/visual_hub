import type { Lesson } from "../../lib/types";

const NODES = [0, 1, 2, 3, 4, 5, 6];

export const numberOfWaysToArriveAtDestination: Lesson = {
  question: 1976,
  statement:
    "You are in a city with `n` intersections numbered `0` to `n - 1`, joined by bidirectional roads where `roads[i] = [u, v, time]`. Return the number of ways to travel from intersection `0` to intersection `n - 1` in the shortest possible time, modulo `10^9 + 7`.",
  example: {
    input:
      "n = 7, roads = [[0,6,7],[0,1,2],[1,2,3],[1,3,3],[6,3,3],[3,5,1],[6,5,1],[2,5,1],[0,4,5],[4,6,2]]",
    output: "4",
    explanation:
      "The shortest time is 7, reached by 0→6, 0→4→6, 0→1→2→5→6 and 0→1→3→5→6.",
  },
  tags: ["Graph", "Shortest Path", "Heap (Priority Queue)", "Dynamic Programming"],
  approaches: [
    {
      id: "dfs-enumerate",
      name: "Enumerate every path",
      tagline: "Walk every simple route from 0 to n-1, keeping the best time and a count of ties.",
      time: "Exponential - O(n!) worst case",
      space: "O(n + m)",
      pseudocode: [
        "adj = roads as a neighbour list",
        "best, ways = infinity, 0",
        "dfs(0, time=0, seen={0})",
        "    if time > best: return",
        "    if u == n-1:",
        "        if time < best: best, ways = time, 1",
        "        elif time == best: ways += 1",
        "        return",
        "    for v, w in adj[u]:",
        "        if v not in seen:",
        "            dfs(v, time + w, seen + {v})",
        "return ways % MOD",
      ],
      code: `def count_paths(n, roads):
    adj = [[] for _ in range(n)]
    for u, v, w in roads:
        adj[u].append((v, w))
        adj[v].append((u, w))
    best, ways = float("inf"), 0

    def dfs(u, time, seen):
        nonlocal best, ways
        if time > best:
            return
        if u == n - 1:
            if time < best:
                best, ways = time, 1
            elif time == best:
                ways += 1
            return
        for v, w in adj[u]:
            if v not in seen:
                dfs(v, time + w, seen | {v})

    dfs(0, 0, {0})
    return ways % (10**9 + 7)`,
      steps: [
        {
          title: "Build the road map",
          body:
            "Roads are bidirectional, so each `[u, v, time]` is stored twice - once under `u`, once under `v`.\n\nThe plan: walk from 0 to 6, keep the smallest time seen so far in `best`, and count how many routes reach it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "adj · intersection → (neighbour, time)",
              entries: [
                { key: "0", value: "6 (7) · 1 (2) · 4 (5)" },
                { key: "1", value: "0 (2) · 2 (3) · 3 (3)" },
                { key: "2", value: "1 (3) · 5 (1)" },
                { key: "3", value: "1 (3) · 6 (3) · 5 (1)" },
                { key: "4", value: "0 (5) · 6 (2)" },
                { key: "5", value: "3 (1) · 6 (1) · 2 (1)" },
                { key: "6", value: "0 (7) · 3 (3) · 5 (1) · 4 (2)" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "target", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Start the walk at 0",
          body:
            "`dfs(0, 0, {0})` - at intersection 0 after 0 minutes, with 0 in `seen` so the walk never steps back onto its own route.\n\n`best` is still infinity, so the first complete route will set a record.",
          pseudoLine: 3,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "intersections",
              values: NODES,
              states: { 0: "active" },
              pointers: [{ name: "at", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "time", value: "0" },
                { name: "seen", value: "{0}" },
                { name: "best", value: "∞" },
                { name: "ways", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First route: 0 → 6 = 7",
          body:
            "The first road leads straight to the destination: `0 + 7 = 7`.\n\n`7 < ∞`, so this becomes the record: `best = 7`, `ways = 1`. Every later route is now measured against 7.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "route",
              values: [0, 6],
              indexLabels: ["t=0", "t=7"],
              states: { 0: "visited", 1: "found" },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "7",
              result: "7",
              verdict: "match",
              verdictText: "first complete route → best = 7",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "7", state: "new" },
                { name: "ways", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second route: 0 → 4 → 6",
          body:
            "Back at 0, the road to 4 costs `0 + 5 = 5`, and from 4 to 6 costs `5 + 2 = 7`.\n\nThe total equals `best`, so it is not better - but it is another shortest route: `ways` becomes 2.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "route",
              values: [0, 4, 6],
              indexLabels: ["t=0", "t=5", "t=7"],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            { kind: "calc", label: "to 4", left: "0", op: "+", right: "5", result: "5" },
            {
              kind: "calc",
              label: "to 6",
              left: "5",
              op: "+",
              right: "2",
              result: "7",
              verdict: "match",
              verdictText: "equals best 7 → ways = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "7" },
                { name: "ways", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Third route: 0 → 1 → 2 → 5 → 6",
          body:
            "A longer detour: `0 + 2 = 2`, `2 + 3 = 5`, `5 + 1 = 6`, and finally `6 + 1 = 7`. The arrival time at each stop sits under its cell.\n\nAnother tie with 7 - `ways = 3`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "route",
              values: [0, 1, 2, 5, 6],
              indexLabels: ["t=0", "t=2", "t=5", "t=6", "t=7"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
            },
            {
              kind: "calc",
              label: "last road",
              left: "6",
              op: "+",
              right: "1",
              result: "7",
              verdict: "match",
              verdictText: "equals best 7 → ways = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "7" },
                { name: "ways", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Fourth route: 0 → 1 → 3 → 5 → 6",
          body:
            "The other branch after 1: `2 + 3 = 5` to 3, `5 + 1 = 6` to 5, `6 + 1 = 7` to 6.\n\nA fourth route of time 7 - `ways = 4`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "route",
              values: [0, 1, 3, 5, 6],
              indexLabels: ["t=0", "t=2", "t=5", "t=6", "t=7"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
            },
            {
              kind: "calc",
              label: "last road",
              left: "6",
              op: "+",
              right: "1",
              result: "7",
              verdict: "match",
              verdictText: "tie again → ways = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "7" },
                { name: "ways", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Prune anything slower than 7",
          body:
            "The search only continues while a route can still beat `best`. From the partial route ending at 3 with time 7, the road to 6 costs 3: `7 + 3 = 10`.\n\n`10 > best 7`, so the recursive call returns immediately - extending a route that is already too slow can never win.",
          pseudoLine: 4,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why pruning is safe",
            text: "Times are positive, so a route only grows as it continues. Once it passes the best complete route, no extension can come back under it.",
          },
          visual: [
            {
              kind: "array",
              label: "partial route",
              values: [0, 1, 2, 5, 3],
              indexLabels: ["t=0", "t=2", "t=5", "t=6", "t=7"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "calc",
              label: "3 → 6",
              left: "7",
              op: "+",
              right: "3",
              result: "10",
              verdict: "too-big",
              verdictText: "10 > best 7 → return",
            },
            {
              kind: "vars",
              items: [{ name: "best", value: "7" }],
            },
          ],
        },
        {
          title: "Answer: 4",
          body:
            "Every route was explored or pruned, and exactly four routes reach intersection 6 in the shortest time 7.\n\nCorrect, but the branching is exponential - the next two approaches replace the walk with distances.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "four routes of time 7 · exponential search",
            },
          ],
        },
      ],
    },
    {
      id: "dist-then-count",
      name: "Shortest-path DAG",
      tagline: "Find every shortest distance first, then count ways in increasing-distance order.",
      time: "O((n + m) log n)",
      space: "O(n + m)",
      pseudocode: [
        "adj = roads as a neighbour list",
        "dist = [infinity] * n; dist[0] = 0",
        "heap = [(0, 0)]",
        "while heap:                    # plain Dijkstra - distances only",
        "    d, u = pop smallest",
        "    if d > dist[u]: continue",
        "    for v, w in adj[u]:",
        "        if d + w < dist[v]:",
        "            dist[v] = d + w",
        "            push (dist[v], v)",
        "ways = [0] * n; ways[0] = 1",
        "for u in nodes sorted by dist:",
        "    for v, w in adj[u]:",
        "        if dist[u] + w == dist[v]: ways[v] += ways[u]",
        "return ways[n-1] % MOD",
      ],
      code: `import heapq

def count_paths(n, roads):
    adj = [[] for _ in range(n)]
    for u, v, w in roads:
        adj[u].append((v, w))
        adj[v].append((u, w))
    dist, heap = [float("inf")] * n, [(0, 0)]
    dist[0] = 0
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    ways = [0] * n
    ways[0] = 1
    for u in sorted(range(n), key=lambda x: dist[x]):
        for v, w in adj[u]:
            if dist[u] + w == dist[v]:
                ways[v] = (ways[v] + ways[u]) % (10**9 + 7)
    return ways[n - 1]`,
      steps: [
        {
          title: "Seed Dijkstra with the source",
          body:
            "Split the problem in two. First a plain Dijkstra finds the shortest time `dist[v]` for every intersection - no counting yet.\n\nThe heap starts with the source at distance 0.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "adj · intersection → (neighbour, time)",
              entries: [
                { key: "0", value: "6 (7) · 1 (2) · 4 (5)" },
                { key: "1", value: "0 (2) · 2 (3) · 3 (3)" },
                { key: "2", value: "1 (3) · 5 (1)" },
                { key: "3", value: "1 (3) · 6 (3) · 5 (1)" },
                { key: "4", value: "0 (5) · 6 (2)" },
                { key: "5", value: "3 (1) · 6 (1) · 2 (1)" },
                { key: "6", value: "0 (7) · 3 (3) · 5 (1) · 4 (2)" },
              ],
            },
            {
              kind: "array",
              label: "dist · shortest time per intersection",
              values: [0, "∞", "∞", "∞", "∞", "∞", "∞"],
              indexLabels: NODES,
              states: { 0: "active" },
            },
            { kind: "array", label: "min-heap (dist, node)", values: ["(0, 0)"], states: { 0: "active" } },
          ],
        },
        {
          title: "Pop (0, 0): relax its three roads",
          body:
            "Each road computes an arrival time: `0 + 7 = 7`, `0 + 2 = 2`, `0 + 5 = 5`. All three beat infinity, so `dist` is filled and all three states enter the heap.\n\nNotice what is *not* stored yet: how we got there. Distances only.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 2, "∞", "∞", 5, "∞", 7],
              indexLabels: NODES,
              states: { 1: "found", 4: "found", 6: "found" },
            },
            { kind: "calc", label: "to 6", left: "0", op: "+", right: "7", result: "7" },
            { kind: "calc", label: "to 1", left: "0", op: "+", right: "2", result: "2" },
            { kind: "calc", label: "to 4", left: "0", op: "+", right: "5", result: "5" },
            {
              kind: "array",
              label: "min-heap",
              values: ["(2, 1)", "(5, 4)", "(7, 6)"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Pop (2, 1): relax from intersection 1",
          body:
            "The smallest entry is `(2, 1)`. From 1: `2 + 3 = 5` to 2 and `2 + 3 = 5` to 3. The road back to 0 gives `2 + 2 = 4 > dist[0] = 0`, so it is ignored.\n\nAfter this pop `dist[2] = dist[3] = 5`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 2, 5, 5, 5, "∞", 7],
              indexLabels: NODES,
              states: { 0: "visited", 1: "active", 2: "found", 3: "found" },
            },
            { kind: "calc", label: "to 2", left: "2", op: "+", right: "3", result: "5" },
            { kind: "calc", label: "to 3", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "array",
              label: "min-heap",
              values: ["(5, 2)", "(5, 3)", "(5, 4)", "(7, 6)"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "The remaining pops settle the distances",
          body:
            "The pops `(5, 2)`, `(5, 3)`, `(5, 4)`, `(6, 5)`, `(7, 6)` follow. They set `dist[5] = 6` and confirm `dist[6] = 7`.\n\nDijkstra pops in increasing distance, so a distance is final when it pops - equal candidates found later are simply discarded.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dist · final",
              values: [0, 2, 5, 5, 5, 6, 7],
              indexLabels: NODES,
              states: { 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "calc",
              label: "pop (5, 2) → 5",
              left: "5",
              op: "+",
              right: "1",
              result: "6",
              verdictText: "6 < ∞ → dist[5] = 6",
            },
            {
              kind: "calc",
              label: "pop (5, 3) → 5",
              left: "5",
              op: "+",
              right: "1",
              result: "6",
              verdictText: "6 == 6 → ignored (strict <)",
            },
          ],
        },
        {
          title: "Walk nodes in distance order",
          body:
            "Sort the intersections by distance: `0, 1, 2, 3, 4, 5, 6` (ties in any order). `ways[0] = 1` - one empty route to the start.\n\nWhen a node is processed, every shortest-path predecessor is already processed, because all edge weights are positive.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "processing order (by dist)",
              values: NODES,
              indexLabels: ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th"],
              states: { 0: "active" },
              pointers: [{ name: "process", index: 0 }],
            },
            {
              kind: "array",
              label: "ways",
              values: [1, 0, 0, 0, 0, 0, 0],
              indexLabels: NODES,
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Intersection 5 has two shortest predecessors",
          body:
            "Nodes 1 to 4 each have exactly one matching predecessor (`0 + 2`, `2 + 3`, `2 + 3`, `0 + 5`), so their count is 1.\n\nFor 5 the check `dist[u] + w == dist[5]` succeeds twice: from 2 (`5 + 1 = 6`) and from 3 (`5 + 1 = 6`), so `ways[5] = 1 + 1 = 2`.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 2, 5, 5, 5, 6, 7],
              indexLabels: NODES,
              states: { 2: "active", 3: "active", 5: "compare" },
            },
            {
              kind: "calc",
              label: "from 2",
              left: "5",
              op: "+",
              right: "1",
              result: "6",
              verdict: "match",
              verdictText: "== dist[5] → contribute",
            },
            {
              kind: "calc",
              label: "from 3",
              left: "5",
              op: "+",
              right: "1",
              result: "6",
              verdict: "match",
              verdictText: "== dist[5] → contribute",
            },
            {
              kind: "array",
              label: "ways",
              values: [1, 1, 1, 1, 1, 2, 0],
              indexLabels: NODES,
              states: { 5: "found" },
            },
          ],
        },
        {
          title: "Intersection 6 has three → 4 ways",
          body:
            "For the destination (distance 7) three roads satisfy `dist[u] + w == dist[6]`: from 0 (`0 + 7`), from 4 (`5 + 2`) and from 5 (`6 + 1`).\n\nSo `ways[6] = 1 + 1 + 2 = 4`. Counting is one scan of the edges - that is why splitting Dijkstra and counting was worth it.",
          pseudoLine: 14,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 2, 5, 5, 5, 6, 7],
              indexLabels: NODES,
              states: { 0: "active", 4: "active", 5: "active", 6: "compare" },
            },
            { kind: "calc", label: "from 0", left: "0", op: "+", right: "7", result: "7", verdict: "match" },
            { kind: "calc", label: "from 4", left: "5", op: "+", right: "2", result: "7", verdict: "match" },
            { kind: "calc", label: "from 5", left: "6", op: "+", right: "1", result: "7", verdict: "match" },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "1 + 1 + 2 routes of time 7",
            },
          ],
        },
      ],
    },
    {
      id: "dijkstra-with-counts",
      name: "Dijkstra with path counts",
      tagline: "Carry a ways counter through Dijkstra: a shorter route resets it, an equal route adds to it.",
      time: "O((n + m) log n)",
      space: "O(n + m)",
      pseudocode: [
        "adj = roads as a neighbour list",
        "dist = [infinity] * n; ways = [0] * n",
        "dist[0], ways[0] = 0, 1",
        "heap = [(0, 0)]",
        "while heap:",
        "    d, u = pop smallest",
        "    if d > dist[u]: continue",
        "    if u == n-1: break",
        "    for v, w in adj[u]:",
        "        if d + w < dist[v]:",
        "            dist[v] = d + w",
        "            ways[v] = ways[u]",
        "            push (dist[v], v)",
        "        elif d + w == dist[v]:",
        "            ways[v] = (ways[v] + ways[u]) % MOD",
        "return ways[n-1]",
      ],
      code: `import heapq

def count_paths(n, roads):
    MOD = 10**9 + 7
    adj = [[] for _ in range(n)]
    for u, v, w in roads:
        adj[u].append((v, w))
        adj[v].append((u, w))
    dist, ways = [float("inf")] * n, [0] * n
    dist[0], ways[0] = 0, 1
    heap = [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        if u == n - 1:
            break
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                ways[v] = ways[u]
                heapq.heappush(heap, (dist[v], v))
            elif d + w == dist[v]:
                ways[v] = (ways[v] + ways[u]) % MOD
    return ways[n - 1]`,
      steps: [
        {
          title: "Seed dist and ways together",
          body:
            "Now the count travels with Dijkstra. `dist[0] = 0` and `ways[0] = 1` - there is exactly one way to be at the start without moving.\n\nThe invariant: when a node pops, its distance is final and `ways` already holds the number of shortest routes to it.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "adj · intersection → (neighbour, time)",
              entries: [
                { key: "0", value: "6 (7) · 1 (2) · 4 (5)" },
                { key: "1", value: "0 (2) · 2 (3) · 3 (3)" },
                { key: "2", value: "1 (3) · 5 (1)" },
                { key: "3", value: "1 (3) · 6 (3) · 5 (1)" },
                { key: "4", value: "0 (5) · 6 (2)" },
                { key: "5", value: "3 (1) · 6 (1) · 2 (1)" },
                { key: "6", value: "0 (7) · 3 (3) · 5 (1) · 4 (2)" },
              ],
            },
            {
              kind: "array",
              label: "dist",
              values: [0, "∞", "∞", "∞", "∞", "∞", "∞"],
              indexLabels: NODES,
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "ways",
              values: [1, 0, 0, 0, 0, 0, 0],
              indexLabels: NODES,
              states: { 0: "found" },
            },
            { kind: "array", label: "min-heap (dist, node)", values: ["(0, 0)"], states: { 0: "active" } },
          ],
        },
        {
          title: "Pop (0, 0): three first distances",
          body:
            "Each road computes `d + w`: `0 + 7 = 7`, `0 + 2 = 2`, `0 + 5 = 5`. All beat infinity, so we set each distance, copy the predecessor's count (`ways[v] = ways[0] = 1`) and push the state.\n\nHeap afterwards: `(2, 1), (5, 4), (7, 6)`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 2, "∞", "∞", 5, "∞", 7],
              indexLabels: NODES,
              states: { 1: "found", 4: "found", 6: "found" },
            },
            {
              kind: "array",
              label: "ways",
              values: [1, 1, 0, 0, 1, 0, 1],
              indexLabels: NODES,
              states: { 1: "found", 4: "found", 6: "found" },
            },
            { kind: "calc", label: "to 1", left: "0", op: "+", right: "2", result: "2", verdictText: "2 < ∞ → push" },
            {
              kind: "array",
              label: "min-heap",
              values: ["(2, 1)", "(5, 4)", "(7, 6)"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Pop (2, 1): push 2 and 3",
          body:
            "`(2, 1)` pops. Roads to 2 and 3 both give `2 + 3 = 5 < ∞`: set both distances, copy `ways = 1`, and push `(5, 2)` and `(5, 3)`.\n\nThe road back to 0 gives 4, worse than `dist[0] = 0`, so it is skipped.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 2, 5, 5, 5, "∞", 7],
              indexLabels: NODES,
              states: { 1: "visited", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "ways",
              values: [1, 1, 1, 1, 1, 0, 1],
              indexLabels: NODES,
              states: { 2: "found", 3: "found" },
            },
            { kind: "calc", label: "to 2", left: "2", op: "+", right: "3", result: "5" },
            { kind: "calc", label: "to 3", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "array",
              label: "min-heap",
              values: ["(5, 2)", "(5, 3)", "(5, 4)", "(7, 6)"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Pop (5, 2): first route to 5",
          body:
            "`(5, 2)` pops. The road to 5 gives `5 + 1 = 6 < ∞`, so `dist[5] = 6`, `ways[5] = ways[2] = 1`, and `(6, 5)` joins the heap.\n\nThis is the first time intersection 5 is reached at all.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 2, 5, 5, 5, 6, 7],
              indexLabels: NODES,
              states: { 2: "visited", 5: "found" },
            },
            {
              kind: "array",
              label: "ways",
              values: [1, 1, 1, 1, 1, 1, 1],
              indexLabels: NODES,
              states: { 5: "found" },
            },
            {
              kind: "calc",
              label: "to 5",
              left: "5",
              op: "+",
              right: "1",
              result: "6",
              verdictText: "6 < ∞ → dist[5] = 6, ways[5] = 1",
            },
            {
              kind: "array",
              label: "min-heap",
              values: ["(5, 3)", "(5, 4)", "(6, 5)", "(7, 6)"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Pop (5, 3): a tie adds a route",
          body:
            "`(5, 3)` pops. Its road to 5 also costs `5 + 1 = 6` - and `dist[5]` is already 6. This is not a worse route, it is *another* shortest route, so the counts add: `ways[5] = 1 + 1 = 2`.\n\nThis `elif` is the entire modification to Dijkstra.",
          pseudoLine: 15,
          codeLine: 24,
          note: {
            kind: "tip",
            title: "The invariant again",
            text: "Every predecessor with a smaller distance pops before 5, so by the time (6, 5) pops, all shortest routes into 5 have already contributed.",
          },
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 2, 5, 5, 5, 6, 7],
              indexLabels: NODES,
              states: { 3: "active", 5: "compare" },
            },
            {
              kind: "array",
              label: "ways",
              values: [1, 1, 1, 1, 1, 2, 1],
              indexLabels: NODES,
              states: { 5: "found" },
            },
            {
              kind: "calc",
              label: "to 5",
              left: "5",
              op: "+",
              right: "1",
              result: "6",
              verdict: "match",
              verdictText: "6 == dist[5] → ways[5] = 1 + 1 = 2",
            },
            {
              kind: "array",
              label: "min-heap",
              values: ["(5, 4)", "(6, 5)", "(7, 6)"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Pop (5, 4): another route to 6",
          body:
            "`(5, 4)` pops. The road to 6 gives `5 + 2 = 7`, exactly the `dist[6] = 7` set earlier from 0. Another tie: `ways[6] = 1 + 1 = 2`.\n\nHeap now: `(6, 5), (7, 6)`.",
          pseudoLine: 15,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 2, 5, 5, 5, 6, 7],
              indexLabels: NODES,
              states: { 4: "active", 6: "compare" },
            },
            {
              kind: "array",
              label: "ways",
              values: [1, 1, 1, 1, 1, 2, 2],
              indexLabels: NODES,
              states: { 6: "found" },
            },
            {
              kind: "calc",
              label: "to 6",
              left: "5",
              op: "+",
              right: "2",
              result: "7",
              verdict: "match",
              verdictText: "7 == dist[6] → ways[6] = 1 + 1 = 2",
            },
            {
              kind: "array",
              label: "min-heap",
              values: ["(6, 5)", "(7, 6)"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Pop (6, 5): 2 routes feed 6",
          body:
            "`(6, 5)` pops. Its road to 6 gives `6 + 1 = 7 == dist[6]`, so `ways[6] = 2 + 2 = 4`.\n\nThe 2 is `ways[5]`: each of the two shortest routes to 5 extends to 6, and the two routes that were already counted for 6 stay.",
          pseudoLine: 15,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "ways",
              values: [1, 1, 1, 1, 1, 2, 4],
              indexLabels: NODES,
              states: { 5: "active", 6: "found" },
            },
            {
              kind: "calc",
              label: "to 6",
              left: "6",
              op: "+",
              right: "1",
              result: "7",
              verdict: "match",
              verdictText: "7 == dist[6] → ways[6] = 2 + 2 = 4",
            },
          ],
        },
        {
          title: "Pop (7, 6): destination → return 4",
          body:
            "`(7, 6)` pops - the destination. Every remaining entry has distance at least 7 and positive weights can only add, so no better route exists.\n\nBreak and return `ways[6] = 4`, matching the four routes of time 7.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "min-heap",
              values: ["(7, 6)"],
              states: { 0: "found" },
              caption: "the target is on top - its count is final",
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "Dijkstra with path counting · O((n + m) log n)",
            },
          ],
        },
      ],
    },
  ],
};
