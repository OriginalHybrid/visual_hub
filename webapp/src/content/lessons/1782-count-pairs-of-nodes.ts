import type { Lesson } from "../../lib/types";

export const countPairsOfNodes: Lesson = {
  question: 1782,
  statement:
    "You are given an undirected graph with `n` nodes numbered 1 to n and an edge list `edges` (parallel edges are possible). For each query `q`, count the pairs `(a, b)` with `a < b` such that the number of edges incident to `a` or `b` is **strictly greater** than `q`. An edge is incident to the pair when at least one of its endpoints is `a` or `b`.",
  example: {
    input: "n = 4, edges = [[1,2],[2,4],[1,3],[2,3],[2,1]], queries = [2,3]",
    output: "[6,5]",
    explanation:
      "Degrees are 3, 4, 2, 1. The six pairs touch 5, 4, 4, 5, 4 and 3 edges (deg[a] + deg[b] minus edges between them). For q = 2 all six exceed 2; for q = 3 only (3,4), with 3, does not.",
  },
  tags: ["Graph", "Two Pointers", "Binary Search", "Sorting"],
  approaches: [
    {
      id: "brute-force-pairs",
      name: "Brute force over pairs",
      tagline: "For every pair, add the two degrees and subtract the edges between them.",
      time: "O(q·n²)",
      space: "O(n²)",
      pseudocode: [
        "degree = edges per node",
        "shared = parallel edges per pair",
        "incident = []",
        "for a in 1..n:",
        "    for b in a+1..n:",
        "        incident.append(degree[a] + degree[b] - shared[(a, b)])",
        "for q in queries:",
        "    answer.append(# of x in incident with x > q)",
        "return answer",
      ],
      code: `from collections import Counter
def count_pairs(n, edges, queries):
    degree = [0] * (n + 1)
    shared = Counter((min(u, v), max(u, v)) for u, v in edges)
    for u, v in edges:
        degree[u] += 1
        degree[v] += 1
    incident = []
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            incident.append(degree[a] + degree[b] - shared[(a, b)])
    return [sum(x > q for x in incident) for q in queries]`,
      steps: [
        {
          title: "Count endpoints: degrees 3, 4, 2, 1",
          body:
            "Each edge adds 1 to the degree of both endpoints. Node 1 lies on (1,2), (1,3) and (2,1) → 3; node 2 on four edges → 4; node 3 → 2; node 4 → 1.\n\nThe degree counts edge **endpoints**, so a node at both ends of nothing is simply 0 - here every node is touched.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: [
                [1, 2],
                [2, 4],
                [1, 3],
                [2, 3],
                [2, 1],
              ],
              caption: "each row is one edge [u, v]",
            },
            {
              kind: "array",
              label: "degree (index = node)",
              values: [3, 4, 2, 1],
              indexLabels: ["1", "2", "3", "4"],
            },
          ],
        },
        {
          title: "Parallel edges: shared[(1,2)] = 2",
          body:
            "Two edges connect 1 and 2 - (1,2) and (2,1) - so `shared[(1, 2)] = 2`. The other connected pairs, (2,4), (1,3) and (2,3), have exactly one edge each.\n\nWhen we later add `deg[1] + deg[2]`, that inner edge is counted from both ends, so we must subtract it once.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "shared",
              entries: [
                { key: "(1,2)", value: "2", state: "found" },
                { key: "(2,4)", value: "1" },
                { key: "(1,3)", value: "1" },
                { key: "(2,3)", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "degree",
              values: [3, 4, 2, 1],
              indexLabels: ["1", "2", "3", "4"],
            },
          ],
        },
        {
          title: "Pair (1,2): 3 + 4 − 2 = 5",
          body:
            "Edges touching 1 or 2 = `deg[1] + deg[2] − shared[(1,2)]` = 3 + 4 − 2 = 5. The subtraction removes the edge between the pair, which both degrees counted.\n\nAppend 5 to `incident`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [3, 4, 2, 1],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "shared",
              entries: [
                { key: "(1,2)", value: "2", state: "found" },
                { key: "(2,4)", value: "1" },
                { key: "(1,3)", value: "1" },
                { key: "(2,3)", value: "1" },
              ],
            },
            { kind: "calc", label: "deg[a] + deg[b] − shared", left: "3 + 4", op: "−", right: "2", result: "5" },
            { kind: "vars", items: [{ name: "incident", value: "[5]" }] },
          ],
        },
        {
          title: "Pair (1,3): 3 + 2 − 1 = 4",
          body:
            "Nodes 1 and 3 are joined by one edge, so subtract 1: 3 + 2 − 1 = 4.\n\n`incident` becomes [5, 4].",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [3, 4, 2, 1],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "shared",
              entries: [
                { key: "(1,2)", value: "2" },
                { key: "(2,4)", value: "1" },
                { key: "(1,3)", value: "1", state: "found" },
                { key: "(2,3)", value: "1" },
              ],
            },
            { kind: "calc", label: "deg[a] + deg[b] − shared", left: "3 + 2", op: "−", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "incident", value: "[5, 4]" }] },
          ],
        },
        {
          title: "Pair (1,4): 3 + 1 − 0 = 4",
          body:
            "Nothing connects 1 and 4, so `shared` is 0: 3 + 1 − 0 = 4.\n\n`incident` becomes [5, 4, 4].",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [3, 4, 2, 1],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "shared",
              entries: [
                { key: "(1,2)", value: "2" },
                { key: "(2,4)", value: "1" },
                { key: "(1,3)", value: "1" },
                { key: "(2,3)", value: "1" },
                { key: "(1,4)", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", label: "deg[a] + deg[b] − shared", left: "3 + 1", op: "−", right: "0", result: "4" },
            { kind: "vars", items: [{ name: "incident", value: "[5, 4, 4]" }] },
          ],
        },
        {
          title: "Pair (2,3): 4 + 2 − 1 = 5",
          body:
            "Move `a` to node 2 and `b` to node 3: 4 + 2 − 1 = 5.\n\n`incident` becomes [5, 4, 4, 5].",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [3, 4, 2, 1],
              indexLabels: ["1", "2", "3", "4"],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "a", index: 1 },
                { name: "b", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "shared",
              entries: [
                { key: "(1,2)", value: "2" },
                { key: "(2,4)", value: "1" },
                { key: "(1,3)", value: "1" },
                { key: "(2,3)", value: "1", state: "found" },
              ],
            },
            { kind: "calc", label: "deg[a] + deg[b] − shared", left: "4 + 2", op: "−", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "incident", value: "[5, 4, 4, 5]" }] },
          ],
        },
        {
          title: "Pair (2,4): 4 + 1 − 1 = 4",
          body:
            "One edge joins 2 and 4: 4 + 1 − 1 = 4.\n\n`incident` becomes [5, 4, 4, 5, 4].",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [3, 4, 2, 1],
              indexLabels: ["1", "2", "3", "4"],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "a", index: 1 },
                { name: "b", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "shared",
              entries: [
                { key: "(1,2)", value: "2" },
                { key: "(2,4)", value: "1", state: "found" },
                { key: "(1,3)", value: "1" },
                { key: "(2,3)", value: "1" },
              ],
            },
            { kind: "calc", label: "deg[a] + deg[b] − shared", left: "4 + 1", op: "−", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "incident", value: "[5, 4, 4, 5, 4]" }] },
          ],
        },
        {
          title: "Last pair (3,4): 2 + 1 − 0 = 3",
          body:
            "Nodes 3 and 4 have no edge between them: 2 + 1 − 0 = 3.\n\nThe full list is `incident = [5, 4, 4, 5, 4, 3]` - one value per unordered pair of the 4 nodes.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [3, 4, 2, 1],
              indexLabels: ["1", "2", "3", "4"],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "a", index: 2 },
                { name: "b", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "deg[a] + deg[b] − shared", left: "2 + 1", op: "−", right: "0", result: "3" },
            {
              kind: "array",
              label: "incident",
              values: [5, 4, 4, 5, 4, 3],
              indexLabels: ["12", "13", "14", "23", "24", "34"],
            },
          ],
        },
        {
          title: "Query 2: count incident > 2",
          body:
            "Walk the six values 5, 4, 4, 5, 4, 3: every one is greater than 2.\n\nThe answer for `q = 2` is 6.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "incident",
              values: [5, 4, 4, 5, 4, 3],
              indexLabels: ["12", "13", "14", "23", "24", "34"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "q", value: "2" }, { name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Query 3: 5 pairs pass",
          body:
            "With threshold 3: 5, 4, 4, 5 and 4 pass, but pair (3,4) touches exactly 3 edges - not strictly greater - so it is excluded.\n\nReturn `[6, 5]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "incident",
              values: [5, 4, 4, 5, 4, 3],
              indexLabels: ["12", "13", "14", "23", "24", "34"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "out" },
            },
            { kind: "answer", label: "return", value: "[6, 5]", sub: "O(q·n²) - every query rescans every pair" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Count pairs whose degree sum beats q by squeezing a sorted degree list, then fix up connected pairs.",
      time: "O(n log n + q·(n + e))",
      space: "O(n + e)",
      pseudocode: [
        "degree & shared from edges",
        "d = sorted(degrees)",
        "result = []",
        "for q in queries:",
        "    left, right, count = 0, n-1, 0",
        "    while left < right:",
        "        if d[left] + d[right] > q:",
        "            count += right - left",
        "            right -= 1",
        "        else:",
        "            left += 1",
        "    for (u, v), m in shared:",
        "        if degree[u] + degree[v] - m <= q < degree[u] + degree[v]:",
        "            count -= 1",
        "    result.append(count)",
        "return result",
      ],
      code: `from collections import Counter
def count_pairs(n, edges, queries):
    degree = [0] * (n + 1)
    shared = Counter((min(u, v), max(u, v)) for u, v in edges)
    for u, v in edges:
        degree[u] += 1
        degree[v] += 1
    d = sorted(degree[1:])
    result = []
    for q in queries:
        left, right, count = 0, n - 1, 0
        while left < right:
            if d[left] + d[right] > q:
                count += right - left
                right -= 1
            else:
                left += 1
        for (u, v), common in shared.items():
            if degree[u] + degree[v] - common <= q < degree[u] + degree[v]:
                count -= 1
        result.append(count)
    return result`,
      steps: [
        {
          title: "Sort the degrees: [1, 2, 3, 4]",
          body:
            "This version only needs the multiset of degrees, sorted. `left` starts at the smallest, `right` at the largest.\n\nFor one query we count how many of the n(n−1)/2 pairs have `d[left] + d[right] > q`, ignoring which nodes they are.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "d (sorted degrees)",
              values: [1, 2, 3, 4],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "2" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "1 + 4 = 5 > 2 → 3 pairs",
          body:
            "The ends are 1 and 4. Since 1 + 4 = 5 > 2, **every** pair using the 4 works: (1,4), (2,4), (3,4) - that is `right − left = 3` pairs.\n\nAdd 3 and slide `right` left; the 4 has been fully counted.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "d (sorted degrees)",
              values: [1, 2, 3, 4],
              states: { 3: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5", verdict: "match", verdictText: "5 > 2 → count += 3" },
            { kind: "vars", items: [{ name: "q", value: "2" }, { name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "1 + 3 = 4 > 2 → count 5",
          body:
            "Now the ends are 1 and 3: 1 + 3 = 4 > 2, so all pairs with this 3 also work - `right − left = 2` more.\n\n`count` = 5 and `right` moves to index 1.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "d (sorted degrees)",
              values: [1, 2, 3, 4],
              states: { 2: "found", 3: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4", verdict: "match", verdictText: "4 > 2 → count += 2" },
            { kind: "vars", items: [{ name: "q", value: "2" }, { name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "1 + 2 = 3 > 2 → count 6, stop",
          body:
            "1 + 2 = 3 is still greater than 2, so add `right − left = 1` more. `right` becomes 0, meeting `left`, and the loop ends with `count = 6`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "d (sorted degrees)",
              values: [1, 2, 3, 4],
              states: { 1: "found", 2: "found", 3: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "3 > 2 → count += 1" },
            { kind: "vars", items: [{ name: "q", value: "2" }, { name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Fix connected pairs: none for q = 2",
          body:
            "The count above assumed incident = `deg[a] + deg[b]`. For a pair joined by `m` edges the truth is `deg[a] + deg[b] − m`, so it is wrong only when `deg sum − m <= q < deg sum` - then subtract 1.\n\nCheck all pairs: (1,2) 7−2 = 5, (2,4) 5−1 = 4, (1,3) 4, (2,3) 5 - none is ≤ 2. Answer for `q = 2` stays 6.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "shared",
              entries: [
                { key: "(1,2)", value: "2" },
                { key: "(2,4)", value: "1" },
                { key: "(1,3)", value: "1" },
                { key: "(2,3)", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "q", value: "2" }, { name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "q = 3: 1 + 4 = 5 > 3 → 3 pairs",
          body:
            "Same squeeze with threshold 3. 1 + 4 = 5 > 3 → count 3, `right` moves to index 2.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "d (sorted degrees)",
              values: [1, 2, 3, 4],
              states: { 3: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "4", result: "5", verdict: "match", verdictText: "5 > 3 → count += 3" },
            { kind: "vars", items: [{ name: "q", value: "3" }, { name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "1 + 3 = 4 > 3 → count 5",
          body:
            "1 + 3 = 4 > 3 → add 2 more. `count` = 5, `right` moves to index 1.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "d (sorted degrees)",
              values: [1, 2, 3, 4],
              states: { 2: "found", 3: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4", verdict: "match", verdictText: "4 > 3 → count += 2" },
            { kind: "vars", items: [{ name: "q", value: "3" }, { name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "1 + 2 = 3 not > 3 → move left",
          body:
            "Now 1 + 2 = 3 is **not** greater than 3. Since 2 is the largest partner left for this 1, no pair with this 1 works - advance `left` instead. `left` reaches `right` and the loop ends with `count = 5`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "d (sorted degrees)",
              values: [1, 2, 3, 4],
              states: { 1: "found", 2: "found", 3: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "too-small", verdictText: "3 is not greater than 3 → stop" },
            { kind: "vars", items: [{ name: "q", value: "3" }, { name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Fix connected pairs for q = 3 → [6, 5]",
          body:
            "Check the crossing condition again: (1,2) 5 ≤ 3? no; (2,4) 4 ≤ 3? no; (1,3) 4 ≤ 3? no; (2,3) 5 ≤ 3? no. Nothing to subtract.\n\nBoth queries are done: `[6, 5]`. (If q were 4, pair (2,4) - degree sum 5 but truly 4 - would be subtracted.)",
          pseudoLine: 16,
          codeLine: 22,
          note: {
            kind: "tip",
            title: "Why the correction exists",
            text: "With n = 2 and one edge, degrees are [1,1] and q = 1 counts the pair (sum 2 > 1). But it touches only 1 edge, so the correction subtracts it: 2 − 1 = 1 <= 1 < 2.",
          },
          visual: [
            {
              kind: "hash",
              label: "shared",
              entries: [
                { key: "(1,2)", value: "2", state: "muted" },
                { key: "(2,4)", value: "1", state: "muted" },
                { key: "(1,3)", value: "1", state: "muted" },
                { key: "(2,3)", value: "1", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "[6, 5]", sub: "O(n log n + q·(n + e))" },
          ],
        },
      ],
    },
    {
      id: "counting-suffix-sums",
      name: "Counting + suffix sums",
      tagline: "Bucket pairs by degree sum, move connected pairs to their true bucket, then answer any query with one lookup.",
      time: "O(n + e + q)",
      space: "O(n + e)",
      pseudocode: [
        "degree & shared from edges",
        "freq[d] = nodes with degree d",
        "pair_sum[s] = pairs with degree sum s        # combinations",
        "for (u, v), m in shared:",
        "    pair_sum[deg[u] + deg[v]] -= 1            # overcounted",
        "    pair_sum[deg[u] + deg[v] - m] += 1        # true incident",
        "suffix: pair_sum[s] += pair_sum[s + 1]",
        "answer(q) = pair_sum[q + 1]",
        "return answers",
      ],
      code: `from collections import Counter
def count_pairs(n, edges, queries):
    degree = [0] * (n + 1)
    shared = Counter((min(u, v), max(u, v)) for u, v in edges)
    for u, v in edges:
        degree[u] += 1
        degree[v] += 1
    freq = Counter(degree[1:])
    max_deg = max(freq)
    pair_sum = [0] * (2 * max_deg + 2)
    for a in freq:
        for b in freq:
            if a < b:
                pair_sum[a + b] += freq[a] * freq[b]
            elif a == b:
                pair_sum[a + b] += freq[a] * (freq[a] - 1) // 2
    for (u, v), common in shared.items():
        pair_sum[degree[u] + degree[v]] -= 1
        pair_sum[degree[u] + degree[v] - common] += 1
    for s in range(len(pair_sum) - 2, -1, -1):
        pair_sum[s] += pair_sum[s + 1]
    return [pair_sum[q + 1] if q + 1 < len(pair_sum) else 0 for q in queries]`,
      steps: [
        {
          title: "Degrees and their frequencies",
          body:
            "First the degrees: 3, 4, 2, 1. Then `freq[d]` = how many nodes have degree `d` - here every degree appears exactly once.\n\nThis compresses the graph from n nodes down to a handful of numbers.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "degree (index = node)",
              values: [3, 4, 2, 1],
              indexLabels: ["1", "2", "3", "4"],
            },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Bucket all pairs by degree sum",
          body:
            "Each unordered pair of nodes lands in the bucket of its degree sum: 1+2 = 3, 1+3 = 4, 1+4 = 5, 2+3 = 5, 2+4 = 6, 3+4 = 7.\n\n`pair_sum[s]` counts them. (If a degree repeated, two equal degrees `d` would contribute `freq[d]·(freq[d]−1)/2` to bucket 2d - the `a == b` branch.)",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "pair_sum by degree sum",
              values: [1, 1, 2, 1, 1],
              indexLabels: [3, 4, 5, 6, 7],
            },
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "6" },
                { name: "sums", value: "3,4,5,5,6,7" },
              ],
            },
          ],
        },
        {
          title: "Pair (1,2) leaves bucket 7",
          body:
            "Pair (1,2) was bucketed at 3 + 4 = 7, but it only touches 5 edges because two edges lie **between** the pair. Remove it from the naive bucket first: `pair_sum[7]` 1 → 0.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "pair_sum",
              values: [1, 1, 2, 1, 0],
              indexLabels: [3, 4, 5, 6, 7],
              states: { 4: "active" },
            },
            { kind: "calc", left: "pair_sum[7]", op: "−", right: "1", result: "0", verdictText: "3 + 4 = 7 was the naive bucket" },
            {
              kind: "hash",
              label: "shared",
              entries: [{ key: "(1,2)", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "Pair (1,2) enters bucket 5",
          body:
            "Its true incident count is 3 + 4 − 2 = 5, so add it there: `pair_sum[5]` 2 → 3.\n\nBucket 7 no longer exists for this pair.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "pair_sum",
              values: [1, 1, 3, 1, 0],
              indexLabels: [3, 4, 5, 6, 7],
              states: { 2: "found", 4: "out" },
            },
            { kind: "calc", left: "3 + 4 − 2", op: "=", right: "5", result: "bucket 5", verdict: "match" },
            {
              kind: "hash",
              label: "shared",
              entries: [{ key: "(1,2)", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "The other edges: 5→4, 5→4, 6→5",
          body:
            "Each remaining connected pair moves one bucket down: (2,4) 5→4, (1,3) 5→4, (2,3) 6→5.\n\nFinal buckets: 3:1, 4:3, 5:2 - exactly the incident list [5,4,4,5,4,3] grouped by value.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "pair_sum",
              values: [1, 3, 2, 0, 0],
              indexLabels: [3, 4, 5, 6, 7],
            },
            {
              kind: "hash",
              label: "shared",
              entries: [
                { key: "(1,2)", value: "2" },
                { key: "(2,4)", value: "1", state: "found" },
                { key: "(1,3)", value: "1", state: "found" },
                { key: "(2,3)", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Suffix sums: at least s edges",
          body:
            "Scan from the right adding the next bucket: `pair_sum[s] += pair_sum[s + 1]`. Now `pair_sum[s]` = pairs with **at least** `s` incident edges.\n\nAt index 3: 1 + 5 = 6, at index 4: 3 + 2 = 5, index 5: 2, index 6 and 7: 0.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "pair_sum after suffix sums",
              values: [6, 5, 2, 0, 0],
              indexLabels: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "found" },
              caption: "pair_sum[s] = #pairs with incident >= s",
            },
          ],
        },
        {
          title: "Answer in O(1) per query: [6, 5]",
          body:
            "\"Strictly greater than q\" means at least q + 1 edges, so the answer is `pair_sum[q + 1]`.\n\n`q = 2` → `pair_sum[3] = 6`; `q = 3` → `pair_sum[4] = 5`. Return `[6, 5]` - no pair was ever re-scanned.",
          pseudoLine: 8,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "pair_sum",
              values: [6, 5, 2, 0, 0],
              indexLabels: [3, 4, 5, 6, 7],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "[6, 5]", sub: "O(n + e + q) - buckets, fix-ups, one suffix pass" },
          ],
        },
      ],
    },
  ],
};
