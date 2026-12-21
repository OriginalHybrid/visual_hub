import type { Lesson } from "../../lib/types";

export const closestBSTValueII: Lesson = {
  question: 272,
  statement:
    "Given the `root` of a binary search tree, a `target` value, and an integer `k`, return the `k` values in the BST that are closest to `target`. The answer may be returned in any order, and exactly `k` values are guaranteed to exist.",
  example: {
    input: "root = [4, 2, 5, 1, 3], target = 3.714286, k = 2",
    output: "[4, 3]",
    explanation:
      "|4 − 3.714286| = 0.285714 and |3 − 3.714286| = 0.714286 are the two smallest distances; 5, 2 and 1 are farther away.",
  },
  tags: ["Binary Search Tree", "Tree", "Depth-First Search", "Two Pointers", "Stack"],
  approaches: [
    {
      id: "inorder-sort",
      name: "Inorder + sort by distance",
      tagline: "Collect every value, then sort them by how far each one is from the target.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "values = []",
        "inorder(root)                     # visits every node, sorted in a BST",
        "values.sort(key=abs(v - target))   # nearest first",
        "return values[:k]",
      ],
      code: `def closest_k_values(root, target, k):
    values = []
    def inorder(node):
        if node is None:
            return
        inorder(node.left)
        values.append(node.val)
        inorder(node.right)
    inorder(root)
    values.sort(key=lambda v: abs(v - target))
    return values[:k]`,
      steps: [
        {
          title: "Collect every value",
          body:
            "The BST hides nothing: an inorder traversal visits its values in ascending order, so the first move is to gather **all** of them into one list.\n\n`values` starts empty and the walk begins at the root 4.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 5, 1, 3],
              states: { 0: "active" },
              caption: "index 0 = root 4 · 1 = 2 · 2 = 5 · 3 = 1 · 4 = 3",
            },
            { kind: "array", label: "values", values: [] },
            {
              kind: "vars",
              items: [
                { name: "target", value: "3.714286" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Descend 4 → 2 → 1",
          body:
            "`inorder(node)` always recurses into `node.left` before touching the node. From 4 we drop to 2, from 2 to 1 - three calls are stacked, with 1 on top.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 5, 1, 3],
              states: { 0: "active", 1: "active", 3: "active" },
              caption: "the path being descended: 4 → 2 → 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "inorder", args: "node=1", state: "active" },
                { name: "inorder", args: "node=2", state: "waiting" },
                { name: "inorder", args: "node=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "1 is leftmost → append 1",
          body:
            "`1.left` is `None`, so the base case returns and line 7 runs: `values = [1]`.\n\nNothing smaller exists in the tree, so 1 must come first.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 5, 1, 3],
              states: { 0: "visited", 1: "active", 3: "found" },
            },
            { kind: "array", label: "values", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Then 2, then its right child 3",
          body:
            "After 1 returns, frame 2 resumes and appends itself, then walks its right subtree: 3 appends too.\n\n`values = [1, 2, 3]` - still perfectly sorted, because that is what inorder guarantees.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 5, 1, 3],
              states: { 0: "active", 1: "found", 3: "found", 4: "found" },
            },
            { kind: "array", label: "values", values: [1, 2, 3], states: { 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Finally 4 and 5",
          body:
            "Unwinding to 4: append 4, then walk right and append 5. Every node was visited exactly once:\n\n`values = [1, 2, 3, 4, 5]`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 5, 1, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Compute every distance",
          body:
            "The sort key is the distance to the target: `abs(v - target)`. Compute all five **before** touching the order - 4 is clearly the closest at 0.285714.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "distance |v − 3.714286|",
              entries: [
                { key: "1", value: "2.714286" },
                { key: "2", value: "1.714286" },
                { key: "3", value: "0.714286" },
                { key: "4", value: "0.285714", state: "active" },
                { key: "5", value: "1.285714" },
              ],
            },
            {
              kind: "calc",
              label: "closest so far",
              left: "4",
              op: "−",
              right: "3.714286",
              result: "0.285714",
              verdict: "match",
              verdictText: "the smallest distance",
            },
          ],
        },
        {
          title: "Sort by distance, keep k = 2",
          body:
            "Sorting by those distances gives `[4, 3, 5, 2, 1]`; the first `k = 2` are returned: **[4, 3]**.\n\nCorrect - but every value was sorted even though only two were needed.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "sorted by distance",
              values: [4, 3, 5, 2, 1],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
              caption: "0.285714 · 0.714286 · 1.285714 · 1.714286 · 2.714286",
            },
            { kind: "answer", label: "return", value: "[4, 3]", sub: "the two nearest values" },
          ],
        },
      ],
    },
    {
      id: "inorder-two-pointers",
      name: "Inorder + two pointers",
      tagline: "The inorder list is sorted, so binary search the target's gap and widen a window outward.",
      time: "O(n) collect + O(log n + k)",
      space: "O(n)",
      pseudocode: [
        "inorder(root) → values            # sorted ascending",
        "pos = bisect_left(values, target)",
        "lo, hi = pos - 1, pos",
        "while len(result) < k:",
        "    compare target - values[lo] with values[hi] - target",
        "    take the closer side and move that pointer outward",
        "return result",
      ],
      code: `from bisect import bisect_left
def closest_k_values(root, target, k):
    values = []
    def inorder(node):
        if node is None:
            return
        inorder(node.left)
        values.append(node.val)
        inorder(node.right)
    inorder(root)
    pos = bisect_left(values, target)
    lo, hi, result = pos - 1, pos, []
    while len(result) < k:
        if hi >= len(values) or (lo >= 0 and target - values[lo] <= values[hi] - target):
            result.append(values[lo])
            lo -= 1
        else:
            result.append(values[hi])
            hi += 1
    return result`,
      steps: [
        {
          title: "Inorder is already sorted",
          body:
            "Collect the values exactly as before - but this time notice what comes for free: `[1, 2, 3, 4, 5]` is sorted. No `sort` call is needed.\n\nA sorted list means the k closest values form one **contiguous window** around the target.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "values (inorder)",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: "ascending, straight out of the BST",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "3.714286" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Binary search: 3.714286 fits between 3 and 4",
          body:
            "`bisect_left` returns the first index whose value is ≥ target. `values[2] = 3` is still smaller, `values[3] = 4` is larger - so `pos = 3`.\n\nThat single index splits the list into “too small” on the left and “too large” on the right.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "pos", index: 3 }],
            },
            { kind: "vars", items: [{ name: "pos", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Set up the two candidates",
          body:
            "The nearest values must sit right around `pos`: `lo = pos - 1 = 2` (value 3) and `hi = pos = 3` (value 4).\n\nFrom now on the window only widens outward - never back.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2 → 3" },
                { name: "hi", value: "3 → 4" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Compute both differences",
          body:
            "Before choosing, measure: how far is 3 from the target, and how far is 4?\n\n`3.714286 − 3 = 0.714286` versus `4 − 3.714286 = 0.285714`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 2: "compare", 3: "compare" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "left gap", left: "3.714286", op: "−", right: "3", result: "0.714286" },
            { kind: "calc", label: "right gap", left: "4", op: "−", right: "3.714286", result: "0.285714" },
          ],
        },
        {
          title: "4 wins → take it, hi → 5",
          body:
            "0.285714 < 0.714286, so 4 is closer. Append it to `result` and move `hi` outward to index 4 (value 5). `lo` stays on 3.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 3: "found", 2: "compare", 4: "active" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[4]", state: "found" }] },
          ],
        },
        {
          title: "Compare again: 3 vs 5",
          body:
            "One more round: `3.714286 − 3 = 0.714286` and `5 − 3.714286 = 1.285714`.\n\nThe left side is now closer.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 2: "compare", 4: "compare", 3: "found" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "left gap", left: "3.714286", op: "−", right: "3", result: "0.714286" },
            { kind: "calc", label: "right gap", left: "5", op: "−", right: "3.714286", result: "1.285714" },
          ],
        },
        {
          title: "3 wins → [4, 3]",
          body:
            "0.714286 < 1.285714, so append 3. `len(result) = 2 = k`, the loop stops.\n\nAfter the walk, only `O(log n + k)` candidates were touched - but the inorder collection itself is still `O(n)`.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2, 3, 4, 5],
              states: { 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[4, 3]", sub: "closest first, not sorted" },
          ],
        },
      ],
    },
    {
      id: "two-stack-iterators",
      name: "Two stack iterators",
      tagline: "Walk the search path once, keeping the nearest smaller and larger values on two stacks.",
      time: "O(h + k)",
      space: "O(h)",
      pseudocode: [
        "pred, succ = [], []              # nodes ≤ target / nodes > target",
        "walk down from root, pushing onto the matching stack",
        "for each of the k picks:",
        "    p = pred top (or −∞), s = succ top (or +∞)",
        "    compare target − p with s − target",
        "    take the closer value into result",
        "    refill that stack with the next value in its direction",
        "return result",
      ],
      code: `def closest_k_values(root, target, k):
    pred, succ = [], []
    node = root
    while node:
        if node.val <= target:
            pred.append(node)
            node = node.right
        else:
            succ.append(node)
            node = node.left
    result = []
    for _ in range(k):
        p = pred[-1].val if pred else float("-inf")
        s = succ[-1].val if succ else float("inf")
        if target - p <= s - target:
            result.append(p)
            node = pred.pop().left
            while node: pred.append(node); node = node.right
        else:
            result.append(s)
            node = succ.pop().right
            while node: succ.append(node); node = node.left
    return result`,
      steps: [
        {
          title: "Two stacks on one search path",
          body:
            "Since inorder is sorted, the answer is a window around the target. Instead of building the whole list, walk down once and remember the path in two stacks: `pred` for nodes ≤ target, `succ` for nodes > target.\n\nThe top of each stack is always the next value in that direction.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 5, 1, 3],
              states: { 0: "active" },
              caption: "index 0 = root 4 · 1 = 2 · 2 = 5 · 3 = 1 · 4 = 3",
            },
            { kind: "stack", label: "pred (≤ target)", items: [] },
            { kind: "stack", label: "succ (> target)", items: [] },
            {
              kind: "vars",
              items: [
                { name: "target", value: "3.714286" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "4 > 3.714286 → push to succ",
          body:
            "Compare the root with the target: `4 − 3.714286 = 0.285714 > 0`, so 4 is larger and goes on `succ`. Everything still smaller can only be in its left subtree, so `node = 4.left = 2`.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 5, 1, 3],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "3.714286",
              result: "0.285714",
              verdict: "too-big",
              verdictText: "positive → go left",
            },
            { kind: "stack", label: "succ (> target)", items: [{ value: "4", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "pred (≤ target)", items: [] },
          ],
        },
        {
          title: "2 ≤ 3.714286 → push to pred",
          body:
            "`2 − 3.714286 = −1.714286 ≤ 0`, so 2 belongs to `pred`. Its right subtree may hold values between 2 and the target, so `node = 2.right = 3`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 5, 1, 3],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "3.714286",
              result: "−1.714286",
              verdict: "too-small",
              verdictText: "≤ 0 → go right",
            },
            { kind: "stack", label: "pred (≤ target)", items: [{ value: "2", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "succ (> target)", items: [{ value: "4" }] },
          ],
        },
        {
          title: "3 ≤ 3.714286 → push to pred",
          body:
            "`3 − 3.714286 = −0.714286 ≤ 0` → push 3 on `pred`, then `node = 3.right = None`.\n\nThe walk is done. `pred` top = 3 (nearest below), `succ` top = 4 (nearest above).",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 5, 1, 3],
              states: { 0: "visited", 1: "visited", 4: "active" },
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "3.714286",
              result: "−0.714286",
              verdict: "too-small",
              verdictText: "≤ 0 → go right",
            },
            {
              kind: "stack",
              label: "pred (≤ target)",
              items: [{ value: "2" }, { value: "3", state: "active" }],
              topLabel: "top",
            },
            { kind: "stack", label: "succ (> target)", items: [{ value: "4", state: "active" }] },
          ],
        },
        {
          title: "Round 1: compute both gaps",
          body:
            "The candidates are the stack tops: p = 3 and s = 4. Measure both gaps before choosing:\n\n`3.714286 − 3 = 0.714286` and `4 − 3.714286 = 0.285714`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "gap to pred top", left: "3.714286", op: "−", right: "3", result: "0.714286" },
            { kind: "calc", label: "gap to succ top", left: "4", op: "−", right: "3.714286", result: "0.285714" },
            {
              kind: "stack",
              label: "pred (≤ target)",
              items: [{ value: "2" }, { value: "3", state: "compare" }],
            },
            { kind: "stack", label: "succ (> target)", items: [{ value: "4", state: "compare" }] },
          ],
        },
        {
          title: "4 is closer → append 4",
          body:
            "0.285714 < 0.714286, so the larger side wins: `result = [4]` and `succ.pop()` removes 4.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            { kind: "vars", items: [{ name: "p", value: "3" }, { name: "s", value: "4", state: "found" }, { name: "result", value: "[4]", state: "found" }] },
            {
              kind: "stack",
              label: "pred (≤ target)",
              items: [{ value: "2" }, { value: "3" }],
            },
            { kind: "stack", label: "succ (> target)", items: [{ value: "4", state: "found" }], topLabel: "popped" },
          ],
        },
        {
          title: "Refill succ: 4.right = 5",
          body:
            "After popping 4, its right subtree holds values just above 4. `node = 4.right = 5`, push it: `succ = [5]`.\n\nThis is what keeps the stack a “next larger” iterator without storing the whole array.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "tree (level order)",
              values: [4, 2, 5, 1, 3],
              states: { 2: "active", 0: "visited", 1: "visited", 4: "visited" },
            },
            {
              kind: "stack",
              label: "pred (≤ target)",
              items: [{ value: "2" }, { value: "3" }],
            },
            { kind: "stack", label: "succ (> target)", items: [{ value: "5", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Round 2: 3 vs 5",
          body:
            "Measure again: `3.714286 − 3 = 0.714286` and `5 − 3.714286 = 1.285714`.\n\nNow the left side is the closer one.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "gap to pred top", left: "3.714286", op: "−", right: "3", result: "0.714286" },
            { kind: "calc", label: "gap to succ top", left: "5", op: "−", right: "3.714286", result: "1.285714" },
            {
              kind: "stack",
              label: "pred (≤ target)",
              items: [{ value: "2" }, { value: "3", state: "compare" }],
            },
            { kind: "stack", label: "succ (> target)", items: [{ value: "5", state: "compare" }] },
          ],
        },
        {
          title: "3 wins → [4, 3]",
          body:
            "0.714286 < 1.285714 → append 3. `k = 2` picks are done, so return **[4, 3]**.\n\nOnly the search path (height h) is stored and exactly k pops happened: `O(h + k)` time, `O(h)` space.",
          pseudoLine: 8,
          codeLine: 23,
          visual: [
            { kind: "array", label: "result", values: [4, 3], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "[4, 3]", sub: "O(h + k) time · O(h) space" },
          ],
        },
      ],
    },
  ],
};
