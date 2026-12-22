import type { Lesson } from "../../lib/types";

export const allPathsFromSourceToTarget: Lesson = {
  question: 797,
  statement:
    "Given a directed acyclic graph of `n` nodes labeled `0` to `n-1`, where `graph[i]` lists every node reachable by one edge from node `i`, return all possible paths from node `0` to node `n-1`, in any order.",
  example: {
    input: "graph = [[1,2],[3],[3],[]]",
    output: "[[0,1,3],[0,2,3]]",
    explanation: "There are two paths to the target node 3: 0 → 1 → 3 and 0 → 2 → 3.",
  },
  tags: ["Graph", "Backtracking", "DFS", "BFS"],
  approaches: [
    {
      id: "bfs-paths",
      name: "BFS over paths",
      tagline: "Queue every partial path; when a path reaches the target, record it. The most literal search.",
      time: "O(p · n)",
      space: "O(p · n)",
      pseudocode: [
        "queue = [[0]]",
        "result = []",
        "while queue:",
        "    path = queue.pop(0)",
        "    node = path[-1]",
        "    if node == n - 1:",
        "        result.append(path)",
        "        continue",
        "    for nxt in graph[node]:",
        "        queue.append(path + [nxt])",
        "return result",
      ],
      code: `def all_paths_source_target(graph):
    n = len(graph)
    queue = [[0]]
    result = []
    while queue:
        path = queue.pop(0)
        node = path[-1]
        if node == n - 1:
            result.append(path)
            continue
        for nxt in graph[node]:
            queue.append(path + [nxt])
    return result`,
      steps: [
        {
          title: "Seed the queue with [0]",
          body:
            "Every path starts at node `0`, so the queue begins with the single partial path `[0]`. BFS pops paths in the order they were created - shortest first.\n\nThe graph has `n = 4` nodes, so the target is node `3`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "graph[i] = neighbors",
              values: ["[1, 2]", "[3]", "[3]", "[]"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "array", label: "queue", values: ["[0]"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "n", value: "4" }, { name: "target", value: "n − 1 = 3" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Pop [0], read its tail",
          body:
            "`queue.pop(0)` removes the oldest path, `[0]`. Its last element is the node we stand on: `node = path[-1] = 0`.\n\nThe queue is empty again until we push something new.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "path",
              values: [0],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
              caption: "path[-1] is the node we are at",
            },
            { kind: "array", label: "queue", values: [], caption: "nothing waiting" },
            { kind: "vars", items: [{ name: "path", value: "[0]" }, { name: "node", value: "path[-1] = 0" }] },
          ],
        },
        {
          title: "0 == 3? No → extend",
          body:
            "Compare the current node with the target: `0 == 3` is **false**, so this is not a complete path.\n\nWe do not `continue` - we fall through to the neighbor loop.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "graph[i] = neighbors",
              values: ["[1, 2]", "[3]", "[3]", "[]"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "0" },
                { name: "target", value: "3" },
                { name: "node == n − 1", value: "0 == 3 → false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Both neighbors: [0,1] and [0,2]",
          body:
            "`graph[0] = [1, 2]`, so there are two ways forward. Each candidate is a copy of the current path with one neighbor appended: `[0] + [1] = [0, 1]` and `[0] + [2] = [0, 2]`.\n\nCompute them first - the queue is still untouched.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "graph[i] = neighbors",
              values: ["[1, 2]", "[3]", "[3]", "[]"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "path + [1]", value: "[0] + [1] = [0, 1]", state: "new" },
                { name: "path + [2]", value: "[0] + [2] = [0, 2]", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: [] },
          ],
        },
        {
          title: "Queue both candidates",
          body:
            "Append both: `queue = [[0, 1], [0, 2]]`.\n\nThe old path `[0]` is gone - BFS only grows paths it popped from the queue.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "array", label: "queue", values: ["[0, 1]", "[0, 2]"], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "queued", value: "2 paths" }] },
          ],
        },
        {
          title: "Pop [0,1]: node 1",
          body:
            "The next path is `[0, 1]`, so `node = 1`. Check the target: `1 == 3` is false again.\n\n`graph[1] = [3]` - a single neighbor to try.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path",
              values: [0, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "array", label: "queue", values: ["[0, 2]"] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "1" },
                { name: "node == n − 1", value: "1 == 3 → false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Extend: [0,1] + [3] = [0,1,3]",
          body:
            "Append the only neighbor and enqueue it: `queue = [[0, 2], [0, 1, 3]]`.\n\nNotice the order - the older path `[0, 2]` stays in front. That is exactly what makes BFS breadth-first.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "graph[i] = neighbors",
              values: ["[1, 2]", "[3]", "[3]", "[]"],
              states: { 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "vars", items: [{ name: "path + [3]", value: "[0, 1] + [3] = [0, 1, 3]", state: "new" }] },
            { kind: "array", label: "queue", values: ["[0, 2]", "[0, 1, 3]"], states: { 1: "found" } },
          ],
        },
        {
          title: "Pop [0,2]: node 2, not 3",
          body:
            "`[0, 2]` gives `node = 2`, and `2 == 3` is false. Its only neighbor is `3`, so `[0, 2] + [3] = [0, 2, 3]` is queued behind the earlier path.\n\nQueue now: `[[0, 1, 3], [0, 2, 3]]` - two candidate paths, neither checked yet.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "path",
              values: [0, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "node == n − 1", value: "2 == 3 → false", state: "muted" },
                { name: "path + [3]", value: "[0, 2] + [3] = [0, 2, 3]", state: "new" },
              ],
            },
            { kind: "array", label: "queue", values: ["[0, 1, 3]", "[0, 2, 3]"], states: { 1: "found" } },
          ],
        },
        {
          title: "Pop [0,1,3]: 3 == 3 → true",
          body:
            "The tail is `3`, the target. This path is complete - it reached the last node of the graph.\n\nNo neighbors need to be explored from a finished path.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path",
              values: [0, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "vars", items: [{ name: "node == n − 1", value: "3 == 3 → true", state: "found" }] },
          ],
        },
        {
          title: "Record [0,1,3] in result",
          body:
            "`result.append(path)` stores the finished path, then `continue` jumps to the next queue entry.\n\nThis path is never modified later - every queue entry is an independent list.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "result", values: ["[0, 1, 3]"], states: { 0: "found" } },
            { kind: "array", label: "queue", values: ["[0, 2, 3]"] },
          ],
        },
        {
          title: "Drain: [0,2,3] is recorded too",
          body:
            "The last queued path has tail `3`, so it hits the same two lines: `result = [[0, 1, 3], [0, 2, 3]]`.\n\nThe queue is empty now, so the `while` loop ends.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "result", values: ["[0, 1, 3]", "[0, 2, 3]"], states: { 0: "visited", 1: "found" } },
            {
              kind: "array",
              label: "path",
              values: [0, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            { kind: "array", label: "queue", values: [] },
          ],
        },
        {
          title: "Return all paths",
          body:
            "Every path that reached node 3 was recorded, and none can be duplicated - each queue entry is built exactly once.\n\nBut each entry copies its whole path, which is the hidden cost of this approach.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "[[0,1,3],[0,2,3]]", sub: "2 paths from 0 to 3 · BFS order" },
          ],
        },
      ],
    },
    {
      id: "dfs-copies",
      name: "DFS with path copies",
      tagline: "Recurse node by node; every call receives a fresh copy of the path, so no undo is needed.",
      time: "O(p · n)",
      space: "O(n²) for the paths held by the stack",
      pseudocode: [
        "result = []",
        "def dfs(node, path):",
        "    if node == n - 1:",
        "        result.append(path)",
        "        return",
        "    for nxt in graph[node]:",
        "        dfs(nxt, path + [nxt])",
        "dfs(0, [0])",
        "return result",
      ],
      code: `def all_paths_source_target(graph):
    n = len(graph)
    result = []

    def dfs(node, path):
        if node == n - 1:
            result.append(path)
            return
        for nxt in graph[node]:
            dfs(nxt, path + [nxt])

    dfs(0, [0])
    return result`,
      steps: [
        {
          title: "Call dfs(0, [0])",
          body:
            "The recursive view: `dfs(node, path)` is responsible for every path that reaches `node` using `path` as its prefix. The first call starts at node 0 with `path = [0]`.\n\nEach call owns its own copy of the path - nothing is shared.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", args: "node = 0 · path = [0]", state: "active" }] },
            { kind: "array", label: "path", values: [0], states: { 0: "active" } },
          ],
        },
        {
          title: "0 == 3? No → loop neighbors",
          body:
            "Base case first: `0 == 3` is false, so this call must try every neighbor of node 0.\n\n`graph[0] = [1, 2]` - two recursive calls will be made, one per neighbor.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", args: "node = 0 · path = [0]", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "0" },
                { name: "target", value: "3" },
                { name: "node == n − 1", value: "0 == 3 → false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "First neighbor: [0] + [1] = [0,1]",
          body:
            "For `nxt = 1` the child call gets a **new** list: `path + [nxt] = [0] + [1] = [0, 1]`.\n\nBecause it is a new list, the parent's `[0]` stays untouched.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "graph[i] = neighbors",
              values: ["[1, 2]", "[3]", "[3]", "[]"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "array", label: "path", values: [0] },
            { kind: "vars", items: [{ name: "path + [1]", value: "[0] + [1] = [0, 1]", state: "new" }] },
          ],
        },
        {
          title: "Recurse into dfs(1, [0,1])",
          body:
            "Push the call: `dfs(1, [0, 1])`. The parent frame now waits for it to return.\n\nThe stack is drawn newest-first: `dfs(1)` on top, `dfs(0)` waiting below.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "node = 1 · path = [0, 1]", state: "active" },
                { name: "dfs(0)", args: "waiting at nxt = 1", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: [0, 1], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "In dfs(1): 1 == 3? No",
          body: "`1 != 3`, so this call loops too. `graph[1] = [3]` - the only neighbor is the target itself.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "node = 1 · path = [0, 1]", state: "active" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "node == n − 1", value: "1 == 3 → false", state: "muted" }] },
          ],
        },
        {
          title: "Candidate [0,1,3]",
          body:
            "`path + [3] = [0, 1] + [3] = [0, 1, 3]`. Another brand-new list - the frame's own `[0, 1]` is unaffected.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "graph[i] = neighbors",
              values: ["[1, 2]", "[3]", "[3]", "[]"],
              states: { 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "vars", items: [{ name: "path + [3]", value: "[0, 1] + [3] = [0, 1, 3]", state: "new" }] },
          ],
        },
        {
          title: "Recurse into dfs(3, [0,1,3])",
          body:
            "Three frames are alive now: the new `dfs(3)` on top, then `dfs(1)`, then `dfs(0)` - each one waiting one level down.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "node = 3 · path = [0, 1, 3]", state: "active" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: [0, 1, 3], states: { 0: "visited", 1: "visited", 2: "found" } },
          ],
        },
        {
          title: "3 == 3 → record [0,1,3]",
          body:
            "Base case true: the node is `n - 1`. Append the path to `result` and return immediately.\n\n`result = [[0, 1, 3]]` - one complete path found.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "node == n − 1", value: "3 == 3 → true", state: "found" }] },
            { kind: "array", label: "result", values: ["[0, 1, 3]"], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "saved [0, 1, 3]", state: "returning" },
                { name: "dfs(1)", args: "waiting", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Back in dfs(0): neighbor 2",
          body:
            "`dfs(1)` has no more neighbors and returns. `dfs(0)` moves to `nxt = 2`: `[0] + [2] = [0, 2]`, then calls `dfs(2, [0, 2])` with another copy.\n\nFrom node 2 it walks `2 → 3` exactly like the first branch did.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "node = 2 · path = [0, 2]", state: "active" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "array", label: "path", values: [0, 2], states: { 0: "visited", 1: "active" } },
            { kind: "vars", items: [{ name: "path + [2]", value: "[0] + [2] = [0, 2]", state: "new" }] },
          ],
        },
        {
          title: "The 2-branch records [0,2,3]",
          body:
            "Inside `dfs(2)` the only neighbor is 3, and `dfs(3, [0, 2, 3])` hits the base case: `result = [[0, 1, 3], [0, 2, 3]]`.\n\nAll frames unwind - `dfs(0)` has no neighbors left.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "result", values: ["[0, 1, 3]", "[0, 2, 3]"], states: { 0: "visited", 1: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0)", args: "all neighbors done", state: "done" }],
            },
          ],
        },
        {
          title: "Return result",
          body:
            "Two paths, both ending at node 3. The recursion visits every path exactly once - but every call along a path keeps its own list, so the stack holds O(n²) path cells in the worst case.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "[[0,1,3],[0,2,3]]", sub: "O(p · n) time · one copy per call" },
          ],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking DFS",
      tagline: "One shared path list: append before recursing, pop after - the reference solution.",
      time: "O(p · n)",
      space: "O(n) path + recursion, plus the output",
      pseudocode: [
        "result = []",
        "def dfs(node, path):",
        "    if node == n - 1:",
        "        result.append(path[:])",
        "        return",
        "    for nxt in graph[node]:",
        "        path.append(nxt)",
        "        dfs(nxt, path)",
        "        path.pop()",
        "dfs(0, [0])",
        "return result",
      ],
      code: `def all_paths_source_target(graph):
    n = len(graph)
    result = []

    def dfs(node, path):
        if node == n - 1:
            result.append(path[:])
            return
        for nxt in graph[node]:
            path.append(nxt)
            dfs(nxt, path)
            path.pop()

    dfs(0, [0])
    return result`,
      steps: [
        {
          title: "Call dfs(0, [0])",
          body:
            "Same recursion, one twist: **every frame shares the same `path` list**. A frame appends before going deeper and pops when it comes back.\n\nStart: `dfs(0)` with `path = [0]`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", args: "node = 0 · path = [0]", state: "active" }] },
            { kind: "array", label: "path (shared)", values: [0], states: { 0: "active" } },
          ],
        },
        {
          title: "0 == 3? No",
          body: "`0 != 3`, so node 0's neighbors will be tried. The shared path currently holds one node.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0)", args: "node = 0 · path = [0]", state: "active" }],
            },
            { kind: "vars", items: [{ name: "node == n − 1", value: "0 == 3 → false", state: "muted" }] },
          ],
        },
        {
          title: "Before appending: [0] + [1] = [0,1]",
          body:
            "The next node is `1`. First compute what the path would become: `path + [1] = [0, 1]`.\n\nUnlike the copy version we will **mutate** the shared list - so we know exactly what the append does before doing it.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "graph[i] = neighbors",
              values: ["[1, 2]", "[3]", "[3]", "[]"],
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "array", label: "path (shared)", values: [0], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "path + [1]", value: "[0] + [1] = [0, 1]", state: "new" }] },
          ],
        },
        {
          title: "Append 1, recurse",
          body:
            "`path.append(1)` turns the shared list into `[0, 1]`, then `dfs(1, path)` runs with it.\n\nEvery frame now sees `[0, 1]` - there is only one list.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "node = 1 · path = [0, 1]", state: "active" },
                { name: "dfs(0)", args: "waiting at nxt = 1", state: "waiting" },
              ],
            },
            { kind: "array", label: "path (shared)", values: [0, 1], states: { 0: "visited", 1: "found" } },
          ],
        },
        {
          title: "dfs(1): 1 == 3? No",
          body: "`1 != 3` → loop over `graph[1] = [3]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "node = 1 · path = [0, 1]", state: "active" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "node == n − 1", value: "1 == 3 → false", state: "muted" }] },
          ],
        },
        {
          title: "Candidate: [0,1] + [3] = [0,1,3]",
          body: "Compute the next path content before touching the list: `[0, 1] + [3] = [0, 1, 3]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "path (shared)", values: [0, 1], states: { 0: "visited", 1: "active" } },
            { kind: "vars", items: [{ name: "path + [3]", value: "[0, 1] + [3] = [0, 1, 3]", state: "new" }] },
          ],
        },
        {
          title: "Append 3, recurse deeper",
          body: "Append and call: the stack is three frames deep and the shared `path = [0, 1, 3]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "node = 3 · path = [0, 1, 3]", state: "active" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "array", label: "path (shared)", values: [0, 1, 3], states: { 0: "visited", 1: "visited", 2: "found" } },
          ],
        },
        {
          title: "3 == 3 → save a copy",
          body:
            "Base case. `result.append(path[:])` copies the list - essential, because the shared path is about to be popped. `result = [[0, 1, 3]]`.\n\nThen `return` hands control back to `dfs(1)`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "result", values: ["[0, 1, 3]"], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "saved [0, 1, 3]", state: "returning" },
                { name: "dfs(1)", args: "resuming", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 → path [0,1] again",
          body:
            "`dfs(1)` resumes right after its recursive call and runs `path.pop()`: the shared list shrinks back to `[0, 1]`.\n\nNo neighbor is left, so `dfs(1)` returns as well.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "path (shared)", values: [0, 1], states: { 0: "visited", 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "popped 3 · loop done", state: "active" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in dfs(0): try neighbor 2",
          body:
            "Compute first: `[0] + [2] = [0, 2]`. Then append 2 and recurse into `dfs(2)`: the shared path is `[0, 2]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "node = 2 · path = [0, 2]", state: "active" },
                { name: "dfs(0)", args: "waiting at nxt = 2", state: "waiting" },
              ],
            },
            { kind: "array", label: "path (shared)", values: [0, 2], states: { 0: "visited", 1: "active" } },
            { kind: "vars", items: [{ name: "path + [2]", value: "[0] + [2] = [0, 2]", state: "new" }] },
          ],
        },
        {
          title: "dfs(2) → 3 → record [0,2,3]",
          body:
            "From 2 the only neighbor is 3: append, hit the base case, save `[0, 2, 3]` → `result = [[0, 1, 3], [0, 2, 3]]`.\n\nThen pop twice and all frames unwind.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "result", values: ["[0, 1, 3]", "[0, 2, 3]"], states: { 0: "visited", 1: "found" } },
            { kind: "array", label: "path (shared)", values: [0, 2, 3], states: { 0: "visited", 1: "visited", 2: "found" } },
          ],
        },
        {
          title: "Return result",
          body:
            "The same two paths - but only **one** path list ever existed. Frames borrow it: append going down, pop coming up. That is the whole idea of backtracking.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "[[0,1,3],[0,2,3]]", sub: "O(p · n) time · O(n) path + recursion" },
          ],
        },
      ],
    },
  ],
};
