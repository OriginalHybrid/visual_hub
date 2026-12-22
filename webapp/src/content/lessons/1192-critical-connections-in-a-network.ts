import type { Lesson } from "../../lib/types";

export const criticalConnectionsInANetwork: Lesson = {
  question: 1192,
  statement:
    "There are `n` servers numbered `0` to `n-1`, joined by undirected cables `connections`, where `connections[i] = [a, b]` links servers `a` and `b`. The network is connected. A cable is **critical** if removing it leaves some server unable to reach some other server. Return every critical cable.",
  example: {
    input: "n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]",
    output: "[[1, 3]]",
    explanation:
      "Servers 0, 1 and 2 sit on a cycle, so none of their three cables is critical. Server 3 hangs off server 1 by a single cable - removing 1-3 isolates it.",
  },
  tags: ["Graph", "DFS", "Bridges", "Biconnected Components"],
  approaches: [
    {
      id: "remove-and-check",
      name: "Remove each cable and check",
      tagline: "The literal definition: cut one cable, flood the network from server 0, and see if anyone got left behind.",
      time: "O(E · (V + E))",
      space: "O(V + E)",
      pseudocode: [
        "result = []",
        "for i, (u, v) in enumerate(connections):",
        "    graph = connections without edge i",
        "    reached = all servers reachable from 0",
        "    if len(reached) < n:",
        "        result.append([u, v])",
        "return result",
      ],
      code: `def critical_connections(n, connections):
    result = []
    for i, (u, v) in enumerate(connections):
        graph = [[] for _ in range(n)]
        for j, (a, b) in enumerate(connections):
            if j != i:
                graph[a].append(b)
                graph[b].append(a)
        reached, stack = {0}, [0]
        while stack:
            node = stack.pop()
            for nxt in graph[node]:
                if nxt not in reached:
                    reached.add(nxt)
                    stack.append(nxt)
        if len(reached) < n:
            result.append([u, v])
    return result`,
      steps: [
        {
          title: "Four servers, four cables",
          body:
            "A cable is critical exactly when removing it disconnects the network. The brute force takes that sentence literally: try each cable, one at a time.\n\nFirst turn the edge list into adjacency lists so a flood fill is easy.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "connections",
              rows: [
                [0, 1],
                [1, 2],
                [2, 0],
                [1, 3],
              ],
              caption: "each row is [server, server]",
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1, 2]" },
                { key: "1", value: "[0, 2, 3]" },
                { key: "2", value: "[1, 0]" },
                { key: "3", value: "[1]" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "edges", value: "4" }] },
          ],
        },
        {
          title: "Cut [0, 1], flood from 0",
          body:
            "Build the graph again without cable `[0, 1]`, then push server 0 on a stack and spread: every reached server pushes its neighbors.\n\nThe triangle is still intact, so the flood should reach everything.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "graph without [0, 1]",
              entries: [
                { key: "0", value: "[2]" },
                { key: "1", value: "[2, 3]" },
                { key: "2", value: "[0, 1]" },
                { key: "3", value: "[1]" },
              ],
            },
            { kind: "vars", items: [{ name: "cut", value: "[0, 1]", state: "active" }, { name: "start", value: "0" }] },
          ],
        },
        {
          title: "Reached 4 of 4 → not critical",
          body:
            "The flood visited every server: `{0, 1, 2, 3}`. Compare the count with `n`: `4 < 4` is false, so `[0, 1]` is not appended.\n\nA cable only matters when some server is left unreachable.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "reached",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              indexLabels: [0, 1, 2, 3],
              caption: "every server is in the set",
            },
            { kind: "calc", label: "len(reached) < n", left: "4", op: "<", right: "4", result: "false", verdict: "too-big", verdictText: "not critical" },
            { kind: "hash", label: "result", entries: [], emptyHint: "still empty" },
          ],
        },
        {
          title: "Cut [1, 2]: still connected",
          body:
            "Same procedure without `[1, 2]`: 0 links to 1 and 2, 1 links to 0 and 3. The flood again reaches all four servers.\n\nCutting `[2, 0]` behaves identically - all three triangle cables are interchangeable here.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "graph without [1, 2]",
              entries: [
                { key: "0", value: "[1, 2]" },
                { key: "1", value: "[0, 3]" },
                { key: "2", value: "[0]" },
                { key: "3", value: "[1]" },
              ],
            },
            {
              kind: "array",
              label: "reached",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "calc", label: "len(reached) < n", left: "4", op: "<", right: "4", result: "false", verdict: "too-big", verdictText: "not critical" },
          ],
        },
        {
          title: "Cut [1, 3]: server 3 falls off",
          body:
            "Now remove the pendant cable. Server 3 has no other cable, so the flood starting at 0 can never enter it.\n\nThe reached set stops at three servers.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "graph without [1, 3]",
              entries: [
                { key: "0", value: "[1, 2]" },
                { key: "1", value: "[0, 2]" },
                { key: "2", value: "[0, 1]" },
                { key: "3", value: "[]", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "reached",
              values: [0, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
              indexLabels: [0, 1, 2, 3],
              caption: "3 never entered the stack",
            },
          ],
        },
        {
          title: "3 < 4 is true → append [1, 3]",
          body:
            "The comparison now succeeds: `3 < 4`, so removing `[1, 3]` really disconnects server 3. Append it to the result.\n\nEvery edge was tested once with a full flood each time - that is the `E · (V + E)` cost.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "len(reached) < n", left: "3", op: "<", right: "4", result: "true", verdict: "match", verdictText: "critical - keep it" },
            { kind: "hash", label: "result", entries: [{ key: "0", value: "[1, 3]", state: "new" }] },
          ],
        },
        {
          title: "Return [[1, 3]]",
          body:
            "After all four cables have been cut once, the result holds exactly one edge.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "[[1, 3]]", sub: "the only cable whose removal disconnects" }],
        },
      ],
    },
    {
      id: "dfs-tree-cycles",
      name: "DFS tree + mark cycles",
      tagline: "A cable is critical iff no cycle uses it. Build a DFS tree, then mark every tree edge that a back edge closes a cycle over.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "depth, parent = [-1] * n, [-1] * n",
        "in_cycle = set()",
        "dfs(0)                  # depth[0] = 0",
        "for v in graph[u]:",
        "    if depth[v] == -1:   # tree edge",
        "        depth[v] = depth[u] + 1; parent[v] = u; dfs(v)",
        "    elif v != parent[u] and depth[v] < depth[u]:   # back edge",
        "        walk from u up to v, adding each tree edge to in_cycle",
        "return tree edges not in in_cycle",
      ],
      code: `def critical_connections(n, connections):
    graph = [[] for _ in range(n)]
    for a, b in connections:
        graph[a].append(b)
        graph[b].append(a)
    depth, parent = [-1] * n, [-1] * n
    in_cycle = set()

    def dfs(u):
        for v in graph[u]:
            if depth[v] == -1:
                depth[v] = depth[u] + 1
                parent[v] = u
                dfs(v)
            elif v != parent[u] and depth[v] < depth[u]:
                a = u
                while a != v:
                    in_cycle.add((min(a, parent[a]), max(a, parent[a])))
                    a = parent[a]

    depth[0] = 0
    dfs(0)
    return [[parent[u], u] for u in range(1, n)
            if (min(u, parent[u]), max(u, parent[u])) not in in_cycle]`,
      steps: [
        {
          title: "Depth and parent arrays",
          body:
            "Key fact: an undirected cable is critical iff **no cycle contains it**. A DFS tree gives us all cycles for free - every non-tree edge closes exactly one.\n\n`depth[v]` records when a server was first reached; `parent[v]` is the tree edge that reached it.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1, 2]" },
                { key: "1", value: "[0, 2, 3]" },
                { key: "2", value: "[1, 0]" },
                { key: "3", value: "[1]" },
              ],
            },
            { kind: "array", label: "depth", values: [-1, -1, -1, -1], indexLabels: [0, 1, 2, 3] },
            { kind: "array", label: "parent", values: [-1, -1, -1, -1], indexLabels: [0, 1, 2, 3] },
          ],
        },
        {
          title: "Start at server 0",
          body:
            "The root has no parent, and its depth is 0. Everything discovered from here gets a parent pointer pointing back down the tree.",
          pseudoLine: 3,
          codeLine: 21,
          visual: [
            { kind: "array", label: "depth", values: [0, -1, -1, -1], states: { 0: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "u=0", state: "active" }] },
          ],
        },
        {
          title: "0 → 1 is a tree edge",
          body:
            "Neighbor 1 has `depth[1] = -1` - never visited - so this cable joins the DFS tree: `depth[1] = depth[0] + 1 = 1` and `parent[1] = 0`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "depth", values: [0, 1, -1, -1], states: { 0: "visited", 1: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "array", label: "parent", values: [-1, 0, -1, -1], states: { 1: "found" }, indexLabels: [0, 1, 2, 3] },
            { kind: "calc", label: "depth[1]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "1 → 2 is a tree edge",
          body:
            "From 1, the neighbor 0 is the parent - skipped by the `v != parent[u]` check. Neighbor 2 is unvisited, so `depth[2] = 1 + 1 = 2` and `parent[2] = 1`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "depth", values: [0, 1, 2, -1], states: { 1: "visited", 2: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "array", label: "parent", values: [-1, 0, 1, -1], states: { 2: "found" }, indexLabels: [0, 1, 2, 3] },
            { kind: "calc", label: "depth[2]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "At 2, neighbor 0 is an ancestor",
          body:
            "The cable 2-0 is not a tree edge: 0 is already visited. Check the two conditions: `0 != parent[2] = 1` ✓ and `depth[0] = 0 < depth[2] = 2` ✓.\n\nSo 2-0 is a **back edge** - it closes a cycle.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "array", label: "depth", values: [0, 1, 2, -1], states: { 0: "compare", 2: "active" }, pointers: [{ name: "v", index: 0 }, { name: "u", index: 2 }], indexLabels: [0, 1, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "v != parent[u]", value: "0 != 1 → true", state: "found" },
                { name: "depth[v] < depth[u]", value: "0 < 2 → true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Walk 2 → 1 → 0, marking edges",
          body:
            "Every tree edge on the path from `u` up to the ancestor `v` lies on this cycle, so none of them can be critical: mark `(1, 2)`, then `(0, 1)`.\n\nThe walk stops when `a` reaches the ancestor 0.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "array", label: "depth", values: [0, 1, 2, -1], states: { 0: "found", 1: "found", 2: "found" }, indexLabels: [0, 1, 2, 3] },
            {
              kind: "hash",
              label: "in_cycle",
              entries: [
                { key: "(0, 1)", value: "on the cycle", state: "new" },
                { key: "(1, 2)", value: "on the cycle", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "a", value: "2 → 1 → 0", state: "active" }] },
          ],
        },
        {
          title: "1 → 3 is a tree edge",
          body:
            "Back in 1, the last neighbor is 3: unvisited, so `depth[3] = depth[1] + 1 = 2` and `parent[3] = 1`. Server 3 is a leaf - its only cable is to its parent, so it adds no back edge.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "depth", values: [0, 1, 2, 2], states: { 1: "visited", 3: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "array", label: "parent", values: [-1, 0, 1, 1], states: { 3: "found" }, indexLabels: [0, 1, 2, 3] },
            { kind: "calc", label: "depth[3]", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Check each tree edge against in_cycle",
          body:
            "The DFS is over. A tree edge is a bridge exactly when the walk never marked it: `(0, 1)` and `(1, 2)` sit on the triangle, `(1, 3)` does not.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "hash",
              label: "tree edges",
              entries: [
                { key: "(0, 1)", value: "in a cycle", state: "muted" },
                { key: "(1, 2)", value: "in a cycle", state: "muted" },
                { key: "(1, 3)", value: "never marked", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "in_cycle",
              entries: [
                { key: "(0, 1)", value: "marked" },
                { key: "(1, 2)", value: "marked" },
              ],
            },
          ],
        },
        {
          title: "Return [[1, 3]]",
          body:
            "Only the unmarked tree edge survives the filter. One DFS visited every server and cable once, without ever re-running a flood fill.",
          pseudoLine: 9,
          codeLine: 24,
          visual: [{ kind: "answer", label: "return", value: "[[1, 3]]", sub: "the only tree edge outside every cycle" }],
        },
      ],
    },
    {
      id: "tarjan",
      name: "Tarjan's bridge search",
      tagline: "One DFS records each server's discovery time and the earliest ancestor it can reach back to - a cable is a bridge when its subtree cannot climb above its parent.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "disc, low = [-1] * n, [0] * n",
        "bridges, clock = [], 0",
        "dfs(0, -1)",
        "dfs(u, parent):",
        "    disc[u] = low[u] = clock; clock += 1",
        "    for v in graph[u]:",
        "        if v == parent: continue",
        "        if disc[v] != -1:              # visited → back edge",
        "            low[u] = min(low[u], disc[v])",
        "        else:                          # tree edge",
        "            dfs(v, u)",
        "            low[u] = min(low[u], low[v])",
        "            if low[v] > disc[u]:",
        "                bridges.append([u, v])",
        "return bridges",
      ],
      code: `def critical_connections(n, connections):
    graph = [[] for _ in range(n)]
    for a, b in connections:
        graph[a].append(b)
        graph[b].append(a)
    disc, low = [-1] * n, [0] * n
    bridges, clock = [], 0
    def dfs(u, parent):
        nonlocal clock
        disc[u] = low[u] = clock
        clock += 1
        for v in graph[u]:
            if v == parent:
                continue
            if disc[v] != -1:
                low[u] = min(low[u], disc[v])
            else:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    bridges.append([u, v])
    dfs(0, -1)
    return bridges`,
      steps: [
        {
          title: "disc counts visits, low counts escapes",
          body:
            "`disc[u]` is the time server `u` was first discovered. `low[u]` is the smallest `disc` that `u`'s subtree can reach by following tree edges and one back edge - i.e. how far back up the tree it can escape.\n\nA tree edge `u → v` is a bridge exactly when `low[v] > disc[u]`: the whole subtree of `v` cannot climb back to `u` or above.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1, 2]" },
                { key: "1", value: "[0, 2, 3]" },
                { key: "2", value: "[1, 0]" },
                { key: "3", value: "[1]" },
              ],
            },
            { kind: "array", label: "disc", values: [-1, -1, -1, -1], indexLabels: [0, 1, 2, 3] },
            { kind: "array", label: "low", values: [0, 0, 0, 0], indexLabels: [0, 1, 2, 3] },
            { kind: "vars", items: [{ name: "clock", value: "0" }, { name: "bridges", value: "[]" }] },
          ],
        },
        {
          title: "Enter 0: disc = low = 0",
          body:
            "`dfs(0, -1)` stamps server 0 with the current clock, then increments it: `disc[0] = low[0] = 0`, clock becomes 1.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "disc", values: [0, -1, -1, -1], states: { 0: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "array", label: "low", values: [0, 0, 0, 0], states: { 0: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "u=0 · parent=-1", state: "active" }] },
            { kind: "vars", items: [{ name: "clock", value: "1" }] },
          ],
        },
        {
          title: "disc[1] = -1 → enter 1",
          body:
            "Neighbor 1 has never been seen (`disc[1] = -1`), so this is a tree edge and we descend. Inside `dfs(1, 0)`: `disc[1] = low[1] = 1`, clock becomes 2.\n\nIts first neighbor, 0, is the parent and gets skipped.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "disc", values: [0, 1, -1, -1], states: { 0: "visited", 1: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "array", label: "low", values: [0, 1, 0, 0], states: { 1: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "u=1 · parent=0", state: "active" }, { name: "dfs", args: "u=0 · parent=-1", state: "waiting" }] },
            { kind: "vars", items: [{ name: "clock", value: "2" }] },
          ],
        },
        {
          title: "disc[2] = -1 → enter 2",
          body:
            "From 1, neighbor 2 is unseen (`disc[2] = -1`), so descend again: `disc[2] = low[2] = 2`, clock becomes 3.\n\nNeighbor 1 of server 2 is its parent - skipped.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "disc", values: [0, 1, 2, -1], states: { 1: "visited", 2: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "array", label: "low", values: [0, 1, 2, 0], states: { 2: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "u=2 · parent=1", state: "active" }, { name: "dfs", args: "u=1 · parent=0", state: "waiting" }, { name: "dfs", args: "u=0 · parent=-1", state: "waiting" }] },
            { kind: "vars", items: [{ name: "clock", value: "3" }] },
          ],
        },
        {
          title: "2 sees 0 again: disc[0] = 0 ≠ -1",
          body:
            "The next neighbor of 2 is 0 - already discovered. Read its discovery time: `disc[0] = 0`. Since 0 is not 2's parent, this cable is a back edge, and it is the escape route we are looking for.\n\nNothing is decided yet; first feed it into `low`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "array", label: "disc", values: [0, 1, 2, -1], states: { 0: "compare", 2: "active" }, indexLabels: [0, 1, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "v", value: "0" },
                { name: "disc[v]", value: "0", state: "found" },
                { name: "v == parent[u]?", value: "0 == 1 → no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "low[2] = min(2, disc[0] = 0) = 0",
          body:
            "Take the smaller of the current `low[2] = 2` and the ancestor's discovery time 0: `low[2]` drops to 0.\n\nServer 2 can escape all the way back to server 0 - so no cable on that path can be a bridge.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "array", label: "low", values: [0, 1, 0, 0], states: { 2: "found" }, indexLabels: [0, 1, 2, 3] },
            { kind: "calc", label: "low[2]", left: "min(2, 0)", op: "=", right: "", result: "0" },
          ],
        },
        {
          title: "Back in 1: low[1] = min(1, 0) = 0",
          body:
            "`dfs(2)` returns. The parent then absorbs the child's escape power: `low[1] = min(low[1] = 1, low[2] = 0) = 0`.\n\nThis is the step that must happen **before** the bridge test.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "array", label: "low", values: [0, 0, 0, 0], states: { 1: "found" }, indexLabels: [0, 1, 2, 3] },
            { kind: "calc", label: "low[1]", left: "min(1, 0)", op: "=", right: "", result: "0" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "u=1 · parent=0", state: "active" }, { name: "dfs", args: "u=0 · parent=-1", state: "waiting" }] },
          ],
        },
        {
          title: "low[2] = 0 > disc[1] = 1? No",
          body:
            "Now test the tree edge `1 → 2`: is `low[2] > disc[1]`? `0 > 1` is false, because 2's subtree escapes to 0, which is above 1.\n\nSo `[1, 2]` is not a bridge and nothing is appended.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "array", label: "disc", values: [0, 1, 2, -1], indexLabels: [0, 1, 2, 3] },
            { kind: "array", label: "low", values: [0, 0, 0, 0], indexLabels: [0, 1, 2, 3] },
            { kind: "calc", left: "0", op: ">", right: "1", result: "false", verdict: "too-small", verdictText: "not a bridge" },
          ],
        },
        {
          title: "Neighbor 3: enter, disc[3] = 3",
          body:
            "Next neighbor of 1 is 3, unseen: descend and stamp `disc[3] = low[3] = 3`, clock becomes 4. Server 3's only neighbor is its parent 1, so it returns immediately - a leaf can never provide an escape route.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "disc", values: [0, 1, 2, 3], states: { 3: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "array", label: "low", values: [0, 0, 0, 3], states: { 3: "active" }, indexLabels: [0, 1, 2, 3] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "u=3 · parent=1", state: "returning" }, { name: "dfs", args: "u=1 · parent=0", state: "active" }, { name: "dfs", args: "u=0 · parent=-1", state: "waiting" }] },
            { kind: "vars", items: [{ name: "clock", value: "4" }] },
          ],
        },
        {
          title: "low[1] = min(0, low[3] = 3) = 0",
          body:
            "Absorb the child first: `low[1] = min(0, 3) = 0`. `low[1]` was already 0 from the cycle, so it stays 0.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            { kind: "array", label: "low", values: [0, 0, 0, 3], states: { 1: "found" }, indexLabels: [0, 1, 2, 3] },
            { kind: "calc", label: "low[1]", left: "min(0, 3)", op: "=", right: "", result: "0" },
          ],
        },
        {
          title: "low[3] = 3 > disc[1] = 1 → bridge!",
          body:
            "Now the test on `1 → 3`: `low[3] = 3 > disc[1] = 1` is true. Server 3's subtree cannot reach anything discovered before 1 - remove the cable and it is cut off.\n\nAppend `[1, 3]`.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "calc", left: "3", op: ">", right: "1", result: "true", verdict: "match", verdictText: "no way back above 1" },
            { kind: "array", label: "low", values: [0, 0, 0, 3], states: { 3: "found" }, indexLabels: [0, 1, 2, 3] },
            { kind: "hash", label: "bridges", entries: [{ key: "0", value: "[1, 3]", state: "new" }] },
          ],
        },
        {
          title: "Return [[1, 3]]",
          body:
            "Back at 0 the remaining neighbor 2 is already visited, so `low[0] = min(0, disc[2] = 2) = 0` and the final test `0 > 0` is false. The DFS ends with `[1, 3]` in `bridges`.\n\nEvery server is stamped once and every cable examined twice - `O(V + E)`, the best possible.",
          pseudoLine: 15,
          codeLine: 23,
          visual: [{ kind: "answer", label: "return", value: "[[1, 3]]", sub: "O(V + E) time · O(V + E) space" }],
        },
      ],
    },
  ],
};
