import type { Lesson } from "../../lib/types";

export const numberConnectedComponents: Lesson = {
  question: 323,
  statement:
    "You are given `n` nodes numbered `0` to `n - 1` and a list of undirected `edges`. Return the number of connected components in the graph - the groups of nodes where every pair is connected by some path.",
  example: {
    input: "n = 5, edges = [[0, 1], [1, 2], [3, 4]]",
    output: "2",
    explanation: "Nodes 0, 1, 2 form one component and nodes 3, 4 form another.",
  },
  tags: ["Graph", "Union Find", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "dfs",
      name: "DFS flood fill",
      tagline:
        "Walk from any unvisited node as far as possible, marking everything reachable - each walk is exactly one component.",
      time: "O(V + E)",
      space: "O(V)",
      pseudocode: [
        "graph = adjacency list from edges",
        "dfs(node, seen):",
        "    seen.add(node)",
        "    for nei in graph[node]:",
        "        if nei not in seen: dfs(nei, seen)",
        "seen, count = set(), 0",
        "for node in 0..n-1:",
        "    if node not in seen:",
        "        count += 1; dfs(node, seen)",
        "return count",
      ],
      code: `def count_components(n, edges):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)

    def dfs(node, seen):
        seen.add(node)
        for nei in graph[node]:
            if nei not in seen:
                dfs(nei, seen)

    seen = set()
    count = 0
    for node in range(n):
        if node not in seen:
            count += 1
            dfs(node, seen)
    return count`,
      steps: [
        {
          title: "Build the adjacency list",
          body:
            "Each edge `[u, v]` is undirected, so it is recorded twice: `graph[u]` gets `v` and `graph[v]` gets `u`.\n\nFrom `[[0,1],[1,2],[3,4]]` we get `0 → [1]`, `1 → [0, 2]`, `2 → [1]`, `3 → [4]`, `4 → [3]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: ["0-1", "1-2", "3-4"],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1]" },
                { key: "1", value: "[0, 2]" },
                { key: "2", value: "[1]" },
                { key: "3", value: "[4]" },
                { key: "4", value: "[3]" },
              ],
            },
          ],
        },
        {
          title: "Node 0 is unseen → new component",
          body:
            "The outer loop visits nodes in order. First lookup: is 0 in `seen`? No - it has never been reached. That miss is the decision point: a new component begins.\n\n`count` becomes 1 and `dfs(0)` is launched.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing reached yet" },
            {
              kind: "vars",
              items: [
                { name: "0 in seen?", value: "no", state: "found" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dfs(0): mark 0, recurse into 1",
          body:
            "`dfs(0)` adds 0 to `seen`, then loops over `graph[0] = [1]`. Neighbor 1 is not seen, so it calls `dfs(1)` - the new frame sits on top and 0 waits for it to finish.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }] },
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
          title: "dfs(1): mark 1, recurse into 2",
          body:
            "`graph[1] = [0, 2]`: 0 is already seen, 2 is not. Call `dfs(2)`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
              ],
            },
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
          title: "dfs(2): neighbor 1 already seen → return",
          body:
            "`graph[2] = [1]` and 1 is in `seen`, so the `if` is false - no call. dfs(2) returns, then dfs(1) returns, then dfs(0) returns.\n\nThe component {0, 1, 2} is fully marked.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓", state: "found" },
                { key: "2", value: "✓" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=2 → return", state: "returning" },
                { name: "dfs", args: "node=1", state: "waiting" },
                { name: "dfs", args: "node=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Nodes 1, 2 skipped; 3 is new",
          body:
            "Back in the outer loop: node 1 is in `seen`, node 2 is in `seen` - both skipped without any work. Node 3 is not, so the next component starts here.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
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
            {
              kind: "vars",
              items: [
                { name: "1, 2 in seen?", value: "yes - skip" },
                { name: "3 in seen?", value: "no", state: "found" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Node 3 unseen → count = 2, dfs(3)",
          body:
            "Second component: `count` becomes 2. `dfs(3)` marks 3, and its only neighbor 4 is unseen, so it calls `dfs(4)`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=4", state: "active" },
                { name: "dfs", args: "node=3", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "dfs(4): neighbor 3 seen → return",
          body:
            "`graph[4] = [3]`, and 3 is already marked, so dfs(4) returns immediately - and so does dfs(3).\n\nAll five nodes are in `seen` now.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=4 → return", state: "returning" },
                { name: "dfs", args: "node=3", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "The loop ends after node 4. Each component was counted exactly once - when its first node was found unseen - so the answer is 2.\n\nEvery node and edge is visited a constant number of times: O(V + E).",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "components {0,1,2} and {3,4}" },
          ],
        },
      ],
    },
    {
      id: "bfs",
      name: "BFS flood fill",
      tagline:
        "Same marking, but with a queue instead of recursion: expand a component level by level, then move on.",
      time: "O(V + E)",
      space: "O(V)",
      pseudocode: [
        "graph = adjacency list from edges",
        "seen, count = set(), 0",
        "for start in 0..n-1:",
        "    if start in seen: continue",
        "    count += 1",
        "    queue = [start]; seen.add(start)",
        "    while queue:",
        "        node = queue.popleft()",
        "        for nei in graph[node]:",
        "            if nei not in seen: seen.add(nei); queue.append(nei)",
        "return count",
      ],
      code: `from collections import deque

def count_components(n, edges):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    seen = set()
    count = 0
    for start in range(n):
        if start in seen:
            continue
        count += 1
        queue = deque([start])
        seen.add(start)
        while queue:
            node = queue.popleft()
            for nei in graph[node]:
                if nei not in seen:
                    seen.add(nei)
                    queue.append(nei)
    return count`,
      steps: [
        {
          title: "Build the adjacency list",
          body:
            "Same first move as DFS: turn the edge list into `graph[u] → neighbors`.\n\n`1` appears in the lists of both `0` and `2`, which is exactly why all three nodes end up in one component.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "edges",
              values: ["0-1", "1-2", "3-4"],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "[1]" },
                { key: "1", value: "[0, 2]" },
                { key: "2", value: "[1]" },
                { key: "3", value: "[4]" },
                { key: "4", value: "[3]" },
              ],
            },
          ],
        },
        {
          title: "start = 0 → count 1, queue [0]",
          body:
            "0 is not in `seen`, so a new component begins: `count` becomes 1, 0 is marked and put in the queue.\n\nBFS will now pull everything reachable from 0 into this component.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "active" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "0", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "queue", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "Pop 0 → 1 unseen → enqueue",
          body:
            "`graph[0] = [1]`, and `if 1 not in seen` passes, so 1 is marked and appended. Queue: `[1]`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[1]" }] },
          ],
        },
        {
          title: "Pop 1 → 0 seen, 2 new → enqueue",
          body:
            "`graph[1] = [0, 2]`: 0 is already marked, 2 is not. Mark 2 and append it. Queue: `[2]`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "✓", state: "found" },
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[2]" }] },
          ],
        },
        {
          title: "Pop 2 → 1 seen → queue empty",
          body:
            "`graph[2] = [1]`, already marked, so nothing is added. The queue drains and the first component is complete: {0, 1, 2}.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "start 1 and 2 seen → skip",
          body:
            "The outer loop continues. 1 and 2 are already in `seen`, so they are skipped instantly - no second component for them.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "muted", 2: "muted", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "1, 2 in seen?", value: "yes - skip" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "start = 3 → count 2, queue [3]",
          body:
            "Node 3 is unseen, so the second component starts: `count = 2`, 3 is marked and queued.\n\nIts neighbor 4 is the only node left.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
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
            {
              kind: "vars",
              items: [
                { name: "count", value: "2", state: "found" },
                { name: "queue", value: "[3]" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 → 4 new; pop 4 → 3 seen",
          body:
            "3 enqueues 4, then 4 sees only 3, already marked. Queue empty again - component {3, 4} done.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [0, 1, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "3", value: "✓" },
                { key: "4", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[]" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "Every node has been marked exactly once, and `count` was incremented once per component: 2.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "components {0,1,2} and {3,4}" },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find",
      tagline:
        "Start with n components and merge the two ends of every edge - count drops only when the sets were really different.",
      time: "O(E · α(n)) ≈ O(E)",
      space: "O(V)",
      pseudocode: [
        "parent = [0, 1, ..., n-1]",
        "count = n",
        "find(x):",
        "    while parent[x] != x: x = parent[x]",
        "    return x",
        "for u, v in edges:",
        "    ru, rv = find(u), find(v)",
        "    if ru != rv:",
        "        parent[ru] = rv",
        "        count -= 1",
        "return count",
      ],
      code: `def count_components(n, edges):
    parent = list(range(n))
    count = n

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            count -= 1
    return count`,
      steps: [
        {
          title: "Every node is its own root",
          body:
            "`parent[x]` points at x's root - the representative of its set. At the start each node is alone: `parent = [0, 1, 2, 3, 4]` and `count = 5`.\n\nEach edge will try to merge two sets.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              caption: "index = node · value = its root",
            },
            { kind: "vars", items: [{ name: "count", value: "5" }] },
          ],
        },
        {
          title: "Edge 0-1: find(0) = 0, find(1) = 1",
          body:
            "Before merging anything, look up both roots. `parent[0] = 0`, so `find(0) = 0`. `parent[1] = 1`, so `find(1) = 1`.\n\nTwo different roots - the nodes are in different sets.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [0, 1, 2, 3, 4],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "u", index: 0 },
                { name: "v", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ru = find(0)", value: "0" },
                { name: "rv = find(1)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Roots differ → merge, count 5 → 4",
          body:
            "The union result first: `parent[0] = 1`, so 0's set is attached under 1's root. The two sets became one.\n\nOnly now does the count drop: `5 - 1 = 4`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [1, 1, 2, 3, 4],
              states: { 0: "found", 1: "found" },
              caption: "0 now points at 1",
            },
            { kind: "calc", label: "count -= 1", left: "5", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "Edge 1-2: find(1) = 1, find(2) = 2",
          body:
            "`parent[1] = 1` (1 is still its own root) and `parent[2] = 2`. Different again - merge is coming.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [1, 1, 2, 3, 4],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "u", index: 1 },
                { name: "v", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ru = find(1)", value: "1" },
                { name: "rv = find(2)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Merge: parent[1] = 2, count 4 → 3",
          body:
            "`parent[1] = 2` joins the sets {0, 1} and {2}. Then `4 - 1 = 3`.\n\nNotice 0 still points at 1 - its real root is 2, one hop away. That is exactly what path compression will fix later.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [1, 2, 2, 3, 4],
              states: { 1: "found", 2: "found" },
              caption: "0 → 1 → 2",
            },
            { kind: "calc", label: "count -= 1", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Edge 3-4: find(3) = 3, find(4) = 4",
          body:
            "Third edge, same lookup: `parent[3] = 3` and `parent[4] = 4`, two separate roots.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [1, 2, 2, 3, 4],
              states: { 3: "compare", 4: "compare" },
              pointers: [
                { name: "u", index: 3 },
                { name: "v", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ru = find(3)", value: "3" },
                { name: "rv = find(4)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Merge: parent[3] = 4, count 3 → 2",
          body:
            "`parent[3] = 4` merges {3} into {4}, and `3 - 1 = 2`.\n\nAll edges are processed - the remaining count is the number of components.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [1, 2, 2, 4, 4],
              states: { 3: "found", 4: "found" },
            },
            { kind: "calc", label: "count -= 1", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Path compression: find(0) → 2",
          body:
            "Call `find(0)`: `parent[0] = 1 ≠ 0`, so it sets `parent[0] = parent[1] = 2` and moves to 2, which is a root.\n\nNext time, `find(0)` is a single hop instead of two - the tree stays flat, which is why unions stay near constant time.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parent",
              values: [2, 2, 2, 4, 4],
              states: { 0: "found", 1: "muted", 2: "found" },
              caption: "0 now points straight at its root 2",
            },
            { kind: "vars", items: [{ name: "find(0)", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "Three edges merged three pairs, so 5 nodes ended in 2 sets: {0, 1, 2} and {3, 4}. The function returns `count = 2`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "5 nodes − 3 successful merges" },
          ],
        },
      ],
    },
  ],
};
