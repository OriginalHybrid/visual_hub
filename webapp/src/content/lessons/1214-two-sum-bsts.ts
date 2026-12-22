import type { Lesson } from "../../lib/types";

export const twoSumBSTs: Lesson = {
  question: 1214,
  statement:
    "Given the roots of two binary search trees `root1` and `root2` and an integer `target`, return `true` if there is a node in the first tree and a node in the second tree whose values add up to `target`, otherwise return `false`.",
  example: {
    input: "root1 = [2,1,4], root2 = [1,0,3], target = 5",
    output: "true",
    explanation: "2 + 3 = 5 (also 4 + 1 = 5), so a matching pair exists.",
  },
  tags: ["Tree", "Binary Search Tree", "Two Pointers", "Binary Tree", "Depth-First Search"],
  approaches: [
    {
      id: "collect-and-pair",
      name: "Collect values + all pairs",
      tagline: "Flatten both trees into lists, then try every pair.",
      time: "O(n·m)",
      space: "O(n + m)",
      pseudocode: [
        "values1 = all values of root1",
        "values2 = all values of root2",
        "for a in values1:",
        "    for b in values2:",
        "        if a + b == target:",
        "            return True",
        "return False",
      ],
      code: `def two_sum_bsts(root1, root2, target):
    values1, values2 = [], []

    def collect(node, out):
        if node:
            out.append(node.val)
            collect(node.left, out)
            collect(node.right, out)

    collect(root1, values1)
    collect(root2, values2)
    for a in values1:
        for b in values2:
            if a + b == target:
                return True
    return False`,
      steps: [
        {
          title: "Flatten root1",
          body:
            "The tree shape is irrelevant for the final question - only the values matter. `collect` appends every node of `root1` to `out`.\n\nPreorder gives `[2, 1, 4]`; any traversal order would do.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "root1 (level order)",
              values: [2, 1, 4],
              indexLabels: ["root", "L", "R"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "all three nodes collected",
            },
            {
              kind: "array",
              label: "values1",
              values: [2, 1, 4],
              states: { 0: "active" },
              caption: "preorder: node, left, right",
            },
          ],
        },
        {
          title: "Flatten root2",
          body:
            "The same walk on the second tree produces `[1, 0, 3]`. The problem is now a plain pair search: is there `a` in the first list and `b` in the second with `a + b = 5`?",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "root2 (level order)",
              values: [1, 0, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "array", label: "values1", values: [2, 1, 4] },
            { kind: "array", label: "values2", values: [1, 0, 3], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "target", value: "5" }] },
          ],
        },
        {
          title: "Pair 2 + 1",
          body:
            "`a = 2` is pinned and `b` starts at the front of the second list. Add the highlighted pair first: `2 + 1 = 3`.\n\n3 is not 5, so `b` moves on.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values1",
              values: [2, 1, 4],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "array",
              label: "values2",
              values: [1, 0, 3],
              states: { 0: "compare" },
              pointers: [{ name: "b", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdictText: "3 ≠ target 5 → next b" },
          ],
        },
        {
          title: "Pair 2 + 0",
          body:
            "`b` moves to 0: `2 + 0 = 2`. Still short of 5 - nothing is remembered between pairs, every sum is recomputed from scratch.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values1",
              values: [2, 1, 4],
              states: { 0: "active" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "array",
              label: "values2",
              values: [1, 0, 3],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "b", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2", verdictText: "2 ≠ 5 → next b" },
          ],
        },
        {
          title: "Pair 2 + 3 = 5",
          body:
            "`b` moves to 3 and the sum finally hits the target: `2 + 3 = 5`.\n\nThe condition is true, so the function returns immediately.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values1",
              values: [2, 1, 4],
              states: { 0: "found" },
              pointers: [{ name: "a", index: 0, tone: "mint" }],
            },
            {
              kind: "array",
              label: "values2",
              values: [1, 0, 3],
              states: { 0: "muted", 1: "muted", 2: "found" },
              pointers: [{ name: "b", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "equals target 5" },
          ],
        },
        {
          title: "Return True",
          body:
            "We got lucky: the matching pair was the third of 3 × 3 = 9 possible pairs. In the worst case every pair is checked - O(n·m) work. The next approach uses the BST ordering to avoid that.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "2 + 3 = 5" }],
        },
      ],
    },
    {
      id: "inorder-lists-two-pointers",
      name: "Inorder lists + two pointers",
      tagline: "A BST read inorder is sorted - build both sorted lists, then squeeze from the ends.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "left = inorder(root1)            # sorted ascending",
        "right = inorder(root2)           # sorted ascending",
        "i, j = 0, len(right) - 1",
        "while i < len(left) and j >= 0:",
        "    total = left[i] + right[j]",
        "    if total == target: return True",
        "    if total < target: i += 1",
        "    else: j -= 1",
        "return False",
      ],
      code: `def two_sum_bsts(root1, root2, target):
    def inorder(node, out):
        if node:
            inorder(node.left, out)
            out.append(node.val)
            inorder(node.right, out)

    left, right = [], []
    inorder(root1, left)
    inorder(root2, right)
    i, j = 0, len(right) - 1
    while i < len(left) and j >= 0:
        total = left[i] + right[j]
        if total == target:
            return True
        if total < target:
            i += 1
        else:
            j -= 1
    return False`,
      steps: [
        {
          title: "Inorder of root1 is sorted",
          body:
            "Inorder on a BST visits left subtree, node, right subtree - which yields values in ascending order. On `root1`: 1, then 2, then 4.\n\nThat single fact is what makes the rest work.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "root1 (level order)",
              values: [2, 1, 4],
              indexLabels: ["root", "L", "R"],
              states: { 0: "visited", 1: "active", 2: "visited" },
              caption: "inorder visits L → root → R",
            },
            { kind: "array", label: "left", values: [1, 2, 4], states: { 0: "found" } },
          ],
        },
        {
          title: "Inorder of root2 is sorted too",
          body:
            "The same walk on `root2` gives `[0, 1, 3]`. We now own two sorted lists, so the classic two-sum two-pointer trick applies.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "root2 (level order)",
              values: [1, 0, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "visited", 1: "active", 2: "visited" },
              caption: "inorder visits L → root → R",
            },
            { kind: "array", label: "right", values: [0, 1, 3], states: { 0: "found" } },
          ],
        },
        {
          title: "Pointers at the two ends",
          body:
            "`i` starts at the smallest value of the first list, `j` at the largest of the second. The pair `(left[i], right[j])` is the current candidate.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [1, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "right",
              values: [0, 1, 3],
              states: { 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "5" },
                { name: "i", value: "0" },
                { name: "j", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Add: 1 + 3",
          body: "Compute the current pair first: `1 + 3 = 4`.\n\nNothing moves yet - just the sum.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [1, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "right",
              values: [0, 1, 3],
              states: { 2: "compare" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4", verdictText: "4 < target 5" },
          ],
        },
        {
          title: "4 < 5 → drop 1",
          body:
            "The sum is too small. Since 3 is the largest value left in `right`, every partner of 1 gives at most `1 + 3 = 4 < 5`. So 1 can never be in the answer: discard it and advance `i`.\n\nThis is why the sorted order matters - one comparison eliminates a whole value.",
          pseudoLine: 7,
          codeLine: 17,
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
              states: { 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-small",
              verdictText: "no partner can fix 1 → i = 1",
            },
          ],
        },
        {
          title: "Add: 2 + 3 = 5",
          body: "The new pair is `2 + 3 = 5` - equal to the target.",
          pseudoLine: 5,
          codeLine: 13,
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
              states: { 2: "compare" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "equals target 5" },
          ],
        },
        {
          title: "Return True",
          body:
            "Return `True`. Building both lists costs O(n + m) time and space, and the squeeze is O(n + m) more. Can we avoid storing the lists at all?",
          pseudoLine: 6,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "O(n + m) time · O(n + m) space" }],
        },
      ],
    },
    {
      id: "two-iterators",
      name: "Two inorder iterators",
      tagline: "Walk one BST up and the other down lazily - O(h) memory instead of full lists.",
      time: "O(n + m)",
      space: "O(h1 + h2)",
      pseudocode: [
        "it1 = inorder(root1)                 # smallest first",
        "it2 = reverse_inorder(root2)         # largest first",
        "a, b = next(it1), next(it2)",
        "while a is not None and b is not None:",
        "    total = a + b",
        "    if total == target: return True",
        "    if total < target: a = next(it1)",
        "    else: b = next(it2)",
        "return False",
      ],
      code: `def two_sum_bsts(root1, root2, target):
    def inorder(node, forward=True):
        if node:
            first, second = (node.left, node.right) if forward else (node.right, node.left)
            yield from inorder(first, forward)
            yield node.val
            yield from inorder(second, forward)

    it1, it2 = inorder(root1), inorder(root2, False)
    a, b = next(it1, None), next(it2, None)
    while a is not None and b is not None:
        total = a + b
        if total == target:
            return True
        if total < target:
            a = next(it1, None)
        else:
            b = next(it2, None)
    return False`,
      steps: [
        {
          title: "it1 yields the smallest of root1",
          body:
            "A generator walks the tree lazily: each `next()` returns one value and freezes the walk until called again. `inorder(root1)` goes ascending, so its first value is the minimum of `root1` - here 1.\n\nNo list is ever built; the generator's stack holds one root-to-leaf path.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "root1 (level order)",
              values: [2, 1, 4],
              indexLabels: ["root", "L", "R"],
              states: { 0: "visited", 1: "active", 2: "visited" },
              caption: "ascending walk starts at the minimum",
            },
            { kind: "vars", items: [{ name: "a = next(it1)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "it2 yields the largest of root2",
          body:
            "The second generator walks `root2` in reverse inorder (right, node, left), so it starts at the maximum: 3.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "root2 (level order)",
              values: [1, 0, 3],
              indexLabels: ["root", "L", "R"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              caption: "reverse inorder starts at the maximum",
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b = next(it2)", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add: 1 + 3",
          body: "Compute the candidate sum: `1 + 3 = 4`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "3" },
                { name: "target", value: "5" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4", verdictText: "4 < target 5" },
          ],
        },
        {
          title: "4 < 5 → advance it1",
          body:
            "Too small, and `b = 3` is already the biggest value `it2` can give. So 1 is hopeless - call `next(it1)` and the generator resumes exactly where it paused, yielding 2.\n\nO(1) work, no index to manage.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "2", state: "new" },
                { name: "b", value: "3" },
                { name: "it1", value: "resumed → 2" },
              ],
            },
            {
              kind: "array",
              label: "root1 (level order)",
              values: [2, 1, 4],
              indexLabels: ["root", "L", "R"],
              states: { 0: "active", 1: "visited", 2: "visited" },
              caption: "the generator paused after 1 and now yields 2",
            },
          ],
        },
        {
          title: "Add: 2 + 3 = 5",
          body: "Now `2 + 3 = 5` equals the target.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "3" },
                { name: "target", value: "5" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5", verdict: "match", verdictText: "equals target 5" },
          ],
        },
        {
          title: "Return True",
          body:
            "Return `True`. Total time is O(n + m) - each tree is walked at most once - but space drops to O(h1 + h2), the two generator stacks. On balanced trees that is O(log n + log m).",
          pseudoLine: 6,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "True", sub: "O(n + m) time · O(h1 + h2) space" }],
        },
      ],
    },
  ],
};
