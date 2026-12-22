import type { Lesson } from "../../lib/types";

export const networkDelayTime: Lesson = {
  question: 743,
  statement:
    "You are given a network of `n` nodes labeled `1` to `n` and a list `times` of directed edges `[u, v, w]`: a signal takes `w` time to travel from `u` to `v`. A signal is sent from node `k`. Return the minimum time for **all** `n` nodes to receive it, or `-1` if some node is unreachable.",
  example: {
    input: "times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2",
    output: "2",
    explanation: "From node 2: node 1 at time 1, node 3 at time 1, node 4 at time 2. The slowest is 2.",
  },
  tags: ["Graph", "Shortest Path", "Dijkstra", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "bellman-ford",
      name: "Bellman-Ford",
      tagline: "Sweep every edge n − 1 times; each sweep lets correct distances travel one hop further.",
      time: "O(n · E)",
      space: "O(n)",
      pseudocode: [
        "dist = [∞] * (n + 1); dist[k] = 0",
        "for _ in range(n - 1):",
        "    changed = False",
        "    for u, v, w in times:",
        "        if dist[u] + w < dist[v]:",
        "            dist[v] = dist[u] + w",
        "            changed = True",
        "    if not changed: break",
        "answer = max(dist[1:])",
        "return -1 if answer == ∞ else answer",
      ],
      code: `def network_delay_time(times, n, k):
    dist = [float("inf")] * (n + 1)
    dist[k] = 0
    for _ in range(n - 1):
        changed = False
        for u, v, w in times:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                changed = True
        if not changed:
            break
    answer = max(dist[1:])
    return -1 if answer == float("inf") else answer`,
      steps: [
        {
          title: "Start at node 2 with distance 0",
          body:
            "Every node begins unreachable (`∞`) except the source `k = 2`, which starts at time 0. The signal can only travel along the directed edges, and one edge relaxation can only shrink `dist[v]`.\n\nBellman-Ford repeats that over every edge, `n - 1 = 3` times: after pass `r`, every shortest path using at most `r` edges is exact.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              caption: "each row is [u, v, w]: a directed edge u → v costing w",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "1", value: "∞" },
                { key: "2", value: "0", state: "found" },
                { key: "3", value: "∞" },
                { key: "4", value: "∞" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "passes", value: "n − 1 = 3" }] },
          ],
        },
        {
          title: "Edge 2 → 1: compute 0 + 1",
          body:
            "Take the first edge `[2, 1, 1]`. The best known time at `u = 2` is `dist[2] = 0`, and the edge costs `w = 1`, so the candidate arrival at node 1 is `0 + 1 = 1`.\n\nRight now `dist[1] = ∞`. The comparison `1 < ∞` is what decides whether anything is written.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "compare" },
              caption: "relaxing edge 2 → 1",
            },
            {
              kind: "calc",
              label: "candidate for node 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "compare with dist[1] = ∞",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "1", value: "∞", state: "active" },
                { key: "2", value: "0" },
                { key: "3", value: "∞" },
                { key: "4", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "1 < ∞ → write dist[1] = 1",
          body:
            "The candidate beats the stored value, so the edge relaxes: `dist[1] = 1` and `changed = True`.\n\nNote the arrow direction: the edge 2 → 1 updates node 1 only. Nothing flows back from 1 to 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "0" },
                { key: "3", value: "∞" },
                { key: "4", value: "∞" },
              ],
            },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Edge 2 → 3: compute 0 + 1",
          body:
            "Next edge `[2, 3, 1]`. Again `dist[2] = 0`, so the candidate for node 3 is `0 + 1 = 1`, compared against `dist[3] = ∞`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "compare", "1,1": "compare", "1,2": "compare" },
              caption: "relaxing edge 2 → 3",
            },
            {
              kind: "calc",
              label: "candidate for node 3",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "compare with dist[3] = ∞",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0" },
                { key: "3", value: "∞", state: "active" },
                { key: "4", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "1 < ∞ → write dist[3] = 1",
          body: "`dist[3]` becomes 1. Two nodes now have a finite time, and `changed` stays True.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0" },
                { key: "3", value: "1", state: "new" },
                { key: "4", value: "∞" },
              ],
            },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Edge 3 → 4: compute 1 + 1",
          body:
            "The third edge `[3, 4, 1]` leaves node 3 - and `dist[3]` was updated moments ago in this same pass. So the candidate is `1 + 1 = 2`, compared with `dist[4] = ∞`.\n\nThis chaining inside a single pass is exactly why repeated passes work.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "compare", "2,1": "compare", "2,2": "compare" },
              caption: "relaxing edge 3 → 4",
            },
            {
              kind: "calc",
              label: "candidate for node 4",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "compare with dist[4] = ∞",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0" },
                { key: "3", value: "1", state: "active" },
                { key: "4", value: "∞", state: "active" },
              ],
            },
          ],
        },
        {
          title: "2 < ∞ → write dist[4] = 2",
          body: "`dist[4] = 2`: the signal reaches node 4 through 2 → 3 → 4. One full pass is done and every node is now reachable.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "visited", "2,1": "visited", "2,2": "visited" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0" },
                { key: "3", value: "1" },
                { key: "4", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Pass 2 changes nothing → stop",
          body:
            "The second pass rescans every edge: 2 → 1 gives `0 + 1 = 1`, not less than 1; 2 → 3 gives 1, not less than 1; 3 → 4 gives `1 + 1 = 2`, not less than 2. `changed` stays False, so the loop breaks early.\n\nWhen no edge can improve anything, the distances are final.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              states: { "0,0": "muted", "0,1": "muted", "0,2": "muted", "1,0": "muted", "1,1": "muted", "1,2": "muted", "2,0": "muted", "2,1": "muted", "2,2": "muted" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "2 < dist[4] = 2 is False → no update",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "0" },
                { key: "3", value: "1" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "changed", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "The answer is the largest distance",
          body:
            "Collect the final distances: node 1 → 1, node 2 → 0, node 3 → 1, node 4 → 2. The signal is complete only when the **last** node hears it, so take the maximum: `max(1, 0, 1, 2) = 2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "dist (final)",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "0", state: "found" },
                { key: "3", value: "1", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "max(1, 0, 1, 2)", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body: "All four entries are finite, so no `-1` check is needed - return 2. Node 4 is the bottleneck, reached at time 2.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "node 4 receives the signal last, at time 2" }],
        },
      ],
    },
    {
      id: "dijkstra",
      name: "Dijkstra (min-heap)",
      tagline: "Always expand the closest node first, so the first fresh pop of a node is already its shortest distance.",
      time: "O(E log V)",
      space: "O(V + E)",
      pseudocode: [
        "adj = {i: [] for i in 1..n}; for u, v, w in times: adj[u].append((v, w))",
        "dist = {k: 0}; heap = [(0, k)]",
        "while heap:",
        "    d, u = heappop(heap)",
        "    if d > dist[u]: continue",
        "    for v, w in adj[u]:",
        "        cand = d + w",
        "        if cand < dist.get(v, ∞):",
        "            dist[v] = cand",
        "            heappush(heap, (cand, v))",
        "return max(dist.values()) if len(dist) == n else -1",
      ],
      code: `import heapq

def network_delay_time(times, n, k):
    adj = {i: [] for i in range(1, n + 1)}
    for u, v, w in times:
        adj[u].append((v, w))
    dist = {k: 0}
    heap = [(0, k)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            cand = d + w
            if cand < dist.get(v, float("inf")):
                dist[v] = cand
                heapq.heappush(heap, (cand, v))
    return max(dist.values()) if len(dist) == n else -1`,
      steps: [
        {
          title: "Group edges by source",
          body:
            "Dijkstra needs the outgoing `(v, w)` pairs of every node, so first group `times` by source into `adj`.\n\nNode 2 owns two edges, node 3 owns one, and nodes 1 and 4 own none - an empty list is a valid neighbour list.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              caption: "edges are grouped by their source u",
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "[]", state: "muted" },
                { key: "2", value: "→ 1 (1), → 3 (1)", state: "new" },
                { key: "3", value: "→ 4 (1)", state: "new" },
                { key: "4", value: "[]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Seed dist[2] = 0 and the heap",
          body:
            "The source is known for free: `dist[2] = 0`, and the min-heap holds `(0, 2)`. A heap always pops the entry with the **smallest** distance - that is the heart of Dijkstra.\n\nOther nodes have no entry at all; missing means `∞`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "dist", entries: [{ key: "2", value: "0", state: "new" }] },
            { kind: "vars", label: "heap", items: [{ name: "entries", value: "[(0, 2)]" }] },
          ],
        },
        {
          title: "Pop (0, 2) - dist[2] is final",
          body:
            "The heap pops `(0, 2)`. The stale check compares the popped distance with the current best: `0 > 0` is False, so the entry is fresh and node 2 is expanded.\n\nBecause the smallest distance pops first, the first fresh pop of a node is already its shortest distance.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "adj", entries: [{ key: "2", value: "→ 1 (1), → 3 (1)", state: "active" }] },
            { kind: "hash", label: "dist", entries: [{ key: "2", value: "0", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(0, 2)" },
                { name: "stale? d > dist[2]", value: "0 > 0 → no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Neighbour 1: compute 0 + 1",
          body:
            "For the edge `2 → 1` with `w = 1`: `cand = d + w = 0 + 1 = 1`. Node 1 has no entry yet, so `dist.get(1, ∞) = ∞`.\n\nCompute first, compare after: is `1 < ∞`?",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              states: { "0,0": "compare", "0,1": "compare", "0,2": "compare" },
            },
            { kind: "calc", label: "candidate for node 1", left: "0", op: "+", right: "1", result: "1", verdictText: "1 < dist.get(1, ∞) = ∞" },
            { kind: "hash", label: "dist", entries: [{ key: "2", value: "0" }] },
          ],
        },
        {
          title: "1 < ∞ → dist[1] = 1, push (1, 1)",
          body:
            "The candidate is smaller, so record it and push it on the heap. Node 1 may still be improved later, but for now it is a candidate at time 1.\n\nThe heap becomes `[(1, 1)]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
            },
            { kind: "hash", label: "dist", entries: [{ key: "2", value: "0" }, { key: "1", value: "1", state: "new" }] },
            { kind: "vars", label: "heap", items: [{ name: "entries", value: "[(1, 1)]" }] },
          ],
        },
        {
          title: "Neighbour 3: compute 0 + 1",
          body: "Still inside the same pop, the second edge is `2 → 3` with `w = 1`: `0 + 1 = 1`, and `dist.get(3, ∞) = ∞`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "compare", "1,1": "compare", "1,2": "compare" },
            },
            { kind: "calc", label: "candidate for node 3", left: "0", op: "+", right: "1", result: "1", verdictText: "1 < dist.get(3, ∞) = ∞" },
            { kind: "hash", label: "dist", entries: [{ key: "2", value: "0" }, { key: "1", value: "1" }] },
          ],
        },
        {
          title: "1 < ∞ → dist[3] = 1, push (1, 3)",
          body: "Record `dist[3] = 1` and push `(1, 3)`. The heap now holds two entries at distance 1: `[(1, 1), (1, 3)]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "2", value: "0" },
                { key: "1", value: "1" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            { kind: "vars", label: "heap", items: [{ name: "entries", value: "[(1, 1), (1, 3)]" }] },
          ],
        },
        {
          title: "Pop (1, 1) - nothing to relax",
          body:
            "The heap pops `(1, 1)`: the stale check `1 > 1` is False. But `adj[1]` is empty - node 1 has no outgoing edges - so the inner loop does nothing.\n\nNode 1 is settled at distance 1 and will never be touched again.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "adj", entries: [{ key: "1", value: "[]", state: "active" }] },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "2", value: "0" },
                { key: "1", value: "1", state: "found" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(1, 1)" },
                { name: "stale? 1 > dist[1]", value: "1 > 1 → no", state: "muted" },
                { name: "neighbours", value: "adj[1] = []", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop (1, 3)",
          body: "The next pop is `(1, 3)`, fresh again (`1 > 1` is False). Expand node 3 and look at its single outgoing edge `3 → 4`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "adj", entries: [{ key: "3", value: "→ 4 (1)", state: "active" }] },
            { kind: "vars", items: [{ name: "popped", value: "(1, 3)" }, { name: "stale? 1 > dist[3]", value: "1 > 1 → no", state: "muted" }] },
          ],
        },
        {
          title: "Neighbour 4: compute 1 + 1",
          body: "`cand = d + w = 1 + 1 = 2`, compared with `dist.get(4, ∞) = ∞`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [2, 1, 1],
                [2, 3, 1],
                [3, 4, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "2,0": "compare", "2,1": "compare", "2,2": "compare" },
            },
            { kind: "calc", label: "candidate for node 4", left: "1", op: "+", right: "1", result: "2", verdictText: "2 < dist.get(4, ∞) = ∞" },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "2", value: "0" },
                { key: "1", value: "1" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "2 < ∞ → dist[4] = 2, push (2, 4)",
          body: "Record `dist[4] = 2` and push `(2, 4)`. Every node now has a finite distance.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "2", value: "0" },
                { key: "1", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "2", state: "new" },
              ],
            },
            { kind: "vars", label: "heap", items: [{ name: "entries", value: "[(2, 4)]" }] },
          ],
        },
        {
          title: "Heap drains → return 2",
          body:
            "`(2, 4)` pops next and `adj[4]` is empty, so the heap empties and the loop ends. `len(dist) = 4 = n` means every node was reached, so return `max(0, 1, 1, 2) = 2`.\n\nIf a node had stayed missing, the guard would return `-1` instead.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "dist (final)",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "0", state: "found" },
                { key: "3", value: "1", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "max(dist.values())", value: "max(0, 1, 1, 2) = 2", state: "found" }] },
            { kind: "answer", label: "return", value: "2", sub: "O(E log V) time · O(V + E) space" },
          ],
        },
      ],
    },
  ],
};
