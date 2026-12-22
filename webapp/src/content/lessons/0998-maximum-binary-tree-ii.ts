import type { CellState, Lesson, TreeNodeSpec } from "../../lib/types";

const EX1_TREE = [4, 1, 3, "·", "·", 2];
const EX1_RESULT = [5, 4, "·", 1, 3, "·", "·", "·", "·", 2];
const EX2_TREE = [5, 2, 4, "·", 1];
const EX2_RESULT = [5, 2, 4, "·", 1, "·", 3];
const EX3_TREE = [5, 2, 3, "·", 1];
const EX3_RESULT = [5, 2, 4, "·", 1, 3];

/** Turn a level-order list ("·" = missing node) into tree nodes, carrying over array states. */
const treeNodes = (levels: (string | number)[], states: Record<number, CellState> = {}): TreeNodeSpec[] => {
  const nodes: TreeNodeSpec[] = [];
  const nodeAt: number[] = [];
  levels.forEach((value, i) => {
    if (value === "·") return;
    const node: TreeNodeSpec = { label: String(value) };
    if (i > 0) {
      node.parent = nodeAt[(i - 1) >> 1];
      node.side = i % 2 ? "L" : "R";
    }
    const state = states[i];
    if (state) node.state = state;
    nodeAt[i] = nodes.length;
    nodes.push(node);
  });
  return nodes;
};

