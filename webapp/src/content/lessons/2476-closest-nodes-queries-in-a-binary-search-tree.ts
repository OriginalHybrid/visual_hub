import type { Lesson } from "../../lib/types";

export const closestNodesQueriesInABinarySearchTree: Lesson = {
  question: 2476,
  statement:
    "Given the `root` of a binary search tree and a list of `queries`, answer each query with two numbers: the largest tree value that is ≤ the query and the smallest tree value that is ≥ the query. Use `-1` when no such value exists.",
  example: {
    input: "root = [6, 2, 13, 1, 4, 9, 15, null, null, null, null, null, null, 14], queries = [2, 5, 16, 11]",
    output: "[[2, 2], [4, 6], [15, -1], [9, 13]]",
    explanation:
      "For 5 the neighbours are 4 and 6; for 16 only 15 exists below it; for 11 they are 9 and 13; 2 is present exactly.",
  },
  tags: ["Array", "Binary Search", "Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree"],
  approaches: [
    {
      id: "per-query-walk",
      name: "Walk the BST per query",
      tagline: "One descent per query: turn right when the node is too small, left when it is too big, remembering the best bound on each side.",
      time: "O(q·h)",
      space: "O(h)",
      pseudocode: [
        "def search(q):",
        "    lo, hi = -1, -1",
        "    node = root",
        "    while node:",
        "        if node.val == q: return [q, q]",
        "        if node.val < q: lo = node.val; node = node.right",
        "        else: hi = node.val; node = node.left",
        "    return [lo, hi]",
        "return [search(q) for q in queries]",
      ],
      code: `def closest_nodes(root, queries):
    def search(q):
        lo, hi = -1, -1
        node = root
        while node:
            if node.val == q:
                return [q, q]
            if node.val < q:
                lo = node.val
                node = node.right
            else:
                hi = node.val
                node = node.left
        return [lo, hi]
    return [search(q) for q in queries]`,
      steps: [
        {
          title: "The BST is already ordered",
          body:
            "For a query `q` we want the largest value ≤ `q` and the smallest value ≥ `q`. A BST finds both at once: walk down once, remembering the best value seen on each side.\n\nWhen the node is **below** `q` it is a better `lo` and the answer can only be to its right. When it is **above** `q` it is a better `hi` and we go left.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "tree",
              label: "the BST",
              nodes: [
                { label: "6" },
                { label: "2", parent: 0, side: "L" },
                { label: "13", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "15", parent: 2, side: "R" },
                { label: "14", parent: 6, side: "L" },
              ],
              caption: "left subtree < node < right subtree",
            },
            { kind: "vars", items: [{ name: "queries", value: "[2, 5, 16, 11]" }] },
          ],
        },
        {
          title: "Query 2: 6 is above → hi = 6",
          body:
            "Start at the root. `6 > 2`, so 6 is a candidate for the upper bound and everything useful is in the left subtree - go left.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "tree",
              label: "the BST",
              nodes: [
                { label: "6", state: "active" },
                { label: "2", parent: 0, side: "L" },
                { label: "13", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "15", parent: 2, side: "R" },
                { label: "14", parent: 6, side: "L" },
              ],
              caption: "q = 2 · too big, so hi = 6",
            },
            { kind: "calc", left: "6", op: ">", right: "2", result: "True", verdict: "too-big", verdictText: "hi = 6, go left" },
          ],
        },
        {
          title: "Query 2: exact match at 2",
          body:
            "At 2 we hit the query exactly: both bounds are 2, so the search returns `[2, 2]` immediately.\n\nWithout this branch the walk would keep going left - `hi` would drop to 2 and then to 1, ending at `[1, 2]`. Equality has to be handled explicitly.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "tree",
              label: "the BST",
              nodes: [
                { label: "6", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "found" },
                { label: "13", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "15", parent: 2, side: "R" },
                { label: "14", parent: 6, side: "L" },
              ],
              caption: "q = 2 is in the tree",
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "return [2, 2]" },
          ],
        },
        {
          title: "Query 5: 6 → 2 → 4",
          body:
            "For `q = 5`: 6 gives `hi = 6`, then 2 gives `lo = 2`, then 4 gives `lo = 4`. Next is `4.right`, which is `None`, so the walk stops.\n\nEvery node passed on the way down tightened one of the two bounds.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the BST",
              nodes: [
                { label: "6", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "13", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R", state: "active" },
                { label: "9", parent: 2, side: "L" },
                { label: "15", parent: 2, side: "R" },
                { label: "14", parent: 6, side: "L" },
              ],
              caption: "q = 5 · 4 < 5, so lo = 4",
            },
            { kind: "calc", left: "4", op: "<", right: "5", result: "True", verdict: "too-small", verdictText: "lo = 4, go right" },
          ],
        },
        {
          title: "Query 5 → [4, 6]",
          body:
            "The right child is empty, so the descent ends. `lo` holds the last value below 5 and `hi` the last value above it: `[4, 6]`.\n\nThose are exactly the neighbours of 5 in sorted order.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "the BST",
              nodes: [
                { label: "6", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "13", parent: 0, side: "R" },
                { label: "1", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R", state: "found" },
                { label: "9", parent: 2, side: "L" },
                { label: "15", parent: 2, side: "R" },
                { label: "14", parent: 6, side: "L" },
              ],
              caption: "q = 5 · no right child of 4",
            },
            { kind: "vars", items: [{ name: "lo", value: "4", state: "found" }, { name: "hi", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Query 16: 6 → 13 → 15",
          body:
            "16 is larger than everything on the way: 6, then 13, then 15 each replace `lo`. After 15 there is no right child, and `hi` was never set - `[15, -1]`.\n\nThe `-1` means the tree has no value ≥ 16.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "tree",
              label: "the BST",
              nodes: [
                { label: "6", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "13", parent: 0, side: "R", state: "visited" },
                { label: "1", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L" },
                { label: "15", parent: 2, side: "R", state: "found" },
                { label: "14", parent: 6, side: "L" },
              ],
              caption: "q = 16 · always go right",
            },
            { kind: "vars", items: [{ name: "lo", value: "15", state: "found" }, { name: "hi", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "Query 11: 6 → 13 → 9",
          body:
            "For 11: 6 is too small (`lo = 6`), 13 is too big (`hi = 13`), 9 is too small (`lo = 9`), then `9.right` is empty.\n\nResult `[9, 13]` - the gap that contains 11.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "tree",
              label: "the BST",
              nodes: [
                { label: "6", state: "visited" },
                { label: "2", parent: 0, side: "L" },
                { label: "13", parent: 0, side: "R", state: "visited" },
                { label: "1", parent: 1, side: "L" },
                { label: "4", parent: 1, side: "R" },
                { label: "9", parent: 2, side: "L", state: "found" },
                { label: "15", parent: 2, side: "R" },
                { label: "14", parent: 6, side: "L" },
              ],
              caption: "q = 11 · ends between 9 and 13",
            },
            { kind: "vars", items: [{ name: "lo", value: "9", state: "found" }, { name: "hi", value: "13", state: "found" }] },
          ],
        },
        {
          title: "All four answers",
          body:
            "Each query costs one root-to-leaf descent, O(h), so all of them are O(q·h). On a balanced tree that is O(q log n) - but nothing is precomputed, and a line-shaped tree degrades to O(q·n).",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "q = 2", value: "[2, 2]" },
                { key: "q = 5", value: "[4, 6]" },
                { key: "q = 16", value: "[15, -1]" },
                { key: "q = 11", value: "[9, 13]" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[2, 2], [4, 6], [15, -1], [9, 13]]",
              sub: "O(q·h) time · O(h) space",
            },
          ],
        },
      ],
    },
    {
      id: "inorder-bisect",
      name: "Inorder + binary search",
      tagline: "Flatten the BST to a sorted array once, then each query is two neighbours around a bisect position.",
      time: "O(n + q log n)",
      space: "O(n)",
      pseudocode: [
        "inorder = []",
        "def dfs(node):",
        "    if not node: return",
        "    dfs(node.left); inorder.append(node.val); dfs(node.right)",
        "dfs(root)",
        "result = []",
        "for q in queries:",
        "    i = first index with inorder[i] >= q",
        "    if i == len(inorder): result.append([inorder[-1], -1])",
        "    elif inorder[i] == q: result.append([q, q])",
        "    elif i == 0: result.append([-1, inorder[0]])",
        "    else: result.append([inorder[i-1], inorder[i]])",
        "return result",
      ],
      code: `import bisect

def closest_nodes(root, queries):
    inorder = []

    def dfs(node):
        if not node:
            return
        dfs(node.left)
        inorder.append(node.val)
        dfs(node.right)

    dfs(root)
    result = []
    for q in queries:
        i = bisect.bisect_left(inorder, q)
        if i == len(inorder):
            result.append([inorder[-1], -1])
        elif inorder[i] == q:
            result.append([q, q])
        elif i == 0:
            result.append([-1, inorder[0]])
        else:
            result.append([inorder[i - 1], inorder[i]])
    return result`,
      steps: [
        {
          title: "Inorder is sorted",
          body:
            "A BST's inorder traversal visits values in increasing order - that is the defining property. Collect them once: `[1, 2, 4, 6, 9, 13, 14, 15]`.\n\nAfter this the tree shape no longer matters; every query becomes a question about a sorted array.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "tree",
              label: "the BST",
              nodes: [
                { label: "6", state: "visited" },
                { label: "2", parent: 0, side: "L", state: "visited" },
                { label: "13", parent: 0, side: "R", state: "visited" },
                { label: "1", parent: 1, side: "L", state: "visited" },
                { label: "4", parent: 1, side: "R", state: "visited" },
                { label: "9", parent: 2, side: "L", state: "visited" },
                { label: "15", parent: 2, side: "R", state: "visited" },
                { label: "14", parent: 6, side: "L", state: "visited" },
              ],
              caption: "left, node, right → sorted values",
            },
            { kind: "array", label: "inorder", values: [1, 2, 4, 6, 9, 13, 14, 15] },
          ],
        },
        {
          title: "bisect_left = first value ≥ q",
          body:
            "`bisect_left(inorder, q)` returns the first index whose value is at least `q`. The value just before it is the largest value < `q` - the two neighbours we need, one lookup.\n\nFor `q = 5` the index is 3 (value 6), so the neighbours are `inorder[2] = 4` and `inorder[3] = 6`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [1, 2, 4, 6, 9, 13, 14, 15],
              pointers: [{ name: "i", index: 3 }],
              states: { 2: "muted", 3: "active" },
              caption: "q = 5 · i = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "q", value: "5" },
                { name: "inorder[i - 1]", value: "4" },
                { name: "inorder[i]", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Query 2: exact → [2, 2]",
          body:
            "`i = 1` and `inorder[1] == 2`: the query is present, so both bounds are 2.\n\nThe equality test comes before the neighbour test - otherwise we would return `[1, 2]`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [1, 2, 4, 6, 9, 13, 14, 15],
              pointers: [{ name: "i", index: 1 }],
              states: { 1: "found" },
              caption: "q = 2 · exact hit",
            },
            { kind: "vars", items: [{ name: "result[0]", value: "[2, 2]", state: "found" }] },
          ],
        },
        {
          title: "Query 5: between 4 and 6",
          body:
            "`i = 3` is inside the array and `inorder[3] = 6 ≠ 5`, so take the neighbours: `[inorder[2], inorder[3]] = [4, 6]`.",
          pseudoLine: 12,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [1, 2, 4, 6, 9, 13, 14, 15],
              pointers: [{ name: "i", index: 3 }],
              states: { 2: "found", 3: "found" },
              caption: "q = 5 · neighbours of the insert position",
            },
            { kind: "vars", items: [{ name: "result[1]", value: "[4, 6]", state: "found" }] },
          ],
        },
        {
          title: "Query 16: past the end",
          body:
            "`i = 8 = len(inorder)`: everything is smaller than 16. There is no upper neighbour, so the answer is `[inorder[-1], -1] = [15, -1]`.\n\nThis is the only case where the right bound is missing.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [1, 2, 4, 6, 9, 13, 14, 15],
              states: { 7: "found" },
              caption: "q = 16 · i = 8, one past the last index",
            },
            { kind: "vars", items: [{ name: "i", value: "8" }, { name: "result[2]", value: "[15, -1]", state: "found" }] },
          ],
        },
        {
          title: "Query 11: between 9 and 13",
          body:
            "`i = 4` (value 13), not equal to 11 and not at the start, so `[inorder[3], inorder[4]] = [9, 13]`.\n\nIf `i` were 0 the left bound would be `-1` instead.",
          pseudoLine: 12,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [1, 2, 4, 6, 9, 13, 14, 15],
              pointers: [{ name: "i", index: 4 }],
              states: { 3: "found", 4: "found" },
              caption: "q = 11 · neighbours of the insert position",
            },
            { kind: "vars", items: [{ name: "result[3]", value: "[9, 13]", state: "found" }] },
          ],
        },
        {
          title: "All four answers",
          body:
            "The traversal is O(n) once, and each of the q queries costs a binary search O(log n): `O(n + q log n)` time. The sorted array is O(n) space.\n\nThis is the trade-off against the per-query walk: precompute once, answer fast forever.",
          pseudoLine: 13,
          codeLine: 25,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "q = 2", value: "[2, 2]" },
                { key: "q = 5", value: "[4, 6]" },
                { key: "q = 16", value: "[15, -1]" },
                { key: "q = 11", value: "[9, 13]" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[2, 2], [4, 6], [15, -1], [9, 13]]",
              sub: "O(n + q log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "offline-sweep",
      name: "Sort queries, sweep once",
      tagline: "Sort the queries by value and slide one index through the sorted tree values - no binary search needed.",
      time: "O(n + q log q)",
      space: "O(n + q)",
      pseudocode: [
        "inorder = DFS inorder of the BST",
        "order = query indices sorted by query value",
        "result = [[-1, -1]] * len(queries)",
        "i = 0",
        "for qi in order:",
        "    q = queries[qi]",
        "    while i < len(inorder) and inorder[i] < q: i += 1",
        "    lo = inorder[i-1] if i else -1",
        "    hi = inorder[i] if i < len(inorder) else -1",
        "    if hi == q: lo = q",
        "    result[qi] = [lo, hi]",
        "return result",
      ],
      code: `def closest_nodes(root, queries):
    inorder = []

    def dfs(node):
        if not node:
            return
        dfs(node.left)
        inorder.append(node.val)
        dfs(node.right)

    dfs(root)
    order = sorted(range(len(queries)), key=lambda i: queries[i])
    result = [[-1, -1] for _ in queries]
    i = 0
    for qi in order:
        q = queries[qi]
        while i < len(inorder) and inorder[i] < q:
            i += 1
        lo = inorder[i - 1] if i else -1
        hi = inorder[i] if i < len(inorder) else -1
        if hi == q:
            lo = q
        result[qi] = [lo, hi]
    return result`,
      steps: [
        {
          title: "Sort the queries by value",
          body:
            "Binary search assumes the queries are independent. Instead, sort them: `[2, 5, 16, 11]` becomes `2, 5, 11, 16` (indices `0, 1, 3, 2`).\n\nNow one pass over the sorted tree values can serve all of them, because a bigger query never needs a smaller position.",
          pseudoLine: 2,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: [2, 5, 16, 11],
              caption: "sorted by value: index 0, 1, 3, 2",
            },
            { kind: "vars", items: [{ name: "order", value: "[0, 1, 3, 2]", state: "active" }] },
          ],
        },
        {
          title: "Sweep q = 2",
          body:
            "`i` only moves right. For `q = 2`, advance while `inorder[i] < 2`: 1 is skipped, i becomes 1. `hi = inorder[1] = 2` equals the query, so `lo = 2` too.\n\nStore the answer back at the query's original index: `result[0] = [2, 2]`.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [1, 2, 4, 6, 9, 13, 14, 15],
              pointers: [{ name: "i", index: 1 }],
              states: { 0: "visited", 1: "found" },
              caption: "q = 2 · i stops on 2",
            },
            { kind: "hash", label: "result", entries: [{ key: "result[0]", value: "[2, 2]", state: "new" }] },
          ],
        },
        {
          title: "Sweep q = 5",
          body:
            "Continue from `i = 1`: 2 and 4 are below 5, so `i` moves to 3 (value 6). `hi = 6 ≠ 5`, so keep `lo = inorder[2] = 4`.\n\n`result[1] = [4, 6]`. The index never went backwards - that is the whole saving.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [1, 2, 4, 6, 9, 13, 14, 15],
              pointers: [{ name: "i", index: 3 }],
              states: { 1: "visited", 2: "found", 3: "found" },
              caption: "q = 5 · i stops on 6",
            },
            { kind: "hash", label: "result", entries: [{ key: "result[1]", value: "[4, 6]", state: "new" }] },
          ],
        },
        {
          title: "Sweep q = 11",
          body:
            "From `i = 3`: 6 and 9 are below 11, so `i` moves to 5 (value 13). `lo = inorder[4] = 9`, `hi = 13`.\n\n`result[3] = [9, 13]` - note the index 3, because 11 was the fourth query in the input.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [1, 2, 4, 6, 9, 13, 14, 15],
              pointers: [{ name: "i", index: 5 }],
              states: { 3: "visited", 4: "found", 5: "found" },
              caption: "q = 11 · i stops on 13",
            },
            { kind: "hash", label: "result", entries: [{ key: "result[3]", value: "[9, 13]", state: "new" }] },
          ],
        },
        {
          title: "Sweep q = 16",
          body:
            "The last query is the largest: `i` runs past 15 to 8 = `len(inorder)`. There is no `hi`, so it is `-1` and `lo = inorder[7] = 15`.\n\n`result[2] = [15, -1]`.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "inorder",
              values: [1, 2, 4, 6, 9, 13, 14, 15],
              states: { 7: "visited" },
              caption: "q = 16 · i = 8, past the end",
            },
            { kind: "vars", items: [{ name: "i", value: "8" }, { name: "hi", value: "-1", state: "muted" }] },
            { kind: "hash", label: "result", entries: [{ key: "result[2]", value: "[15, -1]", state: "new" }] },
          ],
        },
        {
          title: "Answers in the original order",
          body:
            "One inorder walk plus one sweep: `O(n + q log q)` time (the sort dominates) and `O(n + q)` space. Every query is answered in a single pass over the sorted values.\n\nAll three approaches return the same table - only how they get there changes.",
          pseudoLine: 12,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "result[0]", value: "[2, 2]" },
                { key: "result[1]", value: "[4, 6]" },
                { key: "result[2]", value: "[15, -1]" },
                { key: "result[3]", value: "[9, 13]" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[2, 2], [4, 6], [15, -1], [9, 13]]",
              sub: "O(n + q log q) time · O(n + q) space",
            },
          ],
        },
      ],
    },
  ],
};
