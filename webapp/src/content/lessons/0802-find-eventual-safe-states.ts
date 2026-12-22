import type { Lesson } from "../../lib/types";

export const findEventualSafeStates: Lesson = {
  question: 802,
  statement:
    "There is a directed graph of `n` nodes labelled 0 to n-1, where `graph[i]` lists every node reachable from `i` by one edge. A node is **terminal** if it has no outgoing edges, and **safe** if every path starting from it ends at a terminal node. Return all safe nodes in ascending order.",
  example: {
    input: "graph = [[1,2],[2,3],[5],[0],[5],[],[]]",
    output: "[2,4,5,6]",
    explanation:
      "5 and 6 are terminal. 2 and 4 only point at 5, so they are safe. 0, 1 and 3 can each reach the cycle 0 → 1 → 3 → 0, so they are not safe.",
  },
  tags: ["Depth-First Search", "Breadth-First Search", "Graph", "Topological Sort"],
  approaches: [
    {
      id: "path-search",
      name: "Brute force path search",
      tagline: "From every node, walk all paths with the current path in hand; a node is safe only if no path loops.",
      time: "O(n · 2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "def safe(node, path):",
        "    if node in path: return False",
        "    for nxt in graph[node]:",
        "        if not safe(nxt, path | {node}): return False",
        "    return True",
        "return [n for n in 0..n-1 if safe(n, set())]",
      ],
      code: `def eventual_safe_nodes(graph):
    def safe(node, path):
        if node in path:
            return False
        for nxt in graph[node]:
            if not safe(nxt, path | {node}):
                return False
        return True

    return [n for n in range(len(graph)) if safe(n, set())]`,
      steps: [
        {
          title: "Start: safe(0, {})",
          body:
            "For one node, being safe means: every path leaving it eventually stops at a terminal node. Equivalently, no path may revisit a node - a revisit is a cycle, and a cycle never ends.\n\nStart with node 0 and an empty `path` of nodes already used on the way here.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "→ 1, 2", state: "active" },
                { key: "1", value: "→ 2, 3" },
                { key: "2", value: "→ 5" },
                { key: "3", value: "→ 0" },
                { key: "4", value: "→ 5" },
                { key: "5", value: "→ (terminal)" },
                { key: "6", value: "→ (terminal)" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: "{}" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "safe(0, {})", state: "active" }] },
          ],
        },
        {
          title: "0 is not on the path",
          body:
            "First compute the membership test `node in path`: 0 is not in the empty set, so this call may continue. If it had been found, we would return False immediately - that is the cycle detector.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "0", op: "in", right: "{}", result: "False", verdict: "match", verdictText: "not on the path → continue" },
            { kind: "vars", items: [{ name: "path", value: "{}" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "safe(0, {})", args: "children: 1, 2", state: "active" }] },
          ],
        },
        {
          title: "0 → 1: path becomes {0}",
          body:
            "Iterate the children of 0 in order. The first is 1, and the call extends the path with the current node: `path | {node}` = `{} | {0}` = `{0}`.\n\nNode 1 is now being explored with its ancestor 0 recorded.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "→ 1, 2", state: "active" },
                { key: "1", value: "→ 2, 3", state: "active" },
                { key: "2", value: "→ 5" },
                { key: "3", value: "→ 0" },
                { key: "4", value: "→ 5" },
                { key: "5", value: "→ (terminal)" },
                { key: "6", value: "→ (terminal)" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: "{0}" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "safe(1, {0})", state: "active" },
                { name: "safe(0, {})", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 → 2: path {0, 1}",
          body:
            "Node 1 is not on `{0}`, so descend into its first child 2, adding 1 to the path.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "path", value: "{0, 1}" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "safe(2, {0, 1})", state: "active" },
                { name: "safe(1, {0})", args: "waiting", state: "waiting" },
                { name: "safe(0, {})", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 → 5: terminal ahead",
          body:
            "Node 2 has the single child 5, so we call `safe(5, {0, 1, 2})`. Node 5 has no outgoing edges at all.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "path", value: "{0, 1, 2}" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "safe(5, {0, 1, 2})", state: "active" },
                { name: "safe(2, {0, 1})", args: "waiting", state: "waiting" },
                { name: "safe(1, {0})", args: "waiting", state: "waiting" },
                { name: "safe(0, {})", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 has no children → True",
          body:
            "The `for` loop over `graph[5] = []` never runs, so `safe(5, ...)` reaches `return True`. That True flows back: node 2's only child succeeded, so 2 also returns True.\n\nA terminal node is the base case that makes safety possible.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "→ 1, 2", state: "active" },
                { key: "1", value: "→ 2, 3", state: "active" },
                { key: "2", value: "→ 5", state: "found" },
                { key: "3", value: "→ 0" },
                { key: "4", value: "→ 5" },
                { key: "5", value: "→ (terminal)", state: "found" },
                { key: "6", value: "→ (terminal)" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "safe(5, {0, 1, 2})", args: "no children → True", state: "returning" },
                { name: "safe(2, {0, 1})", args: "child 5 ✓ → True", state: "active" },
                { name: "safe(1, {0})", args: "waiting", state: "waiting" },
                { name: "safe(0, {})", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 → 3 → 0: 0 is on the path → False",
          body:
            "Back in node 1, the next child is 3. Node 3 points at 0, and 0 is already on the current path `{0, 1, 3}` - we have walked in a circle.\n\nCompute the membership test: `0 in {0, 1, 3}` is True, so the innermost call returns False.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "→ 1, 2", state: "active" },
                { key: "1", value: "→ 2, 3", state: "active" },
                { key: "2", value: "→ 5", state: "found" },
                { key: "3", value: "→ 0", state: "active" },
                { key: "4", value: "→ 5" },
                { key: "5", value: "→ (terminal)", state: "found" },
                { key: "6", value: "→ (terminal)" },
              ],
            },
            { kind: "calc", left: "0", op: "in", right: "{0, 1, 3}", result: "True", verdict: "too-big", verdictText: "cycle → return False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "safe(0, {0, 1, 3})", args: "0 already on the path", state: "returning" },
                { name: "safe(3, {0, 1})", state: "active" },
                { name: "safe(1, {0})", args: "waiting", state: "waiting" },
                { name: "safe(0, {})", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "False unwinds: 0, 1, 3 unsafe",
          body:
            "A False child makes every caller return False: node 3 fails, then node 1 fails, then node 0 fails - even though 0's other child 2 was safe, the loop returns on the first failure.\n\nSo the path-search verdict for 0 is unsafe.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "→ 1, 2", state: "muted" },
                { key: "1", value: "→ 2, 3", state: "muted" },
                { key: "2", value: "→ 5", state: "found" },
                { key: "3", value: "→ 0", state: "muted" },
                { key: "4", value: "→ 5" },
                { key: "5", value: "→ (terminal)", state: "found" },
                { key: "6", value: "→ (terminal)" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "safe(0, {})", args: "child 1 failed → False", state: "returning" }],
            },
          ],
        },
        {
          title: "The comprehension: who is safe?",
          body:
            "The last line calls `safe(n, set())` for every node from scratch. Node 2 only points at 5 (safe), node 4 only points at 5 too, and 5 and 6 are terminal - so those return True. Nodes 1 and 3 repeat the same cycle walk and fail again.\n\nCollecting the True nodes gives the answer. But notice the waste: node 2 was already proven safe, yet it is re-explored every time someone points at it.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "graph (final verdicts)",
              entries: [
                { key: "0", value: "→ 1, 2", state: "muted" },
                { key: "1", value: "→ 2, 3", state: "muted" },
                { key: "2", value: "→ 5", state: "found" },
                { key: "3", value: "→ 0", state: "muted" },
                { key: "4", value: "→ 5", state: "found" },
                { key: "5", value: "→ (terminal)", state: "found" },
                { key: "6", value: "→ (terminal)", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 4, 5, 6]", sub: "0, 1, 3 can reach the cycle" },
          ],
        },
      ],
    },
    {
      id: "dfs-coloring",
      name: "DFS with three states",
      tagline: "Color each node new, visiting or safe once - a grey node reached again is a cycle.",
      time: "O(V + E)",
      space: "O(V)",
      pseudocode: [
        "state = [0] * len(graph)    # 0 new, 1 visiting, 2 safe",
        "def dfs(node):",
        "    if state[node] == 1: return False",
        "    if state[node] == 2: return True",
        "    state[node] = 1",
        "    for nxt in graph[node]:",
        "        if not dfs(nxt): return False",
        "    state[node] = 2",
        "    return True",
        "return [n for n in 0..n-1 if dfs(n)]",
      ],
      code: `def eventual_safe_nodes(graph):
    state = [0] * len(graph)

    def dfs(node):
        if state[node] == 1:
            return False
        if state[node] == 2:
            return True
        state[node] = 1
        for nxt in graph[node]:
            if not dfs(nxt):
                return False
        state[node] = 2
        return True

    return [n for n in range(len(graph)) if dfs(n)]`,
      steps: [
        {
          title: "Three states, one array",
          body:
            "The path set is expensive because it is rebuilt on every call. Replace it with a permanent per-node state: 0 = not visited, 1 = on the current path (visiting), 2 = proven safe.\n\nStart with everything 0 and call `dfs(0)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "state", values: [0, 0, 0, 0, 0, 0, 0], caption: "0 new · 1 visiting · 2 safe" },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "→ 1, 2", state: "active" },
                { key: "1", value: "→ 2, 3" },
                { key: "2", value: "→ 5" },
                { key: "3", value: "→ 0" },
                { key: "4", value: "→ 5" },
                { key: "5", value: "→ (terminal)" },
                { key: "6", value: "→ (terminal)" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", state: "active" }] },
          ],
        },
        {
          title: "Node 0: no verdict yet",
          body:
            "Read `state[0] = 0` and compute both guards: `0 == 1` is False, `0 == 2` is False. Neither early return fires, so node 0 must be explored for real.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "state", values: [0, 0, 0, 0, 0, 0, 0], states: { 0: "active" }, pointers: [{ name: "node", index: 0 }] },
            { kind: "calc", left: "state[0]", op: "==", right: "1", result: "False" },
            { kind: "calc", left: "state[0]", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "Mark 0 visiting, walk to 1",
          body:
            "`state[0] = 1` - node 0 is now grey, meaning “on the current path”. Then the loop descends into its first child, 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "state", values: [1, 0, 0, 0, 0, 0, 0], states: { 0: "active" }, pointers: [{ name: "node", index: 0 }] },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "→ 1, 2", state: "active" },
                { key: "1", value: "→ 2, 3", state: "active" },
                { key: "2", value: "→ 5" },
                { key: "3", value: "→ 0" },
                { key: "4", value: "→ 5" },
                { key: "5", value: "→ (terminal)" },
                { key: "6", value: "→ (terminal)" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1)", state: "active" }, { name: "dfs(0)", args: "waiting", state: "waiting" }] },
          ],
        },
        {
          title: "1 → 2 → 5: all marked visiting",
          body:
            "Each of 1, 2 and 5 is state 0 when first reached, so each is marked 1 and we descend further. Now the path 0 → 1 → 2 → 5 is exactly the set of grey nodes.\n\nNode 5 has no children, so the recursion bottoms out here.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "state", values: [1, 1, 1, 0, 0, 0, 0], states: { 0: "active", 1: "active", 2: "active" }, pointers: [{ name: "node", index: 5 }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "no children", state: "active" },
                { name: "dfs(2)", args: "waiting", state: "waiting" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "5 and 2 finish → state 2",
          body:
            "Node 5's loop is empty, so it is painted 2 (safe) and returns True. Node 2's only child returned True, so 2 is painted 2 as well.\n\nLook at the difference from the brute force: these verdicts are now **stored**, not thrown away.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "state", values: [1, 1, 2, 0, 0, 2, 0], states: { 2: "found", 5: "found" }, pointers: [{ name: "node", index: 5 }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "child 5 safe → True", state: "returning" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at 1: try child 3",
          body:
            "Node 1's next child is 3: state 0, so it is marked visiting. The path is now 0 → 1 → 3.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "state", values: [1, 1, 2, 1, 0, 2, 0], states: { 3: "active" }, pointers: [{ name: "node", index: 3 }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", state: "active" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 → 0: state[0] == 1 → False",
          body:
            "Node 3 points at 0. Compute the first guard: `state[0] == 1` is True - 0 is grey, i.e. still on the current path. That is a back edge, so this call returns False without exploring anything.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "state", values: [1, 1, 2, 1, 0, 2, 0], states: { 0: "compare", 3: "active" }, pointers: [{ name: "node", index: 0 }] },
            { kind: "calc", left: "state[0]", op: "==", right: "1", result: "True", verdict: "too-big", verdictText: "back edge → return False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0)", args: "already visiting", state: "returning" },
                { name: "dfs(3)", state: "active" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "False climbs: 0, 1, 3 stay grey",
          body:
            "When a child returns False, the parent returns False **before** reaching `state[node] = 2`. So nodes 0, 1 and 3 keep state 1 forever - and any later call on them hits the first guard and returns False immediately.\n\nStaying grey is the permanent mark of “can reach a cycle”.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "state", values: [1, 1, 2, 1, 0, 2, 0], states: { 0: "muted", 1: "muted", 3: "muted" } },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "→ 1, 2", state: "muted" },
                { key: "1", value: "→ 2, 3", state: "muted" },
                { key: "2", value: "→ 5", state: "found" },
                { key: "3", value: "→ 0", state: "muted" },
                { key: "4", value: "→ 5" },
                { key: "5", value: "→ (terminal)", state: "found" },
                { key: "6", value: "→ (terminal)" },
              ],
            },
          ],
        },
        {
          title: "Node 2: cached safe → True",
          body:
            "The outer comprehension now asks `dfs(1)`, `dfs(2)`, ... For node 2 compute the guards: `state[2] == 1` is False, but `state[2] == 2` is True - return True at once, no edges are touched.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "state", values: [1, 1, 2, 1, 0, 2, 0], states: { 2: "found" }, pointers: [{ name: "node", index: 2 }] },
            { kind: "calc", left: "state[2]", op: "==", right: "2", result: "True", verdict: "match", verdictText: "safe → return True" },
          ],
        },
        {
          title: "Node 4: 4 → 5 (safe) → state 2",
          body:
            "Node 4 is new: mark it visiting, look at its only child 5, which is already state 2 - True in one comparison. Node 4 is then painted 2.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "state", values: [1, 1, 2, 1, 2, 2, 0], states: { 4: "found", 5: "found" }, pointers: [{ name: "node", index: 4 }] },
            { kind: "calc", left: "state[5]", op: "==", right: "2", result: "True", verdict: "match", verdictText: "cached → no recursion" },
          ],
        },
        {
          title: "Return [2, 4, 5, 6]",
          body:
            "Node 6 is terminal, so it becomes safe too. Filtering for state 2 (or a True from dfs) gives `[2, 4, 5, 6]`.\n\nEvery node and edge is examined at most once - the grey states remember cycles and the black states remember safety.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "array", label: "state (final)", values: [1, 1, 2, 1, 2, 2, 2], states: { 2: "found", 4: "found", 5: "found", 6: "found", 0: "muted", 1: "muted", 3: "muted" }, caption: "2 = safe · 1 = reaches a cycle" },
            { kind: "answer", label: "return", value: "[2, 4, 5, 6]", sub: "O(V + E) time · O(V) space" },
          ],
        },
      ],
    },
    {
      id: "reverse-topological",
      name: "Reverse topological peel",
      tagline: "A node is safe when all its neighbours are safe - so start at terminals and delete edges backwards.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "reverse = [[] ...], outdegree[node] = len(graph[node])",
        "queue = nodes with outdegree == 0",
        "safe = [False] * n",
        "while queue:",
        "    node = queue.popleft()",
        "    safe[node] = True",
        "    for prev in reverse[node]:",
        "        outdegree[prev] -= 1",
        "        if outdegree[prev] == 0:",
        "            queue.append(prev)",
        "return [n for n in 0..n-1 if safe[n]]",
      ],
      code: `from collections import deque

def eventual_safe_nodes(graph):
    n = len(graph)
    reverse = [[] for _ in range(n)]
    outdegree = [0] * n
    for node in range(n):
        outdegree[node] = len(graph[node])
        for nxt in graph[node]:
            reverse[nxt].append(node)
    queue = deque(node for node in range(n) if outdegree[node] == 0)
    safe = [False] * n
    while queue:
        node = queue.popleft()
        safe[node] = True
        for prev in reverse[node]:
            outdegree[prev] -= 1
            if outdegree[prev] == 0:
                queue.append(prev)
    return [n for n in range(n) if safe[n]]`,
      steps: [
        {
          title: "Turn the edges around",
          body:
            "“Safe” is defined forward (“all paths end”), which is awkward to compute. Flip it: a node is safe iff **every** neighbour is safe, and terminals have no neighbours at all.\n\nSo build `reverse` (who points at me?) and `outdegree` (how many edges leave me?). Node 5 and 6 have outdegree 0 - they are the seeds.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "outdegree",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "2" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "5", value: "0", state: "found" },
                { key: "6", value: "0", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "reverse (who points here)",
              entries: [
                { key: "0", value: "← 3" },
                { key: "1", value: "← 0" },
                { key: "2", value: "← 0, 1" },
                { key: "3", value: "← 1" },
                { key: "5", value: "← 2, 4" },
              ],
            },
          ],
        },
        {
          title: "Seed the queue with 5 and 6",
          body:
            "Every node with `outdegree == 0` is already safe, so it enters the queue: `[5, 6]`. From here we peel the graph backwards - whenever a node's last outgoing edge is removed, it becomes safe too.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            { kind: "frames", label: "queue (front first)", frames: [{ name: "5", args: "terminal", state: "active" }, { name: "6", args: "terminal" }] },
            { kind: "array", label: "safe", values: ["F", "F", "F", "F", "F", "F", "F"], pointers: [] },
          ],
        },
        {
          title: "Release the parents of 5: 1 − 1 = 0",
          body:
            "`queue.popleft()` removes 5 and `safe[5] = True`. Now walk `reverse[5] = [2, 4]`: both 2 and 4 point only at 5, so each loses its last outgoing edge.\n\nCompute the decrements: `outdegree[2]: 1 − 1 = 0` and `outdegree[4]: 1 − 1 = 0`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "array", label: "safe", values: ["F", "F", "F", "F", "F", "T", "F"], states: { 5: "found" } },
            { kind: "calc", label: "parent 2", left: "outdegree[2]", op: "−", right: "1", result: "0", verdict: "match", verdictText: "reached 0" },
            { kind: "calc", label: "parent 4", left: "outdegree[4]", op: "−", right: "1", result: "0", verdict: "match", verdictText: "reached 0" },
          ],
        },
        {
          title: "Enqueue 2 and 4",
          body:
            "Both counts hit zero, so both parents join the queue: `[6, 2, 4]`. They are safe - all of their edges lead to nodes already known safe.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            { kind: "frames", label: "queue (front first)", frames: [{ name: "6" }, { name: "2", args: "released", state: "active" }, { name: "4", args: "released", state: "active" }] },
            { kind: "hash", label: "outdegree", entries: [{ key: "2", value: "0", state: "found" }, { key: "4", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Pop 6 → safe; nobody points at 6",
          body:
            "`safe[6] = True`, and `reverse[6] = []` - no node has 6 as a neighbour, so this pop releases nothing. The queue is now `[2, 4]`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "array", label: "safe", values: ["F", "F", "F", "F", "F", "T", "T"], states: { 6: "found" } },
            { kind: "hash", label: "reverse", entries: [{ key: "6", value: "← (none)", state: "muted" }] },
            { kind: "frames", label: "queue (front first)", frames: [{ name: "2" }, { name: "4" }] },
          ],
        },
        {
          title: "Pop 2 → safe; 2 − 1 = 1 for 0 and 1",
          body:
            "`safe[2] = True`. Its parents are `reverse[2] = [0, 1]`, so decrement both: `outdegree[0]: 2 − 1 = 1` and `outdegree[1]: 2 − 1 = 1`.\n\nNeither reached zero - 0 and 1 each still have another edge left (towards each other, around the cycle).",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "array", label: "safe", values: ["F", "F", "T", "F", "F", "T", "T"], states: { 2: "found" } },
            { kind: "calc", label: "parent 0", left: "outdegree[0]", op: "−", right: "1", result: "1", verdict: "too-big", verdictText: "1 > 0 → not ready" },
            { kind: "calc", label: "parent 1", left: "outdegree[1]", op: "−", right: "1", result: "1", verdict: "too-big", verdictText: "1 > 0 → not ready" },
          ],
        },
        {
          title: "Pop 4 → safe; nothing follows",
          body:
            "`safe[4] = True`, and `reverse[4] = []` - no node points at 4, so the queue drains. Nodes 0, 1 and 3 were never released: each still has an outgoing edge stuck in the 0 → 1 → 3 → 0 cycle.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "array", label: "safe", values: ["F", "F", "T", "F", "T", "T", "T"], states: { 4: "found" } },
            { kind: "frames", label: "queue (front first)", frames: [] },
          ],
        },
        {
          title: "Queue empty: 0, 1, 3 remain",
          body:
            "The while loop ends because the queue is empty. A node is safe exactly when it was popped - 0, 1 and 3 still have `outdegree ≥ 1`, meaning their remaining edges stay inside the cycle.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "outdegree (final)", entries: [{ key: "0", value: "1", state: "muted" }, { key: "1", value: "1", state: "muted" }, { key: "3", value: "1", state: "muted" }] },
            { kind: "array", label: "safe", values: ["F", "F", "T", "F", "T", "T", "T"], states: { 0: "muted", 1: "muted", 3: "muted", 2: "found", 4: "found", 5: "found", 6: "found" } },
          ],
        },
        {
          title: "Return [2, 4, 5, 6]",
          body:
            "Filtering the safe flags gives `[2, 4, 5, 6]` - the same answer as the DFS, but found from the terminals backwards.\n\nEach edge is processed once when its target is popped, so the whole peel is O(V + E).",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "graph (final verdicts)",
              entries: [
                { key: "0", value: "→ 1, 2", state: "muted" },
                { key: "1", value: "→ 2, 3", state: "muted" },
                { key: "2", value: "→ 5", state: "found" },
                { key: "3", value: "→ 0", state: "muted" },
                { key: "4", value: "→ 5", state: "found" },
                { key: "5", value: "→ (terminal)", state: "found" },
                { key: "6", value: "→ (terminal)", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 4, 5, 6]", sub: "topological peel from the terminals" },
          ],
        },
      ],
    },
  ],
};
