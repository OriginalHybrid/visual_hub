import type { Lesson } from "../../lib/types";

export const allPathsLeadToDestination: Lesson = {
  question: 1059,
  statement:
    "Given a directed graph with `n` nodes labeled `0` to `n - 1`, a list of directed `edges`, a `source` and a `destination`, return `true` if every path that starts at `source` eventually ends at `destination`. A path that stops at any other node - or a cycle reachable from `source`, which never ends - makes the answer `false`.",
  example: {
    input: "n = 3, edges = [[0,1],[1,2]], source = 0, destination = 2",
    output: "true",
    explanation: "The only path is 0 → 1 → 2, which ends at the destination.",
  },
  tags: ["Graph", "DFS", "BFS", "Topological Sort"],
  approaches: [
    {
      id: "enumerate-paths",
      name: "Enumerate every path",
      tagline: "Keep a pile of partial paths. Extend each one to its children, and fail as soon as a path ends in the wrong place or loops forever.",
      time: "O(number of paths)",
      space: "O(number of paths · n)",
      pseudocode: [
        "def leads_to_destination(n, edges, source, destination):",
        "    graph = adjacency list",
        "    paths = [[source]]",
        "    while paths:",
        "        path = paths.pop(); node = path[-1]",
        "        if node has no children and node != destination:",
        "            return False",
        "        for child in graph[node]:",
        "            if child in path: return False",
        "            paths.append(path + [child])",
        "    return True",
      ],
      code: `def leads_to_destination(n, edges, source, destination):
    graph = defaultdict(list)
    for u, v in edges:
        graph[u].append(v)
    paths = [[source]]
    while paths:
        path = paths.pop()
        node = path[-1]
        if not graph[node] and node != destination:
            return False
        for child in graph[node]:
            if child in path:
                return False
            paths.append(path + [child])
    return True`,
      steps: [
        {
          title: "Build the adjacency list",
          body:
            "Edges are directed pairs, so append only the child: `graph[0] = [1]` and `graph[1] = [2]`. Node 2 gets no entry - it has no outgoing edges, so it is a sink.\n\n`source` and `destination` are separate parameters, used later.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1]", state: "new" },
                { key: "1", value: "[2]", state: "new" },
              ],
              emptyHint: "node 2 has no entry",
            },
            { kind: "vars", items: [{ name: "source", value: "0" }, { name: "destination", value: "2" }, { name: "n", value: "3" }] },
          ],
        },
        {
          title: "Start with one path: [0]",
          body:
            "The search keeps a pile of partial paths, each a list of nodes running from the source to its current end. Initially there is exactly one: `[[0]]`.\n\nWe pop from the end (a stack), so paths are explored depth-first.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "paths", values: ["[0]"], states: { 0: "active" }, caption: "pop from the right" },
          ],
        },
        {
          title: "Pop [0] → node 0",
          body:
            "Take the last path off the pile: `path = [0]`, and its end is `node = path[-1] = 0`.\n\nNext we look at what 0 can do: expand to children, or end here.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "path", values: [0], pointers: [{ name: "node", index: 0 }] },
            { kind: "vars", items: [{ name: "paths left", value: "[]" }] },
          ],
        },
        {
          title: "Child 1 is not in the path → push [0,1]",
          body:
            "`graph[0] = [1]`. Before pushing, test whether 1 already appears in the current path `[0]` - it does not, so `[0, 1]` is a legal extension.\n\nIf it *were* there, we would have found a cycle and returned False.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "path",
              values: [0],
              states: { 0: "visited" },
              caption: "child 1 comes from graph[0]",
            },
            {
              kind: "vars",
              items: [
                { name: "child", value: "1" },
                { name: "1 in [0]?", value: "no → safe", state: "found" },
              ],
            },
            { kind: "array", label: "paths", values: ["[0, 1]"], states: { 0: "active" } },
          ],
        },
        {
          title: "Pop [0,1] → push [0,1,2]",
          body:
            "The pile pops `[0, 1]`, its end is node 1 with children `[2]`. The membership test `2 in [0, 1]` is false, so push `[0, 1, 2]`.\n\nEach round either extends a path or proves it stuck.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "path", values: [0, 1], states: { 0: "visited", 1: "visited" } },
            {
              kind: "vars",
              items: [
                { name: "child", value: "2" },
                { name: "2 in [0,1]?", value: "no → push", state: "found" },
              ],
            },
            { kind: "array", label: "paths", values: ["[0, 1, 2]"], states: { 0: "active" } },
          ],
        },
        {
          title: "Pop [0,1,2]: node 2 has no children",
          body:
            "`path = [0, 1, 2]`, `node = 2`, and `graph[2]` is empty. A path that cannot continue must end at the destination - compute the test `2 != 2`: it is false, so this path is fine and we do **not** return False.\n\nThe check is on the node we actually reached, not on the source or a guess.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "2", value: "(no children)", state: "muted" }] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2" },
                { name: "destination", value: "2" },
                { name: "node != destination?", value: "false → keep going", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Counterexample: a path dies at 1",
          body:
            "With `edges = [[0,1],[0,2]]` the pile holds `[0, 1]` and `[0, 2]`. Popping `[0, 1]`: node 1 has no children, and the computed test `1 != 2` is true - so line 10 returns `False` on the spot, before `[0, 2]` is ever checked.\n\nOne bad path is enough.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1, 2]", state: "active" },
                { key: "1", value: "(no children)", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "1 != 2?", value: "true → return False", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cycle: child already on the path",
          body:
            "With `edges = [[0,1],[1,0]]`: pop `[0, 1]`, node 1, child 0. The test `0 in [0, 1]` is true - following it would revisit 0 forever, so the path never ends. Return `False`.\n\nThis is why the check is `child in path`, not `child in visited`: another branch may legitimately reuse a node, but the *same* path may not.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "path",
              values: [0, 1],
              states: { 0: "compare", 1: "active" },
              connectors: [{ from: 1, to: 0, label: "child 0", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "child", value: "0" },
                { name: "0 in [0,1]?", value: "yes → cycle", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Main example: pile empty → true",
          body:
            "Back to `n = 3, edges = [[0,1],[1,2]]`: `[0, 1, 2]` ended at node 2, no path died elsewhere and no path looped, so the pile drains to empty.\n\nThe `while` loop exits and the function returns `true`. The destination itself is allowed to have no outgoing edges - that is exactly where paths are supposed to stop.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "every path ended at 2" }],
        },
      ],
    },
    {
      id: "reachable-topo",
      name: "Reachable set + topological order",
      tagline: "First collect every reachable node. Then: every dead end must be the destination, and the reachable subgraph must be acyclic.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "def leads_to_destination(n, edges, source, destination):",
        "    graph = adjacency list",
        "    seen = every node reachable from source",
        "    for u in seen:",
        "        if u has no children and u != destination: return False",
        "    indeg = in-degree of each node inside seen",
        "    queue = seen nodes with indeg 0",
        "    ordered = 0",
        "    while queue:",
        "        u = queue.popleft(); ordered += 1",
        "        for v in graph[u] inside seen:",
        "            indeg[v] -= 1; if 0: queue.append(v)",
        "    return ordered == len(seen)",
      ],
      code: `def leads_to_destination(n, edges, source, destination):
    graph = defaultdict(list)
    for u, v in edges:
        graph[u].append(v)
    seen, todo = {source}, [source]
    while todo:
        for v in graph[todo.pop()]:
            if v not in seen:
                seen.add(v)
                todo.append(v)
    if any(u != destination and not graph[u] for u in seen):
        return False
    indeg = Counter(v for u in seen for v in graph[u] if v in seen)
    todo = deque(u for u in seen if not indeg[u])
    ordered = 0
    while todo:
        u = todo.popleft()
        ordered += 1
        for v in graph[u]:
            if v in seen:
                indeg[v] -= 1
                if not indeg[v]:
                    todo.append(v)
    return ordered == len(seen)`,
      steps: [
        {
          title: "Adjacency list",
          body:
            "Same directed adjacency as before: `0 → [1]`, `1 → [2]`. Only nodes that appear as a parent get an entry.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1]" },
                { key: "1", value: "[2]" },
              ],
            },
          ],
        },
        {
          title: "Reachable from 0: {0, 1, 2}",
          body:
            "Walk out from the source and collect every node a path could ever visit: from 0 we reach 1, from 1 we reach 2, and 2 has no edges.\n\nOnly this set matters - nodes outside it are irrelevant to the answer.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "reached", state: "found" },
                { key: "1", value: "reached", state: "found" },
                { key: "2", value: "reached", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sink check: node 2 is the destination",
          body:
            "Any reachable node with no outgoing edges ends a path. Compute its out-degree first: `graph[2]` is empty → 0. Then compare with the destination: `2 != 2` is false, so it is safe.\n\nIf a sink like 1 were reachable, line 12 would return False right away.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "out-degree",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1" },
                { key: "2", value: "0 → sink", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "2 != destination?", value: "false → safe", state: "found" }] },
          ],
        },
        {
          title: "Queue the in-degree-0 nodes: [0]",
          body:
            "First count how many edges enter each reachable node: 0 gets none, 1 gets one (from 0), 2 gets one (from 1). Edges leaving `seen` are ignored - only the reachable subgraph matters.\n\nKahn's algorithm starts from nodes nothing points at, so `queue = [0]` and the consumed counter is `ordered = 0`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "indeg",
              entries: [
                { key: "0", value: "0", state: "found" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "array", label: "queue", values: [0], states: { 0: "active" }, caption: "front is the left cell" },
            { kind: "vars", items: [{ name: "ordered", value: "0" }] },
          ],
        },
        {
          title: "Pop 0 → ordered 1",
          body:
            "`queue.popleft()` gives 0, so `ordered` becomes 1. Node 0 is now part of the topological order.\n\nIts only child is 1 - the next step relaxes that edge.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "array", label: "queue", values: [], caption: "0 was removed" },
            { kind: "vars", items: [{ name: "ordered", value: "1" }, { name: "u", value: "0" }] },
          ],
        },
        {
          title: "Relax 0 → 1: indeg 1 − 1 = 0",
          body:
            "For child 1, decrement its in-degree: `1 - 1 = 0`. Since it reaches 0, every edge into 1 has been processed → enqueue 1.\n\n`ordered` counts how many nodes the topological order has consumed.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "indeg[1]", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "indeg",
              entries: [
                { key: "0", value: "0", state: "muted" },
                { key: "1", value: "1 → 0 → enqueue", state: "found" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[1]" }] },
          ],
        },
        {
          title: "Pop 1 → ordered 2",
          body: "Pop 1: `ordered` becomes 2. Its only child is 2, relaxed next.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "array", label: "queue", values: [], caption: "1 was removed" },
            { kind: "vars", items: [{ name: "ordered", value: "2" }, { name: "u", value: "1" }] },
          ],
        },
        {
          title: "Relax 1 → 2: indeg 1 − 1 = 0",
          body:
            "Same story: `indeg[2]` drops from `1 - 1 = 0`, so 2 is enqueued.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "indeg[2]", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "indeg",
              entries: [
                { key: "0", value: "0", state: "muted" },
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "1 → 0 → enqueue", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[2]" }] },
          ],
        },
        {
          title: "Pop 2 → ordered 3, queue empty",
          body:
            "Pop 2, `ordered = 3`. It has no children, so nothing is enqueued and the loop ends.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "array", label: "queue", values: [], caption: "empty → loop ends" },
            { kind: "vars", items: [{ name: "ordered", value: "3" }] },
          ],
        },
        {
          title: "Counterexample: reachable sink 1",
          body:
            "`edges = [[0,1],[0,2]]`: seen is still `{0, 1, 2}`. The sink check computes the out-degree of 1 as 0, then `1 != 2` is true → return `False` at line 12.\n\nNo cycle involved - a path simply stops at the wrong node.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "out-degree",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "0 → sink", state: "active" },
                { key: "2", value: "0 → sink" },
              ],
            },
            { kind: "vars", items: [{ name: "1 != destination?", value: "true → False", state: "found" }] },
          ],
        },
        {
          title: "Counterexample: cycle blocks the order",
          body:
            "`edges = [[0,1],[1,0]]`: both nodes have in-degree 1, so the queue starts empty and `ordered` stays 0 while `len(seen) = 2`.\n\nThe comparison `0 == 2` is false → return `False`: the cycle means some path never ends.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "indeg",
              entries: [
                { key: "0", value: "1", state: "active" },
                { key: "1", value: "1", state: "active" },
              ],
            },
            { kind: "calc", left: "0", op: "==", right: "2", result: "false", verdictText: "nodes left unprocessed → cycle" },
          ],
        },
        {
          title: "Main example: 3 == 3 → true",
          body:
            "Back to the main example: all three reachable nodes were consumed by the topological order, which is only possible if the reachable subgraph has no cycle. Together with the sink check, every path must end at 2.\n\nReturn `true`.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            { kind: "calc", left: "3", op: "==", right: "3", result: "true", verdict: "match", verdictText: "ordered == len(seen)" },
            { kind: "answer", label: "return", value: "true", sub: "no cycle · every sink is 2" },
          ],
        },
      ],
    },
    {
      id: "dfs-colors",
      name: "DFS with colors",
      tagline: "White = untouched, gray = on the current path, black = proven safe. Gray again means a cycle; a dead end must be the destination.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "def leads_to_destination(n, edges, source, destination):",
        "    graph = adjacency list",
        "    color = [0] * n        # 0 white, 1 gray, 2 black",
        "    def dfs(node):",
        "        if color[node] == 2: return True",
        "        if color[node] == 1: return False",
        "        color[node] = 1",
        "        if not graph[node] and node != destination: return False",
        "        for child in graph[node]:",
        "            if not dfs(child): return False",
        "        color[node] = 2",
        "        return True",
        "    return dfs(source)",
      ],
      code: `def leads_to_destination(n, edges, source, destination):
    graph = defaultdict(list)
    for u, v in edges:
        graph[u].append(v)
    color = [0] * n            # 0 white, 1 gray, 2 black
    def dfs(node):
        if color[node] == 2:
            return True
        if color[node] == 1:
            return False
        color[node] = 1
        if not graph[node] and node != destination:
            return False
        for child in graph[node]:
            if not dfs(child):
                return False
        color[node] = 2
        return True
    return dfs(source)`,
      steps: [
        {
          title: "Three colors, all white",
          body:
            "`color[node]` is 0 (white) before we touch it, 1 (gray) while it sits on the current DFS path, and 2 (black) once every path from it has been proven to reach the destination.\n\nStart with `dfs(0)`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "color", values: ["white (0)", "white (0)", "white (0)"], indexLabels: [0, 1, 2] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "node=0", state: "active" }] },
          ],
        },
        {
          title: "dfs(0): white → paint gray",
          body:
            "`color[0] == 0`: neither black (already proven) nor gray (on the path), so enter the node and set `color[0] = 1`.\n\nGray means \"currently being explored\" - meeting a gray node again would mean a cycle.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "color", values: ["gray (1)", "white (0)", "white (0)"], indexLabels: [0, 1, 2], states: { 0: "active" } },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "node=0", state: "active" }] },
          ],
        },
        {
          title: "0 has a child → call dfs(1)",
          body:
            "`graph[0] = [1]` is not empty, so the dead-end check is skipped. For child 1, recurse: `dfs(1)`.\n\nA new frame goes on top; `dfs(0)` waits for its child.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "graph", entries: [{ key: "0", value: "[1]", state: "active" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=1", state: "active" },
                { name: "dfs", args: "node=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1): white → gray, recurse to 2",
          body:
            "`color[1] == 0` → paint it gray (1), then move to its only child: `dfs(2)`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "color", values: ["gray (1)", "gray (1)", "white (0)"], indexLabels: [0, 1, 2], states: { 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=2", state: "active" },
                { name: "dfs", args: "node=1", state: "waiting" },
                { name: "dfs", args: "node=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2): gray, no children - check first",
          body:
            "`graph[2]` is empty, so this path ends here. Compute the test before concluding: `node != destination` → `2 != 2` is false.\n\nBecause it is false we do **not** return False - ending at the destination is exactly what a path should do.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "color", values: ["gray (1)", "gray (1)", "gray (1)"], indexLabels: [0, 1, 2], states: { 2: "active" } },
            { kind: "hash", label: "graph", entries: [{ key: "2", value: "(no children)", state: "muted" }] },
            { kind: "vars", items: [{ name: "2 != 2?", value: "false → allowed", state: "found" }] },
          ],
        },
        {
          title: "dfs(2): finish black → True",
          body:
            "The loop over children is empty, so mark `color[2] = 2` (proven) and return `True`.\n\nBlack nodes are never explored again.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "array", label: "color", values: ["gray (1)", "gray (1)", "black (2)"], indexLabels: [0, 1, 2], states: { 2: "found" } },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "node=2 → True", state: "returning" }] },
          ],
        },
        {
          title: "Counterexample: dead end at 1",
          body:
            "`edges = [[0,1],[0,2]]`: `dfs(1)` finds `graph[1]` empty and computes `1 != 2` → true, so line 13 returns `False`.\n\nThe False bubbles up through every parent, so `dfs(0)` returns False too.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "color", values: ["gray (1)", "gray (1)", "white (0)"], indexLabels: [0, 1, 2], states: { 1: "compare" } },
            { kind: "vars", items: [{ name: "1 != 2?", value: "true → return False", state: "found" }] },
          ],
        },
        {
          title: "Counterexample: gray means cycle",
          body:
            "`edges = [[0,1],[1,0]]`: `dfs(0)` paints 0 gray, then `dfs(1)` paints 1 gray and looks at child 0. First compute `color[0]`: it is 1 (gray), not black.\n\nThe check `color[child] == 1` is true → return False. Colors before concluding: 0 gray, 1 gray.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "color", values: ["gray (1)", "gray (1)", "white (0)"], indexLabels: [0, 1, 2], states: { 0: "compare", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "child", value: "0" },
                { name: "color[0]", value: "gray (1)" },
                { name: "== 1?", value: "true → cycle", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Main example: dfs(1) gets True → black",
          body:
            "Back to the main example: inside `dfs(1)` the only child returned True, so the loop ends, `color[1] = 2`, and it returns True as well.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "array", label: "color", values: ["gray (1)", "black (2)", "black (2)"], indexLabels: [0, 1, 2], states: { 1: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=1 → True", state: "returning" },
                { name: "dfs", args: "node=0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "dfs(0): black → true",
          body:
            "Finally `color[0] = 2` and `dfs(0)` returns True - the value returned by `leads_to_destination`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "array", label: "color", values: ["black (2)", "black (2)", "black (2)"], indexLabels: [0, 1, 2], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "true", sub: "every path ended at 2" },
          ],
        },
      ],
    },
  ],
};
