import type { Lesson } from "../../lib/types";

export const minimumTimeToCollectAllApples: Lesson = {
  question: 1443,
  statement:
    "You are given an undirected tree with `n` nodes labeled `0` to `n - 1`, rooted at node `0`, plus a boolean list `hasApple` marking which nodes hold an apple. Starting at the root, return the minimum number of seconds needed to collect every apple, where walking one edge takes one second - every edge on the way to an apple is walked down and back.",
  example: {
    input:
      "n = 7, edges = [[0,1],[0,2],[1,4],[1,5],[2,3],[2,6]], hasApple = [false,false,true,false,true,true,false]",
    output: "8",
    explanation:
      "Apples sit at nodes 2, 4 and 5. The edges 0-1, 0-2, 1-4 and 1-5 must each be walked down and back: 4 edges × 2 seconds = 8.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "walk-each-apple-path",
      name: "Walk each apple's path",
      tagline: "Find every apple, walk up to the root, and remember which edges were used.",
      time: "O(n · h)",
      space: "O(n)",
      pseudocode: [
        "graph = adjacency lists of the undirected tree",
        "parent = [-1]*n; stack = [0]",
        "while stack:",
        "    node = stack.pop()",
        "    for nei in graph[node]:",
        "        if nei != parent[node]:",
        "            parent[nei] = node; stack.append(nei)",
        "needed = {}    # edges on some apple's path",
        "for node in range(n):",
        "    if has_apple[node]:",
        "        while parent[node] != -1:",
        "            needed.add((parent[node], node))",
        "            node = parent[node]",
        "return 2 * len(needed)",
      ],
      code: `def min_time(n, edges, has_apple):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    parent = [-1] * n
    stack = [0]
    while stack:
        node = stack.pop()
        for nei in graph[node]:
            if nei != parent[node]:
                parent[nei] = node
                stack.append(nei)
    needed = set()
    for node in range(n):
        if has_apple[node]:
            while parent[node] != -1:
                needed.add((parent[node], node))
                node = parent[node]
    return 2 * len(needed)`,
      steps: [
        {
          title: "Root the tree with a DFS",
          body:
            "The edges describe an undirected tree, but we think in terms of parents: from the root, every neighbor that is not that node's parent is a child.\n\nStart with `parent = [-1]*7` and a stack holding only node 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 0, to: 2, tone: "muted" },
                { from: 1, to: 4, tone: "muted" },
                { from: 1, to: 5, tone: "muted" },
                { from: 2, to: 3, tone: "muted" },
                { from: 2, to: 6, tone: "muted" },
              ],
              caption: "cells are node ids · small label: A = apple, · = none",
            },
            { kind: "hash", label: "parent[node]", entries: [], emptyHint: "every node starts at -1" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "apples", value: "3 (nodes 2, 4, 5)" },
                { name: "stack", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "parent[] is filled in",
          body:
            "Node 0 pops and pushes 1 and 2. Then 2 pushes 3 and 6, and 1 pushes 4 and 5. The check `nei != parent[node]` is what stops the walk from crawling back up the edge it came from.\n\nEvery node except the root now has exactly one parent.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 0, to: 2, tone: "muted" },
                { from: 1, to: 4, tone: "muted" },
                { from: 1, to: 5, tone: "muted" },
                { from: 2, to: 3, tone: "muted" },
                { from: 2, to: 6, tone: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "parent[node]",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "0" },
                { key: "3", value: "2" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "2" },
              ],
            },
            { kind: "hash", label: "needed edges", entries: [], emptyHint: "nothing marked yet" },
          ],
        },
        {
          title: "Node 2: walk 2 → 0",
          body:
            "The scan reaches node 2, the first apple. Look up `parent[2] = 0`: mark edge (0, 2) as needed and jump to node 0.\n\nNow `parent[0] = -1`, so the walk stops after one edge.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 2: "active", 0: "compare" },
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 0, to: 2, tone: "mint", label: "needed" },
                { from: 1, to: 4, tone: "muted" },
                { from: 1, to: 5, tone: "muted" },
                { from: 2, to: 3, tone: "muted" },
                { from: 2, to: 6, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "2", state: "active" },
                { name: "parent[2]", value: "0" },
                { name: "parent[0]", value: "-1 → stop" },
              ],
            },
            { kind: "hash", label: "needed edges", entries: [{ key: "(0,2)", value: "needed", state: "new" }] },
          ],
        },
        {
          title: "Node 4: walk 4 → 1 → 0",
          body:
            "`parent[4] = 1`, so edge (1, 4) is new. Then `parent[1] = 0`, so edge (0, 1) is new too, and the walk ends at the root.\n\nTwo more edges join the set.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 4: "active", 1: "compare", 0: "compare" },
              connectors: [
                { from: 0, to: 1, tone: "mint", label: "new" },
                { from: 0, to: 2, tone: "mint" },
                { from: 1, to: 4, tone: "mint", label: "new" },
                { from: 1, to: 5, tone: "muted" },
                { from: 2, to: 3, tone: "muted" },
                { from: 2, to: 6, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "4", state: "active" },
                { name: "parent[4]", value: "1" },
                { name: "parent[1]", value: "0" },
                { name: "parent[0]", value: "-1 → stop" },
              ],
            },
            {
              kind: "hash",
              label: "needed edges",
              entries: [
                { key: "(0,2)", value: "needed" },
                { key: "(1,4)", value: "needed", state: "new" },
                { key: "(0,1)", value: "needed", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Node 5: one new edge",
          body:
            "`parent[5] = 1`, so edge (1, 5) is added. Then 1 → 0 tries edge (0, 1) again - the set already holds it, so nothing changes.\n\nUsing a set instead of a counter is what makes duplicates harmless.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 5: "active", 1: "compare" },
              connectors: [
                { from: 0, to: 1, tone: "mint" },
                { from: 0, to: 2, tone: "mint" },
                { from: 1, to: 4, tone: "mint" },
                { from: 1, to: 5, tone: "mint", label: "new" },
                { from: 2, to: 3, tone: "muted" },
                { from: 2, to: 6, tone: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "needed edges",
              entries: [
                { key: "(0,2)", value: "needed" },
                { key: "(1,4)", value: "needed" },
                { key: "(0,1)", value: "already there", state: "found" },
                { key: "(1,5)", value: "needed", state: "new" },
              ],
            },
          ],
        },
        {
          title: "No apple at 0, 1, 3, 6",
          body:
            "The `if has_apple[node]` guard skips every node without an apple: leaves 3 and 6, but also internal nodes 0 and 1. Only 2, 4 and 5 launched a walk.\n\nSkipping is safe - an edge is needed only if some apple lies beyond it.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 0: "muted", 1: "muted", 3: "muted", 6: "muted", 2: "found", 4: "found", 5: "found" },
              connectors: [
                { from: 0, to: 1, tone: "mint" },
                { from: 0, to: 2, tone: "mint" },
                { from: 1, to: 4, tone: "mint" },
                { from: 1, to: 5, tone: "mint" },
                { from: 2, to: 3, tone: "muted" },
                { from: 2, to: 6, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "apples scanned", value: "2, 4, 5" },
                { name: "skipped", value: "0, 1, 3, 6" },
                { name: "needed edges", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: 2 × 4 = 8",
          body:
            "Four edges lie on an apple's path, and each one must be walked down and back up, so `2 × 4 = 8` seconds.\n\nThe set guarantees no edge is counted twice.",
          pseudoLine: 14,
          codeLine: 20,
          note: {
            kind: "tip",
            title: "Where the cost comes from",
            text: "Every edge that leads to an apple is crossed on the way in and again on the way out, so each one costs 2 seconds. The total is simply twice the number of edges in the minimal subtree that joins the root to all apples.",
          },
          visual: [
            { kind: "calc", label: "total time", left: "2", op: "×", right: "4", result: "8", verdict: "match", verdictText: "seconds" },
            { kind: "answer", label: "return", value: "8", sub: "4 needed edges × 2" },
          ],
        },
      ],
    },
    {
      id: "peel-leaves",
      name: "Peel leaves without apples",
      tagline: "Repeatedly remove apple-less leaves - whatever survives is exactly the tree you must walk.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "graph = adjacency lists of the undirected tree",
        "degree[i] = number of edges still attached to i",
        "leaves = non-root nodes with degree 1 and no apple",
        "peeled = 0",
        "while leaves:",
        "    node = leaves.pop()",
        "    degree[node] = 0; peeled += 1",
        "    for nei in graph[node]:",
        "        if degree[nei] > 0:",
        "            degree[nei] -= 1",
        "            if degree[nei] == 1 and not has_apple[nei]:",
        "                leaves.append(nei)",
        "return 2 * (n - 1 - peeled)",
      ],
      code: `def min_time(n, edges, has_apple):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    degree = [len(g) for g in graph]
    leaves = [i for i in range(1, n) if degree[i] == 1 and not has_apple[i]]
    peeled = 0
    while leaves:
        node = leaves.pop()
        degree[node] = 0
        peeled += 1
        for nei in graph[node]:
            if degree[nei] > 0:
                degree[nei] -= 1
                if degree[nei] == 1 and not has_apple[nei]:
                    leaves.append(nei)
    return 2 * (n - 1 - peeled)`,
      steps: [
        {
          title: "Every node starts with its degree",
          body:
            "An edge contributes 1 to each endpoint, so `degree = [2, 3, 3, 1, 1, 1, 1]`. A degree of 1 means a leaf.\n\nLeaves are the only nodes we may ever remove, and removing one simply deletes its single remaining edge.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 3: "active", 4: "active", 5: "active", 6: "active" },
              caption: "degree 1 nodes are highlighted",
            },
            { kind: "bars", label: "degree", values: [2, 3, 3, 1, 1, 1, 1], caption: "one bar per node 0..6" },
            { kind: "vars", items: [{ name: "edges", value: "n − 1 = 6" }, { name: "peeled", value: "0" }] },
          ],
        },
        {
          title: "Queue only apple-less leaves",
          body:
            "Four nodes have degree 1: 3, 4, 5 and 6. Nodes 4 and 5 hold apples, so removing them would throw away an apple - they stay.\n\nThe queue is `[3, 6]`; `pop()` will take 6 first.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 3: "active", 6: "active", 4: "found", 5: "found" },
              caption: "green = has an apple, so it cannot be peeled",
            },
            {
              kind: "array",
              label: "leaves",
              values: [3, 6],
              pointers: [{ name: "pop", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "has_apple[4]", value: "True → keep", state: "found" },
                { name: "has_apple[5]", value: "True → keep", state: "found" },
                { name: "peeled", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Pop 6 and drop its edge",
          body:
            "`leaves.pop()` returns 6. Its degree becomes 0, so node 6 is gone from the tree and `peeled` becomes 1.\n\nOnly its neighbor 2 can notice the change.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 6: "out", 2: "compare", 3: "active" },
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 0, to: 2, tone: "muted" },
                { from: 1, to: 4, tone: "muted" },
                { from: 1, to: 5, tone: "muted" },
                { from: 2, to: 3, tone: "muted" },
                { from: 2, to: 6, tone: "muted", label: "removed" },
              ],
            },
            { kind: "array", label: "leaves", values: [3], pointers: [{ name: "pop", index: 0, tone: "mint" }] },
            { kind: "vars", items: [{ name: "node", value: "6", state: "active" }, { name: "peeled", value: "1" }] },
          ],
        },
        {
          title: "degree[2]: 3 − 1 = 2",
          body:
            "Edge 6-2 disappeared, so node 2 loses one degree: `3 − 1 = 2`.\n\nA degree of 2 means 2 is not a leaf - nothing is queued.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "bars", label: "degree", values: [2, 3, 2, 1, 1, 1, 0], states: { 2: "active", 6: "out" } },
            { kind: "calc", label: "degree[2]", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "degree[2]", value: "2 → not a leaf", state: "muted" },
                { name: "leaves", value: "[3]" },
              ],
            },
          ],
        },
        {
          title: "Pop 3: degree[2] 2 − 1 = 1",
          body:
            "Popping 3 drops edge 3-2, so node 2 loses one more degree: `2 − 1 = 1`.\n\nA degree of 1 makes 2 a leaf - the next step decides whether it may be peeled.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "bars", label: "degree", values: [2, 3, 1, 0, 1, 1, 0], states: { 2: "active", 3: "out", 6: "out" } },
            { kind: "calc", label: "degree[2]", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "leaves", value: "[]" },
                { name: "peeled", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Leaf 2 has an apple → keep it",
          body:
            "The queue test is `degree[2] == 1 and not has_apple[2]`. The first half is true, but `has_apple[2]` is True, so 2 is not queued.\n\nAn apple node is never peeled - it is exactly what the walk must reach. The 4 remaining edges are all that matter now.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 2: "found", 4: "found", 5: "found", 3: "out", 6: "out" },
              caption: "apples 2, 4, 5 all survive the peeling",
            },
            {
              kind: "vars",
              items: [
                { name: "leaves", value: "[]" },
                { name: "has_apple[2]", value: "True → no push", state: "found" },
                { name: "remaining edges", value: "6 − 2 = 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: 2 × 4 = 8",
          body:
            "Peeling removed exactly the branches with no apple. What remains is the minimal subtree joining the root to nodes 2, 4 and 5: four edges.\n\nEach must be walked twice, so `2 × 4 = 8`.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 0: "found", 1: "found", 2: "found", 4: "found", 5: "found", 3: "out", 6: "out" },
              connectors: [
                { from: 0, to: 1, tone: "mint" },
                { from: 0, to: 2, tone: "mint" },
                { from: 1, to: 4, tone: "mint" },
                { from: 1, to: 5, tone: "mint" },
                { from: 2, to: 3, tone: "muted" },
                { from: 2, to: 6, tone: "muted" },
              ],
            },
            { kind: "calc", label: "total time", left: "2", op: "×", right: "4", result: "8", verdict: "match", verdictText: "seconds" },
            { kind: "answer", label: "return", value: "8", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "post-order-dfs",
      name: "Post-order DFS",
      tagline: "One pass from the leaves up: a subtree reports its cost and whether it contains any apple.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "graph = adjacency lists of the undirected tree",
        "def dfs(node, parent):",
        "    cost, found = 0, has_apple[node]",
        "    for nei in graph[node]:",
        "        if nei == parent: continue",
        "        child_cost, child_found = dfs(nei, node)",
        "        if child_found:",
        "            cost += child_cost + 2    # down and back",
        "            found = True",
        "    return cost, found",
        "return dfs(0, -1)[0]",
      ],
      code: `def min_time(n, edges, has_apple):
    graph = [[] for _ in range(n)]
    for u, v in edges:
        graph[u].append(v)
        graph[v].append(u)
    def dfs(node, parent):
        cost, found = 0, has_apple[node]
        for nei in graph[node]:
            if nei == parent:
                continue
            child_cost, child_found = dfs(nei, node)
            if child_found:
                cost += child_cost + 2
                found = True
        return cost, found
    return dfs(0, -1)[0]`,
      steps: [
        {
          title: "dfs(0) starts",
          body:
            "Each call returns two numbers: the seconds spent inside its subtree, and whether that subtree contains at least one apple.\n\nRoot 0 is called with `parent = -1`, so no neighbor is mistaken for an ancestor.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "node=0 · parent=-1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "cost", value: "0" }, { name: "found", value: "False" }] },
          ],
        },
        {
          title: "Descend to child 1",
          body:
            "Node 0's first neighbor is 1, which is not the parent, so `dfs(1, 0)` is called. The root's frame now waits for the result.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=1 · parent=0", state: "active" },
                { name: "dfs", args: "node=0 · parent=-1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Descend to 4: a leaf with an apple",
          body:
            "From 1, the first non-parent neighbor is 4. Node 4 has no children, so its loop is empty and it returns `(0, True)` - `found` was seeded by `has_apple[4]`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 0: "visited", 1: "visited", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=4 · parent=1", state: "returning" },
                { name: "dfs", args: "node=1 · parent=0", state: "waiting" },
                { name: "dfs", args: "node=0 · parent=-1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "cost", value: "0" }, { name: "found", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Back in dfs(1): add 0 + 2",
          body:
            "Child 4 reported `found = True`, so edge 1-4 must be walked down and back: `cost = 0 + (0 + 2) = 2`.\n\nThe `+2` is the round trip over that single edge.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 4: "found", 1: "active" },
              connectors: [{ from: 1, to: 4, tone: "mint", label: "×2" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=1 · parent=0", state: "active" },
                { name: "dfs", args: "node=0 · parent=-1", state: "waiting" },
              ],
            },
            { kind: "calc", label: "cost += child_cost + 2", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "Child 5: 2 + 2 = 4",
          body:
            "`dfs(5, 1)` also returns `(0, True)`, so another round trip is added: `2 + 2 = 4`. Node 1 can now return `(4, True)` upward.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 4: "found", 5: "found", 1: "active" },
              connectors: [
                { from: 1, to: 4, tone: "mint" },
                { from: 1, to: 5, tone: "mint", label: "×2" },
              ],
            },
            { kind: "calc", label: "cost += child_cost + 2", left: "2", op: "+", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "dfs(1) returns", value: "(4, True)", state: "found" }] },
          ],
        },
        {
          title: "Node 2: no apple below, but 2 has one",
          body:
            "`dfs(2, 0)` visits 3 and 6. Both return `(0, False)`, so no cost is added for them.\n\nHowever `has_apple[2] = True` seeded `found = True`, so 2 returns `(0, True)` - its parent still needs to walk the edge 0-2.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 2: "active", 3: "out", 6: "out", 1: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "node=2 · parent=0", state: "active" },
                { name: "dfs", args: "node=0 · parent=-1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "cost", value: "0" }, { name: "found", value: "True (apple at 2)", state: "found" }] },
          ],
        },
        {
          title: "Root: child 1 adds 4 + 2",
          body:
            "Back in `dfs(0)`: child 1 returned `(4, True)`, so `cost = 0 + 4 + 2 = 6`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 0: "active", 1: "found" },
              connectors: [{ from: 0, to: 1, tone: "mint", label: "×2" }],
            },
            { kind: "calc", label: "cost += child_cost + 2", left: "4", op: "+", right: "2", result: "6" },
          ],
        },
        {
          title: "Root: child 2 adds 0 + 2",
          body:
            "Child 2 returned `(0, True)`: zero seconds inside, but an apple exists, so edge 0-2 is still walked twice: `6 + 0 + 2 = 8`.\n\nEvery edge of the minimal apple subtree was counted exactly once - and doubled.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree",
              values: [0, 1, 2, 3, 4, 5, 6],
              indexLabels: ["·", "·", "A", "·", "A", "A", "·"],
              states: { 0: "active", 1: "found", 2: "found", 4: "found", 5: "found" },
              connectors: [
                { from: 0, to: 1, tone: "mint" },
                { from: 0, to: 2, tone: "mint", label: "×2" },
                { from: 1, to: 4, tone: "mint" },
                { from: 1, to: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "cost += child_cost + 2", left: "6", op: "+", right: "2", result: "8" },
          ],
        },
        {
          title: "Return 8",
          body:
            "The root's cost is the whole answer: `8` seconds. Each node was visited once and each edge considered once, so this is `O(n)` - the optimal single pass.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return dfs(0, -1)[0]", value: "8", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
