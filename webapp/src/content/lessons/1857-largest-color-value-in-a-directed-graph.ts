import type { Lesson } from "../../lib/types";

export const largestColorValueInADirectedGraph: Lesson = {
  question: 1857,
  statement:
    "You are given a directed graph of `n` colored nodes: `colors[i]` is the lowercase letter of node `i`, and `edges[j] = [u, v]` is an edge from `u` to `v`. The color value of a path is the largest number of times a single color appears along it. Return the largest color value over all valid paths, or `-1` if the graph contains a cycle.",
  example: {
    input: 'colors = "abaca", edges = [[0,1],[0,2],[2,3],[3,4]]',
    output: "3",
    explanation:
      "The path 0 → 2 → 3 → 4 visits a, a, c, a - the color a appears 3 times.",
  },
  tags: ["Graph", "Topological Sort", "Dynamic Programming"],
  approaches: [
    {
      id: "enumerate-paths",
      name: "Enumerate every path",
      tagline: "Walk every path from every start, count its colors, and keep the best - detecting cycles on the way.",
      time: "Exponential",
      space: "O(n)",
      pseudocode: [
        "adj = neighbours of every node",
        "best = 0",
        "for start in every node:",
        "    walk(start, counts = {}, path = {})",
        "walk(u, counts, path):",
        "    if u is already on path: cycle → -1",
        "    path.add(u); counts[color[u]] += 1",
        "    best = max(best, max(counts))",
        "    for v in adj[u]: walk(v, counts, path)",
        "    counts[color[u]] -= 1; path.remove(u)",
        "return best",
      ],
      code: `def largest_path_value(colors, edges):
    adj = [[] for _ in colors]
    for u, v in edges:
        adj[u].append(v)
    best, cyc = 0, False

    def walk(u, counts, path):
        nonlocal best, cyc
        if u in path:
            cyc = True
            return
        path.add(u)
        counts[ord(colors[u]) - 97] += 1
        best = max(best, max(counts))
        for v in adj[u]:
            walk(v, counts, path)
        counts[ord(colors[u]) - 97] -= 1
        path.remove(u)

    for start in range(len(colors)):
        walk(start, [0] * 26, set())
    return -1 if cyc else best`,
      steps: [
        {
          title: "Build the graph",
          body:
            "The edges are 0 → 1, 0 → 2, 2 → 3 and 3 → 4, so node 0 is the only source. Node i is colored `colors[i]`: a, b, a, c, a.\n\nA path may start at any node, so the plan is to walk every path and count colors as we go.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              caption: "colors[i] = color of node i",
            },
            {
              kind: "vars",
              items: [
                { name: "edges", value: "0→1 · 0→2 · 2→3 · 3→4" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Start the walk at 0",
          body:
            "The outer loop calls `walk(0, counts, path)` with empty counts and an empty path. Every start node gets the same treatment, one after another.\n\nInside the walk nothing is counted yet - first we check that 0 is not already on the path.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [],
              emptyHint: "no colors counted yet",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Count a at node 0",
          body:
            "Node 0 is not on the path, so add it and increment its color count: `counts[a] = 1`.\n\nThe path set is now `{0}` - it is what the cycle check looks at before every entry.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 0: "visited" },
              pointers: [{ name: "u", index: 0 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "a", value: "1", state: "new" }],
            },
            { kind: "vars", items: [{ name: "path", value: "{0}" }] },
          ],
        },
        {
          title: "best becomes 1",
          body:
            "The largest count on the path is 1, so `best = max(0, 1) = 1`.\n\nThis is the first candidate answer: a single node is a valid path.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "a", value: "1", state: "found" }],
            },
            {
              kind: "vars",
              items: [{ name: "best", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "Follow 0 → 1, count b",
          body:
            "The first neighbour of 0 is 1. Entering it adds color b: counts become a:1, b:1. The best is still 1.\n\nNode 1 has no out-edges, so the walk returns and removes both b and node 1 from the path.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "u", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "walk", tone: "accent" }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Next branch 0 → 2: a becomes 2",
          body:
            "After backtracking out of 1, the walk takes the second neighbour of 0: node 2, which is also colored a. Counts: a:2.\n\nNow a appears twice on one path, so the best is about to grow.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 0: "visited", 1: "out", 2: "active" },
              pointers: [{ name: "u", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "walk", tone: "accent" }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "a", value: "2", state: "new" }],
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "best becomes 2",
          body:
            "The largest count is now 2, so `best = max(1, 2) = 2`.\n\nNo path found so far has two of any color except this one.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "a", value: "2", state: "found" }],
            },
            {
              kind: "vars",
              items: [{ name: "best", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "Deeper: 2 → 3 → 4",
          body:
            "Entering 3 adds c (a:2, c:1), then entering 4 adds a third a: counts a:3, c:1 and `best = 3`.\n\nThat is the path 0 → 2 → 3 → 4. Whenever the walk goes deeper it keeps one shared counts array, undoing each color when it returns.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 0: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "u", index: 4 }],
              connectors: [
                { from: 2, to: 3, tone: "muted" },
                { from: 3, to: 4, label: "walk", tone: "accent" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "c", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "best", value: "3", state: "found" }],
            },
          ],
        },
        {
          title: "The other starts cannot beat 3",
          body:
            "The outer loop still tries starts 1, 2, 3 and 4. Starting at 1 gives b:1; at 2 the path 2 → 3 → 4 gives a:2, c:1; at 3 the path 3 → 4 gives c:1, a:1.\n\nAll of them top out at 2, so `best` stays 3. This is the exponential part: every path is visited separately.",
          pseudoLine: 3,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3" },
                { name: "paths tried", value: "one per path" },
              ],
            },
          ],
        },
        {
          title: "No cycle → return 3",
          body:
            "No path ever repeated a node, so `cyc` stays false and the function returns `best = 3`.\n\nIf an edge closed a loop, `u in path` would have fired and the answer would be -1 instead.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "path 0 → 2 → 3 → 4 has three a's",
            },
          ],
        },
      ],
    },
    {
      id: "topological-dp",
      name: "Topological sort + DP",
      tagline: "Process nodes in dependency order and keep, for every node, the best count of each color ending there.",
      time: "O((n + m) · 26)",
      space: "O(n · 26 + m)",
      pseudocode: [
        "build adj and indegree",
        "dp[u][c] = 0 for all u, c",
        "q = all nodes with indegree 0",
        "while q:",
        "    u = pop(q); seen += 1",
        "    c = color of u",
        "    dp[u][c] += 1",
        "    best = max(best, dp[u][c])",
        "    for v in adj[u]:",
        "        dp[v][k] = max(dp[v][k], dp[u][k]) for all k",
        "        indegree[v] -= 1; if 0: push v",
        "return best if seen == n else -1",
      ],
      code: `from collections import deque

def largest_path_value(colors, edges):
    adj = [[] for _ in colors]
    indegree = [0] * len(colors)
    for u, v in edges:
        adj[u].append(v)
        indegree[v] += 1
    dp = [[0] * 26 for _ in colors]
    q = deque(u for u in range(len(colors)) if indegree[u] == 0)
    seen, best = 0, 0
    while q:
        u = q.popleft()
        seen += 1
        c = ord(colors[u]) - 97
        dp[u][c] += 1
        best = max(best, dp[u][c])
        for v in adj[u]:
            dp[v] = [max(a, b) for a, b in zip(dp[v], dp[u])]
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)
    return best if seen == len(colors) else -1`,
      steps: [
        {
          title: "Build the graph",
          body:
            "From the edges we get an adjacency list and an in-degree per node: 0 has none, while 1, 2, 3 and 4 each have exactly one incoming edge.\n\nOnly in-degree-0 nodes can start a path - here that is just node 0.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
            },
            {
              kind: "hash",
              label: "indegree",
              entries: [
                { key: "0", value: "0", state: "active" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Queue the sources",
          body:
            "`dp[u][c]` will store the best count of color c on any path ending at u - all zeros for now. The queue starts with every in-degree-0 node: `[0]`.\n\n`seen` counts processed nodes and `best` holds the answer so far.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              caption: "rows = nodes 0-4 · columns = colors a, b, c",
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "[0]" },
                { name: "seen", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Enter 0: count a",
          body:
            "Pop `0`. Its color is a, so `dp[0][a]` becomes 1: the path ending at 0 can contain one a.\n\nThat is also the new best - it is the only path seen so far.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 0: "active" },
              pointers: [{ name: "u", index: 0 }],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,0": "found" },
              caption: "columns: a, b, c",
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "a" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Push 1 and 2",
          body:
            "For each out-edge `0 → v`, copy 0's whole dp row into v, taking the max per color. Then decrease v's in-degree. Both 1 and 2 drop to 0, so both enter the queue.\n\n`dp[1] = dp[2] = [1, 0, 0]` - any path through 0 already carries one a.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 0: "visited" },
              connectors: [
                { from: 0, to: 1, tone: "accent" },
                { from: 0, to: 2, tone: "accent" },
              ],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0],
                [1, 0, 0],
                [1, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "1,0": "visited", "2,0": "visited" },
              caption: "columns: a, b, c",
            },
            { kind: "vars", items: [{ name: "q", value: "[1, 2]" }] },
          ],
        },
        {
          title: "Enter 1: count b",
          body:
            "Pop `1`, color b: `dp[1][b]` becomes 1, so its row is `[1, 1, 0]`. `best` stays 1 - no color appears twice yet.\n\nNode 1 has no out-edges, so nothing is pushed.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 1: "active" },
              pointers: [{ name: "u", index: 1 }],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0],
                [1, 1, 0],
                [1, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "1,1": "found" },
              caption: "columns: a, b, c",
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "[2]" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Enter 2: second a",
          body:
            "Pop `2`. It inherited a = 1 from node 0, and its own color is also a, so `dp[2][a]` becomes 2.\n\n`best` rises to 2: the path 0 → 2 is the first with two a's.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 2: "active" },
              pointers: [{ name: "u", index: 2 }],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0],
                [1, 1, 0],
                [2, 0, 0],
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "2,0": "found" },
              caption: "columns: a, b, c",
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "[]" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Push 3",
          body:
            "Copy 2's row into 3: `dp[3] = [2, 0, 0]`. Node 3's in-degree falls from 1 to 0, so it joins the queue.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 2: "visited" },
              connectors: [{ from: 2, to: 3, tone: "accent" }],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0],
                [1, 1, 0],
                [2, 0, 0],
                [2, 0, 0],
                [0, 0, 0],
              ],
              states: { "3,0": "visited" },
              caption: "columns: a, b, c",
            },
            { kind: "vars", items: [{ name: "q", value: "[3]" }] },
          ],
        },
        {
          title: "Enter 3: count c",
          body:
            "Pop `3`. Its color is c, so `dp[3][c]` becomes 1 and the row is `[2, 0, 1]`. `best` stays 2.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 3: "active" },
              pointers: [{ name: "u", index: 3 }],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0],
                [1, 1, 0],
                [2, 0, 0],
                [2, 0, 1],
                [0, 0, 0],
              ],
              states: { "3,2": "found" },
              caption: "columns: a, b, c",
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "[]" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Push 4",
          body:
            "Copy 3's row into 4: `dp[4] = [2, 0, 1]`. In-degree of 4 hits 0, so the queue becomes `[4]`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 3: "visited" },
              connectors: [{ from: 3, to: 4, tone: "accent" }],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0],
                [1, 1, 0],
                [2, 0, 0],
                [2, 0, 1],
                [2, 0, 1],
              ],
              states: { "4,0": "visited", "4,2": "visited" },
              caption: "columns: a, b, c",
            },
            { kind: "vars", items: [{ name: "q", value: "[4]" }] },
          ],
        },
        {
          title: "Enter 4: a becomes 3",
          body:
            "Pop `4`, color a: `dp[4][a]` goes 2 → 3. Its row is `[3, 0, 1]` and `best = 3`.\n\nThat matches the path 0 → 2 → 3 → 4: a, a, c, a.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "colors",
              values: ["a", "b", "a", "c", "a"],
              states: { 4: "active" },
              pointers: [{ name: "u", index: 4 }],
            },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [1, 0, 0],
                [1, 1, 0],
                [2, 0, 0],
                [2, 0, 1],
                [3, 0, 1],
              ],
              states: { "4,0": "found" },
              caption: "columns: a, b, c",
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "[]" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Queue empty → answer",
          body:
            "All 5 nodes were processed (`seen == n`), so there is no cycle and we return `best = 3`.\n\nIf some node had never reached in-degree 0 - a cycle - `seen` would be smaller than n and the answer would be -1.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "final dp",
              rows: [
                [1, 0, 0],
                [1, 1, 0],
                [2, 0, 0],
                [2, 0, 1],
                [3, 0, 1],
              ],
              caption: "best cell is dp[4][a] = 3",
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O((n + m) · 26) time",
            },
          ],
        },
      ],
    },
  ],
};
