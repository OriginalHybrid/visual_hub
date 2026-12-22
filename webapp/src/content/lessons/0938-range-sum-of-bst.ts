import type { CellState, Lesson, TreeNodeSpec, Widget } from "../../lib/types";

/**
 * The example BST, level order [10, 5, 15, 3, 7, null, 18]:
 *
 *            10
 *        5       15
 *      3   7         18
 */
const TREE_NODES: TreeNodeSpec[] = [
  { label: "10" },
  { label: "5", parent: 0, side: "L" },
  { label: "15", parent: 0, side: "R" },
  { label: "3", parent: 1, side: "L" },
  { label: "7", parent: 1, side: "R" },
  { label: "18", parent: 2, side: "R" },
];

/** States are keyed by node value, e.g. { "10": "active" }. */
const tree = (states: Record<string, CellState> = {}): Widget => ({
  kind: "tree",
  label: "BST",
  nodes: TREE_NODES.map((node) => ({ ...node, state: states[node.label] })),
  caption: "BST ordering: left < node < right · range [7, 15]",
});

export const rangeSumOfBST: Lesson = {
  question: 938,
  statement:
    "Given the `root` of a binary search tree and two bounds `low` and `high`, return the sum of all node values in `[low, high]` (inclusive). The tree is a BST: every left descendant is smaller than its node and every right descendant is larger.",
  example: {
    input: "root = [10, 5, 15, 3, 7, null, 18], low = 7, high = 15",
    output: "32",
    explanation: "The nodes 7, 10 and 15 are in range: 7 + 10 + 15 = 32. Nodes 3, 5 and 18 are outside.",
  },
  tags: ["Tree", "Binary Search Tree", "Depth-First Search", "Recursion"],
  approaches: [
    {
      id: "full-traversal",
      name: "Full traversal",
      tagline: "Ignore the BST ordering: visit every node with a stack and add the values inside [low, high].",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "total = 0",
        "stack = [root]",
        "while stack:",
        "    node = stack.pop()",
        "    if node is None: continue",
        "    if low <= node.val <= high:",
        "        total += node.val",
        "    stack.append(node.left)",
        "    stack.append(node.right)",
        "return total",
      ],
      code: `def range_sum_bst(root, low, high):
    total = 0
    stack = [root]
    while stack:
        node = stack.pop()
        if node is None:
            continue
        if low <= node.val <= high:
            total += node.val
        stack.append(node.left)
        stack.append(node.right)
    return total`,
      steps: [
        {
          title: "Walk every node with a stack",
          body:
            "The easiest solution ignores the BST ordering completely: visit **every** node and add its value only when `low <= node.val <= high` holds.\n\nA stack holds the nodes still to visit - it starts with just the root, 10.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            tree({ "10": "active" }),
            { kind: "stack", label: "stack", items: [{ value: "10" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "low", value: "7" },
                { name: "high", value: "15" },
              ],
            },
          ],
        },
        {
          title: "Pop 10 · check the bounds",
          body:
            "Pop the top node: `node = 10`, so the stack is empty again. Before deciding anything, compute both bounds: `7 <= 10` is True and `10 <= 15` is True.\n\nBoth hold, so 10 lies inside the range.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            tree({ "10": "compare" }),
            { kind: "calc", left: "7", op: "≤", right: "10", result: "True" },
            { kind: "calc", left: "10", op: "≤", right: "15", result: "True" },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "10 is inside → total = 10",
          body:
            "The check passed, so add the value: `total = 0 + 10 = 10`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            tree({ "10": "found" }),
            { kind: "calc", left: "0", op: "+", right: "10", result: "10" },
            { kind: "vars", items: [{ name: "total", value: "10", state: "new" }] },
          ],
        },
        {
          title: "Push both children",
          body:
            "`stack.append(node.left)` then `stack.append(node.right)` pushes 5 and 15. A stack is LIFO, so 15 - pushed last - is popped next.\n\nNothing is filtered: even 5, which is below `low`, goes on the stack.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            tree({ "10": "visited", "5": "active", "15": "active" }),
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "5" }, { value: "15" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 15 · check the bounds",
          body:
            "`node = 15`. Compute again: `7 <= 15` is True and `15 <= 15` is True - inside.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            tree({ "10": "visited", "15": "compare" }),
            { kind: "calc", left: "7", op: "≤", right: "15", result: "True" },
            { kind: "calc", left: "15", op: "≤", right: "15", result: "True" },
            { kind: "stack", label: "stack", items: [{ value: "5" }], topLabel: "top" },
          ],
        },
        {
          title: "Add 15 → total = 25",
          body:
            "`total = 10 + 15 = 25`. Then its children are pushed: `None` (left) and 18 (right).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            tree({ "15": "found" }),
            { kind: "calc", left: "10", op: "+", right: "15", result: "25" },
            { kind: "vars", items: [{ name: "total", value: "25", state: "new" }] },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "5" },
                { value: "None", state: "muted" },
                { value: "18" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 18 · 18 ≤ 15 fails",
          body:
            "`node = 18`. The lower bound holds - `7 <= 18` is True - but `18 <= 15` computes False.\n\nOne failed bound is enough: 18 is not added, and its None children are skipped when popped.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            tree({ "18": "compare" }),
            { kind: "calc", left: "7", op: "≤", right: "18", result: "True" },
            {
              kind: "calc",
              left: "18",
              op: "≤",
              right: "15",
              result: "False",
              verdict: "too-big",
              verdictText: "above high → skip",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "5" }, { value: "None", state: "muted" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 5 · 7 ≤ 5 fails",
          body:
            "`node = 5`. The first bound already fails: `7 <= 5` computes False, so 5 is skipped.\n\nIts children 3 and 7 are pushed anyway - the walk does not know they are useless.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            tree({ "5": "compare" }),
            {
              kind: "calc",
              left: "7",
              op: "≤",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "below low → skip",
            },
          ],
        },
        {
          title: "Pop 7 · 7 ≤ 7 ≤ 15 holds",
          body:
            "`node = 7`. Both bounds hold this time: `7 <= 7` is True and `7 <= 15` is True.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            tree({ "7": "compare" }),
            { kind: "calc", left: "7", op: "≤", right: "7", result: "True" },
            { kind: "calc", left: "7", op: "≤", right: "15", result: "True" },
            { kind: "stack", label: "stack", items: [{ value: "3" }], topLabel: "top" },
          ],
        },
        {
          title: "Add 7 → total = 32",
          body: "`total = 25 + 7 = 32`. Only 3 is left on the stack.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            tree({ "7": "found" }),
            { kind: "calc", left: "25", op: "+", right: "7", result: "32" },
            { kind: "vars", items: [{ name: "total", value: "32", state: "found" }] },
            { kind: "stack", label: "stack", items: [{ value: "3" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 3 · below low → skipped",
          body:
            "`node = 3`: `7 <= 3` is False, so 3 is not added. Its None children are popped and skipped, the stack empties and the loop ends.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            tree({ "3": "compare" }),
            {
              kind: "calc",
              left: "7",
              op: "≤",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "below low → skip",
            },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "Return total = 32",
          body:
            "With the stack empty, return `total`. The walk visited all six nodes and added only 10, 15 and 7.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            tree({ "10": "found", "5": "out", "15": "found", "3": "out", "7": "found", "18": "out" }),
            { kind: "answer", label: "return", value: "32", sub: "10 + 15 + 7" },
          ],
        },
      ],
    },
    {
      id: "inorder-early-exit",
      name: "In-order with early exit",
      tagline: "In-order visits a BST in sorted order, so stop as soon as a value passes high.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "total = 0",
        "stack, node = [], root",
        "while stack or node:",
        "    while node:",
        "        stack.append(node)",
        "        node = node.left",
        "    node = stack.pop()",
        "    if low <= node.val <= high:",
        "        total += node.val",
        "    if node.val > high: break",
        "    node = node.right",
        "return total",
      ],
      code: `def range_sum_bst(root, low, high):
    total = 0
    stack, node = [], root
    while stack or node:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        if low <= node.val <= high:
            total += node.val
        if node.val > high:
            break
        node = node.right
    return total`,
      steps: [
        {
          title: "In-order gives sorted values",
          body:
            "In-order (left, node, right) on a BST visits values from smallest to largest: 3, 5, 7, 10, 15, 18. Once a value exceeds `high`, every later value will too - so the loop can stop early.\n\n`stack` holds ancestors whose left subtree is done; `node` is the next candidate.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            tree({ "10": "active" }),
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "vars",
              items: [
                { name: "node", value: "10" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Slide left: push 10, 5, 3",
          body:
            "The inner `while` follows left children to the minimum, remembering the path: push 10, then 5, then 3. `node` becomes None, so the descent ends and the stack top is the next value to visit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            tree({ "10": "visited", "5": "visited", "3": "active" }),
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "10" }, { value: "5" }, { value: "3" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "Pop 3 · 7 ≤ 3 is False",
          body:
            "`node = 3`. The range check `7 <= 3 <= 15` short-circuits on the first bound: `7 <= 3` is False, so nothing is added.\n\n`node = node.right` is None, and the next pop takes over.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            tree({ "3": "compare" }),
            {
              kind: "calc",
              left: "7",
              op: "≤",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "below low → skip",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "10" }, { value: "5" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 5 · still below low · next 7",
          body:
            "`node = 5`: `7 <= 5` is False again, so 5 is skipped too. This time the right child exists - `node = 7` - and the inner loop pushes it immediately.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            tree({ "5": "compare", "7": "active" }),
            {
              kind: "calc",
              left: "7",
              op: "≤",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "below low → skip",
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "10" }, { value: "7" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 7 · 7 ≤ 7 ≤ 15 holds",
          body:
            "`node = 7`: `7 <= 7` is True and `7 <= 15` is True. This is the first value inside the range.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            tree({ "7": "compare" }),
            { kind: "calc", left: "7", op: "≤", right: "7", result: "True" },
            { kind: "calc", left: "7", op: "≤", right: "15", result: "True" },
            { kind: "stack", label: "stack", items: [{ value: "10" }], topLabel: "top" },
          ],
        },
        {
          title: "Add 7 → total = 7",
          body:
            "`total = 0 + 7 = 7`. The sorted order guarantees that from here on, values only grow - so the interesting nodes come next.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            tree({ "7": "found" }),
            { kind: "calc", left: "0", op: "+", right: "7", result: "7" },
            { kind: "vars", items: [{ name: "total", value: "7", state: "found" }] },
            { kind: "stack", label: "stack", items: [{ value: "10" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 10 · add → total = 17",
          body:
            "The next in-order value is 10. Compare first: `7 <= 10` and `10 <= 15` are both True, so add: `total = 7 + 10 = 17`.\n\nThen `node = 10.right = 15` is pushed.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            tree({ "10": "found", "15": "active" }),
            { kind: "calc", left: "7", op: "≤", right: "10", result: "True" },
            { kind: "calc", left: "10", op: "≤", right: "15", result: "True" },
            { kind: "calc", left: "7", op: "+", right: "10", result: "17" },
            { kind: "vars", items: [{ name: "total", value: "17", state: "new" }] },
          ],
        },
        {
          title: "Pop 15 · add → total = 32",
          body:
            "Compare: `7 <= 15` and `15 <= 15` both hold → `total = 17 + 15 = 32`.\n\nThen `node = 18` is pushed.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            tree({ "15": "found", "18": "active" }),
            { kind: "calc", left: "7", op: "≤", right: "15", result: "True" },
            { kind: "calc", left: "15", op: "≤", right: "15", result: "True" },
            { kind: "calc", left: "17", op: "+", right: "15", result: "32" },
            { kind: "vars", items: [{ name: "total", value: "32", state: "new" }] },
          ],
        },
        {
          title: "Pop 18 · 18 > 15 → break",
          body:
            "18 fails the range (`18 <= 15` is False) - and more importantly `18 > 15` is True. Everything visited after 18 would be even larger, so `break` ends the loop.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            tree({ "18": "compare" }),
            {
              kind: "calc",
              left: "18",
              op: ">",
              right: "15",
              result: "True",
              verdict: "too-big",
              verdictText: "past high → stop the whole walk",
            },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "Return total = 32",
          body:
            "The walk stopped at the first value above `high`, so 18 was the last node visited - and only the in-range values 7, 10 and 15 were added.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            tree({ "10": "found", "15": "found", "7": "found", "5": "out", "3": "out", "18": "out" }),
            { kind: "answer", label: "return", value: "32", sub: "10 + 15 + 7" },
          ],
        },
      ],
    },
    {
      id: "pruned-walk",
      name: "Pruned BST walk",
      tagline: "Use the BST ordering: below low go right, above high go left, otherwise add and visit both.",
      time: "O(h + k) expected · O(n) worst",
      space: "O(h)",
      pseudocode: [
        "def walk(node):",
        "    if node is None: return 0",
        "    if node.val < low:",
        "        return walk(node.right)",
        "    if node.val > high:",
        "        return walk(node.left)",
        "    return node.val + walk(node.left) + walk(node.right)",
        "return walk(root)",
      ],
      code: `def range_sum_bst(node, low, high):
    if node is None:
        return 0
    if node.val < low:
        return range_sum_bst(node.right, low, high)
    if node.val > high:
        return range_sum_bst(node.left, low, high)
    return (node.val
            + range_sum_bst(node.left, low, high)
            + range_sum_bst(node.right, low, high))`,
      steps: [
        {
          title: "Let the BST prune the walk",
          body:
            "At each node the BST ordering decides which side is worth visiting: below `low` → only the right subtree can help; above `high` → only the left; inside → add the value and visit both.\n\nStart with `walk(10)`.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            tree({ "10": "active" }),
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [{ name: "walk(10)", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "low", value: "7" },
                { name: "high", value: "15" },
              ],
            },
          ],
        },
        {
          title: "10 < 7?",
          body:
            "First prune test: `10 < 7` computes False, so we are not below the range.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            tree({ "10": "compare" }),
            { kind: "calc", left: "10", op: "<", right: "7", result: "False" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [{ name: "walk(10)", state: "active" }],
            },
          ],
        },
        {
          title: "10 > 15?",
          body:
            "Second prune test: `10 > 15` is False too. Neither prune fires - 10 is inside the range, so both children are visited.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            tree({ "10": "active", "5": "compare", "15": "compare" }),
            { kind: "calc", left: "10", op: ">", right: "15", result: "False" },
          ],
        },
        {
          title: "Split: 10 + walk(5) + walk(15)",
          body:
            "The return expression evaluates left to right: first `walk(5)`, then `walk(15)`, then add both results to 10. `walk(10)` waits while its left child runs.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            tree({ "10": "visited", "5": "active" }),
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(5)", state: "active" },
                { name: "walk(10)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "partial", value: "10 + ?" }] },
          ],
        },
        {
          title: "walk(5): 5 < 7 → right only",
          body:
            "`5 < 7` is True, so the entire left subtree of 5 - node 3 - is pruned without ever being visited.\n\nRecurse into the right child: `walk(7)`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            tree({ "5": "compare", "3": "out", "7": "active" }),
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "7",
              result: "True",
              verdict: "too-small",
              verdictText: "below low → right subtree only",
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(7)", state: "active" },
                { name: "walk(5)", state: "waiting" },
                { name: "walk(10)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(7): inside → returns 7",
          body:
            "`7 < 7` is False and `7 > 15` is False, so 7 is added and both children are visited - they are None and return 0: `7 + 0 + 0 = 7`.\n\nThis 7 flows back through walk(5), which returns it to walk(10).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            tree({ "7": "found" }),
            { kind: "calc", left: "7 + 0", op: "+", right: "0", result: "7" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(7)", state: "returning" },
                { name: "walk(5)", state: "waiting" },
                { name: "walk(10)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at 10: 17 so far · now walk(15)",
          body:
            "The left call returned 7. Python now evaluates the right call `walk(15)`; the running value `10 + 7 = 17` is kept in the frame.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            tree({ "10": "visited", "15": "active" }),
            { kind: "calc", left: "10", op: "+", right: "7", result: "17" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(15)", state: "active" },
                { name: "walk(10)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "partial", value: "17" }] },
          ],
        },
        {
          title: "walk(15): 15 is inside",
          body:
            "`15 < 7` is False and `15 > 15` is False → add 15 and visit both children. Left is None (returns 0), right is 18.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            tree({ "15": "compare" }),
            { kind: "calc", left: "15", op: ">", right: "15", result: "False" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(18)", state: "active" },
                { name: "walk(15)", state: "waiting" },
                { name: "walk(10)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(18): 18 > 15 → left only",
          body:
            "`18 > 15` is True, so the right subtree of 18 is pruned. Its left child is None, so this call returns 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            tree({ "18": "compare" }),
            {
              kind: "calc",
              left: "18",
              op: ">",
              right: "15",
              result: "True",
              verdict: "too-big",
              verdictText: "above high → left subtree only",
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(18)", state: "returning" },
                { name: "walk(15)", state: "waiting" },
                { name: "walk(10)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(15) returns 15",
          body:
            "Both children returned 0, so `walk(15)` returns `15 + 0 + 0 = 15`. The last waiting frame is walk(10), which had 17 so far.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            tree({ "15": "found" }),
            { kind: "calc", left: "15 + 0", op: "+", right: "0", result: "15" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "walk(15)", state: "returning" },
                { name: "walk(10)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "walk(10) returns 32",
          body:
            "Final addition: `10 + 7 + 15 = 32`.\n\nOnly five nodes were visited - 3 was pruned away, which is exactly why this beats the full traversal on big trees.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            tree({ "10": "found", "5": "visited", "15": "found", "7": "found", "18": "visited", "3": "out" }),
            { kind: "calc", left: "10 + 7", op: "+", right: "15", result: "32" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [{ name: "walk(10)", state: "done" }],
            },
            { kind: "answer", label: "return", value: "32", sub: "5 nodes visited · 3 pruned" },
          ],
        },
      ],
    },
  ],
};
