import type { Lesson } from "../../lib/types";

/** LeetCode level-order serialization of the example tree (null = missing child). */
const TREE: (string | number)[] = [
  1, 4, 4, "null", 2, 2, "null", 1, "null", 6, 8, "null", "null", "null", "null", 1, 3,
];

/** Position of every slot in TREE: L = left child, R = right child. */
const LABELS = [
  "root", "L", "R", "LL", "LR", "RL", "RR", "LRL", "LRR", "RLL", "RLR", "LRLL", "LRLR", "RLLL", "RLLR", "RLRL", "RLRR",
];

export const linkedListInBinaryTree: Lesson = {
  question: 1367,
  statement:
    "Given a binary tree `root` and a linked list with first node `head`, return `true` if the list's values appear along some downward path in the tree - a path that starts at any node and only moves to children - and `false` otherwise.",
  example: {
    input:
      "head = [1,4,2,6], root = [1,4,4,null,2,2,null,1,null,6,8,null,null,null,null,1,3]",
    output: "true",
    explanation:
      "1 → 4 → 2 → 6 is a downward path: 1 at the root, 4 as its right child, 2 as that node's left child, 6 as that node's left child.",
  },
  tags: ["Linked List", "Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "restart-every-node",
      name: "Restart at every node",
      tagline: "Try to match the list starting at each tree node; retry at every child when it fails.",
      time: "O(n · l)",
      space: "O(h)",
      pseudocode: [
        "def match(head, node):",
        "    if head is None: return True",
        "    if node is None: return False",
        "    if node.val != head.val: return False",
        "    return match(head.next, node.left) or match(head.next, node.right)",
        "def is_sub_path(head, root):",
        "    if root is None: return False",
        "    return match(head, root) or is_sub_path(head, root.left) or is_sub_path(head, root.right)",
      ],
      code: `def is_sub_path(head, root):
    def match(head, node):
        if head is None:
            return True
        if node is None:
            return False
        if node.val != head.val:
            return False
        return match(head.next, node.left) or match(head.next, node.right)
    if root is None:
        return False
    return (match(head, root)
            or is_sub_path(head, root.left)
            or is_sub_path(head, root.right))`,
      steps: [
        {
          title: "Start a match at the root",
          body:
            "The outer function `is_sub_path` never gives up on a node: it tries to match the whole list starting at `root`, and if that fails it retries at every other node.\n\nThe first candidate is the root itself. The list is `1 → 4 → 2 → 6`, shown below.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
              caption: "level order with null slots - each cell is labelled by its path from the root",
            },
          ],
        },
        {
          title: "1 = 1, so the list moves to 4",
          body:
            "`match` compares the current list node with the tree node. 1 equals 1, so it advances to `head.next = 4`.\n\nA downward path may continue left or right, so both children are now matched against 4 - the `or` decides which one to try first.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "found" },
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "advance the list" },
          ],
        },
        {
          title: "Left child 4 matches too",
          body:
            "The `or` tries the left child first: `match(4, L)`. `L` holds 4 and the list is at 4 - equal again, so the list pointer becomes 2 and the children of `L` become the next candidates.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "advance the list" },
          ],
        },
        {
          title: "Left child of L is missing",
          body:
            "The list still needs 2. The first recursive call is `match(2, L.left)` - but `L`'s left child is `null`.\n\nA missing node cannot extend any path, so this call returns False immediately: that is the second base case.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 1: "visited", 3: "out" },
              pointers: [{ name: "node", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(2, LL)", args: "node is None → False", state: "returning" },
                { name: "match(4, L)", state: "waiting" },
                { name: "match(1, root)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "L's right child 2 matches",
          body:
            "The `or` moves to the right child of `L`: `LR` holds 2 and the list is also at 2. The list pointer advances to 6 and the search continues below `LR`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 1: "visited", 3: "muted", 4: "active" },
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "advance the list" },
          ],
        },
        {
          title: "1 ≠ 6, so this start fails",
          body:
            "Now the list needs 6. `LR`'s left child is 1 - compute the comparison: 1 is not 6, so `match` returns False without descending further. `LR`'s right child is `null`, also False.\n\nBoth children failed, so `match(4, L)` returns False as well and the whole `L` branch is dead.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 4: "visited", 7: "compare", 8: "out" },
              pointers: [{ name: "node", index: 7 }],
            },
            { kind: "calc", left: "1", op: "==", right: "6", result: "False", verdictText: "mismatch → return False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "match(6, LRL)", args: "1 ≠ 6 → False", state: "returning" },
                { name: "match(2, LR)", state: "waiting" },
                { name: "match(4, L)", state: "waiting" },
                { name: "match(1, root)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The other 4: match at R",
          body:
            "Back at the root, the `or` tries the right child: `R` also holds 4. The list pointer is back at 2 - each call gets its own copy of `head`, so nothing was consumed globally by the failed branch.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 1: "muted", 2: "active" },
            },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "advance the list" },
          ],
        },
        {
          title: "2 matches again",
          body:
            "`R`'s left child is 2 and the list is at 2 - equal, so the list pointer moves to 6. This time the branch below the 2 is richer.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 2: "visited", 5: "active" },
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "advance the list" },
          ],
        },
        {
          title: "6 matches → the list is empty → True",
          body:
            "`RL`'s left child is 6, exactly what the list needs. After this match `head.next` is `None`, and the next call hits the first base case: an exhausted list means the whole pattern was found.\n\nTrue bubbles up through every waiting frame, so the answer is `true`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "found", 1: "muted", 2: "found", 4: "muted", 5: "found", 7: "muted", 8: "muted", 9: "found" },
              connectors: [
                { from: 0, to: 2, tone: "mint" },
                { from: 2, to: 5, tone: "mint" },
                { from: 5, to: 9, tone: "mint" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "1 → 4 → 2 → 6 along R → RL → RLL" },
          ],
        },
      ],
    },
    {
      id: "iterative-stacks",
      name: "Iterative stacks",
      tagline: "An outer stack of start nodes and an inner stack of (tree, list) pairs - no recursion depth limit.",
      time: "O(n · l)",
      space: "O(n + l)",
      pseudocode: [
        "starts = [root]",
        "while starts:",
        "    start = starts.pop()",
        "    if start is None: continue",
        "    starts.append(start.right); starts.append(start.left)",
        "    stack = [(start, head)]",
        "    while stack:",
        "        node, cur = stack.pop()",
        "        if cur is None: return True",
        "        if node is None: continue",
        "        if node.val == cur.val:",
        "            stack.append((node.right, cur.next)); stack.append((node.left, cur.next))",
        "return False",
      ],
      code: `def is_sub_path(head, root):
    starts = [root]
    while starts:
        start = starts.pop()
        if start is None:
            continue
        starts.append(start.right)
        starts.append(start.left)
        stack = [(start, head)]
        while stack:
            node, cur = stack.pop()
            if cur is None:
                return True
            if node is None:
                continue
            if node.val == cur.val:
                stack.append((node.right, cur.next))
                stack.append((node.left, cur.next))
    return False`,
      steps: [
        {
          title: "Seed the outer stack with root",
          body:
            "The outer stack `starts` holds tree nodes that may begin the list. It begins with just the root.\n\nEvery node will be popped once and its children pushed back, so no start is ever missed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "stack", label: "starts", items: [{ value: "1@root", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop root, push its children",
          body:
            "`starts.pop()` removes the root, then its right and left children are appended. Because a stack is last-in-first-out, `L` sits on top and will be tried first.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "visited" },
            },
            {
              kind: "stack",
              label: "starts",
              items: [{ value: "4@R" }, { value: "4@L", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Open a match stack for this start",
          body:
            "For the popped start, an inner stack holds `(tree node, list node)` pairs that are being matched. It starts with the root and the head of the list.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "active" },
              pointers: [{ name: "head", index: 0 }],
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "stack", label: "match stack", items: [{ value: "(1@root, 1)", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "1 = 1 → push both children with 4",
          body:
            "Pop the pair: 1 equals 1, so both children become continuations paired with `cur.next = 4`.\n\nRight is pushed first, left second - so the left child is explored first.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "found" },
            },
            {
              kind: "stack",
              label: "match stack",
              items: [{ value: "(4@R, 4)" }, { value: "(4@L, 4)", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "push children with 4" },
          ],
        },
        {
          title: "Pop (4@L, 4): push its children",
          body:
            "4 equals 4 again, so the children of `L` are pushed, each paired with the next list value 2. Left goes on top, so `LL` will be popped first.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            {
              kind: "stack",
              label: "match stack",
              items: [{ value: "(4@R, 4)" }, { value: "(2@LR, 2)" }, { value: "(null@LL, 2)", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Null nodes are skipped",
          body:
            "Pop `(null@LL, 2)` - the tree side is `null`. The pair is discarded without comparing values, because a missing node cannot continue a path.\n\nNow `(2@LR, 2)` rises to the top.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 3: "out" },
              pointers: [{ name: "node", index: 3 }],
            },
            {
              kind: "stack",
              label: "match stack",
              items: [{ value: "(4@R, 4)" }, { value: "(2@LR, 2)", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop (2@LR, 2): push (LRL, 6) and (LRR, 6)",
          body:
            "2 equals 2, so both children of `LR` are paired with the next list value 6. The left child `LRL` goes on top.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 4: "active" },
              pointers: [{ name: "node", index: 4 }],
            },
            {
              kind: "stack",
              label: "match stack",
              items: [{ value: "(4@R, 4)" }, { value: "(null@LRR, 6)" }, { value: "(1@LRL, 6)", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "push children with 6" },
          ],
        },
        {
          title: "1 ≠ 6 → dead end, L branch exhausted",
          body:
            "The pair expects 6 but the node holds 1, so nothing is pushed for it. `(null@LRR, 6)` is skipped next, and the top of the stack is `(4@R, 4)` again.\n\nEverything reachable from `L` has been tried and failed.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 7: "compare", 8: "out" },
              pointers: [{ name: "node", index: 7 }],
            },
            {
              kind: "stack",
              label: "match stack",
              items: [{ value: "(4@R, 4)", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "1", op: "==", right: "6", result: "False", verdictText: "no children pushed" },
          ],
        },
        {
          title: "Pop (4@R, 4): push (RL, 2) and (RR, 2)",
          body:
            "The right 4 matches, so its children are pushed with list value 2. `RL` is a real node; `RR` is `null` and will be skipped.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 2: "found" },
              pointers: [{ name: "node", index: 2 }],
            },
            {
              kind: "stack",
              label: "match stack",
              items: [{ value: "(null@RR, 2)" }, { value: "(2@RL, 2)", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "push children with 2" },
          ],
        },
        {
          title: "Pop (2@RL, 2): push (RLL, 6) and (RLR, 6)",
          body:
            "2 equals 2, so the children of `RL` are paired with 6. The left child `RLL` holds 6; the right child `RLR` holds 8.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 5: "active" },
              pointers: [{ name: "node", index: 5 }],
            },
            {
              kind: "stack",
              label: "match stack",
              items: [{ value: "(8@RLR, 6)" }, { value: "(6@RLL, 6)", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "push children with 6" },
          ],
        },
        {
          title: "Pop (6@RLL, 6): push (None, None)",
          body:
            "6 equals 6, so the children of `RLL` are pushed with `cur.next` - which is `None`. Both children are `null`, so the stack now holds two `(None, None)` pairs.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 9: "found" },
              pointers: [{ name: "node", index: 9 }],
            },
            {
              kind: "stack",
              label: "match stack",
              items: [{ value: "(None, None)" }, { value: "(None, None)", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop (None, None): cur is None → True",
          body:
            "The next pop has `cur = None`: every list node has been matched along one downward path, so the check at the top of the loop returns True.\n\nNo recursion was used, so even a 2500-node tree cannot overflow Python's call stack.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "found", 2: "found", 5: "found", 9: "found" },
              connectors: [
                { from: 0, to: 2, tone: "mint" },
                { from: 2, to: 5, tone: "mint" },
                { from: 5, to: 9, tone: "mint" },
              ],
            },
            { kind: "stack", label: "match stack", items: [{ value: "(None, None)", state: "active" }], topLabel: "top" },
            { kind: "answer", label: "return", value: "true", sub: "O(n · l) time · O(n + l) space" },
          ],
        },
      ],
    },
    {
      id: "kmp-on-tree",
      name: "KMP along the tree",
      tagline: "Precompute the list's prefix table, then walk the tree once carrying how much of the list is matched.",
      time: "O(n + l)",
      space: "O(h + l)",
      pseudocode: [
        "pattern = values of the linked list",
        "prefix = [-1] * len(pattern); j = -1",
        "for i in 1..len(pattern)-1:",
        "    while j >= 0 and pattern[j + 1] != pattern[i]: j = prefix[j]",
        "    if pattern[j + 1] == pattern[i]: j += 1",
        "    prefix[i] = j",
        "def dfs(node, j):",
        "    if node is None: return False",
        "    while j >= 0 and pattern[j + 1] != node.val: j = prefix[j]",
        "    if pattern[j + 1] == node.val: j += 1",
        "    if j == len(pattern) - 1: return True",
        "    return dfs(node.left, j) or dfs(node.right, j)",
        "return dfs(root, -1)",
      ],
      code: `def is_sub_path(head, root):
    pattern, node = [], head
    while node:
        pattern.append(node.val)
        node = node.next
    prefix, j = [-1] * len(pattern), -1
    for i in range(1, len(pattern)):
        while j >= 0 and pattern[j + 1] != pattern[i]:
            j = prefix[j]
        if pattern[j + 1] == pattern[i]:
            j += 1
        prefix[i] = j
    def dfs(node, j):
        if node is None:
            return False
        while j >= 0 and pattern[j + 1] != node.val:
            j = prefix[j]
        if pattern[j + 1] == node.val:
            j += 1
        if j == len(pattern) - 1:
            return True
        return dfs(node.left, j) or dfs(node.right, j)
    return dfs(root, -1)`,
      steps: [
        {
          title: "Turn the list into a pattern",
          body:
            "KMP treats the linked list as a pattern and the root-to-node paths as text. First, copy the list values into a plain array so they can be indexed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "list",
              label: "head",
              nodes: [1, 4, 2, 6],
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "array", label: "pattern", values: [1, 4, 2, 6], states: { 0: "active" } },
          ],
        },
        {
          title: "Prefix table: where to resume after a mismatch",
          body:
            "`prefix[i]` is the length of the longest proper prefix of `pattern[:i+1]` that is also a suffix, minus one. After a mismatch at `i`, the next position worth checking is `prefix[i] + 1`.\n\nHere all four values are distinct, so nothing repeats and every entry is -1 - a mismatch always restarts at position 0. For a pattern like `[1,2,1,2,3]` the table would be `[-1,-1,0,1,-1]`, and that is where KMP really pays off.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "pattern", values: [1, 4, 2, 6] },
            { kind: "array", label: "prefix", values: [-1, -1, -1, -1], states: { 1: "active" } },
            { kind: "calc", left: "pattern[0] = 1", op: "≠", right: "pattern[1] = 4", result: "prefix[1] = -1", verdictText: "restart at 0" },
          ],
        },
        {
          title: "dfs(root, -1): j starts before the pattern",
          body:
            "`j` is the index of the last matched pattern value; -1 means nothing is matched yet. The search begins at the root, and every recursive call carries its own `j`.",
          pseudoLine: 13,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "active" },
              pointers: [{ name: "node", index: 0 }],
            },
            { kind: "vars", items: [{ name: "j", value: "-1" }, { name: "pattern[j+1]", value: "1" }] },
          ],
        },
        {
          title: "Root 1 matches pattern[0] → j = 0",
          body:
            "With `j = -1` the while loop is skipped, and `pattern[j+1] = pattern[0] = 1` is compared with the node. It matches, so `j` becomes 0: one list node is matched.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "found" },
            },
            { kind: "array", label: "pattern", values: [1, 4, 2, 6], states: { 0: "found" } },
            { kind: "calc", left: "1", op: "==", right: "1", result: "j = 0", verdict: "match", verdictText: "one value matched" },
          ],
        },
        {
          title: "Left child 4 matches pattern[1] → j = 1",
          body:
            "Descend to `L`, which holds 4. `pattern[j+1] = pattern[1] = 4` matches, so `j` becomes 1 - the list prefix `1 → 4` is matched on this root-to-node path.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "node", index: 1 }],
            },
            { kind: "array", label: "pattern", values: [1, 4, 2, 6], states: { 0: "found", 1: "found" } },
            { kind: "calc", left: "4", op: "==", right: "4", result: "j = 1", verdict: "match" },
          ],
        },
        {
          title: "At 2: pattern[2] = 2 → j = 2",
          body:
            "`L`'s left child is `null`, so the right child `LR` is tried and holds 2. `pattern[2] = 2` matches: three list nodes are now matched, `1 → 4 → 2`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 1: "visited", 3: "out", 4: "active" },
              pointers: [{ name: "node", index: 4 }],
            },
            { kind: "array", label: "pattern", values: [1, 4, 2, 6], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "calc", left: "2", op: "==", right: "2", result: "j = 2", verdict: "match" },
          ],
        },
        {
          title: "At 1: pattern[3] = 6 ≠ 1 → fall back",
          body:
            "The next list value is 6 but the node is 1. Instead of restarting from scratch, KMP jumps: `j = prefix[2] = -1`.\n\nNow `pattern[0] = 1` is compared again - and this very node matches it, so `j` becomes 0. One node played two roles: it failed position 3 and started position 0.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 4: "visited", 7: "active" },
              pointers: [{ name: "node", index: 7 }],
            },
            { kind: "array", label: "pattern", values: [1, 4, 2, 6], states: { 3: "compare", 0: "found" } },
            { kind: "calc", left: "6", op: "≠", right: "1", result: "j = prefix[2] = -1", verdictText: "fall back, do not restart" },
            { kind: "calc", left: "1", op: "==", right: "1", result: "j = 0", verdict: "match", verdictText: "the same node starts a new match" },
          ],
        },
        {
          title: "Null children → this branch returns False",
          body:
            "With `j = 0` the search continues below `LRL`, but both children are `null`, so those calls return False. `LRR` is `null` too - the whole `L` subtree cannot finish the list.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 7: "visited", 8: "out" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(null, 0)", args: "returns False", state: "returning" },
                { name: "dfs(1, 2)", state: "waiting" },
                { name: "dfs(2, 1)", state: "waiting" },
                { name: "dfs(4, 0)", state: "waiting" },
                { name: "dfs(root, -1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at the root: R is 4 → j = 1",
          body:
            "After the left subtree fails, the root's right child `R` is visited with the same `j = 0` the root passed down. It holds 4, matching `pattern[1]`, so `j` becomes 1.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "visited", 1: "muted", 2: "active" },
              pointers: [{ name: "node", index: 2 }],
            },
            { kind: "array", label: "pattern", values: [1, 4, 2, 6], states: { 0: "found", 1: "found" } },
            { kind: "calc", left: "4", op: "==", right: "4", result: "j = 1", verdict: "match" },
          ],
        },
        {
          title: "RL is 2 → j = 2",
          body:
            "`R`'s left child is 2, matching `pattern[2]`. Three values matched again: `1 → 4 → 2`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 2: "visited", 5: "active" },
              pointers: [{ name: "node", index: 5 }],
            },
            { kind: "array", label: "pattern", values: [1, 4, 2, 6], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "calc", left: "2", op: "==", right: "2", result: "j = 2", verdict: "match" },
          ],
        },
        {
          title: "6 completes the pattern → True",
          body:
            "`RL`'s left child is 6, matching the final `pattern[3]`. Now `j = 3 = len(pattern) - 1`, so the whole list lies on the downward path root → R → RL → RLL.\n\nEvery tree node was visited at most once, so the search is O(n + l).",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "array", label: "pattern", values: [1, 4, 2, 6], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            {
              kind: "array",
              label: "root",
              values: TREE,
              indexLabels: LABELS,
              states: { 0: "found", 1: "muted", 2: "found", 4: "muted", 5: "found", 7: "muted", 8: "muted", 9: "found" },
              connectors: [
                { from: 0, to: 2, tone: "mint" },
                { from: 2, to: 5, tone: "mint" },
                { from: 5, to: 9, tone: "mint" },
              ],
            },
            { kind: "calc", left: "6", op: "==", right: "6", result: "j = 3 = len - 1", verdict: "match", verdictText: "whole pattern matched" },
            { kind: "answer", label: "return", value: "true", sub: "O(n + l) time · O(h + l) space" },
          ],
        },
      ],
    },
  ],
};