export const maximumBinaryTreeII: Lesson = {
  question: 998,
  statement:
    "A maximum tree is a tree where every node has a value greater than any value in its subtree. You are given the `root` of a maximum binary tree that was built from a list `a`, plus an integer `val`. The list `b` is `a` with `val` appended at the end. Return the maximum binary tree built from `b`.",
  example: {
    input: "root = [4, 1, 3, null, null, 2], val = 5",
    output: "[5, 4, null, 1, 3, null, null, 2]",
    explanation:
      "a = [1, 4, 2, 3] and b = [1, 4, 2, 3, 5]. 5 is the new maximum, so it becomes the root and the old tree hangs on its left.",
  },
  tags: ["Tree", "Binary Tree", "Recursion", "Stack"],
  approaches: [
    {
      id: "rebuild-from-inorder",
      name: "Rebuild from inorder",
      tagline: "Inorder of a maximum tree is the original array - append val and rebuild with a stack.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nums = inorder(root)             # recovers the original a",
        "nums.append(val)                # b = a + [val]",
        "stack = []",
        "for num in nums:",
        "    node = TreeNode(num)",
        "    while stack and stack[-1].val < num:",
        "        node.left = stack.pop()     # smaller values hang on the left",
        "    if stack:",
        "        stack[-1].right = node      # a larger parent keeps it on the right",
        "    stack.append(node)",
        "return stack[0]",
      ],
      code: `def insert_into_max_tree(root, val):
    nums = []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        nums.append(node.val)
        inorder(node.right)
    inorder(root)
    nums.append(val)

    stack = []
    for num in nums:
        node = TreeNode(num)
        while stack and stack[-1].val < num:
            node.left = stack.pop()
        if stack:
            stack[-1].right = node
        stack.append(node)
    return stack[0]`,
      steps: [
        {
          title: "Inorder recovers a",
          body:
            "A maximum tree is built by taking the maximum as the root, then repeating on the left and right pieces. So an inorder walk (`left → node → right`) lists the pieces in their original order - it recovers `a` exactly.\n\nStart the walk at 4 and dive left.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "root (maximum tree of a)",
              nodes: treeNodes(EX1_TREE, { 0: "active" }),
              caption: "root 4 · left 1 · right 3 · 3's left child 2",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "inorder(4)", args: "node = 4", state: "active" }] },
          ],
        },
        {
          title: "a = [1, 4, 2, 3]",
          body:
            "The walk visits 1 (left of 4), then 4, then 2 (left of 3), then 3. That is exactly the list that built the tree: max 4, left [1], right [3, 2] whose max is 3 with left [2].",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            { kind: "array", label: "a (inorder)", values: [1, 4, 2, 3], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            {
              kind: "tree",
              label: "root",
              nodes: treeNodes(EX1_TREE, { 0: "visited", 1: "visited", 2: "visited", 5: "visited" }),
            },
          ],
        },
        {
          title: "Append val to a",
          body:
            "`b` is `a` with 5 appended. The brute-force way: throw the old tree away and build the maximum tree of `b` from scratch with the monotonic stack.\n\nEach value is pushed once; while the top is smaller, it is popped and becomes the left child of the newcomer.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            { kind: "array", label: "b", values: [1, 4, 2, 3, 5], states: { 4: "active" }, caption: "the appended val is highlighted" },
          ],
        },
        {
          title: "Push 1",
          body:
            "The stack holds the right spine of the tree built so far - values that may still become the parent of a later, smaller value. Start with 1.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            { kind: "array", label: "b", values: [1, 4, 2, 3, 5], states: { 0: "active" }, pointers: [{ name: "num", index: 0 }] },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            { kind: "tree", label: "tree so far", nodes: treeNodes([1]) },
          ],
        },
        {
          title: "4: pop the smaller 1",
          body:
            "Compute first: `1 < 4` is true, so the while loop pops 1 and hangs it on the **left** of 4. The stack becomes [4].",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "array", label: "b", values: [1, 4, 2, 3, 5], states: { 0: "visited", 1: "active" }, pointers: [{ name: "num", index: 1 }] },
            { kind: "calc", left: "1", op: "<", right: "4", result: "True", verdict: "match", verdictText: "pop the smaller top" },
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
            { kind: "tree", label: "tree so far", nodes: treeNodes([4, 1]) },
          ],
        },
        {
          title: "2: no pop, attach right",
          body:
            "`4 < 2` is false, so the while loop does not run. Then the stack is not empty, so 4 becomes the parent: `4.right = 2`. Stack [4, 2].",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "array", label: "b", values: [1, 4, 2, 3, 5], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "num", index: 2 }] },
            { kind: "calc", left: "4", op: "<", right: "2", result: "False" },
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "2" }], topLabel: "top" },
            { kind: "tree", label: "tree so far", nodes: treeNodes([4, 1, 2]) },
          ],
        },
        {
          title: "3: pop 2, stop at 4",
          body:
            "`2 < 3`, so pop 2 and put it on 3's left. Now the top is 4: `4 < 3` is false, so the popping stops. Stack [4].",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "array", label: "b", values: [1, 4, 2, 3, 5], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" }, pointers: [{ name: "num", index: 3 }] },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "match", verdictText: "pop the smaller top" },
            { kind: "calc", left: "4", op: "<", right: "3", result: "False", verdictText: "top is bigger → stop" },
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
            { kind: "tree", label: "tree so far", nodes: treeNodes([4, 1, 2]) },
          ],
        },
        {
          title: "Attach: 4.right = 3",
          body:
            "The stack is not empty, so 3 becomes the right child of 4 - replacing 2, which already hangs under 3 and moves along with it. Stack [4, 3].\n\nThe tree is the original one again: `a = [1, 4, 2, 3]`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "array", label: "b", values: [1, 4, 2, 3, 5], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" }, pointers: [{ name: "num", index: 3 }] },
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "3" }], topLabel: "top" },
            {
              kind: "tree",
              label: "tree so far",
              nodes: treeNodes(EX1_TREE, { 2: "active", 5: "visited" }),
            },
          ],
        },
        {
          title: "5: pop 3 and 4",
          body:
            "`3 < 5` → pop 3 onto 5's left. `4 < 5` → pop 4 too, overwriting 5's left with 4 - but 3 is still attached under 4, so nothing is lost. The stack is empty, so 5 is the root.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "array", label: "b", values: [1, 4, 2, 3, 5], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" }, pointers: [{ name: "num", index: 4 }] },
            { kind: "calc", left: "3", op: "<", right: "5", result: "True", verdict: "match", verdictText: "pop 3" },
            { kind: "calc", left: "4", op: "<", right: "5", result: "True", verdict: "match", verdictText: "pop 4 too" },
            { kind: "stack", label: "stack", items: [{ value: "5" }], topLabel: "top" },
            {
              kind: "tree",
              label: "tree so far",
              nodes: treeNodes(EX1_RESULT, { 0: "found" }),
            },
          ],
        },
        {
          title: "Return the new root",
          body:
            "The stack holds exactly one node - 5, with 4 on the left. Inorder of the result is [1, 4, 2, 3, 5] = b, so it is the maximum tree of b.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "tree",
              label: "result",
              nodes: treeNodes(EX1_RESULT, { 0: "found" }),
              caption: "5 on top · 4 and its subtree moved to the left",
            },
            { kind: "answer", label: "return", value: "[5, 4, null, 1, 3, null, null, 2]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "recursive-insert",
      name: "Recursive insert",
      tagline: "If val beats the node it becomes the new root; otherwise the same question recurses right.",
      time: "O(h)",
      space: "O(h)",
      pseudocode: [
        "def insert(node, val):",
        "    if node is None or node.val < val:",
        "        return TreeNode(val, node)          # val is the maximum here",
        "    node.right = insert(node.right, val)     # val belongs further right",
        "    return node",
        "return insert(root, val)",
      ],
      code: `def insert_into_max_tree(root, val):
    if root is None or root.val < val:
        return TreeNode(val, root)
    root.right = insert_into_max_tree(root.right, val)
    return root`,
      steps: [
        {
          title: "At 5: is 5 < 3? No",
          body:
            "One question per node: if the node is missing or smaller than `val`, `val` becomes the root of this subtree. Otherwise `val` belongs somewhere in the right subtree - it was appended last, so it can never be on the left.\n\nAt the root: `5 < 3` is false, so recurse right.",
          pseudoLine: 2,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "The other case",
            text: "In the lesson example 4 < 5 is true, so the very first call returns TreeNode(5, 4) - the val-becomes-root shortcut.",
          },
          visual: [
            {
              kind: "tree",
              label: "root",
              nodes: treeNodes(EX2_TREE, { 0: "active", 2: "compare" }),
              caption: "this second canonical tree: a = [2, 1, 5, 4], val = 3",
            },
            { kind: "calc", left: "5", op: "<", right: "3", result: "False" },
            { kind: "frames", label: "call stack", frames: [{ name: "insert(5, 3)", args: "node = 5", state: "active" }] },
          ],
        },
        {
          title: "At 4: 4 < 3? No → go right",
          body: "`4 < 3` is false again. And 4's right child is `None`, so the next call is `insert(None, 3)`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "root",
              nodes: treeNodes(EX2_TREE, { 0: "visited", 2: "active" }),
            },
            { kind: "calc", left: "4", op: "<", right: "3", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "insert(4, 3)", args: "node = 4 · right = None", state: "active" },
                { name: "insert(5, 3)", args: "waiting on the right call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "None → base case",
          body: "`root is None` is true - the first half of the condition fires. This call will return a brand-new node 3 with nothing on either side.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "vars", items: [{ name: "root", value: "None" }, { name: "root is None", value: "True", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "insert(None, 3)", args: "creating a node", state: "active" },
                { name: "insert(4, 3)", args: "waiting on the right call", state: "waiting" },
                { name: "insert(5, 3)", args: "waiting on the right call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return TreeNode(3, None)",
          body: "The new leaf is returned upward: `return TreeNode(val, node)` with `node = None`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "val", value: "3" }, { name: "node", value: "None" }, { name: "returns", value: "3", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "insert(None, 3)", args: "returns 3", state: "returning" },
                { name: "insert(4, 3)", args: "waiting on the right call", state: "waiting" },
                { name: "insert(5, 3)", args: "waiting on the right call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 4.right = 3",
          body:
            "The returned node is stored by the 4 frame: `4.right = 3`. Then 4 returns itself to its caller.\n\nWhy the tree stays valid: 4 > 3, and `val` only ever goes below nodes larger than it - so every parent still beats its whole subtree.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "root",
              nodes: treeNodes(EX2_RESULT, { 2: "active", 6: "found" }),
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "insert(4, 3)", args: "returns 4", state: "returning" },
                { name: "insert(5, 3)", args: "waiting on the right call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 5.right = 4",
          body: "The root frame stores the result and returns itself: 5 > 4 > 3 and 5 > 2 > 1. Done.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "root",
              nodes: treeNodes(EX2_RESULT),
            },
            { kind: "frames", label: "call stack", frames: [{ name: "insert(5, 3)", args: "returns 5", state: "returning" }] },
          ],
        },
        {
          title: "Return the root",
          body:
            "The returned tree is [5, 2, 4, null, 1, null, 3] - same root, one new leaf on the right spine. Only the nodes on that spine were visited, so the work is O(h).",
          pseudoLine: 6,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "result",
              nodes: treeNodes(EX2_RESULT),
            },
            { kind: "answer", label: "return", value: "[5, 2, 4, null, 1, null, 3]", sub: "O(h) time · O(h) call stack" },
          ],
        },
      ],
    },
    {
      id: "iterative-right-spine",
      name: "Iterative right spine",
      tagline: "Walk down the right spine while it stays larger than val, then splice val in between.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "if val > root.val:",
        "    return TreeNode(val, root)          # val is the new maximum",
        "curr = root",
        "while curr.right and curr.right.val > val:",
        "    curr = curr.right                  # val belongs below curr",
        "node = TreeNode(val)",
        "curr.right, node.left = node, curr.right   # splice val in",
        "return root",
      ],
      code: `def insert_into_max_tree(root, val):
    if val > root.val:
        return TreeNode(val, root)
    curr = root
    while curr.right and curr.right.val > val:
        curr = curr.right
    node = TreeNode(val)
    curr.right, node.left = node, curr.right
    return root`,
      steps: [
        {
          title: "Is val above the root?",
          body:
            "Special case first: if `val` beats the root it becomes the new root. Compute `4 > 5` → false, so the root stays 5.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "The other case",
            text: "In the lesson example val = 5 and root = 4, so this check fires and returns TreeNode(5, 4) with the old tree on its left.",
          },
          visual: [
            {
              kind: "tree",
              label: "root",
              nodes: treeNodes(EX3_TREE, { 0: "compare" }),
            },
            { kind: "calc", left: "4", op: ">", right: "5", result: "False" },
          ],
        },
        {
          title: "val lives on the right spine",
          body:
            "Because `val` was appended at the end of the array, every existing node larger than `val` has it somewhere in its right subtree. So the only possible parent is on the right spine - here the chain 5 → 3.\n\nStart `curr` at the root.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "root",
              nodes: treeNodes(EX3_TREE, { 0: "active", 2: "active" }),
              caption: "third canonical tree: a = [2, 1, 5, 3], val = 4",
            },
            { kind: "vars", items: [{ name: "curr", value: "5" }, { name: "val", value: "4" }] },
          ],
        },
        {
          title: "Check curr.right = 3",
          body:
            "The loop keeps moving while the next right child exists **and** is bigger than `val`. Compute `3 > 4` → false, so the loop stops immediately: `val` belongs exactly between 5 and 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "root",
              nodes: treeNodes(EX3_TREE, { 0: "visited", 2: "compare" }),
            },
            { kind: "calc", left: "3", op: ">", right: "4", result: "False" },
            { kind: "vars", items: [{ name: "curr", value: "5" }, { name: "curr.right", value: "3" }] },
          ],
        },
        {
          title: "Create node 4",
          body: "Make the new node. Nothing is attached yet.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "root",
              nodes: treeNodes(EX3_TREE, { 0: "visited", 2: "compare" }),
            },
            { kind: "vars", items: [{ name: "node", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Splice 4 between 5 and 3",
          body:
            "One tuple assignment rewires both edges at once: 5's right child becomes 4, and 3 - the subtree that was there - becomes 4's left child.\n\n`curr.right, node.left = node, curr.right` reads the old `curr.right` before overwriting it.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why the maximum property survives",
            text: "We stopped because 3 < 4, and we only descended through nodes bigger than 4. So 5 > 4 > 3: the new node sits below a bigger parent and above a smaller subtree.",
          },
          visual: [
            {
              kind: "tree",
              label: "root",
              nodes: treeNodes(EX3_RESULT, { 2: "found", 5: "found" }),
            },
            { kind: "calc", left: "5", op: ">", right: "4", result: "True", verdict: "match", verdictText: "parent beats val" },
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdict: "match", verdictText: "val beats the old child" },
          ],
        },
        {
          title: "Return the same root",
          body:
            "The root pointer never changed - only edges below it. Return `root`: [5, 2, 4, null, 1, 3]. The walk touched one spine, so it is O(h) time and O(1) extra space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "result",
              nodes: treeNodes(EX3_RESULT),
            },
            { kind: "answer", label: "return", value: "[5, 2, 4, null, 1, 3]", sub: "O(h) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
