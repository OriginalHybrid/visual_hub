import type { Lesson } from "../../lib/types";

export const binaryTreePruning: Lesson = {
  question: 814,
  statement:
    "Given the `root` of a binary tree, return the same tree with every subtree that does not contain a `1` removed. A subtree of a node is that node plus all of its descendants.",
  example: {
    input: "root = [1, null, 0, 0, 1]",
    output: "[1, null, 0, null, 1]",
    explanation: "The left child of the 0 is a lone 0 with no 1 below it, so it is cut. The 0 itself keeps a 1 on its right, so it stays.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "scan-each-subtree",
      name: "Scan each subtree",
      tagline: "At every node, walk each child's whole subtree looking for a 1 - cut it when absent, descend when present.",
      time: "O(n²)",
      space: "O(h)",
      pseudocode: [
        "if not has_one(root): return None",
        "cut_children(root)",
        "return root",
        "def cut_children(node):",
        "    if node is None: return",
        "    if not has_one(node.left):  node.left = None",
        "    if not has_one(node.right): node.right = None",
        "    cut_children(node.left)",
        "    cut_children(node.right)",
        "def has_one(node):",
        "    if node is None: return False",
        "    return node.val == 1 or has_one(node.left) or has_one(node.right)",
      ],
      code: `def prune_tree(root):
    if not contains_one(root):
        return None
    cut_children(root)
    return root

def cut_children(node):
    if node is None:
        return
    if not contains_one(node.left):
        node.left = None
    if not contains_one(node.right):
        node.right = None
    cut_children(node.left)
    cut_children(node.right)

def contains_one(node):
    if node is None:
        return False
    return node.val == 1 or contains_one(node.left) or contains_one(node.right)`,
      steps: [
        {
          title: "The rule, read literally",
          body:
            "Keep a subtree only if it contains a 1. The direct translation: at every node, scan each child's subtree for a 1 - cut the edge when there is none, otherwise descend.\n\n`R` is the root's right child; `RL` and `RR` are R's children. The root itself is checked once at the start.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "0", parent: 0, side: "R", tag: "R" },
                { label: "0", parent: 1, side: "L", tag: "RL" },
                { label: "1", parent: 1, side: "R", tag: "RR" },
              ],
              caption: "L is empty · R = root.right · RL, RR = R's children",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "cut_children(1)", state: "active" }] },
            { kind: "vars", items: [{ name: "rule", value: "keep iff subtree has a 1" }] },
          ],
        },
        {
          title: "Scan R's subtree: 0 → 0 → 1",
          body:
            "Before deciding about the root's right edge, `has_one` inspects the whole subtree: R = 0 is not 1, its left 0 is not 1, its right 1 **is** → `True`.\n\nThree nodes visited just to answer one question.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "R", state: "active", tag: "R" },
                { label: "0", parent: 1, side: "L", state: "visited", tag: "RL" },
                { label: "1", parent: 1, side: "R", state: "found", tag: "RR" },
              ],
            },
            { kind: "vars", items: [{ name: "has_one(R)", value: "True", state: "found" }] },
          ],
        },
        {
          title: "True → keep the edge, descend",
          body:
            "The answer was True, so R stays attached and `cut_children` moves into it.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "R", state: "active", tag: "R" },
                { label: "0", parent: 1, side: "L", tag: "RL" },
                { label: "1", parent: 1, side: "R", tag: "RR" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "cut_children(0)", args: "node R", state: "active" },
                { name: "cut_children(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At R: has_one(RL) = False",
          body:
            "R's left child is a lone 0: not 1, no children → `False`. This is the computation - the cut comes after it.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "R", tag: "R" },
                { label: "0", parent: 1, side: "L", state: "active", tag: "RL" },
                { label: "1", parent: 1, side: "R", tag: "RR" },
              ],
            },
            { kind: "vars", items: [{ name: "has_one(RL)", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Cut it: R.left = None",
          body:
            "Only now does the code act on that False: `R.left` is set to None. The node is gone from the tree.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "R", state: "active", tag: "R" },
                { label: "0", parent: 1, side: "L", state: "out", tag: "RL" },
                { label: "1", parent: 1, side: "R", tag: "RR" },
              ],
              caption: "RL removed",
            },
          ],
        },
        {
          title: "has_one(RR) = True → keep and descend",
          body:
            "RR = 1 is a leaf whose value is 1 → `True`, so the edge stays and `cut_children(RR)` runs. RR has no children, so both `has_one(None)` calls return False and nothing more is cut.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "R", tag: "R" },
                { label: "0", parent: 1, side: "L", state: "out", tag: "RL" },
                { label: "1", parent: 1, side: "R", state: "active", tag: "RR" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "cut_children(1)", args: "node RR", state: "active" }] },
            { kind: "vars", items: [{ name: "has_one(RR)", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Done - but the same nodes were scanned again",
          body:
            "The result is [1, null, 0, null, 1]. Correct - yet look at the work: `has_one(R)` scanned 3 nodes at the root, then `has_one(RL)` and `has_one(RR)` scanned them again inside R.\n\nOn a path of n zeros ending in a 1, the 1 is re-scanned once per ancestor → O(n²).",
          pseudoLine: 3,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "Repeated scans",
            text: "Each node's subtree is walked once for every ancestor that asks about it. The tree is tiny here, but the waste grows quadratically.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "0", parent: 0, side: "R", state: "found", tag: "R" },
                { label: "1", parent: 1, side: "R", state: "found", tag: "RR" },
              ],
            },
            { kind: "answer", label: "return", value: "[1, null, 0, null, 1]", sub: "O(n²) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "count-then-rebuild",
      name: "Count, then rebuild",
      tagline: "Pass 1 stores how many 1s each subtree holds; pass 2 prunes using those numbers - each subtree measured once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "ones = {}                     # node -> number of 1s in its subtree",
        "def count(node):",
        "    if node is None: return 0",
        "    ones[node] = node.val + count(node.left) + count(node.right)",
        "    return ones[node]",
        "count(root)                    # pass 1: measure every subtree once",
        "def rebuild(node):",
        "    if node is None or ones[node] == 0: return None",
        "    node.left  = rebuild(node.left)",
        "    node.right = rebuild(node.right)",
        "    return node",
        "return rebuild(root)           # pass 2: prune using the stored numbers",
      ],
      code: `def prune_tree(root):
    ones = {}
    def count(node):
        if node is None:
            return 0
        ones[node] = node.val + count(node.left) + count(node.right)
        return ones[node]
    count(root)
    def rebuild(node):
        if node is None or ones[node] == 0:
            return None
        node.left = rebuild(node.left)
        node.right = rebuild(node.right)
        return node
    return rebuild(root)`,
      steps: [
        {
          title: "Measure once, prune later",
          body:
            "The scan approach asked the same question many times. Split it: pass 1 computes `ones[node]` - how many 1s live in each subtree - and pass 2 prunes with those numbers, so every subtree is measured exactly once.\n\n`ones` is a post-order sum: my value plus both children's counts.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "0", parent: 0, side: "R", tag: "R" },
                { label: "0", parent: 1, side: "L", tag: "RL" },
                { label: "1", parent: 1, side: "R", tag: "RR" },
              ],
            },
            { kind: "hash", label: "ones", entries: [], emptyHint: "filled bottom-up" },
            { kind: "frames", label: "call stack", frames: [{ name: "count(1)", state: "active" }] },
          ],
        },
        {
          title: "Leaves first: 0 → 0 and 1 → 1",
          body:
            "`count` recurses to the bottom. The left leaf 0 has no children: `0 + 0 + 0 = 0`. The right leaf 1: `1 + 0 + 0 = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "R", tag: "R" },
                { label: "0", parent: 1, side: "L", state: "active", tag: "RL" },
                { label: "1", parent: 1, side: "R", state: "active", tag: "RR" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "0 + 0", result: "1" },
            {
              kind: "hash",
              label: "ones",
              entries: [
                { key: "RL (0)", value: "0", state: "new" },
                { key: "RR (1)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "R: 0 + 0 + 1 = 1",
          body:
            "Node R is a 0 itself, but its children contributed 0 and 1: `ones[R] = 0 + 0 + 1 = 1`. The subtree does contain a 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "R", state: "active", tag: "R" },
                { label: "0", parent: 1, side: "L", state: "visited", tag: "RL" },
                { label: "1", parent: 1, side: "R", state: "visited", tag: "RR" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "0 + 1", result: "1" },
            {
              kind: "hash",
              label: "ones",
              entries: [
                { key: "RL (0)", value: "0" },
                { key: "RR (1)", value: "1" },
                { key: "R (0)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Root: 1 + 0 + 1 = 2",
          body:
            "The root adds its own 1: `1 + 0 + 1 = 2` ones in the whole tree. Pass 1 is done - every subtree now has a stored count.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "0", parent: 0, side: "R", tag: "R" },
                { label: "0", parent: 1, side: "L", tag: "RL" },
                { label: "1", parent: 1, side: "R", tag: "RR" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "0 + 1", result: "2" },
            {
              kind: "hash",
              label: "ones",
              entries: [
                { key: "RL (0)", value: "0" },
                { key: "RR (1)", value: "1" },
                { key: "R (0)", value: "1" },
                { key: "root (1)", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pass 2: rebuild(RL) → ones = 0 → cut",
          body:
            "Now the prune pass, top-down with instant lookups. At `RL` the stored count is 0, so return None. No subtree is re-scanned.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "R", state: "active", tag: "R" },
                { label: "0", parent: 1, side: "L", state: "out", tag: "RL" },
                { label: "1", parent: 1, side: "R", tag: "RR" },
              ],
            },
            { kind: "hash", label: "ones", entries: [{ key: "RL (0)", value: "0", state: "found" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "rebuild(R)", state: "active" }] },
          ],
        },
        {
          title: "rebuild(RR) = 1 and rebuild(R) = 1",
          body:
            "`RR` has 1 one → kept. Then `R` has 1 one → kept too, with its left child cut and its right child kept.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "R", state: "found", tag: "R" },
                { label: "0", parent: 1, side: "L", state: "out", tag: "RL" },
                { label: "1", parent: 1, side: "R", state: "found", tag: "RR" },
              ],
            },
            {
              kind: "hash",
              label: "ones",
              entries: [
                { key: "RR (1)", value: "1", state: "found" },
                { key: "R (0)", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the pruned tree",
          body:
            "The root's count is 2 → kept. Result: [1, null, 0, null, 1], in O(n) time - but the dict stores one entry per node, so O(n) extra space.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "0", parent: 0, side: "R", state: "found", tag: "R" },
                { label: "1", parent: 1, side: "R", state: "found", tag: "RR" },
              ],
            },
            { kind: "answer", label: "return", value: "[1, null, 0, null, 1]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "post-order-prune",
      name: "Post-order prune",
      tagline: "One pass: fix both children first, then cut this node only if it is a 0 with no children left.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def prune(node):",
        "    if node is None: return None",
        "    node.left  = prune(node.left)     # children first",
        "    node.right = prune(node.right)",
        "    if node.left is None and node.right is None and node.val == 0:",
        "        return None                   # no 1 below → cut",
        "    return node",
        "return prune(root)",
      ],
      code: `def prune_tree(root):
    if root is None:
        return None
    root.left = prune_tree(root.left)
    root.right = prune_tree(root.right)
    if root.left is None and root.right is None and root.val == 0:
        return None
    return root`,
      steps: [
        {
          title: "Children first, decision after",
          body:
            "The count pass and the prune pass fuse into one. `prune(node)` fixes both children first - each returns its own pruned subtree - and only then decides about `node`.\n\nBy the time the `if` runs, both children are final, so \"both are None\" already means \"no 1 anywhere below me\".",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "0", parent: 0, side: "R", tag: "R" },
                { label: "0", parent: 1, side: "L", tag: "RL" },
                { label: "1", parent: 1, side: "R", tag: "RR" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "prune(1)", state: "active" }] },
            { kind: "vars", items: [{ name: "order", value: "left, right, then me" }] },
          ],
        },
        {
          title: "prune(1): the left child is None",
          body:
            "The root is not None, so it descends left first. The left child is None - the base case returns None at once.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "0", parent: 0, side: "R", tag: "R" },
                { label: "0", parent: 1, side: "L", tag: "RL" },
                { label: "1", parent: 1, side: "R", tag: "RR" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "prune(None)", args: "base case → None", state: "returning" },
                { name: "prune(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "prune(R): descend into RL",
          body:
            "Now the right subtree: R = 0 asks its left child first. RL = 0 is a leaf, so both of RL's recursive calls will hit None.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "R", state: "active", tag: "R" },
                { label: "0", parent: 1, side: "L", tag: "RL" },
                { label: "1", parent: 1, side: "R", tag: "RR" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "prune(RL)", state: "active" },
                { name: "prune(R)", state: "waiting" },
                { name: "prune(1)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At RL: None, None, val 0 → cut",
          body:
            "Compute the three conditions: `left is None` → True, `right is None` → True, `val == 0` → True. `True and True and True` is True.\n\nOnly now does the node decide: return None.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "None" },
                { name: "right", value: "None" },
                { name: "val", value: "0", state: "active" },
              ],
            },
            {
              kind: "calc",
              label: "the if at RL",
              left: "left is None",
              op: "and",
              right: "right is None and val == 0",
              result: "True",
              verdict: "match",
              verdictText: "no 1 below → return None",
            },
          ],
        },
        {
          title: "RL is gone: R.left = None",
          body:
            "The returned None replaces R's left child. R moves on to its right child, the leaf 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "R", state: "active", tag: "R" },
                { label: "0", parent: 1, side: "L", state: "out", tag: "RL" },
                { label: "1", parent: 1, side: "R", tag: "RR" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "prune(RR)", state: "active" },
                { name: "prune(R)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "RR = 1: the condition is False",
          body:
            "At the leaf 1: left None, right None, but `val == 0` is False → `True and True and False` = False → the node is returned unchanged.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "None" },
                { name: "right", value: "None" },
                { name: "val", value: "1", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "the if at RR",
              left: "left is None",
              op: "and",
              right: "right is None and val == 0",
              result: "False",
              verdictText: "val is 1 → keep",
            },
          ],
        },
        {
          title: "R: right is not None → keep R",
          body:
            "Back at R = 0: left is None now, but right is the kept 1 → the condition is False, so R survives. Its subtree still has a 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "R", state: "found", tag: "R" },
                { label: "0", parent: 1, side: "L", state: "out", tag: "RL" },
                { label: "1", parent: 1, side: "R", state: "found", tag: "RR" },
              ],
            },
            {
              kind: "calc",
              label: "the if at R",
              left: "left is None",
              op: "and",
              right: "right is None and val == 0",
              result: "False",
              verdictText: "right child 1 survives → keep R",
            },
          ],
        },
        {
          title: "Return [1, null, 0, null, 1]",
          body:
            "At the root the condition fails because `val` is 1, so the root is returned. Every node was visited exactly once: O(n) time, O(h) stack space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "0", parent: 0, side: "R", state: "found", tag: "R" },
                { label: "1", parent: 1, side: "R", state: "found", tag: "RR" },
              ],
            },
            { kind: "answer", label: "return", value: "[1, null, 0, null, 1]", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
