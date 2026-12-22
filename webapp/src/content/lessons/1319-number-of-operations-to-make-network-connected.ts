import type { Lesson } from "../../lib/types";

export const numberOfOperationsToMakeNetworkConnected: Lesson = {
  question: 1319,
  statement:
    "There are `n` computers numbered `0` to `n - 1`, joined by ethernet cables given as `connections[i] = [a, b]`. You may unplug a cable between two connected computers and plug it between any two disconnected ones. Return the minimum number of such operations to connect all computers, or `-1` if it is impossible.",
  example: {
    input: "n = 4, connections = [[0,1],[0,2],[1,2]]",
    output: "1",
    explanation:
      "Computers {0, 1, 2} are wired together and 3 is isolated. The cable 1-2 is redundant inside the first group, so move it to 3: one operation connects everything.",
  },
  tags: ["Graph", "Depth-First Search", "Breadth-First Search", "Union Find"],
  approaches: [
    {
      id: "dfs-components",
      name: "DFS components",
      tagline: "Flood every connected group once; each extra group needs one moved cable.",
      time: "O(n + E)",
      space: "O(n + E)",
      pseudocode: [
        "if len(connections) < n - 1: return -1",
        "graph = adjacency list built from connections",
        "seen = set()",
        "def dfs(node):",
        "    seen.add(node)",
        "    for nxt in graph[node]:",
        "        if nxt not in seen: dfs(nxt)",
        "components = 0",
        "for node in range(n):",
        "    if node not in seen:",
        "        components += 1",
        "        dfs(node)",
        "return components - 1",
      ],
      code: `def make_connected(n, connections):
    if len(connections) < n - 1:
        return -1
    graph = [[] for _ in range(n)]
    for a, b in connections:
        graph[a].append(b)
        graph[b].append(a)
    seen = set()

    def dfs(node):
        seen.add(node)
        for nxt in graph[node]:
            if nxt not in seen:
                dfs(nxt)

    components = 0
    for node in range(n):
        if node not in seen:
            components += 1
            dfs(node)
    return components - 1`,
      steps: [
        {
          title: "At least n − 1 cables?",
          body:
            "A connected network on 4 computers needs at least `n - 1 = 3` cables - the edges of a spanning tree. We have exactly 3, so the count passes.\n\nWith fewer, some computer could never be reached and the code would return `-1` at once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "connections",
              values: ["0-1", "0-2", "1-2"],
              caption: "each cable can join at most two computers",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "cables", value: "3" },
                { name: "needed", value: "n − 1 = 3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Build the adjacency list",
          body:
            "Cables are undirected, so each one is stored in both directions. Computer 3 appears in no cable, so its list stays empty - that isolation is exactly why a cable must be moved there.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1, 2]", state: "active" },
                { key: "1", value: "[0, 2]", state: "active" },
                { key: "2", value: "[0, 1]", state: "active" },
                { key: "3", value: "[]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "node = 0 is unseen",
          body:
            "`seen` starts empty. The outer loop asks one question per node: has a flood already reached it? For node 0 the answer is no, so the `if` body runs.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing reached yet" },
            { kind: "vars", items: [{ name: "components", value: "0" }] },
          ],
        },
        {
          title: "Component 1 begins",
          body:
            "An unseen node always starts a new component, so `components` goes from 0 to 1. Then `dfs(0)` is launched to mark everything reachable from 0.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "components += 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "components", value: "1", state: "found" }] },
          ],
        },
        {
          title: "dfs(0) marks 0",
          body:
            "Inside the flood, marking comes first: `seen.add(0)`. The call stack holds one frame so far.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3],
              states: { 0: "visited" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node = 0", state: "active" }],
            },
          ],
        },
        {
          title: "dfs(1) → call dfs(2)",
          body:
            "Scanning 0's neighbors finds 1 unseen, so `dfs(1)` is called. It marks 1 and scans its own neighbors: 0 is seen, but 2 is not - the recursion continues.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node = 1", state: "active" },
                { name: "dfs", args: "node = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2) closes the component",
          body:
            "`dfs(2)` marks 2. Both of its neighbors, 0 and 1, are already seen, so its loop ends and it returns; 1 and 0 unwind the same way.\n\nComponent {0, 1, 2} is complete: 3 computers reached with 3 cables.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node = 2 → return", state: "returning" },
                { name: "dfs", args: "node = 1 → return", state: "returning" },
                { name: "dfs", args: "node = 0 → return", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "node = 3 is the only unseen one",
          body:
            "Back in the outer loop. Nodes 1 and 2 are skipped because `seen` holds them; node 3 was never reached, so the branch runs again.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "node", index: 3 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "components", value: "1" }] },
          ],
        },
        {
          title: "components 1 → 2",
          body:
            "`components` becomes 2, and `dfs(3)` marks 3 at once: its neighbor list is empty, so nothing else is reached. Every computer is now in `seen`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "components += 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return components − 1",
          body:
            "Two components need exactly one cable between them, and the redundant cable 1-2 is the one we move. `components - 1 = 1`.\n\nEvery node and cable is visited once: O(n + E) time.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "2 components − 1 cable",
            },
          ],
        },
      ],
    },
    {
      id: "spare-cables",
      name: "Spare cables + components",
      tagline: "Count the cables a spanning forest cannot use - each spare one can join two groups.",
      time: "O(n + E)",
      space: "O(n + E)",
      pseudocode: [
        "graph = adjacency list built from connections",
        "seen = [False] * n",
        "components = 0",
        "for start in range(n):",
        "    if seen[start]: continue",
        "    components += 1",
        "    stack = [start]; seen[start] = True",
        "    while stack:",
        "        node = stack.pop()",
        "        for nxt in graph[node]:",
        "            if not seen[nxt]:",
        "                seen[nxt] = True; stack.append(nxt)",
        "spare = len(connections) - (n - components)",
        "if spare < components - 1: return -1",
        "return components - 1",
      ],
      code: `def make_connected(n, connections):
    graph = [[] for _ in range(n)]
    for a, b in connections:
        graph[a].append(b)
        graph[b].append(a)

    seen = [False] * n
    components = 0
    for start in range(n):
        if seen[start]:
            continue
        components += 1
        stack = [start]
        seen[start] = True
        while stack:
            node = stack.pop()
            for nxt in graph[node]:
                if not seen[nxt]:
                    seen[nxt] = True
                    stack.append(nxt)

    spare = len(connections) - (n - components)
    if spare < components - 1:
        return -1
    return components - 1`,
      steps: [
        {
          title: "Same graph, iterative flood",
          body:
            "The adjacency list is built exactly as before. This time the flood uses an explicit `stack` instead of recursion, `seen` is a list of booleans, and `components` counts the groups we discover.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1, 2]" },
                { key: "1", value: "[0, 2]" },
                { key: "2", value: "[0, 1]" },
                { key: "3", value: "[]", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "components", value: "0" }] },
          ],
        },
        {
          title: "start = 0 is unseen",
          body:
            "The loop takes nodes in order. For `start = 0`, `seen[0]` is `False`, so `continue` is not taken and a new group is about to be flooded.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "array",
              label: "seen",
              values: ["F", "F", "F", "F"],
              indexLabels: [0, 1, 2, 3],
              caption: "index = computer",
            },
          ],
        },
        {
          title: "components 0 → 1",
          body:
            "Count the group, then seed its flood: `stack = [0]` and `seen[0] = True`. Marking at push time means a node never enters the stack twice.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "components += 1", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "0", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 0 → push 1 and 2",
          body:
            "`stack.pop()` removes 0 and its neighbors are scanned: 1 and 2 are unseen, so both are marked and pushed. The stack is now `[1, 2]` - 2 on top, so it is popped next (LIFO).",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "1", state: "visited" },
                { value: "2", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "True" },
                { key: "1", value: "True", state: "new" },
                { key: "2", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 2 → nothing new",
          body:
            "2's neighbors are 0 and 1, both already seen, so nothing is pushed. Only 1 is left on the stack.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "array",
              label: "graph[2]",
              values: [0, 1],
              states: { 0: "muted", 1: "muted" },
              caption: "both neighbors already seen",
            },
          ],
        },
        {
          title: "Pop 1 → stack empty, group done",
          body:
            "1's neighbors are seen too, so the stack drains to `[]` and the `while` loop ends. Component {0, 1, 2} is complete.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "components", value: "1" }] },
          ],
        },
        {
          title: "start = 3 → components 2",
          body:
            "Starts 1 and 2 are skipped (`seen`), but 3 is unseen: `components` becomes 2 and the stack is `[3]`. Its neighbor list is empty, so the flood ends immediately.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "components += 1", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "start", index: 3 }],
            },
          ],
        },
        {
          title: "Pop 3 → no neighbors",
          body:
            "`stack.pop()` returns 3 and `graph[3]` is empty, so the stack empties at once. Two components in total, using 2 spanning edges.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "components", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Spare cables: 3 − 2 = 1",
          body:
            "A spanning forest of 2 components uses `n - components = 4 - 2 = 2` cables. The remaining `3 - 2 = 1` cable is spare - it lies on a cycle and can be unplugged freely.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            {
              kind: "calc",
              label: "spare = cables − spanning",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "n − components", value: "2" },
                { name: "spare", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1 spare ≥ 1 needed → return 1",
          body:
            "Connecting 2 components needs `components - 1 = 1` cable, and we have exactly 1 spare. Return 1.\n\nIf `spare` were smaller we would return `-1`: not enough movable cables.",
          pseudoLine: 15,
          codeLine: 25,
          visual: [
            {
              kind: "calc",
              label: "enough?",
              left: "spare 1",
              op: "≥",
              right: "need 1",
              result: "yes",
              verdict: "match",
              verdictText: "return components − 1",
            },
            { kind: "answer", label: "return", value: "1", sub: "1 spare cable joins the 2 components" },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline: "Merge the ends of every cable; cycles become spare cables, merged sets become components.",
      time: "O(n + E · α(n))",
      space: "O(n)",
      pseudocode: [
        "parent = list(range(n)); size = [1] * n",
        "components = n",
        "def find(x):",
        "    while parent[x] != x:",
        "        parent[x] = parent[parent[x]]",
        "        x = parent[x]",
        "    return x",
        "spare = 0",
        "for a, b in connections:",
        "    ra, rb = find(a), find(b)",
        "    if ra == rb:",
        "        spare += 1",
        "    else:",
        "        if size[ra] < size[rb]: swap",
        "        parent[rb] = ra; size[ra] += size[rb]",
        "        components -= 1",
        "if spare < components - 1: return -1",
        "return components - 1",
      ],
      code: `def make_connected(n, connections):
    parent = list(range(n))
    size = [1] * n
    components = n

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    spare = 0
    for a, b in connections:
        ra, rb = find(a), find(b)
        if ra == rb:
            spare += 1
        else:
            if size[ra] < size[rb]:
                ra, rb = rb, ra
            parent[rb] = ra
            size[ra] += size[rb]
            components -= 1

    if spare < components - 1:
        return -1
    return components - 1`,
      steps: [
        {
          title: "Four computers, four sets",
          body:
            "`parent[x]` points toward x's set root; a root points at itself. Initially every computer is its own set, so `components = n = 4` and no cable is spare.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "index = computer · value = its parent",
            },
            { kind: "vars", items: [{ name: "components", value: "4" }, { name: "spare", value: "0" }] },
          ],
        },
        {
          title: "Cable (0,1): find both roots",
          body:
            "Take the first cable. Before merging, look up the roots: `find(0) = 0` and `find(1) = 1`. Two different roots means the cable joins two separate groups.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "connections",
              values: ["0-1", "0-2", "1-2"],
              states: { 0: "active" },
              pointers: [{ name: "edge", index: 0 }],
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ra = find(0)", value: "0" },
                { name: "rb = find(1)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Different roots → merge; 4 → 3",
          body:
            "Sizes are equal, so 1 is attached under 0: `parent[1] = 0` and `size[0] = 2`. The two sets became one, so `components` drops by one.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 2, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "found" },
              caption: "1 now points at root 0",
            },
            { kind: "calc", label: "components -= 1", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Cable (0,2): roots 0 and 2",
          body:
            "Next cable 0-2. `find(0) = 0` and `find(2) = 2` - still different groups, so another merge is possible.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "connections",
              values: ["0-1", "0-2", "1-2"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "edge", index: 1 }],
            },
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 2, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "compare", 2: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ra = find(0)", value: "0" },
                { name: "rb = find(2)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Merge again; 3 → 2",
          body:
            "`parent[2] = 0` and `size[0] = 3`, so {0, 1, 2} is one set. `components` becomes 2 - the second group is just computer 3.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 0, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 2: "found" },
            },
            { kind: "calc", label: "components -= 1", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Cable (1,2): same root → spare",
          body:
            "`find(1)` follows `parent[1] = 0` to root 0, and `find(2)` follows `parent[2] = 0` to root 0 too. Same root: this cable closes a cycle, so it is spare and can be moved.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 0, 0, 3],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found", 1: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "find(1)", value: "0" },
                { name: "find(2)", value: "0" },
                { name: "spare", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Are we short of cables?",
          body:
            "The check is `spare < components - 1`: `1 < 1` is false, so the early `-1` is skipped. Exactly one spare cable is enough to join the two components.",
          pseudoLine: 17,
          codeLine: 24,
          visual: [
            {
              kind: "calc",
              label: "short of cables?",
              left: "spare 1",
              op: "≥",
              right: "need 1",
              result: "yes",
              verdict: "match",
              verdictText: "1 < 1 is false → no −1",
            },
          ],
        },
        {
          title: "Return components − 1 = 1",
          body:
            "Return `components - 1 = 2 - 1 = 1`: one cable move connects {0, 1, 2} with {3}.\n\nPath compression keeps `find` nearly constant, so the whole scan is O(n + E · α(n)).",
          pseudoLine: 18,
          codeLine: 26,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "components − 1 = 2 − 1" },
          ],
        },
      ],
    },
  ],
};
