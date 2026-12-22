import type { Lesson } from "../../lib/types";

const EDGES = [
  [0, 1],
  [0, 2],
  [2, 5],
  [3, 4],
  [4, 2],
];
const DESTINATIONS = [1, 2, 5, 4, 2];
const VERTICES = [0, 1, 2, 3, 4, 5];

export const minimumNumberOfVerticesToReachAllNodes: Lesson = {
  question: 1557,
  statement:
    "Given a directed acyclic graph with `n` vertices numbered `0` to `n-1` and an array `edges` where `edges[i] = [u, v]` is a directed edge from `u` to `v`, return the smallest set of vertices from which every node is reachable. The answer is unique up to order.",
  example: {
    input: "n = 6, edges = [[0,1],[0,2],[2,5],[3,4],[4,2]]",
    output: "[0,3]",
    explanation:
      "0 reaches 1, 2 and 5; 3 reaches 4, 2 and 5. No other vertex is needed, and 0 and 3 cannot be reached from anywhere else.",
  },
  tags: ["Graph", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "reverse-search",
      name: "Reverse search per vertex",
      tagline: "For each vertex, search backwards: if nobody else can reach it, it must be in the answer.",
      time: "O(V·(V + E))",
      space: "O(V + E)",
      pseudocode: [
        "reverse = [[] for _ in range(n)]",
        "for u, v in edges:",
        "    reverse[v].append(u)",
        "result = []",
        "for start in range(n):",
        "    seen, stack = {start}, [start]",
        "    while stack:",
        "        x = stack.pop()",
        "        for p in reverse[x]:",
        "            if p not in seen:",
        "                seen.add(p)",
        "                stack.append(p)",
        "    if seen == {start}:",
        "        result.append(start)",
        "return result",
      ],
      code: `def find_smallest_set(n, edges):
    reverse = [[] for _ in range(n)]
    for u, v in edges:
        reverse[v].append(u)

    result = []
    for start in range(n):
        seen, stack = {start}, [start]
        while stack:
            x = stack.pop()
            for p in reverse[x]:
                if p not in seen:
                    seen.add(p)
                    stack.append(p)
        if seen == {start}:
            result.append(start)
    return result`,
      steps: [
        {
          title: "Edges point forward; search points back",
          body:
            "To know whether something can reach a node, the useful neighbourhood is the **predecessors**, so the first move is to invert every edge: `reverse[v]` lists the nodes with an edge into `v`.\n\nFor `[0, 1]` we store `reverse[1] = [0]`, and so on - five edges give four non-empty lists.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: EDGES,
              caption: "each row is an edge [u, v]",
            },
            {
              kind: "hash",
              label: "reverse (who points here)",
              entries: [
                { key: "1", value: "← 0" },
                { key: "2", value: "← 0, 4" },
                { key: "4", value: "← 3" },
                { key: "5", value: "← 2" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "start = 0: initialize the search",
          body:
            "Each vertex, one at a time, becomes a starting point. The search keeps `seen` (everything it can reach going backwards) and a `stack` for the frontier.\n\nAt the beginning `seen` holds only the start itself.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "0", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "seen", value: "{0}" }] },
          ],
        },
        {
          title: "Pop 0: nobody points at 0",
          body:
            "Pop the only item and look at its predecessors: `reverse[0]` is empty, so the `for` loop over it does nothing and the stack drains immediately.\n\n`seen` never grew beyond `{0}`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "compare" },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "reverse[0]", value: "[]" },
                { name: "seen", value: "{0}" },
              ],
            },
          ],
        },
        {
          title: "seen == {0} → keep 0",
          body:
            "The condition `seen == {start}` is true: no other node can reach 0. A vertex that nothing can reach can never be reached from the set, so it **must** be included: `result = [0]`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[0]", state: "found" }] },
          ],
        },
        {
          title: "start = 1: reached by 0 → skip",
          body:
            "For `start = 1` the search pops 1, finds predecessor 0, marks it and pushes it; popping 0 finds nothing more. `seen` ends as `{1, 0}`, not `{1}` - so 1 is reachable from elsewhere and the `if seen == {start}` test fails: no append.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "start", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0", state: "active" }],
              topLabel: "predecessor pushed",
            },
            {
              kind: "hash",
              label: "reverse",
              entries: [
                { key: "1", value: "← 0", state: "found" },
                { key: "2", value: "← 0, 4" },
                { key: "4", value: "← 3" },
                { key: "5", value: "← 2" },
              ],
            },
            { kind: "vars", items: [{ name: "seen", value: "{1, 0} ≠ {1} → skip" }] },
          ],
        },
        {
          title: "start = 3: again no predecessor",
          body:
            "`reverse[3]` is empty, so `seen` stays `{3}` and the condition is true again: `result = [0, 3]`.\n\nEvery remaining vertex (2, 4, 5) had a predecessor in its search, so none of them was added.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "found", 1: "visited", 3: "found" },
              pointers: [{ name: "start", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "reverse[3]", value: "[]" },
                { name: "result", value: "[0, 3]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [0, 3]",
          body:
            "Six separate backwards searches - one per vertex - each costing O(V + E). That is O(V·(V + E)) overall: correct, but the next approach gets the same answer without a search per vertex.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "found", 1: "visited", 2: "visited", 3: "found", 4: "visited", 5: "visited" },
            },
            { kind: "answer", label: "return", value: "[0, 3]", sub: "the vertices with no incoming edge" },
          ],
        },
      ],
    },
    {
      id: "scan-edges",
      name: "Scan every edge per vertex",
      tagline: "A vertex belongs to the answer exactly when no edge points at it - so check each one against the edge list.",
      time: "O(V·E)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for v in range(n):",
        "    has_parent = False",
        "    for _, dst in edges:",
        "        if dst == v:",
        "            has_parent = True",
        "            break",
        "    if not has_parent:",
        "        result.append(v)",
        "return result",
      ],
      code: `def find_smallest_set(n, edges):
    result = []
    for v in range(n):
        has_parent = False
        for _, dst in edges:
            if dst == v:
                has_parent = True
                break
        if not has_parent:
            result.append(v)
    return result`,
      steps: [
        {
          title: "v = 0: assume no parent",
          body:
            "Same question, cheaper method: vertex `v` belongs to the answer exactly when **no edge points at it**. Instead of searching, just read every edge's destination. `has_parent` starts `False` for `v = 0`.\n\n`result` collects the vertices with no parent.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "edges", rows: EDGES, caption: "column 1 holds the destinations" },
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "active" },
              pointers: [{ name: "v", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "0" },
                { name: "has_parent", value: "False" },
              ],
            },
          ],
        },
        {
          title: "v = 0: compare each destination",
          body:
            "Walk the edges and compare `dst == 0`. The first edge ends at 1: `1 == 0` is false - and so is every other destination (2, 5, 4, 2).\n\nFive comparisons, zero hits.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "edges[i][1]",
              values: DESTINATIONS,
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out" },
              caption: "none equals 0",
            },
            { kind: "calc", left: "1", op: "==", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "has_parent", value: "False" }] },
          ],
        },
        {
          title: "No parent → append 0",
          body: "The inner loop finished without setting `has_parent`, so `if not has_parent` is true: `result = [0]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "vertices", values: VERTICES, states: { 0: "found" } },
            { kind: "vars", items: [{ name: "result", value: "[0]", state: "found" }] },
          ],
        },
        {
          title: "v = 1: first edge hits",
          body:
            "`has_parent` resets to `False`, then the very first edge `[0, 1]` ends at 1: `1 == 1` is true. `break` stops the scan immediately - no need to look at the rest.\n\nSince `has_parent` is true, 1 is skipped.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "edges[i][1]",
              values: DESTINATIONS,
              states: { 0: "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "break",
            },
            { kind: "array", label: "vertices", values: VERTICES, states: { 1: "visited" } },
            { kind: "vars", items: [{ name: "has_parent", value: "True" }] },
          ],
        },
        {
          title: "v = 2: second edge hits",
          body:
            "First edge ends at 1 - a miss - then `[0, 2]` ends at 2: hit and break. Vertex 2 also has a parent, so it is skipped.\n\nNotice the cost: each vertex rescans the edge list from the top.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "edges[i][1]",
              values: DESTINATIONS,
              states: { 0: "out", 1: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "break",
            },
            { kind: "array", label: "vertices", values: VERTICES, states: { 1: "visited", 2: "visited" } },
          ],
        },
        {
          title: "v = 3: no destination is 3",
          body: "All five destinations are checked and none is 3, so `has_parent` stays false and 3 is appended.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "edges[i][1]",
              values: DESTINATIONS,
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out" },
              caption: "none equals 3",
            },
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "found", 3: "active" },
              pointers: [{ name: "v", index: 3 }],
            },
          ],
        },
        {
          title: "Append 3 → result = [0, 3]",
          body: "`result` grows to `[0, 3]` - the same two sources the search found.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "found", 1: "visited", 2: "visited", 3: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "[0, 3]", state: "found" }] },
          ],
        },
        {
          title: "v = 4, 5: both are destinations",
          body: "Edge `[3, 4]` hits 4 and edge `[2, 5]` hits 5, so both are skipped. Every vertex has been classified.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "edges[i][1]",
              values: DESTINATIONS,
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "found", 1: "visited", 2: "visited", 3: "found", 4: "visited", 5: "visited" },
            },
          ],
        },
        {
          title: "Return [0, 3]",
          body:
            "The method is correct, but each of the `n` vertices scans up to `e` edges: O(n·e). A set of destinations turns each membership check into O(1) - the next approach.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "[0, 3]", sub: "O(V·E) time" }],
        },
      ],
    },
    {
      id: "destination-set",
      name: "Set of destinations",
      tagline: "One pass to collect every destination, one pass over the vertices - whatever is missing from the set is a source.",
      time: "O(V + E)",
      space: "O(V)",
      pseudocode: [
        "lookup = set()",
        "for _, v in edges:",
        "    lookup.add(v)",
        "result = []",
        "for i in range(n):",
        "    if i not in lookup:",
        "        result.append(i)",
        "return result",
      ],
      code: `def find_smallest_set(n, edges):
    lookup = set()
    for _, v in edges:
        lookup.add(v)
    result = []
    for i in range(n):
        if i not in lookup:
            result.append(i)
    return result`,
      steps: [
        {
          title: "Collect every destination once",
          body:
            "One pass over the edges is enough: put every `v` (the second number of an edge) into a set. Whatever is missing from that set can never be reached from another vertex.\n\n`lookup` starts empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "edges", rows: EDGES },
            { kind: "hash", label: "lookup", entries: [], emptyHint: "no destinations yet" },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "[0, 1] → add 1",
          body: "The first edge ends at 1, so `lookup = {1}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "edges", rows: EDGES, states: { "0,1": "active" } },
            { kind: "hash", label: "lookup", entries: [{ key: "1", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "[0, 2] → add 2",
          body: "The second edge ends at 2: `lookup = {1, 2}`. Duplicates would be ignored - a set stores each key once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: EDGES,
              states: { "0,1": "found", "1,1": "active" },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "All edges: lookup = {1, 2, 4, 5}",
          body:
            "`[2, 5]` adds 5, `[3, 4]` adds 4, and `[4, 2]` is already there. Four distinct destinations - and 0 and 3 appear in **none** of them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "edges",
              rows: EDGES,
              states: { "0,1": "found", "1,1": "found", "2,1": "found", "3,1": "found", "4,1": "found" },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓", state: "found" },
                { key: "4", value: "✓", state: "found" },
                { key: "5", value: "✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 0: not in lookup → keep",
          body:
            "Now walk the vertices `0..n-1` and test membership. `0 in lookup` is false, so 0 is appended: `result = [0]`.\n\nThat matches the earlier search - nothing reaches 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "membership", left: "0", op: "in", right: "lookup", result: "False" },
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "1", value: "✓", state: "muted" },
                { key: "2", value: "✓", state: "muted" },
                { key: "4", value: "✓", state: "muted" },
                { key: "5", value: "✓", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[0]", state: "found" }] },
          ],
        },
        {
          title: "i = 1: in lookup → skip",
          body:
            "`1 in lookup` is true - edge `[0, 1]` put it there - so the `if` body is skipped. This single set probe replaces a whole scan of the edges.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "membership",
              left: "1",
              op: "in",
              right: "lookup",
              result: "True",
              verdict: "match",
              verdictText: "skip",
            },
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "found", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓", state: "muted" },
                { key: "4", value: "✓", state: "muted" },
                { key: "5", value: "✓", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 3: not in lookup → keep",
          body:
            "Index 2 is a destination (skip), index 3 is not: append it. `result = [0, 3]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "membership", left: "3", op: "in", right: "lookup", result: "False" },
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "found", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[0, 3]", state: "found" }] },
          ],
        },
        {
          title: "Return [0, 3]",
          body:
            "2, 4 and 5 are destinations too, so they are skipped - `result = [0, 3]`.\n\nWhy this is optimal: a vertex with in-degree 0 cannot be reached from anywhere else, so it must be in every answer; and in a DAG every vertex is reachable from some in-degree-0 vertex by walking backwards until no incoming edge remains. So in-degree-0 vertices are exactly the minimum set - one edge pass plus one vertex pass, O(V + E).",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "vertices",
              values: VERTICES,
              states: { 0: "found", 1: "visited", 2: "visited", 3: "found", 4: "visited", 5: "visited" },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓", state: "found" },
                { key: "4", value: "✓", state: "found" },
                { key: "5", value: "✓", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[0, 3]", sub: "O(V + E) time · O(V) space" },
          ],
        },
      ],
    },
  ],
};
