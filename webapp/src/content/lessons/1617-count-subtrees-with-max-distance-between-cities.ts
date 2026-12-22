import type { Lesson } from "../../lib/types";

export const countSubtreesWithMaxDistance: Lesson = {
  question: 1617,
  statement:
    "There are `n` cities numbered `1` to `n`, joined by `n - 1` roads, so together they form a tree. Any connected set of cities counts as a subtree. For every distance `d`, count the subtrees whose two farthest cities are exactly `d` roads apart, and return the counts for `d = 1` to `n - 1`.",
  example: {
    input: "n = 4, edges = [[1,2],[2,3],[2,4]]",
    output: "[3,4,0]",
    explanation:
      "The three single roads are subtrees with max distance 1, four larger subtrees reach distance 2, and none reaches 3.",
  },
  tags: ["Tree", "Bit Manipulation", "Enumeration", "Breadth-First Search"],
  approaches: [
    {
      id: "subsets-all-pairs",
      name: "Enumerate subsets, all-pairs distances",
      tagline: "Try every subset of cities, keep the connected ones, and read the diameter off a precomputed distance table.",
      time: "O(2^n · n²)",
      space: "O(n²)",
      pseudocode: [
        "dist = all-pairs distances between cities",
        "ans = [0] * (n - 1)",
        "for mask in 1 .. 2^n - 1:",
        "    nodes = cities in mask",
        "    if edges inside mask != len(nodes) - 1: continue",
        "    d = max(dist[u][v] for u, v in nodes)",
        "    if d > 0: ans[d - 1] += 1",
        "return ans",
      ],
      code: `def count_subtrees(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u - 1].append(v - 1)
        adj[v - 1].append(u - 1)
    dist = [[0] * n for _ in range(n)]
    for s in range(n):
        order, seen = [s], {s}
        for u in order:
            for v in adj[u]:
                if v not in seen:
                    seen.add(v)
                    dist[s][v] = dist[s][u] + 1
                    order.append(v)
    ans = [0] * (n - 1)
    for mask in range(1, 1 << n):
        nodes = [i for i in range(n) if mask >> i & 1]
        inner = sum(1 for u, v in edges if mask >> (u - 1) & 1 and mask >> (v - 1) & 1)
        if inner != len(nodes) - 1:
            continue
        d = max(dist[u][v] for u in nodes for v in nodes)
        if d > 0:
            ans[d - 1] += 1
    return ans`,
      steps: [
        {
          title: "Distance table first",
          body:
            "A subtree's max distance is simply the largest pairwise distance inside it, so start by measuring every pair: run one BFS from each city and store `dist[u][v]`.\n\nIn a tree there is exactly one path between two cities, so each entry is just the number of roads on that path.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 3, 4],
              connectors: [
                { from: 0, to: 1, label: "1-2" },
                { from: 1, to: 2, label: "2-3" },
                { from: 1, to: 3, label: "2-4" },
              ],
            },
            {
              kind: "matrix",
              label: "dist[u][v]",
              rows: [
                ["", "1", "2", "3", "4"],
                ["1", 0, 1, 2, 2],
                ["2", 1, 0, 1, 1],
                ["3", 2, 1, 0, 2],
                ["4", 2, 1, 2, 0],
              ],
              caption: "roads on the unique path from u to v",
            },
          ],
        },
        {
          title: "Mask 0011 = {1, 2}",
          body:
            "A subset is a bitmask over the cities: bit `i` set means city `i + 1` is included. For `mask = 0011` the subset is `{1, 2}`.\n\nBefore measuring anything, the code checks whether this subset is connected - only then is it a real subtree.",
          pseudoLine: 3,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "out", 3: "out" },
              connectors: [
                { from: 0, to: 1, label: "1-2", tone: "mint" },
                { from: 1, to: 2, label: "2-3", tone: "muted" },
                { from: 1, to: 3, label: "2-4", tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0011" },
                { name: "nodes", value: "{1, 2}" },
              ],
            },
          ],
        },
        {
          title: "Count the roads inside",
          body:
            "A subset of a tree can never contain a cycle: with `k` cities and `e` roads fully inside the subset it splits into `k - e` pieces. It is connected exactly when `e = k - 1`.\n\nHere `k = 2` and the road `1-2` has both ends in the subset, so `e = 1` - connected.",
          pseudoLine: 5,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "out", 3: "out" },
              connectors: [
                { from: 0, to: 1, label: "inside", tone: "mint" },
                { from: 1, to: 2, tone: "muted" },
                { from: 1, to: 3, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "connectivity test",
              left: "e = 1",
              op: "=",
              right: "k − 1 = 1",
              result: "connected",
              verdict: "match",
              verdictText: "one piece → it is a subtree",
            },
          ],
        },
        {
          title: "Diameter of {1, 2}",
          body:
            "Now scan every pair inside the subset and take the largest table entry: the only pair is `(1, 2)` and `dist[1][2] = 1`.\n\nSince `d = 1 > 0`, this subtree is counted: `ans[0] += 1`.",
          pseudoLine: 6,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
            },
            { kind: "calc", left: "dist[1][2]", op: "=", right: "1", result: "d = 1" },
            { kind: "hash", label: "classification", entries: [{ key: "d = 1", value: "count it", state: "new" }] },
          ],
        },
        {
          title: "Mask 0101 = {1, 3} is rejected",
          body:
            "Take the two ends: cities `1` and `3`. No road has both ends inside - `1-3` is not an edge - so `e = 0` while `k - 1 = 1`.\n\nThe subset is two separate pieces, so `continue` skips it before a single distance is measured.",
          pseudoLine: 5,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "out", 2: "active", 3: "out" },
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 1, to: 2, tone: "muted" },
                { from: 1, to: 3, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "connectivity test",
              left: "e = 0",
              op: "≠",
              right: "k − 1 = 1",
              result: "skip",
              verdict: "too-small",
              verdictText: "two pieces → not a subtree",
            },
          ],
        },
        {
          title: "Mask 1110 = {2, 3, 4}",
          body:
            "Three cities with two roads inside (`2-3` and `2-4`): `e = 2 = k - 1`, connected.\n\nThe pairwise distances are `d(2,3) = 1`, `d(2,4) = 1` and `d(3,4) = 2`, so the maximum is 2 and `ans[1] += 1`.",
          pseudoLine: 6,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "calc", left: "max(1, 1, 2)", op: "=", right: "2", result: "d = 2" },
            { kind: "hash", label: "classification", entries: [{ key: "d = 2", value: "count it", state: "new" }] },
          ],
        },
        {
          title: "Whole tree: d = 2 again",
          body:
            "For `{1, 2, 3, 4}` all four cities are in, `e = 3 = k - 1`, and the farthest pair is again `3` and `4` at distance 2 - the path `3-2-4`.\n\n`ans[1]` grows to 4: the three triples plus the whole tree.",
          pseudoLine: 7,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "hash",
              label: "ans",
              entries: [
                { key: "d = 1", value: "3" },
                { key: "d = 2", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the tally",
          body:
            "Every subset has been classified: 3 subtrees with max distance 1, 4 with max distance 2 and none with 3 - exactly `[3, 4, 0]`.\n\nCorrect, but each of the `2^4 = 16` subsets paid for a pairwise scan. With `n = 15` that is 32768 subsets times up to 225 pairs.",
          pseudoLine: 8,
          codeLine: 24,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[3, 4, 0]",
              sub: "7 subtrees of at least two cities (the 4 single cities are excluded)",
            },
          ],
        },
      ],
    },
    {
      id: "subset-double-bfs",
      name: "Subset + two BFS",
      tagline: "One BFS checks connectivity and finds a farthest city; a second BFS from there measures the diameter.",
      time: "O(n · 2^n)",
      space: "O(n)",
      pseudocode: [
        "ans = [0] * (n - 1)",
        "for mask in 1 .. 2^n - 1:",
        "    start = any city in mask",
        "    ok, far = bfs(mask, start)      # visits, validates, finds farthest",
        "    if not ok: continue            # disconnected subset",
        "    d = bfs(mask, far).distance    # second BFS = diameter",
        "    if d > 0: ans[d - 1] += 1",
        "return ans",
      ],
      code: `from collections import deque

def count_subtrees(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u - 1].append(v - 1)
        adj[v - 1].append(u - 1)

    def bfs(mask, start):
        q, seen = [(start, 0)], {start}
        while q:
            u, d = q.pop(0)
            for v in adj[u]:
                if mask >> v & 1 and v not in seen:
                    seen.add(v)
                    q.append((v, d + 1))
        return len(seen) == bin(mask).count("1"), u, d

    ans = [0] * (n - 1)
    for mask in range(1, 1 << n):
        ok, far, _ = bfs(mask, (mask & -mask).bit_length() - 1)
        if ok:
            d = bfs(mask, far)[2]
            if d > 0:
                ans[d - 1] += 1
    return ans`,
      steps: [
        {
          title: "Same 15 masks, cheaper measuring",
          body:
            "Enumerate the non-empty subsets exactly as before - `2^4 - 1 = 15` of them - but replace the distance table with two BFS calls per subset.\n\nA BFS that only walks roads with both ends inside `mask` does three jobs at once: it visits the subset, it proves connectivity if it visits everything, and its last popped city is a farthest city from the start.",
          pseudoLine: 2,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 3, 4],
              connectors: [
                { from: 0, to: 1, label: "1-2" },
                { from: 1, to: 2, label: "2-3" },
                { from: 1, to: 3, label: "2-4" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "masks", value: "2^4 − 1 = 15" },
                { name: "BFS calls", value: "≤ 2 per mask" },
              ],
            },
          ],
        },
        {
          title: "First BFS: mask {1,2,3,4} from 1",
          body:
            "Start at city 1 (distance 0). It only sees city 2, queued at distance 1. City 2 then reaches 3 and 4 at distance 2.\n\nThe queue empties after visiting all four cities, so `len(seen) = 4` equals the popcount and the subset is connected. The last city popped is 4 at distance 2 - that is `far`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "far", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              label: "queue / distances",
              items: [
                { name: "1", value: "d = 0" },
                { name: "2", value: "d = 1" },
                { name: "3, 4", value: "d = 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Second BFS from 4 → d = 2",
          body:
            "Run BFS again with 4 as the start. It reaches 2 at distance 1, then 1 and 3 at distance 2 - the maximum distance found is 2.\n\nThat is the diameter of this subtree, so `ans[1] += 1`.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "visited", 2: "found", 3: "active" },
              pointers: [{ name: "start", index: 3, tone: "mint" }],
              connectors: [{ from: 3, to: 2, label: "3-4 = 2 roads", tone: "amber" }],
            },
            { kind: "calc", left: "max distance", op: "=", right: "2", result: "d = 2" },
          ],
        },
        {
          title: "Mask {1, 3}: BFS stalls",
          body:
            "From city 1 the BFS can only follow roads inside the mask - and neither road leaves 1 towards 3. The queue empties with `seen = {1}`.\n\n`len(seen) = 1` is less than the popcount 2, so the subset is disconnected: `if ok:` is false and the second BFS never runs.",
          pseudoLine: 5,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "out", 2: "out", 3: "out" },
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 1, to: 2, tone: "muted" },
                { from: 1, to: 3, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              label: "visited vs subset size",
              left: "1",
              op: "≠",
              right: "2",
              result: "not ok",
              verdict: "too-small",
              verdictText: "disconnected → skip the mask",
            },
          ],
        },
        {
          title: "Mask {1, 2}: d = 1",
          body:
            "From 1 the BFS visits 2, so the mask is connected and `far = 2`. The second BFS from 2 reaches 1 at distance 1.\n\n`d = 1 > 0`, so `ans[0] += 1`. The same happens for the masks `{2, 3}` and `{2, 4}` - three subtrees of diameter 1.",
          pseudoLine: 7,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
            },
            {
              kind: "hash",
              label: "classification",
              entries: [{ key: "d = 1", value: "count it", state: "found" }],
            },
          ],
        },
        {
          title: "Why the farthest city is an endpoint",
          body:
            "Let `x` be farthest from any start `s`, and let `(a, b)` be a diameter. In a tree the path from `s` to `x` must meet the `a-b` path, and the maximality of `x` forces it to be `a` or `b`.\n\nSo BFS from `x` measures the full diameter - two BFS calls are enough, no all-pairs table.",
          pseudoLine: 6,
          codeLine: 23,
          note: {
            kind: "tip",
            title: "The classic double-BFS trick",
            text: "Farthest from any node → an endpoint of a diameter. Second BFS from that endpoint → the diameter itself. It is exact on any tree; on general graphs double BFS is only an approximation.",
          },
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found" },
              connectors: [{ from: 2, to: 3, label: "diameter = 2", tone: "mint" }],
            },
          ],
        },
        {
          title: "Return the tally",
          body:
            "Every mask costs at most two BFS walks of at most `n` cities each, so the total is `O(n · 2^n)` - no `n²` distance matrix and no pairwise scan.",
          pseudoLine: 8,
          codeLine: 26,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[3, 4, 0]",
              sub: "same counts, measured with two BFS per subset",
            },
          ],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP",
      tagline: "Build every subset from one smaller subset: track eccentricities and the diameter with two max operations.",
      time: "O(n · 2^n)",
      space: "O(n · 2^n)",
      pseudocode: [
        "dist = all-pairs distances",
        "far[mask][u] = farthest city in mask from u",
        "diam[mask] = largest distance inside mask",
        "inner[mask] = edges with both ends in mask",
        "for mask in 1 .. 2^n - 1:",
        "    v = lowest city of mask; rest = mask without v",
        "    far[mask][u] = max(far[rest][u], dist[u][v]) for all u",
        "    diam[mask] = max(diam[rest], far[rest][v])",
        "    inner[mask] = inner[rest] + neighbours of v in rest",
        "    if inner[mask] == popcount(mask) - 1 and diam[mask] > 0:",
        "        ans[diam[mask] - 1] += 1",
        "return ans",
      ],
      code: `def count_subtrees(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u - 1].append(v - 1)
        adj[v - 1].append(u - 1)
    dist = [[0] * n for _ in range(n)]
    for s in range(n):
        order, seen = [s], {s}
        for u in order:
            for v in adj[u]:
                if v not in seen:
                    seen.add(v)
                    dist[s][v] = dist[s][u] + 1
                    order.append(v)
    far = [[0] * n for _ in range(1 << n)]
    diam, inner, ans = [0] * (1 << n), [0] * (1 << n), [0] * (n - 1)
    for mask in range(1, 1 << n):
        v = (mask & -mask).bit_length() - 1
        rest = mask ^ (1 << v)
        far[mask] = [max(far[rest][u], dist[u][v]) for u in range(n)]
        if rest == 0:
            continue
        diam[mask] = max(diam[rest], far[rest][v])
        inner[mask] = inner[rest] + sum(rest >> w & 1 for w in adj[v])
        if inner[mask] == bin(mask).count("1") - 1 and diam[mask] > 0:
            ans[diam[mask] - 1] += 1
    return ans`,
      steps: [
        {
          title: "One DP table over masks",
          body:
            "Instead of re-walking each subset, build it from a smaller subset: remove the lowest city `v`, leaving `rest`, and extend everything we know about `rest`.\n\n`far[mask][u]` stores the farthest city in `mask` from `u`, `diam[mask]` the largest distance inside `mask`, and `inner[mask]` the number of roads with both ends in `mask`. Each mask is handled once, so the whole table costs `O(n · 2^n)`.",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              label: "tables (size 2^n each)",
              items: [
                { name: "far[mask]", value: "n numbers" },
                { name: "diam[mask]", value: "1 number" },
                { name: "inner[mask]", value: "1 number" },
              ],
            },
            {
              kind: "array",
              label: "tree",
              values: [1, 2, 3, 4],
              connectors: [
                { from: 0, to: 1, label: "1-2" },
                { from: 1, to: 2, label: "2-3" },
                { from: 1, to: 3, label: "2-4" },
              ],
            },
          ],
        },
        {
          title: "Mask {1}: the base case",
          body:
            "The lowest city is 1, so `rest` is empty. `far[{1}][u] = max(0, dist[u][1])`, i.e. the distance from `u` to city 1 for every `u`.\n\n`diam` and `inner` stay 0. The mask is trivially connected but has diameter 0, so it is not counted.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "far[{1}] by city u",
              values: [0, 1, 2, 2],
              indexLabels: [1, 2, 3, 4],
              caption: "distance from u to the only city in the mask",
            },
            {
              kind: "vars",
              items: [
                { name: "diam", value: "0", state: "muted" },
                { name: "inner", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Mask {1, 2}: add city 2",
          body:
            "`v = 1` (city 1), `rest = {2}`. For each `u`: `far = max(far[{2}][u], dist[u][1])` = `max([1,0,1,1], [0,1,2,2])` = `[1, 1, 2, 2]`.\n\n`diam = max(diam[{2}] = 0, far[{2}][1] = 1) = 1`, and `inner = 0 + 1` (the road 1-2) `= 1 = 2 - 1`, so `ans[0] += 1`.",
          pseudoLine: 8,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "far[{1,2}] by city u",
              values: [1, 1, 2, 2],
              indexLabels: [1, 2, 3, 4],
            },
            {
              kind: "vars",
              items: [
                { name: "diam", value: "1", state: "found" },
                { name: "inner", value: "1" },
                { name: "ans[d = 1]", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Mask {1, 3}: add city 3",
          body:
            "`v = 1`, `rest = {3}`: `far = max([2,1,0,2], [0,1,2,2])` = `[2, 1, 2, 2]` and `diam = max(0, far[{3}][1] = 2) = 2`.\n\nBut `inner = 0 + 0 = 0` while `popcount - 1 = 1`: cities 1 and 3 are not connected, so the mask is skipped even though a distance exists.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "far[{1,3}] by city u",
              values: [2, 1, 2, 2],
              indexLabels: [1, 2, 3, 4],
            },
            {
              kind: "calc",
              label: "connectivity",
              left: "inner = 0",
              op: "≠",
              right: "popcount − 1 = 1",
              result: "skip",
              verdict: "too-small",
              verdictText: "not a subtree",
            },
          ],
        },
        {
          title: "Mask {1, 2, 3}: add city 3",
          body:
            "Now `rest = {1, 2}`, so the update reuses the row from two steps ago: `far = max([1,1,2,2], [2,1,0,2])` = `[2, 1, 2, 2]`.\n\n`diam = max(1, far[{1,2}][3] = 2) = 2`. `inner = 1 + 1` (road 2-3) `= 2 = 3 - 1`, connected - `ans[1] += 1`.",
          pseudoLine: 9,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "far[{1,2,3}] by city u",
              values: [2, 1, 2, 2],
              indexLabels: [1, 2, 3, 4],
            },
            {
              kind: "vars",
              items: [
                { name: "diam", value: "2", state: "found" },
                { name: "inner", value: "2" },
                { name: "ans[d = 2]", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Mask {1, 2, 3, 4}: add city 4",
          body:
            "`rest = {1, 2, 3}`: `far = max([2,1,2,2], [2,1,2,0])` = `[2, 1, 2, 2]` - adding 4 changes nothing because 4 is a leaf.\n\n`diam = max(2, far[{1,2,3}][4] = 2) = 2`, `inner = 2 + 1 = 3 = 4 - 1`, connected - `ans[1]` becomes 4.",
          pseudoLine: 11,
          codeLine: 26,
          visual: [
            {
              kind: "array",
              label: "far[{1,2,3,4}] by city u",
              values: [2, 1, 2, 2],
              indexLabels: [1, 2, 3, 4],
            },
            {
              kind: "hash",
              label: "ans",
              entries: [
                { key: "d = 1", value: "3" },
                { key: "d = 2", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the tally",
          body:
            "The DP visits each of the `2^n` masks once and does `O(n)` work per mask - the same `O(n · 2^n)` time as double BFS, but with no repeated traversal and all diameters available at the end.",
          pseudoLine: 12,
          codeLine: 27,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[3, 4, 0]",
              sub: "one pass over all 2^n subsets",
            },
          ],
        },
      ],
    },
  ],
};
