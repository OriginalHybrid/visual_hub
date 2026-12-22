import type { Lesson } from "../../lib/types";

export const validateBinaryTreeNodes: Lesson = {
  question: 1361,
  statement:
    "You are given `n` binary tree nodes numbered `0` to `n - 1`. Node `i` has children `leftChild[i]` and `rightChild[i]`, where `-1` means there is no child. Return `true` if and only if all the given nodes form exactly one valid binary tree.",
  example: {
    input: "n = 4, leftChild = [1,-1,3,-1], rightChild = [2,-1,-1,-1]",
    output: "true",
    explanation: "Node 0 is the root: 0 → 1 (left), 0 → 2 (right), 2 → 3 (left). All 4 nodes are connected with no cycles.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Union Find", "Graph Theory", "Binary Tree"],
  approaches: [
    {
      id: "walk-up",
      name: "Walk up from every node",
      tagline: "Record each node's parent, then climb from every node to check it ends at one root.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "parent = [-1] * n",
        "for i in range(n):",
        "    for c in (leftChild[i], rightChild[i]):",
        "        if c == -1: skip",
        "        if parent[c] != -1: return False",
        "        parent[c] = i",
        "roots = [i for i in range(n) if parent[i] == -1]",
        "if len(roots) != 1: return False",
        "for start in range(n):",
        "    cur, steps = start, 0",
        "    while parent[cur] != -1:",
        "        cur, steps = parent[cur], steps + 1",
        "        if steps > n: return False",
        "    if cur != roots[0]: return False",
        "return True",
      ],
      code: `def validate(n, leftChild, rightChild):
    parent = [-1] * n
    for i in range(n):
        for c in (leftChild[i], rightChild[i]):
            if c == -1:
                continue
            if parent[c] != -1:
                return False
            parent[c] = i
    roots = [i for i in range(n) if parent[i] == -1]
    if len(roots) != 1:
        return False
    for start in range(n):
        cur, steps = start, 0
        while parent[cur] != -1:
            cur, steps = parent[cur], steps + 1
            if steps > n:
                return False
        if cur != roots[0]:
            return False
    return True`,
      steps: [
        {
          title: "Read the input as edges",
          body:
            "Each node lists two children. Read the matrix row by row: node 0 points to 1 (left) and 2 (right), node 2 points to 3, and `-1` means nothing.\n\nA valid binary tree is exactly: every node has **at most one** parent, exactly **one** node has no parent (the root), and everything hangs under that root.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "node → (left, right)",
              rows: [
                [1, 2],
                [-1, -1],
                [3, -1],
                [-1, -1],
              ],
              caption: "row i = node i · first column = leftChild[i], second = rightChild[i]",
            },
          ],
        },
        {
          title: "parent array starts empty",
          body:
            "`parent[c]` will store who points at node `c`. All `-1` for now, because no node has been seen as a child yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, -1, -1, -1],
              indexLabels: [0, 1, 2, 3],
            },
          ],
        },
        {
          title: "Node 0 claims children 1 and 2",
          body:
            "Process node 0: child 1 has no parent yet, so `parent[1] = 0`. Child 2 likewise gets `parent[2] = 0`.\n\nThe arcs show each parent → child assignment.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, -1],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "found", 2: "found" },
              connectors: [
                { from: 0, to: 1, label: "left", tone: "mint" },
                { from: 0, to: 2, label: "right", tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Node 2 claims child 3",
          body:
            "Node 1 has no children (`-1, -1`), so skip it. Node 2 points left at 3: `parent[3] = 2`.\n\nNo node was ever claimed twice - the duplicate check never fired.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 3: "found" },
              connectors: [{ from: 2, to: 3, label: "left", tone: "mint" }],
            },
          ],
        },
        {
          title: "Who has no parent?",
          body:
            "Scan the array: only node 0 is still `-1`. So `roots = [0]` - exactly one candidate root.\n\nTwo roots would mean a forest; zero roots would mean every node is somebody's child, which forces a cycle.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "roots", value: "[0]" }, { name: "len(roots)", value: "1" }] },
          ],
        },
        {
          title: "Exactly one root → continue",
          body:
            "`len(roots) == 1`, so the early `return False` is skipped and the traversal starts.\n\nIf this check failed, we would already know the answer was `false`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(roots) != 1", value: "false", state: "muted" },
                { name: "root", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Walk up from 3: 3 → 2 → 0",
          body:
            "For every node, follow `parent` until it runs out. From 3: `3 → 2 → 0`, two steps, ending at the root.\n\nA walk that never ends means a cycle - the `steps > n` guard catches it.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 2: "visited", 3: "active" },
              connectors: [
                { from: 3, to: 2, tone: "amber" },
                { from: 2, to: 0, tone: "amber" },
              ],
            },
            { kind: "vars", items: [{ name: "steps", value: "2" }, { name: "cur", value: "0" }] },
          ],
        },
        {
          title: "Walk up from 1: 1 → 0",
          body:
            "From 1: `1 → 0`, one step, the root again. Nodes 0 and 2 also end at 0 (0 immediately, 2 in one step).\n\nEvery walk finishes at the same root, so the structure is one tree.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [-1, 0, 0, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "active" },
              connectors: [{ from: 1, to: 0, tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "steps", value: "1" }, { name: "cur", value: "0" }] },
          ],
        },
        {
          title: "All walks reach the root → True",
          body:
            "Return `true`. The literal approach works, but each of the n walks can be n steps long - that is O(n²). A disjoint-set structure can answer “same component?” much faster.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "every node reaches root 0" }],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline: "Merge each parent with its child; reject an edge that reuses a child or closes a cycle.",
      time: "O(n α(n))",
      space: "O(n)",
      pseudocode: [
        "dsu = [0, 1, ..., n-1]",
        "has_parent = [False] * n",
        "find(x): climb dsu pointers to the set root",
        "for i in range(n):",
        "    for c in (leftChild[i], rightChild[i]):",
        "        if c == -1: skip",
        "        if has_parent[c]: return False",
        "        if find(i) == find(c): return False",
        "        has_parent[c] = True",
        "        dsu[find(c)] = find(i)",
        "return number of sets == 1",
      ],
      code: `def validate(n, leftChild, rightChild):
    dsu = list(range(n))
    has_parent = [False] * n

    def find(x):
        while dsu[x] != x:
            dsu[x] = dsu[dsu[x]]
            x = dsu[x]
        return x

    for i in range(n):
        for c in (leftChild[i], rightChild[i]):
            if c == -1:
                continue
            if has_parent[c] or find(i) == find(c):
                return False
            has_parent[c] = True
            dsu[find(c)] = find(i)
    return sum(find(i) == i for i in range(n)) == 1`,
      steps: [
        {
          title: "Every node starts in its own set",
          body:
            "`dsu` is a disjoint-set structure: each node points at a representative. Initially every node is its own representative - four singleton sets `{0} {1} {2} {3}`.\n\n`has_parent` separately remembers whether a node was already claimed as a child.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dsu",
              values: [0, 1, 2, 3],
              indexLabels: [0, 1, 2, 3],
              caption: "dsu[x] = x → x is its own set root",
            },
            { kind: "vars", items: [{ name: "sets", value: "4" }] },
          ],
        },
        {
          title: "find(1) climbs to its root",
          body:
            "`find` follows `dsu` pointers until a node points at itself. Right now `find(1) = 1` - a one-step climb.\n\nAfter merges the chains grow, and path compression keeps them short.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dsu",
              values: [0, 1, 2, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
          ],
        },
        {
          title: "Edge 0 → 1: check, then merge",
          body:
            "First edge, from 0 to its left child 1. Two conditions: 1 has no parent yet (`has_parent[1]` is false), and `find(0) = 0` ≠ `find(1) = 1` - different sets, so the edge cannot close a loop.\n\nIf either check failed we would return `false` immediately.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dsu",
              values: [0, 1, 2, 3],
              indexLabels: [0, 1, 2, 3],
              pointers: [
                { name: "find(0)", index: 0 },
                { name: "find(1)", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "has_parent[1]", value: "false" }, { name: "same set?", value: "no" }] },
          ],
        },
        {
          title: "Merge: dsu[1] = 0",
          body:
            "Mark 1 as claimed (`has_parent[1] = True`) and attach its set under 0's root: `dsu[1] = 0`. Now `{0, 1}` share the root 0.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "dsu",
              values: [0, 0, 2, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "sets", value: "3" }, { name: "has_parent[1]", value: "true" }] },
          ],
        },
        {
          title: "Edge 0 → 2: merge into 0",
          body:
            "Node 0's right child is 2: `find(0) = 0`, `find(2) = 2`, different sets and 2 has no parent → merge, `dsu[2] = 0`.\n\nOne set now spans `{0, 1, 2}`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "dsu",
              values: [0, 0, 0, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "found" },
            },
            { kind: "vars", items: [{ name: "sets", value: "2" }] },
          ],
        },
        {
          title: "Edge 2 → 3: find(2) climbs to 0",
          body:
            "Node 2's left child is 3. `find(2)` climbs `2 → 0` and returns 0; `find(3) = 3`. Still different sets - and 3 has no parent - so the merge is safe.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dsu",
              values: [0, 0, 0, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "visited", 3: "active" },
              connectors: [{ from: 2, to: 0, label: "find", tone: "amber" }],
              pointers: [{ name: "find(3)", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "Merge: dsu[3] = 0",
          body:
            "`has_parent[3] = True` and `dsu[3] = 0`. All four nodes now live in a single set.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "dsu",
              values: [0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 3: "found" },
            },
            { kind: "vars", items: [{ name: "sets", value: "1" }] },
          ],
        },
        {
          title: "One set → True",
          body:
            "Count the nodes that are their own root after compression: only 0. Exactly one set means everything is connected, and the checks along the way rejected second parents and cycles.\n\nThe near-constant `find` makes this `O(n α(n))` - but a plain traversal is even simpler.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "one connected set, no cycle" }],
        },
      ],
    },
    {
      id: "root-dfs",
      name: "Root + DFS",
      tagline: "Find the single parentless root, then traverse once - any revisit is a cycle or a second parent.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parent_count = [0] * n",
        "for i in range(n):",
        "    for c in (leftChild[i], rightChild[i]):",
        "        if c != -1: parent_count[c] += 1",
        "roots = [i for i in range(n) if parent_count[i] == 0]",
        "if len(roots) != 1: return False",
        "stack, seen = [roots[0]], {roots[0]}",
        "while stack:",
        "    node = stack.pop()",
        "    for c in (leftChild[node], rightChild[node]):",
        "        if c == -1: skip",
        "        if c in seen: return False",
        "        seen.add(c); stack.append(c)",
        "return len(seen) == n",
      ],
      code: `def validate(n, leftChild, rightChild):
    parent_count = [0] * n
    for i in range(n):
        for c in (leftChild[i], rightChild[i]):
            if c != -1:
                parent_count[c] += 1
    roots = [i for i in range(n) if parent_count[i] == 0]
    if len(roots) != 1:
        return False
    stack, seen = [roots[0]], {roots[0]}
    while stack:
        node = stack.pop()
        for c in (leftChild[node], rightChild[node]):
            if c == -1:
                continue
            if c in seen:
                return False
            seen.add(c)
            stack.append(c)
    return len(seen) == n`,
      steps: [
        {
          title: "Count how many parents each node has",
          body:
            "Scan every child entry and increment its counter. `-1` entries are not nodes, so they are skipped.\n\nA binary tree allows at most one parent per node - the counter makes duplicates visible.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parent_count",
              values: [0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3],
            },
          ],
        },
        {
          title: "First row: 0 → 1 and 0 → 2",
          body:
            "Node 0's children are 1 and 2, so `parent_count[1] = 1` and `parent_count[2] = 1`.\n\nThe matrix row lights up as it is read.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "node → (left, right)",
              rows: [
                [1, 2],
                [-1, -1],
                [3, -1],
                [-1, -1],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "row i = node i",
            },
            {
              kind: "array",
              label: "parent_count",
              values: [0, 1, 1, 0],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Node 2 → 3",
          body:
            "Node 1 contributes nothing. Node 2's left child is 3 → `parent_count[3] = 1`.\n\nFinal counts: `[0, 1, 1, 1]` - every node except 0 has a parent.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "node → (left, right)",
              rows: [
                [1, 2],
                [-1, -1],
                [3, -1],
                [-1, -1],
              ],
              states: { "2,0": "active" },
              caption: "row i = node i",
            },
            {
              kind: "array",
              label: "parent_count",
              values: [0, 1, 1, 1],
              indexLabels: [0, 1, 2, 3],
              states: { 3: "found" },
            },
          ],
        },
        {
          title: "Exactly one node with no parent",
          body:
            "`roots = [0]` - only node 0 was never a child. Exactly one root is required: zero roots means a cycle swallowed everything, two roots means a forest.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parent_count",
              values: [0, 1, 1, 1],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "roots", value: "[0]" }] },
          ],
        },
        {
          title: "Start the DFS from the root",
          body:
            "`len(roots) == 1` passes, so push the root: `stack = [0]`, `seen = {0}`.\n\n`seen` is the set of nodes already reached - it is what will detect cycles.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0", state: "active" }],
              topLabel: "top",
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "root", state: "found" }] },
          ],
        },
        {
          title: "Pop 0, push 1 and 2",
          body:
            "`stack.pop()` removes 0. Its children are 1 and 2: neither is in `seen`, so both are marked and pushed.\n\nAfter the push `seen = {0, 1, 2}` and `stack = [1, 2]` - 2 on top, because it was pushed last.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "root", state: "found" },
                { key: "1", value: "from 0", state: "new" },
                { key: "2", value: "from 0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 2 → push 3",
          body:
            "2 is on top. Pop it, and its only child is 3: add it to `seen` and push it.\n\n`seen = {0, 1, 2, 3}` - every node has now been reached exactly once.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "root", state: "found" },
                { key: "1", value: "from 0", state: "found" },
                { key: "2", value: "from 0", state: "found" },
                { key: "3", value: "from 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 and 1 - both leaves",
          body:
            "3 and 1 have no children, so popping them adds nothing. The stack empties and the `while` loop ends.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "root", state: "found" },
                { key: "1", value: "from 0", state: "found" },
                { key: "2", value: "from 0", state: "found" },
                { key: "3", value: "from 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All n nodes seen → True",
          body:
            "`len(seen) == n` (4 == 4) → return `true`.\n\nIf a child had already been in `seen`, the function would have returned `false`: that single check catches both a node with two parents and a cycle. And if some nodes were never reached, the final count would be short.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
