import type { CellState, Lesson, TreeNodeSpec, Widget } from "../../lib/types";

/**
 * The example BST, level order [5, 3, 6, 2, 4, null, 8, 1, null, null, null, 7, 9]:
 *
 *              5
 *         3        6
 *      2    4        8
 *   1              7   9
 */
const TREE_NODES: TreeNodeSpec[] = [
  { label: "5" },
  { label: "3", parent: 0, side: "L" },
  { label: "6", parent: 0, side: "R" },
  { label: "2", parent: 1, side: "L" },
  { label: "4", parent: 1, side: "R" },
  { label: "8", parent: 2, side: "R" },
  { label: "1", parent: 3, side: "L" },
  { label: "7", parent: 5, side: "L" },
  { label: "9", parent: 5, side: "R" },
];

/** States are keyed by node value, e.g. { "5": "active" }. */
const tree = (states: Record<string, CellState> = {}): Widget => ({
  kind: "tree",
  label: "BST",
  nodes: TREE_NODES.map((node) => ({ ...node, state: states[node.label] })),
  caption: "in-order reads 1 → 9 · left child smaller, right child larger",
});

const ALL_NODES = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

const allVisited = (extra: Record<string, CellState> = {}): Record<string, CellState> => {
  const states: Record<string, CellState> = {};
  for (const key of ALL_NODES) states[key] = "visited";
  return { ...states, ...extra };
};

