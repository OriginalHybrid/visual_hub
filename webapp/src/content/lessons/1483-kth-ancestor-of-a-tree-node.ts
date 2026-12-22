import type { Lesson } from "../../lib/types";

export const kthAncestorOfATreeNode: Lesson = {
  question: 1483,
  statement:
    "You are given a tree with `n` nodes numbered `0` to `n - 1`, described by a parent array where `parent[i]` is the parent of node `i` and `parent[0] = -1` (node 0 is the root). Implement `TreeAncestor(n, parent)` with a method `getKthAncestor(node, k)` that returns the k-th ancestor of `node`, or `-1` if it does not exist.",
  example: {
    input:
      "n = 7, parent = [-1, 0, 0, 1, 1, 2, 2] · queries (node, k): (3, 1), (5, 2), (6, 3)",
    output: "[1, 0, -1]",
    explanation: "3 → 1 (one edge up), 5 → 2 → 0 (two edges), and 6 → 2 → 0 → -1: node 0 has no parent.",
  },
  tags: ["Tree", "Binary Lifting", "Depth-First Search", "Design"],
  approaches: [
    {
      id: "walk-parent",
      name: "Walk one parent at a time",
      tagline: "The parent array already encodes every edge - a query is just k hops upward.",
      time: "O(k) per query - O(n) worst case",
      space: "O(n) for the stored parent array",
      pseudocode: [
        "store parent[] exactly as given",
        "getKthAncestor(node, k):",
        "    repeat k times:",
        "        node = parent[node]",
        "        if node == -1: return -1",
        "    return node",
      ],
      code: `class TreeAncestor:
    def __init__(self, n, parent):
        self.parent = parent

    def getKthAncestor(self, node, k):
        for _ in range(k):
            node = self.parent[node]
            if node == -1:
                return -1
        return node`,
      steps: [
        {
          title: "The parent array is the tree",
          body:
            "`parent[i]` is the parent of node `i`, and `parent[0] = -1` marks the root. Following one parent edge moves exactly one level up - so the k-th ancestor is simply k parent hops.\n\nThe easy approach stores nothing extra and performs those hops one at a time.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 1, 1, 2, 2],
              caption: "index = node · value = its parent (-1 = root)",
            },
            { kind: "vars", items: [{ name: "n", value: "7" }] },
          ],
        },
        {
          title: "Query (3, 1): stand on 3",
          body:
            "To find the 1st ancestor of 3, start at node 3 and count one hop.\n\n`k = 1` means the loop body runs exactly once.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 3: "active" },
              pointers: [{ name: "node", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "hops left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "One hop: parent[3] = 1",
          body:
            "`node = parent[3] = 1` - one hop consumed, so nothing is left to walk and the loop ends. Return `node = 1`.\n\nThe arrow always points one level up, toward the root.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 3: "visited", 1: "found" },
              pointers: [{ name: "node", index: 1, tone: "mint" }],
              connectors: [{ from: 3, to: 1, label: "parent", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1", state: "found" },
                { name: "hops left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Query (5, 2): two hops",
          body:
            "Now `node = 5` and `k = 2`, so the loop will run twice.\n\nFirst hop: look up `parent[5]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 5: "active" },
              pointers: [{ name: "node", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "5" },
                { name: "hops left", value: "2" },
              ],
            },
          ],
        },
        {
          title: "First hop: 5 → 2",
          body:
            "`parent[5] = 2`, so `node` becomes 2 and only one hop remains.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 5: "visited", 2: "active" },
              pointers: [{ name: "node", index: 2 }],
              connectors: [{ from: 5, to: 2, label: "parent", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "hops left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Second hop: 2 → 0",
          body:
            "`parent[2] = 0` and the last hop is consumed. The loop ends and returns `0` - the root, reached in exactly two steps.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 5: "visited", 2: "visited", 0: "found" },
              pointers: [{ name: "node", index: 0, tone: "mint" }],
              connectors: [
                { from: 5, to: 2, tone: "muted" },
                { from: 2, to: 0, label: "parent", tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "0", state: "found" },
                { name: "hops left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Query (6, 3): three hops",
          body:
            "`node = 6`, `k = 3`. First hop: `parent[6] = 2`, leaving two hops.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 6: "visited", 2: "active" },
              pointers: [{ name: "node", index: 2 }],
              connectors: [{ from: 6, to: 2, label: "parent", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "hops left", value: "2" },
              ],
            },
          ],
        },
        {
          title: "6 → 2 → 0, one hop left",
          body:
            "`parent[2] = 0` - one more hop consumed, one still owed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 6: "visited", 2: "visited", 0: "active" },
              pointers: [{ name: "node", index: 0 }],
              connectors: [
                { from: 6, to: 2, tone: "muted" },
                { from: 2, to: 0, label: "parent", tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "0" },
                { name: "hops left", value: "1" },
              ],
            },
          ],
        },
        {
          title: "The root has no parent",
          body:
            "`parent[0] = -1`: the next hop falls off the tree, so the code returns `-1` immediately. There is no 3rd ancestor of 6.\n\nAll three queries are done: `1`, `0`, `-1`. Each hop is O(1), but a query costs up to `k` hops - O(n) for a deep chain, and O(n) per query times many queries is slow.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 0: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "-1", state: "muted" },
                { name: "result", value: "-1", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "three queries",
              value: "[1, 0, -1]",
              sub: "(3,1) → 1 · (5,2) → 0 · (6,3) → -1",
            },
          ],
        },
      ],
    },
    {
      id: "ancestor-path",
      name: "Store every node's full path",
      tagline: "Precompute each node's whole chain to the root once - then a query is a single list index.",
      time: "O(n·h) to build, O(1) per query",
      space: "O(n·h) - O(n²) in the worst case",
      pseudocode: [
        "for every node v:",
        "    walk v → parent → ... until -1, collecting each node",
        "    path[v] = [v, parent[v], grandparent, ...]",
        "getKthAncestor(node, k):",
        "    if k >= len(path[node]): return -1",
        "    return path[node][k]",
      ],
      code: `class TreeAncestor:
    def __init__(self, n, parent):
        self.path = []
        for v in range(n):
            chain, cur = [], v
            while cur != -1:
                chain.append(cur)
                cur = parent[cur]
            self.path.append(chain)

    def getKthAncestor(self, node, k):
        if k >= len(self.path[node]):
            return -1
        return self.path[node][k]`,
      steps: [
        {
          title: "Trade space for speed",
          body:
            "The walk repeats the same edges across queries. Precompute instead: for every node, store its entire chain to the root, starting with the node itself.\n\nThen `path[node][k]` is the k-th ancestor - one index away, no walking at all.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 1, 1, 2, 2],
              caption: "the input we build from",
            },
            { kind: "vars", items: [{ name: "path[v]", value: "[v, parent[v], ...]" }] },
          ],
        },
        {
          title: "Build path[3]: 3 → 1 → 0",
          body:
            "Start at 3 and follow `parent` until it hits `-1`: `3 → 1 → 0`. The visited cells are connected, and the chain is `[3, 1, 0]`.\n\nBecause the node itself sits at index 0, `path[3][0] = 3` and `path[3][1] = 1`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 3: "visited", 1: "visited", 0: "active" },
              connectors: [
                { from: 3, to: 1, tone: "amber" },
                { from: 1, to: 0, tone: "amber" },
              ],
            },
            { kind: "vars", items: [{ name: "chain", value: "[3, 1, 0]", state: "new" }] },
          ],
        },
        {
          title: "Build path[6]: 6 → 2 → 0",
          body:
            "Same walk for node 6: `6 → 2 → 0`, so `path[6] = [6, 2, 0]`.\n\nEvery node gets its own list - cheap here, but each list can be as long as the tree is deep.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 1, 1, 2, 2],
              states: { 6: "visited", 2: "visited", 0: "active" },
              connectors: [
                { from: 6, to: 2, tone: "amber" },
                { from: 2, to: 0, tone: "amber" },
              ],
            },
            { kind: "vars", items: [{ name: "chain", value: "[6, 2, 0]", state: "new" }] },
          ],
        },
        {
          title: "Seven paths ready",
          body:
            "All chains stored. From now on a query never touches the tree - it only reads one row of this table.\n\nEach row lists the node, then its parent, grandparent, ... in order.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "path[node]",
              rows: [
                ["node", "path[node]"],
                [0, "[0]"],
                [1, "[1, 0]"],
                [2, "[2, 0]"],
                [3, "[3, 1, 0]"],
                [4, "[4, 1, 0]"],
                [5, "[5, 2, 0]"],
                [6, "[6, 2, 0]"],
              ],
              caption: "row = node · cell = its chain toward the root",
            },
          ],
        },
        {
          title: "Query (5, 2): check the length",
          body:
            "`path[5] = [5, 2, 0]` has length 3, so index 2 exists. The guard computes `2 >= 3` → False before anything is read.\n\nIf it were True, the answer would be `-1` straight away.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "path[node]",
              rows: [
                ["node", "path[node]"],
                [0, "[0]"],
                [1, "[1, 0]"],
                [2, "[2, 0]"],
                [3, "[3, 1, 0]"],
                [4, "[4, 1, 0]"],
                [5, "[5, 2, 0]"],
                [6, "[6, 2, 0]"],
              ],
              states: { "6,1": "active" },
            },
            {
              kind: "calc",
              label: "k >= len(path[5])",
              left: "2",
              op: ">=",
              right: "3",
              result: "False",
              verdictText: "index 2 is in range",
            },
          ],
        },
        {
          title: "Read path[5][2] = 0",
          body:
            "Index 2 of `[5, 2, 0]` is `0` - the grandparent. One list access replaces two parent hops, and the same works for any k.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "path[node]",
              rows: [
                ["node", "path[node]"],
                [0, "[0]"],
                [1, "[1, 0]"],
                [2, "[2, 0]"],
                [3, "[3, 1, 0]"],
                [4, "[4, 1, 0]"],
                [5, "[5, 2, 0]"],
                [6, "[6, 2, 0]"],
              ],
              states: { "6,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "5" },
                { name: "k", value: "2" },
                { name: "returned", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Query (6, 3): out of range",
          body:
            "`path[6] = [6, 2, 0]`, length 3 - and this time `3 >= 3` is True.\n\nThere is no index 3, which mirrors the walk running off the root.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "path[node]",
              rows: [
                ["node", "path[node]"],
                [0, "[0]"],
                [1, "[1, 0]"],
                [2, "[2, 0]"],
                [3, "[3, 1, 0]"],
                [4, "[4, 1, 0]"],
                [5, "[5, 2, 0]"],
                [6, "[6, 2, 0]"],
              ],
              states: { "7,1": "active" },
            },
            {
              kind: "calc",
              label: "k >= len(path[6])",
              left: "3",
              op: ">=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "no such index",
            },
          ],
        },
        {
          title: "Return -1 and pay the price",
          body:
            "Out of range means `-1`. So all three queries give `1`, `0`, `-1` again - this time in O(1) each.\n\nThe bill arrives at build time: in a chain of n nodes the paths have lengths 1, 2, ..., n, so memory is O(n²). Binary lifting fixes exactly that.",
          pseudoLine: 5,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Space can explode",
            text: "path[v] stores every ancestor of v. In a chain the total is n(n+1)/2 entries - far too much for n = 50,000.",
          },
          visual: [
            { kind: "answer", label: "three queries", value: "[1, 0, -1]", sub: "O(1) queries · O(n²) space in the worst case" },
          ],
        },
      ],
    },
    {
      id: "binary-lifting",
      name: "Binary lifting",
      tagline: "Keep only 1st, 2nd, 4th, 8th... ancestors per node, then assemble any k from its set bits.",
      time: "O(log n) per query, O(n log n) to build",
      space: "O(n log n)",
      pseudocode: [
        "LOG = n.bit_length()",
        "up[v][0] = parent[v]                  # 2^0 = 1 step",
        "for p in 1 .. LOG-1:                  # 2^p = 2^(p-1) + 2^(p-1)",
        "    for every node v:",
        "        mid = up[v][p-1]",
        "        up[v][p] = -1 if mid == -1 else up[mid][p-1]",
        "getKthAncestor(node, k):",
        "    p = 0",
        "    while k and node != -1:",
        "        if k & 1: node = up[node][p]",
        "        k >>= 1; p += 1",
        "    return node",
      ],
      code: `class TreeAncestor:
    def __init__(self, n, parent):
        LOG = max(1, n.bit_length())
        up = [[-1] * LOG for _ in range(n)]
        for v in range(n):
            up[v][0] = parent[v]
        for p in range(1, LOG):
            for v in range(n):
                mid = up[v][p - 1]
                up[v][p] = -1 if mid == -1 else up[mid][p - 1]
        self.up = up

    def getKthAncestor(self, node, k):
        p = 0
        while k and node != -1:
            if k & 1:
                node = self.up[node][p]
            k >>= 1
            p += 1
        return node`,
      steps: [
        {
          title: "Jump in powers of two",
          body:
            "Walking is slow; full paths are fat. Keep only O(log n) ancestors per node: `up[v][p]` is the 2^p-th ancestor of v. Any k is a sum of powers of two, so it can be assembled from these jumps.\n\nColumn 0 is just the parent array - one step up.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "up[v][0] = parent[v]",
              values: [-1, 0, 0, 1, 1, 2, 2],
              caption: "index = node · value = 1st ancestor",
            },
            { kind: "vars", items: [{ name: "LOG", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Fill up[5][1]: first lookup",
          body:
            "`2^1 = 2 = 1 + 1`: the 2nd ancestor is the 1st ancestor of the 1st ancestor. Start with the inner lookup: `mid = up[5][0] = 2`.\n\nNothing is written yet - we need the value stored at `mid` first.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "up[node][p]",
              rows: [
                ["node", "2^0 = 1", "2^1 = 2", "2^2 = 4"],
                [0, -1, "?", "?"],
                [1, 0, "?", "?"],
                [2, 0, "?", "?"],
                [3, 1, "?", "?"],
                [4, 1, "?", "?"],
                [5, 2, "?", "?"],
                [6, 2, "?", "?"],
              ],
              states: { "6,1": "active" },
            },
            { kind: "vars", items: [{ name: "mid", value: "up[5][0] = 2", state: "new" }] },
          ],
        },
        {
          title: "Second lookup: write 0",
          body:
            "Now read the row of `mid`: `up[2][0] = 0`. That value goes into `up[5][1]` - and indeed 5 → 2 → 0, the 2nd ancestor of 5 is 0.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "up[node][p]",
              rows: [
                ["node", "2^0 = 1", "2^1 = 2", "2^2 = 4"],
                [0, -1, "?", "?"],
                [1, 0, "?", "?"],
                [2, 0, "?", "?"],
                [3, 1, "?", "?"],
                [4, 1, "?", "?"],
                [5, 2, 0, "?"],
                [6, 2, "?", "?"],
              ],
              states: { "3,1": "compare", "6,2": "found" },
            },
            { kind: "vars", items: [{ name: "up[5][1]", value: "up[2][0] = 0", state: "found" }] },
          ],
        },
        {
          title: "The complete jump table",
          body:
            "Repeating the doubling for every node and every power fills the table. A `-1` means the jump runs past the root.\n\nCheck node 6: its row reads `[2, 0, -1]` - the 1st, 2nd and 4th ancestors of 6 are 2, 0 and none.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "up[node][p]",
              rows: [
                ["node", "2^0 = 1", "2^1 = 2", "2^2 = 4"],
                [0, -1, -1, -1],
                [1, 0, -1, -1],
                [2, 0, -1, -1],
                [3, 1, 0, -1],
                [4, 1, 0, -1],
                [5, 2, 0, -1],
                [6, 2, 0, -1],
              ],
              caption: "up[v][p] = 2^p-th ancestor of v",
            },
          ],
        },
        {
          title: "Query (6, 3): k = 0b11",
          body:
            "`k = 3` is `0b11` in binary - two set bits, so the answer is a jump of 1 followed by a jump of 2. We read the bits from the bottom, keeping `p` as the current power.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "up[node][p]",
              rows: [
                ["node", "2^0 = 1", "2^1 = 2", "2^2 = 4"],
                [0, -1, -1, -1],
                [1, 0, -1, -1],
                [2, 0, -1, -1],
                [3, 1, 0, -1],
                [4, 1, 0, -1],
                [5, 2, 0, -1],
                [6, 2, 0, -1],
              ],
              states: { "7,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "6" },
                { name: "k", value: "3 = 0b11" },
                { name: "p", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Test bit 0: 3 & 1",
          body:
            "The lowest bit decides whether a 2^0 = 1-step jump is needed: `3 & 1 = 1` → yes.\n\nWe have only computed the test so far; the jump happens next.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "up[node][p]",
              rows: [
                ["node", "2^0 = 1", "2^1 = 2", "2^2 = 4"],
                [0, -1, -1, -1],
                [1, 0, -1, -1],
                [2, 0, -1, -1],
                [3, 1, 0, -1],
                [4, 1, 0, -1],
                [5, 2, 0, -1],
                [6, 2, 0, -1],
              ],
              states: { "7,1": "active" },
            },
            { kind: "calc", label: "k & 1", left: "3", op: "&", right: "1", result: "1", verdictText: "bit set → jump" },
          ],
        },
        {
          title: "Jump one step: 6 → 2",
          body:
            "`up[6][0] = 2`, so `node` becomes 2. Then `k >>= 1` gives 1 and `p` becomes 1 - the next bit now represents 2 steps.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "up[node][p]",
              rows: [
                ["node", "2^0 = 1", "2^1 = 2", "2^2 = 4"],
                [0, -1, -1, -1],
                [1, 0, -1, -1],
                [2, 0, -1, -1],
                [3, 1, 0, -1],
                [4, 1, 0, -1],
                [5, 2, 0, -1],
                [6, 2, 0, -1],
              ],
              states: { "7,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "k", value: "1 = 0b1" },
                { name: "p", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Test bit 1: 1 & 1",
          body:
            "`1 & 1 = 1` → the 2^1 = 2-step jump is needed too. The cell it will read is `up[2][1]`, in the row of node 2.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "up[node][p]",
              rows: [
                ["node", "2^0 = 1", "2^1 = 2", "2^2 = 4"],
                [0, -1, -1, -1],
                [1, 0, -1, -1],
                [2, 0, -1, -1],
                [3, 1, 0, -1],
                [4, 1, 0, -1],
                [5, 2, 0, -1],
                [6, 2, 0, -1],
              ],
              states: { "3,2": "active" },
            },
            { kind: "calc", label: "k & 1", left: "1", op: "&", right: "1", result: "1", verdictText: "bit set → jump" },
          ],
        },
        {
          title: "Jump two steps: 2 → -1",
          body:
            "`up[2][1] = -1` - the 2nd ancestor of 2 does not exist. The node is now `-1`, the loop stops, and the query returns `-1`.\n\nAll three queries: `1`, `0`, `-1`. Build is O(n log n), each query O(log k) - the best balance of the three approaches.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "up[node][p]",
              rows: [
                ["node", "2^0 = 1", "2^1 = 2", "2^2 = 4"],
                [0, -1, -1, -1],
                [1, 0, -1, -1],
                [2, 0, -1, -1],
                [3, 1, 0, -1],
                [4, 1, 0, -1],
                [5, 2, 0, -1],
                [6, 2, 0, -1],
              ],
              states: { "3,2": "found" },
            },
            {
              kind: "answer",
              label: "three queries",
              value: "[1, 0, -1]",
              sub: "O(n log n) build · O(log k) per query",
            },
          ],
        },
      ],
    },
  ],
};
