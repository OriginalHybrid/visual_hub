import type { Lesson } from "../../lib/types";

export const symmetricTree: Lesson = {
  question: 101,
  statement:
    "Given the root of a binary tree, return `true` if it is symmetric around its center - the left subtree is a mirror image of the right subtree - and `false` otherwise.",
  example: {
    input: "root = [1,2,2,3,4,4,3]",
    output: "true",
    explanation: "The root's two subtrees mirror each other: 3 pairs with 3 and 4 pairs with 4 on the last level.",
  },
  tags: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "level-palindrome",
      name: "Level palindrome check",
      tagline: "Read every level left to right, including empty slots, and check it reads the same backwards.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "level = [root]",
        "while level:",
        "    values = values of level, None for missing nodes",
        "    if values != reversed(values): return False",
        "    nxt = children of every real node, left then right",
        "    if no real node in nxt: break",
        "    level = nxt",
        "return True",
      ],
      code: `def is_symmetric(root):
    level = [root]
    while level:
        values = [node.val if node else None for node in level]
        if values != values[::-1]:
            return False
        nxt = []
        for node in level:
            if node:
                nxt += [node.left, node.right]
        if not any(nxt):
            break
        level = nxt
    return True`,
      steps: [
        {
          title: "Start with the root level",
          body:
            "Symmetry is a statement about each level: the values at mirrored positions must be equal - and a missing child counts as a value too.\n\nSo process the tree level by level, starting with just the root.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
              caption: "one level at a time, left to right",
            },
            { kind: "vars", items: [{ name: "level", value: "[1]" }] },
          ],
        },
        {
          title: "Level 0 values: [1] → palindrome",
          body:
            "Extract the values of this level: `[1]`. Compare with its reverse `[1]` - equal, so the center node is trivially symmetric.\n\nOnly when a level is not a palindrome can we stop.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "level 0", left: "[1]", op: "==", right: "[1]", result: "True", verdict: "match", verdictText: "palindrome" },
          ],
        },
        {
          title: "Collect level 1: [2, 2]",
          body:
            "For every real node in this level, append its left then right child. The root contributes 2 and 2.\n\nMissing children are appended as None - they keep the positions aligned.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: "[2, 2]", state: "new" }] },
          ],
        },
        {
          title: "Level 1: [2, 2] → palindrome",
          body:
            "Values `[2, 2]`, reversed `[2, 2]` - equal. The two sides of the tree still match.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", label: "level 1", left: "[2, 2]", op: "==", right: "[2, 2]", result: "True", verdict: "match", verdictText: "palindrome" },
          ],
        },
        {
          title: "Collect level 2: [3, 4, 4, 3]",
          body:
            "Each of the two 2's contributes both children: 3, 4 from the left one and 4, 3 from the right one.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "visited" },
                { label: "3", parent: 1, side: "L", state: "active" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "4", parent: 2, side: "L", state: "active" },
                { label: "3", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: "[3, 4, 4, 3]", state: "new" }] },
          ],
        },
        {
          title: "Level 2: [3, 4, 4, 3] → palindrome",
          body:
            "Reversed: `[3, 4, 4, 3]` - the same list. The outermost 3's mirror each other, and so do the inner 4's.\n\nWith root = `[1, 2, 2, null, 3, null, 3]` this level would be `[null, 3, null, 3]`, whose reverse starts with 3 - that is where that tree fails.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why nulls must be included",
            text: "Without None slots, [2, 3] and [3, 2] would look like the same multiset. With slots, position is preserved and mirroring is exact.",
          },
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L", state: "active" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "4", parent: 2, side: "L", state: "active" },
                { label: "3", parent: 2, side: "R", state: "active" },
              ],
            },
            { kind: "calc", label: "level 2", left: "[3, 4, 4, 3]", op: "==", right: "[3, 4, 4, 3]", result: "True", verdict: "match", verdictText: "palindrome" },
          ],
        },
        {
          title: "Leaves add only None slots → break",
          body:
            "The four leaves are real nodes, so they append eight None children. The next level is all None - its values are a palindrome, but no real node can add children, so `any(nxt)` is False and the loop breaks.\n\nWithout that break, the all-None level would repeat forever.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "next level",
              values: ["None", "None", "None", "None", "None", "None", "None", "None"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
              caption: "no real nodes left",
            },
            { kind: "vars", items: [{ name: "any(nxt)", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Every level was a palindrome → True",
          body:
            "No level ever failed the check, so the tree is a mirror of itself. Return True.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L", state: "found" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "4", parent: 2, side: "L", state: "found" },
                { label: "3", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "every level is a palindrome" },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack of mirror pairs",
      tagline: "Push pairs that must mirror each other: the outside children together, the inside children together.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if root is None: return True",
        "stack = [(root.left, root.right)]",
        "while stack:",
        "    a, b = stack.pop()",
        "    if a is None and b is None: continue",
        "    if a is None or b is None or a.val != b.val: return False",
        "    push (a.left, b.right)",
        "    push (a.right, b.left)",
        "return True",
      ],
      code: `def is_symmetric(root):
    if root is None:
        return True
    stack = [(root.left, root.right)]
    while stack:
        a, b = stack.pop()
        if a is None and b is None:
            continue
        if a is None or b is None or a.val != b.val:
            return False
        stack.append((a.left, b.right))
        stack.append((a.right, b.left))
    return True`,
      steps: [
        {
          title: "Start with the outer pair (2, 2)",
          body:
            "Mirroring means: the left child of one side must equal the **right** child of the other side. So the stack stores pairs that are supposed to match, starting with the root's two children.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
              pointers: [
                { name: "a", node: 1 },
                { name: "b", node: 2 },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "(2, 2)", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Pop the pair: a = 2, b = 2",
          body: "The newest pair comes off the stack and is unpacked into `a` and `b`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2", state: "active" },
                { name: "b", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Both-None check: False and False",
          body:
            "If both sides are missing, the pair is fine and can be skipped. Here both nodes exist: `False and False` = False, so no continue.",
          pseudoLine: 5,
          codeLine: 7,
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
          title: "Values: 2 == 2",
          body:
            "The pair matches. Now push the children **in mirrored order** - that is the whole difference from comparing two trees side by side.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "mirror values agree" },
          ],
        },
        {
          title: "Push (a.left, b.right) = (3, 3)",
          body:
            "The outside children: a's left child 3 must mirror b's right child 3. They are pushed as one pair.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "visited" },
                { label: "3", parent: 1, side: "L", state: "active" },
                { label: "4", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R", state: "active" },
              ],
              pointers: [
                { name: "a.left", node: 3 },
                { name: "b.right", node: 6 },
              ],
              caption: "pair: (3, 3)",
            },
            { kind: "stack", label: "stack", items: [{ value: "(3, 3)", state: "active" }] },
          ],
        },
        {
          title: "Push (a.right, b.left) = (4, 4)",
          body:
            "The inside children: a's right child 4 must mirror b's left child 4. This pair goes on top, so it will be checked first.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L", state: "visited" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "4", parent: 2, side: "L", state: "active" },
                { label: "3", parent: 2, side: "R", state: "visited" },
              ],
              pointers: [
                { name: "a.right", node: 4 },
                { name: "b.left", node: 5 },
              ],
              caption: "pair: (4, 4)",
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(4, 4)", state: "active" },
                { value: "(3, 3)" },
              ],
            },
          ],
        },
        {
          title: "Pop (4, 4)",
          body: "The inner pair is checked next: `a = 4`, `b = 4`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(3, 3)" }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "4", state: "active" },
                { name: "b", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Values: 4 == 4",
          body: "The inner pair agrees too, so the two 4's may hand their children over to the next check.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "4", parent: 2, side: "L", state: "found" },
                { label: "3", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "mirror values agree" },
          ],
        },
        {
          title: "Push (None, None) twice",
          body:
            "The 4's children are pushed: `(None, None)` from the outside and `(None, None)` from the inside.\n\nBoth are pushed even though they are empty - the pop step will skip them.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "stack after pushes",
              items: [
                { value: "(None, None)", state: "active" },
                { value: "(None, None)", state: "active" },
                { value: "(3, 3)" },
              ],
            },
          ],
        },
        {
          title: "Pop (None, None) → continue",
          body:
            "Both sides missing: `True and True` = True, so this pair is skipped with `continue` - there is nothing to compare and nothing to push.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "a is None and b is None",
              left: "True",
              op: "and",
              right: "True",
              result: "True",
              verdictText: "continue",
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(None, None)" },
                { value: "(3, 3)" },
              ],
            },
          ],
        },
        {
          title: "Remaining pairs match → True",
          body:
            "The second `(None, None)` is skipped the same way. Then `(3, 3)` pops, its values match, and its four children are all None pairs - also skipped.\n\nThe stack empties, so every mirrored pair agreed: return True.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [],
              topLabel: "empty",
            },
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L", state: "found" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "4", parent: 2, side: "L", state: "found" },
                { label: "3", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "all mirror pairs matched" },
          ],
        },
      ],
    },
    {
      id: "recursive-mirror",
      name: "Recursive mirror",
      tagline: "mirror(a, b) checks two nodes and recurses crossed: a.left with b.right, a.right with b.left.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "def mirror(a, b):",
        "    if a is None and b is None: return True",
        "    if a is None or b is None or a.val != b.val: return False",
        "    return mirror(a.left, b.right) and mirror(a.right, b.left)",
        "if root is None: return True",
        "return mirror(root.left, root.right)",
      ],
      code: `def is_symmetric(root):
    def mirror(a, b):
        if a is None and b is None:
            return True
        if a is None or b is None or a.val != b.val:
            return False
        return mirror(a.left, b.right) and mirror(a.right, b.left)
    if root is None:
        return True
    return mirror(root.left, root.right)`,
      steps: [
        {
          title: "mirror(2, 2) starts the check",
          body:
            "The recursive version asks one question: do nodes `a` and `b` mirror each other? A single root is symmetric exactly when its two children mirror.\n\nRoot is not None, so call `mirror(root.left, root.right)`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "active" },
                { label: "2", parent: 0, side: "R", state: "active" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "mirror(2, 2)", state: "active" }],
            },
          ],
        },
        {
          title: "Both-None check: False and False",
          body:
            "First base case: are both nodes missing? No - both exist, so the call continues.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "a is None and b is None",
              left: "False",
              op: "and",
              right: "False",
              result: "False",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "mirror(2, 2)", state: "active" }],
            },
          ],
        },
        {
          title: "Values: 2 == 2",
          body: "Second base case: values must be equal. `2 == 2` - so this pair is a valid mirror so far.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "mirror values agree" },
          ],
        },
        {
          title: "First half: mirror(3, 3)",
          body:
            "Now the crossed recursion. `a.left` must mirror `b.right`: `mirror(3, 3)`. The parent frame waits for its result.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "2", parent: 0, side: "R", state: "visited" },
                { label: "3", parent: 1, side: "L", state: "active" },
                { label: "4", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R", state: "active" },
              ],
              pointers: [
                { name: "a.left", node: 3 },
                { name: "b.right", node: 6 },
              ],
              caption: "mirror: (3, 3)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "mirror(3, 3)", state: "active" },
                { name: "mirror(2, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (3, 3): both exist",
          body: "Both are real nodes, so the both-None check is False again.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "a is None and b is None",
              left: "False",
              op: "and",
              right: "False",
              result: "False",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "mirror(3, 3)", state: "active" },
                { name: "mirror(2, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Values: 3 == 3",
          body: "The values agree, so recurse deeper - again crossed.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L", state: "found" },
                { label: "4", parent: 1, side: "R" },
                { label: "4", parent: 2, side: "L" },
                { label: "3", parent: 2, side: "R", state: "found" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match" },
          ],
        },
        {
          title: "First half: mirror(None, None)",
          body:
            "3 has no children, so the call is `mirror(None, None)`. Both arguments are empty - the base case is about to fire.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "mirror(None, None)", state: "active" },
                { name: "mirror(3, 3)", state: "waiting" },
                { name: "mirror(2, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Both None → True",
          body: "`True and True` = True: two empty subtrees are trivially mirrors, so `mirror(None, None)` returns True right away.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "a is None and b is None",
              left: "True",
              op: "and",
              right: "True",
              result: "True",
              verdict: "match",
              verdictText: "return True",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "mirror(None, None)", args: "returns True", state: "returning" },
                { name: "mirror(3, 3)", state: "waiting" },
                { name: "mirror(2, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Second half also True → (3, 3) returns True",
          body:
            "The second half `mirror(a.right, b.left)` is also `mirror(None, None)` → True. So `True and True` = True and the `(3, 3)` frame returns True to `(2, 2)`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "mirror(None, None) and mirror(None, None)",
              left: "True",
              op: "and",
              right: "True",
              result: "True",
              verdict: "match",
              verdictText: "3, 3 mirrors",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "mirror(3, 3)", args: "returns True", state: "returning" },
                { name: "mirror(2, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at (2, 2): mirror(4, 4)",
          body:
            "The first half of `(2, 2)` returned True, so the `and` evaluates the second half: `mirror(a.right, b.left)` = `mirror(4, 4)`. It is the same story - the inner pair mirrors too.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1" },
                { label: "2", parent: 0, side: "L" },
                { label: "2", parent: 0, side: "R" },
                { label: "3", parent: 1, side: "L", state: "visited" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "4", parent: 2, side: "L", state: "active" },
                { label: "3", parent: 2, side: "R", state: "visited" },
              ],
              pointers: [
                { name: "a.right", node: 4 },
                { name: "b.left", node: 5 },
              ],
              caption: "mirror: (4, 4)",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "mirror(4, 4)", state: "active" },
                { name: "mirror(2, 2)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "True and True → return True",
          body:
            "`mirror(4, 4)` hits the same None children and returns True. So `(2, 2)` returns `True and True` = True, and the root call on line 10 passes that straight out.\n\nEach node is visited once: O(n) time, O(h) stack.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "the tree",
              nodes: [
                { label: "1", state: "found" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "2", parent: 0, side: "R", state: "found" },
                { label: "3", parent: 1, side: "L", state: "found" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "4", parent: 2, side: "L", state: "found" },
                { label: "3", parent: 2, side: "R", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "mirror(3, 3) and mirror(4, 4)",
              left: "True",
              op: "and",
              right: "True",
              result: "True",
              verdict: "match",
              verdictText: "the tree is symmetric",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
