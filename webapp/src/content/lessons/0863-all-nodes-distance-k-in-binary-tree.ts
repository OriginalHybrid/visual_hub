import type { Lesson } from "../../lib/types";

export const allNodesDistanceK: Lesson = {
  question: 863,
  statement:
    "Given the `root` of a binary tree, a `target` node, and an integer `k`, return the values of all nodes that are exactly `k` edges away from `target`. The answer may be in any order.",
  example: {
    input: "root = [3,5,1,6,2,0,8,null,null,7,4], target = 5, k = 2",
    output: "[7, 4, 1]",
    explanation:
      "7 and 4 are 2 edges below 5 (5 → 2 → 7/4), and 1 is 2 edges up-and-over (5 → 3 → 1). Any order is accepted.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "path-distance",
      name: "Distance via root paths",
      tagline: "Two nodes meet at their lowest common ancestor - count edges up to it and back down for every node.",
      time: "O(n·h)",
      space: "O(h²)",
      pseudocode: [
        "want = path from root to target",
        "result = []",
        "def visit(node, here):",
        "    here = here + [node]",
        "    common = length of the shared prefix of here and want",
        "    dist = len(here) + len(want) - 2 * common",
        "    if dist == k: result.append(node.val)",
        "    visit(node.left, here); visit(node.right, here)",
        "visit(root, [])",
        "return result",
      ],
      code: `def distance_k(root, target, k):
    def path(node, want):
        if not node:
            return []
        if node.val == want:
            return [node]
        for child in (node.left, node.right):
            found = path(child, want)
            if found:
                return [node] + found
        return []

    want_path = path(root, target.val)
    result = []

    def visit(node, here):
        if not node:
            return
        here = here + [node]
        common = 0
        while common < min(len(here), len(want_path)) and here[common].val == want_path[common].val:
            common += 1
        if len(here) + len(want_path) - 2 * common == k:
            result.append(node.val)
        visit(node.left, here)
        visit(node.right, here)

    visit(root, [])
    return result`,
      steps: [
        {
          title: "Find the path root → 5",
          body:
            "The distance between two nodes is the number of edges on the unique path between them. That path goes **up** from each node to their lowest common ancestor, then down.\n\nFirst collect the path from the root to the target: `[3, 5]`.",
          pseudoLine: 1,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "5", parent: 0, side: "L", state: "found" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "want path",
              entries: [
                { key: "want[0]", value: "3" },
                { key: "want[1]", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Visit 3: here = [3]",
          body:
            "Walk every node, carrying its own root path `here`. For node 3 the shared prefix with `want` is just `[3]`, so `common = 1`.\n\nDistance = `1 + 2 - 2·1 = 1`. Not 2, so 3 is skipped - it really is one edge from 5.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "here", value: "[3]" },
                { name: "common", value: "1" },
              ],
            },
            { kind: "calc", left: "1 + 2", op: "−", right: "2·1", result: "1" },
          ],
        },
        {
          title: "Visit 5: distance 0",
          body:
            "`here = [3, 5]` is exactly the target path: `common = 2`. Distance `2 + 2 - 2·2 = 0` - the target is zero edges from itself, so it is skipped too.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "active" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "here", value: "[3, 5]" },
                { name: "common", value: "2" },
              ],
            },
            { kind: "calc", left: "2 + 2", op: "−", right: "2·2", result: "0" },
          ],
        },
        {
          title: "Visit 6: distance 1",
          body:
            "`here = [3, 5, 6]`. The first mismatch is at position 2 (6 against 5), so `common = 2`.\n\nDistance `3 + 2 - 2·2 = 1` - one edge up from 6 to 5.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "active" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "here", value: "[3, 5, 6]" },
                { name: "common", value: "2" },
              ],
            },
            { kind: "calc", left: "3 + 2", op: "−", right: "2·2", result: "1" },
          ],
        },
        {
          title: "Visit 7 and 4: distance 2",
          body:
            "Node 2 gives `3 + 2 - 2·2 = 1`, so we descend: `here = [3, 5, 2, 7]` has `common = 2` and distance `4 + 2 - 2·2 = 2` - exactly k, so 7 is collected. Its sibling 4 has the same path length and is collected right after: `result = [7, 4]`.",
          pseudoLine: 7,
          codeLine: 24,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "visited" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "here", value: "[3, 5, 2, 7]" },
                { name: "common", value: "2" },
                { name: "result", value: "[7, 4]", state: "found" },
              ],
            },
            { kind: "calc", left: "4 + 2", op: "−", right: "2·2", result: "2" },
          ],
        },
        {
          title: "Visit 1: distance 2",
          body:
            "`here = [3, 1]`. The shared prefix with `[3, 5]` is only `[3]`, so `common = 1`.\n\nDistance `2 + 2 - 2·1 = 2` - 1 is two edges away (1 → 3 → 5), so it is collected: `result = [7, 4, 1]`.",
          pseudoLine: 7,
          codeLine: 24,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", state: "found" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "here", value: "[3, 1]" },
                { name: "common", value: "1" },
                { name: "result", value: "[7, 4, 1]", state: "found" },
              ],
            },
            { kind: "calc", left: "2 + 2", op: "−", right: "2·1", result: "2" },
          ],
        },
        {
          title: "Visit 0 and 8: distance 3",
          body:
            "`here = [3, 1, 0]`: common is still 1, so distance `3 + 2 - 2·1 = 3`. Same for 8. Both are too far and are skipped.",
          pseudoLine: 6,
          codeLine: 23,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R", state: "visited" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L", state: "muted" },
                { label: "8", parent: 2, side: "R", state: "muted" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "calc", left: "3 + 2", op: "−", right: "2·1", result: "3", verdict: "too-big", verdictText: "3 > k = 2" },
          ],
        },
        {
          title: "Return [7, 4, 1]",
          body:
            "Every node was measured against the target path. Each measurement is O(h) for the shared-prefix scan, so the total is O(n·h) - fine for a balanced tree, quadratic on a line.",
          pseudoLine: 10,
          codeLine: 29,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R", state: "found" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L", state: "muted" },
                { label: "8", parent: 2, side: "R", state: "muted" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[7, 4, 1]", sub: "nodes exactly k = 2 edges from 5" },
          ],
        },
      ],
    },
    {
      id: "path-expand",
      name: "Path to target, then expand",
      tagline: "Walk down the root-to-target path; from each node on it, search the subtrees that do not lead back to target.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "find the path root → target",
        "result = []",
        "def collect(node, depth, stop):",
        "    if node is None or node is stop: return",
        "    if depth == k: result.append(node.val); return",
        "    collect(node.left, depth + 1, stop)",
        "    collect(node.right, depth + 1, stop)",
        "for i, node in enumerate(reversed(path)):",
        "    collect(node, i, path[-i] if i else None)",
        "return result",
      ],
      code: `def distance_k(root, target, k):
    path = []

    def find(node):
        if not node:
            return False
        path.append(node)
        if node is target or find(node.left) or find(node.right):
            return True
        path.pop()
        return False

    find(root)
    result = []

    def collect(node, depth, stop):
        if not node or node is stop:
            return
        if depth == k:
            result.append(node.val)
            return
        collect(node.left, depth + 1, stop)
        collect(node.right, depth + 1, stop)

    for i, node in enumerate(reversed(path)):
        collect(node, i, path[-i] if i else None)
    return result`,
      steps: [
        {
          title: "Path root → target: [3, 5]",
          body:
            "Instead of measuring every node, use the path itself. `find` walks down and returns the node path to 5: `[3, 5]`.\n\nFrom each node on this path we fan out sideways - one extra level of the path at a time.",
          pseudoLine: 1,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "5", parent: 0, side: "L", state: "found" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "path",
              entries: [
                { key: "path[0]", value: "3" },
                { key: "path[1]", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Start at 5, depth 0",
          body:
            "`i = 0` is the target itself: `collect(5, 0, None)`. Depth 0 is not `k = 2` yet, so descend into both children, 6 and 2, at depth 1.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "active" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "compare" },
                { label: "2", parent: 1, side: "R", state: "compare" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "depth", value: "0" }, { name: "k", value: "2" }] },
            { kind: "calc", left: "0", op: "==", right: "2", result: "False", verdictText: "not k yet - descend" },
          ],
        },
        {
          title: "Depth 2 under 5: 7 and 4",
          body:
            "6 has no children. 2's children are 7 and 4 - both at depth 2 = k, so `collect` appends them and returns: `result = [7, 4]`.\n\nNothing below depth 2 is ever visited.",
          pseudoLine: 5,
          codeLine: 20,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "visited" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[7, 4]", state: "found" }] },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "depth k - collect" },
          ],
        },
        {
          title: "Step up to 3: i = 1",
          body:
            "`i = 1` → `collect(3, 1, 5)`: start one edge above the target, and **stop** at 5 so we never walk back into the subtree we came from.\n\nThis `stop` argument is what keeps the work linear.",
          pseudoLine: 9,
          codeLine: 26,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L", state: "muted" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "collect", value: "node 3 · depth 1 · stop 5" }] },
          ],
        },
        {
          title: "Depth 2 from 3: node 1",
          body:
            "The left child is 5 - blocked, skipped. The right child 1 sits at depth 2 = k, so it is appended: `result = [7, 4, 1]`.\n\n0 and 8 (distance 3) are never even looked at, because `collect` returns as soon as depth reaches k.",
          pseudoLine: 5,
          codeLine: 20,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "muted" },
                { label: "1", parent: 0, side: "R", state: "found" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L", state: "muted" },
                { label: "8", parent: 2, side: "R", state: "muted" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[7, 4, 1]", state: "found" }] },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "depth k - collect" },
          ],
        },
        {
          title: "Return [7, 4, 1]",
          body:
            "Every node is visited at most once across all the fan-outs, because each subtree hangs off exactly one node of the path. O(n) time.",
          pseudoLine: 10,
          codeLine: 27,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R", state: "found" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[7, 4, 1]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "graph-bfs",
      name: "Parent map + BFS",
      tagline: "Turn the tree into an undirected graph, then let BFS radiate outward from target one edge per level.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "graph = defaultdict(list)",
        "def build(node, parent):",
        "    for child in (node.left, node.right):",
        "        if child: graph[node].append(child); build(child, node)",
        "    if parent: graph[node].append(parent)",
        "build(root, None)",
        "queue = deque([target]); seen = {target}",
        "for _ in range(k):",
        "    for each node already in the queue (snapshot its size):",
        "        for nei in graph[node]:",
        "            if nei not in seen:",
        "                seen.add(nei); queue.append(nei)",
        "return list(queue)",
      ],
      code: `from collections import defaultdict, deque

def distance_k(root, target, k):
    graph = defaultdict(list)

    def build(node, parent):
        if not node:
            return
        for child in (node.left, node.right):
            if child:
                graph[node.val].append(child.val)
                build(child, node)
        if parent is not None:
            graph[node.val].append(parent.val)

    build(root, None)

    queue = deque([target.val])
    seen = {target.val}
    for _ in range(k):
        for _ in range(len(queue)):
            node = queue.popleft()
            for nei in graph[node]:
                if nei not in seen:
                    seen.add(nei)
                    queue.append(nei)
    return list(queue)`,
      steps: [
        {
          title: "Tree edges point one way",
          body:
            "A tree edge can only be followed from parent to child. To move toward the target from anywhere, record the reverse edge too - the tree becomes an undirected graph.\n\nFor example 5 is connected to its children 6 and 2 and to its parent 3.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "graph[node]",
              entries: [
                { key: "3", value: "5, 1" },
                { key: "5", value: "6, 2, 3" },
                { key: "6", value: "5" },
                { key: "2", value: "7, 4, 5" },
                { key: "1", value: "0, 8, 3" },
              ],
            },
          ],
        },
        {
          title: "Queue starts at 5",
          body:
            "BFS from the target: `queue = [5]` and `seen = {5}`. The seen set prevents walking back over an edge.\n\nEach round of the outer loop expands exactly one whole level, so after k rounds the queue holds exactly the nodes at distance k.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L", state: "active" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            { kind: "hash", label: "queue (front → back)", entries: [{ key: "q[0]", value: "5", state: "active" }] },
            { kind: "vars", items: [{ name: "seen", value: "{5}" }, { name: "level", value: "0" }] },
          ],
        },
        {
          title: "Round 1: neighbors of 5",
          body:
            "Pop 5. Its neighbors are 6, 2 and 3 - none seen yet - so all three enter the queue. Each is `0 + 1 = 1` edge away.",
          pseudoLine: 11,
          codeLine: 26,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "compare" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "compare" },
                { label: "2", parent: 1, side: "R", state: "compare" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "6", state: "new" },
                { key: "q[1]", value: "2", state: "new" },
                { key: "q[2]", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "seen", value: "{5, 6, 2, 3}" }, { name: "level", value: "1" }] },
            { kind: "calc", label: "distance of 6, 2, 3", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Round 2: 6 adds nothing, 2 adds 7 and 4",
          body:
            "Pop 6: its only neighbor is 5, already seen. Pop 2: neighbors 7, 4, 5 - 5 is seen, so 7 and 4 join at `1 + 1 = 2` edges.\n\nQueue: `[3, 7, 4]`.",
          pseudoLine: 11,
          codeLine: 26,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "visited" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "compare" },
                { label: "4", parent: 4, side: "R", state: "compare" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "3" },
                { key: "q[1]", value: "7", state: "new" },
                { key: "q[2]", value: "4", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "seen", value: "{5, 6, 2, 7, 4}" }] },
            { kind: "calc", label: "distance of 7 and 4", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Round 2 ends with 1",
          body:
            "Pop 3: neighbors 5 (seen) and 1 (new) → 1 joins at distance 2.\n\nThat was the last node of the round, and `k = 2` rounds are done: queue `[7, 4, 1]`.",
          pseudoLine: 11,
          codeLine: 26,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R", state: "compare" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "visited" },
                { label: "4", parent: 4, side: "R", state: "visited" },
              ],
            },
            {
              kind: "hash",
              label: "queue after",
              entries: [
                { key: "q[0]", value: "7" },
                { key: "q[1]", value: "4" },
                { key: "q[2]", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "seen", value: "{3, 5, 6, 2, 7, 4, 1}" }] },
            { kind: "calc", label: "distance of 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Return the queue",
          body:
            "After exactly k rounds every node in the queue is k edges away and nothing else is. Every node and edge is touched once: O(n).",
          pseudoLine: 13,
          codeLine: 27,
          visual: [{ kind: "answer", label: "return", value: "[7, 4, 1]", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
  ],
};
