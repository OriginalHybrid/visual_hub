import type { Lesson } from "../../lib/types";

export const searchInBST: Lesson = {
  question: 700,
  statement:
    "Given the `root` of a binary search tree and an integer `val`, find the node whose value equals `val` and return its subtree. If no such node exists, return `None`. In a BST every left descendant is smaller than its node and every right descendant is larger.",
  example: {
    input: "root = [4, 2, 7, 1, 3], val = 2",
    output: "[2, 1, 3]",
    explanation: "2 is the left child of 4; its subtree contains 1 (left) and 3 (right).",
  },
  tags: ["Tree", "Binary Search Tree", "Binary Tree", "Recursion"],
  approaches: [
    {
      id: "recursive",
      name: "Recursive search",
      tagline: "Follow the BST rule at each node: equal → found, smaller → left, larger → right.",
      time: "O(h)",
      space: "O(h) call stack",
      pseudocode: [
        "def search(node, val):",
        "    if node is None or node.val == val:",
        "        return node",
        "    if val < node.val:",
        "        return search(node.left, val)",
        "    return search(node.right, val)",
      ],
      code: `def search_bst(node, val):
    if node is None or node.val == val:
        return node
    if val < node.val:
        return search_bst(node.left, val)
    return search_bst(node.right, val)`,
      steps: [
        {
          title: "Start at the root (4)",
          body:
            "The tree in level order is `[4, 2, 7, 1, 3]`: 4 is the root, 2 and 7 its children, and 1 and 3 are the children of 2. In a BST everything left of a node is smaller and everything right is larger.\n\nWe search for `val = 2`, so enter `search_bst(4, 2)`.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              caption: "root 4 · left child 2, right child 7 · 2's children 1 and 3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "search_bst", args: "node=4, val=2", state: "active" }],
            },
            { kind: "vars", items: [{ name: "val", value: "2" }] },
          ],
        },
        {
          title: "Is 4 the target? 4 == 2",
          body:
            "The stopping condition: `node is None` is False, and `node.val == val` computes `4 == 2` → False.\n\nNot the answer - we must descend.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "compare" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              caption: "comparing the target 2 with the root 4",
            },
            {
              kind: "calc",
              left: "4",
              op: "==",
              right: "2",
              result: "False",
              verdictText: "not equal → descend",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "search_bst", args: "node=4, val=2", state: "active" }],
            },
          ],
        },
        {
          title: "2 < 4 → the answer is left",
          body:
            "Use the BST ordering: `val < node.val` computes `2 < 4` → True. Every value in 4's left subtree is smaller than 4, and 2 is smaller, so the target can only be on the left.\n\nThe comparison is decided before we move.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "7", parent: 0, side: "R", state: "muted" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              caption: "2 < 4 → take the left branch · 7's subtree cannot contain 2",
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "smaller → search left",
            },
          ],
        },
        {
          title: "Recurse into 4.left = 2",
          body:
            "`4.left` is 2, so call `search_bst(2, 2)`. The frame for 4 stays on the stack, waiting for that call's result.\n\nNode 2 is now the current node.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              caption: "descending to 4's left child 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search_bst", args: "node=2, val=2", state: "active" },
                { name: "search_bst", args: "node=4, val=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At node 2: 2 == 2 → found",
          body:
            "Enter `search_bst(2, 2)`. Compute `node.val == val` → `2 == 2` is True. The stopping condition fires and no further descent happens.\n\nThis is the node we were looking for.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "muted" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              caption: "4 is left behind · 2 equals the target",
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "equal → return this node",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search_bst", args: "node=2, val=2", state: "returning" },
                { name: "search_bst", args: "node=4, val=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return the subtree [2, 1, 3]",
          body:
            "`return node` hands back the whole subtree rooted at 2, not just the value 2 - its children 1 and 3 come with it. That subtree is already a valid BST, and it is exactly what the caller asked for.\n\nFrame 4 receives it and returns it unchanged, so the final answer is `[2, 1, 3]`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "returned subtree",
              nodes: [
                { label: "2", state: "found" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
              ],
              caption: "node 2 with its left child 1 (< 2) and right child 3 (> 2)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "search_bst", args: "node=4 → returns the subtree", state: "done" }],
            },
            { kind: "answer", label: "return", value: "[2, 1, 3]", sub: "O(h) time · O(h) stack" },
          ],
        },
      ],
    },
    {
      id: "iterative",
      name: "Iterative search",
      tagline: "The recursion is a tail call - replace the call stack with a single variable.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "while node and node.val != val:",
        "    if val < node.val:",
        "        node = node.left",
        "    else:",
        "        node = node.right",
        "return node",
      ],
      code: `def search_bst(node, val):
    while node and node.val != val:
        if val < node.val:
            node = node.left
        else:
            node = node.right
    return node`,
      steps: [
        {
          title: "One variable instead of the stack",
          body:
            "The recursive call is a **tail call**: its result is returned immediately, so nothing needs to be remembered after it. The call stack can collapse into a single `node` variable.\n\nStart with `node = 4` and `val = 2`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              caption: "root 4 · left child 2, right child 7 · 2's children 1 and 3",
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "4" },
                { name: "val", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Loop test at 4: 4 != 2",
          body:
            "The `while` runs while both halves hold: `node` is truthy **and** `node.val != val`. At the root, node 4 exists and `4 != 2` computes True.\n\nSo enter the loop.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "compare" },
                { label: "2", parent: 0, side: "L" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              caption: "comparing the target 2 with the root 4",
            },
            { kind: "calc", left: "4", op: "!=", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "node", value: "4" }] },
          ],
        },
        {
          title: "2 < 4 → go left",
          body:
            "Inside the loop, compute the ordering `val < node.val` → `2 < 4` is True. The target is smaller, so the entire right subtree of 4 is impossible.\n\nNothing moves until the comparison is decided.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "active" },
                { label: "2", parent: 0, side: "L", state: "compare" },
                { label: "7", parent: 0, side: "R", state: "muted" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              caption: "2 < 4 → go left · 7 sits in the discarded right subtree",
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "smaller → left",
            },
          ],
        },
        {
          title: "node = node.left = 2",
          body:
            "Follow the branch: `node = 4.left = 2`. The right subtree is now discarded - no index, no stack, just a new value in `node`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "7", parent: 0, side: "R", state: "out" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              caption: "node = 2 · 7's subtree is discarded",
            },
            { kind: "vars", items: [{ name: "node", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Loop test at 2: 2 != 2 is False",
          body:
            "Check the condition again: node 2 is truthy, but `node.val != val` → `2 != 2` computes False. The `and` needs both, so the loop stops.\n\nNo equality check appears in the loop body - the condition already handles it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "4" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "7", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "3", parent: 1, side: "R" },
              ],
              caption: "2 == 2 → the loop stops at node 2",
            },
            {
              kind: "calc",
              left: "2",
              op: "!=",
              right: "2",
              result: "False",
              verdict: "match",
              verdictText: "equal → stop looping",
            },
            { kind: "vars", items: [{ name: "node", value: "2" }] },
          ],
        },
        {
          title: "Return node 2",
          body:
            "After the loop, `node` is either the target node or `None` (if the search fell off the tree). Here it is the node with value 2.\n\nReturning it gives the caller the subtree `[2, 1, 3]` - and the loop used O(1) extra space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "returned subtree",
              nodes: [
                { label: "2", state: "found" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
              ],
              caption: "node 2 with its left child 1 (< 2) and right child 3 (> 2)",
            },
            { kind: "answer", label: "return", value: "[2, 1, 3]", sub: "O(h) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
