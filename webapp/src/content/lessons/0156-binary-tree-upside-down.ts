import type { Lesson } from "../../lib/types";

export const binaryTreeUpsideDown: Lesson = {
  question: 156,
  statement:
    "Given the `root` of a binary tree, flip it upside down: the leftmost node becomes the new root, each parent becomes the right child of its left child, and each parent's right child becomes that left child's left child. Return the new root.",
  example: {
    input: "root = [1, 2, 3, 4, 5]",
    output: "[4, 5, 2, null, null, 3, 1]",
    explanation:
      "4 becomes the root: 4.left = 5, 4.right = 2, 2.left = 3, 2.right = 1, and 1 becomes a leaf.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "recursive",
      name: "Recursive relink",
      tagline: "Follow the left spine down, then rewire the pointers on the way back up.",
      time: "O(n)",
      space: "O(n) call stack",
      pseudocode: [
        "helper(p, parent):",
        "    if p is None: return parent",
        "    new_root = helper(p.left, p)",
        "    if parent:",
        "        p.left = parent.right",
        "    else:",
        "        p.left = None",
        "    p.right = parent",
        "    return new_root",
        "return helper(root, None)",
      ],
      code: `def upside_down(root):
    def helper(p, parent):
        if p is None:
            return parent
        new_root = helper(p.left, p)
        if parent:
            p.left = parent.right
        else:
            p.left = None
        p.right = parent
        return new_root
    return helper(root, None)`,
      steps: [
        {
          title: "Start: helper(1, None)",
          body:
            "Flipping only rearranges pointers along the **left spine**, so recursion fits naturally. `helper(p, parent)` takes the current node and the node above it, and returns the new root of the flipped subtree.\n\nThe first call is `helper(1, None)` - the old root has no parent yet.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              caption: "L = left child · R = right child: 2 = L, 3 = R, 4 = LL, 5 = LR",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "helper(1, None)", args: "p = 1 · parent = None", state: "active" }],
            },
            { kind: "vars", items: [{ name: "p", value: "1" }, { name: "parent", value: "None" }] },
          ],
        },
        {
          title: "Descend: helper(2, 1)",
          body:
            "The new root must come from the left subtree, so the call dives left: `helper(p.left, p)` becomes `helper(2, 1)`.\n\nNothing is rewired yet - the stack just remembers that 1 is waiting for the result of 2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              pointers: [{ name: "p", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(2, 1)", args: "p = 2 · parent = 1", state: "active" },
                { name: "helper(1, None)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "p", value: "2" }, { name: "parent", value: "1" }] },
          ],
        },
        {
          title: "Descend again: helper(4, 2)",
          body:
            "2 has a left child too, so the descent continues: `helper(4, 2)`.\n\n4 is the deepest left node - the future root. Three frames are now stacked, none of them finished.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R" },
              ],
              pointers: [{ name: "p", node: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(4, 2)", args: "p = 4 · parent = 2", state: "active" },
                { name: "helper(2, 1)", args: "waiting on left", state: "waiting" },
                { name: "helper(1, None)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "p", value: "4" }, { name: "parent", value: "2" }] },
          ],
        },
        {
          title: "Base case: p is None → return 4",
          body:
            "`4.left` is `None`, so `helper(None, 4)` hits the base case and returns `parent = 4`.\n\nThat value travels back up as `new_root`: the deepest left node is the root of the flipped tree.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R" },
              ],
              caption: "4 has no left child, so the recursion stops here",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(None, 4)", args: "p = None → return parent", state: "returning" },
                { name: "helper(4, 2)", args: "waiting on left", state: "waiting" },
                { name: "helper(2, 1)", args: "waiting on left", state: "waiting" },
                { name: "helper(1, None)", args: "waiting on left", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Read 2.right = 5 → 4.left = 5",
          body:
            "Back in `helper(4, 2)`: `parent = 2` is truthy, so line 7 runs. First **read** the source: `parent.right = 2.right = 5`. Only then **write**: `4.left = 5`.\n\nThe parent's old right child becomes the left child of the node below it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R", state: "compare" },
              ],
              caption: "read 2.right = 5 → write 4.left",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(4, 2)", args: "parent = 2 is truthy", state: "active" },
                { name: "helper(2, 1)", args: "waiting", state: "waiting" },
                { name: "helper(1, None)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "parent.right (read)", value: "5" },
                { name: "4.left ← 5", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "4.right = 2",
          body:
            "The second write is `p.right = parent`: `4.right = 2`.\n\nSee the rotation: 2 used to be above 4, now 2 is 4's right child. `helper` returns 4, so `new_root` stays 4 while the stack unwinds.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "found" },
                { label: "5", parent: 1, side: "R" },
              ],
              caption: "write 4.right = 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(4, 2)", args: "returns 4", state: "returning" },
                { name: "helper(2, 1)", args: "waiting", state: "waiting" },
                { name: "helper(1, None)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "4.right ← 2", value: "2", state: "new" },
                { name: "new_root", value: "4" },
              ],
            },
          ],
        },
        {
          title: "At 2: read 1.right = 3 → 2.left = 3",
          body:
            "The next frame repeats the pattern. Read first: `parent.right = 1.right = 3`. Then write: `2.left = 3`.\n\nEach unwound frame steals its parent's right child and adopts the parent itself.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              caption: "read 1.right = 3 → write 2.left",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(2, 1)", args: "parent = 1 is truthy", state: "active" },
                { name: "helper(1, None)", args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "parent.right (read)", value: "3" },
                { name: "2.left ← 3", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2.right = 1",
          body:
            "`2.right = 1`, and the frame returns 4 again. Node 2 now carries 3 on the left and 1 on the right.\n\nOnly one frame is left: the original root.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              caption: "write 2.right = 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(2, 1)", args: "returns 4", state: "returning" },
                { name: "helper(1, None)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "2.right ← 1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Root 1: parent is None → 1.left = None",
          body:
            "The last frame has `parent = None`, so the `else` branch runs: `1.left = None`. The old edge from 1 down to 2 must disappear - 2 is now above 1 in the new tree.\n\nNext, `1.right = parent` will clear the other side.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "found" },
                { label: "5", parent: 1, side: "R" },
              ],
              caption: "write 1.left = None",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "helper(1, None)", args: "parent is None → else branch", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "parent", value: "None" },
                { name: "1.left ← None", value: "None", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the new root: 4",
          body:
            "`p.right = parent` writes `1.right = None`, and `return new_root` hands 4 back through every frame - 4 is the original leftmost node.\n\nFinal tree, level order: `[4, 5, 2, null, null, 3, 1]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "new tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "5", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 2, side: "L", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              caption: "4 at the root · 5 and 3 on the left · 2 and 1 on the right",
            },
            { kind: "answer", label: "return", value: "4", sub: "new tree [4, 5, 2, null, null, 3, 1]" },
          ],
        },
      ],
    },
    {
      id: "spine-list",
      name: "Left spine list",
      tagline: "Collect the path root → leftmost node, then relink it bottom-up from the list.",
      time: "O(n)",
      space: "O(n) for the spine",
      pseudocode: [
        "spine = nodes on the path root → ... → leftmost",
        "for i from len(spine)-1 down to 1:",
        "    node, parent = spine[i], spine[i-1]",
        "    node.left = parent.right",
        "    node.right = parent",
        "spine[0].left = None",
        "spine[0].right = None",
        "return spine[-1]",
      ],
      code: `def upside_down(root):
    if not root:
        return None
    spine = []
    p = root
    while p:
        spine.append(p)
        p = p.left
    for i in range(len(spine) - 1, 0, -1):
        node, parent = spine[i], spine[i - 1]
        node.left = parent.right
        node.right = parent
    spine[0].left = None
    spine[0].right = None
    return spine[-1]`,
      steps: [
        {
          title: "Collect the left spine: 1 → 2 → 4",
          body:
            "The new root is always the leftmost node, so start by walking `p = p.left` until it hits `None`, appending every node: `spine = [1, 2, 4]`.\n\nThe list is exactly the path from the old root to the new one, top to bottom.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "left spine",
              values: [1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "spine[-1]", index: 2 }],
              caption: "p ends at None after 4.left",
            },
            {
              kind: "vars",
              items: [
                { name: "spine", value: "[1, 2, 4]" },
                { name: "p", value: "None" },
              ],
            },
          ],
        },
        {
          title: "i = 2: node = 4, parent = 2",
          body:
            "Relink from the bottom up: `i = len(spine) - 1 = 2` first. `node = spine[2] = 4` and `parent = spine[1] = 2`.\n\nBottom-up matters - each parent's old pointers are read before anything overwrites them.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "left spine",
              values: [1, 2, 4],
              pointers: [
                { name: "parent", index: 1 },
                { name: "node", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "node", value: "4" },
                { name: "parent", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Read 2.right = 5 → 4.left = 5",
          body:
            "`node.left = parent.right` reads the parent's right child first: `2.right = 5`. Then it writes: `4.left = 5`.\n\nThe aligned arrays show where the value comes from - the right-child column under the spine.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left spine",
              values: [1, 2, 4],
              states: { 1: "active", 2: "active" },
              pointers: [
                { name: "parent", index: 1 },
                { name: "node", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "right child of each",
              values: [3, 5, "None"],
              states: { 1: "compare" },
              caption: "right children of spine[0], spine[1], spine[2]",
            },
            {
              kind: "vars",
              items: [
                { name: "2.right (read)", value: "5" },
                { name: "4.left ← 5", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "4.right = 2",
          body:
            "`node.right = parent`: `4.right = 2`. The old parent is now a child of the node that sat below it.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "left spine",
              values: [1, 2, 4],
              states: { 1: "found", 2: "active" },
              pointers: [{ name: "node", index: 2, tone: "mint" }],
              connectors: [{ from: 2, to: 1, label: "4.right = 2", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [{ name: "4.right ← 2", value: "2", state: "new" }],
            },
          ],
        },
        {
          title: "i = 1: node = 2, parent = 1",
          body:
            "Next iteration: `node = spine[1] = 2`, `parent = spine[0] = 1`.\n\nNode 1 has not been touched yet, so its right child is still the original 3.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "left spine",
              values: [1, 2, 4],
              states: { 2: "found" },
              pointers: [
                { name: "parent", index: 0 },
                { name: "node", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "node", value: "2" },
                { name: "parent", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Read 1.right = 3 → 2.left = 3",
          body:
            "Read `parent.right = 1.right = 3`, then write `2.left = 3`.\n\nNotice 4's left child 5 is untouched - it was already relinked in the previous iteration.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left spine",
              values: [1, 2, 4],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "parent", index: 0 },
                { name: "node", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "right child of each",
              values: [3, 5, "None"],
              states: { 0: "compare", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "1.right (read)", value: "3" },
                { name: "2.left ← 3", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2.right = 1",
          body:
            "`2.right = 1`. The entire spine is now flipped: every node points right at the node that used to be its parent.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "left spine",
              values: [1, 2, 4],
              states: { 2: "found", 1: "active" },
              pointers: [{ name: "node", index: 1, tone: "mint" }],
              connectors: [{ from: 1, to: 0, label: "2.right = 1", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [{ name: "2.right ← 1", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "Old root 1 becomes a leaf",
          body:
            "The loop stops at `i = 1`, so 1 still points at its old children. Clear both: `spine[0].left = None` (line 13), then `spine[0].right = None` (line 14).\n\n1 is now a leaf at the bottom of the new tree.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "left spine",
              values: [1, 2, 4],
              states: { 0: "active", 1: "found", 2: "found" },
              pointers: [{ name: "spine[0]", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "1.left ← None", value: "None", state: "new" },
                { name: "1.right ← None", value: "None", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the leftmost node: 4",
          body:
            "`return spine[-1]` hands back 4, the node that was deepest on the left.\n\nSame answer as the recursive version - the only extra memory is the spine list.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "new tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "5", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 2, side: "L", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "[4, 5, 2, null, null, 3, 1] · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "three-pointers",
      name: "Three pointers, one pass",
      tagline: "Walk the left spine once carrying p, parent and parent_right - no stack, no list.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "p, parent, parent_right = root, None, None",
        "while p:",
        "    left = p.left",
        "    p.left = parent_right",
        "    parent_right = p.right",
        "    p.right = parent",
        "    parent = p",
        "    p = left",
        "return parent",
      ],
      code: `def upside_down(root):
    p, parent, parent_right = root, None, None
    while p:
        left = p.left
        p.left = parent_right
        parent_right = p.right
        p.right = parent
        parent = p
        p = left
    return parent`,
      steps: [
        {
          title: "Three pointers, no stack",
          body:
            "The iterative trick: walk down the left spine once, carrying three things - `p` (current node), `parent` (the node above it) and `parent_right` (the right child of that parent).\n\nEach step rewires the current node and hands its left child the same job.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              pointers: [{ name: "p", node: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "1" },
                { name: "parent", value: "None" },
                { name: "parent_right", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Save the way down: left = 2",
          body:
            "Before overwriting anything, remember where to continue: `left = p.left = 2`.\n\nThis saved value is the only breadcrumb the loop needs.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              pointers: [{ name: "p", node: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "1" },
                { name: "left", value: "2", state: "new" },
                { name: "parent_right", value: "None" },
              ],
            },
          ],
        },
        {
          title: "1.left = parent_right = None",
          body:
            "`p.left = parent_right` cuts 1 off from its left subtree - that subtree becomes the new root, so 1 must stop pointing at it.\n\n`parent_right` is still `None`, so the write is `1.left = None`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              pointers: [{ name: "p", node: 0 }],
              caption: "write 1.left = None",
            },
            {
              kind: "vars",
              items: [{ name: "1.left ← None", value: "None", state: "new" }],
            },
          ],
        },
        {
          title: "Read 1.right = 3 into parent_right",
          body:
            "Now save the other child: `parent_right = p.right = 3`. It must be read **before** the next line overwrites `p.right`.\n\nThis 3 is what node 2 will adopt as its left child.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              pointers: [{ name: "p", node: 0 }],
              caption: "read 1.right = 3",
            },
            {
              kind: "vars",
              items: [{ name: "parent_right ← 3", value: "3", state: "new" }],
            },
          ],
        },
        {
          title: "1.right = parent = None",
          body:
            "`p.right = parent` with `parent = None`: `1.right = None`.\n\nNode 1 has no children in the new tree - it is the first finished node.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R", state: "compare" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              caption: "write 1.right = None",
            },
            {
              kind: "vars",
              items: [{ name: "1.right ← None", value: "None", state: "new" }],
            },
          ],
        },
        {
          title: "Advance: parent = 1, p = 2",
          body:
            "`parent = p` makes 1 the parent for the next round, then `p = left` moves down to 2.\n\nEverything the loop needs is now in the three pointers.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              pointers: [{ name: "p", node: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "parent", value: "1", state: "new" },
                { name: "p", value: "2", state: "new" },
                { name: "parent_right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "At 2: 2.left = parent_right = 3",
          body:
            "Second iteration. `left = 2.left = 4` is saved, then `2.left = parent_right` writes the 3 saved one step ago.\n\nThis is why `parent_right` exists: the right child of the parent has to survive until the child below can adopt it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R", state: "found" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R" },
              ],
              pointers: [{ name: "p", node: 1 }],
              caption: "write 2.left = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "2.left ← 3", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Save 2.right = 5",
          body:
            "`parent_right = p.right = 5` - the next node (4) will adopt this as its left child.\n\nThe value 3 is no longer needed, so it is overwritten.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L" },
                { label: "5", parent: 1, side: "R", state: "compare" },
              ],
              pointers: [{ name: "p", node: 1 }],
              caption: "read 2.right = 5",
            },
            {
              kind: "vars",
              items: [{ name: "parent_right ← 5", value: "5", state: "new" }],
            },
          ],
        },
        {
          title: "2.right = 1, advance to 4",
          body:
            "`2.right = parent` links 2 above 1, then `parent = 2` and `p = left = 4`.\n\nThe new tree so far is rooted at 2: left 3, right 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R" },
              ],
              pointers: [{ name: "p", node: 3 }],
              caption: "write 2.right = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "2.right ← 1", value: "1", state: "new" },
                { name: "parent", value: "2" },
                { name: "p", value: "4" },
              ],
            },
          ],
        },
        {
          title: "At 4: 4.left = 5",
          body:
            "Last iteration. Save `left = 4.left = None`, then `4.left = parent_right = 5`.\n\n`parent_right` then becomes `4.right = None` - there is no next node to hand it to.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "active" },
                { label: "5", parent: 1, side: "R", state: "found" },
              ],
              pointers: [{ name: "p", node: 3 }],
              caption: "write 4.left = 5",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "None" },
                { name: "4.left ← 5", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "4.right = 2, p becomes None",
          body:
            "`4.right = parent = 2`, then `parent = 4` and `p = left = None` - the loop ends.\n\nEvery node was visited once and each pointer written once.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "L", state: "found" },
                { label: "5", parent: 1, side: "R" },
              ],
              caption: "write 4.right = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "4.right ← 2", value: "2", state: "new" },
                { name: "p", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Return parent = 4",
          body:
            "`return parent` - after the last iteration `parent` holds 4, the leftmost node and the new root.\n\nFinal tree, level order: `[4, 5, 2, null, null, 3, 1]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "new tree",
              nodes: [
                { label: "4", state: "found" },
                { label: "5", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 2, side: "L", state: "found" },
                { label: "1", parent: 2, side: "R", state: "found" },
              ],
              caption: "same result · no stack, no list",
            },
            { kind: "answer", label: "return", value: "4", sub: "[4, 5, 2, null, null, 3, 1] · O(1) space" },
          ],
        },
      ],
    },
  ],
};
