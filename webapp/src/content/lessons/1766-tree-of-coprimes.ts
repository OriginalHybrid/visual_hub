import type { Lesson } from "../../lib/types";

export const treeOfCoprimes: Lesson = {
  question: 1766,
  statement:
    "Given a tree on `n` nodes rooted at node `0`, `nums[i]` is the value of node `i` and `edges` lists its `n − 1` undirected edges. For every node, return the index of its closest ancestor whose value is coprime with its own value (`gcd == 1`), or `-1` if no such ancestor exists.",
  example: {
    input: "nums = [2,3,3,2], edges = [[0,1],[1,2],[1,3]]",
    output: "[-1,0,0,1]",
    explanation:
      "Node 1 is coprime with 0 (gcd(3,2)=1). Node 2 is not coprime with 1 (gcd(3,3)=3) but is with 0. Node 3 is coprime with 1, its nearest ancestor.",
  },
  tags: ["Array", "Math", "Tree", "Depth-First Search", "Number Theory"],
  approaches: [
    {
      id: "walk-up",
      name: "Walk up to the root",
      tagline: "For each node, climb its ancestor chain and stop at the first coprime value.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "build adjacency; root the tree at 0",
        "parent[v] = u for every child v",
        "ans = [-1] * n",
        "for each node u:",
        "    a = parent[u]",
        "    while a != -1 and gcd(nums[u], nums[a]) != 1:",
        "        a = parent[a]                 # climb",
        "    ans[u] = a                        # coprime ancestor or -1",
        "return ans",
      ],
      code: `from math import gcd

def get_coprimes(nums, edges):
    n = len(nums)
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    parent, order = [-1] * n, [0]
    for u in order:
        for v in adj[u]:
            if v != parent[u]:
                parent[v] = u
                order.append(v)
    ans = [-1] * n
    for u in range(n):
        a = parent[u]
        while a != -1 and gcd(nums[u], nums[a]) != 1:
            a = parent[a]
        ans[u] = a
    return ans`,
      steps: [
        {
          title: "Root the tree at 0",
          body:
            "The edges are undirected, so first turn them into an adjacency list. Node 0 reaches 1; node 1 reaches 0, 2 and 3.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 1, to: 2, tone: "muted" },
                { from: 1, to: 3, tone: "muted" },
              ],
              caption: "cell index = node id · arcs = tree edges",
            },
            {
              kind: "hash",
              label: "adjacency",
              entries: [
                { key: "0", value: "[1]" },
                { key: "1", value: "[0, 2, 3]" },
                { key: "2", value: "[1]" },
                { key: "3", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "Closest ancestors come first",
          body:
            "A traversal from the root fills `parent` so every node points one step closer to 0. Walking `parent` repeatedly therefore visits ancestors from nearest to farthest - exactly the order we need.",
          pseudoLine: 2,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 0: "visited", 1: "active" },
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 1, to: 2, tone: "muted" },
                { from: 1, to: 3, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "parent[0]", value: "-1" },
                { name: "parent[1]", value: "0" },
                { name: "parent[2]", value: "1" },
                { name: "parent[3]", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Node 0 has no ancestor",
          body:
            "For `u = 0`, `a = parent[0] = -1`. The while condition `a != -1` is already false, so line 20 writes -1.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 0: "active" },
              pointers: [{ name: "u", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "-1" },
                { name: "ans[0]", value: "-1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Node 1: gcd(3, 2)",
          body:
            "`u = 1` has value 3, and `a = parent[1] = 0` has value 2. First compute the gcd: gcd(3, 2) = 1.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "u", index: 1 }, { name: "a", index: 0, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "ancestors", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "gcd",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "coprime → stop climbing",
            },
          ],
        },
        {
          title: "ans[1] = 0",
          body:
            "The condition `gcd(...) != 1` is false, so the loop exits immediately and `ans[1] = a = 0`.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "0" },
                { name: "ans[1]", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Node 2: gcd(3, 3) = 3",
          body:
            "`u = 2` has value 3, and its nearest ancestor `a = 1` also has value 3. gcd(3, 3) = 3, which is not 1 - node 1 is not coprime, so we cannot stop here.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "u", index: 2 }, { name: "a", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "gcd",
              right: "3",
              result: "3",
              verdict: "too-big",
              verdictText: "gcd must be 1 → not coprime",
            },
          ],
        },
        {
          title: "Climb: a = parent[1] = 0",
          body:
            "Line 19 moves one level up: `a = parent[1] = 0`, whose value is 2. The loop runs again with the next ancestor.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 0: "active", 1: "muted", 2: "active" },
              pointers: [{ name: "u", index: 2 }, { name: "a", index: 0, tone: "mint" }],
              connectors: [{ from: 1, to: 0, label: "climb", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "0" },
                { name: "nums[a]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "gcd(3, 2) = 1 → ans[2] = 0",
          body:
            "Now gcd(3, 2) = 1: node 0 is coprime. The while condition is false, the loop exits and `ans[2] = 0`.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 0: "found", 1: "muted", 2: "found" },
              pointers: [{ name: "u", index: 2 }, { name: "a", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "gcd",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "coprime → ans[2] = 0",
            },
          ],
        },
        {
          title: "Node 3: gcd(2, 3) = 1 → ans[3] = 1",
          body:
            "`u = 3` has value 2, and `a = parent[3] = 1` has value 3. gcd(2, 3) = 1 right away, so `ans[3] = 1`.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 1: "found", 3: "found" },
              pointers: [{ name: "u", index: 3 }, { name: "a", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "gcd",
              right: "3",
              result: "1",
              verdict: "match",
              verdictText: "coprime → ans[3] = 1",
            },
          ],
        },
        {
          title: "Return [-1, 0, 0, 1]",
          body:
            "Every node climbed its own ancestor chain, so all answers are filled in. On a long path-shaped tree each node walks O(n) ancestors, which makes the brute force O(n²).",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "ans",
              values: [-1, 0, 0, 1],
              indexLabels: [0, 1, 2, 3],
              caption: "one answer per node",
            },
            {
              kind: "answer",
              label: "return",
              value: "[-1, 0, 0, 1]",
              sub: "O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "value-stacks",
      name: "Value stacks on the DFS path",
      tagline: "Keep one stack of (node, depth) per value; the deepest coprime entry wins.",
      time: "O(50 · n) = O(n)",
      space: "O(n)",
      pseudocode: [
        "build adjacency",
        "ans = [-1] * n",
        "path = {}                    # value -> stack of (node, depth)",
        "dfs(u, parent, depth):",
        "    for each value x with a non-empty stack in path:",
        "        if gcd(nums[u], x) == 1:",
        "            top = path[x][-1]      # deepest ancestor with value x",
        "            if top.depth > best: ans[u] = top.node",
        "    push (u, depth) onto path[nums[u]]",
        "    for each neighbour v != parent:",
        "        dfs(v, u, depth + 1)",
        "    pop u from path[nums[u]]    # backtrack",
        "return ans",
      ],
      code: `from math import gcd
def get_coprimes(nums, edges):
    adj = [[] for _ in nums]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    ans = [-1] * len(nums)
    path = {}                    # value -> stack of (node, depth)
    def dfs(u, parent, depth):
        best = -1
        for x, st in path.items():
            if st and gcd(nums[u], x) == 1 and st[-1][1] > best:
                best, ans[u] = st[-1][1], st[-1][0]
        path.setdefault(nums[u], []).append((u, depth))
        for v in adj[u]:
            if v != parent:
                dfs(v, u, depth + 1)
        path[nums[u]].pop()
    dfs(0, -1, 0)
    return ans`,
      steps: [
        {
          title: "dfs(0): path is empty",
          body:
            "`path` maps each value to the stack of ancestors carrying it on the current root→node path. At the root nothing is on the path, so there is no candidate and `ans[0]` stays -1.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0)", args: "parent = -1 · depth = 0", state: "active" }],
            },
            { kind: "hash", label: "path", entries: [], emptyHint: "no ancestors yet" },
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 0: "active" },
              caption: "cell index = node id",
            },
          ],
        },
        {
          title: "Push node 0 onto path[2]",
          body:
            "Before exploring children, the current node joins the path: `path[2] = [(0, 0)]` - node 0 at depth 0. It stays there until the whole subtree is finished.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0)", args: "parent = -1 · depth = 0", state: "active" }],
            },
            { kind: "hash", label: "path", entries: [{ key: "2", value: "(node 0, depth 0)", state: "new" }] },
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 0: "visited" },
            },
          ],
        },
        {
          title: "dfs(1): gcd(3, 2) = 1",
          body:
            "Node 1 has value 3. The only value on the path is 2, and gcd(3, 2) = 1 - so node 0 is a coprime candidate at depth 0.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "parent = 0 · depth = 1", state: "active" },
                { name: "dfs(0)", args: "waiting for child 1", state: "waiting" },
              ],
            },
            { kind: "hash", label: "path", entries: [{ key: "2", value: "(node 0, depth 0)" }] },
            { kind: "calc", left: "3", op: "gcd", right: "2", result: "1", verdict: "match", verdictText: "coprime" },
          ],
        },
        {
          title: "Deepest coprime wins → ans[1] = 0",
          body:
            "`best` starts at -1 and the top of `path[2]` has depth 0 > -1, so `ans[1] = 0`. If another coprime value sat deeper on the path, it would replace this one.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "parent = 0 · depth = 1", state: "active" },
                { name: "dfs(0)", args: "waiting for child 1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0", state: "new" },
                { name: "ans[1]", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Push node 1: path[3] = [(1, 1)]",
          body:
            "Node 1 enters the path at depth 1. Now two values have stacks - the path knows every ancestor value together with how deep it sits.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "parent = 0 · depth = 1", state: "active" },
                { name: "dfs(0)", args: "waiting for child 1", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "path",
              entries: [
                { key: "2", value: "(node 0, depth 0)" },
                { key: "3", value: "(node 1, depth 1)", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 0: "visited", 1: "visited" },
            },
          ],
        },
        {
          title: "dfs(2): gcd(3, 2) = 1",
          body:
            "Node 2 has value 3. The path holds values 2 and 3. Against 2: gcd(3, 2) = 1, a candidate at depth 0 - so `ans[2] = 0` for now.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "parent = 1 · depth = 2", state: "active" },
                { name: "dfs(1)", args: "waiting for child 2", state: "waiting" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "path",
              entries: [
                { key: "2", value: "(node 0, depth 0)", state: "active" },
                { key: "3", value: "(node 1, depth 1)" },
              ],
            },
            { kind: "calc", left: "3", op: "gcd", right: "2", result: "1", verdict: "match", verdictText: "coprime" },
          ],
        },
        {
          title: "gcd(3, 3) = 3 → node 1 is skipped",
          body:
            "The next value is 3, from node 1 at depth 1. It is deeper, but gcd(3, 3) = 3 is not coprime, so it cannot replace the candidate.\n\nDepth only matters among coprime values.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "path",
              entries: [
                { key: "2", value: "(node 0, depth 0)" },
                { key: "3", value: "(node 1, depth 1)", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "gcd",
              right: "3",
              result: "3",
              verdict: "too-big",
              verdictText: "not coprime · skip node 1",
            },
            { kind: "vars", items: [{ name: "ans[2]", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Push node 2, then backtrack",
          body:
            "Node 2 is pushed at depth 2, but it has no children - the call returns and immediately pops: `path[3]` is back to `[(1, 1)]`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "no children · returning", state: "returning" },
                { name: "dfs(1)", args: "resumes after child 2", state: "active" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "path after pop",
              entries: [
                { key: "2", value: "(node 0, depth 0)" },
                { key: "3", value: "(node 1, depth 1)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "dfs(3): gcd(2, 2) = 2 → skip",
          body:
            "Node 3 has value 2. Against the path, value 2 comes from node 0: gcd(2, 2) = 2, so node 0 is not coprime.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "parent = 1 · depth = 2", state: "active" },
                { name: "dfs(1)", args: "waiting for child 3", state: "waiting" },
                { name: "dfs(0)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "path",
              entries: [
                { key: "2", value: "(node 0, depth 0)", state: "active" },
                { key: "3", value: "(node 1, depth 1)" },
              ],
            },
            { kind: "calc", left: "2", op: "gcd", right: "2", result: "2", verdict: "too-big", verdictText: "not coprime" },
          ],
        },
        {
          title: "gcd(2, 3) = 1",
          body:
            "Against value 3 at depth 1: gcd(2, 3) = 1 - a coprime ancestor, and deeper than node 0.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "path",
              entries: [
                { key: "2", value: "(node 0, depth 0)" },
                { key: "3", value: "(node 1, depth 1)", state: "active" },
              ],
            },
            { kind: "calc", left: "2", op: "gcd", right: "3", result: "1", verdict: "match", verdictText: "coprime" },
          ],
        },
        {
          title: "ans[3] = 1",
          body:
            "`best` was -1 and this candidate sits at depth 1, so it wins: `ans[3] = 1`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "new" },
                { name: "ans[3]", value: "1", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 3, 2],
              states: { 1: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Backtrack to the root → return ans",
          body:
            "Each frame pops its value on the way out, so the path empties as the recursion unwinds. The result is `[-1, 0, 0, 1]`.\n\nEvery node scans at most the 50 possible values (nums[i] ≤ 50), so the total is O(50 · n) = O(n).",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0)", args: "all children done", state: "returning" }],
            },
            { kind: "hash", label: "path", entries: [], emptyHint: "fully unwound" },
            {
              kind: "answer",
              label: "return",
              value: "[-1, 0, 0, 1]",
              sub: "O(50 · n) = O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
