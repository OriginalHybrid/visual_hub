import type { Lesson } from "../../lib/types";

export const cheapestFlightsWithinKStops: Lesson = {
  question: 787,
  statement:
    "There are `n` cities connected by directed `flights` `[from, to, price]`. Return the cheapest price to fly from `src` to `dst` using at most `k` stops (an intermediate city counts as one stop, so at most `k + 1` flights), or `-1` if no such route exists.",
  example: {
    input:
      "n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1",
    output: "700",
    explanation:
      "0 → 1 → 3 costs 100 + 600 = 700 with one stop. The cheaper 0 → 1 → 2 → 3 costs 400 but needs two stops, one over the limit.",
  },
  tags: ["Graph", "Shortest Path", "Dynamic Programming", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "dfs-backtracking",
      name: "DFS backtracking",
      tagline: "Walk every route that fits the flight budget and keep the cheapest fare seen.",
      time: "O(V^(k+1)) worst case",
      space: "O(E + k)",
      pseudocode: [
        "adj = flights grouped by departure city",
        "best = infinity",
        "dfs(city, cost, flights_left):",
        "    if cost >= best: return",
        "    if city == dst: best = cost; return",
        "    if flights_left == 0: return",
        "    for next_city, price in adj[city]:",
        "        dfs(next_city, cost + price, flights_left - 1)",
        "dfs(src, 0, k + 1)",
        "return best if best < infinity else -1",
      ],
      code: `def find_cheapest_price(n, flights, src, dst, k):
    adj = [[] for _ in range(n)]
    for u, v, w in flights:
        adj[u].append((v, w))
    best = [float("inf")]

    def dfs(city, cost, flights_left):
        if cost >= best[0]:
            return
        if city == dst:
            best[0] = cost
            return
        if flights_left == 0:
            return
        for nxt, price in adj[city]:
            dfs(nxt, cost + price, flights_left - 1)

    dfs(src, 0, k + 1)
    return best[0] if best[0] < float("inf") else -1`,
      steps: [
        {
          title: "Group flights by departure city",
          body:
            "Each city keeps a list of outgoing `(destination, price)` pairs - the whole directed graph in one dictionary.\n\n`k = 1` stop means at most `k + 1 = 2` flights, so the walk tracks how many flights are still allowed, not how many stops were used.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "adj · departure → flights",
              entries: [
                { key: "0", value: "→ 1 ($100)" },
                { key: "1", value: "→ 2 ($100) · → 3 ($600)" },
                { key: "2", value: "→ 0 ($100) · → 3 ($200)" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "src", value: "0" },
                { name: "dst", value: "3" },
                { name: "k", value: "1" },
                { name: "flights allowed", value: "k + 1 = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Start the walk at the source",
          body:
            "`dfs(src, 0, k + 1)`: zero spent, two flights available. `best` starts at infinity, so nothing can be pruned yet.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "city=0 · cost=0 · left=2", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Edge 0 → 1: 0 + 100",
          body:
            "The only flight out of 0 goes to 1 for 100. Add it to the cost so far **before** deciding anything: `0 + 100 = 100`.\n\nNo comparison happens yet - this is just the price of taking the edge.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "0", value: "→ 1 ($100)", state: "active" },
                { key: "1", value: "→ 2 ($100) · → 3 ($600)" },
                { key: "2", value: "→ 0 ($100) · → 3 ($200)" },
              ],
            },
            { kind: "calc", label: "new cost", left: "0", op: "+", right: "100", result: "100" },
          ],
        },
        {
          title: "Descend: dfs(1, 100, 1)",
          body:
            "City 1 is not the destination and one flight is still allowed, so the call recurses. The parent frame pauses while the child runs on top.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "city=1 · cost=100 · left=1", state: "active" },
                { name: "dfs", args: "city=0 · cost=0 · left=2", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "From 1: 1 → 2 is tried first",
          body: "City 1 has two outgoing flights and the loop takes 2 first. New cost: `100 + 100 = 200`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "outgoing from 1",
              entries: [
                { key: "→ 2", value: "$100", state: "active" },
                { key: "→ 3", value: "$600", state: "muted" },
              ],
            },
            { kind: "calc", label: "new cost", left: "100", op: "+", right: "100", result: "200" },
          ],
        },
        {
          title: "dfs(2, 200, 0) is a dead end",
          body:
            "City 2 is not the destination and `flights_left` is 0, so the call returns immediately.\n\nEven though 2 → 3 exists for 200, taking it would be a third flight (two stops), one over the budget. This is exactly why 400 is not the answer.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "city=2 · cost=200 · left=0", state: "returning" },
                { name: "dfs", args: "city=1 · cost=100 · left=1", state: "waiting" },
                { name: "dfs", args: "city=0 · cost=0 · left=2", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "flights left", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Back at 1: try 1 → 3",
          body: "The next flight from 1 goes to 3 for 600: `100 + 600 = 700`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "outgoing from 1",
              entries: [
                { key: "→ 2", value: "$100", state: "muted" },
                { key: "→ 3", value: "$600", state: "active" },
              ],
            },
            { kind: "calc", label: "new cost", left: "100", op: "+", right: "600", result: "700" },
          ],
        },
        {
          title: "City 3 is dst → best = 700",
          body:
            "`dfs(3, 700, 0)` hits `city == dst` and records `best = 700`. From now on any branch costing 700 or more is pruned by the first check.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "city=3 · cost=700 · left=0", state: "returning" },
                { name: "dfs", args: "city=1 · cost=100 · left=1", state: "waiting" },
                { name: "dfs", args: "city=0 · cost=0 · left=2", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "700", state: "found" }] },
          ],
        },
        {
          title: "Unwind and return 700",
          body:
            "City 1 and then city 0 run out of edges and the recursion ends. `best = 700` is finite, so return it.\n\nWorst case the DFS enumerates every walk of up to `k + 1` flights - exponential on a dense graph.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "cheapest route",
              values: [0, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              connectors: [
                { from: 0, to: 1, label: "$100", tone: "mint" },
                { from: 1, to: 2, label: "$600", tone: "mint" },
              ],
              caption: "one stop in between · 100 + 600 = 700",
            },
            { kind: "answer", label: "return", value: "700", sub: "0 → 1 → 3 with 1 stop" },
          ],
        },
      ],
    },
    {
      id: "dijkstra-stops",
      name: "Dijkstra with stop budget",
      tagline: "Best-first search over (cost, city, flights left) states - the heap always expands the cheapest route.",
      time: "O(k · E log(k · V))",
      space: "O(k · V + E)",
      pseudocode: [
        "dist[city][left] = infinity, dist[src][k + 1] = 0",
        "heap = [(0, src, k + 1)]",
        "while heap:",
        "    cost, u, left = pop the cheapest entry",
        "    if cost > dist[u][left]: continue",
        "    if u == dst: return cost",
        "    if left == 0: continue",
        "    for v, w in adj[u]:",
        "        if cost + w < dist[v][left - 1]:",
        "            dist[v][left - 1] = cost + w",
        "            push (cost + w, v, left - 1)",
        "return -1",
      ],
      code: `import heapq

def find_cheapest_price(n, flights, src, dst, k):
    adj = [[] for _ in range(n)]
    for u, v, w in flights:
        adj[u].append((v, w))
    dist = [[float("inf")] * (k + 2) for _ in range(n)]
    dist[src][k + 1] = 0
    heap = [(0, src, k + 1)]
    while heap:
        cost, u, left = heapq.heappop(heap)
        if cost > dist[u][left]:
            continue
        if u == dst:
            return cost
        if left == 0:
            continue
        for v, w in adj[u]:
            if cost + w < dist[v][left - 1]:
                dist[v][left - 1] = cost + w
                heapq.heappush(heap, (cost + w, v, left - 1))
    return -1`,
      steps: [
        {
          title: "Seed the heap with the source",
          body:
            "`dist[city][left]` is the cheapest known cost to reach `city` with `left` flights still available. At the start only `dist[0][2] = 0` is known.\n\nThe heap always pops the cheapest unfinished entry, so cheap routes are explored first.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dist · rows = city · cols = flights left (2, 1, 0)",
              rows: [
                ["0", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "0,0": "found" },
            },
            { kind: "vars", items: [{ name: "heap", value: "[(0, 0, 2)]", state: "new" }] },
          ],
        },
        {
          title: "Pop (0, 0, 2)",
          body:
            "The popped entry is not stale (`0 == dist[0][2]`), city 0 is not the destination, and `left = 2 > 0` - so its outgoing edges may be relaxed.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["0", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(0, 0, 2)", state: "active" },
                { name: "u == dst?", value: "no · 0 ≠ 3" },
                { name: "left", value: "2 > 0 → may relax" },
              ],
            },
          ],
        },
        {
          title: "0 → 1: 0 + 100 = 100",
          body:
            "The only flight from 0 costs 100. Compute the candidate first: `0 + 100 = 100`.\n\nThen compare it with the best known cost at `(city 1, 1 flight left)`, which is still infinity.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["0", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "0,0": "active", "1,1": "compare" },
            },
            { kind: "calc", label: "candidate", left: "0", op: "+", right: "100", result: "100" },
          ],
        },
        {
          title: "100 < ∞ → store and push",
          body: "The candidate beats infinity, so `dist[1][1] = 100` and `(100, 1, 1)` enters the heap.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["0", "∞", "∞"],
                ["∞", "100", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "heap", value: "[(100, 1, 1)]", state: "new" }] },
          ],
        },
        {
          title: "Pop (100, 1, 1)",
          body: "The cheapest entry now starts at city 1 with one flight left - enough to relax its two edges.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["0", "∞", "∞"],
                ["∞", "100", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(100, 1, 1)", state: "active" },
                { name: "u == dst?", value: "no · 1 ≠ 3" },
                { name: "left", value: "1 > 0" },
              ],
            },
          ],
        },
        {
          title: "1 → 2: 100 + 100 = 200",
          body: "Candidate: `100 + 100 = 200`, compared against `dist[2][0] = ∞`. It wins.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["0", "∞", "∞"],
                ["∞", "100", "∞"],
                ["∞", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "1,1": "active", "2,0": "compare" },
            },
            { kind: "calc", label: "candidate", left: "100", op: "+", right: "100", result: "200" },
          ],
        },
        {
          title: "Store 200 at (2, 0)",
          body:
            "`dist[2][0] = 200` and `(200, 2, 0)` is pushed. Note `left` dropped to 0 - reaching 2 used the last allowed flight.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["0", "∞", "∞"],
                ["∞", "100", "∞"],
                ["200", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "2,0": "found" },
            },
            { kind: "vars", items: [{ name: "heap", value: "[(200, 2, 0)]", state: "new" }] },
          ],
        },
        {
          title: "1 → 3: 100 + 600 = 700",
          body: "The second edge from 1: `100 + 600 = 700`, and `dist[3][0]` is still infinity.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["0", "∞", "∞"],
                ["∞", "100", "∞"],
                ["200", "∞", "∞"],
                ["∞", "∞", "∞"],
              ],
              states: { "1,1": "active", "3,0": "compare" },
            },
            { kind: "calc", label: "candidate", left: "100", op: "+", right: "600", result: "700" },
          ],
        },
        {
          title: "Store 700 at (3, 0)",
          body: "`dist[3][0] = 700` is pushed. The heap now holds `(200, 2, 0)` and `(700, 3, 0)`.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["0", "∞", "∞"],
                ["∞", "100", "∞"],
                ["200", "∞", "∞"],
                ["700", "∞", "∞"],
              ],
              states: { "3,0": "found" },
            },
            {
              kind: "vars",
              items: [{ name: "heap", value: "[(200, 2, 0), (700, 3, 0)]", state: "new" }],
            },
          ],
        },
        {
          title: "Pop (200, 2, 0) → no flights left",
          body:
            "City 2 is not the destination, and `left == 0` means 2's edges cannot be relaxed. The tempting 2 → 3 (200) is skipped - using it would be a third flight.\n\nSo the 400 route is impossible with `k = 1`.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["0", "∞", "∞"],
                ["∞", "100", "∞"],
                ["200", "∞", "∞"],
                ["700", "∞", "∞"],
              ],
              states: { "2,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(200, 2, 0)", state: "active" },
                { name: "left", value: "0 → cannot relax" , state: "muted" },
                { name: "heap", value: "[(700, 3, 0)]" },
              ],
            },
          ],
        },
        {
          title: "Pop (700, 3, 0) → return 700",
          body:
            "The cheapest entry is now the destination itself. Because the heap is ordered by cost, the first time `dst` is popped its cost is already final - return 700 without touching anything else.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "dist",
              rows: [
                ["0", "∞", "∞"],
                ["∞", "100", "∞"],
                ["200", "∞", "∞"],
                ["700", "∞", "∞"],
              ],
              states: { "3,0": "found" },
            },
            { kind: "answer", label: "return", value: "700", sub: "first pop of dst is final" },
          ],
        },
      ],
    },
    {
      id: "bellman-ford-layers",
      name: "Bellman–Ford by layers",
      tagline: "Repeat k + 1 rounds of edge relaxation, one round per flight - each round reads a frozen snapshot.",
      time: "O(k · E)",
      space: "O(V)",
      pseudocode: [
        "dist = [infinity] * n",
        "dist[src] = 0",
        "for _ in range(k + 1):        # one round = one more flight",
        "    nxt = dist[:]            # snapshot of the previous layer",
        "    for u, v, w in flights:",
        "        if dist[u] + w < nxt[v]:",
        "            nxt[v] = dist[u] + w",
        "    dist = nxt",
        "return dist[dst] if dist[dst] < infinity else -1",
      ],
      code: `def find_cheapest_price(n, flights, src, dst, k):
    dist = [float("inf")] * n
    dist[src] = 0
    for _ in range(k + 1):
        nxt = dist[:]
        for u, v, w in flights:
            if dist[u] + w < nxt[v]:
                nxt[v] = dist[u] + w
        dist = nxt
    return dist[dst] if dist[dst] < float("inf") else -1`,
      steps: [
        {
          title: "Layer 0: only the source",
          body:
            "`dist` holds the cheapest cost using the flights considered so far. Before any round only the source is reachable: `dist = [0, ∞, ∞, ∞]`.\n\nEach of the `k + 1 = 2` rounds will allow exactly one more flight.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dist · after 0 rounds",
              values: [0, "∞", "∞", "∞"],
              states: { 0: "active" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "vars", items: [{ name: "rounds left", value: "k + 1 = 2" }] },
          ],
        },
        {
          title: "Round 1: snapshot the layer",
          body:
            "Copy `dist` into `nxt`. Every edge this round reads the **old** layer and writes into the copy - so one round can never chain two flights.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dist (read only)",
              values: [0, "∞", "∞", "∞"],
              states: { 0: "active" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "array",
              label: "nxt (written)",
              values: [0, "∞", "∞", "∞"],
              states: { 0: "visited" },
              indexLabels: [0, 1, 2, 3],
            },
          ],
        },
        {
          title: "Relax 0 → 1: 0 + 100 = 100",
          body: "`dist[0] = 0`, so the candidate is `0 + 100 = 100`. The target `nxt[1]` is ∞, so 100 wins and is written.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nxt",
              values: [0, "∞", "∞", "∞"],
              states: { 1: "compare" },
              pointers: [{ name: "edge 0→1", index: 1, tone: "accent" }],
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "calc", label: "0 + 100 vs ∞", left: "0", op: "+", right: "100", result: "100", verdict: "match", verdictText: "100 < ∞ → write" },
          ],
        },
        {
          title: "Every other edge starts at ∞",
          body:
            "Flights 1 → 2, 1 → 3, 2 → 0 and 2 → 3 read `dist[1]` or `dist[2]`, still ∞ in the snapshot - no improvement is possible.\n\nAfter round 1: `dist = [0, 100, ∞, ∞]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "layers · rows = rounds · cols = city",
              rows: [
                ["0", "∞", "∞", "∞"],
                ["0", "100", "∞", "∞"],
              ],
              states: { "1,1": "found" },
              caption: "one flight can only reach city 1",
            },
            {
              kind: "hash",
              label: "edges skipped in round 1",
              entries: [
                { key: "1 → 2", value: "∞ + 100", state: "muted" },
                { key: "1 → 3", value: "∞ + 600", state: "muted" },
                { key: "2 → 0", value: "∞ + 100", state: "muted" },
                { key: "2 → 3", value: "∞ + 200", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Round 2: snapshot again",
          body: "`nxt` starts as a copy of `[0, 100, ∞, ∞]` and the second round begins - paths may now use up to two flights.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dist (read only)",
              values: [0, 100, "∞", "∞"],
              states: { 1: "visited" },
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "array",
              label: "nxt (written)",
              values: [0, 100, "∞", "∞"],
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "vars", items: [{ name: "round", value: "2 of 2" }] },
          ],
        },
        {
          title: "Relax 1 → 2: 100 + 100 = 200",
          body: "`dist[1] = 100`: `100 + 100 = 200 < ∞`, so `nxt[2] = 200`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nxt",
              values: [0, 100, "∞", "∞"],
              states: { 2: "compare" },
              pointers: [{ name: "edge 1→2", index: 2 }],
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "calc", label: "100 + 100 vs ∞", left: "100", op: "+", right: "100", result: "200", verdict: "match", verdictText: "200 < ∞ → write" },
          ],
        },
        {
          title: "Relax 1 → 3: 100 + 600 = 700",
          body: "`100 + 600 = 700 < ∞`, so `nxt[3] = 700`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nxt",
              values: [0, 100, 200, "∞"],
              states: { 2: "found", 3: "compare" },
              pointers: [{ name: "edge 1→3", index: 3 }],
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "calc", label: "100 + 600 vs ∞", left: "100", op: "+", right: "600", result: "700", verdict: "match", verdictText: "700 < ∞ → write" },
          ],
        },
        {
          title: "2 → 3 is skipped - snapshot!",
          body:
            "`nxt[2]` is already 200, yet the edge 2 → 3 reads `dist[2]`, which was ∞ when the round started: `∞ + 200` improves nothing.\n\nIf it read `nxt[2]` instead, the path 0 → 1 → 2 → 3 = 400 would appear inside a single round - a route with 3 flights, one over the budget. The snapshot is the whole trick.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The classic bug",
            text: "Relaxing in place (dist[v] = min(dist[v], dist[u] + w)) lets one round chain many flights, quietly ignoring k.",
          },
          visual: [
            {
              kind: "matrix",
              label: "layers · rows = rounds · cols = city",
              rows: [
                ["0", "∞", "∞", "∞"],
                ["0", "100", "∞", "∞"],
                ["0", "100", "200", "700"],
              ],
              states: { "2,2": "compare", "2,3": "found" },
              caption: "row 2 = after round 2 · up to 2 flights",
            },
            {
              kind: "calc",
              label: "edge 2 → 3 reads the snapshot",
              left: "∞",
              op: "+",
              right: "200",
              result: "∞",
              verdictText: "nxt[2] = 200 is from this round - not readable",
            },
          ],
        },
        {
          title: "Two rounds done → return 700",
          body:
            "`dist = [0, 100, 200, 700]`. `dist[3] = 700` is finite, so it is the answer.\n\nEach round scans every flight once: `O(k · E)` time with `O(V)` extra space - no heap needed.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "layers",
              rows: [
                ["0", "∞", "∞", "∞"],
                ["0", "100", "∞", "∞"],
                ["0", "100", "200", "700"],
              ],
              states: { "2,3": "found" },
            },
            { kind: "answer", label: "return", value: "700", sub: "O(k · E) time · O(V) space" },
          ],
        },
      ],
    },
  ],
};
