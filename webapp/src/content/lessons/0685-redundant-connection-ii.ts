import type { Lesson } from "../../lib/types";

export const redundantConnectionII: Lesson = {
  question: 685,
  statement:
    "A rooted tree has exactly one root (a node with no parent), every other node has exactly one parent, and every node is reachable from the root. You are given a directed graph that started as a rooted tree with `n` nodes and then got one extra edge added. Return the edge that can be removed so the result is a rooted tree again. If several edges work, return the one that occurs last in `edges`.",
  example: {
    input: "edges = [[1,2],[1,3],[2,3]]",
    output: "[2,3]",
    explanation:
      "Deleting [2,3] leaves 1 → 2 and 1 → 3, a tree rooted at 1. Deleting [1,3] would also work, but [2,3] appears later in the input, so it is the required answer.",
  },
  tags: ["Graph", "Union Find", "Depth-First Search"],
  approaches: [
    {
      id: "try-each-edge",
      name: "Try removing each edge",
      tagline: "Delete one edge at a time, from last to first, and validate what is left as a rooted tree.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "for i from n-1 down to 0:          # last edge first",
        "    if is_tree(skip = i):",
        "        return edges[i]",
        "is_tree(skip):",
        "    parent = [0] * (n+1)",
        "    for each kept edge (u, v):",
        "        if parent[v] != 0: return False",
        "        parent[v] = u",
        "    if number of roots != 1: return False",
        "    walk down from the root",
        "    return True if all n nodes were seen",
      ],
      code: `def find_redundant_connection_ii(edges):
    n = len(edges)
    def is_tree(skip):
        parent = [0] * (n + 1)
        for i, (u, v) in enumerate(edges):
            if i == skip:
                continue
            if parent[v]:
                return False          # v would have two parents
            parent[v] = u
        roots = [v for v in range(1, n + 1) if parent[v] == 0]
        if len(roots) != 1:
            return False
        seen, stack = set(), [roots[0]]
        while stack:                  # walk down from the root
            u = stack.pop()
            seen.add(u)
            stack += [v for v in range(1, n + 1) if parent[v] == u]
        return len(seen) == n
    for i in range(n - 1, -1, -1):
        if is_tree(i):
            return edges[i]`,
      steps: [
        {
          title: "Try the last edge first",
          body:
            "The graph is a rooted tree plus exactly one extra edge, so removing the right edge repairs it. And when several edges would work, the answer must be the one that appears **last** in `edges`.\n\nSo test from the end: skip `edges[2] = [2, 3]` and check whether the other two edges form a rooted tree.",
          pseudoLine: 1,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: ["[1,2]", "[1,3]", "[2,3]"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              caption: "check index 2 first",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "skip", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Look up parent[2] and parent[3]",
          body:
            "`is_tree` rebuilds the parent of every node from the kept edges. Before writing anything it asks: does this node already have a parent?\n\nThe parent table is still empty, so `parent[2]` and `parent[3]` both read 0 - no node would get two parents.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [],
              emptyHint: "every node reads parent = 0",
            },
            {
              kind: "vars",
              items: [
                { name: "parent[2]", value: "0" },
                { name: "parent[3]", value: "0" },
                { name: "two parents?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Record parent[2] = 1, parent[3] = 1",
          body:
            "Both assignments are safe, so write them: 2 hangs under 1, and 3 hangs under 1. Node 1 receives nothing - a node with no incoming edge is a root candidate.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: ["[1,2]", "[1,3]", "[2,3]"],
              states: { 0: "visited", 1: "visited", 2: "out" },
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count roots: exactly one",
          body:
            "A rooted tree has exactly one node with no parent. Scanning the parent table, only node 1 is missing, so `roots = [1]` and the count is 1 - the check passes.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "1", value: "0 (root)", state: "found" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "roots", value: "[1]" },
                { name: "len(roots)", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop 1 → push its children 2 and 3",
          body:
            "Now prove every node really hangs below that root. Start the stack with 1, pop it, mark it seen, and push every node whose parent is 1: that is 2 and 3.\n\nThe stack reads bottom-to-top as `2, 3`, so the next pop returns 3.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "2" }, { value: "3", state: "active" }],
              topLabel: "top = 3",
            },
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3],
              states: { 0: "found" },
              caption: "seen so far: {1}",
            },
          ],
        },
        {
          title: "Stack empty, 3 nodes seen = n",
          body:
            "Pop 3 and then 2 - neither has children - and the stack empties with `seen = {1, 2, 3}`.\n\nCount them: 3 seen equals `n = 3`. One root, no double parent, everything reachable - removing `[2, 3]` really does leave a rooted tree, so `is_tree(2)` returns True.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [],
              topLabel: "empty",
            },
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "seen = {1, 2, 3}",
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "len(seen) == n",
            },
          ],
        },
        {
          title: "Return [2, 3]",
          body:
            "The first edge tested from the end was already the answer: `[2, 3]`.\n\n`[1, 3]` would also leave a valid tree - that is exactly why we scan backwards and stop at the first success.",
          pseudoLine: 3,
          codeLine: 22,
          note: {
            kind: "tip",
            title: "Why the full check matters",
            text: "In the other example [[1,2],[2,3],[3,4],[4,1],[1,5]] removing [1,5] passes the parent check but fails the walk: the only root is 5 and nothing hangs under it (1 → 2 → 3 → 4 → 1 is a cycle). i drops to 3, removing [4,1] works, and it is returned.",
          },
          visual: [{ kind: "answer", label: "return", value: "[2, 3]", sub: "the last valid edge" }],
        },
      ],
    },
    {
      id: "union-find-two-cases",
      name: "Union-Find with two cases",
      tagline: "Catch the double parent with a map, then let union-find decide which of the two candidate edges closes a cycle.",
      time: "O(n · α(n)) ≈ O(n)",
      space: "O(n)",
      pseudocode: [
        "for u, v in edges:                  # pass 1: parents",
        "    if v already has a parent:",
        "        cand1 = [parent[v], v]      # earlier edge",
        "        cand2 = [u, v]              # later edge",
        "    parent[v] = u",
        "uf = one set per node",
        "for u, v in edges:                  # pass 2: cycle hunt",
        "    if [u, v] == cand2: skip",
        "    ru, rv = find(u), find(v)",
        "    if ru == rv:",
        "        return cand1 if cand2 else [u, v]",
        "    union(ru, rv)",
        "return cand2",
      ],
      code: `def find_redundant_connection_ii(edges):
    n = len(edges)
    uf = list(range(n + 1))
    def find(x):
        while uf[x] != x:
            uf[x] = uf[uf[x]]          # path halving
            x = uf[x]
        return x
    parent = {}
    cand1 = cand2 = None
    for u, v in edges:
        if v in parent:
            cand1, cand2 = [parent[v], v], [u, v]
        parent[v] = u
    for u, v in edges:
        if [u, v] == cand2:
            continue
        ru, rv = find(u), find(v)
        if ru == rv:
            return cand1 if cand2 else [u, v]
        uf[ru] = rv
    return cand2`,
      steps: [
        {
          title: "Two ways an edge can be extra",
          body:
            "A rooted tree plus one edge is broken in at most two ways: some node ends up with **two parents**, or a **cycle** appears - often both. A parent map catches the first; union-find catches the second.\n\nPass 1 walks the edges and remembers the first parent of every node.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: ["[1,2]", "[1,3]", "[2,3]"],
            },
            { kind: "hash", label: "parent", entries: [], emptyHint: "nothing recorded yet" },
            { kind: "hash", label: "uf", entries: [], emptyHint: "each node is its own set" },
          ],
        },
        {
          title: "Edge [1,2]: parent[2] = 1",
          body:
            "Look up `2` in the parent map: it is missing, so it has no parent yet. Only then assign `parent[2] = 1`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: ["[1,2]", "[1,3]", "[2,3]"],
              states: { 0: "active" },
              pointers: [{ name: "edge", index: 0 }],
            },
            { kind: "hash", label: "parent", entries: [{ key: "2", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "2 in parent?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Edge [1,3]: parent[3] = 1",
          body:
            "`3` is also unseen, so `parent[3] = 1`. No node has two parents so far.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: ["[1,2]", "[1,3]", "[2,3]"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "edge", index: 1 }],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "3 in parent?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Edge [2,3]: 3 already has parent 1",
          body:
            "Now the lookup hits: `parent[3] = 1` already exists. Node 3 has two incoming edges, so one of them is the extra one.\n\nThe earlier edge becomes `cand1 = [1, 3]`, the later one `cand2 = [2, 3]`, and the map is overwritten to `parent[3] = 2`.",
          pseudoLine: 2,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: ["[1,2]", "[1,3]", "[2,3]"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "edge", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "both point to 3", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1 → 2", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "parent[3]", value: "1 (exists)", state: "active" },
                { name: "cand1", value: "[1, 3]" },
                { name: "cand2", value: "[2, 3]" },
              ],
            },
          ],
        },
        {
          title: "Pass 2, edge [1,2]: roots 1 and 2 differ",
          body:
            "Pass 2 runs union-find while **skipping cand2** - this tests the hypothesis that cand2 is the extra edge. For `[1, 2]`: `find(1) = 1` and `find(2) = 2`.\n\nDifferent roots mean no cycle yet, so merge: `uf[1] = 2`.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "find(1)", value: "1" },
                { name: "find(2)", value: "2" },
                { name: "same root?", value: "no", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "uf",
              entries: [
                { key: "1", value: "→ 2", state: "new" },
                { key: "2", value: "2 (root)" },
                { key: "3", value: "3 (root)" },
              ],
            },
          ],
        },
        {
          title: "Edge [1,3]: find(1) climbs to 2",
          body:
            "`find(1)` walks the chain: `uf[1] = 2` and `uf[2] = 2`, so the root is 2. Meanwhile `find(3) = 3`.\n\nStill different roots → merge again: `uf[2] = 3`.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "find(1)", value: "1 → 2" },
                { name: "find(3)", value: "3" },
                { name: "same root?", value: "no", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "uf",
              entries: [
                { key: "1", value: "→ 2" },
                { key: "2", value: "→ 3", state: "new" },
                { key: "3", value: "3 (root)" },
              ],
            },
          ],
        },
        {
          title: "Skip cand2 = [2,3]",
          body:
            "The remaining edge is exactly the one we are pretending is extra, so it is left out of the union-find. Skipping it is what we are testing.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: ["[1,2]", "[1,3]", "[2,3]"],
              states: { 0: "visited", 1: "visited", 2: "out" },
              pointers: [{ name: "edge", index: 2 }],
              caption: "cand2 is not unioned",
            },
            {
              kind: "hash",
              label: "uf",
              entries: [
                { key: "1", value: "→ 2" },
                { key: "2", value: "→ 3" },
                { key: "3", value: "3 (root)" },
              ],
            },
          ],
        },
        {
          title: "No cycle → cand2 is the answer",
          body:
            "The second pass finished without ever seeing `find(u) == find(v)`, so without `[2, 3]` the graph is acyclic - and pass 1 already showed it is a tree. Return `[2, 3]`.\n\nIf a cycle had been found, the answer would be `cand1`: then the earlier edge into node 3 is the bad one.",
          pseudoLine: 13,
          codeLine: 22,
          note: {
            kind: "tip",
            title: "When there is no double parent",
            text: "Second example [[1,2],[2,3],[3,4],[4,1],[1,5]]: every node has one parent, so cand1 and cand2 stay None. The union of [4,1] fails - 4 and 1 already share a root - so it returns [4,1].",
          },
          visual: [{ kind: "answer", label: "return", value: "[2, 3]", sub: "no cycle without it" }],
        },
      ],
    },
  ],
};
