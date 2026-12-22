import type { Lesson } from "../../lib/types";

export const amountOfTimeForBinaryTreeToBeInfected: Lesson = {
  question: 2385,
  statement:
    "You are given the `root` of a binary tree and the value `start` of the node that is infected at minute 0. Every minute the infection spreads from each infected node to its neighbours - children and parent. Return the number of minutes until every node is infected.",
  example: {
    input: "root = [1, 5, 3, null, 4, 10, 6, 9, 2], start = 3",
    output: "4",
    explanation:
      "From 3 the infection reaches 1, 10 and 6 in minute 1, then 5 in minute 2, 4 in minute 3, and finally 9 and 2 in minute 4.",
  },
  tags: ["Hash Table", "Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "parent-map-bfs",
      name: "Parent map + BFS",
      tagline: "The tree only points down, so record parent edges too and let BFS radiate from start one minute per level.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "graph = {}",
        "def link(node, parent):",
        "    graph[node] = [parent] + children",
        "    link(node.left, node); link(node.right, node)",
        "link(root, None)",
        "dist, queue = {start: 0}, deque([start])",
        "while queue:",
        "    node = queue.popleft()",
        "    for nei in graph[node]:",
        "        if nei not in dist:",
        "            dist[nei] = dist[node] + 1",
        "            queue.append(nei)",
        "return max(dist.values())",
      ],
      code: `from collections import deque

def amount_of_time(root, start):
    graph = {}

    def link(node, parent):
        if not node:
            return
        graph[node.val] = []
        if parent:
            graph[node.val].append(parent.val)
            graph[parent.val].append(node.val)
        link(node.left, node)
        link(node.right, node)

    link(root, None)
    dist = {start: 0}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for nei in graph[node]:
            if nei not in dist:
                dist[nei] = dist[node] + 1
                queue.append(nei)
    return max(dist.values())`,
      steps: [
        {
          title: "Edges only point down",
          body:
            "The infection spreads to neighbours, but a binary tree only stores edges from parent to child. From 3 we can reach 10 and 6 - we could never walk back up to 1, even though 1 is one minute away.\n\nSo the first job is to make the tree undirected: for every node, also record its parent.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "5", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "R" },
                { label: "10", parent: 2, side: "L" },
                { label: "6", parent: 2, side: "R" },
                { label: "9", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "start = 3 · edges only go parent → child",
            },
            { kind: "vars", items: [{ name: "start", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Record both directions",
          body:
            "`link` walks the tree once. For each child it appends the child to the parent's list **and** the parent to the child's list.\n\nNow `graph[3] = [1, 10, 6]` - the whole neighbourhood of 3, in every direction.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "5", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "R" },
                { label: "10", parent: 2, side: "L", state: "compare" },
                { label: "6", parent: 2, side: "R", state: "compare" },
                { label: "9", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "3 now knows its parent 1 as well as its children",
            },
            {
              kind: "hash",
              label: "graph[node]",
              entries: [
                { key: "1", value: "5, 3" },
                { key: "3", value: "1, 10, 6", state: "active" },
                { key: "5", value: "1, 4" },
                { key: "4", value: "5, 9, 2" },
                { key: "10", value: "3" },
                { key: "6", value: "3" },
                { key: "9", value: "4" },
                { key: "2", value: "4" },
              ],
            },
          ],
        },
        {
          title: "BFS starts at 3",
          body:
            "A plain BFS from `start` explores the graph in rings: everything at distance 1, then distance 2, and so on - exactly one ring per minute.\n\n`dist` stores the first time each node is reached. A node is never revisited, because the first time is the earliest.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "5", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "R" },
                { label: "10", parent: 2, side: "L" },
                { label: "6", parent: 2, side: "R" },
                { label: "9", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "minute 0: only 3 is infected",
            },
            {
              kind: "queue",
              label: "queue",
              items: [{ value: "3", state: "active" }],
              frontLabel: "front",
              backLabel: "back",
            },
            { kind: "hash", label: "dist", entries: [{ key: "3", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Minute 1: 1, 10, 6",
          body:
            "Pop 3 and look at its neighbours: 1, 10 and 6 are all new, so each gets `dist = 0 + 1 = 1` and enters the queue.\n\nOne minute has passed for all three at once - BFS spreads in parallel.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "compare" },
                { label: "5", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "R" },
                { label: "10", parent: 2, side: "L", state: "compare" },
                { label: "6", parent: 2, side: "R", state: "compare" },
                { label: "9", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "minute 1: 1, 10 and 6 are infected",
            },
            {
              kind: "queue",
              label: "queue after",
              items: [{ value: "1" }, { value: "10" }, { value: "6" }],
              frontLabel: "front",
              backLabel: "back",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "3", value: "0" },
                { key: "1", value: "1", state: "new" },
                { key: "10", value: "1", state: "new" },
                { key: "6", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Minute 2: 5",
          body:
            "Next level: 1's neighbours are 5 and 3. 3 is already in `dist`, 5 is new, so `dist[5] = 1 + 1 = 2`.\n\n10 and 6 are leaves - their only neighbour is 3, already seen.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "R" },
                { label: "10", parent: 2, side: "L", state: "visited" },
                { label: "6", parent: 2, side: "R", state: "visited" },
                { label: "9", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "minute 2: 5 is infected",
            },
            {
              kind: "queue",
              label: "queue after",
              items: [{ value: "5" }],
              frontLabel: "front",
              backLabel: "back",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "3", value: "0" },
                { key: "1", value: "1" },
                { key: "10", value: "1" },
                { key: "6", value: "1" },
                { key: "5", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Minute 3: 4",
          body:
            "5's only new neighbour is 4, so `dist[4] = 2 + 1 = 3`.\n\nThe infection has climbed from 3 up to 1 and back down through 5 to 4 - the parent edge was essential.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "R", state: "compare" },
                { label: "10", parent: 2, side: "L", state: "visited" },
                { label: "6", parent: 2, side: "R", state: "visited" },
                { label: "9", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "minute 3: 4 is infected",
            },
            {
              kind: "queue",
              label: "queue after",
              items: [{ value: "4" }],
              frontLabel: "front",
              backLabel: "back",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "3", value: "0" },
                { key: "1", value: "1" },
                { key: "10", value: "1" },
                { key: "6", value: "1" },
                { key: "5", value: "2" },
                { key: "4", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Minute 4: 9 and 2",
          body:
            "4 has two children, 9 and 2 - both new, so `dist = 3 + 1 = 4` each.\n\nEvery node is now in `dist`; the last ones took four minutes.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "R", state: "visited" },
                { label: "10", parent: 2, side: "L", state: "visited" },
                { label: "6", parent: 2, side: "R", state: "visited" },
                { label: "9", parent: 3, side: "L", state: "compare" },
                { label: "2", parent: 3, side: "R", state: "compare" },
              ],
              caption: "minute 4: 9 and 2 are infected",
            },
            {
              kind: "queue",
              label: "queue after",
              items: [{ value: "9" }, { value: "2" }],
              frontLabel: "front",
              backLabel: "back",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "3", value: "0" },
                { key: "1", value: "1" },
                { key: "10", value: "1" },
                { key: "6", value: "1" },
                { key: "5", value: "2" },
                { key: "4", value: "3" },
                { key: "9", value: "4", state: "new" },
                { key: "2", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return max = 4",
          body:
            "The queue drains and the loop ends. The answer is simply the largest recorded distance: 4 minutes, reached by 9 and 2.\n\nEach node and edge is visited once, so O(n) time; the graph and the distance map use O(n) space.",
          pseudoLine: 13,
          codeLine: 25,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", tag: "1" },
                { label: "5", parent: 0, side: "L", tag: "2" },
                { label: "3", parent: 0, side: "R", tag: "0" },
                { label: "4", parent: 1, side: "R", tag: "3" },
                { label: "10", parent: 2, side: "L", tag: "1" },
                { label: "6", parent: 2, side: "R", tag: "1" },
                { label: "9", parent: 3, side: "L", tag: "4", state: "found" },
                { label: "2", parent: 3, side: "R", tag: "4", state: "found" },
              ],
              caption: "infection time of every node",
            },
            { kind: "vars", items: [{ name: "max(dist)", value: "4", state: "found" }] },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "path-heights",
      name: "Path up + side heights",
      tagline: "Walk the root-to-start path once: from each ancestor the far side is reached by going up, then down the other subtree.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "path = []",
        "def find(node):",
        "    if not node: return False",
        "    path.append(node)",
        "    if node.val == start or find(node.left) or find(node.right): return True",
        "    path.pop(); return False",
        "find(root)",
        "def height(node):",
        "    if not node: return -1",
        "    return 1 + max(height(node.left), height(node.right))",
        "result = height(start)",
        "for i in range(len(path) - 1):",
        "    sibling = the other child of path[i]",
        "    result = max(result, len(path) - i + height(sibling))",
        "return result",
      ],
      code: `def amount_of_time(root, start):
    path = []

    def find(node):
        if not node:
            return False
        path.append(node)
        if node.val == start or find(node.left) or find(node.right):
            return True
        path.pop()
        return False

    find(root)

    def height(node):
        if not node:
            return -1
        return 1 + max(height(node.left), height(node.right))

    result = height(path[-1])
    for i in range(len(path) - 1):
        down = path[i + 1]
        sibling = path[i].right if path[i].left is down else path[i].left
        result = max(result, len(path) - i + height(sibling))
    return result`,
      steps: [
        {
          title: "Find the path root → 3",
          body:
            "From the start node the only way up is through its ancestors. Before any heights, collect the path from the root down to `start` with a simple search.\n\nHere `find` returns `path = [1, 3]`.",
          pseudoLine: 1,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "5", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "4", parent: 1, side: "R" },
                { label: "10", parent: 2, side: "L" },
                { label: "6", parent: 2, side: "R" },
                { label: "9", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "the path from the root to the start",
            },
            {
              kind: "hash",
              label: "path",
              entries: [
                { key: "path[0]", value: "1" },
                { key: "path[1]", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Farthest below 3 = 1",
          body:
            "Nodes reachable from 3 without going up are exactly its subtree. `height` counts edges down: both children 10 and 6 are leaves, so `height(3) = 1`.\n\nThat gives a first candidate answer: 1 minute.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "5", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "active" },
                { label: "4", parent: 1, side: "R" },
                { label: "10", parent: 2, side: "L", state: "compare" },
                { label: "6", parent: 2, side: "R", state: "compare" },
                { label: "9", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "height(3) counts edges, not nodes",
            },
            { kind: "calc", label: "height(3)", left: "max(0, 0)", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "result", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Climb to 1: one edge up",
          body:
            "Now treat each ancestor as a relay. Going up from 3 to 1 costs 1 edge, and from 1 the infection can also fall into the branch on 3's other side - the subtree rooted at 5.\n\nSo the candidate through 1 is `up + 1 + height(5)`.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "5", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R", state: "muted" },
                { label: "4", parent: 1, side: "R" },
                { label: "10", parent: 2, side: "L" },
                { label: "6", parent: 2, side: "R" },
                { label: "9", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "from 1 the far side is 5",
            },
            { kind: "vars", items: [{ name: "up (3 → 1)", value: "1" }] },
          ],
        },
        {
          title: "Height of 5 = 2",
          body:
            "`height(5)` is the longest way down from 5: 5 → 4 → 9 (or 2), so 2 edges.\n\nThis is why the branch on the other side matters - it can be much deeper than the start's own subtree.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "5", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "muted" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "10", parent: 2, side: "L" },
                { label: "6", parent: 2, side: "R" },
                { label: "9", parent: 3, side: "L", state: "compare" },
                { label: "2", parent: 3, side: "R", state: "compare" },
              ],
              caption: "5 → 4 → 9 is the deepest chain",
            },
            { kind: "calc", label: "height(5)", left: "max(-1, 1)", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Candidate through 1: 4",
          body:
            "Going up 1 edge, down 1 edge to reach 5, then 2 more to the deepest leaf: `1 + 1 + 2 = 4`.\n\nBecause every path that leaves 3 must pass through exactly one ancestor, the maximum over the path is the answer.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "muted" },
                { label: "4", parent: 1, side: "R", state: "visited" },
                { label: "10", parent: 2, side: "L" },
                { label: "6", parent: 2, side: "R" },
                { label: "9", parent: 3, side: "L", state: "found" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "3 → 1 → 5 → 4 → 9 is 4 edges",
            },
            { kind: "calc", left: "1 + 1", op: "+", right: "2", result: "4", verdict: "match", verdictText: "candidate through 1" },
            { kind: "vars", items: [{ name: "result", value: "max(1, 4) = 4", state: "found" }] },
          ],
        },
        {
          title: "Path exhausted",
          body:
            "The loop ends after the root, and no other ancestor can beat 4. The farthest node is 9 at distance 4 - the same answer BFS found, but here only the path and a few heights are ever stored.\n\nHeights are computed on demand, so the extra space is O(h) instead of O(n).",
          pseudoLine: 15,
          codeLine: 25,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "muted" },
                { label: "4", parent: 1, side: "R", state: "visited" },
                { label: "10", parent: 2, side: "L" },
                { label: "6", parent: 2, side: "R" },
                { label: "9", parent: 3, side: "L", state: "found" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "the deepest node overall is 9",
            },
            { kind: "vars", items: [{ name: "result", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "One path search plus a handful of height walks - each subtree is only measured from its own ancestor, so the total work stays linear in the nodes.",
          pseudoLine: 15,
          codeLine: 25,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "tree-dp",
      name: "One-pass tree DP",
      tagline: "Each node returns (height, distance to start); the answer updates whenever start sits in one child's subtree.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "result = 0",
        "def dfs(node):",
        "    if not node: return (-1, -1)    # (height, distance to start)",
        "    left, right = dfs(node.left), dfs(node.right)",
        "    dist = -1",
        "    if node.val == start:",
        "        dist = 0",
        "        result = max(result, max(left.height, right.height) + 1)",
        "    elif start is in the left subtree:",
        "        dist = left.dist + 1",
        "        result = max(result, dist + right.height + 1)",
        "    elif start is in the right subtree:",
        "        dist = right.dist + 1",
        "        result = max(result, dist + left.height + 1)",
        "    return (max(left.height, right.height) + 1, dist)",
        "dfs(root)",
        "return result",
      ],
      code: `def amount_of_time(root, start):
    result = 0

    def dfs(node):
        nonlocal result
        if not node:
            return (-1, -1)          # (height, distance to start)
        left, right = dfs(node.left), dfs(node.right)
        dist = -1
        if node.val == start:
            dist = 0
            result = max(result, max(left[0], right[0]) + 1)
        elif left[1] >= 0:            # start is in the left subtree
            dist = left[1] + 1
            result = max(result, dist + right[0] + 1)
        elif right[1] >= 0:           # start is in the right subtree
            dist = right[1] + 1
            result = max(result, dist + left[0] + 1)
        return (max(left[0], right[0]) + 1, dist)

    dfs(root)
    return result`,
      steps: [
        {
          title: "Every node returns a pair",
          body:
            "A single post-order pass can answer the question without a path list. Each node returns two numbers: the height of its subtree and the distance from that node to `start` (-1 when `start` is not in the subtree).\n\nWith `dist` known at the parent, the longest path that bends at the parent is `dist + 1 + height of the other child`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "5", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R" },
                { label: "10", parent: 2, side: "L" },
                { label: "6", parent: 2, side: "R" },
                { label: "9", parent: 3, side: "L" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "each node reports (height, distance to start)",
            },
            { kind: "vars", items: [{ name: "start", value: "3" }, { name: "result", value: "0" }] },
          ],
        },
        {
          title: "Leaves 9 and 2: (0, -1)",
          body:
            "Post-order starts at the leaves. A leaf has height 0 and, not being the start, distance -1.\n\n9 and 2 both report `(0, -1)` to their parent 4.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "5", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "10", parent: 2, side: "L" },
                { label: "6", parent: 2, side: "R" },
                { label: "9", parent: 3, side: "L", state: "compare" },
                { label: "2", parent: 3, side: "R", state: "compare" },
              ],
              caption: "leaves return (0, -1)",
            },
            {
              kind: "vars",
              items: [
                { name: "left (9)", value: "(0, -1)" },
                { name: "right (2)", value: "(0, -1)" },
              ],
            },
          ],
        },
        {
          title: "Node 4 returns (1, -1)",
          body:
            "No child holds the start, so the distance stays -1 and no candidate is produced. The height is `max(0, 0) + 1 = 1`.\n\n4 reports `(1, -1)` upward.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "5", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R", state: "active", tag: "(1, -1)" },
                { label: "10", parent: 2, side: "L" },
                { label: "6", parent: 2, side: "R" },
                { label: "9", parent: 3, side: "L", state: "visited" },
                { label: "2", parent: 3, side: "R", state: "visited" },
              ],
              caption: "4 summarises its whole subtree",
            },
            { kind: "calc", left: "max(0, 0)", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Node 5 returns (2, -1)",
          body:
            "5 has an empty left side (height -1) and 4 at height 1, so it reports height `1 + 1 = 2` and distance -1.\n\nThe whole left half of the tree is now summarised by two numbers.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "5", parent: 0, side: "L", state: "active", tag: "(2, -1)" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R", state: "visited" },
                { label: "10", parent: 2, side: "L" },
                { label: "6", parent: 2, side: "R" },
                { label: "9", parent: 3, side: "L", state: "visited" },
                { label: "2", parent: 3, side: "R", state: "visited" },
              ],
              caption: "left side: height 2, start not here",
            },
            { kind: "calc", left: "max(-1, 1)", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Node 3 is the start",
          body:
            "At `start` the distance is 0 by definition. The farthest node inside this subtree is `max(left height, right height) + 1 = 1`, so `result` becomes 1.\n\n3 returns `(1, 0)` - its parent will need that distance.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "muted" },
                { label: "5", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "found", tag: "(1, 0)" },
                { label: "4", parent: 1, side: "R", state: "visited" },
                { label: "10", parent: 2, side: "L", state: "compare" },
                { label: "6", parent: 2, side: "R", state: "compare" },
                { label: "9", parent: 3, side: "L", state: "visited" },
                { label: "2", parent: 3, side: "R", state: "visited" },
              ],
              caption: "the start node reports dist = 0",
            },
            { kind: "calc", label: "height(3)", left: "max(0, 0)", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "dist", value: "0", state: "found" }, { name: "result", value: "1" }] },
          ],
        },
        {
          title: "Root 1: candidate 4",
          body:
            "The start sits in 1's right subtree (distance 0 at 3), so `dist = 0 + 1 = 1`. The far side is the left subtree with height 2: candidate `1 + 2 + 1 = 4`.\n\nThat is the path 3 → 1 → 5 → 4 → 9 in disguise.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active", tag: "(3, 1)" },
                { label: "5", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R", state: "muted" },
                { label: "4", parent: 1, side: "R", state: "visited" },
                { label: "10", parent: 2, side: "L", state: "visited" },
                { label: "6", parent: 2, side: "R", state: "visited" },
                { label: "9", parent: 3, side: "L", state: "found" },
                { label: "2", parent: 3, side: "R" },
              ],
              caption: "dist = 1 · far side height = 2",
            },
            { kind: "calc", left: "1 + 2", op: "+", right: "1", result: "4", verdict: "match", verdictText: "3 → 1 → 5 → 4 → 9" },
            { kind: "vars", items: [{ name: "result", value: "max(1, 4) = 4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every node is processed once and returns a constant-size pair, so O(n) time and O(h) stack space.\n\nNo graph and no parent map - just the recursion's own summary.",
          pseudoLine: 17,
          codeLine: 22,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "visited" },
                { label: "4", parent: 1, side: "R", state: "visited" },
                { label: "10", parent: 2, side: "L", state: "visited" },
                { label: "6", parent: 2, side: "R", state: "visited" },
                { label: "9", parent: 3, side: "L", state: "found" },
                { label: "2", parent: 3, side: "R", state: "found" },
              ],
              caption: "the farthest node is at distance 4",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
