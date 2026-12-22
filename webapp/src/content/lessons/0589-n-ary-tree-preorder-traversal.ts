import type { Lesson } from "../../lib/types";

const TREE = [1, "null", 3, 2, 4, "null", 5, 6];
const TREE_CAPTION = "level order · 1 → children 3, 2, 4 · 3 → children 5, 6";

export const nAryTreePreorderTraversal: Lesson = {
  question: 589,
  statement:
    "Given the `root` of an n-ary tree, return the preorder traversal of its node values: visit a node first, then every child from left to right, recursively. Each node stores a value and a list of children; an empty tree returns `[]`.",
  example: {
    input: "root = [1, null, 3, 2, 4, null, 5, 6]",
    output: "[1, 3, 5, 6, 2, 4]",
    explanation:
      "In level order, 1's children are 3, 2, 4 and 3's children are 5, 6. Preorder visits 1, then the whole subtree of 3 (3, 5, 6), then 2, then 4.",
  },
  tags: ["Tree", "Depth-First Search", "Stack", "Recursion"],
  approaches: [
    {
      id: "concat-recursion",
      name: "Recursion + list concat",
      tagline: "The literal definition: visit the node, then merge each child's returned list with +.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "def preorder(root):",
        "    if not root: return []",
        "    result = [root.val]",
        "    for child in root.children:",
        "        result = result + preorder(child)",
        "    return result",
      ],
      code: `def preorder(root):
    if not root:
        return []
    result = [root.val]
    for child in root.children:
        result = result + preorder(child)
    return result`,
      steps: [
        {
          title: "Preorder starts at the root",
          body:
            "Preorder means **node first, then children left to right**. This first approach follows the definition literally: each call builds the list for its own subtree and merges the children's lists with `+`.\n\nThe tree is LeetCode's level-order form `[1, null, 3, 2, 4, null, 5, 6]`: `1` has children `3, 2, 4`, and `3` has children `5, 6`.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "active" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "preorder(1)", args: "children = [3, 2, 4]", state: "active" }],
            },
          ],
        },
        {
          title: "Seed the list with the node",
          body:
            "Line 4 puts the node itself first: `result = [1]`. That is the “pre” in preorder - nothing from a child can come before it.\n\nOnly now does the loop start merging child results.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "preorder(1)", args: "result = [1]", state: "active" }],
            },
            { kind: "array", label: "result inside preorder(1)", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Child 3: recurse before merging",
          body:
            "The loop takes the first child, `3`, and calls `preorder(3)`. The parent frame pauses with its half-built list until that call returns.\n\nNothing is merged yet - the child must produce its own list first.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 2: "active" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "preorder(3)", args: "children = [5, 6]", state: "active" },
                { name: "preorder(1)", args: "result = [1] · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside 3: [3] + [5]",
          body:
            "`preorder(3)` seeds `[3]` and reaches its first child, `5`. Since 5 is a leaf, `preorder(5)` returns `[5]` immediately.\n\nNow the merge runs: `[3] + [5] = [3, 5]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 2: "active", 6: "found" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "preorder(3)", args: "result = [3, 5]", state: "active" },
                { name: "preorder(1)", args: "result = [1] · waiting", state: "waiting" },
              ],
            },
            { kind: "calc", label: "merge child 5", left: "[3]", op: "+", right: "[5]", result: "[3, 5]" },
          ],
        },
        {
          title: "Child 6: [3, 5] + [6]",
          body:
            "The second child of 3 is the leaf 6, which returns `[6]`.\n\n`[3, 5] + [6] = [3, 5, 6]`, and `preorder(3)` hands that whole list back to the root.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 2: "found", 6: "found", 7: "found" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "preorder(3)", args: "returns [3, 5, 6]", state: "returning" },
                { name: "preorder(1)", args: "result = [1] · waiting", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "[3, 5]",
              op: "+",
              right: "[6]",
              result: "[3, 5, 6]",
              verdict: "match",
              verdictText: "3's subtree is complete",
            },
          ],
        },
        {
          title: "Back at 1: [1] + [3, 5, 6]",
          body:
            "The returned list is merged into the root's accumulator: `[1] + [3, 5, 6] = [1, 3, 5, 6]`.\n\nNotice that `+` built a brand-new list and copied all four values into it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "preorder(1)", args: "result = [1, 3, 5, 6]", state: "active" }],
            },
            { kind: "calc", left: "[1]", op: "+", right: "[3, 5, 6]", result: "[1, 3, 5, 6]" },
            {
              kind: "array",
              label: "result inside preorder(1)",
              values: [1, 3, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Child 2: append its list",
          body:
            "The loop continues with child `2`, a leaf, so `preorder(2)` returns `[2]`.\n\n`[1, 3, 5, 6] + [2] = [1, 3, 5, 6, 2]` - another full copy of the left side.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 2: "found", 3: "found", 6: "found", 7: "found" },
              caption: TREE_CAPTION,
            },
            { kind: "calc", left: "[1, 3, 5, 6]", op: "+", right: "[2]", result: "[1, 3, 5, 6, 2]" },
          ],
        },
        {
          title: "Child 4 finishes the traversal",
          body:
            "Last child: `[1, 3, 5, 6, 2] + [4] = [1, 3, 5, 6, 2, 4]`, then the root returns the list.\n\nThe order is correct, but every merge copied the entire accumulated list. On a tree that is one long chain that is 1 + 2 + … + n copies - quadratic work just to concatenate.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The copying cost",
            text: "result + child copies both lists into a new one. The next approach appends into one shared list instead.",
          },
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 2: "found", 3: "found", 4: "found", 6: "found", 7: "found" },
              caption: TREE_CAPTION,
            },
            {
              kind: "calc",
              left: "[1, 3, 5, 6, 2]",
              op: "+",
              right: "[4]",
              result: "[1, 3, 5, 6, 2, 4]",
              verdict: "match",
              verdictText: "root returns",
            },
            { kind: "answer", label: "return", value: "[1, 3, 5, 6, 2, 4]", sub: "preorder · O(n²) worst case" },
          ],
        },
      ],
    },
    {
      id: "dfs-accumulator",
      name: "Recursive DFS",
      tagline: "One shared result list: append the node, then recurse into each child.",
      time: "O(n)",
      space: "O(h) call stack",
      pseudocode: [
        "result = []",
        "def dfs(node):",
        "    if not node: return",
        "    result.append(node.val)",
        "    for child in node.children:",
        "        dfs(child)",
        "if root: dfs(root)",
        "return result",
      ],
      code: `def preorder(root):
    result = []

    def dfs(node):
        if not node:
            return
        result.append(node.val)
        for child in node.children:
            dfs(child)

    if root:
        dfs(root)
    return result`,
      steps: [
        {
          title: "One shared list, no merging",
          body:
            "The concatenation approach copied lists at every return. Instead, let every call append into **one** `result` list - appending is O(1), copying is not.\n\n`dfs(node)` is responsible for the whole subtree of `node`, in preorder.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "active" },
              caption: TREE_CAPTION,
            },
            { kind: "vars", label: "shared list", items: [{ name: "result", value: "[]" }] },
            { kind: "vars", items: [{ name: "rule", value: "node, then each child's subtree" }] },
          ],
        },
        {
          title: "dfs(1) appends 1",
          body:
            "`dfs(1)` runs: 1 is not `None`, so append its value → `result = [1]`.\n\nThen the loop over its children begins, starting with 3.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1)", args: "children = [3, 2, 4]", state: "active" }],
            },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "First child → dfs(3)",
          body:
            "Line 9 calls `dfs(3)`. A new frame sits on top while `dfs(1)` waits exactly where it stopped - its remaining children `2, 4` are not forgotten.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 2: "active" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "children = [5, 6]", state: "active" },
                { name: "dfs(1)", args: "next child: 2", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "dfs(3) appends 3",
          body:
            "Same recipe one level down: append the node itself before its children.\n\n`result = [1, 3]` - 3 lands right after 1, before any of 3's children.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 2: "found" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: "children = [5, 6]", state: "active" },
                { name: "dfs(1)", args: "next child: 2", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [1, 3], states: { 1: "found" } },
          ],
        },
        {
          title: "Child 5: push dfs(5)",
          body:
            "The first child of 3 is 5. Calling `dfs(5)` stacks a third frame.\n\nThis stack of pending frames **is** the traversal order - nothing else decides what comes next.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 2: "visited", 6: "active" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "children = []", state: "active" },
                { name: "dfs(3)", args: "next child: 6", state: "waiting" },
                { name: "dfs(1)", args: "next child: 2", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [1, 3], states: { 1: "found" } },
          ],
        },
        {
          title: "5 appends and pops",
          body:
            "`dfs(5)` appends 5 → `result = [1, 3, 5]`. Its child list is empty, so the loop does nothing and the frame returns on its own.\n\nThe top of the stack is `dfs(3)` again, which continues with child 6.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(5)", args: "appended 5 · returns", state: "returning" },
                { name: "dfs(3)", args: "next child: 6", state: "waiting" },
                { name: "dfs(1)", args: "next child: 2", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [1, 3, 5], states: { 2: "found" } },
          ],
        },
        {
          title: "Child 6 → [1, 3, 5, 6]; 3 pops",
          body:
            "`dfs(6)` appends 6 and returns, and with no children left `dfs(3)` returns too: `result = [1, 3, 5, 6]`.\n\nBack at the bottom, `dfs(1)` resumes its loop at child 2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 2: "found", 3: "active", 6: "found", 7: "found" },
              caption: TREE_CAPTION,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", args: "appended 6 · returns", state: "returning" },
                { name: "dfs(3)", args: "no children left · returns", state: "returning" },
                { name: "dfs(1)", args: "next child: 2", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [1, 3, 5, 6], states: { 2: "found", 3: "found" } },
          ],
        },
        {
          title: "dfs(2) appends 2",
          body:
            "Child 2 is a leaf: append 2, no children, pop. `result = [1, 3, 5, 6, 2]`.\n\nOnly child 4 of the root is left.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: "appended 2 · returns", state: "returning" },
                { name: "dfs(1)", args: "next child: 4", state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: [1, 3, 5, 6, 2], states: { 4: "found" } },
          ],
        },
        {
          title: "dfs(4) appends 4 → done",
          body:
            "The last child appends 4: `result = [1, 3, 5, 6, 2, 4]`. Every frame has popped and the root returns the shared list.\n\nEach node was appended once, so this is O(n) - the recursion itself only costs the tree height `h` of stack space.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [1, 3, 5, 6, 2, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 5, 6, 2, 4]", sub: "O(n) time · O(h) stack" },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack",
      tagline: "Replace the call stack with a list: pop a node, record it, push its children reversed.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if root is None: return []",
        "result, stack = [], [root]",
        "while stack:",
        "    node = stack.pop()",
        "    result.append(node.val)",
        "    stack.extend(reversed(node.children))",
        "return result",
      ],
      code: `def preorder(root):
    if not root:
        return []
    result, stack = [], [root]
    while stack:
        node = stack.pop()
        result.append(node.val)
        stack.extend(reversed(node.children))
    return result`,
      steps: [
        {
          title: "Start with the root on the stack",
          body:
            "The recursion's call stack can be replaced by an ordinary list. `stack` holds nodes whose subtree is still pending; `result` collects the answers.\n\nInitially the stack is just `[1]` and the result is empty.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "active" },
              caption: TREE_CAPTION,
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Pop 1",
          body:
            "`pop()` removes the **last** element - the top of the stack. Here that is 1, so `node = 1` and the stack becomes empty.\n\nEverything else in this approach acts on that popped node.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            { kind: "vars", items: [{ name: "node", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Record 1",
          body:
            "The popped node is finished the moment it is recorded: `result = [1]`. In preorder we record **before** looking at children.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found" },
              caption: TREE_CAPTION,
            },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Reverse the children: [4, 2, 3]",
          body:
            "The children of 1 are `[3, 2, 4]`. To visit 3 first with a LIFO stack, 3 must be pushed **last** - so push them in reverse order: `[4, 2, 3]`.\n\nCompute the reversed list before touching the stack.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 2: "compare", 3: "compare", 4: "compare" },
              caption: TREE_CAPTION,
            },
            {
              kind: "vars",
              items: [
                { name: "children", value: "[3, 2, 4]" },
                { name: "reversed(children)", value: "[4, 2, 3]", state: "active" },
              ],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
          ],
        },
        {
          title: "Push them - 3 ends on top",
          body:
            "Push 4, then 2, then 3. The stack now reads `[4, 2, 3]` bottom to top, so the next pop returns 3 - the first child, exactly as in preorder.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "result", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Pop 3 and record it",
          body:
            "The next pop returns 3, and it is appended immediately: `result = [1, 3]`.\n\nIts children `[5, 6]` will be pushed reversed as `[6, 5]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "visited", 2: "active" },
              caption: TREE_CAPTION,
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "2" }], topLabel: "top" },
            { kind: "array", label: "result", values: [1, 3], states: { 1: "found" } },
          ],
        },
        {
          title: "Push 6 then 5",
          body:
            "Reversed children of 3 are `[6, 5]`, so push 6 first and 5 second. Stack: `[4, 2, 6, 5]`.\n\nThe 3-subtree is now fully scheduled before 2 and 4 - that is what the stack order guarantees.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 2: "visited", 6: "compare", 7: "compare" },
              caption: TREE_CAPTION,
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "4" }, { value: "2" }, { value: "6" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "result", values: [1, 3] },
          ],
        },
        {
          title: "Pop 5, record it",
          body:
            "5 is a leaf: pop, append → `result = [1, 3, 5]`, nothing pushed. Stack: `[4, 2, 6]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 6: "found", 7: "active" },
              caption: TREE_CAPTION,
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "2" }, { value: "6" }], topLabel: "top" },
            { kind: "array", label: "result", values: [1, 3, 5], states: { 2: "found" } },
          ],
        },
        {
          title: "Pop 6, record it",
          body:
            "Same for 6: `result = [1, 3, 5, 6]`, stack `[4, 2]`.\n\nBoth children of 3 are done, and the remaining stack entries are exactly the root's other children.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "4" }, { value: "2" }], topLabel: "top" },
            { kind: "array", label: "result", values: [1, 3, 5, 6], states: { 2: "found", 3: "found" } },
          ],
        },
        {
          title: "Pop 2, record it",
          body:
            "2 has no children: `result = [1, 3, 5, 6, 2]`, stack `[4]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "top" },
            { kind: "array", label: "result", values: [1, 3, 5, 6, 2], states: { 4: "found" } },
          ],
        },
        {
          title: "Pop 4, stack empty → return",
          body:
            "The last node gives `result = [1, 3, 5, 6, 2, 4]`. The stack is empty, so the `while` loop ends and the result is returned.\n\nEach node is pushed and popped once: O(n) time, and the stack holds at most O(n) nodes.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: TREE,
              states: { 0: "found", 2: "found", 3: "found", 4: "found", 6: "found", 7: "found" },
              caption: TREE_CAPTION,
            },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
            {
              kind: "array",
              label: "result",
              values: [1, 3, 5, 6, 2, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 3, 5, 6, 2, 4]", sub: "O(n) time · O(n) stack" },
          ],
        },
      ],
    },
  ],
};
