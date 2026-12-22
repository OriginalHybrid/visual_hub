import type { Lesson } from "../../lib/types";

export const findTheCityWithTheSmallestNumberOfNeighborsAtAThresholdDistance: Lesson = {
  question: 1334,
  statement:
    "There are `n` cities numbered `0` to `n-1`, joined by bidirectional weighted `edges` `[u, v, w]`. For every city, count how many cities are reachable within `distanceThreshold`. Return the city with the smallest count - and if several tie, return the greatest city number.",
  example: {
    input: "n = 4, edges = [[0,1,3],[1,2,1],[1,3,4],[2,3,1]], distanceThreshold = 4",
    output: "3",
    explanation:
      "Within distance 4: city 0 reaches 1 and 2; city 1 reaches 0, 2 and 3; city 2 reaches 0, 1 and 3; city 3 reaches 1 and 2. Cities 0 and 3 tie with 2 neighbors, so the greater index wins: 3.",
  },
  tags: ["Graph", "Shortest Path", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "bellman-ford-per-source",
      name: "Bellman-Ford from every city",
      tagline: "The most literal shortest path: sweep every road n-1 times per source, then count.",
      time: "O(n² · E)",
      space: "O(n)",
      pseudocode: [
        "best_city, best_count = 0, n + 1",
        "for s in range(n):",
        "    dist = [INF] * n",
        "    dist[s] = 0",
        "    for _ in range(n - 1):",
        "        for u, v, w in edges:",
        "            dist[v] = min(dist[v], dist[u] + w)",
        "            dist[u] = min(dist[u], dist[v] + w)",
        "    count = sum(d <= threshold for d in dist)",
        "    if count <= best_count:",
        "        best_city, best_count = s, count",
        "return best_city",
      ],
      code: `def find_the_city(n, edges, threshold):
    INF = float("inf")
    best_city, best_count = 0, n + 1
    for s in range(n):
        dist = [INF] * n
        dist[s] = 0
        for _ in range(n - 1):
            for u, v, w in edges:
                dist[v] = min(dist[v], dist[u] + w)
                dist[u] = min(dist[u], dist[v] + w)
        count = sum(d <= threshold for d in dist)
        if count <= best_count:
            best_city, best_count = s, count
    return best_city`,
      steps: [
        {
          title: "Source city 0, everything ∞",
          body:
            "Bellman-Ford answers \u201chow far is everything from `s`?\u201d without a heap: set `dist[s] = 0`, every other city to infinity, then relax every road over and over.\n\nWith `n = 4` cities, `n - 1 = 3` sweeps are enough to settle all shortest paths.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dist from city 0",
              values: [0, "∞", "∞", "∞"],
              states: { 0: "found" },
              pointers: [{ name: "s", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "threshold", value: "4" },
                { name: "sweeps", value: "n - 1 = 3" },
                { name: "best", value: "(city 0, count 5)" },
              ],
            },
          ],
        },
        {
          title: "Road 0-1: 0 + 3 = 3",
          body:
            "A sweep visits each road and tries both directions. For road `(0, 1, 3)`: `dist[0] + 3 = 0 + 3 = 3`, which beats `dist[1] = ∞`.\n\nSo `dist[1]` becomes 3 - the first real distance in the table.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                ["u", "v", "w"],
                [0, 1, 3],
                [1, 2, 1],
                [1, 3, 4],
                [2, 3, 1],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
              caption: "the road being relaxed",
            },
            { kind: "calc", label: "dist[0] + w", left: "0", op: "+", right: "3", result: "3", verdict: "match", verdictText: "3 < ∞ → dist[1] = 3" },
            {
              kind: "array",
              label: "dist",
              values: [0, 3, "∞", "∞"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Road 1-2: 3 + 1 = 4",
          body:
            "Next road `(1, 2, 1)`. `dist[1]` is already 3, so the candidate is `3 + 1 = 4`, better than infinity.\n\n`dist[2]` becomes 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                ["u", "v", "w"],
                [0, 1, 3],
                [1, 2, 1],
                [1, 3, 4],
                [2, 3, 1],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
            },
            { kind: "calc", label: "dist[1] + w", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "4 < ∞ → dist[2] = 4" },
            {
              kind: "array",
              label: "dist",
              values: [0, 3, 4, "∞"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Road 1-3: 3 + 4 = 7",
          body:
            "Road `(1, 3, 4)` proposes `3 + 4 = 7` for city 3, which is still better than infinity.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                ["u", "v", "w"],
                [0, 1, 3],
                [1, 2, 1],
                [1, 3, 4],
                [2, 3, 1],
              ],
              states: { "3,0": "active", "3,1": "active", "3,2": "active" },
            },
            { kind: "calc", label: "dist[1] + w", left: "3", op: "+", right: "4", result: "7", verdict: "match", verdictText: "7 < ∞ → dist[3] = 7" },
            {
              kind: "array",
              label: "dist",
              values: [0, 3, 4, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Road 2-3: 4 + 1 = 5 beats 7",
          body:
            "The last road `(2, 3, 1)` proposes `dist[2] + 1 = 4 + 1 = 5`. That is smaller than the 7 stored for city 3, so it replaces it.\n\nOrder mattered here: 7 was found first, then improved. That is exactly why one sweep is not enough in general.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                ["u", "v", "w"],
                [0, 1, 3],
                [1, 2, 1],
                [1, 3, 4],
                [2, 3, 1],
              ],
              states: { "4,0": "active", "4,1": "active", "4,2": "active" },
            },
            { kind: "calc", label: "dist[2] + w", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "5 < 7 → dist[3] = 5" },
            {
              kind: "array",
              label: "dist",
              values: [0, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Second sweep: nothing changes",
          body:
            "Repeat the whole edge list. Every candidate is now worse or equal - road `(1, 2, 1)` proposes `3 + 1 = 4`, exactly what is stored.\n\nA sweep with zero changes means all distances are final, so the remaining passes can be skipped.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "sweep", value: "2" },
                { name: "changes", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Count cities within 4",
          body:
            "The threshold turns distances into a count: `0, 3, 4` are within 4, but `5` is not. City 0 therefore has 3 \u201cclose\u201d cities - 2 neighbors plus the city itself.\n\nCounting itself is harmless: every city gets the same +1, so it never changes who wins.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dist from city 0",
              values: [0, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "calc", label: "city 3", left: "5", op: "≤", right: "4", result: "false", verdict: "too-big", verdictText: "city 3 is not counted" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Repeat for every source",
          body:
            "Running the same procedure from each city gives the counts (self included) `[3, 4, 4, 3]`.\n\nCity 3's count ties city 0's - and `count <= best_count` keeps the later city on a tie, so the best becomes city 3.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "count within 4 (self included)",
              values: [3, 4, 4, 3],
              states: { 0: "found", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "tie", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "best_city", value: "3", state: "found" },
                { name: "best_count", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return city 3",
          body:
            "The loop ends and `best_city = 3` is returned: the fewest reachable cities (2 neighbors), and the greatest index among the tie.\n\nTotal work: n sources × n sweeps × E roads - the reason this is the slow approach.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "2 neighbors within 4 · greatest index on the tie" },
          ],
        },
      ],
    },
    {
      id: "dijkstra-per-source",
      name: "Dijkstra from every city",
      tagline: "Grow the closest-first frontier with a min-heap and stop as soon as the threshold is crossed.",
      time: "O(n · E log n)",
      space: "O(n + E)",
      pseudocode: [
        "graph = adjacency list of edges",
        "best_city, best_count = 0, n + 1",
        "for s in range(n):",
        "    dist = [INF] * n; dist[s] = 0",
        "    heap = [(0, s)]",
        "    while heap:",
        "        d, u = heappop(heap)",
        "        if d > threshold: break",
        "        for v, w in graph[u]:",
        "            if d + w < dist[v]:",
        "                dist[v] = d + w",
        "                heappush(heap, (dist[v], v))",
        "    count = sum(x <= threshold for x in dist)",
        "    if count <= best_count:",
        "        best_city, best_count = s, count",
        "return best_city",
      ],
      code: `import heapq

def find_the_city(n, edges, threshold):
    graph = [[] for _ in range(n)]
    for u, v, w in edges:
        graph[u].append((v, w))
        graph[v].append((u, w))
    best_city, best_count = 0, n + 1
    for s in range(n):
        dist = [float("inf")] * n
        dist[s] = 0
        heap = [(0, s)]
        while heap:
            d, u = heapq.heappop(heap)
            if d > threshold:
                break
            for v, w in graph[u]:
                if d + w < dist[v]:
                    dist[v] = d + w
                    heapq.heappush(heap, (dist[v], v))
        count = sum(x <= threshold for x in dist)
        if count <= best_count:
            best_city, best_count = s, count
    return best_city`,
      steps: [
        {
          title: "Build the adjacency list",
          body:
            "A weighted graph is stored as `graph[u] = [(v, w), ...]`. Each road appears twice - once from each endpoint - because travel is bidirectional.\n\nThe list is built once and reused for every source.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "(1, 3)" },
                { key: "1", value: "(0, 3), (2, 1), (3, 4)", state: "active" },
                { key: "2", value: "(1, 1), (3, 1)" },
                { key: "3", value: "(1, 4), (2, 1)" },
              ],
            },
            { kind: "vars", items: [{ name: "threshold", value: "4" }] },
          ],
        },
        {
          title: "Source 0: dist = [0, ∞, ∞, ∞]",
          body:
            "Dijkstra keeps a frontier: the heap holds `(distance, city)` pairs with the smallest distance on top. Only the source is known, at distance 0.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, "∞", "∞", "∞"],
              states: { 0: "found" },
              pointers: [{ name: "s", index: 0 }],
            },
            { kind: "vars", label: "heap", items: [{ name: "frontier", value: "(0, 0)" }] },
          ],
        },
        {
          title: "Pop (0, 0)",
          body:
            "`heappop` returns the closest unfinished city: distance 0, city 0. Since `0 ≤ 4`, it is processed now.\n\nIts outgoing road is 0 → 1 with weight 3.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, "∞", "∞", "∞"],
              states: { 0: "active" },
              pointers: [{ name: "u", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(0, 0)", state: "active" },
                { name: "heap", value: "[]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Relax 0 → 1: 0 + 3 = 3",
          body:
            "For neighbor 1: `d + w = 0 + 3 = 3`, and `3 < ∞`, so `dist[1]` becomes 3 and `(3, 1)` is pushed on the heap.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 3, "∞", "∞"],
              states: { 1: "found" },
            },
            { kind: "calc", label: "d + w", left: "0", op: "+", right: "3", result: "3", verdict: "match", verdictText: "3 < ∞ → push (3, 1)" },
            { kind: "vars", label: "heap", items: [{ name: "frontier", value: "(3, 1)" }] },
          ],
        },
        {
          title: "Pop (3, 1) and relax its roads",
          body:
            "City 1 is next with distance 3. Its roads propose `3 + 1 = 4` for city 2 and `3 + 4 = 7` for city 3 - both improve on infinity.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 3, 4, 7],
              states: { 1: "active", 2: "found", 3: "found" },
              pointers: [{ name: "u", index: 1 }],
            },
            { kind: "calc", label: "to city 2", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "4 < ∞" },
            { kind: "calc", label: "to city 3", left: "3", op: "+", right: "4", result: "7", verdict: "match", verdictText: "7 < ∞" },
            { kind: "vars", label: "heap", items: [{ name: "frontier", value: "(4, 2), (7, 3)" }] },
          ],
        },
        {
          title: "Pop (4, 2): 4 + 1 = 5 beats 7",
          body:
            "City 2 pops with distance 4. Road 2 → 3 gives `4 + 1 = 5`, smaller than the 7 stored, so city 3 is improved and re-pushed.\n\nThe old `(7, 3)` entry stays in the heap as a stale copy - it will simply be ignored when it pops.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 3, 4, 5],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "u", index: 2 }],
            },
            { kind: "calc", label: "d + w", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "5 < 7 → update city 3" },
            { kind: "vars", label: "heap", items: [{ name: "frontier", value: "(5, 3), (7, 3)" }] },
          ],
        },
        {
          title: "Pop (5, 3): 5 > 4 → stop",
          body:
            "The closest unfinished entry is city 3 at distance 5. That is already beyond the threshold, so nothing further can be counted - `break` ends this source early.\n\nThis pruning is why Dijkstra is the better approach here: it never settles a city the count would discard.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 3, 4, 5],
              states: { 3: "out" },
              pointers: [{ name: "popped", index: 3, tone: "muted" }],
            },
            { kind: "calc", label: "threshold check", left: "5", op: ">", right: "4", result: "true", verdict: "too-big", verdictText: "stop this source" },
            { kind: "vars", label: "heap", items: [{ name: "left", value: "(7, 3)", state: "muted" }] },
          ],
        },
        {
          title: "Count = 3 for city 0",
          body:
            "`dist = [0, 3, 4, 5]`. Cities 0, 1, 2 are within 4; city 3 is not.\n\ncount = 3, the city itself included.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "dist",
              values: [0, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "All sources → counts [3, 4, 4, 3]",
          body:
            "Dijkstra from each city, each capped by the threshold, gives the same counts as Bellman-Ford: `[3, 4, 4, 3]`. The `<=` comparison keeps the greatest city on ties, so city 3 wins.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "count within 4 (self included)",
              values: [3, 4, 4, 3],
              states: { 0: "found", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "tie", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "best_city", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return city 3",
          body:
            "Answer 3. Compared with Bellman-Ford, the heap means each source only settles cities it actually reaches within the threshold.",
          pseudoLine: 16,
          codeLine: 24,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n · E log n) time · O(n + E) space" },
          ],
        },
      ],
    },
    {
      id: "floyd-warshall",
      name: "Floyd-Warshall",
      tagline: "One n × n table, three nested loops: every pair gets to try every intermediate city.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "dist = n x n matrix of INF",
        "for i in range(n): dist[i][i] = 0",
        "for u, v, w in edges:",
        "    dist[u][v] = dist[v][u] = min(dist[u][v], w)",
        "for k in range(n):",
        "    for i in range(n):",
        "        for j in range(n):",
        "            dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])",
        "best_city, best_count = 0, n + 1",
        "for city in range(n):",
        "    count = sum(d <= threshold for d in dist[city])",
        "    if count <= best_count:",
        "        best_city, best_count = city, count",
        "return best_city",
      ],
      code: `def find_the_city(n, edges, threshold):
    INF = float("inf")
    dist = [[INF] * n for _ in range(n)]
    for i in range(n):
        dist[i][i] = 0
    for u, v, w in edges:
        dist[u][v] = dist[v][u] = min(dist[u][v], w)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
    best_city, best_count = 0, n + 1
    for city in range(n):
        count = sum(d <= threshold for d in dist[city])
        if count <= best_count:
            best_city, best_count = city, count
    return best_city`,
      steps: [
        {
          title: "Create the n × n matrix",
          body:
            "`dist[i][j]` will hold the shortest distance from city i to city j. Start with infinity everywhere and 0 on the diagonal - every city is at distance 0 from itself.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, "∞", "∞", "∞"],
                ["∞", 0, "∞", "∞"],
                ["∞", "∞", 0, "∞"],
                ["∞", "∞", "∞", 0],
              ],
              states: { "0,0": "found", "1,1": "found", "2,2": "found", "3,3": "found" },
              caption: "row i = from city i · column j = to city j",
            },
          ],
        },
        {
          title: "Write each road both ways",
          body:
            "For every edge `(u, v, w)` set `dist[u][v]` and `dist[v][u]`. Row 0 now reads: 0 from itself, 3 from city 1, unknown to cities 2 and 3.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 3, "∞", "∞"],
                [3, 0, 1, 4],
                ["∞", 1, 0, 1],
                ["∞", 4, 1, 0],
              ],
              states: { "0,1": "active", "1,0": "active", "1,3": "active", "3,1": "active" },
              caption: "direct road weights, mirrored across the diagonal",
            },
          ],
        },
        {
          title: "k = 0: detour through city 0",
          body:
            "The triple loop asks: is `dist[i][0] + dist[0][j]` better than `dist[i][j]`? City 0 is only connected to city 1 (weight 3), so for `i = 1, j = 2` the candidate is `3 + ∞ = ∞`, which cannot beat the direct 1.\n\nNo cell changes for k = 0.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 3, "∞", "∞"],
                [3, 0, 1, 4],
                ["∞", 1, 0, 1],
                ["∞", 4, 1, 0],
              ],
              states: { "1,0": "active", "0,2": "active", "1,2": "compare" },
            },
            { kind: "calc", label: "i = 1, j = 2", left: "3", op: "+", right: "∞", result: "∞", verdict: "too-big", verdictText: "∞ > 1 → keep 1" },
          ],
        },
        {
          title: "k = 1: 0 → 2 via 1 = 4",
          body:
            "Now city 1 is an allowed intermediate. `dist[0][1] + dist[1][2] = 3 + 1 = 4`, better than infinity.\n\nSo `dist[0][2]` becomes 4 - and by symmetry `dist[2][0]` too.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 3, 4, "∞"],
                [3, 0, 1, 4],
                [4, 1, 0, 1],
                ["∞", 4, 1, 0],
              ],
              states: { "0,1": "active", "1,2": "active", "0,2": "compare", "2,0": "compare" },
            },
            { kind: "calc", label: "i = 0, j = 2", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "4 < ∞ → update" },
          ],
        },
        {
          title: "k = 1: 0 → 3 via 1 = 7",
          body:
            "Same intermediate, another pair: `dist[0][1] + dist[1][3] = 3 + 4 = 7`, still better than infinity.\n\n`dist[0][3]` and `dist[3][0]` become 7.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 3, 4, 7],
                [3, 0, 1, 4],
                [4, 1, 0, 1],
                [7, 4, 1, 0],
              ],
              states: { "0,1": "active", "1,3": "active", "0,3": "compare", "3,0": "compare" },
            },
            { kind: "calc", label: "i = 0, j = 3", left: "3", op: "+", right: "4", result: "7", verdict: "match", verdictText: "7 < ∞ → update" },
          ],
        },
        {
          title: "k = 2: 1 → 3 shrinks to 2",
          body:
            "City 2 becomes the intermediate. `dist[1][2] + dist[2][3] = 1 + 1 = 2`, beating the direct road's 4.\n\n`dist[1][3]` and `dist[3][1]` become 2.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 3, 4, 7],
                [3, 0, 1, 2],
                [4, 1, 0, 1],
                [7, 2, 1, 0],
              ],
              states: { "1,2": "active", "2,3": "active", "1,3": "compare", "3,1": "compare" },
            },
            { kind: "calc", label: "i = 1, j = 3", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 < 4 → update" },
          ],
        },
        {
          title: "k = 2: 0 → 3 shrinks to 5",
          body:
            "`dist[0][2] + dist[2][3] = 4 + 1 = 5`, better than 7. The detour 0 → 1 → 2 → 3 beats 0 → 1 → 3.\n\nThis is the key idea: a shortest path is assembled from shortest sub-paths solved in earlier k rounds.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 3, 4, 5],
                [3, 0, 1, 2],
                [4, 1, 0, 1],
                [5, 2, 1, 0],
              ],
              states: { "0,2": "active", "2,3": "active", "0,3": "compare", "3,0": "compare" },
            },
            { kind: "calc", label: "i = 0, j = 3", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "5 < 7 → update" },
          ],
        },
        {
          title: "k = 3: nothing improves",
          body:
            "Last intermediate. For 0 → 1: `dist[0][3] + dist[3][1] = 5 + 2 = 7`, worse than the direct 3, so it stays.\n\nAfter k = 3 every pair has considered every possible intermediate - the matrix is final.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 3, 4, 5],
                [3, 0, 1, 2],
                [4, 1, 0, 1],
                [5, 2, 1, 0],
              ],
              states: { "0,3": "active", "3,1": "active", "0,1": "compare" },
            },
            { kind: "calc", label: "i = 0, j = 1", left: "5", op: "+", right: "2", result: "7", verdict: "too-big", verdictText: "7 > 3 → keep 3" },
          ],
        },
        {
          title: "Count each row",
          body:
            "Row i is city i's final distance list. With threshold 4 the counts (self included) are `[3, 4, 4, 3]`.\n\nCounting the city itself adds exactly 1 to every row, so it never changes the ranking.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                [0, 3, 4, 5],
                [3, 0, 1, 2],
                [4, 1, 0, 1],
                [5, 2, 1, 0],
              ],
              states: { "0,3": "out", "3,0": "out" },
            },
            {
              kind: "array",
              label: "count within 4",
              values: [3, 4, 4, 3],
              states: { 0: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Tie → pick city 3",
          body:
            "The minimum count is 3, shared by cities 0 and 3. The update `if count <= best_count` takes the later city on a tie, so the answer is 3.\n\nFloyd-Warshall: O(n³) time and O(n²) space - with n ≤ 100 that is at most a million relaxations, the expected solution for this problem.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "count within 4 (self included)",
              values: [3, 4, 4, 3],
              states: { 0: "found", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "tie", tone: "amber" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n³) time · O(n²) space" },
          ],
        },
      ],
    },
  ],
};
