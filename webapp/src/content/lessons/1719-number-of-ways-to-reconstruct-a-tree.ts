import type { Lesson } from "../../lib/types";

export const numberOfWaysToReconstructATree: Lesson = {
  question: 1719,
  statement:
    "You are given every comparable pair of some rooted tree: `pairs[i] = [x, y]` appears if and only if `x` is an ancestor of `y` or `y` is an ancestor of `x`. Return `0` if no rooted tree fits, `1` if exactly one fits, and `2` if more than one fits.",
  example: {
    input: "pairs = [[1,2],[2,3]]",
    output: "1",
    explanation: "The only tree is root 2 with children 1 and 3.",
  },
  tags: ["Tree", "Graph", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "try-every-root",
      name: "Try every root",
      tagline: "Guess the root, rebuild the tree, and check the pairs against the definition.",
      time: "O(n · (n + m))",
      space: "O(n + m)",
      pseudocode: [
        "adj = neighbor sets from pairs",
        "n = number of nodes",
        "best = 0",
        "for root in nodes:",
        "    if len(adj[root]) != n - 1: continue    # only a root sees everyone",
        "    best = max(best, walk(root, [], set()))",
        "return best",
        "",
        "walk(u, ancestors, seen):",
        "    if some ancestor of u is not adjacent to u: return 0",
        "    seen.add(u)",
        "    ways = 1",
        "    for v in adj[u] sorted by degree descending, v not seen:",
        "        sub = walk(v, ancestors + [u], seen)",
        "        if sub == 0: return 0",
        "        if sub == 2 or degree(v) == degree(u): ways = 2    # swap u and v",
        "    return ways",
      ],
      code: `from collections import defaultdict

def check_ways(pairs):
    adj = defaultdict(set)
    for x, y in pairs:
        adj[x].add(y)
        adj[y].add(x)
    n, best = len(adj), 0
    for root in adj:
        if len(adj[root]) == n - 1:
            best = max(best, walk(adj, root, [], set()))
    return best

def walk(adj, u, ancestors, seen):
    if any(a not in adj[u] for a in ancestors):
        return 0
    seen.add(u)
    ways = 1
    for v in sorted(adj[u], key=lambda x: -len(adj[x])):
        if v not in seen:
            sub = walk(adj, v, ancestors + [u], seen)
            if sub == 0:
                return 0
            if sub == 2 or len(adj[v]) == len(adj[u]):
                ways = 2
    return ways`,
      steps: [
        {
          title: "Pairs are a comparability graph",
          body:
            "Each pair says one node is an ancestor of the other - and every comparable pair appears in `pairs`. So `adj` is simply the pair graph: `adj[2] = {1, 3}` means 2 is comparable with 1 and 3.\n\nA root is comparable with everyone, so only a node of degree `n - 1` can be the root.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
              ],
              caption: "each row is one pair - one ancestor, one descendant",
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "{2}" },
                { key: "2", value: "{1, 3}" },
                { key: "3", value: "{2}" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Only node 2 can be root",
          body:
            "Degrees: node 1 → 1, node 2 → 2, node 3 → 1. With `n = 3`, `n - 1 = 2`, so the loop only ever calls `walk` for node 2 - roots 1 and 3 are skipped.",
          pseudoLine: 5,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "No universal node → 0",
            text:
              "If no node had degree n - 1 the answer would be 0 immediately - e.g. pairs = [[1,2],[2,3],[2,4],[1,5]] has max degree 3 < 4.",
          },
          visual: [
            {
              kind: "array",
              label: "degree of each node",
              values: [1, 2, 1],
              indexLabels: [1, 2, 3],
              states: { 0: "muted", 1: "active", 2: "muted" },
              pointers: [{ name: "root?", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "degree = n − 1, so node 2 can be the root",
            },
          ],
        },
        {
          title: "Walk from root 2",
          body:
            "Call `walk(2, ancestors = [], seen = {})`. `ancestors` is the path from the root down to the current node - empty at the top.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "2", value: "root", state: "new" }] },
            { kind: "hash", label: "ancestors of 2", entries: [], emptyHint: "nothing above the root" },
          ],
        },
        {
          title: "Child 1: node 2 must be adjacent",
          body:
            "The first unseen neighbour of 2 is 1, so recurse: `walk(1, ancestors = [2])`. Before going deeper, every ancestor must be adjacent to the current node - and `2 ∈ adj[1]` holds.\n\nNode 1 has no other neighbours, so it returns 1.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "{2}", state: "active" },
                { key: "2", value: "{1, 3}", state: "found" },
                { key: "3", value: "{2}", state: "muted" },
              ],
            },
            { kind: "hash", label: "ancestors of 1", entries: [{ key: "2", value: "root" }] },
          ],
        },
        {
          title: "Child 3: node 2 must be adjacent",
          body:
            "Back at the root, the next unseen neighbour is 3: `walk(3, ancestors = [2])`. Again `2 ∈ adj[3]` - the root really is adjacent to every node. Node 3 also returns 1.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "{2}", state: "muted" },
                { key: "2", value: "{1, 3}", state: "found" },
                { key: "3", value: "{2}", state: "active" },
              ],
            },
            { kind: "hash", label: "ancestors of 3", entries: [{ key: "2", value: "root" }] },
          ],
        },
        {
          title: "No equal degrees → one way",
          body:
            "For each child the walk compares degrees with its parent: `deg(1) = 1` vs `deg(2) = 2`, and `deg(3) = 1` vs 2 - never equal, so no swap is possible and `ways` stays 1.\n\nEqual degrees would mean the two nodes can exchange places, giving a second tree - that is when the answer becomes 2 (e.g. `pairs = [[1,2]]`).",
          pseudoLine: 16,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "degree of each node",
              values: [1, 2, 1],
              indexLabels: [1, 2, 3],
              states: { 0: "compare", 1: "active", 2: "compare" },
            },
            { kind: "calc", left: "1", op: "≠", right: "2", result: "True" },
          ],
        },
        {
          title: "Return 1",
          body:
            "One root produced one valid walk with no swaps, so exactly one tree fits: `2 → 1` and `2 → 3`. Return `1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "one rooted tree" },
          ],
        },
      ],
    },
    {
      id: "degree-sorted-scan",
      name: "Degree-sorted scan",
      tagline: "Visit nodes from most to least connected: each node's parent is its placed neighbour with the smallest degree.",
      time: "O(m + n log n)",
      space: "O(n + m)",
      pseudocode: [
        "adj = neighbor sets from pairs",
        "n, ways = number of nodes, 1",
        "placed = {}",
        "for node in nodes sorted by degree descending:",
        "    parent = placed neighbor of node with the smallest degree",
        "    if parent is missing:",
        "        if node is not adjacent to all n - 1 others: return 0",
        "    else:",
        "        if some neighbor x != parent is not adjacent to parent: return 0",
        "        if degree(parent) == degree(node): ways = 2    # they can swap",
        "    placed.add(node)",
        "return ways",
      ],
      code: `from collections import defaultdict

def check_ways(pairs):
    adj = defaultdict(set)
    for x, y in pairs:
        adj[x].add(y)
        adj[y].add(x)
    n, ways = len(adj), 1
    placed = set()
    for node in sorted(adj, key=lambda v: -len(adj[v])):
        parent = max((x for x in adj[node] if x in placed),
                     key=lambda x: -len(adj[x]), default=0)
        if parent == 0:
            if len(adj[node]) != n - 1:
                return 0
        else:
            if any(x != parent and x not in adj[parent] for x in adj[node]):
                return 0
            if len(adj[parent]) == len(adj[node]):
                ways = 2
        placed.add(node)
    return ways`,
      steps: [
        {
          title: "Build adjacency sets",
          body:
            "Turn the pair list into sets: `adj[1] = {2}`, `adj[2] = {1, 3}`, `adj[3] = {2}`. `m` below is the number of pairs.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "pairs",
              rows: [
                [1, 2],
                [2, 3],
              ],
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "{2}" },
                { key: "2", value: "{1, 3}" },
                { key: "3", value: "{2}" },
              ],
            },
          ],
        },
        {
          title: "Process nodes by degree",
          body:
            "Sort nodes from highest to lowest degree: `[2, 1, 3]` (ties keep their order). The most connected node comes first, so when a node is processed, all of its possible ancestors are already placed.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "degree of each node",
              values: [1, 2, 1],
              indexLabels: [1, 2, 3],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "order", value: "[2, 1, 3]" }] },
          ],
        },
        {
          title: "node 2: no placed neighbour",
          body:
            "`placed` is empty, so the candidate set is empty and `parent = 0`. A node with nothing above it must be the root.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "placed", entries: [], emptyHint: "nothing placed yet" },
            {
              kind: "array",
              label: "degree of each node",
              values: [1, 2, 1],
              indexLabels: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
          ],
        },
        {
          title: "Root check: 2 = n - 1",
          body:
            "With no parent, the only requirement is being adjacent to all `n - 1 = 2` other nodes. `deg(2) = 2`, so node 2 passes. Otherwise the pairs could never describe a tree and we would return 0.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "degree of each node",
              values: [1, 2, 1],
              indexLabels: [1, 2, 3],
              states: { 1: "found" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "adjacent to everyone → valid root",
            },
          ],
        },
        {
          title: "node 1: parent = 2",
          body:
            "Now `placed = {2}`. Node 1's placed neighbours are `{2}`, so `parent = 2`.\n\nWhy the smallest degree? A placed neighbour is an ancestor, and the closest ancestor has the fewest descendants - so it has the smallest degree.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "placed", entries: [{ key: "2", value: "placed", state: "new" }] },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "{2}", state: "active" },
                { key: "2", value: "{1, 3}", state: "found" },
                { key: "3", value: "{2}" },
              ],
            },
          ],
        },
        {
          title: "1's other neighbours sit in adj[2]",
          body:
            "Every neighbour of 1 except its parent is a descendant, hence also a descendant of the parent - so it must be in `adj[2]`.\n\nNode 1 has no other neighbours, so the check is vacuously true. If a neighbour were missing from `adj[2]`, the pairs would claim two incomparable nodes are related - return 0.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "1", value: "{2}", state: "active" },
                { key: "2", value: "{1, 3}", state: "found" },
                { key: "3", value: "{2}" },
              ],
            },
            {
              kind: "calc",
              label: "neighbours of 1 (except parent) vs adj[2]",
              left: "{ }",
              op: "⊆",
              right: "{1, 3}",
              result: "True",
              verdict: "match",
              verdictText: "no other neighbours to check",
            },
          ],
        },
        {
          title: "Equal degrees? 2 vs 1",
          body:
            "If `degree(parent) == degree(node)` the two nodes can exchange places, producing a second tree, so `ways` becomes 2. Here `deg(2) = 2` and `deg(1) = 1` - different, `ways` stays 1.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "degree of each node",
              values: [1, 2, 1],
              indexLabels: [1, 2, 3],
              states: { 0: "active", 1: "compare" },
            },
            { kind: "calc", left: "2", op: "≠", right: "1", result: "True" },
          ],
        },
        {
          title: "node 3: same story",
          body:
            "With `placed = {1, 2}`, node 3's placed neighbours are `{2}` again, so `parent = 2`. It has no other neighbours, and `deg(2) = 2 ≠ deg(3) = 1` - all checks pass.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "placed",
              entries: [
                { key: "2", value: "placed" },
                { key: "1", value: "placed" },
                { key: "3", value: "placing", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "degree of each node",
              values: [1, 2, 1],
              indexLabels: [1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "node", index: 2 }],
            },
          ],
        },
        {
          title: "Return ways = 1",
          body:
            "No parent/child pair had equal degree, so exactly one tree satisfies all pairs: `2 → 1`, `2 → 3`. Return `1`.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "O(m + n log n) time · O(n + m) space" },
          ],
        },
      ],
    },
  ],
};
