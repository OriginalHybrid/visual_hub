import type { Lesson } from "../../lib/types";

export const uniqueBST: Lesson = {
  question: 96,
  statement:
    "Given an integer `n`, return the number of structurally unique binary search trees that store exactly the values `1..n`. The BST ordering fixes where every value goes, so only the shape of the tree varies.",
  example: {
    input: "n = 3",
    output: "5",
    explanation:
      "Root 1 leaves a 2-node right subtree (2 shapes), root 2 splits into two 1-node sides (1 shape), root 3 leaves a 2-node left subtree (2 shapes): 2 + 1 + 2 = 5.",
  },
  tags: ["Math", "Dynamic Programming", "Tree", "Binary Search Tree"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Pick a root, recurse on the left and right sizes, multiply and add - with no memory.",
      time: "O(3^n)",
      space: "O(n)",
      pseudocode: [
        "def num_trees(nodes):",
        "    if nodes <= 1: return 1",
        "    total = 0",
        "    for root in 1..nodes:",
        "        total += num_trees(root - 1) * num_trees(nodes - root)",
        "    return total",
        "return num_trees(n)",
      ],
      code: `def num_trees(n):
    if n <= 1:
        return 1
    total = 0
    for root in range(1, n + 1):
        total += num_trees(root - 1) * num_trees(n - root)
    return total`,
      steps: [
        {
          title: "Try root = 1",
          body:
            "Every BST has exactly one root. Choosing `root` decides everything else: `root - 1` values are smaller and go left, `n - root` values are larger and go right - and each side is itself a smaller BST problem.\n\nStart with `n = 3` and `root = 1`: compute the two side sizes before recursing.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "num_trees(3)", args: "root = 1", state: "active" }],
            },
            { kind: "calc", label: "left size", left: "root − 1", op: "=", right: "1 − 1", result: "0" },
            { kind: "calc", label: "right size", left: "n − root", op: "=", right: "3 − 1", result: "2" },
            { kind: "vars", items: [{ name: "root", value: "1" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "The left call hits the base case",
          body:
            "The product is evaluated left to right, so `num_trees(0)` runs first. Zero nodes means only one possible tree - the empty tree - so the base case returns 1 immediately.\n\nThe empty tree is a real tree shape; that is why `num_trees(0) = 1` and not 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "num_trees(0)", args: "nodes ≤ 1 → base case", state: "active" },
                { name: "num_trees(3)", args: "waiting for the product", state: "waiting" },
              ],
            },
            { kind: "calc", label: "base case", left: "num_trees(0)", op: "→", right: "empty tree", result: "1" },
          ],
        },
        {
          title: "num_trees(2): root 1 gives 1·1",
          body:
            "Now the right call, `num_trees(2)`, runs its own loop. With `root = 1` it needs `num_trees(0) · num_trees(1)`: both are base cases, so the product is `1 · 1 = 1`.\n\nTwo nodes can always form a chain down-left or a chain down-right - this first root counts one of them.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "num_trees(2)", args: "root = 1", state: "active" },
                { name: "num_trees(3)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "num_trees(0) · num_trees(1)", op: "=", right: "1 · 1", result: "1" },
            { kind: "vars", items: [{ name: "total (inside 2)", value: "1" }] },
          ],
        },
        {
          title: "num_trees(2): root 2 gives the other",
          body:
            "The second root of the 2-node problem gives `num_trees(1) · num_trees(0) = 1 · 1 = 1` as well, so `num_trees(2)` returns `1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "num_trees(2)", args: "root = 2 → return 2", state: "returning" },
                { name: "num_trees(3)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "num_trees(1) · num_trees(0)", op: "=", right: "1 · 1", result: "1" },
            { kind: "calc", left: "total", op: "=", right: "1 + 1", result: "2" },
          ],
        },
        {
          title: "Root 1 contributes 1 × 2 = 2",
          body:
            "Back at the top: `num_trees(0) · num_trees(2) = 1 · 2 = 2`. Those are the two shapes rooted at 1 - both have an empty left side and a 2-node right side.\n\n`total` becomes 2 and the loop moves to `root = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "num_trees(3)", args: "root = 1 done", state: "active" }],
            },
            { kind: "calc", left: "num_trees(0) · num_trees(2)", op: "=", right: "1 · 2", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "2" }, { name: "root", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Root 2 contributes 1 × 1 = 1",
          body:
            "`root = 2` splits 3 nodes into 1 left and 1 right: `num_trees(1) · num_trees(1) = 1 · 1 = 1` - the single balanced shape.\n\n`total` becomes `2 + 1 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "num_trees(3)", args: "root = 2 done", state: "active" }],
            },
            { kind: "calc", left: "num_trees(1) · num_trees(1)", op: "=", right: "1 · 1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "3" }, { name: "root", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Root 3 recomputes num_trees(2)",
          body:
            "`root = 3` needs `num_trees(2) · num_trees(0)`. But `num_trees(2)` was already solved for root 1 - and this recursion has no memory, so the whole 2-node loop runs again: `2 · 1 = 2`, `total = 5`.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "num_trees(2) is solved twice for n = 3, and the waste explodes with n. Storing each answer once is the next approach.",
          },
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "num_trees(2)", args: "solved again for root 3", state: "active" },
                { name: "num_trees(3)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", left: "num_trees(2) · num_trees(0)", op: "=", right: "2 · 1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "Return num_trees(3) = 5",
          body:
            "The loop finishes and returns `total = 5` - the five shapes for n = 3: two rooted at 1, one at 2, two at 3.\n\nCorrect, but the call tree grows roughly like 3^n. The next approach computes each `num_trees(k)` exactly once.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "2 + 1 + 2 for n = 3" }],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "Fill a table of answers for 0, 1, 2, ... nodes so every subproblem is solved once.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "counts = [1, 1]",
        "for nodes in 2..n:",
        "    total = 0",
        "    for left in 0..nodes-1:",
        "        right = nodes - 1 - left",
        "        total += counts[left] * counts[right]",
        "    counts.append(total)",
        "return counts[n]",
      ],
      code: `def num_trees(n):
    counts = [1, 1]
    for nodes in range(2, n + 1):
        total = 0
        for left in range(nodes):
            right = nodes - 1 - left
            total += counts[left] * counts[right]
        counts.append(total)
    return counts[n]`,
      steps: [
        {
          title: "Seed the base cases",
          body:
            "`counts[k]` stores the answer for k nodes. The two smallest answers are known without any work: `counts[0] = 1` (the empty tree) and `counts[1] = 1` (a single node).\n\nEverything larger is built from these two values.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [1, 1],
              indexLabels: ["0", "1"],
              states: { 0: "found", 1: "found" },
              caption: "counts[k] = number of BSTs with k nodes",
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "nodes = 2, left = 0",
          body:
            "For 2 nodes, put `left = 0` nodes on the left of the root - then `right = nodes - 1 - left = 2 - 1 - 0 = 1` on the right. The number of trees for this split is `counts[0] · counts[1] = 1 · 1 = 1`.\n\n`total` starts at 0 and becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [1, 1],
              indexLabels: ["0", "1"],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", label: "right", left: "right", op: "=", right: "2 − 1 − 0", result: "1" },
            { kind: "calc", label: "contribution", left: "counts[0]", op: "·", right: "counts[1]", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
          ],
        },
        {
          title: "nodes = 2, left = 1 → append 2",
          body:
            "The other root position: `left = 1`, `right = 2 - 1 - 1 = 0`, contribution `counts[1] · counts[0] = 1 · 1 = 1`. `total` becomes `1 + 1 = 2`.\n\nStore it: `counts[2] = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [1, 1, 2],
              indexLabels: ["0", "1", "2"],
              states: { 1: "compare", 0: "compare", 2: "found" },
            },
            { kind: "calc", left: "counts[1]", op: "·", right: "counts[0]", result: "1" },
            { kind: "calc", label: "total", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "nodes = 3, left = 0",
          body:
            "Now 3 nodes. `left = 0` leaves `right = 2`, so the contribution is `counts[0] · counts[2] = 1 · 2 = 2` - exactly the two shapes rooted at 1.\n\n`total = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [1, 1, 2],
              indexLabels: ["0", "1", "2"],
              states: { 0: "compare", 2: "compare" },
            },
            { kind: "calc", left: "counts[0]", op: "·", right: "counts[2]", result: "2" },
            { kind: "vars", items: [{ name: "left", value: "0" }, { name: "right", value: "2" }, { name: "total", value: "2" }] },
          ],
        },
        {
          title: "nodes = 3, left = 1",
          body:
            "`left = 1` leaves `right = 1`: `counts[1] · counts[1] = 1 · 1 = 1` - the balanced shape. `total` becomes `2 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [1, 1, 2],
              indexLabels: ["0", "1", "2"],
              states: { 1: "compare" },
            },
            { kind: "calc", left: "counts[1]", op: "·", right: "counts[1]", result: "1" },
            { kind: "vars", items: [{ name: "left", value: "1" }, { name: "right", value: "1" }, { name: "total", value: "3" }] },
          ],
        },
        {
          title: "nodes = 3, left = 2 → append 5",
          body:
            "`left = 2`, `right = 0`: `counts[2] · counts[0] = 2 · 1 = 2`. `total = 3 + 2 = 5`, and `counts[3] = 5` is appended.\n\nEvery value in `counts` was computed once - the exponential recomputation is gone.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [1, 1, 2, 5],
              indexLabels: ["0", "1", "2", "3"],
              states: { 2: "compare", 0: "compare", 3: "found" },
            },
            { kind: "calc", left: "counts[2]", op: "·", right: "counts[0]", result: "2" },
            { kind: "calc", label: "total", left: "3", op: "+", right: "2", result: "5" },
          ],
        },
        {
          title: "Return counts[3] = 5",
          body:
            "The outer loop ends at `nodes = n`, so `counts[n]` already holds the answer: 5.\n\nThe table has n + 1 entries, each costing O(n) inner steps - O(n²) time and O(n) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "counts (final)",
              values: [1, 1, 2, 5],
              indexLabels: ["0", "1", "2", "3"],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "catalan-binomial",
      name: "Catalan number",
      tagline: "The recurrence is the Catalan recurrence - evaluate its closed form with two binomial coefficients.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def choose(a, b):",
        "    count = 1",
        "    for i in 1..b:",
        "        count = count * (a - i + 1) // i",
        "    return count",
        "return choose(2n, n) - choose(2n, n - 1)",
      ],
      code: `def num_trees(n):
    def choose(a, b):
        count = 1
        for i in range(1, b + 1):
            count = count * (a - i + 1) // i
        return count
    return choose(2 * n, n) - choose(2 * n, n - 1)`,
      steps: [
        {
          title: "The count is a Catalan number",
          body:
            "The recurrence `C(n) = Σ C(left) · C(right)` is the Catalan recurrence, and its closed form is `C_n = choose(2n, n) - choose(2n, n - 1)`.\n\nFor `n = 3` that is `choose(6, 3) - choose(6, 2)`. Compute each binomial with a running product - no table needed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "2n", value: "6" }] },
            { kind: "calc", label: "the formula", left: "choose(6, 3)", op: "−", right: "choose(6, 2)", result: "?" },
          ],
        },
        {
          title: "choose(6, 3), i = 1",
          body:
            "`choose(6, 3)` starts with `count = 1`. At `i = 1`: `count = 1 · (6 - 1 + 1) // 1 = 1 · 6 // 1 = 6`.\n\nThe division is exact at every step, so integer arithmetic never loses precision.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "a", value: "6" }, { name: "b", value: "3" }, { name: "i", value: "1" }] },
            { kind: "calc", left: "1 · 6", op: "//", right: "1", result: "6" },
          ],
        },
        {
          title: "i = 2: 6 · 5 // 2",
          body:
            "`count = 6 · (6 - 2 + 1) // 2 = 6 · 5 // 2 = 15`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "count", value: "6" }] },
            { kind: "calc", left: "6 · 5", op: "//", right: "2", result: "15" },
          ],
        },
        {
          title: "i = 3: 15 · 4 // 3 = 20",
          body:
            "`count = 15 · 4 // 3 = 20`. The loop ends (b = 3), so `choose(6, 3) = 20`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "i", value: "3" }, { name: "count", value: "15" }] },
            { kind: "calc", left: "15 · 4", op: "//", right: "3", result: "20" }],
        },
        {
          title: "choose(6, 2), i = 1",
          body:
            "The second binomial resets `count = 1`. At `i = 1`: `1 · 6 // 1 = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "a", value: "6" }, { name: "b", value: "2" }, { name: "i", value: "1" }] },
            { kind: "calc", left: "1 · 6", op: "//", right: "1", result: "6" },
          ],
        },
        {
          title: "i = 2: 6 · 5 // 2 = 15",
          body:
            "`count = 6 · 5 // 2 = 15`, and the loop ends (b = 2). So `choose(6, 2) = 15`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "count", value: "6" }] },
            { kind: "calc", left: "6 · 5", op: "//", right: "2", result: "15" }],
        },
        {
          title: "Subtract: 20 − 15 = 5",
          body:
            "Both binomials are ready, so the formula gives `20 - 15 = 5` - the same answer the DP table produced, in O(n) time and O(1) space.\n\nEquivalent form: `C_n = choose(2n, n) // (n + 1) = 20 // 4 = 5`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "20", op: "−", right: "15", result: "5", verdict: "match", verdictText: "matches the DP answer" },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
