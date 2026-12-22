import type { Lesson } from "../../lib/types";

export const flipBinaryTreeToMatchPreorder: Lesson = {
  question: 971,
  statement:
    "Given the `root` of a binary tree and `voyage`, a list of all n node values, you may flip the left and right children of any nodes. Return the values of the flipped nodes so that the tree's preorder traversal equals `voyage`, or `[-1]` if it is impossible.",
  example: {
    input: "root = [1,2,3], voyage = [1,3,2]",
    output: "[1]",
    explanation:
      "The tree's preorder is 1, 2, 3 but voyage wants 1, 3, 2 - so flip node 1 (swap 2 and 3). Preorder becomes 1, 3, 2.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Tree"],
  approaches: [
    {
      id: "recursive-index",
      name: "Recursive preorder with index",
      tagline: "Walk the tree and voyage together; whenever the next voyage value is the right child, flip and recurse right first.",
      time: "O(n)",
      space: "O(h) call stack",
      pseudocode: [
        "index = 0",
        "flips = []",
        "def dfs(node):",
        "    if node is None: return True",
        "    if node.val != voyage[index]: return False",
        "    index += 1",
        "    if node.left and node.left.val != voyage[index]:",
        "        flips.append(node.val)",
        "        return dfs(node.right) and dfs(node.left)",
        "    return dfs(node.left) and dfs(node.right)",
        "return flips if dfs(root) else [-1]",
      ],
      code: `def flip_match_voyage(root, voyage):
    index = 0
    flips = []
    def dfs(node):
        nonlocal index
        if node is None:
            return True
        if node.val != voyage[index]:
            return False
        index += 1
        if node.left and node.left.val != voyage[index]:
            flips.append(node.val)
            return dfs(node.right) and dfs(node.left)
        return dfs(node.left) and dfs(node.right)
    return flips if dfs(root) else [-1]`,
      steps: [
        {
          title: "dfs(1): compare 1 with voyage[0]",
          body:
            "The plan: walk the tree in preorder while walking `voyage` side by side. At every node, the next unconsumed voyage value must be that node - otherwise the match is already impossible.\n\nCompute the comparison: `node.val = 1` and `voyage[index] = voyage[0] = 1`. They are equal, so this node is fine and `index` moves to 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1, label: "left", tone: "accent" },
                { from: 0, to: 2, label: "right", tone: "mint" },
              ],
              caption: "index 0 = root 1 · index 1 = left child 2 · index 2 = right child 3",
            },
            {
              kind: "array",
              label: "voyage",
              values: [1, 3, 2],
              states: { 0: "compare" },
              pointers: [{ name: "index", index: 0 }],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "root matches voyage[0]" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1)", args: "index = 0", state: "active" }] },
          ],
        },
        {
          title: "Left child 2 vs voyage[1] = 3 → flip",
          body:
            "After consuming 1, the next voyage value is `voyage[1] = 3`. Preorder would visit the left child first - and the left child is 2.\n\nCompute the comparison: `2 != 3` is True. So voyage wants the right child first: node 1 must be flipped.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "active", 1: "compare", 2: "compare" },
              connectors: [
                { from: 0, to: 1, label: "left = 2", tone: "accent" },
                { from: 0, to: 2, label: "right = 3", tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "voyage",
              values: [1, 3, 2],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "index", index: 1 }],
            },
            { kind: "calc", left: "2", op: "≠", right: "3", result: "True" },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1)", args: "index = 1", state: "active" }] },
          ],
        },
        {
          title: "Record flip of 1, recurse right first",
          body:
            "`flips = [1]`, and because the children are now swapped the recursion continues with the right child first: `dfs(3)`, then `dfs(2)`.\n\nNode 1 waits at the bottom of the call stack while its children are processed.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "found", 2: "active" },
              connectors: [
                { from: 0, to: 1, label: "now second", tone: "muted" },
                { from: 0, to: 2, label: "now first", tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "voyage",
              values: [1, 3, 2],
              states: { 0: "found" },
              pointers: [{ name: "index", index: 1 }],
            },
            { kind: "stack", label: "flips", items: [{ value: "1", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "index = 1", state: "active" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(3): 3 = voyage[1] → index 2",
          body:
            "The call for node 3 begins. Compare `3` with `voyage[1] = 3` - equal, so consume it: `index` becomes 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "found", 2: "active" },
            },
            {
              kind: "array",
              label: "voyage",
              values: [1, 3, 2],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "index", index: 1 }],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match", verdictText: "node 3 is next in voyage" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "index = 1", state: "active" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "3 is a leaf → return True",
          body:
            "`node.left` and `node.right` are both `None`, so the two base-case calls return True and `True and True` is True. The frame for 3 pops.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "found", 2: "visited" },
            },
            {
              kind: "array",
              label: "voyage",
              values: [1, 3, 2],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "index", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "3.left", value: "None" },
                { name: "3.right", value: "None" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "returns True", state: "returning" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2): 2 = voyage[2] → index 3",
          body:
            "Back in the flipped order, the next call is for node 2. Compute `2 == voyage[2] = 2` - equal, so consume it: `index` becomes 3.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "found", 1: "active", 2: "visited" },
            },
            {
              kind: "array",
              label: "voyage",
              values: [1, 3, 2],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [{ name: "index", index: 2 }],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "node 2 is next in voyage" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "index = 2", state: "active" },
                { name: "dfs(1)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 is a leaf → True, then unwind",
          body:
            "Again both children are None → True. dfs(1)'s final expression was `dfs(3) and dfs(2)` = `True and True` = True, so the whole match succeeded.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "dfs(3) and dfs(2)", value: "True and True = True" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "returns True", state: "returning" },
                { name: "dfs(1)", args: "returns True", state: "returning" },
              ],
            },
          ],
        },
        {
          title: "Return flips = [1]",
          body:
            "`dfs(root)` was True, so return the flip list: `[1]`. If it had been False the answer would be `[-1]` instead.\n\nFor example `root = [1,2]`, `voyage = [2,1]`: at the root `1 != 2`, dfs returns False at once → `[-1]`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "stack", label: "flips", items: [{ value: "1", state: "found" }] },
            { kind: "answer", label: "return", value: "[1]", sub: "flip node 1 to get preorder 1, 3, 2" },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative preorder with a stack",
      tagline: "The stack replaces recursion: pop the next node, match it, then push children in the order voyage wants.",
      time: "O(n)",
      space: "O(h)",
      pseudocode: [
        "if not root: return []",
        "stack, index, flips = [root], 0, []",
        "while stack:",
        "    node = stack.pop()",
        "    if node.val != voyage[index]: return [-1]",
        "    index += 1",
        "    if node.left and node.right:",
        "        if node.left.val != voyage[index]:",
        "            flips.append(node.val)",
        "            push left, then right   # right pops first",
        "        else:",
        "            push right, then left",
        "    elif node.left: push node.left",
        "    elif node.right: push node.right",
        "return flips",
      ],
      code: `def flip_match_voyage(root, voyage):
    if root is None:
        return []
    stack, index, flips = [root], 0, []
    while stack:
        node = stack.pop()
        if node.val != voyage[index]:
            return [-1]
        index += 1
        if node.left and node.right:
            if node.left.val != voyage[index]:
                flips.append(node.val)
                stack += [node.left, node.right]
            else:
                stack += [node.right, node.left]
        elif node.left:
            stack.append(node.left)
        elif node.right:
            stack.append(node.right)
    return flips`,
      steps: [
        {
          title: "Initialize: stack = [1]",
          body:
            "The stack plays the role of the recursion: it holds nodes in the order preorder must visit them, and the top of the stack is next.\n\nStart with `stack = [1]`, `index = 0`, `flips = []`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "active" },
              connectors: [
                { from: 0, to: 1, label: "left", tone: "accent" },
                { from: 0, to: 2, label: "right", tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "voyage",
              values: [1, 3, 2],
              pointers: [{ name: "index", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top = next" },
            { kind: "vars", items: [{ name: "index", value: "0" }, { name: "flips", value: "[]" }] },
          ],
        },
        {
          title: "Pop 1: 1 = voyage[0] → index 1",
          body:
            "Pop the top node and compare it with the next voyage value: `1 == 1`. Consume it, so `index` becomes 1.\n\nNow the children's order must be decided.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "voyage",
              values: [1, 3, 2],
              states: { 0: "compare" },
              pointers: [{ name: "index", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top = next" },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "root matches voyage[0]" },
          ],
        },
        {
          title: "Left 2 ≠ voyage[1] = 3 → flip and push",
          body:
            "Compute `node.left.val = 2` against `voyage[1] = 3`: `2 != 3` is True. So record the flip and push the children so that the right one pops first: push left, then right.\n\n`stack = [2, 3]` bottom to top - 3 is on top.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "found", 1: "compare", 2: "compare" },
              connectors: [
                { from: 0, to: 1, label: "left = 2", tone: "accent" },
                { from: 0, to: 2, label: "right = 3", tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "≠", right: "3", result: "True" },
            { kind: "stack", label: "stack", items: [{ value: "3" }, { value: "2" }], topLabel: "top pops first" },
            { kind: "vars", items: [{ name: "flips", value: "[1]", state: "new" }] },
          ],
        },
        {
          title: "Pop 3: 3 = voyage[1] → index 2",
          body:
            "3 is on top, so it pops next: `3 == voyage[1] = 3` → consume, `index` becomes 2.\n\nIt is a leaf, so nothing is pushed.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "found", 2: "active" },
            },
            {
              kind: "array",
              label: "voyage",
              values: [1, 3, 2],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "index", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }], topLabel: "top = next" },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match", verdictText: "node 3 is next in voyage" },
          ],
        },
        {
          title: "No children → nothing pushed",
          body:
            "Compute the two conditions: `node.left is None` and `node.right is None`. Both are False, so neither the main branch nor the `elif`s push anything.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "found", 2: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "3.left", value: "None" },
                { name: "3.right", value: "None" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "2" }], topLabel: "top = next" },
          ],
        },
        {
          title: "Pop 2: 2 = voyage[2] → index 3",
          body:
            "2 is the last node: `2 == voyage[2] = 2` → consume, `index` becomes 3. It is a leaf too, so the stack becomes empty.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [1, 2, 3],
              states: { 0: "found", 1: "active", 2: "visited" },
            },
            {
              kind: "array",
              label: "voyage",
              values: [1, 3, 2],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [{ name: "index", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top = next" },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "node 2 is next in voyage" },
          ],
        },
        {
          title: "Stack empty → return [1]",
          body:
            "The while loop ends and `flips` is returned: `[1]`.\n\nIf any popped node had not matched, the function would return `[-1]` immediately - for `root = [1,2]`, `voyage = [2,1]`, the root 1 fails against 2.",
          pseudoLine: 15,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "voyage",
              values: [1, 3, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "stack", label: "flips", items: [{ value: "1", state: "found" }] },
            { kind: "answer", label: "return", value: "[1]", sub: "iterative preorder · O(n) time, O(h) space" },
          ],
        },
      ],
    },
  ],
};
