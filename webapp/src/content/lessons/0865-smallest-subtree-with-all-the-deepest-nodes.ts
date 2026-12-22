import type { Lesson } from "../../lib/types";

export const smallestSubtreeWithAllDeepestNodes: Lesson = {
  question: 865,
  statement:
    "Given the `root` of a binary tree, return the smallest subtree that contains all of its deepest nodes. In other words: find every node at maximum depth and return their lowest common ancestor.",
  example: {
    input: "root = [3,5,1,6,2,0,8,null,null,7,4]",
    output: "[2, 7, 4]",
    explanation: "The deepest nodes are 7 and 4 (depth 3); their lowest common ancestor is 2.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "climb-ancestors",
      name: "Find deepest, climb ancestors",
      tagline: "Two passes: record depth and parent, then climb from the deepest nodes until one ancestor is shared by all.",
      time: "O(n · h)",
      space: "O(n)",
      pseudocode: [
        "walk the tree: record depth[node] and parent[node]",
        "max_d = the deepest depth",
        "deepest = every node at max_d",
        "for node in deepest:",
        "    climb node to the root, count[node] += 1 on the way",
        "node = deepest[0]",
        "while count[node] < len(deepest):",
        "    node = parent[node]",
        "return node",
      ],
      code: `from collections import defaultdict

def subtree_with_all_deepest(root):
    depth, parent = {}, {root: None}
    stack = [(root, 0)]
    while stack:
        node, d = stack.pop()
        depth[node] = d
        for child in (node.left, node.right):
            if child:
                parent[child] = node
                stack.append((child, d + 1))
    max_d = max(depth.values())
    deepest = [n for n, d in depth.items() if d == max_d]
    count = defaultdict(int)
    for node in deepest:
        while node:
            count[node] += 1
            node = parent[node]
    node = deepest[0]
    while count[node] < len(deepest):
        node = parent[node]
    return node`,
      steps: [
        {
          title: "Walk once: depth + parent",
          body:
            "The answer is the lowest ancestor shared by every deepest node. First collect two facts per node: its depth and its parent.\n\nA plain stack does the walk: pop a node, record its depth, then push its children with depth + 1.",
          pseudoLine: 1,
          codeLine: 8,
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
              caption: "root 3 - depth 0, parent None",
            },
            { kind: "frames", label: "stack (top first)", frames: [{ name: "pop", args: "(3, d=0)", state: "active" }] },
            { kind: "vars", items: [{ name: "nodes", value: "9" }] },
          ],
        },
        {
          title: "Depth map is complete",
          body:
            "Every node now has a depth: 3 at 0, 5 and 1 at 1, then 6, 2, 0, 8 at 2, and 7, 4 at 3.\n\nThe maximum is `max_d = 3`.",
          pseudoLine: 2,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "depth (by node value)",
              entries: [
                { key: "3", value: "depth 0" },
                { key: "5", value: "depth 1" },
                { key: "1", value: "depth 1" },
                { key: "6", value: "depth 2" },
                { key: "2", value: "depth 2" },
                { key: "0", value: "depth 2" },
                { key: "8", value: "depth 2" },
                { key: "7", value: "depth 3" },
                { key: "4", value: "depth 3" },
              ],
            },
            { kind: "vars", items: [{ name: "max_d", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Deepest nodes: 7 and 4",
          body:
            "Keep only the nodes whose depth equals 3: `deepest = [7, 4]`.\n\nA single deepest node would already be the answer - with two, we need their common ancestor.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R", state: "compare" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
              caption: "nodes 7 and 4 - both at depth 3",
            },
            { kind: "vars", items: [{ name: "deepest", value: "[7, 4]" }, { name: "len(deepest)", value: "2" }] },
          ],
        },
        {
          title: "Climb from 7: count 7, 2, 3",
          body:
            "For each deepest node, follow parent pointers to the root and increment a counter on every node visited.\n\nFrom 7: 7 → 2 → 3, so `count[7] = 1`, `count[2] = 1`, `count[3] = 1`.",
          pseudoLine: 5,
          codeLine: 18,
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
                { label: "7", parent: 4, side: "L", state: "active" },
                { label: "4", parent: 4, side: "R", state: "muted" },
              ],
              caption: "climbing from 7: 7 → 2 → 3",
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "7", value: "1", state: "new" },
                { key: "2", value: "1", state: "new" },
                { key: "3", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Climb from 4: 2 and 3 reach 2",
          body:
            "From 4: 4 → 2 → 3, so `count[4] = 1`, `count[2] = 2`, `count[3] = 2`.\n\nA count of 2 means both deepest nodes pass through that node - exactly what “contains all deepest nodes” means.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R", state: "compare" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "visited" },
                { label: "4", parent: 4, side: "R", state: "active" },
              ],
              caption: "climbing from 4: 4 → 2 → 3",
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "7", value: "1" },
                { key: "4", value: "1", state: "new" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "2" },
              ],
            },
          ],
        },
        {
          title: "From 7, climb while count < 2",
          body:
            "Now find the deepest node with count 2. Start at 7: `count[7] = 1 < 2`, so move to its parent 2.\n\nCheck again: `count[2] = 2` - stop here.",
          pseudoLine: 7,
          codeLine: 21,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "visited" },
                { label: "4", parent: 4, side: "R", state: "visited" },
              ],
              caption: "node 2 is shared by both deepest nodes",
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "7 → 2", state: "active" },
                { name: "count[7]", value: "1 < 2 → move" },
                { name: "count[2]", value: "2 → stop", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return node 2",
          body:
            "`count[2] = 2 = len(deepest)`, so 2 is the lowest node on the path shared by both deepest nodes. Its subtree is [2, 7, 4].\n\nTwo passes over the tree - O(n) time, O(n) space for the maps.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
              caption: "answer subtree: 2 with children 7 and 4",
            },
            { kind: "answer", label: "return", value: "[2, 7, 4]", sub: "the subtree rooted at node 2" },
          ],
        },
      ],
    },
    {
      id: "bfs-level-collapse",
      name: "BFS levels, collapse upward",
      tagline: "Expand level by level to find the deepest level, then replace it by its parents until one node remains.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "level = [root]",
        "while level has children:",
        "    record each child's parent, collect the next level",
        "# level is now the deepest level",
        "while len(level) > 1:",
        "    level = unique parents of level",
        "return level[0]",
      ],
      code: `def subtree_with_all_deepest(root):
    level, parent = [root], {root: None}
    while level:
        nxt = []
        for node in level:
            for child in (node.left, node.right):
                if child:
                    parent[child] = node
                    nxt.append(child)
        if not nxt:
            break
        level = nxt
    while len(level) > 1:
        level = list(dict.fromkeys(parent[n] for n in level))
    return level[0]`,
      steps: [
        {
          title: "BFS level by level",
          body:
            "Another way to find the deepest nodes: expand the tree one full level at a time. `level` always holds one level, `parent` remembers where each node came from.\n\nStart with `level = [3]`.",
          pseudoLine: 1,
          codeLine: 2,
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
              caption: "root 3 - level 0",
            },
            { kind: "hash", label: "parent", entries: [{ key: "3", value: "None" }] },
            { kind: "vars", items: [{ name: "level", value: "[3]" }] },
          ],
        },
        {
          title: "Level 1: [5, 1]",
          body:
            "Expand level [3]: children 5 and 1 are collected into `nxt`, and their parent is recorded.\n\n`level = [5, 1]` - left-to-right order is preserved, which matters when we collapse.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "active" },
                { label: "1", parent: 0, side: "R", state: "active" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
              caption: "level 1 = nodes 5 and 1",
            },
            { kind: "hash", label: "parent", entries: [{ key: "5", value: "3" }, { key: "1", value: "3" }] },
            { kind: "vars", items: [{ name: "level", value: "[5, 1]" }] },
          ],
        },
        {
          title: "Level 2: [6, 2, 0, 8]",
          body:
            "Expand [5, 1]: node 5 contributes 6 and 2, node 1 contributes 0 and 8.\n\nParents recorded: 6→5, 2→5, 0→1, 8→1.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", state: "visited" },
                { label: "6", parent: 1, side: "L", state: "active" },
                { label: "2", parent: 1, side: "R", state: "active" },
                { label: "0", parent: 2, side: "L", state: "active" },
                { label: "8", parent: 2, side: "R", state: "active" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
              caption: "level 2 = nodes 6, 2, 0, 8",
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "5", value: "3" },
                { key: "1", value: "3" },
                { key: "6", value: "5" },
                { key: "2", value: "5" },
                { key: "0", value: "1" },
                { key: "8", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "level", value: "[6, 2, 0, 8]" }] },
          ],
        },
        {
          title: "Level 3: [7, 4]",
          body:
            "Expand [6, 2, 0, 8]: only 2 has children - 7 and 4 - and both get parent 2.\n\n`nxt = [7, 4]`.",
          pseudoLine: 3,
          codeLine: 9,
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
                { label: "0", parent: 2, side: "L", state: "visited" },
                { label: "8", parent: 2, side: "R", state: "visited" },
                { label: "7", parent: 4, side: "L", state: "active" },
                { label: "4", parent: 4, side: "R", state: "active" },
              ],
              caption: "level 3 = nodes 7 and 4",
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "7", value: "2" },
                { key: "4", value: "2" },
                { key: "2", value: "5" },
              ],
            },
            { kind: "vars", items: [{ name: "level", value: "[7, 4]" }] },
          ],
        },
        {
          title: "No children → deepest level found",
          body:
            "Expanding [7, 4] gives an empty `nxt`, so the loop breaks: `level = [7, 4]` are exactly the deepest nodes.\n\nNow phase two: collapse the level upward until a single node remains.",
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
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
              caption: "both deepest nodes",
            },
            { kind: "vars", items: [{ name: "level", value: "[7, 4]", state: "found" }] },
          ],
        },
        {
          title: "Collapse: parents [2, 2] → [2]",
          body:
            "Map each node to its parent: 7 → 2 and 4 → 2. Deduplicate to `[2]`.\n\nBecause the level is ordered left to right, the parents arrive grouped - keeping the first of each run is enough.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
              caption: "node 2 is the parent of both",
            },
            { kind: "hash", label: "parent", entries: [{ key: "7", value: "2", state: "active" }, { key: "4", value: "2", state: "active" }] },
            { kind: "vars", items: [{ name: "parents", value: "[2, 2]" }, { name: "unique", value: "[2]", state: "found" }] },
          ],
        },
        {
          title: "Return level[0] = 2",
          body:
            "Length is 1 → stop. Node 2 is the smallest subtree containing all deepest nodes: [2, 7, 4].\n\nOne BFS pass plus one collapse pass - O(n) time and O(n) space.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 7, 4]", sub: "the subtree rooted at node 2" },
          ],
        },
      ],
    },
    {
      id: "dfs-depth-subtree",
      name: "DFS returning (subtree, depth)",
      tagline: "One postorder pass: every call returns the answer for its subtree plus its height, so the root call solves everything.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "dfs(node) returns (subtree root, height):",
        "    if node is None: return (None, 0)",
        "    (left, ld) = dfs(node.left)",
        "    (right, rd) = dfs(node.right)",
        "    if ld > rd: return (left, ld + 1)",
        "    if rd > ld: return (right, rd + 1)",
        "    return (node, ld + 1)     # equal → both sides needed",
        "return dfs(root)[0]",
      ],
      code: `def subtree_with_all_deepest(root):
    def dfs(node):
        if node is None:
            return None, 0
        left, ld = dfs(node.left)
        right, rd = dfs(node.right)
        if ld > rd:
            return left, ld + 1
        if rd > ld:
            return right, rd + 1
        return node, ld + 1

    return dfs(root)[0]`,
      steps: [
        {
          title: "One DFS with a contract",
          body:
            "`dfs(node)` returns a pair: the root of the smallest subtree containing all deepest nodes **of this subtree**, and the height of this subtree.\n\nCall it on the root 3. The left subtree is explored first.",
          pseudoLine: 1,
          codeLine: 2,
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
              caption: "dfs(3) explores the left subtree first",
            },
            { kind: "frames", label: "call stack (top first)", frames: [{ name: "dfs(3)", args: "explores left first", state: "active" }] },
          ],
        },
        {
          title: "Leaf 6: 0 = 0 → keep node",
          body:
            "The recursion dives to 6. Both children are None, so `ld = 0` and `rd = 0`.\n\nCompare first: `0 == 0`, the sides tie, so the node itself is the subtree root → return (6, 0 + 1 = 1).",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "active" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
              caption: "node 6 - the left child of 5",
            },
            { kind: "frames", label: "call stack (top first)", frames: [{ name: "dfs(6)", args: "leaf", state: "active" }, { name: "dfs(5)", args: "waiting on left", state: "waiting" }, { name: "dfs(3)", args: "waiting on left", state: "waiting" }] },
            { kind: "vars", items: [{ name: "ld", value: "0" }, { name: "rd", value: "0" }, { name: "return", value: "(6, 1)", state: "found" }] },
          ],
        },
        {
          title: "Node 2: 1 = 1 → keep node 2",
          body:
            "Children 7 and 4 are leaves: `dfs(7)` = (7, 1) and `dfs(4)` = (4, 1).\n\n`1 == 1` - both sides are equally deep, so the subtree must include both → return (2, 1 + 1 = 2).",
          pseudoLine: 7,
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
                { label: "2", parent: 1, side: "R", state: "active" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
              caption: "node 2 with children 7 and 4",
            },
            { kind: "frames", label: "call stack (top first)", frames: [{ name: "dfs(2)", args: "left=1, right=1", state: "active" }, { name: "dfs(5)", args: "waiting on right", state: "waiting" }, { name: "dfs(3)", args: "waiting on left", state: "waiting" }] },
            { kind: "vars", items: [{ name: "ld", value: "1" }, { name: "rd", value: "1" }, { name: "return", value: "(2, 2)", state: "found" }] },
          ],
        },
        {
          title: "Node 1: 1 = 1 → keep node 1",
          body:
            "Same story on the right side: `dfs(0)` = (0, 1) and `dfs(8)` = (8, 1).\n\nEqual heights → return (1, 2).",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R", state: "active" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L", state: "found" },
                { label: "8", parent: 2, side: "R", state: "found" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
              caption: "node 1 with children 0 and 8",
            },
            { kind: "frames", label: "call stack (top first)", frames: [{ name: "dfs(1)", args: "left=1, right=1", state: "active" }, { name: "dfs(3)", args: "waiting on right", state: "waiting" }] },
            { kind: "vars", items: [{ name: "ld", value: "1" }, { name: "rd", value: "1" }, { name: "return", value: "(1, 2)", state: "found" }] },
          ],
        },
        {
          title: "Node 5: right is deeper (2 > 1)",
          body:
            "Now 5 has left (6, 1) and right (2, 2). Compare: `2 > 1`, so all of 5's deepest nodes live in the right subtree.\n\nReturn the right answer, one level taller: (2, 2 + 1 = 3).",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L", state: "active" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "muted" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
              caption: "right subtree (2) beats left (6)",
            },
            { kind: "frames", label: "call stack (top first)", frames: [{ name: "dfs(5)", args: "left=1, right=2", state: "active" }, { name: "dfs(3)", args: "waiting on left", state: "waiting" }] },
            { kind: "vars", items: [{ name: "ld", value: "1" }, { name: "rd", value: "2", state: "found" }, { name: "return", value: "(2, 3)", state: "found" }] },
          ],
        },
        {
          title: "Node 3: left is deeper (3 > 2)",
          body:
            "Back at the root: left = (2, 3), right = (1, 2). Compare `3 > 2` → the answer is in the left subtree.\n\nReturn (2, 3 + 1 = 4). The height is only for the caller - the subtree root 2 is what we keep.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R", state: "muted" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
              caption: "left subtree (2) beats right (1)",
            },
            { kind: "frames", label: "call stack (top first)", frames: [{ name: "dfs(3)", args: "left=3, right=2", state: "returning" }] },
            { kind: "vars", items: [{ name: "ld", value: "3", state: "found" }, { name: "rd", value: "2" }, { name: "return", value: "(2, 4)", state: "found" }] },
          ],
        },
        {
          title: "Return dfs(root)[0] = 2",
          body:
            "The root call returns (2, 4); we only want the node. Every node is visited once and each comparison is O(1) - O(n) time, O(h) stack space.\n\nThe answer subtree is [2, 7, 4].",
          pseudoLine: 8,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why the tie keeps the node",
            text: "If both sides have the same height, deepest nodes exist on both sides, so their LCA must be the current node.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R", state: "found" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 7, 4]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
