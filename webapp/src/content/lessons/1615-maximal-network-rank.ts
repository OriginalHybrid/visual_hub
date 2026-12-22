import type { Lesson } from "../../lib/types";

export const maximalNetworkRank: Lesson = {
  question: 1615,
  statement:
    "There is an infrastructure of `n` cities connected by bidirectional roads, where `roads[i] = [u, v]` means there is a road between cities `u` and `v`. The network rank of two different cities is the total number of roads directly connected to either city - a road between the two cities counts only once. Return the maximal network rank over all pairs of different cities.",
  example: {
    input: "n = 4, roads = [[0,1],[0,3],[1,2],[1,3]]",
    output: "4",
    explanation:
      "Cities 0 and 1 reach 4 roads: 0-1, 0-3, 1-2 and 1-3. Road 0-1 touches both cities but is counted once.",
  },
  tags: ["Graph", "Counting"],
  approaches: [
    {
      id: "all-pairs-road-scan",
      name: "All pairs, scan roads",
      tagline: "For every pair of cities, walk the whole road list and count what touches either city.",
      time: "O(n² · m)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        rank = 0",
        "        for u, v in roads:",
        "            if u in (i, j) or v in (i, j):",
        "                rank += 1",
        "        best = max(best, rank)",
        "return best",
      ],
      code: `def maximal_network_rank(n, roads):
    best = 0
    for i in range(n):
        for j in range(i + 1, n):
            rank = 0
            for u, v in roads:
                if u == i or v == i or u == j or v == j:
                    rank += 1
            best = max(best, rank)
    return best`,
      steps: [
        {
          title: "First pair: (0, 1)",
          body:
            "The outer loop pins `i = 0` and the inner loop starts at `j = 1`. With `n = 4` there are 4·3/2 = 6 pairs to score.\n\n`best` starts at 0 and keeps the largest rank seen so far.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [0, 1, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Road 0-1 touches city 0",
          body:
            "The rank counter starts at 0, then every road is tested: does `u` or `v` equal `i` or `j`?\n\nFor road `0-1`, `u = 0` equals `i = 0`, so it counts and `rank` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "roads",
              values: ["0-1", "0-3", "1-2", "1-3"],
              states: { 0: "compare" },
            },
            { kind: "vars", items: [{ name: "rank", value: "0 → 1", state: "new" }] },
          ],
        },
        {
          title: "All four roads count",
          body:
            "`0-3` touches city 0, and `1-2` and `1-3` touch city 1 - every road is incident to the pair, so `rank = 4`.\n\nRoad `0-1` touches both cities yet was added once: the `if` adds at most 1 per road.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "roads",
              values: ["0-1", "0-3", "1-2", "1-3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "rank", value: "4", state: "found" }] },
          ],
        },
        {
          title: "best = max(0, 4) = 4",
          body: "The first pair already scores 4, so `best` becomes 4. Every later pair must beat this value.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i", index: 0, tone: "mint" },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "0 → 4", state: "new" }] },
          ],
        },
        {
          title: "Pair (0, 2): three roads count",
          body:
            "`j` advances to 2 and the road scan repeats. Roads touching city 0 or city 2 are `0-1`, `0-3` and `1-2`; road `1-3` touches neither, so it is skipped.\n\n`rank = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [0, 1, 2, 3],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "roads",
              values: ["0-1", "0-3", "1-2", "1-3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "vars", items: [{ name: "rank", value: "3" }] },
          ],
        },
        {
          title: "3 < 4 → best stays 4",
          body: "`max(4, 3)` is still 4 - pair (0, 2) cannot improve the answer.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "4",
              result: "True",
              verdict: "too-small",
              verdictText: "keep best = 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Pair (1, 3) ties at 4",
          body:
            "One of the last pairs is (1, 3): all four roads touch city 1 or city 3, so `rank = 4` again. It ties `best` but does not raise it.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [0, 1, 2, 3],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "roads",
              values: ["0-1", "0-3", "1-2", "1-3"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "rank", value: "4" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "All 6 pairs checked → 4",
          body:
            "Both loops finish and `best = 4` is returned.\n\nThis is correct but slow: with `n = 100` cities and `m = 1000` roads it performs about 5 million road checks.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "O(n² · m) time · O(1) space" }],
        },
      ],
    },
    {
      id: "degree-and-adjacency",
      name: "Degrees + adjacency",
      tagline: "Count each city's degree once, then a pair's rank is the degree sum minus the shared road.",
      time: "O(n² + m)",
      space: "O(n + m)",
      pseudocode: [
        "degree = [0] * n",
        "adj = [set() for _ in range(n)]",
        "for u, v in roads:",
        "    degree[u] += 1; degree[v] += 1",
        "    adj[u].add(v); adj[v].add(u)",
        "best = 0",
        "for i in range(n):",
        "    for j in range(i + 1, n):",
        "        shared = 1 if j in adj[i] else 0",
        "        rank = degree[i] + degree[j] - shared",
        "        best = max(best, rank)",
        "return best",
      ],
      code: `def maximal_network_rank(n, roads):
    degree = [0] * n
    adj = [set() for _ in range(n)]
    for u, v in roads:
        degree[u] += 1
        degree[v] += 1
        adj[u].add(v)
        adj[v].add(u)
    best = 0
    for i in range(n):
        for j in range(i + 1, n):
            shared = 1 if j in adj[i] else 0
            rank = degree[i] + degree[j] - shared
            best = max(best, rank)
    return best`,
      steps: [
        {
          title: "Road 0-1 raises two degrees",
          body:
            "Build the graph first: each road adds 1 to the degree of both endpoints. After `0-1`: `degree[0] = 1`, `degree[1] = 1`, and the adjacency sets record the edge in both directions.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [1, 1, 0, 0],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "matrix",
              label: "adj",
              rows: [
                [0, 1, 0, 0],
                [1, 0, 0, 0],
                [0, 0, 0, 0],
                [0, 0, 0, 0],
              ],
              states: { "0,1": "active", "1,0": "active" },
              caption: "1 = there is a road between the two cities",
            },
          ],
        },
        {
          title: "After all four roads",
          body:
            "Degrees end up `[2, 3, 1, 2]` - city 1 has the most roads. The adjacency matrix is symmetric because every road is stored at both endpoints.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [2, 3, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "matrix",
              label: "adj",
              rows: [
                [0, 1, 0, 1],
                [1, 0, 1, 1],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: {
                "0,1": "found",
                "0,3": "found",
                "1,0": "found",
                "1,2": "found",
                "1,3": "found",
                "2,1": "found",
                "3,0": "found",
                "3,1": "found",
              },
            },
          ],
        },
        {
          title: "Pair (0, 1): 2 + 3 = 5",
          body:
            "For any pair, start with `degree[i] + degree[j]`: the roads touching 0 plus the roads touching 1, counted separately. Here `2 + 3 = 5`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [2, 3, 1, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "matrix",
              label: "adj",
              rows: [
                [0, 1, 0, 1],
                [1, 0, 1, 1],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,1": "compare", "1,0": "compare" },
            },
          ],
        },
        {
          title: "Shared road → 5 − 1 = 4",
          body:
            "Road `0-1` was counted twice - once in each degree - because it touches both cities. `adj[0]` contains 1, so `shared = 1` and the true rank is `5 - 1 = 4`.\n\nAny other road touches at most one of the two cities, so nothing else is double-counted.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "adj",
              rows: [
                [0, 1, 0, 1],
                [1, 0, 1, 1],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "0,1": "found", "1,0": "found" },
            },
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdictText: "rank of pair (0, 1)",
            },
            { kind: "vars", items: [{ name: "shared", value: "1", state: "active" }] },
          ],
        },
        {
          title: "best = 4 after the first pair",
          body: "No other pair has been scored yet, so `best` takes the value 4.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [{ kind: "vars", items: [{ name: "best", value: "0 → 4", state: "new" }] }],
        },
        {
          title: "Pair (0, 2): 2 + 1 = 3",
          body:
            "City 2 has degree 1 and there is no road `0-2`, so nothing is subtracted: rank 3.\n\n`max(4, 3)` stays 4.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [2, 3, 1, 2],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-small",
              verdictText: "3 < best 4",
            },
          ],
        },
        {
          title: "Pair (1, 3): 3 + 2 − 1 = 4",
          body:
            "The two highest degrees again, but `1-3` is a road, so subtract one: `3 + 2 - 1 = 4`. It ties `best`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [2, 3, 1, 2],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3 + 2", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "Return the best rank: 4",
          body:
            "Every pair has been scored; the maximum was 4.\n\nBuilding the graph costs O(m), and the pair loop costs O(n²) - much better than re-scanning all roads for every pair.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "O(n² + m) time · O(n + m) space" },
          ],
        },
      ],
    },
    {
      id: "sort-top-candidates",
      name: "Sort + top candidates",
      tagline: "The best pair must involve one of the highest degrees - so check only those cities.",
      time: "O(m + n log n + k²)",
      space: "O(n + m)",
      pseudocode: [
        "degree, adj = build from roads",
        "order = sorted(range(n), key=lambda x: -degree[x])",
        "cutoff = degree[order[1]]",
        "cands = [x for x in order if degree[x] >= cutoff]",
        "best = 0",
        "for i in range(len(cands)):",
        "    for j in range(i + 1, len(cands)):",
        "        shared = 1 if cands[j] in adj[cands[i]] else 0",
        "        rank = degree[cands[i]] + degree[cands[j]] - shared",
        "        best = max(best, rank)",
        "        if best == degree[order[0]] + degree[order[1]]:",
        "            return best",
        "return best",
      ],
      code: `def maximal_network_rank(n, roads):
    degree = [0] * n
    adj = [set() for _ in range(n)]
    for u, v in roads:
        degree[u] += 1
        degree[v] += 1
        adj[u].add(v)
        adj[v].add(u)
    order = sorted(range(n), key=lambda x: -degree[x])
    cutoff = degree[order[1]]
    cands = [x for x in order if degree[x] >= cutoff]
    best = 0
    for i in range(len(cands)):
        for j in range(i + 1, len(cands)):
            u, v = cands[i], cands[j]
            rank = degree[u] + degree[v] - (1 if v in adj[u] else 0)
            best = max(best, rank)
            if best == degree[order[0]] + degree[order[1]]:
                return best
    return best`,
      steps: [
        {
          title: "Degrees built from roads",
          body:
            "The graph is built exactly as before: `degree = [2, 3, 1, 2]` and every road stored in both adjacency sets.\n\nThe new idea starts from one bound: `rank(i, j) ≤ degree[i] + degree[j]`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "degree", values: [2, 3, 1, 2] },
            {
              kind: "matrix",
              label: "adj",
              rows: [
                [0, 1, 0, 1],
                [1, 0, 1, 1],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: {
                "0,1": "found",
                "0,3": "found",
                "1,0": "found",
                "1,2": "found",
                "1,3": "found",
                "2,1": "found",
                "3,0": "found",
                "3,1": "found",
              },
            },
          ],
        },
        {
          title: "Sort cities by degree",
          body:
            "Order the cities from highest degree to lowest: city 1 (degree 3), then cities 0 and 3 (degree 2), then city 2 (degree 1).\n\nOnly the front of this order can produce the maximum.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [1, 0, 3, 2],
              caption: "degrees in this order: 3, 2, 2, 1",
            },
          ],
        },
        {
          title: "cutoff = second-highest degree",
          body:
            "The best possible degree sum is `degree[order[0]] + degree[order[1]] = 3 + 2 = 5`. Any pair whose smaller degree is below 2 scores at most `3 + 1 = 4`.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "order[0]", value: "1 (deg 3)" },
                { name: "order[1]", value: "0 (deg 2)" },
                { name: "cutoff", value: "2", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdictText: "best possible degree sum",
            },
          ],
        },
        {
          title: "Candidates: degree ≥ 2",
          body:
            "Keep cities 1, 0 and 3; city 2 with degree 1 is dropped. The candidate list has length 3, so only 3 pairs remain instead of 6.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [1, 0, 3, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
            },
            {
              kind: "array",
              label: "cands",
              values: [1, 0, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Why dropping city 2 is safe",
          body:
            "The top two cities alone guarantee at least `5 - 1 = 4` (their rank is 5 if unconnected, 4 if connected).\n\nA pair involving city 2 has rank at most `1 + 3 = 4`, so it can only tie - never beat. Since we only need the maximum value, city 2 can be ignored.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-small",
              verdictText: "at most a tie with the guaranteed 4",
            },
            { kind: "vars", items: [{ name: "guaranteed", value: "≥ 4", state: "found" }] },
          ],
        },
        {
          title: "Pair (1, 0): 3 + 2 − 1 = 4",
          body:
            "Check candidates in order. Cities 1 and 0 are connected (`adj[1]` contains 0), so `3 + 2 - 1 = 4` and `best = 4`.\n\nThe early-exit target is 5; 4 is not enough yet.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "cands",
              values: [1, 0, 3],
              pointers: [
                { name: "u", index: 0 },
                { name: "v", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3 + 2", op: "−", right: "1", result: "4" },
            {
              kind: "matrix",
              label: "adj",
              rows: [
                [0, 1, 0, 1],
                [1, 0, 1, 1],
                [0, 1, 0, 0],
                [1, 1, 0, 0],
              ],
              states: { "1,0": "found", "0,1": "found" },
            },
          ],
        },
        {
          title: "Pair (1, 3): another 4",
          body: "Cities 1 and 3 are also connected: `3 + 2 - 1 = 4`. `best` stays 4.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "cands",
              values: [1, 0, 3],
              pointers: [
                { name: "u", index: 0 },
                { name: "v", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3 + 2", op: "−", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Pair (0, 3): 2 + 2 − 1 = 3",
          body: "The last candidate pair: `0-3` is a road, so `2 + 2 - 1 = 3`. Still below 4.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "cands",
              values: [1, 0, 3],
              pointers: [
                { name: "u", index: 1 },
                { name: "v", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2 + 2",
              op: "−",
              right: "1",
              result: "3",
              verdict: "too-small",
              verdictText: "best stays 4",
            },
          ],
        },
        {
          title: "No pair reached 5 → return 4",
          body:
            "The early exit `best == 5` never fired, so the loop ends and returns `best = 4`.\n\nIn graphs where the top two cities are not connected, the first pair already returns 5 - that is the win of this approach.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "O(m + n log n + k²) · only 3 pairs checked",
            },
          ],
        },
      ],
    },
  ],
};
