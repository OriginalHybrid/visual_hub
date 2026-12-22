import type { Lesson } from "../../lib/types";

export const checkIfTwoExpressionTreesAreEquivalent: Lesson = {
  question: 1612,
  statement:
    "A binary expression tree represents an arithmetic expression: leaves are operands (variables) and internal nodes are `'+'` operators, with every node having either zero or two children. Given the roots of two such trees, `root1` and `root2`, return `true` if they are equivalent - they evaluate to the same value no matter how the variables are set - and `false` otherwise.",
  example: {
    input: "root1 = [+,a,+,null,null,b,c], root2 = [+,+,a,b,c]",
    output: "true",
    explanation: "a + (b + c) and (b + c) + a both reduce to a + b + c.",
  },
  tags: ["Tree", "Depth-First Search", "Hash Table", "Binary Tree", "Counting"],
  approaches: [
    {
      id: "recursive-counter",
      name: "Recursive counter",
      tagline: "A subtree's meaning is just the letters it contains - at every '+' merge the children's counters.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def count(node):",
        "    if node.val != '+':",
        "        return Counter({node.val: 1})",
        "    left = count(node.left)",
        "    right = count(node.right)",
        "    return left + right",
        "return count(root1) == count(root2)",
      ],
      code: `from collections import Counter

def check_equivalence(root1, root2):
    def count(node):
        if node.val != '+':
            return Counter({node.val: 1})
        return count(node.left) + count(node.right)
    return count(root1) == count(root2)`,
      steps: [
        {
          title: "Addition makes the shape irrelevant",
          body:
            "Every operator is `+`, and addition is associative and commutative: `a + (b + c)` and `(b + c) + a` are the same expression. Two trees are equivalent exactly when each variable appears the same number of times in both.\n\nSo a subtree can be summarized by a counter of its letters. `count` starts at the root of tree 1.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "tree 1",
              nodes: [
                { label: "+", state: "active" },
                { label: "a", parent: 0, side: "L" },
                { label: "+", parent: 0, side: "R" },
                { label: "b", parent: 2, side: "L" },
                { label: "c", parent: 2, side: "R" },
              ],
              pointers: [{ name: "count", node: 0 }],
              caption: "count starts at the root + · a is the left leaf · the right + holds b and c",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count(+)", state: "active" }],
            },
            { kind: "hash", label: "counter", entries: [], emptyHint: "nothing counted yet" },
          ],
        },
        {
          title: "Leaf a → {a: 1}",
          body:
            "The root is `+`, so recurse left first. Node `a` is not an operator: `'a' != '+'` is True, so it returns a counter holding one `a`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "tree 1",
              nodes: [
                { label: "+" },
                { label: "a", parent: 0, side: "L", state: "active" },
                { label: "+", parent: 0, side: "R" },
                { label: "b", parent: 2, side: "L" },
                { label: "c", parent: 2, side: "R" },
              ],
              pointers: [{ name: "count", node: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(a)", state: "active" },
                { name: "count(+)", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              label: "is it a leaf?",
              left: "'a'",
              op: "!=",
              right: "'+'",
              result: "True",
              verdict: "match",
              verdictText: "operand → return its counter",
            },
            { kind: "hash", label: "returned", entries: [{ key: "a", value: "1", state: "new" }] },
          ],
        },
        {
          title: "b + c merges to {b: 1, c: 1}",
          body:
            "Now the right subtree of the root: its `+` recurses into leaves `b` and `c`, and merges the two counters. Merging is just adding counts per key.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "tree 1",
              nodes: [
                { label: "+" },
                { label: "a", parent: 0, side: "L" },
                { label: "+", parent: 0, side: "R", state: "active" },
                { label: "b", parent: 2, side: "L", state: "found" },
                { label: "c", parent: 2, side: "R", state: "found" },
              ],
              pointers: [{ name: "count", node: 2 }],
            },
            {
              kind: "calc",
              label: "merge children",
              left: "{b: 1}",
              op: "+",
              right: "{c: 1}",
              result: "{b: 1, c: 1}",
            },
            {
              kind: "hash",
              label: "counter",
              entries: [
                { key: "b", value: "1", state: "found" },
                { key: "c", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Root merge: {a: 1, b: 1, c: 1}",
          body:
            "The root adds its two children's counters: `{a: 1} + {b: 1, c: 1}`. Tree 1 is fully summarized - its shape no longer matters, only this counter.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "tree 1",
              nodes: [
                { label: "+", state: "visited" },
                { label: "a", parent: 0, side: "L", state: "visited" },
                { label: "+", parent: 0, side: "R", state: "visited" },
                { label: "b", parent: 2, side: "L", state: "visited" },
                { label: "c", parent: 2, side: "R", state: "visited" },
              ],
            },
            {
              kind: "calc",
              label: "merge at the root",
              left: "{a: 1}",
              op: "+",
              right: "{b: 1, c: 1}",
              result: "{a: 1, b: 1, c: 1}",
            },
            {
              kind: "hash",
              label: "count(root1)",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "b", value: "1", state: "found" },
                { key: "c", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Tree 2: (b + c) + a",
          body:
            "Run the same recursion on `root2`. Its left child is the `+` over `b` and `c`; its right child is the leaf `a`.\n\nEach side returns its own counter, waiting to be merged.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "tree 2",
              nodes: [
                { label: "+", state: "active" },
                { label: "+", parent: 0, side: "L", state: "active" },
                { label: "a", parent: 0, side: "R", state: "active" },
                { label: "b", parent: 1, side: "L" },
                { label: "c", parent: 1, side: "R" },
              ],
              pointers: [{ name: "count", node: 0 }],
              caption: "count starts at root2's + · the left + holds b and c · a is the right leaf",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count(+)", args: "right", state: "active" },
                { name: "count(+)", args: "left", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "{b: 1, c: 1}", state: "new" },
                { name: "right", value: "{a: 1}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Merge tree 2: {b: 1, c: 1} + {a: 1}",
          body:
            "The root of tree 2 merges its children. Addition of counters is commutative, so this must land on the same multiset as tree 1 did.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "tree 2",
              nodes: [
                { label: "+", state: "visited" },
                { label: "+", parent: 0, side: "L", state: "visited" },
                { label: "a", parent: 0, side: "R", state: "visited" },
                { label: "b", parent: 1, side: "L", state: "visited" },
                { label: "c", parent: 1, side: "R", state: "visited" },
              ],
            },
            {
              kind: "calc",
              label: "merge at the root",
              left: "{b: 1, c: 1}",
              op: "+",
              right: "{a: 1}",
              result: "{a: 1, b: 1, c: 1}",
            },
            { kind: "hash", label: "count(root2)", entries: [{ key: "a", value: "1", state: "found" }, { key: "b", value: "1", state: "found" }, { key: "c", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Counters equal → True",
          body:
            "Counter equality compares keys and counts: `{a: 1, b: 1, c: 1} == {a: 1, b: 1, c: 1}` is True.\n\nEvery node was visited once and counters hold at most n entries - O(n) time and O(n) space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count(root1)",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "b", value: "1", state: "found" },
                { key: "c", value: "1", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "count(root2)",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "b", value: "1", state: "found" },
                { key: "c", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "inorder-stack",
      name: "Inorder with a stack",
      tagline: "One shared counter for both trees: +1 for letters in root1, -1 for root2, then check every count is zero.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "diff = {}",
        "def walk(root, sign):",
        "    stack, node = [], root",
        "    while stack or node:",
        "        while node:",
        "            stack.append(node)",
        "            node = node.left",
        "        node = stack.pop()",
        "        if node.val != '+':",
        "            diff[node.val] += sign",
        "        node = node.right",
        "walk(root1, +1)",
        "walk(root2, -1)",
        "return all(v == 0 for v in diff.values())",
      ],
      code: `def check_equivalence(root1, root2):
    diff = {}

    def walk(root, sign):
        stack, node = [], root
        while stack or node:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            if node.val != '+':
                diff[node.val] = diff.get(node.val, 0) + sign
            node = node.right

    walk(root1, 1)
    walk(root2, -1)
    return all(v == 0 for v in diff.values())`,
      steps: [
        {
          title: "One counter, two signs",
          body:
            "Instead of building two counters, use a single `diff`: add `+1` for every letter in tree 1 and `-1` for every letter in tree 2. If every entry ends at 0, both trees hold the same letters with the same counts.\n\nInorder (left, node, right) visits an expression tree in reading order - `a + b + c` - which is also the order in which a `-` operator would flip the sign of the operand after it.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "tree 1",
              nodes: [
                { label: "+", state: "active" },
                { label: "a", parent: 0, side: "L" },
                { label: "+", parent: 0, side: "R" },
                { label: "b", parent: 2, side: "L" },
                { label: "c", parent: 2, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "sign", value: "+1", state: "new" },
                { name: "stack", value: "[]" },
              ],
            },
            { kind: "hash", label: "diff", entries: [], emptyHint: "every letter nets to zero" },
          ],
        },
        {
          title: "Dive left: push + then a",
          body:
            "The inner `while node` walks as far left as possible, pushing each node on the stack. For tree 1 that pushes the root `+`, then leaf `a`. `node` becomes None and the dive stops.\n\nStack top is on the right: `[+, a]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "tree 1",
              nodes: [
                { label: "+", state: "visited" },
                { label: "a", parent: 0, side: "L", state: "active" },
                { label: "+", parent: 0, side: "R" },
                { label: "b", parent: 2, side: "L" },
                { label: "c", parent: 2, side: "R" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "+", state: "muted" }, { value: "a", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop a - compute the leaf test",
          body:
            "The dive is over, so pop: `node = a`. Before touching the counter, compute the test `node.val != '+'`: `'a' != '+'` is True, so this token contributes to `diff`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "+", state: "muted" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              label: "is it a letter?",
              left: "'a'",
              op: "!=",
              right: "'+'",
              result: "True",
              verdict: "match",
              verdictText: "contributes to diff",
            },
            { kind: "vars", items: [{ name: "node", value: "a", state: "active" }, { name: "sign", value: "+1" }] },
          ],
        },
        {
          title: "diff[a] = 0 + 1 = 1",
          body:
            "Apply the sign: `diff[a] = diff.get('a', 0) + 1 = 1`. Then move to `a.right` - it is None, so the next iteration pops from the stack again.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "diff", entries: [{ key: "a", value: "1", state: "new" }] },
            {
              kind: "calc",
              label: "update",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            { kind: "vars", items: [{ name: "node", value: "None" }, { name: "stack", value: "[+]" }] },
          ],
        },
        {
          title: "Pop +, dive to b",
          body:
            "Pop the root `+`: it is an operator, so `diff` is untouched. Its right child is another `+`, and the dive pushes it, then `b`.\n\nPopping `b` gives `'b' != '+'` → True, so `diff[b] = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "+", state: "muted" }, { value: "b", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "diff",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "inorder so far",
              values: ["a", "+", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              chars: true,
            },
          ],
        },
        {
          title: "Pop + again, then c",
          body:
            "After `b`, pop the inner `+` (operator, ignored), dive to `c`, pop it: `'c' != '+'` → True, so `diff[c] = 1`.\n\nTree 1 is exhausted: `diff = {a: 1, b: 1, c: 1}`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "inorder of tree 1",
              values: ["a", "+", "b", "+", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              chars: true,
            },
            {
              kind: "hash",
              label: "diff",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "b", value: "1", state: "found" },
                { key: "c", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Tree 2 with sign = -1",
          body:
            "Now call `walk(root2, -1)`. The inorder of tree 2 is `b + c + a`, so each letter subtracts 1 from `diff`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "tree 2",
              nodes: [
                { label: "+", state: "active" },
                { label: "+", parent: 0, side: "L", state: "active" },
                { label: "a", parent: 0, side: "R", state: "active" },
                { label: "b", parent: 1, side: "L" },
                { label: "c", parent: 1, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            { kind: "vars", items: [{ name: "sign", value: "-1", state: "active" }] },
          ],
        },
        {
          title: "Subtract each tree-2 letter",
          body:
            "Inorder `b, +, c, +, a` visits `b`, `c` and `a` once each with sign -1: `diff[b] = 0`, `diff[c] = 0`, `diff[a] = 0`.\n\nOne `1 - 1 = 0` for every letter - the counters cancel exactly.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "inorder of tree 2",
              values: ["b", "+", "c", "+", "a"],
              states: { 0: "visited", 2: "visited", 4: "visited" },
              chars: true,
            },
            {
              kind: "calc",
              label: "each letter",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "counts cancel",
            },
            {
              kind: "hash",
              label: "diff",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "0", state: "muted" },
                { key: "c", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "All zero → True",
          body:
            "`all(v == 0 ...)` is True - the two expressions contain exactly the same letters with the same multiplicities, so they are equivalent for every assignment of the variables.\n\nO(n) time; the stack holds at most one root-to-leaf path, O(h) space.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
    {
      id: "morris-inorder",
      name: "Morris inorder",
      tagline: "Thread each empty right pointer to its inorder successor, so the tree itself becomes the stack.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "diff = {}",
        "def walk(root, sign):",
        "    curr = root",
        "    while curr:",
        "        if curr.left is None:",
        "            visit(curr); curr = curr.right",
        "        else:",
        "            pred = curr.left",
        "            while pred.right and pred.right is not curr:",
        "                pred = pred.right",
        "            if pred.right is None:",
        "                pred.right = curr; curr = curr.left",
        "            else:",
        "                pred.right = None",
        "                visit(curr); curr = curr.right",
        "walk(root1, +1)",
        "walk(root2, -1)",
        "return all(v == 0 for v in diff.values())",
      ],
      code: `def check_equivalence(root1, root2):
    diff = {}

    def walk(root, sign):
        curr = root
        while curr:
            if not curr.left:
                if curr.val != '+':
                    diff[curr.val] = diff.get(curr.val, 0) + sign
                curr = curr.right
            else:
                pred = curr.left
                while pred.right and pred.right is not curr:
                    pred = pred.right
                if not pred.right:
                    pred.right = curr
                    curr = curr.left
                else:
                    pred.right = None
                    if curr.val != '+':
                        diff[curr.val] = diff.get(curr.val, 0) + sign
                    curr = curr.right

    walk(root1, 1)
    walk(root2, -1)
    return all(v == 0 for v in diff.values())`,
      steps: [
        {
          title: "Threads instead of a stack",
          body:
            "The stack version uses O(h) memory to remember where to return. Morris removes it: for a node with a left child, find the **rightmost node of its left subtree** - the inorder predecessor - and point its empty right pointer back to the node.\n\nThen go left. When the walk later arrives at the node again **through that thread**, the left subtree is done: remove the thread, visit, go right. `curr` starts at `root1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "tree 1",
              nodes: [
                { label: "+", state: "active" },
                { label: "a", parent: 0, side: "L" },
                { label: "+", parent: 0, side: "R" },
                { label: "b", parent: 2, side: "L" },
                { label: "c", parent: 2, side: "R" },
              ],
              pointers: [{ name: "curr", node: 0 }],
            },
            { kind: "hash", label: "diff", entries: [], emptyHint: "nothing counted yet" },
            { kind: "vars", items: [{ name: "sign", value: "+1" }] },
          ],
        },
        {
          title: "Thread a.right → root",
          body:
            "`curr = root` has a left child, so walk to the predecessor: start at `a`, which has no right child → `pred = a`.\n\n`pred.right` is None, so this is the **first visit**: set `a.right = root` and move `curr` to `a`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "tree 1",
              nodes: [
                { label: "+", state: "compare" },
                { label: "a", parent: 0, side: "L", state: "active", tag: "right → + (thread)" },
                { label: "+", parent: 0, side: "R" },
                { label: "b", parent: 2, side: "L" },
                { label: "c", parent: 2, side: "R" },
              ],
              pointers: [{ name: "curr", node: 0 }],
              caption: "a.right is threaded back to the root +",
            },
            {
              kind: "vars",
              items: [
                { name: "pred", value: "a", state: "active" },
                { name: "pred.right", value: "None → root", state: "new" },
              ],
            },
          ],
        },
        {
          title: "a has no left → visit a",
          body:
            "`curr = a` and `a.left` is None, so this node is ready: `'a' != '+'` → True, `diff[a] = 1`.\n\nThen follow `a.right` - which is the thread we just made - back to the root.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "inorder so far",
              values: ["a"],
              states: { 0: "found" },
              chars: true,
            },
            { kind: "hash", label: "diff", entries: [{ key: "a", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "curr", value: "a → root (thread)" }] },
          ],
        },
        {
          title: "Back at root: unthread, visit",
          body:
            "`curr` is the root again, and its predecessor walk now stops at `a` because `a.right == curr`. That marks the **second visit**: remove the thread (`a.right = None`), then visit the root - it is `+`, so `diff` is unchanged.\n\nMove `curr` to the right subtree.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "tree 1",
              nodes: [
                { label: "+", state: "visited" },
                { label: "a", parent: 0, side: "L", state: "visited" },
                { label: "+", parent: 0, side: "R" },
                { label: "b", parent: 2, side: "L" },
                { label: "c", parent: 2, side: "R" },
              ],
              pointers: [{ name: "curr", node: 0 }],
            },
            { kind: "vars", items: [{ name: "a.right", value: "None (unthreaded)", state: "muted" }, { name: "curr", value: "+ (inner)" }] },
          ],
        },
        {
          title: "Thread b.right → inner +",
          body:
            "Same move one level down: `curr` is the inner `+`, its predecessor is `b`, and `b.right` is empty. Thread it and descend to `b`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "tree 1",
              nodes: [
                { label: "+" },
                { label: "a", parent: 0, side: "L" },
                { label: "+", parent: 0, side: "R", state: "compare" },
                { label: "b", parent: 2, side: "L", state: "active", tag: "right → + (thread)" },
                { label: "c", parent: 2, side: "R" },
              ],
              pointers: [{ name: "curr", node: 2 }],
              caption: "b.right is threaded back to the inner +",
            },
            { kind: "vars", items: [{ name: "pred", value: "b", state: "active" }] },
          ],
        },
        {
          title: "Visit b: diff[b] = 1",
          body:
            "`b.left` is None → visit `b`, then follow its thread back to the inner `+`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "inorder so far", values: ["a", "+", "b"], states: { 0: "visited", 1: "visited", 2: "found" }, chars: true },
            {
              kind: "hash",
              label: "diff",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "b", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second visit to inner +: unthread",
          body:
            "The predecessor walk from `b` stops immediately (`b.right == curr`), so unthread and visit the inner `+` (an operator, ignored). `curr` moves to `c`.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "tree 1",
              nodes: [
                { label: "+" },
                { label: "a", parent: 0, side: "L" },
                { label: "+", parent: 0, side: "R", state: "visited" },
                { label: "b", parent: 2, side: "L", state: "visited" },
                { label: "c", parent: 2, side: "R", state: "active" },
              ],
              pointers: [{ name: "curr", node: 4 }],
            },
            { kind: "vars", items: [{ name: "b.right", value: "None (unthreaded)", state: "muted" }] },
          ],
        },
        {
          title: "Visit c → tree 1 done",
          body:
            "`c.left` is None → `diff[c] = 1`, then `curr = c.right = None` ends the walk.\n\n`diff = {a: 1, b: 1, c: 1}` - and every thread has been removed, so the tree is back to its original shape.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "inorder of tree 1", values: ["a", "+", "b", "+", "c"], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" }, chars: true },
            {
              kind: "hash",
              label: "diff",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "b", value: "1", state: "found" },
                { key: "c", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Tree 2 with sign = -1",
          body:
            "Repeat on tree 2 with `sign = -1`. Its inorder is `b + c + a`, and threading works exactly the same way - the threads adapt to the shape instead of a stack recording it.",
          pseudoLine: 16,
          codeLine: 24,
          visual: [
            {
              kind: "tree",
              label: "tree 2",
              nodes: [
                { label: "+", state: "active" },
                { label: "+", parent: 0, side: "L", state: "active" },
                { label: "a", parent: 0, side: "R", state: "active" },
                { label: "b", parent: 1, side: "L" },
                { label: "c", parent: 1, side: "R" },
              ],
            },
            {
              kind: "array",
              label: "inorder of tree 2",
              values: ["b", "+", "c", "+", "a"],
              states: { 0: "found", 2: "found", 4: "found" },
              chars: true,
            },
            { kind: "vars", items: [{ name: "sign", value: "-1", state: "active" }] },
          ],
        },
        {
          title: "All zero → True",
          body:
            "Tree 2 subtracts one `b`, one `c` and one `a`, so every entry of `diff` returns to 0: the trees are equivalent.\n\nEach edge is walked a constant number of times → O(n) time, and no stack or counter of nodes → O(1) extra space (just the `diff` letters).",
          pseudoLine: 18,
          codeLine: 26,
          note: {
            kind: "tip",
            title: "The follow-up",
            text: "If the trees also allowed '-', inorder still works: a letter's sign would flip when the operator just before it is '-'. Morris keeps that order without a stack.",
          },
          visual: [
            {
              kind: "hash",
              label: "diff (final)",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "0", state: "muted" },
                { key: "c", value: "0", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
