import type { Lesson } from "../../lib/types";

export const validateBST: Lesson = {
  question: 98,
  statement:
    "Given the `root` of a binary tree, determine whether it is a valid binary search tree. Every node must be strictly greater than all values in its left subtree and strictly smaller than all values in its right subtree.",
  example: {
    input: "root = [5, 1, 4, null, null, 3, 6]",
    output: "false",
    explanation: "4 sits in the right subtree of 5 but is smaller than 5, and 3 is smaller than 5 as well.",
  },
  tags: ["Tree", "Binary Search Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "inorder-list",
      name: "Inorder list",
      tagline: "A valid BST reads in sorted order - collect the inorder values and check they strictly increase.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "values = []                     # inorder output",
        "visit(node):",
        "    if node is None: return",
        "    visit(node.left)",
        "    values.append(node.val)",
        "    visit(node.right)",
        "visit(root)",
        "for i in 1..len(values)-1:",
        "    if values[i] <= values[i-1]: return False",
        "return True",
      ],
      code: `def isValidBST(root):
    values = []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        values.append(node.val)
        inorder(node.right)
    inorder(root)
    for i in range(1, len(values)):
        if values[i] <= values[i - 1]:
            return False
    return True`,
      steps: [
        {
          title: "Inorder of a BST is increasing",
          body:
            "In a valid BST every left descendant is smaller and every right descendant is larger, so an inorder walk (`left → node → right`) must produce **strictly increasing** values. The plan: walk once, collect, then check.\n\nThe tree `[5, 1, 4, null, null, 3, 6]` in level order: 5 is the root, 1 and 4 are its children, and 4 has children 3 and 6. Start `inorder(5)` with an empty list.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1 },
                { from: 0, to: 2 },
                { from: 2, to: 5 },
                { from: 2, to: 6 },
              ],
              caption: "children of index i: 2i+1 (left) and 2i+2 (right); a dot marks a missing node",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "inorder(5)", args: "node = 5", state: "active" }],
            },
          ],
        },
        {
          title: "Go left: 5 → 1",
          body:
            "`inorder(5)` first recurses into the left child, so `inorder(1)` becomes the current call while `inorder(5)` waits.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 0: "visited", 1: "active" },
              caption: "now exploring node 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(1)", args: "node = 1", state: "active" },
                { name: "inorder(5)", args: "waiting on the left call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 is a leaf → record 1",
          body:
            "At node 1 both children are missing: the left call returns immediately, we append `1`, and the right call returns too. `inorder(1)` finishes with `values = [1]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values (inorder)",
              values: [1],
              states: { 0: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(1)", args: "appended 1", state: "returning" },
                { name: "inorder(5)", args: "waiting on the left call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at 5 → record 5",
          body:
            "The left subtree of 5 is done, so the waiting call continues: append `5`, then recurse into its right child 4.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values (inorder)",
              values: [1, 5],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "inorder(5)", args: "appended 5, going right", state: "active" }],
            },
          ],
        },
        {
          title: "Right subtree: 4 → left 3",
          body:
            "`inorder(4)` begins by going left to 3. Remember 4 sits in the **right** subtree of 5, so everything below it must be larger than 5 - the walk does not enforce that, it only records order.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 0: "visited", 1: "visited", 2: "active", 5: "active" },
              caption: "3 is the left child of 4",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(3)", args: "node = 3", state: "active" },
                { name: "inorder(4)", args: "waiting on the left call", state: "waiting" },
                { name: "inorder(5)", args: "waiting on the right call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Record 3",
          body:
            "3 is a leaf, so append `3`. The list is now `[1, 5, 3]` - and that already looks wrong: 3 came **after** 5.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values (inorder)",
              values: [1, 5, 3],
              states: { 1: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder(3)", args: "appended 3", state: "returning" },
                { name: "inorder(4)", args: "waiting on the left call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Record 4, then 6",
          body:
            "Back at 4: append `4`, then its right child 6 appends `6`. The walk is complete: `values = [1, 5, 3, 4, 6]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values (inorder)",
              values: [1, 5, 3, 4, 6],
              states: { 3: "found", 4: "found" },
              caption: "full inorder sequence",
            },
          ],
        },
        {
          title: "Compare 1 < 5 → ok",
          body:
            "Now scan the list. The first adjacent pair is `5` after `1`: `1 < 5` → true, fine so far - move to the next pair.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values (inorder)",
              values: [1, 5, 3, 4, 6],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "1", op: "<", right: "5", result: "True", verdict: "match", verdictText: "increasing so far" },
          ],
        },
        {
          title: "Compare 5 vs 3 → violation",
          body:
            "The next pair is `3` after `5`: compute `3 <= 5` → true. The sequence decreases, so the tree cannot be a BST.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values (inorder)",
              values: [1, 5, 3, 4, 6],
              states: { 1: "compare", 2: "active" },
            },
            { kind: "calc", left: "3", op: "<=", right: "5", result: "True", verdict: "too-small", verdictText: "3 ≤ 5 → not increasing" },
          ],
        },
        {
          title: "Return False",
          body:
            "The check fails, so return `False`. Note that 3 is not a child of 5 - it is a grandchild - yet the flat inorder list compares each node with everything visited before it, which is exactly what catches ancestor violations.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "values (inorder)",
              values: [1, 5, 3, 4, 6],
              states: { 2: "compare" },
            },
            { kind: "answer", label: "return", value: "False", sub: "inorder [1, 5, 3, 4, 6] is not strictly increasing" },
          ],
        },
      ],
    },
    {
      id: "bounds-recursion",
      name: "Recursive bounds",
      tagline: "Pass the allowed (low, high) interval down the recursion so every node respects all of its ancestors.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "check(node, low, high):",
        "    if node is None: return True",
        "    if not (low < node.val < high): return False",
        "    return check(node.left, low, node.val)",
        "       and check(node.right, node.val, high)",
        "return check(root, -inf, +inf)",
      ],
      code: `def isValidBST(root):
    def check(node, low, high):
        if not node:
            return True
        if not (low < node.val < high):
            return False
        return (check(node.left, low, node.val)
                and check(node.right, node.val, high))
    return check(root, float("-inf"), float("inf"))`,
      steps: [
        {
          title: "Every subtree has a range",
          body:
            "Checking only `left < node < right` is not enough: a deep node must also respect **every ancestor**. So each call carries the open interval `(low, high)` it must fit in.\n\nStart at the root 5 with the widest possible range: `(-∞, +∞)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 0: "active" },
              caption: "children of index i: 2i+1 (left) and 2i+2 (right)",
            },
            { kind: "vars", label: "bounds", items: [{ name: "low", value: "-∞" }, { name: "high", value: "+∞" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "check(5, -∞, ∞)", args: "node = 5", state: "active" }],
            },
          ],
        },
        {
          title: "Test 5 in (-∞, ∞)",
          body:
            "Before recursing, test the node itself: `-∞ < 5 < ∞` holds, so 5 may keep its place.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "range check", left: "5", op: "∈", right: "(-∞, +∞)", result: "True", verdict: "match", verdictText: "inside the range" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "check(5, -∞, ∞)", args: "node = 5", state: "active" }],
            },
          ],
        },
        {
          title: "Recurse left: check(1, -∞, 5)",
          body:
            "For the left child the **high** bound tightens to 5: everything in 5's left subtree must stay below 5. The low bound is inherited unchanged.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "vars", label: "bounds", items: [{ name: "low", value: "-∞" }, { name: "high", value: "5", state: "active" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "check(1, -∞, 5)", args: "node = 1", state: "active" },
                { name: "check(5, -∞, ∞)", args: "waiting on the left call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Test 1 in (-∞, 5)",
          body: "Compute the range check for 1: `-∞ < 1 < 5` → true, so keep descending.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "range check", left: "1", op: "∈", right: "(-∞, 5)", result: "True", verdict: "match", verdictText: "inside the range" },
            { kind: "vars", label: "bounds", items: [{ name: "low", value: "-∞" }, { name: "high", value: "5" }] },
          ],
        },
        {
          title: "1 is a leaf → True",
          body:
            "1 has no children, so both recursive calls hit the base case `if not node: return True`. The subtree rooted at 1 is valid and `check(1, -∞, 5)` returns True.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 0: "visited", 1: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "check(1, -∞, 5)", args: "leaf → returns True", state: "returning" },
                { name: "check(5, -∞, ∞)", args: "waiting on the left call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Recurse right: check(4, 5, ∞)",
          body:
            "Back at 5 the left subtree is valid, so try the right child. Now the **low** bound becomes 5: every node in 5's right subtree must be greater than 5. Each level inherits the interval from the path above and can only tighten it.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 0: "visited", 2: "active" },
            },
            { kind: "vars", label: "bounds", items: [{ name: "low", value: "5", state: "active" }, { name: "high", value: "+∞" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "check(4, 5, ∞)", args: "node = 4", state: "active" },
                { name: "check(5, -∞, ∞)", args: "waiting on the right call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Test 4: is 4 > 5?",
          body:
            "Compute the lower half of the range check first: `4 > 5` → false. Node 4 is smaller than 5, yet it sits in 5's right subtree, where every value must be larger than 5.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "range check", left: "4", op: ">", right: "5", result: "False", verdict: "too-small", verdictText: "4 must be greater than low = 5" },
            { kind: "vars", label: "bounds", items: [{ name: "low", value: "5" }, { name: "high", value: "+∞" }] },
          ],
        },
        {
          title: "Return False",
          body:
            "Since `not (5 < 4 < ∞)` is true, the function returns False immediately - 4's children 3 and 6 are never even looked at.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 0: "visited", 1: "found", 2: "compare" },
            },
            { kind: "answer", label: "return", value: "False", sub: "4 lies in 5's right subtree but is smaller than 5" },
          ],
        },
      ],
    },
    {
      id: "iterative-inorder",
      name: "Iterative inorder",
      tagline: "Same inorder check, but with an explicit stack - no recursion depth limit.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "stack, prev = [], None",
        "cur = root",
        "while cur or stack:",
        "    while cur:",
        "        stack.append(cur)",
        "        cur = cur.left",
        "    cur = stack.pop()",
        "    if prev and prev.val >= cur.val: return False",
        "    prev = cur",
        "    cur = cur.right",
        "return True",
      ],
      code: `def isValidBST(root):
    stack, prev = [], None
    cur = root
    while cur or stack:
        while cur:
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        if prev is not None and prev.val >= cur.val:
            return False
        prev = cur
        cur = cur.right
    return True`,
      steps: [
        {
          title: "Inorder without recursion",
          body:
            "Keep our own stack instead of the call stack: dive left pushing every node, then pop - the pop order is exactly the inorder order. `prev` remembers the node visited just before `cur`.\n\nStart with `cur = 5`, an empty stack and `prev = None`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 0: "active" },
              caption: "children of index i: 2i+1 (left) and 2i+2 (right)",
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "cur", value: "5" }, { name: "prev", value: "None" }] },
          ],
        },
        {
          title: "Push 5, go left",
          body:
            "The inner loop pushes the current node and moves left: 5 goes on the stack, `cur` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "cur", value: "1" }, { name: "prev", value: "None" }] },
          ],
        },
        {
          title: "Push 1, cur becomes None",
          body:
            "1 has no left child, so after pushing it `cur` is None and the inner loop stops. The stack reads 5 at the bottom and 1 on top - 1 is the leftmost node, so it must be visited first.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "5" }, { value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "cur", value: "None" }, { name: "prev", value: "None" }] },
          ],
        },
        {
          title: "Pop 1: no comparison yet",
          body:
            "Pop the top: `prev` is still None, so the `if` is skipped. Set `prev = 1` and move `cur` to its right child (None).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "5" }], topLabel: "top" },
            { kind: "array", label: "inorder so far", values: [1], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "prev", value: "1" }, { name: "cur", value: "None" }] },
          ],
        },
        {
          title: "Pop 5: compare 1 vs 5",
          body:
            "The next pop is 5. Now `prev` exists: compute `1 >= 5` → false, order is fine. Then `prev = 5` and `cur = 5.right = 4`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "array", label: "inorder so far", values: [1, 5], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "1", op: ">=", right: "5", result: "False" },
            { kind: "vars", items: [{ name: "prev", value: "5" }, { name: "cur", value: "4" }] },
          ],
        },
        {
          title: "Push 4, then 3",
          body: "Dive left again: push 4, move to 3, push 3, and `cur` becomes None.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "3", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "cur", value: "None" }, { name: "prev", value: "5" }] },
          ],
        },
        {
          title: "Pop 3: 5 >= 3 → violation",
          body:
            "Pop 3. The check is `prev.val >= cur.val` → `5 >= 3` → true. The inorder sequence just decreased, so the tree is not a BST.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
            { kind: "array", label: "inorder so far", values: [1, 5, 3], states: { 1: "compare", 2: "active" } },
            { kind: "calc", left: "5", op: ">=", right: "3", result: "True", verdict: "too-big", verdictText: "5 > 3 → out of order" },
          ],
        },
        {
          title: "Return False",
          body:
            "The condition is true, so return False. The explicit stack holds at most one root-to-leaf path - O(h) memory - and there is no recursion limit to worry about.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "False", sub: "O(n) time · O(h) space" }],
        },
      ],
    },
    {
      id: "morris-traversal",
      name: "Morris traversal",
      tagline: "Thread each left subtree back to its parent and visit inorder with just two pointers - O(1) space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prev, cur = None, root",
        "while cur:",
        "    if cur.left is None:",
        "        check prev.val >= cur.val → return False",
        "        prev = cur; cur = cur.right",
        "    else:",
        "        node = rightmost node of cur.left subtree",
        "        if node.right is None:",
        "            node.right = cur; cur = cur.left",
        "        else:",
        "            node.right = None",
        "            check prev.val >= cur.val → return False",
        "            prev = cur; cur = cur.right",
        "return True",
      ],
      code: `def isValidBST(root):
    prev, cur = None, root
    while cur:
        if not cur.left:
            if prev and prev.val >= cur.val:
                return False
            prev, cur = cur, cur.right
        else:
            node = cur.left
            while node.right and node.right != cur:
                node = node.right
            if not node.right:
                node.right, cur = cur, cur.left
            else:
                node.right = None
                if prev and prev.val >= cur.val:
                    return False
                prev, cur = cur, cur.right
    return True`,
      steps: [
        {
          title: "Morris: visit with O(1) space",
          body:
            "The trick: when a node has a left subtree, temporarily point the **rightmost** node of that subtree back at the current node. That thread leads us home after the left side is done, so no stack is needed at all.\n\nStart `cur = 5`, `prev = None`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 0: "active" },
              caption: "children of index i: 2i+1 (left) and 2i+2 (right)",
            },
            { kind: "vars", items: [{ name: "cur", value: "5" }, { name: "prev", value: "None" }] },
          ],
        },
        {
          title: "Thread 1 → 5, then descend",
          body:
            "5 has a left child, so walk to the rightmost node of that left subtree: 1 (it has no right child). Set `1.right = 5` - the amber thread - and move `cur = 1`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 0: "active", 1: "active" },
              connectors: [{ from: 1, to: 0, label: "thread", tone: "amber" }],
              caption: "temporary edge 1.right → 5 · removed later",
            },
            { kind: "vars", items: [{ name: "cur", value: "1" }, { name: "prev", value: "None" }] },
          ],
        },
        {
          title: "cur = 1: no left → visit 1",
          body:
            "1 has no left child, so it is visited now. `prev` is None, so there is no comparison; set `prev = 1` and follow `cur = 1.right`, which is the thread back to 5.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "inorder so far", values: [1], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "prev", value: "1" }, { name: "cur", value: "5 (via thread)" }] },
          ],
        },
        {
          title: "Back at 5: remove the thread",
          body:
            "`cur` is 5 again and its left subtree is finished - we know because the rightmost node 1 points back at 5. Remove the thread (`1.right = None`) so the tree keeps its shape.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 0: "active", 1: "visited" },
              caption: "thread removed - 1.right is None again",
            },
            { kind: "vars", items: [{ name: "cur", value: "5" }, { name: "prev", value: "1" }] },
          ],
        },
        {
          title: "Compare 1 vs 5 → ok",
          body:
            "Now the normal visit check for 5: `prev.val >= cur.val` → `1 >= 5` → false. Set `prev = 5` and `cur = 5.right = 4`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "array", label: "inorder so far", values: [1, 5], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "1", op: ">=", right: "5", result: "False" },
            { kind: "vars", items: [{ name: "prev", value: "5" }, { name: "cur", value: "4" }] },
          ],
        },
        {
          title: "Thread 3 → 4, descend to 3",
          body:
            "4 has a left child 3, so thread the rightmost node of that subtree - 3 - back to 4, and move `cur = 3`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [5, 1, 4, "·", "·", 3, 6],
              states: { 2: "active", 5: "active" },
              connectors: [{ from: 5, to: 2, label: "thread", tone: "amber" }],
              caption: "temporary edge 3.right → 4",
            },
            { kind: "vars", items: [{ name: "cur", value: "3" }, { name: "prev", value: "5" }] },
          ],
        },
        {
          title: "cur = 3: 5 >= 3 → violation",
          body:
            "3 has no left child. Compute the check: `prev = 5 >= 3` → true. Inorder just went down, so the tree is invalid.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "inorder so far", values: [1, 5, 3], states: { 1: "compare", 2: "active" } },
            { kind: "calc", left: "5", op: ">=", right: "3", result: "True", verdict: "too-big", verdictText: "5 > 3 → out of order" },
          ],
        },
        {
          title: "Return False",
          body:
            "The condition holds, so return False. Morris checked the same inorder sequence using only two node pointers - O(1) extra space.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "False", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
