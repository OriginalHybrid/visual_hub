import type { Lesson } from "../../lib/types";

export const findCriticalAndPseudoCriticalEdges: Lesson = {
  question: 1489,
  statement:
    "Given `n` vertices and `edges` where `edges[i] = [u, v, w]`, return `[[critical], [pseudo-critical]]`: an edge is **critical** if it appears in every minimum spanning tree, and **pseudo-critical** if it appears in at least one MST but not in all of them. Edges are identified by their index.",
  example: {
    input: "n = 5, edges = [[0,1,1],[1,2,1],[2,3,2],[0,3,2],[0,4,3],[3,4,3],[1,4,6]]",
    output: "[[0, 1], [2, 3, 4, 5]]",
    explanation:
      "The MST weighs 7. Without edge 0 (or 1) the cheapest tree costs 8, so both are critical. Edges 2-5 each appear in some MST of weight 7 but not all, while edge 6 (weight 6) is never worth taking.",
  },
  tags: ["Union Find", "Graph", "Minimum Spanning Tree", "Sorting"],
  approaches: [
    {
      id: "enumerate-trees",
      name: "Enumerate every spanning tree",
      tagline: "The definition made literal: list spanning trees, keep the cheapest ones, and see which edges they share.",
      time: "O(2^E · E)",
      space: "O(2^E)",
      pseudocode: [
        "best, trees = inf, []",
        "for chosen in combinations(edge indices, n-1):",
        "    parent = [0 .. n-1]",
        "    total = sum of chosen weights",
        "    for i in chosen:",
        "        if find(u) == find(v): break    # cycle",
        "        union(u, v)",
        "    else:                              # no cycle: a spanning tree",
        "        if total < best: best, trees = total, [chosen]",
        "        elif total == best: trees.append(chosen)",
        "critical = edges in every tree",
        "pseudo = edges in some tree but not every one",
        "return [critical, pseudo]",
      ],
      code: `from itertools import combinations
def find_critical_and_pseudo(n, edges):
    m, best, trees = len(edges), float("inf"), []
    for chosen in combinations(range(m), n - 1):
        parent = list(range(n))
        def find(x):
            return x if parent[x] == x else find(parent[x])
        total = sum(edges[i][2] for i in chosen)
        for i in chosen:
            a, b = find(edges[i][0]), find(edges[i][1])
            if a == b:
                break
            parent[a] = b
        else:
            if total < best:
                best, trees = total, [chosen]
            elif total == best:
                trees.append(chosen)
    critical = [i for i in range(m) if all(i in t for t in trees)]
    pseudo = [i for i in range(m) if i not in critical and any(i in t for t in trees)]
    return [critical, pseudo]`,
      steps: [
        {
          title: "A spanning tree is n-1 edges",
          body:
            "A tree on `n = 5` vertices uses exactly `n - 1 = 4` edges, so the search space is every 4-edge subset: `C(7, 4) = 35` candidates.\n\nEach candidate is accepted only if the union-find never sees a cycle - with 4 edges and no cycle on 5 vertices, every vertex is automatically connected.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [0, 1, 1],
                [1, 2, 1],
                [2, 3, 2],
                [0, 3, 2],
                [0, 4, 3],
                [3, 4, 3],
                [1, 4, 6],
              ],
              caption: "row index = edge index · row = [u, v, w]",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "edges per tree", value: "4" },
                { name: "candidates", value: "C(7,4) = 35" },
                { name: "best", value: "∞", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "A cycle → reject",
          body:
            "Edges 0-1-2-3 connect 0-1, 1-2, 2-3 and 0-3. Union-find merges the first three, but for edge 3 both endpoints already trace back to root 3: `find(0) = 3` and `find(3) = 3`.\n\nEqual roots mean a cycle, so this subset is not a tree - even though its weight `1+1+2+2 = 6` is the smallest possible sum.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [0, 1, 1],
                [1, 2, 1],
                [2, 3, 2],
                [0, 3, 2],
                [0, 4, 3],
                [3, 4, 3],
                [1, 4, 6],
              ],
              states: {
                "0,0": "active", "0,1": "active", "0,2": "active",
                "1,0": "active", "1,1": "active", "1,2": "active",
                "2,0": "active", "2,1": "active", "2,2": "active",
                "3,0": "compare", "3,1": "compare", "3,2": "compare",
                "4,0": "muted", "4,1": "muted", "4,2": "muted",
                "5,0": "muted", "5,1": "muted", "5,2": "muted",
                "6,0": "muted", "6,1": "muted", "6,2": "muted",
              },
            },
            {
              kind: "array",
              label: "parent",
              values: [1, 2, 3, 3, 4],
              indexLabels: [0, 1, 2, 3, 4],
              connectors: [{ from: 0, to: 3, label: "find(0) = 3", tone: "amber" }],
              caption: "after edges 0, 1, 2",
            },
            {
              kind: "calc",
              left: "find(0)",
              op: "==",
              right: "find(3)",
              result: "3 == 3",
              verdict: "match",
              verdictText: "cycle → not a spanning tree",
            },
            { kind: "vars", items: [{ name: "total", value: "6", state: "muted" }] },
          ],
        },
        {
          title: "First tree: weight 7",
          body:
            "Swap edge 3 for edge 4 (0-4): no cycle appears and all five vertices are touched - a genuine spanning tree.\n\nIts weight is `1 + 1 + 2 + 3 = 7`, so `best` drops from ∞ to 7 and the tree is recorded.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [0, 1, 1],
                [1, 2, 1],
                [2, 3, 2],
                [0, 3, 2],
                [0, 4, 3],
                [3, 4, 3],
                [1, 4, 6],
              ],
              states: {
                "0,0": "found", "0,1": "found", "0,2": "found",
                "1,0": "found", "1,1": "found", "1,2": "found",
                "2,0": "found", "2,1": "found", "2,2": "found",
                "3,0": "muted", "3,1": "muted", "3,2": "muted",
                "4,0": "found", "4,1": "found", "4,2": "found",
                "5,0": "muted", "5,1": "muted", "5,2": "muted",
                "6,0": "muted", "6,1": "muted", "6,2": "muted",
              },
            },
            {
              kind: "hash",
              label: "min trees",
              entries: [{ key: "{0,1,2,4}", value: "weight 7", state: "new" }],
            },
            {
              kind: "calc",
              left: "7",
              op: "<",
              right: "∞",
              result: "True",
              verdict: "match",
              verdictText: "new champion → best = 7",
            },
          ],
        },
        {
          title: "Another weight-7 tree",
          body:
            "Edges 0, 1, 3, 4 form a tree as well: `0-1-2`, `0-3`, `0-4`. Its weight is also `1 + 1 + 2 + 3 = 7`.\n\n`7 < 7` is false, but `7 == 7` is true - so it is appended to the list of minimum trees instead of replacing anything.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "min trees",
              entries: [
                { key: "{0,1,2,4}", value: "weight 7" },
                { key: "{0,1,3,4}", value: "weight 7", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: "==",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "tie → append",
            },
          ],
        },
        {
          title: "Two more weight-7 trees",
          body:
            "The same happens with the weight-3 edge 5: `{0,1,2,5}` and `{0,1,3,5}` both span all vertices with weight 7.\n\nFour trees share the minimum: every one contains edges 0 and 1, and each of 2, 3, 4, 5 shows up in exactly two of them.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "min trees (4 found)",
              entries: [
                { key: "{0,1,2,4}", value: "weight 7" },
                { key: "{0,1,3,4}", value: "weight 7" },
                { key: "{0,1,2,5}", value: "weight 7", state: "new" },
                { key: "{0,1,3,5}", value: "weight 7", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "A heavier tree: weight 8",
          body:
            "This subset also spans (`0-1`, `2-3`, `0-3`, `0-4`), but its weight is `1 + 2 + 2 + 3 = 8`.\n\n`8 < 7` and `8 == 7` are both false, so it is simply discarded - only minimum trees matter for the classification.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [0, 1, 1],
                [1, 2, 1],
                [2, 3, 2],
                [0, 3, 2],
                [0, 4, 3],
                [3, 4, 3],
                [1, 4, 6],
              ],
              states: {
                "0,0": "active", "0,1": "active", "0,2": "active",
                "1,0": "muted", "1,1": "muted", "1,2": "muted",
                "2,0": "active", "2,1": "active", "2,2": "active",
                "3,0": "active", "3,1": "active", "3,2": "active",
                "4,0": "active", "4,1": "active", "4,2": "active",
              },
            },
            {
              kind: "calc",
              left: "8",
              op: "<",
              right: "7",
              result: "False",
              verdict: "too-big",
              verdictText: "heavier than the best → discard",
            },
          ],
        },
        {
          title: "Share the four trees",
          body:
            "Now classify by membership across the four minimum trees:\n\n- edge 0 and edge 1 sit in **all four** → critical\n- edges 2, 3, 4, 5 each sit in **some** → pseudo-critical\n- edge 6 sits in **none** → ignored",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [0, 1, 1],
                [1, 2, 1],
                [2, 3, 2],
                [0, 3, 2],
                [0, 4, 3],
                [3, 4, 3],
                [1, 4, 6],
              ],
              states: {
                "0,0": "found", "0,1": "found", "0,2": "found",
                "1,0": "found", "1,1": "found", "1,2": "found",
                "2,0": "active", "2,1": "active", "2,2": "active",
                "3,0": "active", "3,1": "active", "3,2": "active",
                "4,0": "active", "4,1": "active", "4,2": "active",
                "5,0": "active", "5,1": "active", "5,2": "active",
                "6,0": "muted", "6,1": "muted", "6,2": "muted",
              },
              caption: "found = critical · active = pseudo-critical · muted = never used",
            },
            { kind: "answer", label: "return", value: "[[0, 1], [2, 3, 4, 5]]" },
          ],
        },
      ],
    },
    {
      id: "mst-with-without",
      name: "MST with and without each edge",
      tagline: "Compute the MST once; an edge is critical if removing it raises the cost, pseudo-critical if forcing it keeps the cost.",
      time: "O(E log E + E² α(E))",
      space: "O(E + V)",
      pseudocode: [
        "index the edges and sort them by weight",
        "base = Kruskal()                          # MST weight",
        "for each edge i:",
        "    if Kruskal(skip=i) > base:",
        "        critical.append(i)",
        "    elif Kruskal(force=i) == base:",
        "        pseudo.append(i)",
        "return [critical, pseudo]",
        "Kruskal(skip=-1, force=-1):",
        "    parent = [0 .. n-1]; total, used = 0, 0",
        "    if force: union its endpoints; total += w; used += 1",
        "    for u, v, w, i in sorted edges:",
        "        if i == skip: continue",
        "        if union(u, v): total += w; used += 1",
        "    return total if used == n-1 else INF",
      ],
      code: `def find_critical_and_pseudo(n, edges):
    order = sorted(range(len(edges)), key=lambda i: edges[i][2])
    def mst(skip=-1, force=-1):
        p = list(range(n))
        def find(x):
            while p[x] != x:
                x = p[x]
            return x
        total, used = 0, 0
        if force >= 0:
            u, v, w = edges[force]
            p[find(u)] = find(v)
            total, used = w, 1
        for i in order:
            u, v = find(edges[i][0]), find(edges[i][1])
            if i != skip and u != v:
                p[u] = v
                total += edges[i][2]
                used += 1
        return total if used == n - 1 else float("inf")
    base = mst()
    result = [[], []]
    for i in range(len(edges)):
        if mst(skip=i) > base:
            result[0].append(i)
        elif mst(force=i) == base:
            result[1].append(i)
    return result`,
      steps: [
        {
          title: "Sort by weight, keep original indices",
          body:
            "Kruskal needs edges cheapest first, but the answer must report **original** indices - so we sort a list of indices instead of rewriting the input.\n\nHere the input already happens to be sorted by weight: `1, 1, 2, 2, 3, 3, 6`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted by weight)",
              rows: [
                [0, 1, 1, 0],
                [1, 2, 1, 1],
                [2, 3, 2, 2],
                [0, 3, 2, 3],
                [0, 4, 3, 4],
                [3, 4, 3, 5],
                [1, 4, 6, 6],
              ],
              caption: "row = [u, v, w, original index]",
            },
            { kind: "vars", items: [{ name: "order", value: "[0, 1, 2, 3, 4, 5, 6]" }] },
          ],
        },
        {
          title: "Baseline MST = 7",
          body:
            "Run Kruskal once with no restrictions: edge 0 (1), edge 1 (1), edge 2 (2), edge 3 is skipped (0 and 3 already connected), edge 4 (3), edges 5 and 6 are skipped.\n\n`total = 1 + 1 + 2 + 3 = 7` with 4 edges - this `base` is the number every probe is compared against.",
          pseudoLine: 2,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted by weight)",
              rows: [
                [0, 1, 1, 0],
                [1, 2, 1, 1],
                [2, 3, 2, 2],
                [0, 3, 2, 3],
                [0, 4, 3, 4],
                [3, 4, 3, 5],
                [1, 4, 6, 6],
              ],
              states: {
                "0,3": "found", "1,3": "found", "2,3": "found",
                "3,3": "muted", "4,3": "found", "5,3": "muted", "6,3": "muted",
              },
            },
            { kind: "vars", items: [{ name: "base", value: "7", state: "found" }, { name: "used", value: "4" }] },
          ],
        },
        {
          title: "Remove edge 0 → MST costs 8",
          body:
            "First probe: forbid edge 0 and rerun Kruskal. The cheapest tree now pays 1-2 (1), 2-3 (2), 0-3 (2) and 0-4 (3).\n\nCompare with the baseline: `8 > 7`.",
          pseudoLine: 4,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "edges (sorted by weight)",
              rows: [
                [0, 1, 1, 0],
                [1, 2, 1, 1],
                [2, 3, 2, 2],
                [0, 3, 2, 3],
                [0, 4, 3, 4],
                [3, 4, 3, 5],
                [1, 4, 6, 6],
              ],
              states: { "0,0": "out", "0,1": "out", "0,2": "out", "0,3": "out" },
              caption: "edge 0 is forbidden for this run",
            },
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "cost rose → edge 0 is critical",
            },
          ],
        },
        {
          title: "Edge 0 joins critical",
          body:
            "The check succeeded, so append 0 to the critical list. No MST can avoid it: every tree without edge 0 is at least one unit heavier.",
          pseudoLine: 5,
          codeLine: 25,
          visual: [
            {
              kind: "hash",
              label: "critical",
              entries: [{ key: "0", value: "forced in every MST", state: "new" }],
            },
            { kind: "hash", label: "pseudo", entries: [] },
          ],
        },
        {
          title: "Remove edge 1 → also 8",
          body:
            "The second weight-1 edge behaves identically: without edge 1 the MST weighs `1 + 2 + 2 + 3 = 8`.\n\n`8 > 7` again, so edge 1 is critical as well.",
          pseudoLine: 4,
          codeLine: 24,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "edge 1 is critical too",
            },
            {
              kind: "hash",
              label: "critical",
              entries: [
                { key: "0", value: "forced in every MST" },
                { key: "1", value: "forced in every MST", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Remove edge 2 → still 7",
          body:
            "Now edge 2. Forbid it and Kruskal simply takes edge 3 instead - both weigh 2 and both cross the same gap.\n\n`7 > 7` is false, so edge 2 is not critical. The next question is whether it can appear in *some* MST.",
          pseudoLine: 4,
          codeLine: 24,
          visual: [
            {
              kind: "calc",
              left: "7",
              op: ">",
              right: "7",
              result: "False",
              verdict: "too-small",
              verdictText: "not critical",
            },
            {
              kind: "vars",
              items: [
                { name: "skip", value: "2" },
                { name: "mst without 2", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Force edge 2 → still 7",
          body:
            "Second probe: start the union-find with edge 2 already taken (cost 2) and run Kruskal on the rest. The result is exactly 7.\n\n`7 == 7`, so some MST does contain edge 2 - it is pseudo-critical.",
          pseudoLine: 6,
          codeLine: 26,
          visual: [
            {
              kind: "calc",
              left: "7",
              op: "==",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "in some MST → pseudo-critical",
            },
            { kind: "hash", label: "pseudo", entries: [{ key: "2", value: "in some MST", state: "new" }] },
          ],
        },
        {
          title: "Edges 3-5 pass, edge 6 fails",
          body:
            "Edges 3, 4 and 5 are interchangeable with 2, so each is pseudo-critical too. Edge 6 is different: forcing the weight-6 edge gives `6 + 1 + 1 + 2 + 3 = 13`, far above 7.\n\nNever critical, never pseudo-critical - it belongs in no MST at all.",
          pseudoLine: 6,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "pseudo",
              entries: [
                { key: "2", value: "in some MST" },
                { key: "3", value: "in some MST", state: "new" },
                { key: "4", value: "in some MST", state: "new" },
                { key: "5", value: "in some MST", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "13",
              op: "==",
              right: "7",
              result: "False",
              verdict: "too-big",
              verdictText: "edge 6: neither critical nor pseudo",
            },
          ],
        },
        {
          title: "Return both lists",
          body:
            "After probing all 7 edges: `[[0, 1], [2, 3, 4, 5]]`.\n\nEach edge triggers at most two Kruskal runs on the already-sorted list, which is O(E² α(E)) overall - the expensive part is gone compared to enumerating trees.",
          pseudoLine: 8,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [0, 1, 1],
                [1, 2, 1],
                [2, 3, 2],
                [0, 3, 2],
                [0, 4, 3],
                [3, 4, 3],
                [1, 4, 6],
              ],
              states: {
                "0,0": "found", "0,1": "found", "0,2": "found",
                "1,0": "found", "1,1": "found", "1,2": "found",
                "2,0": "active", "2,1": "active", "2,2": "active",
                "3,0": "active", "3,1": "active", "3,2": "active",
                "4,0": "active", "4,1": "active", "4,2": "active",
                "5,0": "active", "5,1": "active", "5,2": "active",
                "6,0": "muted", "6,1": "muted", "6,2": "muted",
              },
            },
            { kind: "answer", label: "return", value: "[[0, 1], [2, 3, 4, 5]]" },
          ],
        },
      ],
    },
  ],
};
