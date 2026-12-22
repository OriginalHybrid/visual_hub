import type { CellState, Lesson, Widget } from "../../lib/types";

/**
 * The example BST [4, 2, 5, 1, 3] drawn as a tree, with the given nodes
 * highlighted and an optional `node` pointer. States stay keyed by the
 * level-order array index; with no null placeholders that index is also the
 * node's position in this list.
 */
const bst = (states: Record<number, CellState>, node?: number, caption?: string): Widget => ({
  kind: "tree",
  label: "the tree",
  nodes: [
    { label: "4", state: states[0] },
    { label: "2", parent: 0, side: "L", state: states[1] },
    { label: "5", parent: 0, side: "R", state: states[2] },
    { label: "1", parent: 1, side: "L", state: states[3] },
    { label: "3", parent: 1, side: "R", state: states[4] },
  ],
  pointers: node == null ? [] : [{ name: "node", node }],
  caption,
});

export const closestBSTValue: Lesson = {
  question: 270,
  statement:
    "Given the `root` of a binary search tree and a floating-point `target`, return the value in the BST that is closest to `target`. Exactly one value is guaranteed to be the closest.",
  example: {
    input: "root = [4,2,5,1,3], target = 3.714286",
    output: "4",
    explanation: "|4 − 3.714286| = 0.285714 is the smallest gap - the next best is 3 with 0.714286.",
  },
  tags: ["Tree", "Binary Search Tree", "Binary Search", "Depth-First Search"],
  approaches: [
    {
      id: "visit-every-node",
      name: "Visit every node",
      tagline: "Ignore the BST order: walk all nodes with a stack and keep whichever gap is smallest.",
      time: "O(n)",
      space: "O(n) worst case",
      pseudocode: [
        "best, best_gap = None, inf",
        "stack = [root]",
        "while stack:",
        "    node = stack.pop()",
        "    if node is None: continue",
        "    gap = abs(node.val - target)",
        "    if gap < best_gap:",
        "        best, best_gap = node.val, gap",
        "    stack.append(node.right)",
        "    stack.append(node.left)",
        "return best",
      ],
      code: `def closest_value(root, target):
    best, best_gap = None, float("inf")
    stack = [root]
    while stack:
        node = stack.pop()
        if not node:
            continue
        gap = abs(node.val - target)
        if gap < best_gap:
            best, best_gap = node.val, gap
        stack.append(node.right)
        stack.append(node.left)
    return best`,
      steps: [
        {
          title: "Best so far: nothing, gap ∞",
          body:
            "The most literal solution ignores the BST ordering: visit every node and remember the closest value seen so far.\n\n`best` keeps the winning value and `best_gap` its distance to the target. The stack holds the nodes still to visit - it starts with the root, 4.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            bst({ 0: "active" }, undefined, "root 4 · children 2 and 5 · 1 and 3 under 2"),
            {
              kind: "vars",
              items: [
                { name: "target", value: "3.714286" },
                { name: "best", value: "None" },
                { name: "best_gap", value: "∞" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "4" }], topLabel: "next" },
          ],
        },
        {
          title: "Pop 4: gap = 0.285714",
          body:
            "Take 4 off the stack and measure its distance to the target - the arithmetic comes first, before any comparison.\n\n|4 − 3.714286| = 0.285714.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            bst({ 0: "active" }, 0),
            {
              kind: "calc",
              label: "gap = |node.val − target|",
              left: "4",
              op: "−",
              right: "3.714286",
              result: "0.285714",
            },
            { kind: "stack", label: "stack (after pop)", items: [] },
            { kind: "vars", items: [{ name: "gap", value: "0.285714", state: "new" }] },
          ],
        },
        {
          title: "0.285714 < ∞ → best = 4",
          body:
            "Compare the fresh gap with the current bar: `0.285714 < ∞` is true, so 4 becomes the best value and 0.285714 the gap to beat.\n\nEvery later node must now be closer than that.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            bst({ 0: "found" }),
            {
              kind: "calc",
              left: "0.285714",
              op: "<",
              right: "∞",
              result: "True",
              verdict: "match",
              verdictText: "update best",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "4", state: "found" },
                { name: "best_gap", value: "0.285714", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Push right, then left → [5, 2]",
          body:
            "Both children go on the stack: first the right child 5, then the left child 2, so 2 ends up on top and is visited next.\n\nThis is depth-first search - follow one branch down before the other.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            bst({ 0: "visited" }),
            { kind: "stack", label: "stack", items: [{ value: "5" }, { value: "2" }], topLabel: "next" },
          ],
        },
        {
          title: "Pop 2: gap = 1.714286",
          body:
            "Pop 2 and compute its gap: |2 − 3.714286| = 1.714286.\n\nThe stack now holds only 5.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            bst({ 0: "visited", 1: "active" }, 1),
            {
              kind: "calc",
              label: "gap = |node.val − target|",
              left: "2",
              op: "−",
              right: "3.714286",
              result: "1.714286",
            },
            { kind: "stack", label: "stack", items: [{ value: "5" }] },
            { kind: "vars", items: [{ name: "best_gap", value: "0.285714" }] },
          ],
        },
        {
          title: "1.714286 > 0.285714 → keep 4",
          body:
            "The new gap is larger than the best one, so `best` does not change. 2 is simply not closer than 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            bst({ 0: "visited", 1: "active" }, 1),
            {
              kind: "calc",
              left: "1.714286",
              op: "<",
              right: "0.285714",
              result: "False",
              verdict: "too-big",
              verdictText: "keep best = 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Pop 1: gap = 2.714286",
          body:
            "2's children were pushed (3, then 1), so 1 is on top. Compute its gap: |1 − 3.714286| = 2.714286.\n\nAgain larger than 0.285714 - 4 stays.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            bst({ 0: "visited", 1: "visited", 3: "active" }, 3),
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "3.714286",
              result: "2.714286",
              verdict: "too-big",
              verdictText: "2.714286 > best 0.285714",
            },
            { kind: "stack", label: "stack", items: [{ value: "5" }, { value: "3" }] },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Pop 3: gap = 0.714286 - closest rival",
          body:
            "|3 − 3.714286| = 0.714286. Still bigger than 0.285714, but this is the closest any other node gets.\n\nAfter it, only 5 remains.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            bst({ 0: "visited", 1: "visited", 3: "visited", 4: "active" }, 4),
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "3.714286",
              result: "0.714286",
              verdict: "too-big",
              verdictText: "0.714286 > best 0.285714",
            },
            { kind: "stack", label: "stack", items: [{ value: "5" }] },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Pop 5: gap = 1.285714 → done",
          body:
            "The last node: |5 − 3.714286| = 1.285714. The stack is empty - every node was measured exactly once.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            bst({ 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" }),
            {
              kind: "calc",
              left: "5",
              op: "−",
              right: "3.714286",
              result: "1.285714",
              verdict: "too-big",
              verdictText: "1.285714 > best 0.285714",
            },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "Return 4",
          body:
            "After all five nodes the smallest gap belongs to 4: 0.285714.\n\nCorrect - but the BST ordering was never used, which is why this is O(n) instead of O(h).",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            bst({ 0: "found" }),
            { kind: "answer", label: "return", value: "4", sub: "|4 − 3.714286| = 0.285714" },
          ],
        },
      ],
    },
    {
      id: "inorder-then-bisect",
      name: "Inorder + binary search",
      tagline: "Inorder gives the values sorted - then binary search for the insertion point and compare its neighbours.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "vals = []",
        "inorder(node):",
        "    if node is None: return",
        "    inorder(node.left)",
        "    vals.append(node.val)",
        "    inorder(node.right)",
        "inorder(root)                  # BST → vals is sorted",
        "i = bisect_left(vals, target)   # first vals[i] >= target",
        "candidates = vals[max(0, i-1): i+1]",
        "return min(candidates, key=distance)",
      ],
      code: `import bisect
def closest_value(root, target):
    vals = []
    def inorder(node):
        if not node:
            return
        inorder(node.left)
        vals.append(node.val)
        inorder(node.right)
    inorder(root)
    i = bisect.bisect_left(vals, target)
    candidates = vals[max(0, i - 1):i + 1]
    return min(candidates, key=lambda v: abs(v - target))`,
      steps: [
        {
          title: "A BST read inorder is sorted",
          body:
            "Instead of measuring gaps in arbitrary order, exploit one fact: an inorder walk of a BST visits values from smallest to largest.\n\nCollect them all - then the closest value is a neighbour of where the target would be inserted.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            bst({ 0: "active" }),
            {
              kind: "vars",
              items: [
                { name: "target", value: "3.714286" },
                { name: "vals", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Leftmost first: append 1",
          body:
            "Recurse left until there is no left child - that is the smallest value, 1. Append it to `vals`.\n\nThis append happens after the recursive call returns, which is exactly what makes the order *inorder*.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            bst({ 0: "visited", 1: "visited", 3: "active" }),
            { kind: "array", label: "vals", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "Back up to 2: append 2",
          body: "The left subtree of 2 is finished, so 2 itself comes next: `vals = [1, 2]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            bst({ 1: "active", 3: "visited" }),
            { kind: "array", label: "vals", values: [1, 2], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Into 2's right subtree: append 3",
          body: "After a node comes its right subtree. Node 3 has no children, so it is appended directly: `vals = [1, 2, 3]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            bst({ 1: "visited", 3: "visited", 4: "active" }),
            { kind: "array", label: "vals", values: [1, 2, 3], states: { 2: "active" } },
          ],
        },
        {
          title: "Root 4: append 4",
          body: "The whole left subtree is done, so the root is appended: `vals = [1, 2, 3, 4]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            bst({ 0: "active", 1: "visited", 3: "visited", 4: "visited" }),
            { kind: "array", label: "vals", values: [1, 2, 3, 4], states: { 3: "active" } },
          ],
        },
        {
          title: "Append 5 → vals sorted",
          body:
            "5 closes the walk: `vals = [1, 2, 3, 4, 5]`, perfectly sorted.\n\nBuilding it cost O(n) - every node once - but now lookups can be logarithmic.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            bst({ 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" }),
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "sorted - binary search can run on this",
            },
          ],
        },
        {
          title: "bisect_left: probe the middle",
          body:
            "Binary search for the first index with `vals[i] >= target`. Start `lo = 0`, `hi = 4`, so `mid = 2` and `vals[2] = 3`.\n\nCompute the comparison: 3 < 3.714286 is true, so the target must be to the right - `lo` becomes 3.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3, 4, 5],
              states: { 2: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 4 },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "3.714286",
              result: "True",
              verdictText: "lo = mid + 1 = 3",
            },
          ],
        },
        {
          title: "Probe again: 4 ≥ target → i = 3",
          body:
            "Now `lo = 3`, `hi = 4`, `mid = 3`, `vals[3] = 4`. The comparison 4 < 3.714286 is false, so `hi = mid = 3`.\n\n`lo == hi == 3`: index 3 is the insertion point.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3, 4, 5],
              states: { 3: "compare" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "mid", index: 3, tone: "mint" },
                { name: "hi", index: 3 },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "3.714286",
              result: "False",
              verdictText: "hi = mid = 3 → i = 3",
            },
            { kind: "vars", items: [{ name: "i", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Only the neighbours can be closest",
          body:
            "In a sorted list the closest value to a target is either the last value below it or the first value above it - here `vals[2:4] = [3, 4]`.\n\nCompute both gaps: |3 − 3.714286| = 0.714286 and |4 − 3.714286| = 0.285714.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "vals",
              values: [1, 2, 3, 4, 5],
              window: { from: 2, to: 3 },
              states: { 2: "compare", 3: "compare" },
            },
            {
              kind: "calc",
              label: "|3 − target|",
              left: "3.714286",
              op: "−",
              right: "3",
              result: "0.714286",
            },
            {
              kind: "calc",
              label: "|4 − target|",
              left: "4",
              op: "−",
              right: "3.714286",
              result: "0.285714",
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "`min([3, 4], key=distance)` picks 4, because 0.285714 < 0.714286.\n\nThe inorder still visited every node, so the whole thing is O(n) - but the search itself was O(log n).",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "candidates", values: [3, 4], states: { 0: "out", 1: "found" } },
            { kind: "answer", label: "return", value: "4", sub: "closest of [3, 4]" },
          ],
        },
      ],
    },
    {
      id: "bst-descent",
      name: "BST descent",
      tagline: "Walk down like a binary search, keeping the best value on the path. The target's side is the only side that can improve.",
      time: "O(h)",
      space: "O(1)",
      pseudocode: [
        "best, best_gap = root.val, |root.val − target|",
        "node = root",
        "while node:",
        "    gap = |node.val − target|",
        "    if gap < best_gap:",
        "        best, best_gap = node.val, gap",
        "    if target < node.val:",
        "        node = node.left",
        "    else:",
        "        node = node.right",
        "return best",
      ],
      code: `def closest_value(root, target):
    best, best_gap = root.val, abs(root.val - target)
    node = root
    while node:
        gap = abs(node.val - target)
        if gap < best_gap:
            best, best_gap = node.val, gap
        if target < node.val:
            node = node.left
        else:
            node = node.right
    return best`,
      steps: [
        {
          title: "Start at the root: best = 4",
          body:
            "The BST order lets us skip whole subtrees: walk down from the root toward the target, remembering the closest value on the path.\n\nBefore moving anywhere, compute the root's gap: |4 − 3.714286| = 0.285714. It initializes both `best = 4` and `best_gap`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            bst({ 0: "active" }, 0),
            {
              kind: "calc",
              label: "|root.val − target|",
              left: "4",
              op: "−",
              right: "3.714286",
              result: "0.285714",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "4" },
                { name: "best_gap", value: "0.285714" },
              ],
            },
          ],
        },
        {
          title: "At 4: 0.285714 < 0.285714? No",
          body:
            "Recompute the gap at the current node and compare it with the best: `0.285714 < 0.285714` is false - they are equal - so nothing is updated.\n\nEquality is expected here: `best` was initialized from this very node.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            bst({ 0: "active" }, 0),
            {
              kind: "calc",
              left: "0.285714",
              op: "<",
              right: "0.285714",
              result: "False",
              verdictText: "equal → keep 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "Target 3.714286 < 4 → go left",
          body:
            "Now decide the direction: `3.714286 < 4` is true, so the target lies in the left subtree - move `node` to 2.\n\nThe right subtree of 4 (the node 5) is pruned for free: 5 > 4 > target, so 5 is strictly farther from the target than 4 already is.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why pruning is safe",
            text: "At a node n with target < n.val, every value in n's right subtree is bigger than n.val, hence farther from the target than n itself. The answer cannot hide there.",
          },
          visual: [
            bst({ 0: "visited", 1: "active", 2: "out" }, 1),
            {
              kind: "calc",
              left: "3.714286",
              op: "<",
              right: "4",
              result: "True",
              verdictText: "node = node.left",
            },
          ],
        },
        {
          title: "At 2: gap = 1.714286",
          body:
            "The next node is 2. Compute its gap before comparing: |2 − 3.714286| = 1.714286.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            bst({ 0: "visited", 1: "active", 2: "out" }, 1),
            {
              kind: "calc",
              label: "gap = |node.val − target|",
              left: "2",
              op: "−",
              right: "3.714286",
              result: "1.714286",
            },
            { kind: "vars", items: [{ name: "best_gap", value: "0.285714" }] },
          ],
        },
        {
          title: "1.714286 > 0.285714 → keep 4",
          body:
            "Compare with the bar: 1.714286 is larger than 0.285714, so `best` and `best_gap` stay exactly as they are.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            bst({ 0: "visited", 1: "active", 2: "out" }, 1),
            {
              kind: "calc",
              left: "1.714286",
              op: "<",
              right: "0.285714",
              result: "False",
              verdict: "too-big",
              verdictText: "keep best = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "4" },
                { name: "best_gap", value: "0.285714" },
              ],
            },
          ],
        },
        {
          title: "Target 3.714286 > 2 → go right",
          body:
            "`3.714286 < 2` is false, so the `else` branch moves to the right child, 3.\n\n2's left subtree (just 1) is pruned now: it is ≤ 2 < target, farther than 2 already was.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            bst({ 0: "visited", 1: "visited", 2: "out", 3: "out", 4: "active" }, 4),
            {
              kind: "calc",
              left: "3.714286",
              op: "<",
              right: "2",
              result: "False",
              verdictText: "else: node = node.right",
            },
          ],
        },
        {
          title: "At 3: gap = 0.714286",
          body:
            "Current node is 3: |3 − 3.714286| = 0.714286.\n\nThis is the last chance - 3 is a leaf.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            bst({ 0: "visited", 1: "visited", 2: "out", 3: "out", 4: "active" }, 4),
            {
              kind: "calc",
              label: "gap = |node.val − target|",
              left: "3",
              op: "−",
              right: "3.714286",
              result: "0.714286",
            },
            { kind: "vars", items: [{ name: "best_gap", value: "0.285714" }] },
          ],
        },
        {
          title: "0.714286 > 0.285714 → keep 4",
          body: "The closest competitor is still farther than 4, so the answer stays 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            bst({ 0: "visited", 1: "visited", 2: "out", 3: "out", 4: "active" }, 4),
            {
              kind: "calc",
              left: "0.714286",
              op: "<",
              right: "0.285714",
              result: "False",
              verdict: "too-big",
              verdictText: "keep best = 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "3.714286 > 3 → right is None",
          body:
            "`3.714286 < 3` is false, so `node = node.right = None` and the while loop ends.\n\nOnly three nodes were ever touched: 4, 2 and 3.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            bst({ 0: "visited", 1: "visited", 2: "out", 3: "out", 4: "visited" }),
            {
              kind: "calc",
              left: "3.714286",
              op: "<",
              right: "3",
              result: "False",
              verdictText: "node = None → loop ends",
            },
            { kind: "vars", items: [{ name: "node", value: "None" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "`best` never lost to any visited node. The walk followed a single root-to-leaf path, so it is O(h) time with O(1) extra space - optimal for a BST.\n\nThe original problem guarantees a unique closest value, so the strict `<` needs no tie-break.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            bst({ 0: "found" }),
            { kind: "answer", label: "return", value: "4", sub: "O(h) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
