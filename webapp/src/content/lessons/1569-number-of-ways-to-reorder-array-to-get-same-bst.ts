import type { Lesson } from "../../lib/types";

export const numberOfWaysToReorderArrayToGetSameBST: Lesson = {
  question: 1569,
  statement:
    "Given `nums`, a permutation of the values `1..n`, count how many different orderings of `nums` build exactly the same binary search tree as `nums` does. Return that count minus 1, modulo `10⁹ + 7` (the original ordering is always excluded).",
  example: {
    input: "nums = [3,4,5,1,2]",
    output: "5",
    explanation:
      "Root 3 must come first. The remaining values interleave the left pair [1,2] and the right pair [4,5] in C(4,2) = 6 ways, and each side keeps its own order. One of the 6 is the original, so 6 − 1 = 5.",
  },
  tags: ["Array", "Math", "Divide and Conquer", "Dynamic Programming", "Binary Search Tree", "Combinatorics"],
  approaches: [
    {
      id: "enumerate-permutations",
      name: "Enumerate every permutation",
      tagline: "Build the target BST, then try all n! orderings and count the ones that produce an identical tree.",
      time: "O(n! · n²)",
      space: "O(n²)",
      pseudocode: [
        "target = BST built from nums",
        "count = 0",
        "for each permutation p of nums:",
        "    if BST(p) == target: count += 1",
        "return (count - 1) % (10**9 + 7)",
      ],
      code: `from itertools import permutations

def num_of_ways(nums):
    def bst(order):
        if not order:
            return None
        root = order[0]
        left = [x for x in order[1:] if x < root]
        right = [x for x in order[1:] if x > root]
        return (root, bst(left), bst(right))

    target = bst(nums)
    count = sum(bst(p) == target for p in permutations(nums))
    return (count - 1) % (10**9 + 7)`,
      steps: [
        {
          title: "Build the target BST",
          body:
            "Insert the values left to right: 3 becomes the root, 4 and 5 are bigger so they hang right, 1 is smaller so it goes left, and 2 goes left of 3 but right of 1.\n\n`bst` serializes that shape as nested tuples `(root, left, right)`, so two trees are equal exactly when their tuples are equal.",
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 4, 5, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "root", index: 0 }],
            },
            {
              kind: "hash",
              label: "target BST",
              entries: [
                { key: "root", value: "3", state: "active" },
                { key: "3", value: "left 1 · right 4" },
                { key: "1", value: "right 2" },
                { key: "4", value: "right 5" },
              ],
            },
          ],
        },
        {
          title: "The original ordering always matches",
          body:
            "`permutations(nums)` starts the enumeration, and the first candidate builds exactly the tree we stored - it is the original order itself.\n\nSo `count` starts at 1. The final subtraction of 1 exists precisely to throw this guaranteed match away.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "array", label: "p", values: [3, 4, 5, 1, 2], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "vars", items: [{ name: "BST(p) == target", value: "True", state: "found" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "Try [3,4,5,2,1] - different tree",
          body:
            "Root 3, then 4 and 5 go right, but now 2 arrives before 1: the left subtree becomes 2 with a left child 1.\n\nThe target has 1 with a right child 2, so the tuples differ and `count` does not move.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "array", label: "p", values: [3, 4, 5, 2, 1], states: { 3: "compare", 4: "compare" } },
            {
              kind: "hash",
              label: "BST(p)",
              entries: [
                { key: "root", value: "3" },
                { key: "3", value: "left 2 · right 4" },
                { key: "2", value: "left 1", state: "active" },
                { key: "4", value: "right 5" },
              ],
            },
            { kind: "vars", items: [{ name: "BST(p) == target", value: "False", state: "muted" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "Try [3,1,4,2,5] - match",
          body:
            "This time the two sides are interleaved: 1 and 2 arrive in that order, and 4 and 5 arrive in that order. The left subtree is 1 with a right child 2, and the right subtree is 4 with a right child 5 - exactly the target.\n\n`count` becomes 2.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "array", label: "p", values: [3, 1, 4, 2, 5], states: { 1: "found", 3: "found", 2: "found", 4: "found" } },
            { kind: "vars", items: [{ name: "BST(p) == target", value: "True", state: "found" }, { name: "count", value: "2", state: "active" }] },
          ],
        },
        {
          title: "All 120 orderings: count = 6",
          body:
            "The loop runs over every permutation - 5! = 120 of them - and exactly six rebuild the target: the interleavings of [1,2] and [4,5] after the root 3, which is C(4,2) = 6.\n\nCorrect, but n! grows brutally: n = 20 would already be 2.4 quintillion trees.",
          pseudoLine: 4,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "The count is a hint",
            text: "6 = C(4,2): the two sides can be mixed arbitrarily as long as each keeps its own relative order. The next approach counts that directly.",
          },
          visual: [
            { kind: "vars", items: [{ name: "permutations", value: "120" }, { name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6 − 1 = 5",
          body:
            "Subtract the original ordering and reduce modulo 10⁹ + 7: `(6 - 1) % MOD = 5`.\n\nThe example output agrees, but the enumeration must be replaced by counting.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
            { kind: "answer", label: "return", value: "5", sub: "6 matching orders minus the original" },
          ],
        },
      ],
    },
    {
      id: "recursion-pascal",
      name: "Recursion + Pascal's triangle",
      tagline: "The root is fixed; count the interleavings of the two sides with a binomial, then recurse on each side.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "choose[i][j] = C(i, j), filled with Pascal's triangle",
        "dfs(values):",
        "    if len(values) <= 2: return 1",
        "    root = values[0]",
        "    left  = values after the root that are smaller",
        "    right = values after the root that are larger",
        "    ways = choose[len(left) + len(right)][len(left)]",
        "    return ways * dfs(left) * dfs(right) % MOD",
        "return (dfs(nums) - 1) % MOD",
      ],
      code: `MOD = 10**9 + 7

def num_of_ways(nums):
    n = len(nums)
    choose = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        choose[i][0] = 1
        for j in range(1, i + 1):
            choose[i][j] = (choose[i - 1][j - 1] + choose[i - 1][j]) % MOD

    def dfs(values):
        if len(values) <= 2:
            return 1
        root = values[0]
        left = [v for v in values[1:] if v < root]
        right = [v for v in values[1:] if v > root]
        ways = choose[len(left) + len(right)][len(left)]
        return ways * dfs(left) % MOD * dfs(right) % MOD

    return (dfs(nums) - 1) % MOD`,
      steps: [
        {
          title: "Pascal's triangle, row 4",
          body:
            "`choose[i][j]` is filled bottom-up: each entry is the sum of the two entries above it, so `choose[i][j] = C(i, j)`.\n\nFor n = 5 the largest row we can need is row 4: `[1, 4, 6, 4, 1]`.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "choose[4]",
              values: [1, 4, 6, 4, 1],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "found" },
              caption: "choose[4][j] = C(4, j)",
            },
            { kind: "vars", items: [{ name: "MOD", value: "10⁹ + 7" }] },
          ],
        },
        {
          title: "Root 3 splits the rest",
          body:
            "Every ordering starts with the root, and the root of `[3,4,5,1,2]` is 3. The values after it keep their order but split by size: `left = [1,2]`, `right = [4,5]`.\n\nA matching ordering must still see [1,2] in that order on the left and [4,5] in that order on the right - otherwise the subtrees change.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [3, 4, 5, 1, 2],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "compare", 4: "compare" },
              caption: "left candidates (compare) · right candidates (visited)",
            },
            {
              kind: "vars",
              items: [
                { name: "root", value: "3" },
                { name: "len(left)", value: "2" },
                { name: "len(right)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Interleave the sides: C(4,2) = 6",
          body:
            "After the root there are 4 positions. Choosing which 2 of them belong to the left values fixes everything: the left values fill them in order, the right values fill the rest in order.\n\nSo the number of interleavings is `choose[4][2] = 6`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "choose[4]",
              values: [1, 4, 6, 4, 1],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 2: "found" },
            },
            { kind: "calc", label: "ways", left: "choose[4][2]", op: "=", right: "", result: "6" },
          ],
        },
        {
          title: "Left side [1,2] → base case",
          body:
            "`dfs([1,2])` has only two values, so the base case returns 1: with two values the tree is a chain, the first value must stay first (it is the root), and exactly one ordering keeps it.\n\nThe recursion stops here - a two-value side can never be reordered.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            { kind: "array", label: "left", values: [1, 2], states: { 0: "muted", 1: "muted" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "values=[1,2] → base case", state: "active" },
                { name: "dfs", args: "values=[3,4,5,1,2]", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Right side [4,5] → 1 as well",
          body:
            "`dfs([4,5])` is the same situation: two values, base case, return 1.\n\nBoth sides contribute a factor of 1, so all the variety comes from the interleaving.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            { kind: "array", label: "right", values: [4, 5], states: { 0: "muted", 1: "muted" } },
            { kind: "vars", items: [{ name: "dfs([4,5])", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Multiply: 6 · 1 · 1 = 6",
          body:
            "The three factors combine: interleavings × ways for the left side × ways for the right side = `6 · 1 · 1 = 6`.\n\nModulo is applied at every multiplication so the numbers never grow.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "6 · 1", op: "·", right: "1", result: "6", verdict: "match", verdictText: "all orderings that keep the BST" },
          ],
        },
        {
          title: "Return 6 − 1 = 5",
          body:
            "The last line removes the original ordering and reduces mod 10⁹ + 7: `(6 - 1) % MOD = 5`.\n\nEach value is filtered once per level of the recursion, so the total is O(n²) time and O(n²) space for the table.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
            { kind: "answer", label: "return", value: "5", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "recursion-factorials",
      name: "Recursion + factorials",
      tagline: "The same recursion, but each binomial comes from factorial tables - O(n) memory instead of O(n²).",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "fact[i] = i! mod MOD",
        "inv_fact[n] = fact[n] ** (MOD - 2) mod MOD     # Fermat",
        "inv_fact[i - 1] = inv_fact[i] * i mod MOD",
        "choose(a, b) = fact[a] * inv_fact[b] * inv_fact[a - b] mod MOD",
        "dfs(values): split at the root, multiply choose(left + right, left) by both recursive counts",
        "return (dfs(nums) - 1) % MOD",
      ],
      code: `MOD = 10**9 + 7

def num_of_ways(nums):
    n = len(nums)
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv_fact = [1] * (n + 1)
    inv_fact[n] = pow(fact[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        inv_fact[i - 1] = inv_fact[i] * i % MOD

    def choose(a, b):
        return fact[a] * inv_fact[b] % MOD * inv_fact[a - b] % MOD

    def dfs(values):
        if len(values) <= 2:
            return 1
        left = [v for v in values[1:] if v < values[0]]
        right = [v for v in values[1:] if v > values[0]]
        ways = choose(len(left) + len(right), len(left))
        return ways * dfs(left) % MOD * dfs(right) % MOD

    return (dfs(nums) - 1) % MOD`,
      steps: [
        {
          title: "Factorials mod MOD",
          body:
            "Instead of a whole triangle, store one row of factorials: `fact[i] = i!` reduced mod 10⁹ + 7.\n\nFor n = 5: `[1, 1, 2, 6, 24, 120]`.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "fact",
              values: [1, 1, 2, 6, 24, 120],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "found" },
            },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "MOD", value: "10⁹ + 7" }] },
          ],
        },
        {
          title: "Invert n! with Fermat",
          body:
            "MOD is prime and n < MOD, so `fact[n]` is invertible: `inv_fact[n] = fact[n]^(MOD-2) mod MOD` by Fermat's little theorem. `pow` does that exponentiation in O(log MOD) multiplications.\n\nThe value is the modular inverse of 120 - not a small number, but it behaves exactly like 1/120 under the modulus.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "inv_fact[5]", left: "120", op: "^", right: "MOD − 2", result: "120⁻¹" },
            {
              kind: "array",
              label: "inv_fact (so far)",
              values: ["?", "?", "?", "?", "?", "120⁻¹"],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "found" },
            },
          ],
        },
        {
          title: "Walk the inverses down",
          body:
            "Since `inv_fact[i] = 1 / i!`, we get `inv_fact[i - 1] = inv_fact[i] * i`: multiplying by i cancels the i in i!. One downward loop fills the rest of the row.\n\nAfter it: `inv_fact[2] = 2⁻¹`, `inv_fact[4] = 24⁻¹`, and so on.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "inv_fact",
              values: ["1", "1", "2⁻¹", "6⁻¹", "24⁻¹", "120⁻¹"],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 2: "compare", 4: "compare" },
              caption: "each entry is the modular inverse of i!",
            },
          ],
        },
        {
          title: "choose(4,2) from the tables",
          body:
            "The binomial is now three lookups and two multiplications: `fact[4] · inv_fact[2] · inv_fact[2] = 24 · 2⁻¹ · 2⁻¹`.\n\nModular inverses multiply like fractions, so this is 24/4 = 6 - exactly `choose[4][2]` from the Pascal table.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "24 · 2⁻¹", op: "·", right: "2⁻¹", result: "6", verdict: "match", verdictText: "same C(4,2) as Pascal" },
            { kind: "vars", items: [{ name: "fact[4]", value: "24" }, { name: "inv_fact[2]", value: "2⁻¹" }] },
          ],
        },
        {
          title: "The DFS is unchanged: 6",
          body:
            "Root 3, left [1,2] and right [4,5] both hit the base case, so the product is `choose(4, 2) · 1 · 1 = 6`.\n\nOnly the combination source changed - the recursion is identical to the previous approach.",
          pseudoLine: 5,
          codeLine: 21,
          visual: [
            { kind: "calc", left: "6 · 1", op: "·", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "ways", value: "6", state: "active" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "`(6 - 1) % MOD = 5`. The time is still O(n²) (each level filters the arrays), but the memory is now O(n) instead of O(n²) - for n = 1000 that is a thousand entries instead of a million.",
          pseudoLine: 6,
          codeLine: 24,
          visual: [
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
            { kind: "answer", label: "return", value: "5", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
