import type { Lesson } from "../../lib/types";

export const theMostSimilarPathInAGraph: Lesson = {
  question: 1548,
  statement:
    "You are given `n` cities, an undirected list of `roads`, each city's `names`, and a `targetPath`. Return a path of exactly `len(targetPath)` cities - moving only along roads - that minimizes the number of positions where the path's names differ from `targetPath`. If several paths tie, return the lexicographically smallest one.",
  example: {
    input:
      'n = 5, roads = [[0,2],[0,3],[1,2],[1,3],[1,4],[2,4]], names = ["ATL","PEK","LAX","DXB","HND"], targetPath = ["ATL","DXB","HND","LAX"]',
    output: "[0,2,4,2]",
    explanation: 'The path names are ["ATL","LAX","HND","LAX"] - only position 1 differs from the target - and it is the smallest such path.',
  },
  tags: ["Graph", "Dynamic Programming", "Array"],
  approaches: [
    {
      id: "enumerate-walks",
      name: "Enumerate every walk",
      tagline: "Try all nᵐ city sequences, keep the valid ones, and remember the best (cost, path) pair.",
      time: "O(n^m · m)",
      space: "O(m)",
      pseudocode: [
        "edges = set of undirected roads",
        "for every sequence path of m cities (lexicographic order):",
        "    skip it if some consecutive pair is not a road",
        "    cost = number of i with names[path[i]] != targetPath[i]",
        "    keep the smaller of (cost, path) and the best so far",
        "return the best path",
      ],
      code: `from itertools import product

def most_similar(n, roads, names, targetPath):
    edges = {tuple(sorted(e)) for e in roads}
    m = len(targetPath)
    best = None
    for path in product(range(n), repeat=m):
        if any(tuple(sorted((path[i], path[i + 1]))) not in edges
               for i in range(m - 1)):
            continue
        cost = sum(names[path[i]] != targetPath[i] for i in range(m))
        if best is None or (cost, path) < best:
            best = (cost, path)
    return list(best[1])`,
      steps: [
        {
          title: "Every walk, in lex order",
          body:
            "A valid answer is any sequence of m = 4 cities where each consecutive pair is a road. There are only n = 5 cities, so there are 5⁴ = 625 sequences in total - just try them all.\n\n`product` generates them in lexicographic order, which will make tie-breaking almost free.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["ATL", "PEK", "LAX", "DXB", "HND"],
              indexLabels: [0, 1, 2, 3, 4],
              caption: "city index → name",
            },
            {
              kind: "array",
              label: "targetPath",
              values: ["ATL", "DXB", "HND", "LAX"],
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "hash",
              label: "adjacency",
              entries: [
                { key: "city 0", value: "2, 3" },
                { key: "city 1", value: "2, 3, 4" },
                { key: "city 2", value: "0, 1, 4" },
                { key: "city 3", value: "0, 1" },
                { key: "city 4", value: "1, 2" },
              ],
            },
          ],
        },
        {
          title: "First sequence is not a walk",
          body:
            "The very first sequence is (0, 0, 0, 0). But there is no road from 0 to itself, so it is skipped immediately.\n\nMost of the 625 sequences die this way - only real walks survive.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [0, 0, 0, 0],
              states: { 0: "active", 1: "out" },
              indexLabels: ["p0", "p1", "p2", "p3"],
            },
            {
              kind: "vars",
              items: [
                { name: "hop 0 → 0", value: "not a road", state: "muted" },
                { name: "action", value: "continue" },
              ],
            },
          ],
        },
        {
          title: "(0, 2, 0, 2): cost 2",
          body:
            "First real walk: 0-2, 2-0, 0-2 are all roads. Compare names position by position: ATL = ATL, LAX ≠ DXB, ATL ≠ HND, LAX = LAX → 2 mismatches.\n\nThat becomes the best pair: (2, [0, 2, 0, 2]).",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [0, 2, 0, 2],
              indexLabels: ["p0", "p1", "p2", "p3"],
            },
            {
              kind: "array",
              label: "names vs target",
              values: ["ATL = ATL", "LAX ≠ DXB", "ATL ≠ HND", "LAX = LAX"],
              states: { 0: "found", 1: "compare", 2: "compare", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "2" },
                { name: "best", value: "(2, [0, 2, 0, 2])", state: "active" },
              ],
            },
          ],
        },
        {
          title: "(0, 2, 4, 2): cost 1 → new best",
          body:
            "Another walk: 0-2, 2-4, 4-2. Names: ATL = ATL, LAX ≠ DXB, HND = HND, LAX = LAX → only 1 mismatch.\n\n(1, [0, 2, 4, 2]) is smaller than the old best, so it replaces it.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [0, 2, 4, 2],
              indexLabels: ["p0", "p1", "p2", "p3"],
            },
            {
              kind: "array",
              label: "names vs target",
              values: ["ATL = ATL", "LAX ≠ DXB", "HND = HND", "LAX = LAX"],
              states: { 0: "found", 1: "compare", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "1" },
                { name: "best", value: "(1, [0, 2, 4, 2])", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(0, 3, 0, 2): tie, but not smaller",
          body:
            "This walk also has cost 1: ATL = ATL, DXB = DXB, ATL ≠ HND, LAX = LAX.\n\nSo compare the paths themselves: [0, 3, 0, 2] vs [0, 2, 4, 2] - at index 1, 3 > 2, so the old best stays. Because sequences come in lex order and we only accept strictly smaller pairs, the first best at a given cost is already the smallest.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "candidate",
              values: [0, 3, 0, 2],
              states: { 1: "compare" },
              indexLabels: ["p0", "p1", "p2", "p3"],
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "(1, [0, 3, 0, 2])" },
                { name: "best", value: "(1, [0, 2, 4, 2])", state: "found" },
                { name: "tie-break", value: "3 > 2 → keep best", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Done: best of 625",
          body:
            "All 625 sequences are checked and the smallest optimal pair survives: (1, [0, 2, 4, 2]).\n\nCorrect, but exponential - n and m can both be 100, where nᵐ is hopeless.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[0, 2, 4, 2]",
              sub: "1 mismatch · smallest optimal path",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-dp",
      name: "Prefix DP keeping the best path",
      tagline: "For each city keep the smallest (cost, path) prefix that ends there - ties resolve themselves.",
      time: "O(n²·m²)",
      space: "O(n·m)",
      pseudocode: [
        "adj = adjacency lists",
        "best[v] = (0 or 1, (v,))          # after position 0",
        "for i in 1 .. m-1:",
        "    for v in 0 .. n-1:",
        "        cost, path = smallest best[u] over neighbours u",
        "        nxt[v] = (cost + (names[v] != targetPath[i]), path + (v,))",
        "    best = nxt",
        "return smallest best[v].path",
      ],
      code: `def most_similar(n, roads, names, targetPath):
    adj = [[] for _ in range(n)]
    for u, v in roads:
        adj[u].append(v)
        adj[v].append(u)
    m = len(targetPath)
    best = [(int(names[v] != targetPath[0]), (v,)) for v in range(n)]
    for i in range(1, m):
        nxt = [None] * n
        for v in range(n):
            options = [best[u] for u in adj[v] if best[u] is not None]
            if not options:
                continue
            cost, path = min(options)
            nxt[v] = (cost + (names[v] != targetPath[i]), path + (v,))
        best = nxt
    return list(min(best)[1])`,
      steps: [
        {
          title: "One best prefix per city",
          body:
            "After position 0 the path is a single city v. Its cost is 0 if names[v] matches targetPath[0], else 1 - and the path is just (v,).\n\nFrom now on `best[v]` always stores the **smallest** (cost, path) pair among all prefixes ending at v.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "names vs ATL",
              values: ["ATL", "PEK", "LAX", "DXB", "HND"],
              states: { 0: "found", 1: "compare", 2: "compare", 3: "compare", 4: "compare" },
              indexLabels: [0, 1, 2, 3, 4],
            },
            {
              kind: "hash",
              label: "best after position 0",
              entries: [
                { key: "city 0", value: "cost 0 · (0,)", state: "found" },
                { key: "city 1", value: "cost 1 · (1,)" },
                { key: "city 2", value: "cost 1 · (2,)" },
                { key: "city 3", value: "cost 1 · (3,)" },
                { key: "city 4", value: "cost 1 · (4,)" },
              ],
            },
          ],
        },
        {
          title: "i = 1 (DXB), city 0",
          body:
            "Neighbours of 0 are 2 and 3, both with prefix cost 1; the smaller path is (2,). Extend it with 0 and add the mismatch ATL ≠ DXB = 1: cost 1 + 1 = 2.\n\nSo best[0] becomes (2, (2, 0)).",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "best[0]",
              left: "best neighbour 1",
              op: "+",
              right: "mismatch ATL ≠ DXB 1",
              result: "2",
            },
            {
              kind: "hash",
              label: "best after i = 1",
              entries: [
                { key: "city 0", value: "cost 2 · (2, 0)", state: "active" },
                { key: "city 1", value: "cost 2 · (2, 1)" },
                { key: "city 2", value: "cost 1 · (0, 2)" },
                { key: "city 3", value: "cost 0 · (0, 3)" },
                { key: "city 4", value: "cost 2 · (1, 4)" },
              ],
            },
          ],
        },
        {
          title: "i = 1, city 3 hits zero",
          body:
            "City 3 is named DXB, exactly the target at this position. Its neighbours 0 and 1 have prefix costs 0 and 1, so the best is (0, (0,)), and the mismatch adds 0.\n\nbest[3] = (0, (0, 3)) - a perfect prefix so far.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "best[3]",
              left: "best neighbour 0",
              op: "+",
              right: "mismatch DXB = DXB 0",
              result: "0",
            },
            {
              kind: "hash",
              label: "best after i = 1",
              entries: [
                { key: "city 0", value: "cost 2 · (2, 0)" },
                { key: "city 1", value: "cost 2 · (2, 1)" },
                { key: "city 2", value: "cost 1 · (0, 2)" },
                { key: "city 3", value: "cost 0 · (0, 3)", state: "found" },
                { key: "city 4", value: "cost 2 · (1, 4)" },
              ],
            },
          ],
        },
        {
          title: "i = 2 (HND), city 4",
          body:
            "Neighbours of 4 are 1 with (2, (2, 1)) and 2 with (1, (0, 2)) - the smaller pair is (1, (0, 2)).\n\nCity 4 is HND, which matches, so best[4] = (1 + 0, (0, 2, 4)) = (1, (0, 2, 4)).",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "best[4]",
              left: "best neighbour 1",
              op: "+",
              right: "mismatch HND = HND 0",
              result: "1",
            },
            {
              kind: "hash",
              label: "best after i = 2",
              entries: [
                { key: "city 0", value: "cost 1 · (0, 3, 0)" },
                { key: "city 1", value: "cost 1 · (0, 3, 1)" },
                { key: "city 2", value: "cost 3 · (1, 4, 2)" },
                { key: "city 3", value: "cost 3 · (2, 0, 3)" },
                { key: "city 4", value: "cost 1 · (0, 2, 4)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 3 (LAX), city 2",
          body:
            "City 2 has neighbours 0, 1 and 4, all at cost 1 - the smallest path is (0, 2, 4). LAX matches LAX, so the cost stays 1.\n\nbest[2] = (1, (0, 2, 4, 2)) is the smallest pair of this last layer.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "best[2]",
              left: "best neighbour 1",
              op: "+",
              right: "mismatch LAX = LAX 0",
              result: "1",
            },
            {
              kind: "hash",
              label: "best after i = 3",
              entries: [
                { key: "city 0", value: "cost 4 · (1, 4, 2, 0)" },
                { key: "city 1", value: "cost 2 · (0, 2, 4, 1)" },
                { key: "city 2", value: "cost 1 · (0, 2, 4, 2)", state: "found" },
                { key: "city 3", value: "cost 2 · (0, 3, 0, 3)" },
                { key: "city 4", value: "cost 2 · (0, 3, 1, 4)" },
              ],
            },
          ],
        },
        {
          title: "Smallest entry wins",
          body:
            "Take the minimum over all cities of the last layer: (1, (0, 2, 4, 2)) at city 2.\n\nThe tie-break was handled the whole way through: each state only kept its smallest path, so no comparison is needed at the end.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[0, 2, 4, 2]",
              sub: "min over the final layer",
            },
          ],
        },
      ],
    },
    {
      id: "suffix-dp-greedy",
      name: "Suffix DP + greedy walk",
      tagline: "Store only costs, computed from the end, then rebuild the path from the front picking the smallest valid city.",
      time: "O(n²·m)",
      space: "O(n·m)",
      pseudocode: [
        "adj = adjacency lists",
        "suf[m][v] = 0 for every city v",
        "for i = m-1 down to 0:",
        "    for v in 0 .. n-1:",
        "        suf[i][v] = (names[v] != targetPath[i]) + min(suf[i+1][u] for u in adj[v])",
        "path = []",
        "v = smallest city with the minimal suf[0][v]",
        "for i in 0 .. m-1:",
        "    path.append(v)",
        "    if i < m-1:",
        "        need = suf[i][v] - (names[v] != targetPath[i])",
        "        v = smallest u in adj[v] with suf[i+1][u] == need",
        "return path",
      ],
      code: `def most_similar(n, roads, names, targetPath):
    adj = [[] for _ in range(n)]
    for u, v in roads:
        adj[u].append(v)
        adj[v].append(u)
    m = len(targetPath)
    suf = [[0] * n for _ in range(m + 1)]
    for i in range(m - 1, -1, -1):
        for v in range(n):
            mismatch = names[v] != targetPath[i]
            suf[i][v] = mismatch + min(suf[i + 1][u] for u in adj[v])
    path = []
    v = min(range(n), key=lambda x: suf[0][x])
    for i in range(m):
        path.append(v)
        if i + 1 < m:
            need = suf[i][v] - (names[v] != targetPath[i])
            v = min(u for u in adj[v] if suf[i + 1][u] == need)
    return path`,
      steps: [
        {
          title: "Plan backwards",
          body:
            "`suf[i][v]` answers: starting at city v for position i, what is the minimum number of mismatches for positions i .. m-1?\n\nAt i = m nothing is left to match, so suf[4][v] = 0 for every city. Fill the table from the bottom row upwards.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "suf",
              rows: [
                ["i \\ v", "0", "1", "2", "3", "4"],
                ["0", "·", "·", "·", "·", "·"],
                ["1", "·", "·", "·", "·", "·"],
                ["2", "·", "·", "·", "·", "·"],
                ["3", "·", "·", "·", "·", "·"],
                ["4", "0", "0", "0", "0", "0"],
              ],
              states: { "5,1": "found", "5,2": "found", "5,3": "found", "5,4": "found", "5,5": "found" },
              caption: "rows are positions, columns are cities",
            },
          ],
        },
        {
          title: "i = 3 (LAX)",
          body:
            "At i = 3 the target is LAX. From city v we pay 1 if its name differs, plus the cheapest continuation from a neighbour - but every suf[4] entry is 0.\n\nSo suf[3] is simply \"is this city LAX?\": [1, 1, 0, 1, 1]. City 2 is the only free match.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "suf[3]",
              values: [1, 1, 0, 1, 1],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "active", 2: "found" },
            },
            {
              kind: "calc",
              label: "v = 0 · ATL ≠ LAX",
              left: "1",
              op: "+",
              right: "min(0, 0)",
              result: "1",
            },
          ],
        },
        {
          title: "i = 2 (HND)",
          body:
            "Now continuations matter. For city 4 (HND) the mismatch is 0, and its neighbours 1 and 2 have suf[3] = 1 and 0 - so take the 0: 0 + 0 = 0.\n\nThe whole row is [1, 1, 2, 2, 0].",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "suf[2]",
              values: [1, 1, 2, 2, 0],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "active" },
            },
            {
              kind: "calc",
              label: "v = 4 · HND = HND",
              left: "0",
              op: "+",
              right: "min(1, 0)",
              result: "0",
            },
          ],
        },
        {
          title: "i = 1 (DXB)",
          body:
            "City 2 is LAX, a mismatch with DXB (1). Its neighbours 0, 1 and 4 have suf[2] = 1, 1 and 0 - the best continuation is city 4: 1 + 0 = 1.\n\nRow: [3, 1, 1, 1, 2]. Notice city 3 (DXB) already has cost 1.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "suf[1]",
              values: [3, 1, 1, 1, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "active" },
            },
            {
              kind: "calc",
              label: "v = 2 · LAX ≠ DXB",
              left: "1",
              op: "+",
              right: "min(1, 1, 0)",
              result: "1",
            },
          ],
        },
        {
          title: "i = 0 (ATL)",
          body:
            "City 0 is ATL, a perfect match (0), and its neighbours 2 and 3 both continue with cost 1: 0 + 1 = 1.\n\nRow: [1, 2, 2, 2, 2]. The global minimum is 1.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "suf[0]",
              values: [1, 2, 2, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "v = 0 · ATL = ATL",
              left: "0",
              op: "+",
              right: "min(1, 1)",
              result: "1",
            },
          ],
        },
        {
          title: "Start at the smallest optimal city",
          body:
            "The minimum of suf[0] is 1, reached only by city 0 - so the path starts at 0. If several cities shared the minimum, the smallest index would win.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "suf[0]",
              values: [1, 2, 2, 2, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "min cost", value: "1" },
                { name: "start", value: "0", state: "found" },
                { name: "path", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "Greedy step: keep the total optimal",
          body:
            "From city 0 the remaining budget is suf[0][0] - mismatch(ATL) = 1 - 0 = 1. Among its neighbours, keep only those with suf[1][u] = 1: cities 2 and 3.\n\nTake the smallest, 2, and append it: [0, 2].",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              label: "need at i = 0",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
            },
            {
              kind: "hash",
              label: "neighbours of 0",
              entries: [
                { key: "city 2", value: "suf[1] = 1 ✓", state: "found" },
                { key: "city 3", value: "suf[1] = 1 ✓", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "path", value: "[0, 2]", state: "active" }],
            },
          ],
        },
        {
          title: "Finish the walk",
          body:
            "At i = 1, city 2: need = 1 - mismatch(LAX vs DXB) = 0. Neighbours 0, 1, 4 have suf[2] = 1, 1, 0 → choose 4.\n\nAt i = 2, city 4: need = 0 - mismatch(HND) = 0. Neighbours 1 and 2 have suf[3] = 1 and 0 → choose 2. Final path: [0, 2, 4, 2].",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i = 1 · need", value: "0 → city 4" },
                { name: "i = 2 · need", value: "0 → city 2" },
                { name: "path", value: "[0, 2, 4, 2]", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, 2, 4, 2]",
              sub: "total cost 1 · lexicographically smallest",
            },
          ],
        },
      ],
    },
  ],
};
