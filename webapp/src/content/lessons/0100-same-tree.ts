import type { Lesson } from "../../lib/types";

export const sameTree: Lesson = {
  question: 100,
  statement:
    "Given the roots of two binary trees `p` and `q`, return `true` if they are the same tree - structurally identical, with equal values at every matching node - and `false` otherwise.",
  example: {
    input: "p = [1,2], q = [1,null,2]",
    output: "false",
    explanation: "The root values match, but p has 2 as a left child while q has 2 as a right child.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "serialize",
      name: "Serialize + compare",
      tagline: "Write each tree as a preorder list with None markers, then compare the lists.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "def order(node):",
        "    if node is None: return [None]",
        "    return [node.val] + order(node.left) + order(node.right)",
        "return order(p) == order(q)",
      ],
      code: `def same_tree(p, q):
    def order(node):
        if node is None:
            return [None]
        return [node.val] + order(node.left) + order(node.right)
    return order(p) == order(q)`,
      steps: [
        {
          title: "Encode each tree as a list",
          body:
            "A bare preorder like `[1, 2]` is ambiguous - 2 could be a left child or a right child. So `order` also writes a marker for every missing child: node value, left subtree, right subtree, with `[None]` for an empty slot.\n\nShape becomes part of the list, and comparing two lists is trivial.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "p",
              nodes: [{ label: "1" }, { label: "2", parent: 0, side: "L" }],
              caption: "1 with a left child 2",
            },
            {
              kind: "tree",
              label: "q",
              nodes: [{ label: "1" }, { label: "2", parent: 0, side: "R" }],
              caption: "1 with a right child 2 - no left child",
            },
            { kind: "vars", items: [{ name: "encoding", value: "preorder + None markers" }] },
          ],
        },
        {
          title: "order(p): write 1 first",
          body:
            "Start at p's root. Its value goes first; the left call and the right call will be appended after it.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "p",
              nodes: [{ label: "1", state: "active" }, { label: "2", parent: 0, side: "L" }],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "order(1)", state: "active" }] },
            { kind: "vars", items: [{ name: "output so far", value: "[1]" }] },
          ],
        },
        {
          title: "Left child 2 has no children",
          body:
            "The left call lands on node 2. Before it can return, it must encode both of its children - and both are None.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "p",
              nodes: [{ label: "1", state: "visited" }, { label: "2", parent: 0, side: "L", state: "active" }],
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "order(2)", state: "active" },
                { name: "order(1)", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "2.left", value: "None" },
                { name: "2.right", value: "None" },
              ],
            },
          ],
        },
        {
          title: "An empty child returns [None]",
          body:
            "`order(None)` hits the base case: the list is just `[None]`. That marker is exactly what will later prove the two shapes differ.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "order(None)", args: "returns [None]", state: "returning" },
                { name: "order(2)", state: "waiting" },
                { name: "order(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "return", value: "[None]", state: "active" }] },
          ],
        },
        {
          title: "p encodes to [1, 2, None, None, None]",
          body:
            "Assemble the pieces: `[1] + ([2] + [None] + [None]) + [None]`.\n\nEvery real node contributes its value; every empty slot contributes one None.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "encode(p)", values: [1, 2, "None", "None", "None"] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "order(1)", args: "returns [1, 2, None, None, None]", state: "done" }],
            },
          ],
        },
        {
          title: "order(q): 1, then an empty left child",
          body:
            "Now encode q. Its root is also 1, but the left child is None, so a marker appears immediately after 1 - before any other value.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "q",
              nodes: [{ label: "1", state: "visited" }, { label: "2", parent: 0, side: "R" }],
              caption: "q.left is None",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "order(None)", state: "active" },
                { name: "order(1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "q.left", value: "None" }] },
          ],
        },
        {
          title: "q's right child is 2",
          body:
            "The right call finds node 2, which expands to `[2, None, None]` just like before. Putting it together: `[1] + [None] + [2, None, None]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "q",
              nodes: [{ label: "1", state: "visited" }, { label: "2", parent: 0, side: "R", state: "active" }],
              pointers: [{ name: "node", node: 1 }],
            },
            { kind: "array", label: "encode(q)", values: [1, "None", 2, "None", "None"] },
          ],
        },
        {
          title: "Compare the lists → False",
          body:
            "Index 0 matches (1 = 1), but index 1 is `2` against `None` - a real node where the other tree has nothing.\n\nSame root value, different shape: return False.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "encode(p)", values: [1, 2, "None", "None", "None"] },
            {
              kind: "array",
              label: "encode(q)",
              values: [1, "None", 2, "None", "None"],
              states: { 1: "compare" },
            },
            {
              kind: "calc",
              label: "index 1",
              left: "2",
              op: "==",
              right: "None",
              result: "False",
              verdictText: "different shape",
            },
            { kind: "answer", label: "return", value: "false", sub: "same value at the root, different structure" },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack of pairs",
      tagline: "Push pairs of nodes that should match; pop one pair at a time and push their children.",
      time: "O(n + m)",
      space: "O(h)",
      pseudocode: [
        "stack = [(p, q)]",
        "while stack:",
        "    a, b = stack.pop()",
        "    if a is None and b is None: continue",
        "    if a is None or b is None or a.val != b.val: return False",
        "    stack.append((a.left, b.left))",
        "    stack.append((a.right, b.right))",
        "return True",
      ],
      code: `def same_tree(p, q):
    stack = [(p, q)]
    while stack:
        a, b = stack.pop()
        if a is None and b is None:
            continue
        if a is None or b is None or a.val != b.val:
            return False
        stack.append((a.left, b.left))
        stack.append((a.right, b.right))
    return True`,
      steps: [
        {
          title: "Seed the stack with (p, q)",
          body:
            "The iterative idea: keep a stack of node **pairs** that are supposed to match. Start with the two roots.\n\nEach pop compares one pair; each match pushes that pair's children.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "p",
              nodes: [{ label: "1", state: "active" }, { label: "2", parent: 0, side: "L" }],
              pointers: [{ name: "p", node: 0 }],
            },
            {
              kind: "tree",
              label: "q",
              nodes: [{ label: "1", state: "active" }, { label: "2", parent: 0, side: "R" }],
              pointers: [{ name: "q", node: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "(p, q) = (1, 1)", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop the pair: a = 1, b = 1",
          body:
            "`stack.pop()` removes the newest pair and unpacks it into `a` and `b` - the two nodes we are about to compare.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1", state: "active" },
                { name: "b", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Both-None check: False and False",
          body:
            "Before any value comparison, line 5 asks whether **both** sides are missing. `a is None` is False and `b is None` is False, so the pair is not skipped.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "a is None and b is None",
              left: "False",
              op: "and",
              right: "False",
              result: "False",
              verdictText: "no continue",
            },
          ],
        },
        {
          title: "Values: 1 == 1",
          body:
            "Now the real test: `a.val != b.val` is False, so this pair matches. Nothing is returned - instead push the children so they can be checked later.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "p",
              nodes: [{ label: "1", state: "found" }, { label: "2", parent: 0, side: "L" }],
            },
            {
              kind: "tree",
              label: "q",
              nodes: [{ label: "1", state: "found" }, { label: "2", parent: 0, side: "R" }],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "same value" },
          ],
        },
        {
          title: "Push (p.left, q.left) = (2, None)",
          body:
            "Children are paired position by position: p's left with q's left. Here p has 2 but q has nothing - the pair is pushed anyway, and the mismatch is caught when it is popped.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "p",
              nodes: [{ label: "1", state: "visited" }, { label: "2", parent: 0, side: "L", state: "active" }],
              pointers: [{ name: "a.left", node: 1 }],
            },
            {
              kind: "tree",
              label: "q",
              nodes: [{ label: "1", state: "visited" }, { label: "2", parent: 0, side: "R" }],
              caption: "b.left is None",
            },
            { kind: "stack", label: "stack", items: [{ value: "(2, None)", state: "active" }] },
          ],
        },
        {
          title: "Push (p.right, q.right) = (None, 2)",
          body:
            "Same for the right children: p has nothing, q has 2. This pair goes on top of the previous one, because the stack is last-in-first-out.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "p",
              nodes: [{ label: "1", state: "visited" }, { label: "2", parent: 0, side: "L", state: "out" }],
              caption: "p.right = None",
            },
            {
              kind: "tree",
              label: "q",
              nodes: [{ label: "1", state: "visited" }, { label: "2", parent: 0, side: "R", state: "active" }],
              pointers: [{ name: "b.right", node: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(None, 2)", state: "active" },
                { value: "(2, None)" },
              ],
            },
          ],
        },
        {
          title: "Pop (None, 2)",
          body: "`(None, 2)` was pushed last, so it is popped first. Now `a = None` and `b = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(2, None)" }] },
            {
              kind: "vars",
              items: [
                { name: "a", value: "None", state: "active" },
                { name: "b", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "One side is None → mismatch",
          body:
            "`a is None` is True and `b is None` is False. The `or` chain stops at the first True - it never even reads `a.val` - and the whole condition is True.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "a is None or b is None",
              left: "True",
              op: "or",
              right: "False",
              result: "True",
              verdictText: "one side missing",
            },
          ],
        },
        {
          title: "Return False",
          body:
            "The condition was True, so the function returns False immediately. The leftover pair `(2, None)` would fail the same way - once a mismatch is found, the stack never has to finish.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack (left over)",
              items: [{ value: "(2, None)", state: "muted" }],
            },
            { kind: "answer", label: "return", value: "false", sub: "one node where the other tree has none" },
          ],
        },
      ],
    },
    {
      id: "recursive-dfs",
      name: "Recursive DFS",
      tagline: "One call per node pair: check the two values, then trust the same function on the left and right children.",
      time: "O(n + m)",
      space: "O(h)",
      pseudocode: [
        "if p is None and q is None: return True",
        "if p is None or q is None: return False",
        "if p.val != q.val: return False",
        "return same_tree(p.left, q.left) and same_tree(p.right, q.right)",
      ],
      code: `def same_tree(p, q):
    if p is None and q is None:
        return True
    if p is None or q is None:
        return False
    if p.val != q.val:
        return False
    return same_tree(p.left, q.left) and same_tree(p.right, q.right)`,
      steps: [
        {
          title: "Call same_tree(1, 1)",
          body:
            "The recursive definition mirrors the problem statement: two trees are equal if their roots agree **and** their left subtrees agree **and** their right subtrees agree.\n\nFirst call: the two roots, both 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "p",
              nodes: [{ label: "1", state: "active" }, { label: "2", parent: 0, side: "L" }],
              pointers: [{ name: "p", node: 0 }],
            },
            {
              kind: "tree",
              label: "q",
              nodes: [{ label: "1", state: "active" }, { label: "2", parent: 0, side: "R" }],
              pointers: [{ name: "q", node: 0 }],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "same_tree(1, 1)", state: "active" }] },
          ],
        },
        {
          title: "Both-None check: False and False",
          body:
            "The first base case catches two empty trees. Here both nodes exist, so `p is None` and `q is None` are both False - the call keeps going instead of returning True.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "p is None and q is None",
              left: "False",
              op: "and",
              right: "False",
              result: "False",
              verdictText: "not both empty",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "same_tree(1, 1)", state: "active" }] },
          ],
        },
        {
          title: "Compare values: 1 == 1",
          body: "The root values agree, so this call may recurse. If they differed, it would return False right here.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "p",
              nodes: [{ label: "1", state: "found" }, { label: "2", parent: 0, side: "L" }],
            },
            {
              kind: "tree",
              label: "q",
              nodes: [{ label: "1", state: "found" }, { label: "2", parent: 0, side: "R" }],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "same root value" },
          ],
        },
        {
          title: "Recurse left: same_tree(2, None)",
          body:
            "Now the left children are paired. `p.left` is 2, but `q.left` is None - the call goes one level deeper with a parent that waits for its result.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "p",
              nodes: [{ label: "1", state: "visited" }, { label: "2", parent: 0, side: "L", state: "active" }],
              pointers: [{ name: "p.left", node: 1 }],
            },
            {
              kind: "tree",
              label: "q",
              nodes: [{ label: "1", state: "visited" }, { label: "2", parent: 0, side: "R" }],
              caption: "q.left is None",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "same_tree(2, None)", state: "active" },
                { name: "same_tree(1, 1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (2, None): both None? False",
          body:
            "Re-check the first base case with the new pair: `p is None` is False (p is 2) and `q is None` is True. False and True is False, so this is not the “both empty” case.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "p is None and q is None",
              left: "False",
              op: "and",
              right: "True",
              result: "False",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "same_tree(2, None)", state: "active" },
                { name: "same_tree(1, 1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "One is None → return False",
          body:
            "The second base case: `p is None or q is None` is `False or True` = True. One tree has a node where the other has nothing, so the shapes already differ.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "p is None or q is None",
              left: "False",
              op: "or",
              right: "True",
              result: "True",
              verdictText: "one side missing",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "same_tree(2, None)", state: "active" },
                { name: "same_tree(1, 1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The frame returns False",
          body:
            "Inside `(2, None)` the answer is False. The parent frame receives it as the value of `same_tree(p.left, q.left)`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "same_tree(2, None)", args: "returns False", state: "returning" },
                { name: "same_tree(1, 1)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "left result", value: "False", state: "found" }] },
          ],
        },
        {
          title: "Short-circuit: the and stops",
          body:
            "`False and ...` is False without evaluating the right subtree at all - `same_tree(p.right, q.right)` is never called.\n\nOne mismatch anywhere is enough to make the whole answer False.",
          pseudoLine: 4,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why recursion fits trees",
            text: "Each call handles one pair and delegates the subtrees. The stack depth is the tree height, so space is O(h).",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack (unwinding)",
              frames: [{ name: "same_tree(1, 1)", args: "False and ? = False", state: "returning" }],
            },
            {
              kind: "tree",
              label: "p",
              nodes: [{ label: "1", state: "visited" }, { label: "2", parent: 0, side: "L", state: "compare" }],
            },
            {
              kind: "tree",
              label: "q",
              nodes: [{ label: "1", state: "visited" }, { label: "2", parent: 0, side: "R", state: "muted" }],
              caption: "q's right child is never visited",
            },
            { kind: "answer", label: "return", value: "false", sub: "O(n) time · O(h) stack" },
          ],
        },
      ],
    },
  ],
};
