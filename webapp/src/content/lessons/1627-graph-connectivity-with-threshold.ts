import type { Lesson } from "../../lib/types";

export const graphConnectivityWithThreshold: Lesson = {
  question: 1627,
  statement:
    "There are `n` cities labeled `1` to `n`. Two cities `a` and `b` are directly connected when they share a common divisor `z` with `z > threshold` - that is, when `gcd(a, b) > threshold`. For each query `[a, b]`, return `true` if the two cities are connected directly or through other cities, otherwise `false`.",
  example: {
    input: "n = 6, threshold = 2, queries = [[1,4],[2,5],[3,6]]",
    output: "[false, false, true]",
    explanation:
      "Only 3 and 6 share a divisor greater than 2 (both are divisible by 3), so only the third query is connected.",
  },
  tags: ["Union Find", "Math", "Number Theory"],
  approaches: [
    {
      id: "all-pairs-dfs",
      name: "All pairs + DFS",
      tagline: "Test every pair with gcd to build the graph, then walk it once per query.",
      time: "O(n² log n + q(n + e))",
      space: "O(n + e)",
      pseudocode: [
        "graph = empty adjacency lists for cities 1..n",
        "for a in 1..n:",
        "    for b in a+1..n:",
        "        if gcd(a, b) > threshold:",
        "            add edge a - b",
        "def can_reach(src, dst):              # plain DFS",
        "    walk from src following edges",
        "    return true if dst was seen",
        "return [can_reach(a, b) for each query]",
      ],
      code: `from math import gcd

def are_connected(n, threshold, queries):
    graph = [[] for _ in range(n + 1)]
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            if gcd(a, b) > threshold:
                graph[a].append(b)
                graph[b].append(a)

    def can_reach(src, dst):
        seen, stack = {src}, [src]
        while stack:
            u = stack.pop()
            for v in graph[u]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
        return dst in seen

    return [can_reach(a, b) for a, b in queries]`,
      steps: [
        {
          title: "Every pair, then every query",
          body:
            "Two cities are directly connected when `gcd(a, b) > threshold` - a shared divisor bigger than the threshold. Since `gcd` is the largest common divisor, the two rules are exactly the same.\n\nThe literal plan: a double loop over all pairs fills the graph, then a small DFS answers each query.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["1", "2", "3", "4", "5", "6"],
              caption: "cell label = city number",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "threshold", value: "2" },
                { name: "queries", value: "[[1,4], [2,5], [3,6]]" },
              ],
            },
          ],
        },
        {
          title: "Pair (1, 2): gcd = 1",
          body:
            "Start with `a = 1`, `b = 2`. The only common divisor of 1 and 2 is 1, so `gcd(1, 2) = 1`.\n\nCompare: `1 > 2` is false - no edge is added, the pair is dismissed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["1", "2", "3", "4", "5", "6"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "gcd = 1", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "gcd(1, 2)", value: "1" },
                { name: "1 > 2", value: "False → no edge", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pair (2, 4): gcd = 2",
          body:
            "`a = 2`, `b = 4`: both are even, so `gcd(2, 4) = 2` - the first real candidate.\n\nBut the comparison is strict: `2 > 2` is false. A common divisor exactly equal to the threshold does **not** connect the cities.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["1", "2", "3", "4", "5", "6"],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "a", index: 1 },
                { name: "b", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "gcd = 2", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "gcd(2, 4)", value: "2" },
                { name: "2 > 2", value: "False → no edge", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pair (3, 6): gcd = 3 → edge",
          body:
            "`a = 3`, `b = 6`: both divisible by 3, so `gcd(3, 6) = 3`.\n\nNow `3 > 2` is true - append 6 to `graph[3]` and 3 to `graph[6]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["1", "2", "3", "4", "5", "6"],
              states: { 2: "found", 5: "found" },
              pointers: [
                { name: "a", index: 2, tone: "mint" },
                { name: "b", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 5, label: "gcd = 3", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "graph (new edges)",
              entries: [
                { key: "3", value: "[6]", state: "new" },
                { key: "6", value: "[3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "15 pairs checked, one edge",
          body:
            "The gcd table for every pair shows why only one edge survives: every other gcd is 1 or 2, and the diagonal (a city with itself) is not a pair at all.\n\nThe graph is a single edge 3-6 - cities 1, 2, 4 and 5 are isolated.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "gcd(a, b)",
              rows: [
                [1, 1, 1, 1, 1, 1],
                [1, 2, 1, 2, 1, 2],
                [1, 1, 3, 1, 1, 3],
                [1, 2, 1, 4, 1, 2],
                [1, 1, 1, 1, 5, 1],
                [1, 2, 3, 2, 1, 6],
              ],
              states: {
                "0,0": "muted",
                "1,1": "muted",
                "2,2": "muted",
                "3,3": "muted",
                "4,4": "muted",
                "5,5": "muted",
                "2,5": "found",
                "5,2": "found",
              },
              caption: "row a = 1..6, column b = 1..6 · only gcd 3 beats the threshold",
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "1", value: "[]", state: "muted" },
                { key: "2", value: "[]", state: "muted" },
                { key: "3", value: "[6]", state: "found" },
                { key: "4", value: "[]", state: "muted" },
                { key: "5", value: "[]", state: "muted" },
                { key: "6", value: "[3]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Query [1, 4]: walk from 1",
          body:
            "Seed `seen = {1}` and a stack with city 1. Pop 1: `graph[1]` is empty, so nothing is pushed and the stack dies.\n\nCity 4 never enters `seen`, so the query answers `false`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["[1, 4]", "[2, 5]", "[3, 6]"],
              indexLabels: ["q1", "q2", "q3"],
              states: { 0: "active", 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["1", "2", "3", "4", "5", "6"],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "src", index: 0 },
                { name: "dst", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{1}" },
                { name: "neighbours of 1", value: "none", state: "muted" },
                { name: "4 in seen", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Query [2, 5]: walk from 2",
          body:
            "Same story: `seen = {2}`, pop 2, `graph[2]` is empty. The stack empties without reaching 5.\n\n`5 in seen` is false → `false`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["[1, 4]", "[2, 5]", "[3, 6]"],
              indexLabels: ["q1", "q2", "q3"],
              states: { 0: "out", 1: "active", 2: "muted" },
            },
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["1", "2", "3", "4", "5", "6"],
              states: { 1: "active", 4: "compare", 0: "out" },
              pointers: [
                { name: "src", index: 1 },
                { name: "dst", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{2}" },
                { name: "neighbours of 2", value: "none", state: "muted" },
                { name: "5 in seen", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Query [3, 6]: follow the edge",
          body:
            "`seen = {3}`, pop 3 - this time `graph[3] = [6]`, so 6 is pushed into `seen`. It is exactly the target.\n\n`6 in seen` is true → the query answers `true`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["[1, 4]", "[2, 5]", "[3, 6]"],
              indexLabels: ["q1", "q2", "q3"],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["1", "2", "3", "4", "5", "6"],
              states: { 2: "found", 5: "found" },
              pointers: [
                { name: "src", index: 2, tone: "mint" },
                { name: "dst", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 5, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{3, 6}", state: "found" },
                { name: "6 in seen", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [false, false, true]",
          body:
            "Three queries, three independent DFS walks: two find nothing, one follows the single edge.\n\nCorrect - but wasteful twice over: n²/2 pairs are tested to build the graph, and every query re-walks it from scratch.",
          pseudoLine: 9,
          codeLine: 21,
          note: {
            kind: "warn",
            title: "Where the time goes",
            text: "The pair scan alone is O(n² log n) gcd computations; even with a sparse graph each query can cost O(n + e). Both halves get fixed in the next two approaches.",
          },
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["[1, 4]", "[2, 5]", "[3, 6]"],
              indexLabels: ["q1", "q2", "q3"],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[false, false, true]", sub: "same graph walked three times" },
          ],
        },
      ],
    },
    {
      id: "sieve-dfs",
      name: "Sieve the multiples + DFS",
      tagline: "Grow the graph from divisors instead of pairs: every z links all of its multiples.",
      time: "O(n log n + q(n + e))",
      space: "O(n + e)",
      pseudocode: [
        "graph = empty adjacency lists for cities 1..n",
        "for z in threshold+1..n:",
        "    for m = 2z, 3z, ... <= n:",
        "        add edge z - m",
        "can_reach(src, dst):                 # same DFS as before",
        "    walk from src following edges",
        "return [can_reach(a, b) for each query]",
      ],
      code: `def are_connected(n, threshold, queries):
    graph = [[] for _ in range(n + 1)]
    for z in range(threshold + 1, n + 1):
        for m in range(2 * z, n + 1, z):
            graph[z].append(m)
            graph[m].append(z)

    def can_reach(src, dst):
        seen, stack = {src}, [src]
        while stack:
            u = stack.pop()
            for v in graph[u]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
        return dst in seen

    return [can_reach(a, b) for a, b in queries]`,
      steps: [
        {
          title: "Only z > threshold can connect",
          body:
            "Flip the perspective: instead of asking about pairs, grow the graph from divisors. If `z` divides both a and b, then a and b are both multiples of z - so z can link them.\n\nz must beat the threshold, so start at `threshold + 1 = 3`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["1", "2", "3", "4", "5", "6"],
              states: { 2: "active", 5: "active" },
              caption: "multiples of z = 3 are highlighted",
            },
            {
              kind: "vars",
              items: [
                { name: "z", value: "3" },
                { name: "inner loop", value: "m = 6, 9, 12, ... ≤ 6" },
              ],
            },
          ],
        },
        {
          title: "z = 3 links its multiple 6",
          body:
            "The inner loop visits `2z = 6`, `3z = 9`, ... while `m <= n`. Only 6 fits, so the edge 3-6 is added - the same edge the pair scan found after 15 gcd tests.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["1", "2", "3", "4", "5", "6"],
              states: { 2: "active", 5: "compare" },
              pointers: [{ name: "z", index: 2 }],
              connectors: [{ from: 2, to: 5, label: "z divides 6", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "3", value: "[6]", state: "new" },
                { key: "6", value: "[3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "z = 4: first multiple is 8",
          body:
            "`2z = 8` is already larger than `n = 6`, so `range(8, 7, 4)` is empty - nothing to link this round.\n\nz = 5 gives 10 and z = 6 gives 12: also past the end.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cities",
              values: [1, 2, 3, 4, 5, 6],
              indexLabels: ["1", "2", "3", "4", "5", "6"],
              states: { 3: "active" },
              pointers: [{ name: "z", index: 3 }],
              caption: "multiples of 4 within 1..6: none (4 itself is not a link)",
            },
            {
              kind: "vars",
              items: [
                { name: "2z", value: "8" },
                { name: "8 <= 6", value: "False → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "One edge, same graph",
          body:
            "The sieve produced exactly the adjacency the pair scan did, without ever looking at an unrelated pair. The work is `n/3 + n/4 + ... ≈ n ln n` multiple visits, not `n²/2` pairs.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "1", value: "[]", state: "muted" },
                { key: "2", value: "[]", state: "muted" },
                { key: "3", value: "[6]", state: "found" },
                { key: "4", value: "[]", state: "muted" },
                { key: "5", value: "[]", state: "muted" },
                { key: "6", value: "[3]", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "edges", value: "1" },
                { name: "harmonic sum", value: "n·(1/3 + 1/4 + ...) ≈ n ln n" },
              ],
            },
          ],
        },
        {
          title: "Queries: DFS again",
          body:
            "The graph is identical, so the walks are identical: [1,4] and [2,5] hit isolated cities → false, while [3,6] follows the 3-6 edge → true.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["[1, 4]", "[2, 5]", "[3, 6]"],
              indexLabels: ["q1", "q2", "q3"],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "q1 result", value: "false", state: "muted" },
                { name: "q2 result", value: "false", state: "muted" },
                { name: "q3 result", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [false, false, true]",
          body:
            "Same answers, cheaper graph construction. But each query still starts its own DFS - with many queries that repeated walk becomes the bottleneck.",
          pseudoLine: 7,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why the sieve is exact",
            text: "If gcd(a, b) = d > threshold, then at z = d both a and b are multiples and both get linked to d. Conversely every sieve edge joins a number to its divisor, which is > threshold. So connectivity is exactly the same.",
          },
          visual: [{ kind: "answer", label: "return", value: "[false, false, true]", sub: "O(n log n) edge work · queries still O(n + e) each" }],
        },
      ],
    },
    {
      id: "union-find-multiples",
      name: "Union-find over multiples",
      tagline: "Union each z with its multiples once; every query is then just find(a) == find(b).",
      time: "O((n log n + q) · α(n))",
      space: "O(n)",
      pseudocode: [
        "parent = [0..n]; rank = [0] * (n+1)   # every city its own root",
        "find(x):",
        "    while parent[x] != x:",
        "        parent[x] = parent[parent[x]]  # path halving",
        "        x = parent[x]",
        "    return x",
        "union(x, y):",
        "    x, y = find(x), find(y)",
        "    if x == y: return                 # already one component",
        "    if rank[x] < rank[y]: swap x, y   # keep the taller tree",
        "    parent[y] = x",
        "    if rank[x] == rank[y]: rank[x] += 1",
        "for z in threshold+1..n:",
        "    for m = 2z, 3z, ... <= n:",
        "        union(z, m)",
        "return [find(a) == find(b) for each query]",
      ],
      code: `def are_connected(n, threshold, queries):
    parent, rank = list(range(n + 1)), [0] * (n + 1)

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]      # path halving
            x = parent[x]
        return x

    def union(x, y):
        x, y = find(x), find(y)
        if x == y:
            return
        if rank[x] < rank[y]:
            x, y = y, x
        parent[y] = x
        if rank[x] == rank[y]:
            rank[x] += 1

    for z in range(threshold + 1, n + 1):
        for m in range(2 * z, n + 1, z):
            union(z, m)
    return [find(a) == find(b) for a, b in queries]`,
      steps: [
        {
          title: "Every city is its own root",
          body:
            "A disjoint set keeps one `parent` pointer per city. Initially `parent[i] = i`: six separate components, no edges needed yet.\n\n`find(x)` climbs parent pointers to the root; `union(x, y)` makes two roots share one root. Queries then compare roots instead of walking the whole graph.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3, 4, 5, 6],
              caption: "index = city · index 0 is unused · value = its parent",
            },
            {
              kind: "vars",
              items: [
                { name: "rank", value: "[0, 0, 0, 0, 0, 0, 0]" },
                { name: "components", value: "6" },
                { name: "threshold", value: "2" },
              ],
            },
          ],
        },
        {
          title: "union(3, 6): find both roots",
          body:
            "z = 3 and its multiple m = 6. Before joining anything, look up the roots: `find(3) = 3` and `find(6) = 6`.\n\nThey differ, so the two cities really are in different components and a union is needed.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3, 4, 5, 6],
              states: { 3: "active", 6: "active" },
              pointers: [
                { name: "find(3)", index: 3 },
                { name: "find(6)", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "root(3)", value: "3" },
                { name: "root(6)", value: "6" },
                { name: "same?", value: "No → union", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Attach 6 under 3",
          body:
            "Both roots have rank 0, so either can win: set `parent[6] = 3` and bump `rank[3]` to 1.\n\nCities 3 and 6 now share a root - one component fewer.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3, 4, 5, 3],
              states: { 3: "found", 6: "found" },
              pointers: [{ name: "new root", index: 3, tone: "mint" }],
              connectors: [{ from: 6, to: 3, label: "parent", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "rank[3]", value: "1", state: "new" },
                { name: "components", value: "5" },
              ],
            },
          ],
        },
        {
          title: "z = 4: no multiples left",
          body:
            "`range(2z, n+1, z)` with z = 4 starts at 8 - past 6. The inner loop body never runs, so nothing is unioned.\n\nThe same is true for z = 5 and z = 6.",
          pseudoLine: 14,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3, 4, 5, 3],
              states: { 4: "active" },
              pointers: [{ name: "z", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "2z", value: "8" },
                { name: "8 <= 6", value: "False → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Final forest: {3, 6} and four singles",
          body:
            "After the loops the parent array is `[0, 1, 2, 3, 4, 5, 3]`: city 6 points at 3, everything else is its own root.\n\nThe component sizes are 2 for the 3-6 pair and 1 for each other city.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "bars",
              label: "component size per city",
              values: [1, 1, 2, 1, 1, 2],
              states: { 2: "found", 5: "found" },
              caption: "cities 3 and 6 belong to the same size-2 component",
            },
            {
              kind: "hash",
              label: "roots",
              entries: [
                { key: "1", value: "root 1" },
                { key: "2", value: "root 2" },
                { key: "3", value: "root 3 ← 6" },
                { key: "4", value: "root 4" },
                { key: "5", value: "root 5" },
              ],
            },
          ],
        },
        {
          title: "Queries [1, 4] and [2, 5]: different roots",
          body:
            "`find(1) = 1` and `find(4) = 4` - different roots, so `[1, 4]` is `false`. Likewise `find(2) = 2` and `find(5) = 5` → `false`.\n\nNo walking, just two lookups per query.",
          pseudoLine: 16,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3, 4, 5, 3],
              states: { 1: "active", 4: "compare", 2: "muted", 5: "muted" },
              pointers: [
                { name: "find(1)", index: 1 },
                { name: "find(4)", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "1 == 4", value: "False", state: "muted" },
                { name: "2 == 5", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Query [3, 6]: find(6) climbs to 3",
          body:
            "`find(3) = 3` at once. For 6: `parent[6] = 3 != 6`, so the loop follows the pointer: `parent[6] = parent[parent[6]] = parent[3] = 3`, then `x = 3` and `parent[3] == 3` stops.\n\nPath halving keeps the tree flat, so this climb is short.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3, 4, 5, 3],
              states: { 6: "active", 3: "found" },
              pointers: [{ name: "find(6)", index: 6 }],
              connectors: [{ from: 6, to: 3, label: "parent[6] = 3", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "find(3)", value: "3" },
                { name: "find(6)", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [false, false, true]",
          body:
            "Root 3 equals root 3 → the third query is `true`. Each query is now two `find` calls, and all the graph work happened once, up front.\n\nThe sieve costs O(n log n) unions; with path halving and union by rank each operation is amortised O(α(n)), effectively constant.",
          pseudoLine: 16,
          codeLine: 23,
          note: {
            kind: "tip",
            title: "Why this is the optimal pattern",
            text: "Union-find answers connectivity incrementally. Any number of extra queries cost O(α(n)) each - the graph is never re-walked.",
          },
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["[1, 4]", "[2, 5]", "[3, 6]"],
              indexLabels: ["q1", "q2", "q3"],
              states: { 0: "out", 1: "out", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[false, false, true]", sub: "O((n log n + q) · α(n))" },
          ],
        },
      ],
    },
  ],
};
