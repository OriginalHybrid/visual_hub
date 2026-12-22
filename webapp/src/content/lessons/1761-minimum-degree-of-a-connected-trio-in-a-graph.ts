import type { Lesson } from "../../lib/types";

export const minimumDegreeOfAConnectedTrioInAGraph: Lesson = {
  question: 1761,
  statement:
    "Given an undirected graph with `n` vertices numbered 1 to `n` and an edge list `edges`, a trio is a set of three distinct vertices that are pairwise connected. The degree of a trio is the sum of its three vertex degrees minus 6 - the trio's own edges are counted twice. Return the minimum trio degree, or -1 if no trio exists.",
  example: {
    input: "n = 6, edges = [[1,2],[1,3],[3,2],[4,1],[5,2],[3,6]]",
    output: "3",
    explanation:
      "The only trio is {1, 2, 3}. Vertices 1, 2 and 3 each have degree 3, so the trio degree is 3 + 3 + 3 - 6 = 3.",
  },
  tags: ["Graph", "Enumeration"],
  approaches: [
    {
      id: "brute-force-triples",
      name: "Brute force triples",
      tagline: "Try every set of three vertices and keep the ones where all three edges exist.",
      time: "O(n³ + m)",
      space: "O(n²)",
      pseudocode: [
        "connected = (n+1) × (n+1) matrix of False",
        "degree = [0] * (n+1)",
        "for u, v in edges:",
        "    connected[u][v] = connected[v][u] = True",
        "    degree[u] += 1;  degree[v] += 1",
        "best = infinity",
        "for u in 1..n:",
        "    for v in u+1..n:",
        "        for w in v+1..n:",
        "            if connected[u][v] and connected[v][w] and connected[u][w]:",
        "                best = min(best, degree[u] + degree[v] + degree[w] - 6)",
        "return -1 if best == infinity else best",
      ],
      code: `def min_trio_degree(n, edges):
    connected = [[False] * (n + 1) for _ in range(n + 1)]
    degree = [0] * (n + 1)
    for u, v in edges:
        connected[u][v] = connected[v][u] = True
        degree[u] += 1
        degree[v] += 1
    best = float("inf")
    for u in range(1, n + 1):
        for v in range(u + 1, n + 1):
            for w in range(v + 1, n + 1):
                if connected[u][v] and connected[v][w] and connected[u][w]:
                    best = min(best, degree[u] + degree[v] + degree[w] - 6)
    return -1 if best == float("inf") else best`,
      steps: [
        {
          title: "Build the matrix and degrees",
          body:
            "Every edge writes two symmetric cells in `connected` and bumps both endpoint degrees. After all six edges, vertex 1 has degree 3 (neighbors 2, 3, 4) while the leaves 4, 5 and 6 have degree 1.\n\nThe matrix is the price for the simple check later: testing an edge becomes one cell lookup.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "connected",
              rows: [
                [0, 1, 1, 1, 0, 0],
                [1, 0, 1, 0, 1, 0],
                [1, 1, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0],
                [0, 1, 0, 0, 0, 0],
                [0, 0, 1, 0, 0, 0],
              ],
              caption: "row u, column v = 1 means edge u-v (vertices 1..6)",
            },
            {
              kind: "vars",
              items: [
                { name: "degree[1]", value: "3" },
                { name: "degree[2]", value: "3" },
                { name: "degree[3]", value: "3" },
                { name: "degree[4]", value: "1" },
                { name: "degree[5]", value: "1" },
                { name: "degree[6]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "First triple: (1, 2, 3)",
          body:
            "The three nested loops visit every triple with `u < v < w`, starting with {1, 2, 3}. A trio needs all three pairs as edges: 1-2, 1-3 and 2-3.\n\nLook each pair up in the matrix - all three cells hold 1, so this triple is a trio.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "connected",
              rows: [
                [0, 1, 1, 1, 0, 0],
                [1, 0, 1, 0, 1, 0],
                [1, 1, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0],
                [0, 1, 0, 0, 0, 0],
                [0, 0, 1, 0, 0, 0],
              ],
              states: { "0,1": "active", "0,2": "active", "1,2": "active" },
              caption: "pairs checked: (1,2), (1,3), (2,3)",
            },
            {
              kind: "vars",
              items: [
                { name: "edge 1-2", value: "yes", state: "found" },
                { name: "edge 1-3", value: "yes", state: "found" },
                { name: "edge 2-3", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Degree = 3 + 3 + 3 − 6 = 3",
          body:
            "Each of the trio's three edges appears twice in the degree sum - once at each endpoint - so subtract 6. `3 + 3 + 3 − 6 = 3`, the first candidate: `best = 3`.\n\nA trio degree is never negative: each vertex already owns the two trio edges it participates in.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "trio degree",
              left: "3 + 3 + 3",
              op: "−",
              right: "6",
              result: "3",
            },
            {
              kind: "matrix",
              label: "connected",
              rows: [
                [0, 1, 1, 1, 0, 0],
                [1, 0, 1, 0, 1, 0],
                [1, 1, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0],
                [0, 1, 0, 0, 0, 0],
                [0, 0, 1, 0, 0, 0],
              ],
              states: { "0,1": "found", "0,2": "found", "1,2": "found" },
              caption: "the three edges of trio {1, 2, 3}",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "(1, 2, 4): edge 2-4 is missing",
          body:
            "The next triple is {1, 2, 4}. Pairs 1-2 and 1-4 exist, but 2-4 does not - the cell at row 2, column 4 is 0.\n\nThe condition fails on the missing edge, so no degree is computed for this triple.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "connected",
              rows: [
                [0, 1, 1, 1, 0, 0],
                [1, 0, 1, 0, 1, 0],
                [1, 1, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0],
                [0, 1, 0, 0, 0, 0],
                [0, 0, 1, 0, 0, 0],
              ],
              states: { "0,1": "visited", "0,3": "visited", "1,3": "out" },
              caption: "pair (2,4) is 0 → not a trio",
            },
            {
              kind: "vars",
              items: [
                { name: "edge 2-4", value: "missing", state: "muted" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "(2, 3, 6): edge 2-6 is missing",
          body:
            "Later the loops reach {2, 3, 6}: 2-3 and 3-6 are edges, but 2-6 is not. The triple is discarded again.\n\nMost triples die this way - a trio needs all three pairs, so one missing edge is enough.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "connected",
              rows: [
                [0, 1, 1, 1, 0, 0],
                [1, 0, 1, 0, 1, 0],
                [1, 1, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0],
                [0, 1, 0, 0, 0, 0],
                [0, 0, 1, 0, 0, 0],
              ],
              states: { "1,2": "visited", "2,5": "visited", "1,5": "out" },
              caption: "pair (2,6) is 0 → not a trio",
            },
            {
              kind: "vars",
              items: [
                { name: "edge 2-6", value: "missing", state: "muted" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "All 20 triples checked, 3 stands",
          body:
            "There are C(6, 3) = 20 triples and only {1, 2, 3} passes all three edge tests. `best` is still 3, so the function returns it.\n\nIf the graph had no trio, `best` would still be infinity and the return would be -1.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "connected",
              rows: [
                [0, 1, 1, 1, 0, 0],
                [1, 0, 1, 0, 1, 0],
                [1, 1, 0, 0, 0, 1],
                [1, 0, 0, 0, 0, 0],
                [0, 1, 0, 0, 0, 0],
                [0, 0, 1, 0, 0, 0],
              ],
              states: { "0,1": "found", "0,2": "found", "1,2": "found" },
              caption: "the only trio in the graph",
            },
            { kind: "answer", label: "return", value: "3", sub: "minimum trio degree" },
          ],
        },
      ],
    },
    {
      id: "adjacency-sets",
      name: "Adjacency sets",
      tagline: "Store neighbors in sets, then grow a triangle from each vertex and two of its neighbors.",
      time: "O(n + m + Σ deg(u)²)",
      space: "O(n + m)",
      pseudocode: [
        "adj = [empty set for each vertex]",
        "degree = [0] * (n+1)",
        "for u, v in edges:",
        "    adj[min(u,v)].add(max(u,v))   # each edge stored once",
        "    degree[u] += 1;  degree[v] += 1",
        "best = infinity",
        "for u in 1..n:",
        "    for v in adj[u]:",
        "        for w in adj[u] with v < w:",
        "            if w in adj[v]:        # third edge exists",
        "                best = min(best, deg[u]+deg[v]+deg[w] - 6)",
        "return -1 if best == infinity else best",
      ],
      code: `def min_trio_degree(n, edges):
    adj = [set() for _ in range(n + 1)]
    degree = [0] * (n + 1)
    for u, v in edges:
        adj[min(u, v)].add(max(u, v))
        degree[u] += 1
        degree[v] += 1
    best = float("inf")
    for u in range(1, n + 1):
        for v in adj[u]:
            for w in adj[u]:
                if v < w and w in adj[v]:
                    best = min(best, degree[u] + degree[v] + degree[w] - 6)
    return best if best != float("inf") else -1`,
      steps: [
        {
          title: "Each edge stored once",
          body:
            "Build adjacency sets, but only from the smaller endpoint to the larger: `adj[min].add(max)`. Degrees still count the edge at both ends.\n\nWhy orient? A trio {u < v < w} is then discovered only when `u` is the outer loop vertex - no triangle is examined three times.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "adj · stored direction",
              entries: [
                { key: "1", value: "2, 3, 4", state: "active" },
                { key: "2", value: "3, 5" },
                { key: "3", value: "6" },
                { key: "4", value: "{}", state: "muted" },
                { key: "5", value: "{}", state: "muted" },
                { key: "6", value: "{}", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "degree[1..3]", value: "3" },
                { name: "degree[4..6]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "u = 1, v = 2, w = 3: 3 ∈ adj[2]",
          body:
            "With `u` fixed, take two neighbors from `adj[1]`: v = 2 and w = 3 (requiring `v < w` tries each pair once). The missing third edge is v-w, i.e. 2-3.\n\n`adj[2] = {3, 5}` contains 3, so {1, 2, 3} really is a triangle.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "2, 3, 4", state: "active" },
                { key: "2", value: "3, 5", state: "found" },
                { key: "3", value: "6", state: "found" },
                { key: "4", value: "{}", state: "muted" },
                { key: "5", value: "{}", state: "muted" },
                { key: "6", value: "{}", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "2" },
                { name: "w", value: "3" },
                { name: "w in adj[v]", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Degree again: 3 + 3 + 3 − 6 = 3",
          body:
            "A trio was found, so apply the same formula: sum the three degrees and subtract the 6 endpoint counts of its own edges.\n\n`best` becomes 3 - a real answer instead of infinity.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "trio degree",
              left: "3 + 3 + 3",
              op: "−",
              right: "6",
              result: "3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "w = 4: not in adj[2]",
          body:
            "The next pair from `adj[1]` is (2, 4). `adj[2]` only holds {3, 5}, so 4 is absent - no triangle, skip.\n\nEdges 1-2 and 1-4 are not enough; the triple also needs 2-4.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "2, 3, 4", state: "active" },
                { key: "2", value: "3, 5", state: "active" },
                { key: "3", value: "6" },
                { key: "4", value: "{}", state: "muted" },
                { key: "5", value: "{}", state: "muted" },
                { key: "6", value: "{}", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "2" },
                { name: "w", value: "4" },
                { name: "w in adj[v]", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "v = 3, w = 4: not in adj[3]",
          body:
            "Then v = 3, w = 4. `adj[3] = {6}`, so 4 is missing and the triple is dropped.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "2, 3, 4", state: "active" },
                { key: "2", value: "3, 5", state: "muted" },
                { key: "3", value: "6", state: "active" },
                { key: "4", value: "{}", state: "muted" },
                { key: "5", value: "{}", state: "muted" },
                { key: "6", value: "{}", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "3" },
                { name: "w", value: "4" },
                { name: "w in adj[v]", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "u = 2: pair (3, 5) fails",
          body:
            "Move to u = 2. Its only neighbor pair is (3, 5), and `adj[3] = {6}` does not contain 5.\n\nNo pair remains for u = 2, and u = 3 has a single neighbor, so no more triangles are possible.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "2, 3, 4", state: "muted" },
                { key: "2", value: "3, 5", state: "active" },
                { key: "3", value: "6", state: "active" },
                { key: "4", value: "{}", state: "muted" },
                { key: "5", value: "{}", state: "muted" },
                { key: "6", value: "{}", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "3" },
                { name: "w", value: "5" },
                { name: "w in adj[v]", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every candidate triangle was checked and `best` is 3, so return 3.\n\nThe cost is about deg(u)² checks per vertex instead of n² triples - on sparse graphs that is a huge win.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n + m + Σ deg²) time" }],
        },
      ],
    },
    {
      id: "degree-ordered-triangles",
      name: "Degree-ordered triangles",
      tagline: "Orient every edge from low degree to high degree; a triangle is then a common out-neighbor.",
      time: "O(m√m)",
      space: "O(n + m)",
      pseudocode: [
        "adj, degree = full adjacency sets and degrees",
        "out = [empty set for each vertex]",
        "for each edge (u, v), ordered by (degree, index):",
        "    out[lower].add(higher)        # low degree → high degree",
        "best = infinity",
        "for u in 1..n:",
        "    for v in out[u]:",
        "        for w in out[u] & out[v]:    # u→w and v→w: a triangle",
        "            best = min(best, deg[u]+deg[v]+deg[w] - 6)",
        "return -1 if best == infinity else best",
      ],
      code: `def min_trio_degree(n, edges):
    adj = [set() for _ in range(n + 1)]
    degree = [0] * (n + 1)
    for u, v in edges:
        adj[u].add(v)
        adj[v].add(u)
        degree[u] += 1
        degree[v] += 1
    out = [set() for _ in range(n + 1)]
    for u in range(1, n + 1):
        for v in adj[u]:
            if (degree[u], u) < (degree[v], v):
                out[u].add(v)
    best = float("inf")
    for u in range(1, n + 1):
        for v in out[u]:
            for w in out[u] & out[v]:
                best = min(best, degree[u] + degree[v] + degree[w] - 6)
    return best if best != float("inf") else -1`,
      steps: [
        {
          title: "Full adjacency and degrees",
          body:
            "Start with symmetric adjacency sets and the degree of every vertex - the same raw data as before. Vertices 1, 2, 3 have degree 3; vertices 4, 5, 6 have degree 1.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "2, 3, 4", state: "active" },
                { key: "2", value: "1, 3, 5" },
                { key: "3", value: "1, 2, 6" },
                { key: "4", value: "1" },
                { key: "5", value: "2" },
                { key: "6", value: "3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "degree[1..3]", value: "3" },
                { name: "degree[4..6]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Orient every edge low → high",
          body:
            "Keep each edge only at the endpoint with the smaller `(degree, index)`: 4→1, 5→2, 6→3 because the leaves have degree 1, and inside the degree-3 group 1→2, 1→3, 2→3 by index.\n\nEvery out-degree is now at most √(2m), which caps the intersections in the final loop.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "out · oriented adjacency",
              entries: [
                { key: "1", value: "2, 3", state: "active" },
                { key: "2", value: "3" },
                { key: "3", value: "{}", state: "muted" },
                { key: "4", value: "1" },
                { key: "5", value: "2" },
                { key: "6", value: "3" },
              ],
            },
          ],
        },
        {
          title: "u = 1, v = 2: intersect out-sets",
          body:
            "A triangle through directed edges u→v needs a w with u→w and v→w, so the candidates are exactly `out[u] & out[v]`.\n\n`out[1] & out[2] = {2, 3} & {3} = {3}` - w = 3 closes the triangle 1-2-3.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "out",
              entries: [
                { key: "1", value: "2, 3", state: "active" },
                { key: "2", value: "3", state: "found" },
                { key: "3", value: "{}", state: "muted" },
                { key: "4", value: "1", state: "muted" },
                { key: "5", value: "2", state: "muted" },
                { key: "6", value: "3", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "out[1] & out[2]", value: "{3}", state: "found" },
                { name: "w", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Degree = 3 + 3 + 3 − 6 = 3",
          body:
            "The triangle {1, 2, 3} is complete, so score it with the usual formula: `3 + 3 + 3 − 6 = 3`.\n\n`best` drops from infinity to 3.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "trio degree", left: "3 + 3 + 3", op: "−", right: "6", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "new" }] },
          ],
        },
        {
          title: "u = 1, v = 3: empty intersection",
          body:
            "`out[1] & out[3] = {2, 3} & {} = {}`. Vertex 3 points at nothing, so it can never be the middle vertex of a triangle.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "out",
              entries: [
                { key: "1", value: "2, 3", state: "active" },
                { key: "2", value: "3", state: "muted" },
                { key: "3", value: "{}", state: "active" },
                { key: "4", value: "1", state: "muted" },
                { key: "5", value: "2", state: "muted" },
                { key: "6", value: "3", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "out[1] & out[3]", value: "{}", state: "muted" }],
            },
          ],
        },
        {
          title: "Every other start is empty too",
          body:
            "u = 2: `{3} & {} = {}`. u = 4: `{1} & {2, 3} = {}`. u = 5: `{2} & {3} = {}`. u = 6: `{3} & {} = {}`. No other triangle exists.\n\nOrientating by degree is what keeps these intersections tiny even on dense graphs.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "out[2] & out[3]", value: "{}", state: "muted" },
                { name: "out[4] & out[1]", value: "{}", state: "muted" },
                { name: "out[5] & out[2]", value: "{}", state: "muted" },
                { name: "out[6] & out[3]", value: "{}", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "out",
              entries: [
                { key: "1", value: "2, 3" },
                { key: "2", value: "3" },
                { key: "3", value: "{}" },
                { key: "4", value: "1", state: "active" },
                { key: "5", value: "2", state: "active" },
                { key: "6", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The minimum triangle degree is 3, so return 3. With the degree orientation each triangle is visited once and the total work is O(m√m).",
          pseudoLine: 10,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(m√m) time · O(n + m) space" }],
        },
      ],
    },
  ],
};
