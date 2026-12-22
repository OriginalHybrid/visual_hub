import type { Lesson } from "../../lib/types";

export const removeLeafNodes: Lesson = {
  question: 1325,
  statement:
    "Given the `root` of a binary tree and an integer `target`, delete every leaf node whose value is `target`. A node that becomes a leaf after its children are deleted must be deleted too. Return the resulting root, or `null` if the tree is emptied.",
  example: {
    input: "root = [1,2,3,2,null,2,4], target = 2",
    output: "[1,null,3,null,4]",
    explanation: "The two 2s on the left collapse upward; the 2 under 3 is removed; 4 stays.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "repeat-sweeps",
      name: "Repeat sweeps",
      tagline: "Delete one layer of leaves per sweep and repeat until a sweep changes nothing.",
      time: "O(n · h)",
      space: "O(h)",
      pseudocode: [
        "dummy = TreeNode(0); dummy.left = root",
        "while True:",
        "    removed = False",
        "    stack = [dummy]",
        "    while stack:",
        "        node = stack.pop()",
        '        for attr in ("left", "right"):',
        "            child = getattr(node, attr)",
        "            if child is a leaf and child.val == target:",
        "                setattr(node, attr, None)",
        "                removed = True",
        "        push node's remaining children",
        "    if not removed:",
        "        return dummy.left",
      ],
      code: `def remove_leaf_nodes(root, target):
    dummy = TreeNode(0)
    dummy.left = root
    while True:
        removed = False
        stack = [dummy]
        while stack:
            node = stack.pop()
            for attr in ("left", "right"):
                child = getattr(node, attr)
                if child and not child.left and not child.right and child.val == target:
                    setattr(node, attr, None)
                    removed = True
            if node.left: stack.append(node.left)
            if node.right: stack.append(node.right)
        if not removed:
            return dummy.left`,
      steps: [
        {
          title: "Give the root a fake parent",
          body:
            "Deleting a node means updating its **parent's** pointer, so give the root one: `dummy.left = root`.\n\nNow every real node - including the root - has a parent, and the code never needs a special case.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 2, "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "dummy.left", value: "1" }] },
          ],
        },
        {
          title: "Sweep 1: pop 1",
          body:
            "The stack starts with the dummy. Popping 1, we inspect its children: left 2 has its own child, right 3 has two - neither is a leaf, so nothing is deleted.\n\nBoth get pushed, right last, so 3 will pop first.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 2, "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active", 1: "compare", 2: "compare" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "3", state: "active" },
                { value: "2" },
              ],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "2 is leaf", value: "False" },
                { name: "3 is leaf", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Pop 3: delete 2, keep 4",
          body:
            "3 pops first (last pushed, first popped). Its left child 2 is a leaf and equals the target → `setattr(node, 'left', None)` and `removed = True`.\n\nRight child 4 is a leaf too, but `4 == 2` is False, so it survives and goes on the stack.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 2, "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active", 5: "out", 6: "found" },
            },
            {
              kind: "calc",
              label: "left child",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "leaf and target → delete",
            },
          ],
        },
        {
          title: "Pop 2: delete the last 2",
          body:
            "4 pops next (no children), then the left 2: its only child is 2 - a leaf equal to the target - so it is deleted as well.\n\nSweep 1 removed two nodes, so `removed = True`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 2, "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "active", 3: "out", 5: "out", 6: "visited" },
            },
            { kind: "vars", items: [{ name: "removed", value: "True", state: "found" }] },
          ],
        },
        {
          title: "removed → sweep 2",
          body:
            "The outer `while True` only stops when a whole sweep deletes nothing. The last one deleted nodes, so run another.\n\nNotice what changed: the left 2 has no children now - it became a leaf.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "null", "null", "null", 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "sweep", value: "2" }] },
          ],
        },
        {
          title: "Sweep 2 deletes the exposed 2",
          body:
            "This time the dummy's child 1 has a left child 2 that is a leaf equal to the target → delete. 3 is not a leaf, so the sweep continues into it; 4 is not the target.\n\n`removed` is True again.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, "null", "null", "null", 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "out", 2: "visited", 6: "visited" },
            },
            { kind: "vars", items: [{ name: "removed", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Sweep 3: nothing to remove",
          body:
            "Now 1 has only right child 3, and 3 only right child 4. No target leaf is found, `removed` stays False and the loop stops.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, "null", 4],
              indexLabels: ["root", "L", "R", "RL", "RR"],
              states: { 2: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "removed", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Return dummy.left",
          body:
            "Returning `dummy.left` gives the new root 1.\n\nEach sweep is O(n) and one cascade layer is removed per sweep, so the worst case is O(n·h).",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "resulting tree",
              values: [1, "null", 3, "null", 4],
              indexLabels: ["root", "L", "R", "RL", "RR"],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[1,null,3,null,4]", sub: "O(n·h) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "reverse-preorder",
      name: "Reverse pre-order sweep",
      tagline: "Collect nodes in any parent-before-child order, then process that list backwards - children are always final first.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dummy = TreeNode(0); dummy.left = root",
        "order, stack = [], [dummy]",
        "while stack:",
        "    node = stack.pop(); order.append(node)",
        "    push node's children onto stack",
        "for node in reversed(order):",
        '    for attr in ("left", "right"):',
        "        child = getattr(node, attr)",
        "        if child is a leaf and child.val == target:",
        "            setattr(node, attr, None)",
        "return dummy.left",
      ],
      code: `def remove_leaf_nodes(root, target):
    dummy = TreeNode(0)
    dummy.left = root
    order, stack = [], [dummy]
    while stack:
        node = stack.pop()
        order.append(node)
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)
    for node in reversed(order):
        for attr in ("left", "right"):
            child = getattr(node, attr)
            if child and not child.left and not child.right and child.val == target:
                setattr(node, attr, None)
    return dummy.left`,
      steps: [
        {
          title: "Stack-driven pre-order",
          body:
            "Push the dummy and pop until the stack is empty, recording each node in `order` as it is popped and pushing its children.\n\nBecause a node is recorded **before** its children, every parent appears before its children in the list.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 2, "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "dummy", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "order", value: "[]" }] },
          ],
        },
        {
          title: "One valid pre-order",
          body:
            "The recorded order here is `dummy, 1, 3, 4, 2, 2, 2` (the last three are the three different 2 nodes).\n\nThe exact order depends on push order; the only guarantee that matters is parent-before-child.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "order",
              values: ["dummy", "1", "3", "4", "2", "2", "2"],
              indexLabels: ["#0", "#1", "#2", "#3", "#4", "#5", "#6"],
              caption: "values only - the three 2s are distinct nodes",
            },
          ],
        },
        {
          title: "Walk it backwards: children first",
          body:
            "`reversed(order)` starts with the deepest nodes. When a node is processed, all of its descendants have already been handled - so \"is this child a leaf now?\" is always up to date.\n\nNo cascades to babysit, no repeated sweeps.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "order",
              values: ["dummy", "1", "3", "4", "2", "2", "2"],
              indexLabels: ["#0", "#1", "#2", "#3", "#4", "#5", "#6"],
              states: { 6: "active" },
              caption: "processing from the end",
            },
          ],
        },
        {
          title: "2 (L) deletes 2 (LL)",
          body:
            "The first nodes have no children, so nothing happens. Then the left 2 is processed: its left child 2 is a leaf with value 2 → detach it.\n\nNote the left 2 is not checked itself - its own parent will do that later.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 2, "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "active", 3: "out" },
            },
          ],
        },
        {
          title: "3 deletes 2 (RL), keeps 4",
          body:
            "3 is processed after all of its descendants: left 2 is a target leaf → delete; right 4 is a leaf but `4 == 2` is False → keep.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "null", "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "active", 5: "out", 6: "found" },
            },
          ],
        },
        {
          title: "1 deletes 2 (L) - now a leaf",
          body:
            "Because 2 (LL) was removed earlier, 2 (L) has no children now - the check sees a target leaf and deletes it.\n\nFinally the dummy is processed: 1 still has right child 3, so it stays.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "null", "null", "null", 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active", 1: "out" },
            },
          ],
        },
        {
          title: "Return dummy.left",
          body:
            "Every node was visited once to build the order and once more in reverse: O(n) time, O(n) space for the list.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "resulting tree",
              values: [1, "null", 3, "null", 4],
              indexLabels: ["root", "L", "R", "RL", "RR"],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[1,null,3,null,4]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "postorder-recursion",
      name: "Post-order recursion",
      tagline: "Fix the children first, then decide the node: if it is now a target leaf, return None to its parent.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def remove_leaf_nodes(root, target):",
        "    if root is None:",
        "        return None",
        "    root.left = remove_leaf_nodes(root.left, target)",
        "    root.right = remove_leaf_nodes(root.right, target)",
        "    if root is a leaf and root.val == target:",
        "        return None",
        "    return root",
      ],
      code: `def remove_leaf_nodes(root, target):
    if root is None:
        return None
    root.left = remove_leaf_nodes(root.left, target)
    root.right = remove_leaf_nodes(root.right, target)
    if root.left is None and root.right is None and root.val == target:
        return None
    return root`,
      steps: [
        {
          title: "Enter 1: left subtree first",
          body:
            "The function repairs a subtree and returns its new root. Post-order means the children are repaired before the node decides anything: the result of the left call is assigned back to `root.left`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 2, "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "remove_leaf_nodes", args: "root=1, target=2", state: "active" }],
            },
          ],
        },
        {
          title: "Enter 2: left again",
          body:
            "1 is not None, so its left child is repaired with the same target: `remove_leaf_nodes(2, 2)`.\n\nThe frame for 1 waits for the result.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 2, "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "remove_leaf_nodes", args: "root=2, target=2", state: "active" },
                { name: "remove_leaf_nodes", args: "root=1, target=2", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 is a leaf equal to target → None",
          body:
            "The leftmost 2 has no children, so its two calls return None immediately. The check `root.left is None and root.right is None and root.val == target` is True → return None.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, 2, "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "visited", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "remove_leaf_nodes", args: "root=2 (LL) → returns None", state: "returning" },
                { name: "remove_leaf_nodes", args: "root=2 (L)", state: "active" },
                { name: "remove_leaf_nodes", args: "root=1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "leaf", value: "True" }] },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "delete this node" },
          ],
        },
        {
          title: "Back at 2 (L): leaf again → None",
          body:
            "The left call returned None, so `root.left = None`; the right child was already None. The same check now passes for this 2 → return None.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3, "null", "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "remove_leaf_nodes", args: "root=2 (L) → returns None", state: "returning" },
                { name: "remove_leaf_nodes", args: "root=1", state: "active" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "leaf and target" },
          ],
        },
        {
          title: "At 1: now the right subtree",
          body:
            "Both assignments at the root's left are done. `root.right = remove_leaf_nodes(root.right, target)` descends into 3.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, "null", "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 0: "active", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "remove_leaf_nodes", args: "root=3, target=2", state: "active" },
                { name: "remove_leaf_nodes", args: "root=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 3: left first",
          body: "3 is not None either - repair its left child 2 (RL) first.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, "null", "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 2: "visited", 5: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "remove_leaf_nodes", args: "root=2 (RL), target=2", state: "active" },
                { name: "remove_leaf_nodes", args: "root=3", state: "waiting" },
                { name: "remove_leaf_nodes", args: "root=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 (RL) is a leaf target → None",
          body: "No children and the value matches → return None, so 3's left pointer becomes None.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, "null", "null", 2, 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 5: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "remove_leaf_nodes", args: "root=2 (RL) → returns None", state: "returning" },
                { name: "remove_leaf_nodes", args: "root=3", state: "active" },
                { name: "remove_leaf_nodes", args: "root=1", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match" },
          ],
        },
        {
          title: "At 3: right child 4",
          body: "The left returned None, so now repair the right child: `remove_leaf_nodes(4, 2)`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, "null", "null", "null", 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 5: "out", 6: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "remove_leaf_nodes", args: "root=4, target=2", state: "active" },
                { name: "remove_leaf_nodes", args: "root=3", state: "waiting" },
                { name: "remove_leaf_nodes", args: "root=1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "4 is a leaf but 4 ≠ 2 → keep",
          body:
            "The check fails on `root.val == target` (`4 == 2` is False), so the node is returned unchanged - it stays in the tree.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, "null", "null", "null", 4],
              indexLabels: ["root", "L", "R", "LL", "LR", "RL", "RR"],
              states: { 6: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "remove_leaf_nodes", args: "root=4 → returns 4", state: "returning" },
                { name: "remove_leaf_nodes", args: "root=3", state: "active" },
                { name: "remove_leaf_nodes", args: "root=1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "leaf", value: "True" }] },
            { kind: "calc", left: "4", op: "==", right: "2", result: "False" },
          ],
        },
        {
          title: "3 is not a leaf → return 3",
          body:
            "`root.left` is None but `root.right` is 4, so the leaf test is False → return root (3).",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, "null", 3, "null", 4],
              indexLabels: ["root", "L", "R", "RL", "RR"],
              states: { 2: "found", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "remove_leaf_nodes", args: "root=3 → returns 3", state: "returning" },
                { name: "remove_leaf_nodes", args: "root=1", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "leaf", value: "False" }] },
          ],
        },
        {
          title: "1 is not a leaf → return 1",
          body:
            "The root's left is None and right is 3 → not a leaf → return the root.\n\nEvery node is visited once: O(n) time, O(h) stack.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "resulting tree",
              values: [1, "null", 3, "null", 4],
              indexLabels: ["root", "L", "R", "RL", "RR"],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "remove_leaf_nodes", args: "root=1 → returns 1", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "[1,null,3,null,4]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