const CHAIN = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const increasingOrderSearchTree: Lesson = {
  question: 897,
  statement:
    "Given the `root` of a binary search tree, rearrange it into a right-skewed tree in in-order order: the smallest value becomes the new root, every node has only a right child, and values increase from top to bottom.",
  example: {
    input: "root = [5,3,6,2,4,null,8,1,null,null,null,7,9]",
    output: "[1,null,2,null,3,null,4,null,5,null,6,null,7,null,8,null,9]",
    explanation: "In-order visits the values as 1, 2, 3, 4, 5, 6, 7, 8, 9; the result relinks them as one right chain.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Search Tree", "Recursion"],
  approaches: [
    {
      id: "collect-rebuild",
      name: "Collect then rebuild",
      tagline: "In-order the BST into a sorted list, then hang every value on a fresh right chain.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "inorder(node):",
        "    if node is None: return",
        "    inorder(node.left)",
        "    values.append(node.val)",
        "    inorder(node.right)",
        "inorder(root)",
        "dummy = TreeNode(0)",
        "cur = dummy",
        "for v in values:",
        "    cur.right = TreeNode(v)",
        "    cur = cur.right",
        "return dummy.right",
      ],
      code: `def increasing_bst(root):
    values = []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        values.append(node.val)
        inorder(node.right)
    inorder(root)
    dummy = TreeNode(0)
    cur = dummy
    for v in values:
        cur.right = TreeNode(v)
        cur = cur.right
    return dummy.right`,
      steps: [
        {
          title: "In-order is sorted",
          body:
            "In a binary search tree, in-order traversal (left → node → right) visits the values in sorted order. So the flattest plan is: collect the values, then rebuild a right-skewed tree from the sorted list.\n\nStart with an empty list at the root 5.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [tree({ "5": "active" }), { kind: "vars", items: [{ name: "values", value: "[]" }] }],
        },
        {
          title: "Dive left: 5 → 3 → 2 → 1",
          body:
            "In-order always finishes the left subtree first. From 5 the recursion descends to 3, then 2, then 1 - the leftmost node is the smallest value.\n\nThe call stack has 4 frames; `inorder(1)` runs next.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(1)", args: "node=1", state: "active" },
                { name: "inorder(2)", args: "node=2", state: "waiting" },
                { name: "inorder(3)", args: "node=3", state: "waiting" },
                { name: "inorder(5)", args: "node=5", state: "waiting" },
              ],
            },
            tree({ "5": "visited", "3": "visited", "2": "visited", "1": "active" }),
          ],
        },
        {
          title: "1 has no left child",
          body:
            "`inorder(1)` finds no left child, so it appends its own value - the first item of the sorted list.\n\nThen its (empty) right subtree returns and the frame pops.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(1)", args: "node=1", state: "returning" },
                { name: "inorder(2)", args: "node=2", state: "active" },
                { name: "inorder(3)", args: "node=3", state: "waiting" },
                { name: "inorder(5)", args: "node=5", state: "waiting" },
              ],
            },
            { kind: "array", label: "values", values: [1], states: { 0: "found" } },
            tree({ "5": "visited", "3": "visited", "2": "visited", "1": "found" }),
          ],
        },
        {
          title: "Unwind: 2, 3, 4, 5",
          body:
            "Each frame appends its node right after its left subtree: 2, then 3, then 3's right child 4, then 5.\n\nThe left half plus the root are collected - and the array stays sorted.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "values", values: [1, 2, 3, 4, 5], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" } },
            tree({ "5": "active", "3": "visited", "2": "visited", "4": "visited", "1": "visited" }),
          ],
        },
        {
          title: "Right side: 6, 7, 8, 9",
          body:
            "Finally 5's right subtree is walked the same way: 6, then 8's left child 7, then 8, then 9.\n\nThe list is exactly `[1..9]` - a sorted snapshot of the tree.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "values", values: CHAIN, states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" } },
            tree(allVisited()),
          ],
        },
        {
          title: "Build with a dummy head",
          body:
            "Rebuild from the list: a dummy node anchors the chain so appending the first value needs no special case. `cur` is the tail we attach to.\n\nThis is the price of the approach: the values list exists only to be read back.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "dummy", value: "TreeNode(0)" },
                { name: "cur", value: "dummy" },
                { name: "values", value: "[1..9]" },
              ],
            },
            { kind: "list", label: "new tree", nodes: [] },
          ],
        },
        {
          title: "Attach 1",
          body:
            "Take the next value - 1 - make a fresh node, and hang it on `cur.right`. Then `cur` moves onto it.\n\nThe dummy never appears in the answer; it only makes the first link uniform.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "values", values: CHAIN, states: { 0: "active" } },
            { kind: "list", label: "new tree", nodes: [1], pointers: [{ name: "cur", index: 0 }] },
          ],
        },
        {
          title: "Attach 2",
          body:
            "Next value 2 becomes the right child of 1, and `cur` advances again.\n\nEvery new node is a leaf with no left child - exactly the shape we want.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "values", values: CHAIN, states: { 0: "found", 1: "active" } },
            { kind: "list", label: "new tree", nodes: [1, 2], pointers: [{ name: "cur", index: 1 }] },
          ],
        },
        {
          title: "Attach 3 … 9",
          body:
            "The loop repeats for the rest of the sorted list. Each step appends one node on the right, so the tree grows as a single right chain.\n\nFinal chain: `1 → 2 → … → 9`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "array", label: "values", values: CHAIN, states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" } },
            { kind: "list", label: "new tree", nodes: CHAIN, pointers: [{ name: "cur", index: 8 }] },
          ],
        },
        {
          title: "Return dummy.right",
          body:
            "Return the node after the dummy - the smallest value, now the root. Every node has exactly one right child and no left child.\n\nTime O(n) for both walks; space O(n) for the values list.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "1 → 2 → … → 9", sub: "right-skewed BST, smallest value at the root" },
          ],
        },
      ],
    },
    {
      id: "iterative-relink",
      name: "Iterative relink",
      tagline: "A stack replays in-order, and each popped node is stitched onto the chain as it is visited.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "dummy = TreeNode(0)",
        "prev = dummy",
        "stack, cur = [], root",
        "while cur or stack:",
        "    while cur:",
        "        stack.append(cur); cur = cur.left",
        "    cur = stack.pop()",
        "    cur.left = None",
        "    prev.right = cur",
        "    prev = cur",
        "    cur = cur.right",
        "return dummy.right",
      ],
      code: `def increasing_bst(root):
    dummy = TreeNode(0)
    prev = dummy
    stack, cur = [], root
    while cur or stack:
        while cur:
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        cur.left = None
        prev.right = cur
        prev = cur
        cur = cur.right
    return dummy.right`,
      steps: [
        {
          title: "Dummy head + empty stack",
          body:
            "The second idea relinks **in place**: a dummy node starts the output chain, `prev` is its tail, and a stack replays in-order without recursion.\n\nThe tree is never copied - each node is moved exactly once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            tree({ "5": "active" }),
            {
              kind: "vars",
              items: [
                { name: "cur", value: "5" },
                { name: "prev", value: "dummy" },
                { name: "stack", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Push the left spine",
          body:
            "The inner `while` slides left, pushing every node it passes. First 5, then 3 - the stack grows downward.\n\n`cur` is now 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "5" }, { value: "3" }], topLabel: "top" },
            tree({ "5": "visited", "3": "active" }),
            { kind: "vars", items: [{ name: "cur", value: "2" }] },
          ],
        },
        {
          title: "Push 2, then 1",
          body:
            "2 and 1 are pushed too. Now `cur` is `None` - there is nothing left of the leftmost node - so the inner loop stops.\n\nStack: `[5, 3, 2, 1]`, top is 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "5" }, { value: "3" }, { value: "2" }, { value: "1" }], topLabel: "top" },
            tree({ "5": "visited", "3": "visited", "2": "visited", "1": "active" }),
            { kind: "vars", items: [{ name: "cur", value: "None" }] },
          ],
        },
        {
          title: "Pop the smallest: 1",
          body:
            "Popping the top gives the next node in in-order: 1.\n\nThe nodes still on the stack are exactly the ancestors whose left side is done - they come later in sorted order.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "5" }, { value: "3" }, { value: "2" }], topLabel: "top" },
            tree({ "5": "visited", "3": "visited", "2": "visited", "1": "active" }),
            {
              kind: "vars",
              items: [
                { name: "cur", value: "1" },
                { name: "prev", value: "dummy" },
              ],
            },
          ],
        },
        {
          title: "Link dummy → 1",
          body:
            "`cur.left = None` drops 1's left child (already empty here), then `prev.right = cur` stitches 1 after the dummy.\n\n`prev` advances to 1 and `cur` to 1's right child (None) - the chain now starts with 1.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "list", label: "result", nodes: [1], pointers: [{ name: "prev", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "None" },
                { name: "stack", value: "[5, 3, 2]" },
              ],
            },
          ],
        },
        {
          title: "Pop 2",
          body:
            "`cur` is `None` but the stack is not empty, so the outer loop continues: pop 2.\n\nIts left child 1 is already linked - which is why the next line detaches it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "5" }, { value: "3" }], topLabel: "top" },
            tree({ "2": "active", "1": "found" }),
            {
              kind: "vars",
              items: [
                { name: "cur", value: "2" },
                { name: "prev", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Detach left, link 1 → 2",
          body:
            "`2.left = None` cuts the old edge to 1 (1 is already in the chain), then `1.right = 2` appends 2 after 1.\n\nEvery pop repeats this: detach, link, advance. The chain grows in sorted order.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "list", label: "result", nodes: [1, 2], pointers: [{ name: "prev", index: 1 }] },
            tree({ "2": "found", "1": "found" }),
            {
              kind: "vars",
              items: [
                { name: "cur", value: "None" },
                { name: "stack", value: "[5, 3]" },
              ],
            },
          ],
        },
        {
          title: "The loop finishes: 3 … 9",
          body:
            "The same pop-link dance consumes the rest: after 3 come 4, 5, 6, 7, 8, 9. When the stack empties, `dummy.right` heads a single right chain.\n\nEach node was pushed once and popped once - O(n) time, O(h) stack space.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "list", label: "result", nodes: CHAIN, pointers: [{ name: "prev", index: 8 }] },
            tree(allVisited()),
          ],
        },
        {
          title: "Return dummy.right",
          body:
            "The answer is the first real node after the dummy: 1, followed by every other node in sorted order.\n\nNo values list was ever built - the tree rewired itself.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "1 → 2 → … → 9", sub: "relinked in place · O(h) stack" },
          ],
        },
      ],
    },
    {
      id: "recursive-tail",
      name: "Recursive relink (tail)",
      tagline: "Flatten the left subtree so it ends at the node, flatten the right so it starts after the tail.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "helper(node, tail):",
        "    if node is None: return tail",
        "    first = helper(node.left, node)",
        "    node.left = None",
        "    node.right = helper(node.right, tail)",
        "    return first",
        "return helper(root, None)",
      ],
      code: `def increasing_bst(root):
    def helper(node, tail):
        if not node:
            return tail
        first = helper(node.left, node)
        node.left = None
        node.right = helper(node.right, tail)
        return first
    return helper(root, None)`,
      steps: [
        {
          title: "helper(5, tail = None)",
          body:
            "The recursive trick: flatten the left subtree so it ends at `node`, flatten the right subtree so it starts after `tail`, and return the head of the result.\n\nCall it on the root with no tail: `helper(5, None)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "helper(5, None)", state: "active" }] },
            tree({ "5": "active" }),
          ],
        },
        {
          title: "Dive left: helper(3, 5)",
          body:
            "In-order visits the left subtree first, and it must be followed by 5 - so 5 becomes the `tail` handed to the left call.\n\nEvery frame carries the node that comes *after* its subtree.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(3, 5)", state: "active" },
                { name: "helper(5, None)", state: "waiting" },
              ],
            },
            tree({ "5": "visited", "3": "active" }),
          ],
        },
        {
          title: "Deeper: helper(2, 3)",
          body:
            "Same move: 2's subtree comes before 3, so 3 is the tail.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(2, 3)", state: "active" },
                { name: "helper(3, 5)", state: "waiting" },
                { name: "helper(5, None)", state: "waiting" },
              ],
            },
            tree({ "5": "visited", "3": "visited", "2": "active" }),
          ],
        },
        {
          title: "Deeper: helper(1, 2)",
          body:
            "One more: 1's subtree comes before 2. Now the leftmost node is on top of the stack.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(1, 2)", state: "active" },
                { name: "helper(2, 3)", state: "waiting" },
                { name: "helper(3, 5)", state: "waiting" },
                { name: "helper(5, None)", state: "waiting" },
              ],
            },
            tree({ "5": "visited", "3": "visited", "2": "visited", "1": "active" }),
          ],
        },
        {
          title: "Base case returns 1",
          body:
            "1 has no left child, so the base case simply hands the tail back: `first = 1`.\n\n`first` is always the smallest node of the subtree - it will be returned all the way up.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(None, 1)", state: "returning" },
                { name: "helper(1, 2)", state: "active" },
                { name: "helper(2, 3)", state: "waiting" },
                { name: "helper(3, 5)", state: "waiting" },
                { name: "helper(5, None)", state: "waiting" },
              ],
            },
            tree({ "5": "visited", "3": "visited", "2": "visited", "1": "active" }),
          ],
        },
        {
          title: "Node 1: detach left",
          body:
            "`node.left = None` removes the left child. 1 has none, but every node runs this line - it is what turns the tree into a chain.\n\nNext: attach the right side.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(1, 2)", state: "active" },
                { name: "helper(2, 3)", state: "waiting" },
                { name: "helper(3, 5)", state: "waiting" },
                { name: "helper(5, None)", state: "waiting" },
              ],
            },
            tree({ "5": "visited", "3": "visited", "2": "visited", "1": "active" }),
          ],
        },
        {
          title: "1.right = helper(None, 2)",
          body:
            "The right call is `helper(None, 2)`, which hits the base case and returns 2.\n\nSo `1.right = 2`: the first edge of the sorted chain is set. Then `helper(1, 2)` returns `first = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(None, 2)", state: "returning" },
                { name: "helper(1, 2)", state: "active" },
                { name: "helper(2, 3)", state: "waiting" },
                { name: "helper(3, 5)", state: "waiting" },
                { name: "helper(5, None)", state: "waiting" },
              ],
            },
            tree({ "5": "visited", "3": "visited", "2": "visited", "1": "found" }),
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "node", value: "1" },
                { name: "node.right", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return first = 1",
          body:
            "`helper(2, 3)` receives `first = 1`, sets `2.right = helper(None, 3) = 3`, and returns 1 again.\n\nThe pattern repeats: each frame links its node after the already-flattened left subtree.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(1, 2)", state: "returning" },
                { name: "helper(2, 3)", state: "active" },
                { name: "helper(3, 5)", state: "waiting" },
                { name: "helper(5, None)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1" },
                { name: "2.right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Unwind builds the chain",
          body:
            "Every frame repeats the same three lines, and the chain closes up: 3 → 4 → 5, then 5's right subtree flattens to 6 → 7 → 8 → 9.\n\nThe top call returns 1 - the new root.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "helper(5, None)", state: "returning" }],
            },
            { kind: "list", label: "result", nodes: CHAIN },
            tree(allVisited({ "1": "found" })),
          ],
        },
        {
          title: "Return helper(root, None)",
          body:
            "The root call returns `first = 1`, the smallest node, now the head of the whole chain.\n\nO(n) time, O(h) space - one stack frame per level, no values list.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "1 → 2 → … → 9", sub: "recursive relink · O(h) space" },
          ],
        },
      ],
    },
  ],
};
