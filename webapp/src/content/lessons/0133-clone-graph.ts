import type { Lesson } from "../../lib/types";

export const cloneGraph: Lesson = {
  question: 133,
  statement:
    "Given a reference to a node in a connected undirected graph, return a deep copy of the graph. Each node holds an integer value and a list of neighbors; the copy must have the same edges while sharing no node object with the original.",
  example: {
    input: "adj = [[2,4],[1,3],[2,4],[1,3]]",
    output: "a deep copy of node 1",
    explanation:
      "The adjacency list describes a 4-node cycle: node 1 is linked to 2 and 4, node 2 to 1 and 3, node 3 to 2 and 4, node 4 to 1 and 3. The returned 1' must have the same neighbors as 1, but every node in the copy is a brand-new object.",
  },
  tags: ["Graph", "Depth-First Search", "Breadth-First Search", "Hash Table"],
  approaches: [
    {
      id: "recursive-dfs",
      name: "Recursive DFS",
      tagline: "Clone a node, register it in a map, then recurse into every neighbor - the map stops cycles from cloning forever.",
      time: "O(V + E)",
      space: "O(V)",
      pseudocode: [
        "if node is None: return None",
        "cloned = {}                 # original node -> its copy",
        "dfs(cur):",
        "    if cur in cloned:",
        "        return cloned[cur]",
        "    copy = Node(cur.val)",
        "    cloned[cur] = copy",
        "    for neighbor in cur.neighbors:",
        "        copy.neighbors.append(dfs(neighbor))",
        "    return copy",
        "return dfs(node)",
      ],
      code: `def clone_graph(node):
    if node is None:
        return None
    cloned = {}
    def dfs(cur):
        if cur in cloned:
            return cloned[cur]
        copy = Node(cur.val)
        cloned[cur] = copy
        for neighbor in cur.neighbors:
            copy.neighbors.append(dfs(neighbor))
        return copy
    return dfs(node)`,
      steps: [
        {
          title: "dfs(1): not cloned → create 1'",
          body:
            "Start at node 1. The adjacency list reads `node → its neighbors`: 1 → 2, 4; 2 → 1, 3; 3 → 2, 4; 4 → 1, 3 - a 4-node cycle. Look 1 up in `cloned` - a miss. So build `1' = Node(1)` and register it: `cloned[1] = 1'`.\n\nThe map is the whole safety net: the graph has cycles, so 1 will be reached again later - and then the map returns the existing copy instead of cloning twice. Next, walk 1's neighbors `[2, 4]`.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "The Node class",
            text: "LeetCode's Node has val and a neighbors list. A deep copy means new Node objects - the originals may never appear inside the clone.",
          },
          visual: [
            {
              kind: "graph",
              label: "graph",
              nodes: [{ id: "1", state: "active" }, { id: "2" }, { id: "3" }, { id: "4" }],
              edges: [
                { from: "1", to: "2" },
                { from: "2", to: "3" },
                { from: "3", to: "4" },
                { from: "4", to: "1" },
              ],
            },
            { kind: "hash", label: "cloned · original → copy", entries: [{ key: "1", value: "1'", state: "new" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1)", args: "cur = 1 · miss → create 1'", state: "active" }] },
          ],
        },
        {
          title: "neighbor 2 → dfs(2) → create 2'",
          body:
            "The loop takes the first neighbor, 2. Is `2 in cloned`? No - so recurse: `dfs(2)` creates `2'` and registers it.\n\nNode 1's frame pauses until everything reachable through 2 has been cloned.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "graph",
              label: "graph",
              nodes: [{ id: "1", state: "muted" }, { id: "2", state: "active" }, { id: "3" }, { id: "4" }],
              edges: [
                { from: "1", to: "2" },
                { from: "2", to: "3" },
                { from: "3", to: "4" },
                { from: "4", to: "1" },
              ],
            },
            {
              kind: "hash",
              label: "cloned",
              entries: [
                { key: "1", value: "1'", state: "found" },
                { key: "2", value: "2'", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "cur = 2 · miss → create 2'", state: "active" },
                { name: "dfs(1)", args: "neighbor 2 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2) sees neighbor 1 → hit",
          body:
            "Inside `dfs(2)` the first neighbor is 1. Look it up in `cloned`: hit → return `1'` immediately, no new node is created.\n\nThe returned copy is appended to `2'.neighbors`, turning the edge 2-1 into 2'-1'. This is the moment a cycle would have exploded a naive copy - the map cuts it off.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cloned",
              entries: [
                { key: "1", value: "1'", state: "found" },
                { key: "2", value: "2'", state: "active" },
              ],
            },
            {
              kind: "graph",
              label: "clone graph",
              nodes: [{ id: "2'", state: "active" }, { id: "1'" }],
              edges: [{ from: "2'", to: "1'", state: "active" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "hit → return 1'", state: "returning" },
                { name: "dfs(2)", args: "appending neighbor 1", state: "active" },
                { name: "dfs(1)", args: "paused", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "neighbor 3 → dfs(3) → create 3'",
          body:
            "Back in `dfs(2)`, the next neighbor is 3 - another miss - so `dfs(3)` creates `3'` and registers it.\n\nThree of the four copies are in the map now: 1', 2', 3'.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "cloned",
              entries: [
                { key: "1", value: "1'" },
                { key: "2", value: "2'", state: "found" },
                { key: "3", value: "3'", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "cur = 3 · miss → create 3'", state: "active" },
                { name: "dfs(2)", args: "neighbor 3 · waiting", state: "waiting" },
                { name: "dfs(1)", args: "paused", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(3) sees neighbor 2 → hit",
          body:
            "First neighbor of 3 is 2 - already in `cloned` - so return `2'` and append it to `3'.neighbors`.\n\nNo lookup ever clones a node twice: the check `cur in cloned` always runs before `Node(cur.val)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cloned",
              entries: [
                { key: "1", value: "1'" },
                { key: "2", value: "2'", state: "found" },
                { key: "3", value: "3'", state: "active" },
              ],
            },
            {
              kind: "graph",
              label: "clone graph",
              nodes: [{ id: "2'" }, { id: "1'" }, { id: "3'", state: "active" }],
              edges: [
                { from: "2'", to: "1'" },
                { from: "3'", to: "2'", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "hit → return 2'", state: "returning" },
                { name: "dfs(3)", args: "appending neighbor 2", state: "active" },
                { name: "dfs(2)", args: "paused", state: "waiting" },
                { name: "dfs(1)", args: "paused", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "neighbor 4 → dfs(4) → create 4'",
          body:
            "Next neighbor of 3 is 4: miss → `dfs(4)` creates the last copy, `4'`.\n\nAll four nodes now exist in the map - from here on, every lookup is a hit.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "cloned",
              entries: [
                { key: "1", value: "1'" },
                { key: "2", value: "2'" },
                { key: "3", value: "3'", state: "found" },
                { key: "4", value: "4'", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "cur = 4 · miss → create 4'", state: "active" },
                { name: "dfs(3)", args: "neighbor 4 · waiting", state: "waiting" },
                { name: "dfs(2)", args: "paused", state: "waiting" },
                { name: "dfs(1)", args: "paused", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(4): neighbors 1 and 3 both hit",
          body:
            "Inside `dfs(4)` every neighbor is already cloned: 1 → `1'`, 3 → `3'`. Both are appended to `4'.neighbors = [1', 3']` - zero new nodes.\n\nThen `dfs(4)` returns `4'` to its caller.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "graph",
              label: "clone graph",
              nodes: [{ id: "2'" }, { id: "1'" }, { id: "3'" }, { id: "4'", state: "active" }],
              edges: [
                { from: "2'", to: "1'" },
                { from: "3'", to: "2'" },
                { from: "4'", to: "1'", state: "active" },
                { from: "4'", to: "3'", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "1' and 3' wired → return 4'", state: "returning" },
                { name: "dfs(3)", args: "waiting", state: "waiting" },
                { name: "dfs(2)", args: "paused", state: "waiting" },
                { name: "dfs(1)", args: "paused", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 4' → 3', then 3' → 2'",
          body:
            "As the recursion unwinds, each caller appends the copy it received: `3'.neighbors` becomes `[2', 4']`, and then `2'.neighbors` becomes `[1', 3']`.\n\nEvery append happens on the way back up, after the child call has fully finished.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "graph",
              label: "clone graph",
              nodes: [{ id: "2'", state: "found" }, { id: "1'" }, { id: "3'", state: "found" }, { id: "4'" }],
              edges: [
                { from: "2'", to: "1'", state: "found" },
                { from: "2'", to: "3'", state: "found" },
                { from: "3'", to: "4'", state: "found" },
                { from: "4'", to: "1'" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "returns 2'", state: "returning" },
                { name: "dfs(1)", args: "neighbor 2 done", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1) wires 4' → return 1'",
          body:
            "Back in the outermost `dfs(1)`: the call for neighbor 2 returned `2'` and appended it. The next neighbor is 4 - a hit now - so `4'` is appended too: `1'.neighbors = [2', 4']`.\n\n`dfs(1)` returns `1'`. The clone has exactly the original adjacency, and not a single original node object is reused.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "graph",
              label: "clone graph · complete",
              nodes: [
                { id: "1'", state: "found" },
                { id: "2'", state: "found" },
                { id: "3'", state: "found" },
                { id: "4'", state: "found" },
              ],
              edges: [
                { from: "1'", to: "2'", state: "found" },
                { from: "1'", to: "4'", state: "found" },
                { from: "2'", to: "3'", state: "found" },
                { from: "3'", to: "4'", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "hit → return 4'", state: "returning" },
                { name: "dfs(1)", args: "wiring neighbor 4", state: "active" },
              ],
            },
            { kind: "answer", label: "return", value: "1'", sub: "deep copy · O(V + E) time · O(V) space" },
          ],
        },
      ],
    },
    {
      id: "bfs",
      name: "BFS with a queue",
      tagline: "Clone the start node, then flood outward level by level: every popped node wires its neighbors, cloning the unseen ones.",
      time: "O(V + E)",
      space: "O(V)",
      pseudocode: [
        "if node is None: return None",
        "cloned = {node: Node(node.val)}",
        "queue = deque([node])",
        "while queue:",
        "    cur = queue.popleft()",
        "    for neighbor in cur.neighbors:",
        "        if neighbor not in cloned:",
        "            cloned[neighbor] = Node(neighbor.val)",
        "            queue.append(neighbor)",
        "        cloned[cur].neighbors.append(cloned[neighbor])",
        "return cloned[node]",
      ],
      code: `from collections import deque
def clone_graph(node):
    if node is None:
        return None
    cloned = {node: Node(node.val)}
    queue = deque([node])
    while queue:
        cur = queue.popleft()
        for neighbor in cur.neighbors:
            if neighbor not in cloned:
                cloned[neighbor] = Node(neighbor.val)
                queue.append(neighbor)
            cloned[cur].neighbors.append(cloned[neighbor])
    return cloned[node]`,
      steps: [
        {
          title: "Start: clone node 1, queue = [1]",
          body:
            "The same map, a different traversal. Clone the entry node up front - `cloned = {1: 1'}` - and put the **original** node in a queue.\n\nThe queue holds nodes whose neighbors have not been wired yet. It processes them front to back, so the graph is explored level by level.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "graph",
              label: "graph",
              nodes: [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }],
              edges: [
                { from: "1", to: "2" },
                { from: "2", to: "3" },
                { from: "3", to: "4" },
                { from: "4", to: "1" },
              ],
            },
            { kind: "hash", label: "cloned", entries: [{ key: "1", value: "1'", state: "new" }] },
            {
              kind: "array",
              label: "queue (front → back)",
              values: [1],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 1 → its turn to wire neighbors",
          body:
            "`queue.popleft()` removes the front: `cur = 1`, queue is empty again.\n\nNow the loop over `1.neighbors = [2, 4]` runs - each neighbor is looked up before anything is created.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "cloned", entries: [{ key: "1", value: "1'", state: "active" }] },
            { kind: "array", label: "queue", values: [], caption: "empty - 1 is being processed" },
            { kind: "vars", items: [{ name: "cur", value: "1" }] },
          ],
        },
        {
          title: "Neighbor 2: lookup miss → clone and enqueue",
          body:
            "First neighbor is 2. Is `2 in cloned`? No. So create `2'`, enqueue the **original** 2, and append `2'` to `1'.neighbors`.\n\nThe queue holds originals; the map turns them into copies when wiring.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "neighbor", value: "2" }, { name: "2 in cloned", value: "False", state: "muted" }, { name: "action", value: "clone + enqueue" }] },
            {
              kind: "hash",
              label: "cloned",
              entries: [
                { key: "1", value: "1'" },
                { key: "2", value: "2'", state: "new" },
              ],
            },
            {
              kind: "graph",
              label: "clone graph",
              nodes: [{ id: "1'", state: "active" }, { id: "2'" }],
              edges: [{ from: "1'", to: "2'", state: "active" }],
            },
            {
              kind: "array",
              label: "queue (front → back)",
              values: [2],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Neighbor 4: lookup miss → clone and enqueue",
          body:
            "Next neighbor is 4 - also unseen. Create `4'`, enqueue 4, and append `4'` to `1'.neighbors`, which becomes `[2', 4']`.\n\nNode 1 is fully wired; the queue is `[2, 4]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "neighbor", value: "4" }, { name: "4 in cloned", value: "False", state: "muted" }] },
            {
              kind: "hash",
              label: "cloned",
              entries: [
                { key: "1", value: "1'", state: "found" },
                { key: "2", value: "2'" },
                { key: "4", value: "4'", state: "new" },
              ],
            },
            {
              kind: "graph",
              label: "clone graph",
              nodes: [{ id: "1'", state: "found" }, { id: "2'" }, { id: "4'" }],
              edges: [
                { from: "1'", to: "2'", state: "found" },
                { from: "1'", to: "4'", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "queue (front → back)",
              values: [2, 4],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Pop 2: neighbor 1 hit, neighbor 3 miss",
          body:
            "`cur = 2`, queue `[4]`. For neighbor 1: `1 in cloned` → True, so just append `1'` to `2'.neighbors`. For neighbor 3: miss → create `3'`, enqueue 3, append `3'`.\n\n`2'.neighbors` ends as `[1', 3']` and the queue is `[4, 3]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "vars", items: [{ name: "cur", value: "2" }, { name: "1 in cloned", value: "True" }, { name: "3 in cloned", value: "False" }] },
            {
              kind: "hash",
              label: "cloned",
              entries: [
                { key: "1", value: "1'", state: "found" },
                { key: "2", value: "2'", state: "found" },
                { key: "3", value: "3'", state: "new" },
                { key: "4", value: "4'" },
              ],
            },
            {
              kind: "graph",
              label: "clone graph",
              nodes: [{ id: "1'" }, { id: "2'", state: "active" }, { id: "4'" }, { id: "3'" }],
              edges: [
                { from: "1'", to: "2'" },
                { from: "1'", to: "4'" },
                { from: "2'", to: "3'", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "queue (front → back)",
              values: [4, 3],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 4: both neighbors already cloned",
          body:
            "`cur = 4`, queue `[3]`. Neighbors 1 and 3 are both in the map now, so nothing is created or enqueued - both copies are simply appended to `4'.neighbors = [1', 3']`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "vars", items: [{ name: "cur", value: "4" }, { name: "1 in cloned", value: "True" }, { name: "3 in cloned", value: "True" }] },
            {
              kind: "graph",
              label: "clone graph",
              nodes: [{ id: "1'" }, { id: "2'" }, { id: "4'", state: "active" }, { id: "3'" }],
              edges: [
                { from: "1'", to: "2'" },
                { from: "1'", to: "4'" },
                { from: "2'", to: "3'" },
                { from: "4'", to: "3'", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "queue (front → back)",
              values: [3],
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Pop 3: wire, queue empties, return 1'",
          body:
            "`cur = 3`, neighbors 2 and 4 - both cloned → `3'.neighbors = [2', 4']`. The queue is empty, the loop ends, and `cloned[1] = 1'` is returned.\n\nEvery node is cloned once and every edge is wired once: O(V + E) time and O(V) space.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "graph",
              label: "clone graph · complete",
              nodes: [{ id: "1'" }, { id: "2'" }, { id: "3'", state: "found" }, { id: "4'" }],
              edges: [
                { from: "1'", to: "2'" },
                { from: "1'", to: "4'" },
                { from: "2'", to: "3'" },
                { from: "3'", to: "4'" },
              ],
            },
            { kind: "array", label: "queue", values: [], caption: "empty - BFS is done" },
            { kind: "answer", label: "return", value: "1'", sub: "cloned[1] · O(V + E) time · O(V) space" },
          ],
        },
      ],
    },
    {
      id: "iterative-dfs",
      name: "Iterative DFS",
      tagline: "The same loop with a stack instead of a queue - explores deep paths first and cannot hit Python's recursion limit.",
      time: "O(V + E)",
      space: "O(V)",
      pseudocode: [
        "if node is None: return None",
        "cloned = {node: Node(node.val)}",
        "stack = [node]",
        "while stack:",
        "    cur = stack.pop()          # LIFO: newest node first",
        "    for neighbor in cur.neighbors:",
        "        if neighbor not in cloned:",
        "            cloned[neighbor] = Node(neighbor.val)",
        "            stack.append(neighbor)",
        "        cloned[cur].neighbors.append(cloned[neighbor])",
        "return cloned[node]",
      ],
      code: `def clone_graph(node):
    if node is None:
        return None
    cloned = {node: Node(node.val)}
    stack = [node]
    while stack:
        cur = stack.pop()
        for neighbor in cur.neighbors:
            if neighbor not in cloned:
                cloned[neighbor] = Node(neighbor.val)
                stack.append(neighbor)
            cloned[cur].neighbors.append(cloned[neighbor])
    return cloned[node]`,
      steps: [
        {
          title: "Start: clone node 1, stack = [1]",
          body:
            "Same map, same wiring rule - only the worklist changes: a list used as a **stack**. `stack.pop()` takes the most recently added node, so the traversal dives deep instead of sweeping level by level.\n\nNo recursion also means no `RecursionError` on a graph with 100,000 nodes in a chain.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "cloned", entries: [{ key: "1", value: "1'", state: "new" }] },
            { kind: "array", label: "stack (bottom → top)", values: [1], pointers: [{ name: "top", index: 0 }] },
          ],
        },
        {
          title: "Pop 1 → stack empty",
          body:
            "`cur = stack.pop()` removes 1, leaving the stack empty.\n\nIts neighbors `[2, 4]` are handled next, one at a time.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "cloned", entries: [{ key: "1", value: "1'", state: "active" }] },
            { kind: "array", label: "stack", values: [], caption: "empty - 1 is being processed" },
            { kind: "vars", items: [{ name: "cur", value: "1" }] },
          ],
        },
        {
          title: "Neighbors 2 and 4: both miss → push both",
          body:
            "Neither 2 nor 4 is in `cloned`, so both are copied and pushed: 2 first, then 4. The stack becomes `[2, 4]` with 4 on top.\n\nBoth copies are also appended to `1'.neighbors = [2', 4']`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "2 in cloned", value: "False" }, { name: "4 in cloned", value: "False" }] },
            {
              kind: "hash",
              label: "cloned",
              entries: [
                { key: "1", value: "1'", state: "found" },
                { key: "2", value: "2'", state: "new" },
                { key: "4", value: "4'", state: "new" },
              ],
            },
            {
              kind: "graph",
              label: "clone graph",
              nodes: [{ id: "1'", state: "found" }, { id: "2'" }, { id: "4'" }],
              edges: [
                { from: "1'", to: "2'", state: "found" },
                { from: "1'", to: "4'", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "stack (bottom → top)",
              values: [2, 4],
              pointers: [
                { name: "bottom", index: 0 },
                { name: "top", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Pop 4 → the newest node goes first",
          body:
            "Here is the LIFO difference from BFS: 4 was pushed last, so it is popped first. `2` waits at the bottom of the stack.\n\nA BFS would have processed 2 first - both orders are correct, they just explore different shapes.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "cur", value: "4" }] },
            {
              kind: "array",
              label: "stack (bottom → top)",
              values: [2],
              pointers: [{ name: "bottom", index: 0 }],
            },
          ],
        },
        {
          title: "4's neighbors: 1 hit, 3 miss → push 3",
          body:
            "Neighbor 1 is already cloned → append `1'` to `4'.neighbors`. Neighbor 3 is new → create `3'`, push it, append `3'`.\n\n`4'.neighbors = [1', 3']` and the stack is `[2, 3]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "vars", items: [{ name: "1 in cloned", value: "True" }, { name: "3 in cloned", value: "False" }] },
            {
              kind: "hash",
              label: "cloned",
              entries: [
                { key: "1", value: "1'" },
                { key: "2", value: "2'" },
                { key: "3", value: "3'", state: "new" },
                { key: "4", value: "4'", state: "found" },
              ],
            },
            {
              kind: "graph",
              label: "clone graph",
              nodes: [{ id: "1'" }, { id: "2'" }, { id: "4'", state: "active" }, { id: "3'" }],
              edges: [
                { from: "1'", to: "2'" },
                { from: "1'", to: "4'" },
                { from: "4'", to: "3'", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "stack (bottom → top)",
              values: [2, 3],
              pointers: [{ name: "top", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Pop 3: neighbors 2 and 4 hit",
          body:
            "Both neighbors are in the map, so no clone, no push - just wire: `3'.neighbors = [2', 4']`. Stack back to `[2]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "graph",
              label: "clone graph",
              nodes: [{ id: "1'" }, { id: "2'" }, { id: "4'" }, { id: "3'", state: "active" }],
              edges: [
                { from: "1'", to: "2'" },
                { from: "1'", to: "4'" },
                { from: "4'", to: "3'" },
                { from: "3'", to: "2'", state: "active" },
              ],
            },
            { kind: "array", label: "stack (bottom → top)", values: [2], pointers: [{ name: "top", index: 0 }] },
          ],
        },
        {
          title: "Pop 2: wire, stack empties, return 1'",
          body:
            "Last node: neighbors 1 and 3 are both cloned → `2'.neighbors = [1', 3']`. The stack is empty, the while loop ends, and `cloned[1] = 1'` is returned.\n\nEvery node was cloned exactly once and every edge wired exactly once - O(V + E) time, O(V) space, and no recursion limit.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "graph",
              label: "clone graph · complete",
              nodes: [{ id: "1'" }, { id: "2'", state: "found" }, { id: "3'" }, { id: "4'" }],
              edges: [
                { from: "1'", to: "2'" },
                { from: "1'", to: "4'" },
                { from: "2'", to: "3'" },
                { from: "3'", to: "4'" },
              ],
            },
            { kind: "array", label: "stack", values: [], caption: "empty - traversal done" },
            { kind: "answer", label: "return", value: "1'", sub: "cloned[1] · O(V + E) time · O(V) space" },
          ],
        },
      ],
    },
  ],
};
