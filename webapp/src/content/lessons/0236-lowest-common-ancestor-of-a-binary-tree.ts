import type { Lesson } from "../../lib/types";

export const lcaBinaryTree: Lesson = {
  question: 236,
  statement:
    "Given the `root` of a binary tree and two nodes `p` and `q`, return their lowest common ancestor (LCA): the lowest node in the tree that has both `p` and `q` as descendants. A node may be a descendant of itself. Unlike #235 the tree is not a BST - there is no value ordering to exploit.",
  example: {
    input: "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1",
    output: "3",
    explanation:
      "5 lies in the left subtree of 3 and 1 in the right subtree, so their paths split exactly at 3.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "paths-then-compare",
      name: "Paths then compare",
      tagline: "DFS down to each node remembering the route, then return the last node the two routes share.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "path_to(node, target):",
        "    if node is None: return None",
        "    if node == target: return [node]",
        "    for child in (node.left, node.right):",
        "        rest = path_to(child, target)",
        "        if rest: return [node] + rest",
        "    return None",
        "path_p, path_q = path_to(root, p), path_to(root, q)",
        "i = 0",
        "while i < len(path_p) and i < len(path_q) and path_p[i] == path_q[i]:",
        "    i += 1",
        "return path_p[i - 1]",
      ],
      code: `def lca(root, p, q):
    def path_to(node, target):
        if node is None:
            return None
        if node == target:
            return [node]
        for child in (node.left, node.right):
            rest = path_to(child, target)
            if rest:
                return [node] + rest
        return None

    path_p = path_to(root, p)
    path_q = path_to(root, q)
    i = 0
    while i < len(path_p) and i < len(path_q) and path_p[i] == path_q[i]:
        i += 1
    return path_p[i - 1]`,
      steps: [
        {
          title: "Find both root paths by DFS",
          body:
            "The ancestors of a node are exactly the nodes on the path from the root to it. So find the path to `p` and the path to `q`, then walk them side by side: the LCA is the last node they share.\n\nWithout BST ordering, the path must be found by plain DFS: try the left subtree, then the right, and prepend each node on the way back up. Level order of the tree is 3 · 5 1 · 6 2 0 8 · ∅ ∅ 7 4: 3 is the root, 5 and 1 are its children; 5's children are 6 and 2 (and 2's are 7 and 4); 1's children are 0 and 8.",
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
              caption: "3 at the root: 5 on the left, 1 on the right",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "path_to(3, 5)", args: "looking for p", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "5" },
                { name: "q", value: "1" },
              ],
            },
          ],
        },
        {
          title: "At 3: neither None nor 5",
          body:
            "The base checks come first: `node` is not None, and `3 == 5` is false - so 3 is not the target. The for loop tries its children, left first.",
          pseudoLine: 3,
          codeLine: 5,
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
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "calc", label: "node == p?", left: "3", op: "==", right: "5", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "path_to(3, 5)", args: "try children", state: "active" }],
            },
          ],
        },
        {
          title: "Left child: 5 == 5 → [3, 5]",
          body:
            "Descend into the left child. There `5 == 5` is true, so the call returns `[5]` immediately - and the parent prepends itself: `path_p = [3, 5]`.\n\nA target on the path is found without ever exploring its siblings.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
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
              kind: "calc",
              label: "node == p?",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "return [5]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "path_to(5, 5)", args: "returns [5]", state: "returning" },
                { name: "path_to(3, 5)", args: "prepends 3", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "path_p", value: "[3, 5]", state: "found" }] },
          ],
        },
        {
          title: "Search q = 1: the left subtree fails",
          body:
            "For `q = 1` the DFS still tries the left child first - and that whole subtree (5, 6, 2, 7, 4) contains no 1, so every call under it returns None.\n\nOnly when the left attempt comes back empty does the loop move on to the right child.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "visited" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "visited" },
                { label: "4", parent: 4, side: "R", state: "visited" },
              ],
              caption: "searched first - no 1 anywhere in this subtree",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "path_to(5, 1)", args: "returns None", state: "returning" },
                { name: "path_to(3, 1)", args: "left failed → try right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Right child 1 matches → path_q = [3, 1]",
          body:
            "Now the right child: `1 == 1` is true, so it returns `[1]` and 3 prepends itself: `path_q = [3, 1]`.",
          pseudoLine: 3,
          codeLine: 6,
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
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "node == q?",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "return [1]",
            },
            { kind: "vars", items: [{ name: "path_q", value: "[3, 1]", state: "found" }] },
          ],
        },
        {
          title: "Compare index 0: 3 == 3",
          body:
            "Walk both paths from `i = 0`. `path_p[0] = 3` and `path_q[0] = 3` - equal, so 3 is a common ancestor. Advance `i` to 1.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "path_p",
              values: [3, 5],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "path_q",
              values: [3, 1],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "shared → i becomes 1",
            },
          ],
        },
        {
          title: "Index 1: 5 vs 1 → stop",
          body:
            "`path_p[1] = 5` and `path_q[1] = 1` differ - the shared prefix is over. The loop exits with `i = 1`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "path_p",
              values: [3, 5],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "path_q",
              values: [3, 1],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "5", op: "==", right: "1", result: "False", verdictText: "differ → stop" },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "Return path_p[0] = 3",
          body:
            "The last shared index is `i − 1 = 0`, so the answer is `path_p[0] = 3`.\n\nCheck: 5 lives only under 3's left child and 1 only under its right child - 3 is where the paths split. Cost: one DFS per target, O(n) time and O(h) space.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "path_p",
              values: [3, 5],
              states: { 0: "found", 1: "out" },
            },
            {
              kind: "array",
              label: "path_q",
              values: [3, 1],
              states: { 0: "found", 1: "out" },
            },
            { kind: "answer", label: "return", value: "3", sub: "deepest shared ancestor" },
          ],
        },
      ],
    },
    {
      id: "parent-pointers",
      name: "Parent pointers + ancestor set",
      tagline: "Build a parent map until both nodes are seen, mark p's ancestors, then climb from q to the first mark.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parent, stack = {root: None}, [root]",
        "while p not in parent or q not in parent:",
        "    node = stack.pop()",
        "    if node.left: parent[node.left] = node; stack.append(node.left)",
        "    if node.right: parent[node.right] = node; stack.append(node.right)",
        "ancestors = set()",
        "node = p",
        "while node: ancestors.add(node); node = parent[node]",
        "node = q",
        "while node not in ancestors: node = parent[node]",
        "return node",
      ],
      code: `def lca(root, p, q):
    parent, stack = {root: None}, [root]
    while p not in parent or q not in parent:
        node = stack.pop()
        if node.left:
            parent[node.left] = node
            stack.append(node.left)
        if node.right:
            parent[node.right] = node
            stack.append(node.right)
    ancestors = set()
    node = p
    while node:
        ancestors.add(node)
        node = parent[node]
    node = q
    while node not in ancestors:
        node = parent[node]
    return node`,
      steps: [
        {
          title: "Give every node a parent",
          body:
            "Children only point downward, so build the missing upward links: a dictionary `parent` mapping each node to its parent. A DFS stack fills it, starting from `{3: None}` and `stack = [3]`.\n\nOnce both `p` and `q` are in the map, climbing is possible: mark everything above `p`, then walk `q` upward until the first marked node - that is the LCA.",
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
              caption: "3 at the root: 5 on the left, 1 on the right",
            },
            { kind: "hash", label: "parent", entries: [{ key: "3", value: "None" }] },
            { kind: "stack", label: "stack", items: [{ value: "3" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 3: left child 5 → parent[5] = 3",
          body:
            "Take 3 off the stack. Its left child exists (5), so record the upward link `parent[5] = 3` and push 5 for later.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L", state: "compare" },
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
              label: "parent",
              entries: [
                { key: "3", value: "None" },
                { key: "5", value: "3", state: "new" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "5" }], topLabel: "top" },
          ],
        },
        {
          title: "Right child 1 → parent[1] = 3",
          body:
            "Same for the right child: `parent[1] = 3`, and 1 is pushed on top of 5.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R", state: "compare" },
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
              label: "parent",
              entries: [
                { key: "3", value: "None" },
                { key: "5", value: "3" },
                { key: "1", value: "3", state: "new" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "5" }, { value: "1" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Both in parent → stop building",
          body:
            "Check the loop condition before popping again: `5 in parent` is true and `1 in parent` is true, so `or` is false and the while loop ends.\n\nThe map has just enough links - no need to visit the rest of the tree.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "3", value: "None" },
                { key: "5", value: "3" },
                { key: "1", value: "3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p in parent", value: "True" },
                { name: "q in parent", value: "True" },
                { name: "loop", value: "stop", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Climb from p = 5: mark 5",
          body:
            "Start at p and walk up, adding every node to the `ancestors` set. First 5 itself, then its parent `parent[5] = 3`.",
          pseudoLine: 8,
          codeLine: 14,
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
            { kind: "hash", label: "ancestors", entries: [{ key: "5", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "node", value: "3" }] },
          ],
        },
        {
          title: "Mark 3, parent is None → stop",
          body:
            "Add 3, then `parent[3] = None` ends the climb: `ancestors = {5, 3}`.\n\nThese are exactly the nodes that could possibly be the LCA.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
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
              label: "ancestors",
              entries: [
                { key: "5", value: "✓" },
                { key: "3", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "From q = 1: is 1 marked? No → climb",
          body:
            "Now walk up from q, one parent at a time, stopping at the first ancestor already marked. At 1: `1` is not in `{5, 3}`, so move to `parent[1] = 3`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "compare" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R", state: "active" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "0", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "membership",
              left: "1",
              op: "∈",
              right: "{5, 3}",
              result: "False",
              verdictText: "not an ancestor → move to parent 3",
            },
            { kind: "vars", items: [{ name: "node", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Is 3 marked? Yes → return 3",
          body:
            "At 3: `3` is in `{5, 3}` - this is the first ancestor of q that is also an ancestor of p, i.e. the lowest common ancestor. Return it.\n\nBuilding the map stops early, but worst case every node is visited: O(n) time, O(n) space.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              label: "membership",
              left: "3",
              op: "∈",
              right: "{5, 3}",
              result: "True",
              verdict: "match",
              verdictText: "first common ancestor",
            },
            {
              kind: "hash",
              label: "ancestors",
              entries: [
                { key: "5", value: "✓" },
                { key: "3", value: "✓", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "recursive-postorder",
      name: "Recursive search with found flags",
      tagline: "Each subtree reports whether it found p, q or the LCA - combine left and right on the way back up.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None or root == p or root == q:",
        "    return root                  # p, q or a dead end",
        "left = lca(root.left)",
        "right = lca(root.right)",
        "if left and right:",
        "    return root                  # p and q in different subtrees",
        "return left or right             # pass up whichever was found",
      ],
      code: `def lca(root, p, q):
    if root is None or root == p or root == q:
        return root
    left = lca(root.left, p, q)
    right = lca(root.right, p, q)
    if left and right:
        return root
    return left or right`,
      steps: [
        {
          title: "One DFS, two questions",
          body:
            "Ask each subtree to report: did you find p, q, or an already-computed LCA? A node returns itself when it is p or q (a node is its own descendant), None for a dead end, and otherwise combines its two children's reports.\n\nThe key moment is the combination: if the left and right reports are **both** non-None, p and q were found in different subtrees - the current node is the LCA.",
          pseudoLine: 1,
          codeLine: 1,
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
              caption: "3 is the root; 5 and 1 its children; 5 → 6, 2; 2 → 7, 4; 1 → 0, 8",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "lca(3)", args: "p = 5, q = 1", state: "active" }],
            },
          ],
        },
        {
          title: "At 3: not None, not p, not q",
          body:
            "Evaluate the base case: 3 is not None, `3 == 5` is false, `3 == 1` is false - so recurse into both children.",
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
              pointers: [{ name: "root", node: 0 }],
            },
            { kind: "calc", label: "root == p?", left: "3", op: "==", right: "5", result: "False" },
            { kind: "calc", label: "root == q?", left: "3", op: "==", right: "1", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "lca(3)", args: "recurse left and right", state: "active" }],
            },
          ],
        },
        {
          title: "Left call: lca(5) → 5",
          body:
            "The left recursion starts at 5. Base case check: `5 == p` is true → return 5 immediately. The subtrees of 5 are never explored.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3" },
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
              kind: "calc",
              label: "root == p?",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "return 5",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lca(5)", args: "returns 5", state: "returning" },
                { name: "lca(3)", args: "waiting for right", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Right call: lca(1) → 1",
          body:
            "Same on the right: at 1, `1 == q` is true → return 1. Now the root has both reports.",
          pseudoLine: 2,
          codeLine: 3,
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
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "calc",
              label: "root == q?",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "return 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "lca(1)", args: "returns 1", state: "returning" },
                { name: "lca(3)", args: "both reports ready", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "right", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Why left or right matters: p = 7, q = 4",
          body:
            "Before combining, see a case where only one side reports. Under node 2: left finds 7, right finds 4 - both non-None, so 2 returns itself. Node 5 gets left = None, right = 2, so it returns 2. Node 3 gets left = 2, right = None, so it returns 2.\n\nWith `left or right` the single found value is passed all the way up - the LCA never gets lost.",
          pseudoLine: 7,
          codeLine: 8,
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
              caption: "7 and 4 meet at 2 - then only 2 is passed upward",
            },
            {
              kind: "vars",
              items: [
                { name: "lca(2)", value: "2 · left 7, right 4" },
                { name: "lca(5)", value: "2 · left None, right 2" },
                { name: "lca(3)", value: "2 · left 2, right None" },
              ],
            },
          ],
        },
        {
          title: "Back to the example: both found → 3",
          body:
            "With `left = 5` and `right = 1`, both are truthy → return the root 3.\n\nEach node is visited once: O(n) time, O(h) stack space - optimal for a general binary tree.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "5", parent: 0, side: "L", state: "found" },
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
                { name: "left", value: "5" },
                { name: "right", value: "1" },
                { name: "left and right", value: "True", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
