import type { Lesson } from "../../lib/types";

export const balancedBinaryTree: Lesson = {
  question: 110,
  statement:
    "Given the `root` of a binary tree, return `true` if it is height-balanced. A tree is height-balanced when, for every node, the heights of its left and right subtrees differ by at most 1. The height of a subtree is the number of nodes on its longest downward path - an empty subtree has height 0.",
  example: {
    input: "root = [3, 9, 20, null, null, 15, 7]",
    output: "true",
    explanation:
      "Node 20 has two leaves below it, so its height is 2; node 9 is a leaf with height 1. At the root the difference is |1 − 2| = 1, which is allowed - every node passes.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "top-down",
      name: "Top-down height check",
      tagline: "For every node measure both subtrees with a fresh height() call, compare, then recurse.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "for every node v:",
        "    left  = height(v.left)",
        "    right = height(v.right)",
        "    if abs(left - right) > 1: return False",
        "    repeat for v.left and v.right",
        "return True",
        "height(node):",
        "    if node is None: return 0",
        "    return 1 + max(height(node.left), height(node.right))",
      ],
      code: `def is_balanced(root):
    if root is None:
        return True
    left = height(root.left)
    right = height(root.right)
    if abs(left - right) > 1:
        return False
    return is_balanced(root.left) and is_balanced(root.right)

def height(node):
    if node is None:
        return 0
    return 1 + max(height(node.left), height(node.right))`,
      steps: [
        {
          title: "Every node must pass the test",
          body:
            "A tree is height-balanced when **every** node satisfies `|height(left) − height(right)| ≤ 1` - not just the root.\n\nThe literal plan: for each node, measure both subtrees with `height()`, compare, then repeat for its children. But `height()` itself walks a whole subtree.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              pointers: [{ name: "root", node: 0 }],
              caption: "3 is the root · 9 and 20 are its children · 20 has 15 and 7",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "is_balanced(3)", state: "active" }],
            },
            { kind: "vars", items: [{ name: "rule", value: "|h(L) − h(R)| ≤ 1 at every node" }] },
          ],
        },
        {
          title: "height(9): a leaf gives 1",
          body:
            "Start at the root and measure the left subtree. Node 9 has two empty children, so both recursive calls return 0: `max(0, 0) + 1 = 1`.\n\nThat 1 is the height of the whole left side of the root.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              pointers: [{ name: "v.left", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "height(9)", state: "active" },
                { name: "is_balanced(3)", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "max(0, 0)",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "9 is a leaf → height 1",
            },
          ],
        },
        {
          title: "height(20): 1 + max(1, 1) = 2",
          body:
            "Now the right subtree. 15 and 7 are leaves, so each has height 1; 20 sits one level above them: `max(1, 1) + 1 = 2`.\n\nNotice that measuring 20's height already visited 15 and 7.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
              pointers: [{ name: "v.right", node: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "height(20)", state: "active" },
                { name: "is_balanced(3)", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "max(1, 1)",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "20 has height 2",
            },
          ],
        },
        {
          title: "Compare at the root: |1 − 2| = 1",
          body:
            "Both heights are in: left = 1, right = 2. The difference is `|1 − 2| = 1`, and 1 is not greater than 1, so the root passes.\n\nOnly now - after both measurements - does the code decide.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "found" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "calc",
              left: "|1 − 2|",
              op: "=",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ 1 → root is balanced",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "is_balanced(3)", state: "active" }],
            },
          ],
        },
        {
          title: "Recurse left: is_balanced(9)",
          body:
            "Passing at the root is not enough - the same test must hold for every node. For 9 both subtrees are empty, so `|0 − 0| = 0` and it passes as well.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              pointers: [{ name: "is_balanced(9)", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "is_balanced(9)", state: "active" },
                { name: "is_balanced(3)", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "|0 − 0|",
              op: "=",
              right: "0",
              result: "0",
              verdict: "match",
              verdictText: "0 ≤ 1 → 9 is balanced",
            },
          ],
        },
        {
          title: "Recurse right: is_balanced(20)",
          body:
            "For 20, `height(15) = 1` and `height(7) = 1` are measured from scratch - the difference is 0, so 20 passes too.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
              pointers: [{ name: "is_balanced(20)", node: 2 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "is_balanced(20)", state: "active" },
                { name: "is_balanced(3)", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "|1 − 1|",
              op: "=",
              right: "0",
              result: "0",
              verdict: "match",
              verdictText: "0 ≤ 1 → 20 is balanced",
            },
          ],
        },
        {
          title: "The same heights, measured again",
          body:
            "Look back: `height(20)` already walked 15 and 7 when checking the root. Now `is_balanced(20)` calls `height(15)` and `height(7)` a second time.\n\nOn a skewed tree every node re-walks the long subtree below it - that is where the O(n²) comes from.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R", state: "visited" },
                { label: "15", parent: 2, side: "L", state: "compare" },
                { label: "7", parent: 2, side: "R", state: "compare" },
              ],
              caption: "measured once by height(20), then again by is_balanced(20)",
            },
            {
              kind: "vars",
              items: [
                { name: "height(15)", value: "computed 2×" },
                { name: "height(7)", value: "computed 2×" },
              ],
            },
          ],
        },
        {
          title: "All nodes pass → True",
          body:
            "No node had a height difference above 1, so the answer is `True`. Correct - but every height was recomputed at every ancestor, so the worst case is quadratic.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "found" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "every node is balanced" },
          ],
        },
      ],
    },
    {
      id: "iterative-postorder",
      name: "Iterative post-order",
      tagline: "Walk with an explicit stack, store each finished node's height in a dict, and check balance when it finishes.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = [(root, False)]     # False: children not done",
        "while stack:",
        "    node, visited = stack.pop()",
        "    if node is None: continue",
        "    if not visited:",
        "        push (node, True); push right; push left",
        "    else:                     # children are finished",
        "        left  = height[node.left] or 0",
        "        right = height[node.right] or 0",
        "        if abs(left - right) > 1: return False",
        "        height[node] = max(left, right) + 1",
        "return True",
      ],
      code: `def is_balanced(root):
    height = {}
    stack = [(root, False)]
    while stack:
        node, visited = stack.pop()
        if node is None:
            continue
        if visited:
            left = height.get(node.left, 0)
            right = height.get(node.right, 0)
            if abs(left - right) > 1:
                return False
            height[node] = max(left, right) + 1
        else:
            stack.append((node, True))
            stack.append((node.right, False))
            stack.append((node.left, False))
    return True`,
      steps: [
        {
          title: "Post-order with a marker",
          body:
            "A node's height is only known after **both** children are done. Trick: push `(node, False)`; when it pops, re-push `(node, True)` plus its children. A `True` pop means “children finished”.\n\nHeights go into a dict keyed by node, so each node's height is computed exactly once.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "3 is the root · 9 and 20 are its children · 20 has 15 and 7",
            },
            { kind: "stack", label: "stack", items: [{ value: "(3, False)", state: "active" }], topLabel: "top" },
            { kind: "hash", label: "height", entries: [], emptyHint: "filled when a node finishes" },
          ],
        },
        {
          title: "Pop (3, False): first visit",
          body:
            "`visited` is False, so this node is not ready - it must descend first. The pop leaves the stack empty for a moment.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "visited", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Push marker, right, left",
          body:
            "Push `(3, True)` as a marker, then `(20, False)`, then `(9, False)`. Because a stack is LIFO, the left child pops first - exactly the order a post-order walk needs.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "compare" },
                { label: "20", parent: 0, side: "R", state: "compare" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(9, False)", state: "active" },
                { value: "(20, False)" },
                { value: "(3, True)" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "9's None children are skipped",
          body:
            "`(9, False)` pops and re-pushes `(9, True)` together with both empty children. Those `None` pops hit `continue` - there is nothing to measure below a missing child.\n\nStack now: `(9, True)` on top, ready to combine.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(9, True)", state: "active" }, { value: "(20, False)" }, { value: "(3, True)" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "node", value: "None" }, { name: "action", value: "continue" }] },
          ],
        },
        {
          title: "Finish 9: |0 − 0| → height 1",
          body:
            "`(9, True)` pops: both child heights default to 0. The check `|0 − 0| = 0` passes, so `height[9] = max(0, 0) + 1 = 1`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            { kind: "hash", label: "height", entries: [{ key: "9", value: "1", state: "new" }] },
            {
              kind: "calc",
              left: "|0 − 0|",
              op: "=",
              right: "0",
              result: "0",
              verdict: "match",
              verdictText: "0 ≤ 1 → store height 1",
            },
          ],
        },
        {
          title: "Leaves 15 and 7 finish with 1",
          body:
            "The same dance for 15 and 7: each pushes a marker, skips two `None` children, then stores height 1.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "height",
              entries: [
                { key: "9", value: "1" },
                { key: "15", value: "1", state: "new" },
                { key: "7", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Finish 20: |1 − 1| → height 2",
          body:
            "When `(20, True)` pops, both children are already measured: left = 1, right = 1. The difference is 0, so `height[20] = max(1, 1) + 1 = 2`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R", state: "found" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
            },
            {
              kind: "hash",
              label: "height",
              entries: [
                { key: "15", value: "1" },
                { key: "7", value: "1" },
                { key: "9", value: "1" },
                { key: "20", value: "2", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "|1 − 1|",
              op: "=",
              right: "0",
              result: "0",
              verdict: "match",
              verdictText: "0 ≤ 1 → store height 2",
            },
          ],
        },
        {
          title: "Root: left = 1, right = 2",
          body:
            "Finally `(3, True)` pops. The dict lookups give `left = height[9] = 1` and `right = height[20] = 2` - both already finished, nothing is recomputed.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "hash",
              label: "height",
              entries: [
                { key: "9", value: "1" },
                { key: "15", value: "1" },
                { key: "7", value: "1" },
                { key: "20", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "active" },
                { name: "right", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Root check: |1 − 2| = 1",
          body:
            "The difference is exactly 1, so `return False` is not taken - and the root's height becomes `max(1, 2) + 1 = 3`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "|1 − 2|",
              op: "=",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ 1 → root is balanced",
            },
            {
              kind: "stack",
              label: "stack",
              items: [],
              topLabel: "empty",
            },
            {
              kind: "vars",
              items: [{ name: "height[3]", value: "max(1, 2) + 1 = 3", state: "new" }],
            },
          ],
        },
        {
          title: "Stack empty → True",
          body:
            "No node ever failed the check and the stack is empty: every node was visited exactly once. Return `True`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "height (final)",
              entries: [
                { key: "9", value: "1" },
                { key: "15", value: "1" },
                { key: "7", value: "1" },
                { key: "20", value: "2" },
                { key: "3", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "bottom-up",
      name: "Bottom-up height",
      tagline: "One pass: report the height upward, or -1 the moment any subtree is unbalanced.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "check(node):                 # height, or -1 if unbalanced",
        "    if node is None: return 0",
        "    left  = check(node.left)",
        "    right = check(node.right)",
        "    if left < 0 or right < 0 or abs(left - right) > 1:",
        "        return -1",
        "    return max(left, right) + 1",
        "return check(root) >= 0",
      ],
      code: `def is_balanced(root):
    def check(node):
        if node is None:
            return 0
        left = check(node.left)
        right = check(node.right)
        if left < 0 or right < 0 or abs(left - right) > 1:
            return -1
        return max(left, right) + 1
    return check(root) >= 0`,
      steps: [
        {
          title: "Bottom-up: report heights upward",
          body:
            "`check(node)` returns the height of a subtree, or **−1** if that subtree is unbalanced. Children are computed first, so a parent receives their answers directly.\n\nOne pass over the tree replaces the repeated measuring of the top-down version.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "active" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              caption: "3 is the root · 9 and 20 are its children · 20 has 15 and 7",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "check(3)", state: "active" }] },
            { kind: "vars", items: [{ name: "returns", value: "height, or −1 if unbalanced" }] },
          ],
        },
        {
          title: "Leaf 9: both children are None",
          body:
            "The first frame descends into 9's left child, which is `None`. The base case returns 0 - and the same happens for the right child.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "visited" },
                { label: "9", parent: 0, side: "L", state: "active" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "check(None)", args: "returns 0", state: "returning" },
                { name: "check(9)", state: "waiting" },
                { name: "check(3)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "9 returns max(0, 0) + 1 = 1",
          body:
            "With left = 0 and right = 0 the imbalance test is `0 < 0 or 0 < 0 or |0 − 0| > 1` - all False. So 9 reports height 1 to its parent.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L" },
                { label: "7", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "check(9)", args: "returns 1", state: "returning" },
                { name: "check(3)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "heights", entries: [{ key: "9", value: "1", state: "new" }] },
            { kind: "calc", left: "max(0, 0)", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Leaves 15 and 7 return 1",
          body:
            "The same base case and combine at the two leaves under 20 - both report height 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "check(7)", args: "returns 1", state: "returning" },
                { name: "check(20)", state: "waiting" },
                { name: "check(3)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "heights",
              entries: [
                { key: "9", value: "1" },
                { key: "15", value: "1", state: "new" },
                { key: "7", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "20: left = 1, right = 1",
          body:
            "Now both child results exist for 20. Read them: `left = check(15) = 1` and `right = check(7) = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3" },
                { label: "9", parent: 0, side: "L" },
                { label: "20", parent: 0, side: "R", state: "active" },
                { label: "15", parent: 2, side: "L", state: "visited" },
                { label: "7", parent: 2, side: "R", state: "visited" },
              ],
              pointers: [{ name: "node", node: 2 }],
            },
            {
              kind: "hash",
              label: "heights",
              entries: [
                { key: "15", value: "1" },
                { key: "7", value: "1" },
                { key: "9", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "active" },
                { name: "right", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "20 passes: |1 − 1| = 0",
          body:
            "The condition `left < 0 or right < 0 or abs(left − right) > 1` evaluates to `False or False or False` → False, so there is no early return.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "|1 − 1|",
              op: ">",
              right: "1",
              result: "False",
              verdictText: "not unbalanced",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "check(20)", state: "active" }, { name: "check(3)", state: "waiting" }],
            },
          ],
        },
        {
          title: "20 returns 2",
          body: "Since the check passed, `max(1, 1) + 1 = 2` is stored and returned as 20's height.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "check(20)", args: "returns 2", state: "returning" },
                { name: "check(3)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "heights",
              entries: [
                { key: "9", value: "1" },
                { key: "15", value: "1" },
                { key: "7", value: "1" },
                { key: "20", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "max(1, 1)", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Root: left = 1, right = 2",
          body:
            "Back at the root: `check(9)` gave 1 and `check(20)` gave 2. Both are already in hand - no subtree is re-walked.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "heights",
              entries: [
                { key: "9", value: "1" },
                { key: "15", value: "1" },
                { key: "7", value: "1" },
                { key: "20", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "active" },
                { name: "right", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Root passes: |1 − 2| = 1",
          body:
            "The difference is 1, not more than 1 - so the root is balanced and reports `max(1, 2) + 1 = 3`.\n\nIf any child had returned −1, `left < 0` would already be True and the parent would return −1 without measuring anything else.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "−1 is contagious",
            text: "One unbalanced subtree makes every ancestor return −1 immediately - the failure travels up in the same single pass.",
          },
          visual: [
            {
              kind: "calc",
              left: "|1 − 2|",
              op: ">",
              right: "1",
              result: "False",
              verdictText: "different by exactly 1 → balanced",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "check(3)", args: "returns max(1, 2) + 1 = 3", state: "returning" }],
            },
          ],
        },
        {
          title: "check(root) = 3 ≥ 0 → True",
          body:
            "The top-level call returns 3, and `3 >= 0` is True. Every node was visited once: O(n) time with O(h) stack space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "tree",
              nodes: [
                { label: "3", state: "found" },
                { label: "9", parent: 0, side: "L", state: "found" },
                { label: "20", parent: 0, side: "R", state: "found" },
                { label: "15", parent: 2, side: "L", state: "found" },
                { label: "7", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
