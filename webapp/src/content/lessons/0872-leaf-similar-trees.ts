import type { Lesson } from "../../lib/types";

export const leafSimilarTrees: Lesson = {
  question: 872,
  statement:
    "Consider all the leaves of a binary tree, in left-to-right order: they form the tree's leaf value sequence. Two trees are **leaf-similar** if their leaf sequences are equal. Given the roots `root1` and `root2`, return `true` if the two trees are leaf-similar.",
  example: {
    input:
      "root1 = [3,5,1,6,2,9,8,null,null,7,4], root2 = [3,5,1,6,7,4,2,null,null,null,null,null,null,9,8]",
    output: "true",
    explanation: "Both trees have the leaf sequence [6, 7, 4, 9, 8] - the same values in the same left-to-right order.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "collect-and-compare",
      name: "Collect and compare",
      tagline: "Walk both trees, gather every leaf into two lists, then compare the lists.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "a = collect_leaves(root1)",
        "b = collect_leaves(root2)",
        "return a == b",
        "",
        "collect_leaves(node):",
        "    if node is None: return",
        "    if node.left is None and node.right is None:",
        "        append node.val            # it is a leaf",
        "        return",
        "    collect_leaves(node.left)",
        "    collect_leaves(node.right)",
      ],
      code: `def leaf_similar(root1, root2):
    def collect(node, out):
        if node is None:
            return
        if node.left is None and node.right is None:
            out.append(node.val)
            return
        collect(node.left, out)
        collect(node.right, out)
    a, b = [], []
    collect(root1, a)
    collect(root2, b)
    return a == b`,
      steps: [
        {
          title: "Collect both leaf lists",
          body:
            "A leaf is a node with **no children**. Walking each tree left to right and appending every leaf gives two plain lists - and one `==` at the end settles it.\n\nThis is the most literal plan: gather everything first, compare last. The first call is `collect(root1, a)`.",
          pseudoLine: 1,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
              caption: "collect(root1, a) starts at 3",
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "7", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "2", parent: 2, side: "R" },
                { label: "9", parent: 6, side: "L" },
                { label: "8", parent: 6, side: "R" },
              ],
            },
            { kind: "vars", label: "leaf lists", items: [{ name: "a", value: "[]" }, { name: "b", value: "[]" }] },
          ],
        },
        {
          title: "root1: 3 has children - go left",
          body:
            "At node 3 the leaf test reads its children: `left = 5`, `right = 1`. At least one exists, so 3 is **not** a leaf - nothing is appended, and the walk descends with `collect(node.left)`.",
          pseudoLine: 10,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L", state: "compare" },
                { label: "1", parent: 0, side: "R", state: "compare" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "3" },
                { name: "left", value: "5" },
                { name: "right", value: "1" },
                { name: "decision", value: "not a leaf → left", state: "active" },
              ],
            },
          ],
        },
        {
          title: "At 5: children 6 and 2 - left again",
          body:
            "Node 5 reads `left = 6` and `right = 2` - internal as well. The left child is tried first, so the walk moves to 6.",
          pseudoLine: 10,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "active" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "compare" },
                { label: "2", parent: 1, side: "R", state: "compare" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: "5" },
                { name: "left", value: "6" },
                { name: "right", value: "2" },
                { name: "decision", value: "not a leaf → left", state: "active" },
              ],
            },
          ],
        },
        {
          title: "At 6: both children are None",
          body:
            "Node 6 reads `left = None` and `right = None`. Both are missing, so the leaf test `node.left is None and node.right is None` evaluates to True - this node qualifies.",
          pseudoLine: 7,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "active" },
                { label: "2", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
              pointers: [{ name: "node", node: 3 }],
            },
            { kind: "calc", label: "leaf test", left: "left is None", op: "and", right: "right is None", result: "True" },
          ],
        },
        {
          title: "Append 6 → a = [6]",
          body:
            "Now that 6 is known to be a leaf, `out.append(6)` runs and the call returns. The list `a` holds the first leaf of root1.",
          pseudoLine: 8,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "found" },
                { label: "2", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            { kind: "array", label: "a (leaves so far)", values: [6], states: { 0: "found" } },
          ],
        },
        {
          title: "Right of 5: append 7 and 4",
          body:
            "Back at 5 the right child 2 is visited. It reads `left = 7`, `right = 4` - both leaves, appended in left-to-right order.\n\n`a` is now `[6, 7, 4]`.",
          pseudoLine: 8,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "active" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R", state: "found" },
              ],
            },
            { kind: "array", label: "a (leaves so far)", values: [6, 7, 4], states: { 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Right subtree of 3: append 9 and 8",
          body:
            "The last branch: node 1 reads `left = 9`, `right = 8` - two more leaves. root1 is finished with `a = [6, 7, 4, 9, 8]`.",
          pseudoLine: 8,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "visited" },
                { label: "2", parent: 1, side: "R", state: "visited" },
                { label: "9", parent: 2, side: "L", state: "found" },
                { label: "8", parent: 2, side: "R", state: "found" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            { kind: "array", label: "a (complete)", values: [6, 7, 4, 9, 8], states: { 3: "found", 4: "found" } },
          ],
        },
        {
          title: "root2 collects the same list",
          body:
            "The identical walk on root2: 6 and 7 under 5, then 4, then 9 and 8 under 2. Left to right the leaves are `[6, 7, 4, 9, 8]` - the same list.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R", state: "visited" },
                { label: "6", parent: 1, side: "L", state: "found" },
                { label: "7", parent: 1, side: "R", state: "found" },
                { label: "4", parent: 2, side: "L", state: "found" },
                { label: "2", parent: 2, side: "R", state: "visited" },
                { label: "9", parent: 6, side: "L", state: "found" },
                { label: "8", parent: 6, side: "R", state: "found" },
              ],
              caption: "leaves: 6, 7, 4, 9, 8",
            },
            { kind: "array", label: "b (complete)", values: [6, 7, 4, 9, 8], states: { 3: "found", 4: "found" } },
          ],
        },
        {
          title: "Compare the lists → True",
          body:
            "`[6, 7, 4, 9, 8] == [6, 7, 4, 9, 8]` is True. Both trees store all leaves before comparing - correct, but every leaf of both trees sits in memory at once.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "[6, 7, 4, 9, 8]" },
                { name: "b", value: "[6, 7, 4, 9, 8]", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "identical leaf sequences" },
          ],
        },
      ],
    },
    {
      id: "lazy-generators",
      name: "Lazy generators",
      tagline: "Yield one leaf at a time from each tree and compare the pairs as they arrive - stop at the first mismatch.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "leaves(node):",
        "    if node is None: return",
        "    if node.left is None and node.right is None:",
        "        yield node.val",
        "        return",
        "    yield from leaves(node.left)",
        "    yield from leaves(node.right)",
        "",
        "for a, b in zip_longest(leaves(root1), leaves(root2)):",
        "    if a != b: return False",
        "return True",
      ],
      code: `import itertools

def leaf_similar(root1, root2):
    def leaves(node):
        if node is None:
            return
        if node.left is None and node.right is None:
            yield node.val
            return
        yield from leaves(node.left)
        yield from leaves(node.right)
    for a, b in itertools.zip_longest(leaves(root1), leaves(root2)):
        if a != b:
            return False
    return True`,
      steps: [
        {
          title: "Yield leaves on demand",
          body:
            "Instead of building a list, `leaves(node)` is a **generator**: each `next()` resumes the walk until the next leaf and hands back one value.\n\n`zip_longest` pulls one leaf from each tree and compares them immediately - memory is only the recursion path, O(h).",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "7", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "2", parent: 2, side: "R" },
                { label: "9", parent: 6, side: "L" },
                { label: "8", parent: 6, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "kept", value: "2 leaves at a time" }, { name: "memory", value: "O(h) per tree" }] },
          ],
        },
        {
          title: "root1 yields its first leaf: 6",
          body:
            "The generator descends 3 → 5 → 6. At 6 both children are None, so it executes `yield 6` and pauses there, keeping its frames alive.\n\nThe caller receives `a = 6`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "active" },
                { label: "2", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "generator frames",
              frames: [
                { name: "leaves(6)", args: "yield 6 · paused", state: "active" },
                { name: "leaves(5)", state: "waiting" },
                { name: "leaves(3)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "a", value: "6" }] },
          ],
        },
        {
          title: "root2 yields its first leaf: 6",
          body:
            "The second generator does the same walk on root2 and pauses at its first leaf. `b = 6`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "active" },
                { label: "7", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "2", parent: 2, side: "R" },
                { label: "9", parent: 6, side: "L" },
                { label: "8", parent: 6, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "generator frames",
              frames: [
                { name: "leaves(6)", args: "yield 6 · paused", state: "active" },
                { name: "leaves(5)", state: "waiting" },
                { name: "leaves(3)", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "a", value: "6" }, { name: "b", value: "6" }] },
          ],
        },
        {
          title: "Compare 6 = 6 → keep going",
          body:
            "The loop compares the pair it just received. `6 != 6` is False, so there is no early return - both generators are resumed for the next leaf.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "6", op: "=", right: "6", result: "True", verdict: "match", verdictText: "equal → continue" },
          ],
        },
        {
          title: "Next pair: 7 = 7",
          body:
            "Both walks continue from where they paused: root1 reaches 7 under 2, root2 reaches 7 under 5. Again equal.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "active" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "7", parent: 1, side: "R", state: "active" },
                { label: "4", parent: 2, side: "L" },
                { label: "2", parent: 2, side: "R" },
                { label: "9", parent: 6, side: "L" },
                { label: "8", parent: 6, side: "R" },
              ],
            },
            { kind: "calc", left: "7", op: "=", right: "7", result: "True", verdict: "match", verdictText: "equal → continue" },
          ],
        },
        {
          title: "Remaining pairs: 4, 9, 8",
          body:
            "The rest matches too, one leaf at a time: `4 = 4`, `9 = 9`, `8 = 8`. At no point are more than two leaves in memory.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              label: "pairs compared",
              items: [
                { name: "3rd", value: "4 = 4 ✓" },
                { name: "4th", value: "9 = 9 ✓" },
                { name: "5th", value: "8 = 8 ✓" },
              ],
            },
          ],
        },
        {
          title: "Both streams end → True",
          body:
            "After the last leaf both generators are exhausted, `zip_longest` stops, and the function returns True.\n\nHad one tree had an extra leaf, `zip_longest` would fill the missing side with None and `a != b` would return False immediately - the early exit the list version cannot do.",
          pseudoLine: 11,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why this is the better shape",
            text: "It never stores more than one leaf per tree, and it can answer False after the very first mismatch instead of walking both trees to the end.",
          },
          visual: [{ kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" }],
        },
      ],
    },
    {
      id: "stack-iterators",
      name: "Stack iterators",
      tagline: "The same lazy comparison with explicit stacks - no recursion, so a deep skewed tree cannot overflow.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "stack1, stack2 = [root1], [root2]",
        "while True:",
        "    a = next_leaf(stack1)",
        "    b = next_leaf(stack2)",
        "    if a != b: return False",
        "    if a is None: return True    # both streams are empty",
        "",
        "next_leaf(stack):",
        "    while stack:",
        "        node = stack.pop()",
        "        if node is None: continue",
        "        if node.left is None and node.right is None:",
        "            return node.val",
        "        stack.append(node.right)",
        "        stack.append(node.left)",
        "    return None",
      ],
      code: `def leaf_similar(root1, root2):
    stack1, stack2 = [root1], [root2]
    while True:
        a, b = next_leaf(stack1), next_leaf(stack2)
        if a != b:
            return False
        if a is None:
            return True

def next_leaf(stack):
    while stack:
        node = stack.pop()
        if node is None:
            continue
        if node.left is None and node.right is None:
            return node.val
        stack.append(node.right)
        stack.append(node.left)
    return None`,
      steps: [
        {
          title: "Two stacks, one leaf at a time",
          body:
            "The same lazy idea without generators: each tree keeps an explicit stack of nodes, and `next_leaf` pops until it hits a leaf.\n\nPush right first, left second - so the left child pops first and leaves come out left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            { kind: "stack", label: "stack1", items: [{ value: "3", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "stack2", items: [{ value: "3", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop 3: push 1 then 5",
          body:
            "Node 3 reads `left = 5`, `right = 1` - internal. Push right 1, then left 5: the top of the stack is 5, exactly the child to visit first.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3", state: "active" },
                { label: "5", parent: 0, side: "L", state: "compare" },
                { label: "1", parent: 0, side: "R", state: "compare" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack1",
              items: [{ value: "5", state: "active" }, { value: "1" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 5: push 2 then 6",
          body:
            "5 has `left = 6`, `right = 2`. Push 2, then 6. The top is now 6.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "active" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "compare" },
                { label: "2", parent: 1, side: "R", state: "compare" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack1",
              items: [{ value: "6", state: "active" }, { value: "2" }, { value: "1" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop 6: it is a leaf → return 6",
          body:
            "6 pops and reads `left = None`, `right = None`. The leaf test is True → return 6 immediately. The stack is left as `[2, 1]`, ready to continue where it stopped.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "found" },
                { label: "2", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack1",
              items: [{ value: "2" }, { value: "1" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "a", value: "6", state: "found" }] },
          ],
        },
        {
          title: "root2 yields 6 as well",
          body:
            "The second stack does the matching walk on root2: pop 3 (push 1, 5), pop 5 (push 7, 6), pop 6 → leaf.\n\nNow compare the pair: `6 = 6`, equal.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "3", state: "visited" },
                { label: "5", parent: 0, side: "L", state: "visited" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L", state: "found" },
                { label: "7", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "2", parent: 2, side: "R" },
                { label: "9", parent: 6, side: "L" },
                { label: "8", parent: 6, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack2",
              items: [{ value: "7" }, { value: "1" }],
              topLabel: "top",
            },
            { kind: "calc", left: "6", op: "=", right: "6", result: "True", verdict: "match", verdictText: "equal → continue" },
          ],
        },
        {
          title: "Next pair: 7 = 7",
          body:
            "Continue both stacks: root1 pops 2 (push 4, 7), then 7 - a leaf. root2 pops 7 - a leaf. Both return 7.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "2", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "8", parent: 2, side: "R" },
                { label: "7", parent: 4, side: "L", state: "found" },
                { label: "4", parent: 4, side: "R" },
              ],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "3" },
                { label: "5", parent: 0, side: "L" },
                { label: "1", parent: 0, side: "R" },
                { label: "6", parent: 1, side: "L" },
                { label: "7", parent: 1, side: "R", state: "found" },
                { label: "4", parent: 2, side: "L" },
                { label: "2", parent: 2, side: "R" },
                { label: "9", parent: 6, side: "L" },
                { label: "8", parent: 6, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "stack1",
              items: [{ value: "4" }, { value: "1" }],
              topLabel: "top",
            },
            { kind: "stack", label: "stack2", items: [{ value: "1" }], topLabel: "top" },
            { kind: "calc", left: "7", op: "=", right: "7", result: "True", verdict: "match", verdictText: "equal → continue" },
          ],
        },
        {
          title: "Streams end together → True",
          body:
            "The remaining leaves 4, 9, 8 also pair up. Then both stacks are empty, `next_leaf` returns None for both, `None != None` is False, and `a is None` returns True.\n\nIf one tree ran out first, its None would be compared with the other tree's leaf and the answer would be False.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "No recursion limit",
            text: "Generators and recursion both stack one frame per level; a 10,000-node skewed tree would blow Python's recursion limit. This version keeps the stack on the heap.",
          },
          visual: [
            { kind: "stack", label: "stack1", items: [], topLabel: "empty" },
            { kind: "stack", label: "stack2", items: [], topLabel: "empty" },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
