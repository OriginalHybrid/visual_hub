import type { Lesson } from "../../lib/types";

export const recoverBST: Lesson = {
  question: 99,
  statement:
    "You are given the `root` of a binary search tree where exactly two nodes were swapped by mistake. Recover the tree without changing its structure - put the two values back where they belong - and return the root.",
  example: {
    input: "root = [1, 3, null, null, 2]",
    output: "[3, 1, null, null, 2]",
    explanation: "The nodes holding 3 and 1 were swapped. After the fix the inorder sequence is 1, 2, 3.",
  },
  tags: ["Tree", "Binary Search Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "inorder-sort",
      name: "Inorder + sort",
      tagline: "Collect the inorder values, sort them, and write them back - the positions are already right.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "nodes, values = [], []",
        "collect(node):",
        "    if node is None: return",
        "    collect(node.left)",
        "    nodes.append(node); values.append(node.val)",
        "    collect(node.right)",
        "collect(root)",
        "ordered = sorted(values)",
        "for node, value in zip(nodes, ordered):",
        "    node.val = value",
      ],
      code: `def recoverTree(root):
    nodes, values = [], []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        nodes.append(node)
        values.append(node.val)
        inorder(node.right)
    inorder(root)
    for node, value in zip(nodes, sorted(values)):
        node.val = value`,
      steps: [
        {
          title: "Inorder of the broken tree",
          body:
            "A correct BST has a sorted inorder sequence, so a swapped tree shows up as an unsorted one. The tree `[1, 3, null, null, 2]` in level order: root 1, its left child 3, and 3's right child 2.\n\nInorder visits 3 (no left child), then 2 (the right child of 3), then 1: `values = [3, 2, 1]`, with the nodes stored in the same visit order.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 3, "·", "·", 2],
              connectors: [{ from: 0, to: 1 }, { from: 1, to: 4 }],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right); a dot marks a missing node",
            },
            {
              kind: "array",
              label: "values (inorder)",
              values: [3, 2, 1],
              states: { 0: "active" },
              caption: "collected in visit order",
            },
          ],
        },
        {
          title: "Sort the values: [1, 2, 3]",
          body:
            "The multiset of values is correct - only their positions are wrong. Sorting gives the sequence a valid BST must have: `[1, 2, 3]`.\n\nPair each inorder node with the sorted value at the same position.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nodes in inorder (current value)",
              values: [3, 2, 1],
            },
            {
              kind: "array",
              label: "sorted values",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "position i: the i-th visited node receives sorted[i]",
            },
          ],
        },
        {
          title: "Position 0: node 3 gets 1",
          body:
            "The first inorder node currently holds 3, but position 0 of a sorted sequence is 1. Write `node.val = 1`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "nodes in inorder (current value)", values: [3, 2, 1], states: { 0: "active" } },
            { kind: "array", label: "sorted values", values: [1, 2, 3], states: { 0: "active" } },
            { kind: "vars", label: "write", items: [{ name: "node at position 0", value: "3 → 1", state: "active" }] },
          ],
        },
        {
          title: "Position 1: node 2 keeps 2",
          body:
            "The second inorder node holds 2 and position 1 wants 2 as well - writing it changes nothing. A swap can hide like this: one of the three nodes is already correct.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "nodes in inorder (current value)", values: [3, 2, 1], states: { 1: "active" } },
            { kind: "array", label: "sorted values", values: [1, 2, 3], states: { 1: "active" } },
            { kind: "vars", label: "write", items: [{ name: "node at position 1", value: "2 → 2 (no change)", state: "muted" }] },
          ],
        },
        {
          title: "Position 2: node 1 gets 3",
          body:
            "The last node holds 1 but position 2 wants 3. Write `node.val = 3` - the two misplaced values have now traded places.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "nodes in inorder (current value)", values: [3, 2, 1], states: { 2: "active" } },
            { kind: "array", label: "sorted values", values: [1, 2, 3], states: { 2: "active" } },
            { kind: "vars", label: "write", items: [{ name: "node at position 2", value: "1 → 3", state: "active" }] },
          ],
        },
        {
          title: "Inorder after repair: 1, 2, 3 ✓",
          body:
            "The tree structure never changed - only two values were rewritten. Its inorder sequence is now sorted, so it is a valid BST again.\n\nCost: collecting is O(n), sorting is O(n log n), writing back is O(n). The next approach removes the sort.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order) after repair",
              values: [3, 1, "·", "·", 2],
              states: { 0: "found", 1: "found", 4: "found" },
              connectors: [{ from: 0, to: 1 }, { from: 1, to: 4 }],
            },
            {
              kind: "array",
              label: "inorder after repair",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "root = [3, 1, null, null, 2]", sub: "same structure · two values fixed" },
          ],
        },
      ],
    },
    {
      id: "inorder-descents",
      name: "Inorder descents",
      tagline: "One inorder pass finds the two swapped nodes: the first descent's left node and the last descent's right node.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack, nodes = [], []",
        "cur = root",
        "while cur or stack:",
        "    while cur:",
        "        stack.append(cur); cur = cur.left",
        "    cur = stack.pop()",
        "    nodes.append(cur)",
        "    cur = cur.right",
        "first = second = None",
        "for i in 1..len(nodes)-1:",
        "    if nodes[i].val < nodes[i-1].val:",
        "        first = first or nodes[i-1]",
        "        second = nodes[i]",
        "swap first.val and second.val",
      ],
      code: `def recoverTree(root):
    stack, nodes = [], []
    cur = root
    while cur or stack:
        while cur:
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        nodes.append(cur)
        cur = cur.right
    first = second = None
    for i in range(1, len(nodes)):
        if nodes[i].val < nodes[i - 1].val:
            if first is None:
                first = nodes[i - 1]
            second = nodes[i]
    first.val, second.val = second.val, first.val`,
      steps: [
        {
          title: "Push the left spine: 1, 3",
          body:
            "Collect the inorder sequence iteratively with an explicit stack. From root 1: push 1, go left to 3, push 3 - and 3 has no left child.\n\nThe stack reads 1 at the bottom, 3 on top.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 3, "·", "·", 2],
              connectors: [{ from: 0, to: 1 }, { from: 1, to: 4 }],
              caption: "root 1 · left child 3 · 3's right child 2",
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "3", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "cur", value: "None" }] },
          ],
        },
        {
          title: "Pop 3 → first inorder node",
          body: "Pop the top and append it: `nodes = [3]`. Then move to 3's right child, 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            { kind: "array", label: "nodes (inorder)", values: [3], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "cur", value: "2" }] },
          ],
        },
        {
          title: "Push 2",
          body: "2 has no left child, so it is pushed and `cur` becomes None.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "2", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "cur", value: "None" }] },
          ],
        },
        {
          title: "Pop 2 → nodes [3, 2]",
          body: "Pop 2 and append it. Its right child is missing, so `cur` stays None.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
            { kind: "array", label: "nodes (inorder)", values: [3, 2], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "cur", value: "None" }] },
          ],
        },
        {
          title: "Pop 1 → nodes [3, 2, 1]",
          body: "Finally pop 1 and append it. The full inorder sequence of the broken tree is `[3, 2, 1]` - the traversal is done.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "array", label: "nodes (inorder)", values: [3, 2, 1], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "cur", value: "None" }] },
          ],
        },
        {
          title: "First descent: 3 > 2",
          body:
            "Scan adjacent pairs. At `i = 1`: compute `nodes[1].val < nodes[0].val` → `2 < 3` → true, a descent! Since `first` is still None, the larger node before it, 3, becomes `first`, and 2 becomes `second` for now.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nodes (inorder)", values: [3, 2, 1], states: { 0: "compare", 1: "active" } },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "too-small", verdictText: "descent 3 → 2" },
            { kind: "vars", items: [{ name: "first", value: "3", state: "new" }, { name: "second", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Second descent: 2 > 1 → second = 1",
          body:
            "At `i = 2`: `1 < 2` → another descent. `first` is already set, so its `if` is skipped, but `second` is overwritten with the smaller value, 1.\n\nRule: `first` is the node before the **first** descent, `second` is the node after the **last** descent.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "array", label: "nodes (inorder)", values: [3, 2, 1], states: { 1: "compare", 2: "active" } },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "first", value: "3" }, { name: "second", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Swap 3 and 1",
          body:
            "Exchange the two values: the node holding 3 becomes 1 and the node holding 1 becomes 3. The middle node 2 was only a bystander - it sits between the two descents.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            { kind: "vars", label: "before swap", items: [{ name: "first.val", value: "3" }, { name: "second.val", value: "1" }] },
            {
              kind: "array",
              label: "nodes (inorder) after swap",
              values: [1, 2, 3],
              states: { 0: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "root = [3, 1, null, null, 2]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "morris",
      name: "Morris traversal",
      tagline: "Detect the descents during a threaded inorder walk - O(1) extra space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "broken, pre = [None, None], None",
        "cur = root",
        "while cur:",
        "    if cur.left is None:",
        "        detect(cur)",
        "        pre = cur; cur = cur.right",
        "    else:",
        "        node = rightmost node of cur.left subtree",
        "        if node.right is None:",
        "            node.right = cur; cur = cur.left",
        "        else:",
        "            node.right = None",
        "            detect(cur)",
        "            pre = cur; cur = cur.right",
        "swap broken[0].val, broken[1].val",
      ],
      code: `def recoverTree(root):
    broken, pre = [None, None], None
    cur = root
    while cur:
        if not cur.left:
            if pre and pre.val > cur.val:
                broken[0] = broken[0] or pre
                broken[1] = cur
            pre, cur = cur, cur.right
        else:
            node = cur.left
            while node.right and node.right != cur:
                node = node.right
            if not node.right:
                node.right, cur = cur, cur.left
            else:
                node.right = None
                if pre and pre.val > cur.val:
                    broken[0] = broken[0] or pre
                    broken[1] = cur
                pre, cur = cur, cur.right
    broken[0].val, broken[1].val = broken[1].val, broken[0].val`,
      steps: [
        {
          title: "Morris: O(1) space inorder",
          body:
            "Morris traversal visits inorder without a stack by threading the rightmost node of each left subtree back to its parent. The same descent detection runs during the visit - `broken` collects the two swapped nodes, `pre` is the previously visited one.\n\nStart `cur = 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 3, "·", "·", 2],
              connectors: [{ from: 0, to: 1 }, { from: 1, to: 4 }],
              states: { 0: "active" },
              caption: "root 1 · left child 3 · 3's right child 2",
            },
            { kind: "vars", items: [{ name: "broken", value: "[None, None]" }, { name: "pre", value: "None" }, { name: "cur", value: "1" }] },
          ],
        },
        {
          title: "Thread 2 → 1, descend to 3",
          body:
            "1 has a left child 3. Walk to the rightmost node of that subtree: 3 → right 2, and 2 has no right child. Thread `2.right = 1` - the amber edge - and move `cur = 3`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 3, "·", "·", 2],
              connectors: [{ from: 0, to: 1 }, { from: 1, to: 4 }, { from: 4, to: 0, label: "thread", tone: "amber" }],
              states: { 0: "active", 4: "active" },
              caption: "temporary edge 2.right → 1 · removed later",
            },
            { kind: "vars", items: [{ name: "pre", value: "None" }, { name: "cur", value: "3" }] },
          ],
        },
        {
          title: "Visit 3: pre is None",
          body:
            "3 has no left child, so it is visited. `pre` is None, so there is nothing to compare yet; set `pre = 3` and follow `cur = 3.right = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "inorder so far", values: [3], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "pre", value: "3" }, { name: "cur", value: "2" }, { name: "broken", value: "[None, None]" }] },
          ],
        },
        {
          title: "Visit 2: detect 3 > 2",
          body:
            "2 has no left child. Compare with the previously visited node: `pre.val > cur.val` → `3 > 2` → true. Record `broken = [3, 2]`: 3 is the first candidate, 2 the second.\n\nThen `pre = 2` and `cur = 2.right`, which is the thread back to 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: ">", right: "2", result: "True", verdict: "too-big", verdictText: "descent detected" },
            { kind: "array", label: "inorder so far", values: [3, 2], states: { 0: "compare", 1: "active" } },
            { kind: "vars", items: [{ name: "broken", value: "[3, 2]", state: "new" }, { name: "pre", value: "2" }, { name: "cur", value: "1 (via thread)" }] },
          ],
        },
        {
          title: "Back at 1: remove the thread",
          body:
            "The rightmost node of 1's left subtree is 2, and `2.right == 1` tells us the left side is finished. Unthread: `2.right = None`.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 3, "·", "·", 2],
              connectors: [{ from: 0, to: 1 }, { from: 1, to: 4 }],
              states: { 0: "active" },
              caption: "thread removed - the tree shape is restored",
            },
            { kind: "vars", items: [{ name: "pre", value: "2" }, { name: "cur", value: "1" }] },
          ],
        },
        {
          title: "Detect at 1: 2 > 1 → broken = [3, 1]",
          body:
            "Now visit 1: `2 > 1` → true. `broken[0]` is already 3 so it stays, and `broken[1]` is overwritten with 1 - exactly the \"second descent wins\" rule, applied on the fly.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "1", result: "True" },
            { kind: "array", label: "inorder so far", values: [3, 2, 1], states: { 2: "active" } },
            { kind: "vars", items: [{ name: "broken", value: "[3, 1]", state: "active" }, { name: "pre", value: "1" }, { name: "cur", value: "None" }] },
          ],
        },
        {
          title: "Swap the two values",
          body:
            "The traversal is done. Exchange the values of the two recorded nodes: the node holding 3 becomes 1, the node holding 1 becomes 3. No structure changed, and only a few pointers were used along the way.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            { kind: "vars", label: "swapped", items: [{ name: "broken[0].val", value: "3 → 1" }, { name: "broken[1].val", value: "1 → 3" }] },
            { kind: "answer", label: "return", value: "root = [3, 1, null, null, 2]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
