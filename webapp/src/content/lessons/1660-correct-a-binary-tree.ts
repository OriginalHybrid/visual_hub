import type { Lesson } from "../../lib/types";

const TREE = [8, 3, 1, 7, "·", 9, 4, 2, "·", "·", "·", "·", "·", 5, 6];
const EDGES = [
  { from: 0, to: 1 },
  { from: 0, to: 2 },
  { from: 1, to: 3 },
  { from: 2, to: 5 },
  { from: 2, to: 6 },
  { from: 3, to: 7 },
  { from: 6, to: 13 },
  { from: 6, to: 14 },
];
const BAD_EDGE = { from: 3, to: 6, label: "7.right", tone: "accent" as const };

export const correctABinaryTree: Lesson = {
  question: 1660,
  statement:
    "You have a binary tree with a small defect: exactly one invalid node has its right child pointing to another node at the same depth, to its right. Given the `root` of the tree, remove the invalid node and everything underneath it (the node it wrongly points to stays), then return the corrected root.",
  example: {
    input: "root = [8, 3, 1, 7, null, 9, 4, 2, null, null, null, 5, 6], fromNode = 7, toNode = 4",
    output: "[8, 3, 1, null, null, 9, 4, null, null, 5, 6]",
    explanation:
      "Node 7's right child points at node 4 on the same level. Removing 7 also removes its subtree (node 2), leaving 3 without children.",
  },
  tags: ["Tree", "Breadth-First Search", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "bfs-levels",
      name: "BFS level by level",
      tagline: "Walk one level at a time - the bad right edge always points inside the level you are holding.",
      time: "O(n)",
      space: "O(w)",
      pseudocode: [
        "level = {root: None}              # node -> parent",
        "while level:",
        "    next_level = {}",
        "    for node, parent in level:",
        "        if node.right in level:  # the bad edge points into this level",
        "            detach node from parent",
        "            return root",
        "        add node.left, node.right to next_level",
        "    level = next_level",
        "return root",
      ],
      code: `def correctBinaryTree(root):
    level = {root: None}                 # node -> parent
    while level:
        next_level = {}
        for node, parent in level.items():
            if node.right in level:      # bad edge: points inside this level
                if parent.left is node:
                    parent.left = None
                else:
                    parent.right = None
                return root
            if node.left:
                next_level[node.left] = node
            if node.right:
                next_level[node.right] = node
        level = next_level
    return root`,
      steps: [
        {
          title: "A right child pointing sideways",
          body:
            "One node's right pointer aims at a node on the **same level**, to its right. A level-order walk is the natural detector: hold the whole current level in a dict `node -> parent`, and a `node.right` that is already a key of that dict is exactly the bad edge.\n\nExample tree: `[8, 3, 1, 7, null, 9, 4, 2, null, null, null, 5, 6]` with `7.right = 4`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: [...EDGES, BAD_EDGE],
              states: { 3: "active", 6: "compare" },
              caption: "children of i are 2i+1 and 2i+2; the extra arc is the invalid 7.right → 4",
            },
            {
              kind: "vars",
              items: [
                { name: "fromNode", value: "7" },
                { name: "toNode", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Level 0: {8}",
          body:
            "Start with `level = {8: None}`. Node 8's right child is 1 - is 1 in the level dict? No, the dict holds only 8. A legitimate edge: a child is never on its parent's level.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "active", 2: "compare" },
            },
            {
              kind: "hash",
              label: "level",
              entries: [{ key: "8", value: "parent: None", state: "active" }],
            },
          ],
        },
        {
          title: "Queue 3 and 1",
          body:
            "Both children of 8 are fine, so store them for the next round with their parent: `next_level = {3: 8, 1: 8}`. Then `level = next_level` and the loop continues one depth lower.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "visited", 1: "active", 2: "active" },
            },
            {
              kind: "hash",
              label: "next_level",
              entries: [
                { key: "3", value: "parent: 8", state: "new" },
                { key: "1", value: "parent: 8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Level 1: {3, 1}",
          body:
            "Process 3: its right child is None - nothing to check. Process 1: `1.right = 4`, and 4 is **not** in `{3, 1}` - it is a child, one level deeper - so this edge is legitimate too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "visited", 1: "active", 2: "active", 6: "compare" },
            },
            {
              kind: "hash",
              label: "level",
              entries: [
                { key: "3", value: "parent: 8", state: "active" },
                { key: "1", value: "parent: 8", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "1.right", value: "4" }, { name: "4 in level?", value: "no" }] },
          ],
        },
        {
          title: "Queue 7, 9 and 4",
          body:
            "Queue every child of this level with its parent: 7 under 3, then 9 and 4 under 1. `level` becomes `{7: 3, 9: 1, 4: 1}`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 5: "active", 6: "active" },
            },
            {
              kind: "hash",
              label: "next_level",
              entries: [
                { key: "7", value: "parent: 3", state: "new" },
                { key: "9", value: "parent: 1", state: "new" },
                { key: "4", value: "parent: 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Level 2: 7.right = 4 is inside",
          body:
            "Now `level = {7: 3, 9: 1, 4: 1}`. Process 7 first: `7.right` is 4, and 4 **is a key of this very level dict** - a node at the same depth. That is the defect. (9 and 4 would be processed later, but we never get there.)",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: [...EDGES, BAD_EDGE],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 6: "found" },
            },
            {
              kind: "hash",
              label: "level",
              entries: [
                { key: "7", value: "parent: 3", state: "active" },
                { key: "9", value: "parent: 1" },
                { key: "4", value: "parent: 1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "node.right", value: "4" }, { name: "4 in level?", value: "yes → defect" }] },
          ],
        },
        {
          title: "Detach 7 from its parent 3",
          body:
            "The recorded parent of 7 is 3, and `3.left is 7`, so set `3.left = None`. Everything under 7 - here node 2 - disappears with it, while 4 (the wrongly pointed-to node) is untouched.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 7: "out" },
              caption: "7 and its subtree are cut away; 3 stays",
            },
            { kind: "vars", items: [{ name: "parent", value: "3" }, { name: "3.left", value: "None" }] },
          ],
        },
        {
          title: "Return the corrected root",
          body:
            "The tree is now `[8, 3, 1, null, null, 9, 4, null, null, 5, 6]` and the function returns the root 8. One level-order pass, O(n) time and O(w) space for the widest level.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[8, 3, 1, null, null, 9, 4, null, null, 5, 6]",
              sub: "7 and its subtree removed",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-right-first",
      name: "Right-first DFS",
      tagline: "The bad edge always aims right, so a DFS that goes right before left reaches the target first.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "visited = set()",
        "dfs(node):",
        "    if node is None or node.right in visited:",
        "        return None",
        "    visited.add(node)",
        "    node.right = dfs(node.right)",
        "    node.left = dfs(node.left)",
        "    return node",
        "return dfs(root)",
      ],
      code: `def correctBinaryTree(root):
    visited = set()
    def dfs(node):
        if not node or node.right in visited:
            return None
        visited.add(node)
        node.right = dfs(node.right)
        node.left = dfs(node.left)
        return node
    return dfs(root)`,
      steps: [
        {
          title: "Right before left",
          body:
            "The bad pointer always aims **right**, at a node on the same depth. In a preorder that visits the right subtree first, the node it points at sits further right, so it is visited **before** the node pointing at it.\n\nThat gives a one-line test: if `node.right` is already in `visited`, this node is invalid. Trace the same tree, starting `dfs(8)`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: [...EDGES, BAD_EDGE],
              states: { 0: "active" },
              caption: "right-first order: 8, 1, 4, 6, 5, 9, 3, then 7 is rejected",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(8)", args: "node = 8", state: "active" }],
            },
          ],
        },
        {
          title: "dfs(8) → right: dfs(1)",
          body:
            "8 is not visited and its right child 1 is unseen, so mark 8 and recurse right. `dfs(8)` waits for the result.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "visited", 2: "active" },
            },
            { kind: "hash", label: "visited", entries: [{ key: "8", value: "visited" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: "node = 1", state: "active" },
                { name: "dfs(8)", args: "waiting on right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(1) → right: dfs(4)",
          body:
            "Same move at 1: its right child 4 is unseen, so mark 1 and descend right.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "visited", 2: "visited", 6: "active" },
            },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "8", value: "visited" },
                { key: "1", value: "visited" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: "node = 4", state: "active" },
                { name: "dfs(1)", args: "waiting on right", state: "waiting" },
                { name: "dfs(8)", args: "waiting on right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(4) → right: dfs(6)",
          body:
            "Mark 4 and go right to 6. Note 4 is already in `visited` - that will matter later, when 7 points at it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "visited", 2: "visited", 6: "visited", 14: "active" },
            },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "8", value: "visited" },
                { key: "1", value: "visited" },
                { key: "4", value: "visited" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", args: "node = 6", state: "active" },
                { name: "dfs(4)", args: "waiting on right", state: "waiting" },
                { name: "dfs(1)", args: "waiting on right", state: "waiting" },
                { name: "dfs(8)", args: "waiting on right", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "6 is a leaf → 4's left: dfs(5)",
          body:
            "`dfs(6)` marks 6 and both of its recursive calls return None immediately. Back in `dfs(4)`, the result 6 is written back to `4.right`, and then the left call visits 5, another leaf.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "visited", 2: "visited", 6: "visited", 14: "visited", 13: "active" },
            },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "8", value: "visited" },
                { key: "1", value: "visited" },
                { key: "4", value: "visited" },
                { key: "6", value: "visited" },
                { key: "5", value: "visited" },
              ],
            },
          ],
        },
        {
          title: "Back at 1 → left child 9",
          body:
            "The whole right side of 1 is done, so `1.right = 4` is written back and the left call visits 9.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "visited", 2: "visited", 5: "active", 6: "visited", 13: "visited", 14: "visited" },
            },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "8", value: "visited" },
                { key: "1", value: "visited" },
                { key: "4", value: "visited" },
                { key: "6", value: "visited" },
                { key: "5", value: "visited" },
                { key: "9", value: "visited", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back at 8 → left subtree: 3",
          body:
            "The right subtree of the root is finished. Now `dfs(8)` takes its left branch, `dfs(3)`. 3's right child is None, so it immediately descends left to 7.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "visited", 1: "active", 2: "visited", 5: "visited", 6: "visited", 13: "visited", 14: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "node = 3", state: "active" },
                { name: "dfs(8)", args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(3): right is None → dfs(7)",
          body:
            "`None` is never in `visited`, so 3 is marked and the empty right call returns. The left call now reaches 7 - the invalid node.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 5: "visited", 6: "visited", 13: "visited", 14: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: "node = 7", state: "active" },
                { name: "dfs(3)", args: "waiting on left", state: "waiting" },
                { name: "dfs(8)", args: "waiting on left", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(7): 7.right = 4 already visited → None",
          body:
            "Here is the catch: `7.right` is 4, and 4 was visited long ago on the right side. The guard `node.right in visited` fires before 7 is ever marked, and returns None.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: [...EDGES, BAD_EDGE],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 5: "visited", 6: "found", 13: "visited", 14: "visited" },
            },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "8", value: "visited" },
                { key: "1", value: "visited" },
                { key: "4", value: "visited", state: "found" },
                { key: "6", value: "visited" },
                { key: "5", value: "visited" },
                { key: "9", value: "visited" },
                { key: "3", value: "visited" },
              ],
            },
            { kind: "vars", items: [{ name: "node", value: "7" }, { name: "node.right", value: "4" }, { name: "4 in visited?", value: "yes" }] },
          ],
        },
        {
          title: "3.left = None → corrected",
          body:
            "The None propagates: `3.left = None`, so 7 and its subtree (2) are gone, and the root is returned unchanged. The same set-based test would work in any traversal order, as long as the target is seen first - right-first guarantees that.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (heap positions)",
              values: TREE,
              connectors: EDGES,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 7: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[8, 3, 1, null, null, 9, 4, null, null, 5, 6]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
