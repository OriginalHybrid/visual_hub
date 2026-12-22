import type { Lesson } from "../../lib/types";

export const mergeTwoBinaryTrees: Lesson = {
  question: 617,
  statement:
    "You are given two binary trees `root1` and `root2`. Imagine laying one tree on top of the other: where two nodes overlap, their values are summed into a single node; where only one tree has a node, that node is kept as is. Return the merged tree.",
  example: {
    input: "root1 = [1,3,2,5], root2 = [2,1,3,null,4,null,7]",
    output: "[3,4,5,5,4,null,7]",
    explanation:
      "Roots overlap: 1 + 2 = 3. Left children: 3 + 1 = 4. Right children: 2 + 3 = 5. Meanwhile 5 and 4 exist on one side only, and 7 has no partner in root1 - all three are kept unchanged.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "recursive",
      name: "Recursive merge",
      tagline: "Sum where both nodes exist, hand back the subtree that exists otherwise - one call per pair.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if t1 is None: return t2",
        "if t2 is None: return t1",
        "t1.val += t2.val",
        "t1.left = merge(t1.left, t2.left)",
        "t1.right = merge(t1.right, t2.right)",
        "return t1",
      ],
      code: `def merge_trees(t1, t2):
    if t1 is None:
        return t2
    if t2 is None:
        return t1
    t1.val += t2.val
    t1.left = merge_trees(t1.left, t2.left)
    t1.right = merge_trees(t1.right, t2.right)
    return t1`,
      steps: [
        {
          title: "Pair the two roots",
          body:
            "Both trees are drawn as trees, with a pointer marking the node each one is visiting.\n\nThe merge always walks the two trees in lockstep - one node from each tree at the same position. It starts with the pair (1, 2).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "1", state: "active" },
                { label: "3", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
              ],
              pointers: [{ name: "t1", node: 0 }],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "2", state: "active" },
                { label: "1", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
              pointers: [{ name: "t2", node: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "merge(1, 2)", state: "active" }] },
          ],
        },
        {
          title: "t1 = 1 is not None",
          body:
            "The first guard asks whether the first tree has run out at this position. 1 is a real node, so the test is False - the call does not return t2 early.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "first guard",
              left: "1",
              op: "is",
              right: "None",
              result: "False",
              verdictText: "not empty → keep going",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "merge(1, 2)", state: "active" }] },
          ],
        },
        {
          title: "t2 = 2 is not None",
          body:
            "The same question for the second tree: 2 exists too. Both nodes are present - this is an overlap, the only case where values get added.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "second guard",
              left: "2",
              op: "is",
              right: "None",
              result: "False",
              verdictText: "both nodes exist → overlap",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "merge(1, 2)", state: "active" }] },
          ],
        },
        {
          title: "Sum the overlap: 1 + 2 = 3",
          body:
            "Both nodes exist, so their values are added and written back into t1: `t1.val += t2.val`.\n\nThe first tree's root becomes 3, and the second tree's root is no longer needed.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "new root value" },
            {
              kind: "tree",
              label: "root1 (merged)",
              nodes: [
                { label: "3", state: "found" },
                { label: "3", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
              ],
              caption: "t1 is reused - its root now holds 3",
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "2", state: "muted" },
                { label: "1", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
          ],
        },
        {
          title: "Recurse left: merge(3, 1)",
          body:
            "The next line pairs the left children and lets the same function solve that subtree; the current frame waits for the result.\n\nBoth pointers move to the left child: 3 on root1, 1 on root2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge(3, 1)", state: "active" },
                { name: "merge(1, 2)", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3", state: "visited" },
                { label: "3", parent: 0, side: "L", state: "active" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
              ],
              pointers: [{ name: "t1.left", node: 1 }],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "2", state: "muted" },
                { label: "1", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
              pointers: [{ name: "t2.left", node: 1 }],
            },
          ],
        },
        {
          title: "Overlap again: 3 + 1 = 4",
          body:
            "Both nodes exist, so the guards pass again and the values are summed: `3 + 1 = 4`.\n\nThe merged tree's left child now holds 4.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "left child becomes 4" },
            {
              kind: "tree",
              label: "root1 (merged)",
              nodes: [
                { label: "3", state: "visited" },
                { label: "4", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
              ],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "2", state: "muted" },
                { label: "1", parent: 0, side: "L", state: "muted" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
          ],
        },
        {
          title: "Recurse left-left: merge(5, None)",
          body:
            "Inside merge(3, 1) the left children are paired next: 5 from the first tree against `null` from the second.\n\nNow one side of the pair is missing.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge(5, None)", state: "active" },
                { name: "merge(3, 1)", state: "waiting" },
                { name: "merge(1, 2)", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3" },
                { label: "4", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L", state: "active" },
              ],
              pointers: [{ name: "t1.left.left", node: 3 }],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "2" },
                { label: "1", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "t2.left.left is None - nothing to merge with",
            },
          ],
        },
        {
          title: "t2 is None → return 5",
          body:
            "The first guard is False (5 exists) but the second is True, so the call returns t1 immediately: the whole subtree rooted at 5 is kept without visiting a single node inside it.\n\nThat is the base case `5 + nothing = 5`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "second guard",
              left: "t2",
              op: "is",
              right: "None",
              result: "True",
              verdictText: "return t1 = 5",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge(5, None)", args: "returns 5", state: "returning" },
                { name: "merge(3, 1)", state: "waiting" },
                { name: "merge(1, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Recurse left-right: merge(None, 4)",
          body:
            "Back in merge(3, 1), the right children are paired: 3 has no right child, while the second tree's 1 has 4.\n\nThis time the first tree is the empty side.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge(None, 4)", state: "active" },
                { name: "merge(3, 1)", state: "waiting" },
                { name: "merge(1, 2)", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3" },
                { label: "4", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
              ],
              caption: "t1.left.right is None - nothing on this side",
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "2" },
                { label: "1", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "7", parent: 2, side: "R" },
              ],
              pointers: [{ name: "t2.left.right", node: 3 }],
            },
          ],
        },
        {
          title: "t1 is None → return 4",
          body:
            "The first guard fires: `t1 is None` is True, so the call returns t2 - the entire subtree rooted at 4 is kept as is.\n\nThis also completes merge(3, 1): its left call returned 5 and its right call returned 4, so it returns 4 with children 5 and 4.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "first guard",
              left: "t1",
              op: "is",
              right: "None",
              result: "True",
              verdictText: "return t2 = 4",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge(None, 4)", args: "returns 4", state: "returning" },
                { name: "merge(3, 1)", state: "waiting" },
                { name: "merge(1, 2)", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "2" },
                { label: "1", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
          ],
        },
        {
          title: "Right side: 2 + 3 = 5",
          body:
            "The left call came back with 4, so the root pairs its right children: 2 and 3. Both exist → `2 + 3 = 5`, stored in the root's right child.\n\nThis subtree's children are then resolved by the same base cases.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "right child becomes 5" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "merge(2, 3)", state: "active" },
                { name: "merge(1, 2)", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "root1 (merged)",
              nodes: [
                { label: "3" },
                { label: "4", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "5", parent: 1, side: "L", state: "found" },
                { label: "4", parent: 1, side: "R", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the merged tree",
          body:
            "2's left pair is (None, None) and its right pair is (None, 7): the base cases keep the empty side empty and attach 7 as 5's right child. Every call has now returned, so the root 3 is handed back.\n\nThe merged level order is `[3,4,5,5,4,null,7]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "merged tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "4", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "5", parent: 1, side: "L", state: "found" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
              caption: "5 has no left child · 7 hangs off its right",
            },
            { kind: "answer", label: "return", value: "[3,4,5,5,4,null,7]", sub: "O(n) time · O(h) stack" },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack",
      tagline: "Keep an explicit stack of node pairs - attach the whole subtree whenever one side is missing.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if t1 is None: return t2",
        "stack = [(t1, t2)]",
        "while stack:",
        "    a, b = stack.pop()",
        "    if a is None or b is None: continue",
        "    a.val += b.val",
        "    if a.left is None: a.left = b.left",
        "    else: push (a.left, b.left)",
        "    if a.right is None: a.right = b.right",
        "    else: push (a.right, b.right)",
        "return t1",
      ],
      code: `def merge_trees(t1, t2):
    if t1 is None:
        return t2
    stack = [(t1, t2)]
    while stack:
        a, b = stack.pop()
        if a is None or b is None:
            continue
        a.val += b.val
        if a.left is None:
            a.left = b.left
        else:
            stack.append((a.left, b.left))
        if a.right is None:
            a.right = b.right
        else:
            stack.append((a.right, b.right))
    return t1`,
      steps: [
        {
          title: "Seed the stack with (1, 2)",
          body:
            "The iterative version keeps its own stack of node pairs instead of relying on the call stack. Each pair marks a position where the two trees must be merged.\n\nStart with the two roots.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "1", state: "active" },
                { label: "3", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
              ],
              pointers: [{ name: "t1", node: 0 }],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "2", state: "active" },
                { label: "1", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
              pointers: [{ name: "t2", node: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "(1, 2)", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop (1, 2) - neither is None",
          body:
            "`stack.pop()` removes the newest pair and unpacks it into `a` and `b`. Then the guard asks whether either side is missing.\n\nBoth are real nodes, so the check is `False or False` → False and nothing is skipped.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1", state: "active" },
                { name: "b", value: "2", state: "active" },
              ],
            },
            { kind: "calc", left: "False", op: "or", right: "False", result: "False", verdictText: "do not skip" },
          ],
        },
        {
          title: "Sum: 1 + 2 = 3",
          body: "Both nodes exist, so their values are added into `a`. The root of the merged tree becomes 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "match", verdictText: "a.val becomes 3" },
            {
              kind: "tree",
              label: "root1 (merged)",
              nodes: [
                { label: "3", state: "found" },
                { label: "3", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
              ],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "2", state: "muted" },
                { label: "1", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
                { label: "4", parent: 1, side: "R" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
          ],
        },
        {
          title: "a.left exists → push (3, 1)",
          body:
            "For each side there are two cases. `a.left` is 3, not None, so nothing is attached - instead the pair `(a.left, b.left)` = (3, 1) is pushed for later.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "a.left is None?",
              left: "3",
              op: "is",
              right: "None",
              result: "False",
              verdictText: "push the pair instead",
            },
            { kind: "stack", label: "stack", items: [{ value: "(3, 1)", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "a.right exists → push (2, 3)",
          body:
            "Same test on the right: `a.right` is 2, so the pair (2, 3) is pushed on top.\n\nBecause a stack is LIFO, the right pair is processed first.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              label: "a.right is None?",
              left: "2",
              op: "is",
              right: "None",
              result: "False",
              verdictText: "push the pair",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(2, 3)", state: "active" }, { value: "(3, 1)" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop (2, 3): 2 + 3 = 5",
          body:
            "The newest pair is (2, 3), so it pops first: `a = 2`, `b = 3`. Neither is None, and `2 + 3 = 5` is stored in the root's right child.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(3, 1)" }] },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2", state: "active" },
                { name: "b", value: "3", state: "active" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "right child becomes 5" },
            {
              kind: "tree",
              label: "root1 (merged)",
              nodes: [
                { label: "3" },
                { label: "3", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R", state: "found" },
                { label: "5", parent: 1, side: "L" },
              ],
            },
          ],
        },
        {
          title: "a.left is None → attach b.left",
          body:
            "2 has no left child, so there is nothing to merge into: the second tree's left child is attached directly. Here `b.left` is also None, so the attached left child stays empty.\n\nThis attach shortcut is what keeps the merge linear.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "a.left is None?",
              left: "None",
              op: "is",
              right: "None",
              result: "True",
              verdictText: "attach b.left = None",
            },
            {
              kind: "tree",
              label: "root1 (merged)",
              nodes: [
                { label: "3" },
                { label: "3", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
              ],
              caption: "5's left child is empty",
            },
          ],
        },
        {
          title: "a.right is None → attach 7",
          body:
            "The right child is missing too, but this time `b.right` exists: 7 is linked in as 5's right child in one move, without touching anything inside it.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "a.right is None?",
              left: "None",
              op: "is",
              right: "None",
              result: "True",
              verdictText: "attach b.right = 7",
            },
            {
              kind: "tree",
              label: "root1 (merged)",
              nodes: [
                { label: "3" },
                { label: "3", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop (3, 1): 3 + 1 = 4",
          body: "Back to the remaining pair: `a = 3`, `b = 1`, and `3 + 1 = 4` is stored in the root's left child.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "3", state: "active" },
                { name: "b", value: "1", state: "active" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "left child becomes 4" },
            {
              kind: "tree",
              label: "root1 (merged)",
              nodes: [
                { label: "3" },
                { label: "4", parent: 0, side: "L", state: "found" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
          ],
        },
        {
          title: "a.left exists → push (5, None)",
          body:
            "3 has a left child (5), so that pair goes on the stack. Its right child is missing, but the second tree's right child is 4 - that attachment is handled next.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              label: "a.left is None?",
              left: "5",
              op: "is",
              right: "None",
              result: "False",
              verdictText: "push the pair",
            },
            { kind: "stack", label: "stack", items: [{ value: "(5, None)", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "a.right is None → attach 4",
          body:
            "The right child of 3 is missing, so `b.right = 4` is linked in directly as 3's right child. The merged tree now matches the finished result.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "a.right is None?",
              left: "None",
              op: "is",
              right: "None",
              result: "True",
              verdictText: "attach b.right = 4",
            },
            {
              kind: "tree",
              label: "root1 (merged)",
              nodes: [
                { label: "3" },
                { label: "4", parent: 0, side: "L" },
                { label: "5", parent: 0, side: "R" },
                { label: "5", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
          ],
        },
        {
          title: "Pop (5, None) → skip, return t1",
          body:
            "The last pair pops as (5, None): `b` is None, so the guard hits `continue` and 5 is left untouched. The stack is empty and the loop ends, returning t1.\n\nSame answer as the recursive version, but the stack held pairs instead of call frames - no recursion limit.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty after the skip" },
            { kind: "answer", label: "return", value: "[3,4,5,5,4,null,7]", sub: "O(n) time · O(n) worst-case stack" },
          ],
        },
      ],
    },
  ],
};
