import type { Lesson } from "../../lib/types";

export const allElementsInTwoBSTs: Lesson = {
  question: 1305,
  statement:
    "Given the roots `root1` and `root2` of two binary search trees, return a sorted list of all the values in both trees.",
  example: {
    input: "root1 = [2, 1, 4], root2 = [1, 0, 3]",
    output: "[0, 1, 1, 2, 3, 4]",
    explanation:
      "All six values - 2, 1, 4, 1, 0, 3 - arranged in ascending order. Duplicates are kept.",
  },
  tags: ["Tree", "Depth-First Search", "Binary Search Tree", "Sorting"],
  approaches: [
    {
      id: "collect-sort",
      name: "Collect + sort",
      tagline: "Ignore the BST order: walk both trees into one list, then sort it.",
      time: "O((m + n) log(m + n))",
      space: "O(m + n)",
      pseudocode: [
        "values = []",
        "collect(root1); collect(root2)     # any traversal order",
        "values.sort()",
        "return values",
      ],
      code: `def get_all_elements(root1, root2):
    values = []

    def collect(node):
        if node is None:
            return
        values.append(node.val)
        collect(node.left)
        collect(node.right)

    collect(root1)
    collect(root2)
    values.sort()
    return values`,
      steps: [
        {
          title: "Two BSTs, one empty bag",
          body:
            "The easy plan throws away the BST structure: gather every value from both trees into one list, then sort it.\n\nThe input lists each tree in LeetCode level order - `[2, 1, 4]` is root 2 with left child 1 and right child 4; `[1, 0, 3]` is root 1 with children 0 and 3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "2" },
                { label: "1", parent: 0, side: "L" },
                { label: "4", parent: 0, side: "R" },
              ],
              caption: "root 2 · left child 1 · right child 4",
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
              ],
              caption: "root 1 · left child 0 · right child 3",
            },
            { kind: "vars", items: [{ name: "values", value: "[]" }] },
          ],
        },
        {
          title: "collect(2): append 2",
          body:
            "`collect` records a node, then recurses into both children. Entering `collect(2)`, node 2 is not None, so append it: `values = [2]`.\n\nThen the walk goes left, to 1.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "collect", args: "node=2", state: "active" }],
            },
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "2", state: "active" },
                { label: "1", parent: 0, side: "L" },
                { label: "4", parent: 0, side: "R" },
              ],
            },
            { kind: "array", label: "values", values: [2], states: { 0: "found" } },
          ],
        },
        {
          title: "2.left = 1 → append 1",
          body:
            "From 2, the left call receives node 1. Append it → `values = [2, 1]`.\n\nNode 1 is a leaf, so both of its child calls hit `node is None` and return immediately.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=1", state: "active" },
                { name: "collect", args: "node=2", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "2", state: "visited" },
                { label: "1", parent: 0, side: "L", state: "active" },
                { label: "4", parent: 0, side: "R" },
              ],
            },
            { kind: "array", label: "values", values: [2, 1], states: { 1: "found" } },
          ],
        },
        {
          title: "2.right = 4 → append 4",
          body:
            "Back in `collect(2)`, the right call receives node 4 and appends it → `values = [2, 1, 4]`.\n\n`root1` is now fully drained - note the order is preorder, not sorted.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=4", state: "active" },
                { name: "collect", args: "node=2", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "2", state: "visited" },
                { label: "1", parent: 0, side: "L", state: "visited" },
                { label: "4", parent: 0, side: "R", state: "active" },
              ],
            },
            { kind: "array", label: "values", values: [2, 1, 4], states: { 2: "found" } },
          ],
        },
        {
          title: "collect(root2): append 1",
          body:
            "Now the second tree. Its root 1 is appended → `values = [2, 1, 4, 1]`, and the walk descends left into 0.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "collect", args: "node=1", state: "active" }],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "1", state: "active" },
                { label: "0", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            { kind: "array", label: "values", values: [2, 1, 4, 1], states: { 3: "found" } },
          ],
        },
        {
          title: "0 is a leaf → append 0",
          body:
            "Node 0 has no children, so it is appended and both of its calls return: `values = [2, 1, 4, 1, 0]`.\n\nControl goes back to `collect(1)`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=0", state: "active" },
                { name: "collect", args: "node=1", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "1", state: "visited" },
                { label: "0", parent: 0, side: "L", state: "active" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            { kind: "array", label: "values", values: [2, 1, 4, 1, 0], states: { 4: "found" } },
          ],
        },
        {
          title: "1.right = 3 → append 3",
          body:
            "The last node: 3 is appended → `values = [2, 1, 4, 1, 0, 3]`. Six values collected, in visit order.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "collect", args: "node=3", state: "active" },
                { name: "collect", args: "node=1", state: "waiting" },
              ],
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "1", state: "visited" },
                { label: "0", parent: 0, side: "L", state: "visited" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
            },
            { kind: "array", label: "values", values: [2, 1, 4, 1, 0, 3], states: { 5: "found" } },
          ],
        },
        {
          title: "Sort the bag",
          body:
            "`values.sort()` puts the six numbers in order: `[0, 1, 1, 2, 3, 4]`.\n\nThis is where the BST order we ignored gets rediscovered by brute force - that sort is what costs O((m+n) log(m+n)).",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "before",
              values: [2, 1, 4, 1, 0, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "array",
              label: "after",
              values: [0, 1, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Return the sorted list",
          body:
            "Return `[0, 1, 1, 2, 3, 4]`. Correct, but the two trees were already sorted - the next approaches exploit that instead of sorting.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [0, 1, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 1, 2, 3, 4]",
              sub: "O((m + n) log(m + n)) time",
            },
          ],
        },
      ],
    },
    {
      id: "inorder-merge",
      name: "Inorder merge",
      tagline: "Inorder each BST into a sorted list, then merge the two lists like merge sort.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "left = inorder(root1)          # sorted",
        "right = inorder(root2)         # sorted",
        "merged, i, j = [], 0, 0",
        "while i < len(left) and j < len(right):",
        "    compare left[i] with right[j]",
        "    append the smaller one, advance its pointer",
        "return merged + left[i:] + right[j:]",
      ],
      code: `def get_all_elements(root1, root2):
    def inorder(node):
        if node is None:
            return []
        return inorder(node.left) + [node.val] + inorder(node.right)

    left, right = inorder(root1), inorder(root2)
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    return merged + left[i:] + right[j:]`,
      steps: [
        {
          title: "Inorder(root1) → [1, 2, 4]",
          body:
            "An inorder walk - left, node, right - of a BST visits its values in sorted order; that is the defining property of a BST.\n\nFor `root1`: the left subtree gives `[1]`, then 2, then the right subtree gives `[4]` → `left = [1, 2, 4]`, already sorted.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "2", state: "active" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "4", parent: 0, side: "R", state: "found" },
              ],
              caption: "inorder: 1 (left) → 2 (node) → 4 (right)",
            },
            { kind: "array", label: "left", values: [1, 2, 4], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Inorder(root2) → [0, 1, 3]",
          body:
            "Same walk on the second tree: left child 0, then root 1, then right child 3 → `right = [0, 1, 3]`.\n\nNow we have exactly the setup of merge sort: two sorted lists.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "1", state: "active" },
                { label: "0", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "found" },
              ],
              caption: "inorder: 0 (left) → 1 (node) → 3 (right)",
            },
            { kind: "array", label: "right", values: [0, 1, 3], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Pointers at the heads",
          body:
            "`i` walks `left`, `j` walks `right`, and `merged` collects the output. Both pointers start at index 0, where the smallest remaining value of each list sits.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [1, 2, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "right",
              values: [0, 1, 3],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "array", label: "merged", values: [] },
          ],
        },
        {
          title: "Compare 1 vs 0",
          body:
            "Compute the comparison first: `left[i] = 1` and `right[j] = 0`, so `1 <= 0` → **False**.\n\nThe right list holds the smaller head this round.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [1, 2, 4],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "right",
              values: [0, 1, 3],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "<=", right: "0", result: "False" },
          ],
        },
        {
          title: "Take 0, j → 1",
          body:
            "False sends us to the `else` branch: append `right[j] = 0` → `merged = [0]`, then advance `j` to 1.\n\n`right[0]` is consumed - it can never be needed again.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [1, 2, 4],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "right",
              values: [0, 1, 3],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "array", label: "merged", values: [0], states: { 0: "found" } },
          ],
        },
        {
          title: "Compare 1 vs 1",
          body:
            "New heads: `1 <= 1` → **True**. On a tie the left list wins, which keeps the merge stable.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [1, 2, 4],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "right",
              values: [0, 1, 3],
              states: { 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "<=", right: "1", result: "True" },
          ],
        },
        {
          title: "Take 1, i → 1",
          body:
            "The `if` branch appends `left[i] = 1` → `merged = [0, 1]` and advances `i` to 1.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [1, 2, 4],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "right",
              values: [0, 1, 3],
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "array", label: "merged", values: [0, 1], states: { 1: "found" } },
          ],
        },
        {
          title: "The rest of the merge",
          body:
            "Same rule, three more rounds: 2 vs 1 → take 1 (j → 2); 2 vs 3 → take 2 (i → 2); 4 vs 3 → take 3 (j → 3).\n\nNow `j = len(right)`, so the `while` condition fails with `merged = [0, 1, 1, 2, 3]`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [1, 2, 4],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "right",
              values: [0, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "merged",
              values: [0, 1, 1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "j", value: "3 = len(right)", state: "muted" }] },
          ],
        },
        {
          title: "Append the leftovers",
          body:
            "`merged + left[i:] + right[j:]` = `[0, 1, 1, 2, 3] + [4] + []` = `[0, 1, 1, 2, 3, 4]`.\n\nAnything left in a list is already sorted and larger than everything merged, so one slice append finishes the job.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "left (remaining)",
              values: [1, 2, 4],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "merged",
              values: [0, 1, 1, 2, 3, 4],
              states: { 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 1, 2, 3, 4]",
              sub: "O(m + n) time · O(m + n) space",
            },
          ],
        },
      ],
    },
    {
      id: "inorder-iterators",
      name: "Inorder iterators",
      tagline: "Merge lazily: each BST yields its next value from a stack, so only O(h) nodes are held at a time.",
      time: "O(m + n)",
      space: "O(h1 + h2)",
      pseudocode: [
        "gen(root): stack, node = [], root",
        "while stack or node:",
        "    push node and dive left",
        "    pop → yield its value",
        "    pivot to the popped node's right child",
        "merge the two lazy streams: take the smaller head",
        "return merged",
      ],
      code: `def get_all_elements(root1, root2):
    def inorder_gen(root):
        stack, node = [], root
        while stack or node:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            yield node.val
            node = node.right

    merged = []
    g1, g2 = inorder_gen(root1), inorder_gen(root2)
    v1, v2 = next(g1, None), next(g2, None)
    while v1 is not None or v2 is not None:
        if v2 is None or (v1 is not None and v1 <= v2):
            merged.append(v1)
            v1 = next(g1, None)
        else:
            merged.append(v2)
            v2 = next(g2, None)
    return merged`,
      steps: [
        {
          title: "Two lazy streams",
          body:
            "The merge only ever needs the **next** value of each sorted list - so there is no reason to build the lists. A generator walks a BST inorder on demand and yields one value at a time.\n\nEach generator keeps its own stack of pending ancestors: O(h) memory instead of O(n) for a whole list.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "2" },
                { label: "1", parent: 0, side: "L" },
                { label: "4", parent: 0, side: "R" },
              ],
              caption: "root 2 · left child 1 · right child 4",
            },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "1" },
                { label: "0", parent: 0, side: "L" },
                { label: "3", parent: 0, side: "R" },
              ],
              caption: "root 1 · left child 0 · right child 3",
            },
            { kind: "stack", label: "g1 stack", items: [] },
            { kind: "stack", label: "g2 stack", items: [] },
          ],
        },
        {
          title: "g1: dive left from 2",
          body:
            "`node = 2`: push 2, move to its left child 1. Push 1, move to None.\n\nThe stack is `[2, 1]` bottom-to-top - the leftmost node sits on top, ready to be yielded.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "2", state: "active" },
                { label: "1", parent: 0, side: "L", state: "compare" },
                { label: "4", parent: 0, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "g1 stack",
              items: [{ value: "2" }, { value: "1", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "node", value: "None (1.left)" }] },
          ],
        },
        {
          title: "g1 yields 1 → v1 = 1",
          body:
            "Pop 1: its left side is fully explored, so it is the smallest unvisited value - `yield 1` hands it to the merge, `v1 = 1`.\n\nThe generator pauses here; after resuming it will pivot right: `node = 1.right = None`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "2", state: "active" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "4", parent: 0, side: "R" },
              ],
            },
            { kind: "stack", label: "g1 stack", items: [{ value: "2" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "v1", value: "1", state: "found" }] },
          ],
        },
        {
          title: "g2: dive left from 1",
          body:
            "Prime the second stream the same way: push 1, move to 0, push 0, move to None. Stack `[1, 0]`, top 0.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "1", state: "active" },
                { label: "0", parent: 0, side: "L", state: "compare" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            {
              kind: "stack",
              label: "g2 stack",
              items: [{ value: "1" }, { value: "0", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "node", value: "None (0.left)" }] },
          ],
        },
        {
          title: "g2 yields 0 → v2 = 0",
          body:
            "Pop 0 and yield it → `v2 = 0`. Both streams now hold their first value: `v1 = 1`, `v2 = 0`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "1", state: "active" },
                { label: "0", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R" },
              ],
            },
            { kind: "stack", label: "g2 stack", items: [{ value: "1" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "v1", value: "1" },
                { name: "v2", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compare 1 vs 0",
          body:
            "Merge rule: take the smaller head, left stream on ties. First evaluate the condition `v2 is None or (v1 is not None and v1 <= v2)`.\n\n`1 <= 0` → **False**, and `v2` is not None, so the whole condition is False - the right side wins this round.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "1", op: "<=", right: "0", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "v1", value: "1" },
                { name: "v2", value: "0" },
                { name: "take", value: "right", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Take 0 → refill right with 1",
          body:
            "Append `v2 = 0` → `merged = [0]`, then pull the next value: `next(g2)` pops 1 and yields it, so `v2 = 1`.\n\nNothing else from the right tree is touched yet - 3 is still unvisited.",
          pseudoLine: 6,
          codeLine: 21,
          visual: [
            { kind: "array", label: "merged", values: [0], states: { 0: "found" } },
            { kind: "stack", label: "g2 stack", items: [] },
            {
              kind: "tree",
              label: "root2",
              nodes: [
                { label: "1", state: "found" },
                { label: "0", parent: 0, side: "L", state: "found" },
                { label: "3", parent: 0, side: "R", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "v2", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Compare 1 vs 1",
          body:
            "`v1 <= v2` → `1 <= 1` → **True**. On a tie the left stream is taken, so `merged` keeps duplicates in a stable order.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "1", op: "<=", right: "1", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "v1", value: "1" },
                { name: "v2", value: "1" },
                { name: "take", value: "left", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Take 1 → refill left with 2",
          body:
            "Append `v1 = 1` → `merged = [0, 1]`, then `next(g1)`: the generator resumes after its last yield, sets `node = 1.right = None`, pops 2 and yields it → `v1 = 2`.\n\nNode 4 is not touched yet - only the next request will pivot to `2.right = 4`, push it and yield it.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "array", label: "merged", values: [0, 1], states: { 1: "found" } },
            { kind: "stack", label: "g1 stack", items: [] },
            {
              kind: "tree",
              label: "root1",
              nodes: [
                { label: "2", state: "found" },
                { label: "1", parent: 0, side: "L", state: "found" },
                { label: "4", parent: 0, side: "R", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "v1", value: "2", state: "found" },
                { name: "next from g1", value: "4 (via 2.right)" },
              ],
            },
          ],
        },
        {
          title: "Finish the merge",
          body:
            "The same rule to the end: 2 vs 1 → take 1 (g2 pushes 3 and yields it); 2 vs 3 → take 2 (g1 yields 4); 4 vs 3 → take 3 (g2 is empty); 4 vs None → take 4 (g1 is empty).\n\nBoth streams are exhausted, so the loop stops: `merged = [0, 1, 1, 2, 3, 4]`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: [0, 1, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "v1", value: "None", state: "muted" },
                { name: "v2", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the merged list",
          body:
            "Both generators together pushed and popped each node exactly once: O(m + n) time. At any moment each stack holds at most one root-to-leaf path, so the extra space is O(h1 + h2) - the optimal approach.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: [0, 1, 1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 1, 2, 3, 4]",
              sub: "O(m + n) time · O(h1 + h2) space",
            },
          ],
        },
      ],
    },
  ],
};
