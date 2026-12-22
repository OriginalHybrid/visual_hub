import type { Lesson } from "../../lib/types";

export const changeTheRootOfABinaryTree: Lesson = {
  question: 1666,
  statement:
    "Given the `root` of a binary tree and a `leaf` node, reroot the tree so that `leaf` becomes the new root. Walking up the `leaf → root` path, each node becomes the parent of its former parent: the old parent becomes its left child, and an existing left child moves to the right. Return the new root.",
  example: {
    input: "root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], leaf = 7",
    output: "[7, 2, null, 5, 4, 3, 6, null, null, null, 1, null, null, 0, 8]",
    explanation: "The path 7 → 2 → 5 → 3 is reversed: 7 becomes the root and each former parent hangs below it as a left child.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "path-rebuild",
      name: "Path rebuild",
      tagline: "Collect the leaf → root chain, then rewire each node's children from the path array.",
      time: "O(h)",
      space: "O(h)",
      pseudocode: [
        "path = []                    # leaf → root",
        "node = leaf",
        "while node:",
        "    path.append(node)",
        "    node = node.parent",
        "for i, node in enumerate(path):",
        "    below = path[i-1] if i > 0 else None",
        "    above = path[i+1] if i+1 < len(path) else None",
        "    node.parent = below",
        "    if above is None:        # old root keeps its other child",
        "        if node.left == below: node.left = None",
        "        else: node.right = None",
        "    else:",
        "        other = node.left if node.left != below else node.right",
        "        node.left, node.right = above, other",
        "return leaf",
      ],
      code: `def flip(root, leaf):
    path = []
    node = leaf
    while node:
        path.append(node)
        node = node.parent
    for i, node in enumerate(path):
        below = path[i - 1] if i > 0 else None
        above = path[i + 1] if i + 1 < len(path) else None
        node.parent = below
        if above is None:
            if node.left == below:
                node.left = None
            else:
                node.right = None
        else:
            other = node.left if node.left != below else node.right
            node.left, node.right = above, other
    return leaf`,
      steps: [
        {
          title: "Climb from 7 to the root",
          body:
            "Only the nodes on the `leaf → root` path change: each of them hands its old parent a new place, and every off-path subtree is simply re-hung. Collect the chain first by following `parent` pointers from 7.\n\nThe chain is 7 → 2 → 5 → 3, and 3.parent is `None`, so the path is `[7, 2, 5, 3]` - four nodes with the old root last.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "visited", 1: "visited", 4: "visited", 9: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right); · marks a missing node",
            },
            {
              kind: "list",
              label: "path (leaf → root)",
              nodes: [7, 2, 5, 3],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "nodes on path", value: "4" }] },
          ],
        },
        {
          title: "i = 0 · 7 becomes the root",
          body:
            "Walk the path with `i`. `below` is the already-rewired node under the current one, `above` is the next node up: for i = 0, below = `None` and above = 2.\n\nSet `7.parent = None`. Then the child bookkeeping: 7.left is `None` (equal to below), so `other = 7.right = None`; finally `7.left, 7.right = 2, None`.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "path",
              nodes: [7, 2, 5, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "new children (left · right)",
              entries: [{ key: "7", value: "left 2 · right –", state: "new" }],
            },
            { kind: "vars", items: [{ name: "below", value: "None" }, { name: "above", value: "2" }] },
          ],
        },
        {
          title: "i = 1 · 2's leftover child is 4",
          body:
            "Now below = 7 and above = 5. Node 2 has children 7 (left) and 4 (right). Since 7 is the path child that was just rebuilt, the leftover is `other = 4`.\n\nThat subtree must not be dropped - it will move to the right side.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "path",
              nodes: [7, 2, 5, 3],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "old children (left · right)",
              entries: [
                { key: "7", value: "left – · right –", state: "muted" },
                { key: "2", value: "left 7 · right 4", state: "active" },
                { key: "5", value: "left 6 · right 2" },
                { key: "3", value: "left 5 · right 1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "below", value: "7" },
                { name: "above", value: "5" },
                { name: "other", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · 2.left = 5, 2.right = 4",
          body:
            "Assign `2.left, 2.right = above, other` → 5 becomes the left child and the kept subtree 4 stays on the right. `2.parent` is set to 7 as well.\n\nThe rebuilt chain now reads 7 → 2.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "path",
              nodes: [7, 2, 5, 3],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "new children (left · right)",
              entries: [
                { key: "7", value: "left 2 · right –", state: "found" },
                { key: "2", value: "left 5 · right 4", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "below", value: "7" }, { name: "above", value: "5" }] },
          ],
        },
        {
          title: "i = 2 · 5's leftover child is 6",
          body:
            "below = 2 and above = 3. Node 5 has children 6 (left) and 2 (right). This time the path child sits on the right, so the leftover is the left child: `other = 6`.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "path",
              nodes: [7, 2, 5, 3],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "old children (left · right)",
              entries: [
                { key: "7", value: "left – · right –", state: "muted" },
                { key: "2", value: "left 7 · right 4", state: "muted" },
                { key: "5", value: "left 6 · right 2", state: "active" },
                { key: "3", value: "left 5 · right 1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "below", value: "2" },
                { name: "above", value: "3" },
                { name: "other", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · 5.left = 3, 5.right = 6",
          body:
            "`5.left, 5.right = 3, 6`: the old parent 3 becomes 5's left child and the kept subtree 6 slides to the right.\n\nEvery non-root path node now has its final children.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "path",
              nodes: [7, 2, 5, 3],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "new children (left · right)",
              entries: [
                { key: "7", value: "left 2 · right –", state: "found" },
                { key: "2", value: "left 5 · right 4", state: "found" },
                { key: "5", value: "left 3 · right 6", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "below", value: "2" }, { name: "above", value: "3" }] },
          ],
        },
        {
          title: "i = 3 · the old root only detaches",
          body:
            "The last path node is the old root: below = 5 and above = `None`. Nothing sits above it, so only the path child is cleared: 3.left == 5 → `3.left = None`.\n\nIts other child 1 keeps its original side - 3.right stays 1 - and 3.parent points to 5.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "path",
              nodes: [7, 2, 5, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "active", 1: "visited", 4: "visited", 9: "visited" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "hash",
              label: "old children (left · right)",
              entries: [{ key: "3", value: "left 5 · right 1", state: "active" }],
            },
            { kind: "vars", items: [{ name: "below", value: "5" }, { name: "above", value: "None" }] },
          ],
        },
        {
          title: "Return 7, the new root",
          body:
            "Every path edge is reversed, so 7 is the root and each former parent hangs below its child. The off-path subtrees 4, 6 and 1 were never lost.\n\nFinal level order: `[7,2,null,5,4,3,6,null,null,null,1,null,null,0,8]`.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "rerooted tree (level order)",
              values: [7, 2, "·", 5, 4, 3, 6, "·", "·", "·", 1, "·", "·", 0, 8],
              states: { 0: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 5 },
                { from: 3, to: 6 },
                { from: 5, to: 10 },
                { from: 10, to: 13 },
                { from: 10, to: 14 },
              ],
              caption: "canonical level order - connectors show the actual parent → child links",
            },
            { kind: "answer", label: "return", value: "7", sub: "root of the rerooted tree" },
          ],
        },
      ],
    },
    {
      id: "recursive-reroot",
      name: "Recursive reroot",
      tagline: "Same rewiring, expressed as a recursion that walks up the parent chain.",
      time: "O(h)",
      space: "O(h)",
      pseudocode: [
        "reroot(node, parent):",
        "    old = node.parent",
        "    node.parent = parent",
        "    if node.left == parent: node.left = None",
        "    else: node.right = None",
        "    if old is None: return",
        "    if node.left: node.right = node.left",
        "    node.left = old",
        "    reroot(old, node)",
        "flip(root, leaf):",
        "    reroot(leaf, None)",
        "    return leaf",
      ],
      code: `def flip(root, leaf):
    def reroot(node, parent):
        old = node.parent
        node.parent = parent
        if node.left == parent:
            node.left = None
        else:
            node.right = None
        if old is None:
            return
        if node.left:
            node.right = node.left
        node.left = old
        reroot(old, node)
    reroot(leaf, None)
    return leaf`,
      steps: [
        {
          title: "Call reroot(7, None)",
          body:
            "The recursive version keeps the same information in the call stack instead of loop variables. The first call is `reroot(7, None)`: `node = 7` and the node that will become its parent is `None`.\n\nEach frame hands its old parent to the next frame as the new `parent`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 9: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "reroot(7, None)", args: "node = 7", state: "active" }],
            },
          ],
        },
        {
          title: "7 · remember the old parent",
          body:
            "Save `old = node.parent` → `old = 2`. That is the node we are about to climb into - the edge 7 ↔ 2 is the one being reversed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "reroot(7, None)", args: "old = 2", state: "active" }],
            },
            { kind: "vars", items: [{ name: "old", value: "2", state: "new" }, { name: "parent", value: "None" }] },
          ],
        },
        {
          title: "7 · parent := None",
          body:
            "`node.parent = parent` → `7.parent = None`, so 7 is now the root. Every later frame repeats the same swap with its own pair.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "reroot(7, None)", args: "7.parent = None", state: "active" }],
            },
            { kind: "vars", items: [{ name: "old", value: "2" }, { name: "parent", value: "None", state: "found" }] },
          ],
        },
        {
          title: "7 · detach the path child",
          body:
            "The child we came from must be removed from 7: `if node.left == parent` → 7.left is `None` and parent is `None`, so `7.left = None`.\n\nOnly that child is cleared - the other child, if any, is handled on the next line.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "reroot(7, None)", args: "left child cleared", state: "active" }],
            },
            {
              kind: "hash",
              label: "7's children (left · right)",
              entries: [{ key: "7", value: "left – · right –", state: "active" }],
            },
          ],
        },
        {
          title: "7 · adopt 2 and recurse",
          body:
            "`if node.left:` - after the detach 7 has no children, so nothing shifts. Then `7.left = old` → `7.left = 2`, and `reroot(2, 7)` is called.\n\nThe frame for 7 now waits.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 9: "visited", 4: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reroot(2, 7)", args: "node = 2", state: "active" },
                { name: "reroot(7, None)", args: "waiting on reroot(2, 7)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 · detach 7 from the left",
          body:
            "In the new frame: old = 5 and parent = 7, and `2.parent` becomes 7. Node 2's left child is 7 - the path child - so `2.left = None`.\n\nIts right child 4 is untouched.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reroot(2, 7)", args: "old = 5", state: "active" },
                { name: "reroot(7, None)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "old", value: "5" }, { name: "parent", value: "7" }] },
            {
              kind: "hash",
              label: "2's children (left · right)",
              entries: [{ key: "2", value: "left – · right 4", state: "active" }],
            },
          ],
        },
        {
          title: "2 · adopt 5, recurse",
          body:
            "There is no leftover left child, so no shift. `2.left = old` → `2.left = 5`, then `reroot(5, 2)` is called and 2 starts waiting.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reroot(5, 2)", args: "node = 5", state: "active" },
                { name: "reroot(2, 7)", args: "waiting", state: "waiting" },
                { name: "reroot(7, None)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "new children (left · right)",
              entries: [
                { key: "7", value: "left 2 · right –", state: "found" },
                { key: "2", value: "left 5 · right 4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "5 · clear the right child",
          body:
            "Frame for 5: old = 3 and parent = 2. Its left child 6 is **not** the path child - 5.right = 2 is - so the `else` branch clears the right child: `5.right = None`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reroot(5, 2)", args: "old = 3", state: "active" },
                { name: "reroot(2, 7)", args: "waiting", state: "waiting" },
                { name: "reroot(7, None)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "old", value: "3" }, { name: "parent", value: "2" }] },
            {
              kind: "hash",
              label: "5's children (left · right)",
              entries: [{ key: "5", value: "left 6 · right –", state: "active" }],
            },
          ],
        },
        {
          title: "5 · move 6 to the right",
          body:
            "`if node.left:` is now true (6), so `5.right = 5.left` → 6 moves to the right side. The subtree survives - it just changes side.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reroot(5, 2)", args: "6 moved right", state: "active" },
                { name: "reroot(2, 7)", args: "waiting", state: "waiting" },
                { name: "reroot(7, None)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "5's children (left · right)",
              entries: [{ key: "5", value: "right = 6 (from left)", state: "new" }],
            },
          ],
        },
        {
          title: "5 · adopt 3, recurse",
          body:
            "`5.left = old` → `5.left = 3`, and `reroot(3, 5)` starts. The path is fully walked - 3 is the old root.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reroot(3, 5)", args: "node = 3", state: "active" },
                { name: "reroot(5, 2)", args: "waiting", state: "waiting" },
                { name: "reroot(2, 7)", args: "waiting", state: "waiting" },
                { name: "reroot(7, None)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "new children (left · right)",
              entries: [
                { key: "7", value: "left 2 · right –", state: "found" },
                { key: "2", value: "left 5 · right 4", state: "found" },
                { key: "5", value: "left 3 · right 6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3 · base case: old is None",
          body:
            "Frame for 3: `old = 3.parent = None`, and `3.parent = 5`. The detach still runs first (3.left == 5 → `3.left = None`, keeping 3.right = 1), then `if old is None: return`.\n\nNo further call is made - the recursion unwinds and every waiting frame simply finishes.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "reroot(3, 5)", args: "old is None → return", state: "returning" },
                { name: "reroot(5, 2)", args: "unwinding", state: "waiting" },
                { name: "reroot(2, 7)", args: "unwinding", state: "waiting" },
                { name: "reroot(7, None)", args: "unwinding", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "active", 1: "visited", 4: "visited", 9: "visited" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
          ],
        },
        {
          title: "Return 7",
          body:
            "`flip` returns the leaf, now the root. The recursion used O(h) stack space for h path nodes - the iterative version removes even that.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "7", sub: "O(h) time · O(h) call stack" }],
        },
      ],
    },
    {
      id: "pointer-reroot",
      name: "Pointer rerooting",
      tagline: "Reverse the path in place with curr, parent and child - no path array, no stack.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "curr, parent = leaf, None",
        "while True:",
        "    child = curr.parent        # next node up the path",
        "    curr.parent = parent",
        "    if curr.left == parent: curr.left = None",
        "    else: curr.right = None",
        "    if curr == root: break",
        "    if curr.left: curr.right = curr.left",
        "    curr.left = child",
        "    curr, parent = child, curr",
        "return leaf",
      ],
      code: `def flip(root, leaf):
    curr, parent = leaf, None
    while True:
        child = curr.parent
        curr.parent = parent
        if curr.left == parent:
            curr.left = None
        else:
            curr.right = None
        if curr == root:
            break
        if curr.left:
            curr.right = curr.left
        curr.left = child
        curr, parent = child, curr
    return leaf`,
      steps: [
        {
          title: "Two pointers, no stack",
          body:
            "The iterative version keeps exactly what the recursion kept in frames: `curr` (the node being rerooted) and `parent` (the node that will become its left child).\n\nInvariant: everything below `curr` is already rerooted. Start at the leaf: `curr = 7`, `parent = None`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 9: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "curr", value: "7" }, { name: "parent", value: "None" }],
            },
          ],
        },
        {
          title: "7 · save child = 2",
          body:
            "`child = curr.parent` → 2. This is the only link to the rest of the tree, so it is saved before the parent pointer is overwritten.\n\nThen `curr.parent = parent` → `7.parent = None`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "parent chain",
              nodes: [7, 2, 5, 3],
              states: { 0: "active" },
              pointers: [{ name: "curr", index: 0 }, { name: "child", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "child", value: "2", state: "new" }, { name: "parent", value: "None" }] },
          ],
        },
        {
          title: "7 · detach the path child",
          body:
            "`curr.left == parent`? 7.left is `None` and parent is `None` → yes, so `curr.left = None` (a no-op for a leaf).\n\nHad the path child been on the right, the right child would be cleared instead.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "7's children (left · right)",
              entries: [{ key: "7", value: "left – · right –", state: "active" }],
            },
            { kind: "vars", items: [{ name: "curr", value: "7" }, { name: "parent", value: "None" }] },
          ],
        },
        {
          title: "7 · adopt 2 and advance",
          body:
            "`if curr.left:` - nothing left, so no shift. `curr.left = child` → `7.left = 2`, then advance: `curr, parent = 2, 7`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "parent chain",
              nodes: [7, 2, 5, 3],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "parent", index: 0, tone: "mint" }, { name: "curr", index: 1 }],
            },
            { kind: "vars", items: [{ name: "curr", value: "2" }, { name: "parent", value: "7" }] },
          ],
        },
        {
          title: "2 · save child = 5",
          body: "Next node: `child = 2.parent = 5`, and `2.parent = 7`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "list",
              label: "parent chain",
              nodes: [7, 2, 5, 3],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "curr", index: 1 }, { name: "child", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "child", value: "5", state: "new" }, { name: "parent", value: "7" }] },
          ],
        },
        {
          title: "2 · detach 7 from the left",
          body: "2.left == 7 == parent → `2.left = None`. The right child 4 stays for now.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "2's children (left · right)",
              entries: [{ key: "2", value: "left – · right 4", state: "active" }],
            },
            { kind: "vars", items: [{ name: "curr", value: "2" }, { name: "parent", value: "7" }] },
          ],
        },
        {
          title: "2 · adopt 5 and advance",
          body: "No leftover left child → no shift; `2.left = 5`; advance to `curr = 5, parent = 2`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "parent chain",
              nodes: [7, 2, 5, 3],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "parent", index: 1, tone: "mint" }, { name: "curr", index: 2 }],
            },
            { kind: "vars", items: [{ name: "curr", value: "5" }, { name: "parent", value: "2" }] },
          ],
        },
        {
          title: "5 · clear the right child",
          body:
            "For 5: child = 3 and parent = 2, so `5.parent = 2`. Its left child is 6, not 2 - the path child is on the right - so the `else` branch runs: `5.right = None`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "5's children (left · right)",
              entries: [{ key: "5", value: "left 6 · right –", state: "active" }],
            },
            { kind: "vars", items: [{ name: "child", value: "3" }, { name: "parent", value: "2" }] },
          ],
        },
        {
          title: "5 · move 6 to the right",
          body:
            "`if curr.left:` is true (6), so `5.right = 5.left` → 6 moves to the right. Nothing is lost.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "5's children (left · right)",
              entries: [{ key: "5", value: "right = 6 (from left)", state: "new" }],
            },
          ],
        },
        {
          title: "5 · adopt 3 and advance",
          body: "`5.left = 3`; advance to `curr = 3, parent = 5`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "parent chain",
              nodes: [7, 2, 5, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "parent", index: 2, tone: "mint" }, { name: "curr", index: 3 }],
            },
            { kind: "vars", items: [{ name: "curr", value: "3" }, { name: "parent", value: "5" }] },
          ],
        },
        {
          title: "3 · root reached → break",
          body:
            "For 3: child = `None`, `3.parent = 5`, and 3.left == 5 → `3.left = None`. Its right child 1 keeps its side. Then `curr == root` → break.\n\nNo shift happens for the root - the loop exits before that line.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [3, 5, 1, 6, 2, 0, 8, "·", "·", 7, 4],
              states: { 0: "active", 1: "visited", 4: "visited", 9: "visited" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
                { from: 4, to: 9 },
                { from: 4, to: 10 },
              ],
            },
            { kind: "vars", items: [{ name: "curr", value: "3 = root", state: "found" }, { name: "parent", value: "5" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "Return the leaf, which is now the root. Only two pointers were ever stored - O(h) time, O(1) space.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "rerooted tree (level order)",
              values: [7, 2, "·", 5, 4, 3, 6, "·", "·", "·", 1, "·", "·", 0, 8],
              states: { 0: "found" },
              connectors: [
                { from: 0, to: 1 },
                { from: 1, to: 3 },
                { from: 1, to: 4 },
                { from: 3, to: 5 },
                { from: 3, to: 6 },
                { from: 5, to: 10 },
                { from: 10, to: 13 },
                { from: 10, to: 14 },
              ],
              caption: "canonical level order - connectors show the actual parent → child links",
            },
            { kind: "answer", label: "return", value: "7", sub: "O(h) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
