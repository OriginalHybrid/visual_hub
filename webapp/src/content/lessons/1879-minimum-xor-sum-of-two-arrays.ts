import type { Lesson } from "../../lib/types";

export const minimumXORSumOfTwoArrays: Lesson = {
  question: 1879,
  statement:
    "You are given two integer arrays `nums1` and `nums2` of length `n`. Create a permutation of `nums2`, pair `nums1[i]` with the permutation's `i`-th element, and XOR each pair. Return the minimum possible sum of these XOR values.",
  example: {
    input: "nums1 = [1, 2], nums2 = [2, 3]",
    output: "2",
    explanation: "Pair 1 with 3 and 2 with 2: (1 ^ 3) + (2 ^ 2) = 2 + 0 = 2. The other order gives (1 ^ 2) + (2 ^ 3) = 3 + 1 = 4.",
  },
  tags: ["Array", "Dynamic Programming", "Bitmask", "Bit Manipulation"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every permutation of nums2, score each pairing, keep the smallest sum.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "best = ∞",
        "for perm in permutations(nums2):",
        "    total = 0",
        "    for a, b in zip(nums1, perm):",
        "        total += a ^ b",
        "    best = min(best, total)",
        "return best",
      ],
      code: `from itertools import permutations
def min_xor_sum(nums1, nums2):
    best = float("inf")
    for perm in permutations(nums2):
        total = 0
        for a, b in zip(nums1, perm):
            total += a ^ b
        best = min(best, total)
    return best`,
      steps: [
        {
          title: "Every ordering is a candidate",
          body:
            "We may reorder `nums2` freely, so the search space is every permutation of it. For each ordering, pair it position by position with `nums1` and add up the XORs.\n\nWith `n = 2` there are only `2! = 2` orderings. `best` starts at infinity so the first finished sum always replaces it.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], caption: "fixed order" },
            { kind: "array", label: "nums2", values: [2, 3], caption: "we choose its order" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "orderings", value: "2" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Order (2, 3): first pair 1 ^ 2",
          body:
            "Take the ordering `[2, 3]`. The first pair is `nums1[0] = 1` with `2`. XOR works bit by bit: `1 = 01`, `2 = 10` - the bits disagree in both positions, so both become 1: `01 ^ 10 = 11 = 3`.\n\n`total` starts at 0, so after this pair `total = 0 + 3 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], states: { 0: "active" } },
            { kind: "array", label: "perm", values: [2, 3], states: { 0: "active" } },
            { kind: "calc", left: "1 (01)", op: "^", right: "2 (10)", result: "3 (11)" },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
          ],
        },
        {
          title: "Second pair: 2 ^ 3",
          body:
            "Next pair: `2 = 10` with `3 = 11`. The high bits agree (1 ^ 1 = 0) and the low bits differ (0 ^ 1 = 1), so `10 ^ 11 = 01 = 1`.\n\nAdd it: `total = 3 + 1 = 4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "perm", values: [2, 3], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "2 (10)", op: "^", right: "3 (11)", result: "1 (01)" },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "best = min(∞, 4) = 4",
          body:
            "The ordering is exhausted, so the running total is compared with `best`: `4 < ∞`, so `best` becomes 4.\n\nOne candidate down, one to go.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "perm", values: [2, 3], states: { 0: "found", 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Order (3, 2): 1 ^ 3",
          body:
            "Swap the ordering to `[3, 2]` and reset `total = 0`. First pair: `1 = 01` with `3 = 11` - only the low bit differs, so `01 ^ 11 = 10 = 2`.\n\n`total = 0 + 2 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], states: { 0: "active" } },
            { kind: "array", label: "perm", values: [3, 2], states: { 0: "active" } },
            { kind: "calc", left: "1 (01)", op: "^", right: "3 (11)", result: "2 (10)" },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "Second pair: 2 ^ 2 = 0",
          body:
            "`2 ^ 2`: the two numbers are identical, so every bit cancels - `10 ^ 10 = 00 = 0`.\n\n`total = 2 + 0 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "perm", values: [3, 2], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "2 (10)", op: "^", right: "2 (10)", result: "0 (00)" },
            { kind: "vars", items: [{ name: "total", value: "2" }] },
          ],
        },
        {
          title: "best = min(4, 2) = 2",
          body:
            "`2 < 4`, so `best` improves to 2. No ordering is left to try.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Why this does not scale",
            text: "n = 14 would mean 14! ≈ 87 billion orderings, each costing 14 XORs. The constraints stop at n = 14 because the next approach is exponential but tiny, not factorial.",
          },
          visual: [
            { kind: "array", label: "perm", values: [3, 2], states: { 0: "found", 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The winning pairing is `[3, 2]`: `1 ^ 3 = 2` and `2 ^ 2 = 0`, total 2.\n\nEvery permutation was scored - correct, but the cost grows factorially.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], states: { 0: "found", 1: "found" } },
            { kind: "array", label: "best perm", values: [3, 2], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "1 ^ 3 + 2 ^ 2 = 2 + 0" },
          ],
        },
      ],
    },
    {
      id: "memo-assignment",
      name: "Memoized assignment",
      tagline: "Decide nums1's elements one at a time, remember each (index, used-mask) answer.",
      time: "O(n · 2^n)",
      space: "O(2^n)",
      pseudocode: [
        "memo = {}",
        "assign(i, mask):   # nums1[i:] left, mask = used nums2",
        "    if i == n: return 0",
        "    if (i, mask) in memo: return memo[(i, mask)]",
        "    best = ∞",
        "    for j in range(n):",
        "        if j is not used in mask:",
        "            best = min(best, (nums1[i] ^ nums2[j]) + assign(i + 1, mask | (1 << j)))",
        "    memo[(i, mask)] = best",
        "    return best",
        "return assign(0, 0)",
      ],
      code: `def min_xor_sum(nums1, nums2):
    n = len(nums2)
    memo = {}
    def assign(i, mask):
        if i == n:
            return 0
        if (i, mask) in memo:
            return memo[(i, mask)]
        best = float("inf")
        for j in range(n):
            if not mask & (1 << j):
                best = min(best, (nums1[i] ^ nums2[j]) + assign(i + 1, mask | (1 << j)))
        memo[(i, mask)] = best
        return best
    return assign(0, 0)`,
      steps: [
        {
          title: "Memoize the suffix problem",
          body:
            "Define `assign(i, mask)`: the cheapest XOR sum for `nums1[i:]` when the `nums2` elements in `mask` are already used. The full problem is `assign(0, 0)`.\n\nA state's answer never changes, so `memo` stores it the first time it is computed.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "assign(0, 00)", args: "i = 0 · mask = 00", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "(i, mask) → best" },
            { kind: "array", label: "nums1", values: [1, 2] },
            { kind: "array", label: "nums2", values: [2, 3] },
          ],
        },
        {
          title: "assign(0, 00): try j = 0",
          body:
            "From `(0, 00)` the loop tries every free `nums2` element. `j = 0` is free: this pair costs `1 ^ 2 = 3`, and the rest of the problem becomes `assign(1, 01)`.\n\nCompute the XOR first, then descend.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign(1, 01)", args: "i = 1 · mask = 01", state: "active" },
                { name: "assign(0, 00)", args: "waiting on j = 0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "^", right: "2", result: "3" },
            { kind: "array", label: "nums1", values: [1, 2], states: { 0: "active" } },
            { kind: "array", label: "nums2", values: [2, 3], states: { 0: "compare" } },
          ],
        },
        {
          title: "assign(1, 01): only j = 1",
          body:
            "Mask `01` means `nums2[0]` is taken, so the only free choice is `j = 1`: `2 ^ 3 = 1`.\n\nDescend again into `assign(2, 11)` - the mask now has both bits.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign(2, 11)", args: "i = 2 · mask = 11", state: "active" },
                { name: "assign(1, 01)", args: "waiting on j = 1", state: "waiting" },
                { name: "assign(0, 00)", args: "waiting on j = 0", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "^", right: "3", result: "1" },
            { kind: "array", label: "nums2", values: [2, 3], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "assign(2, 11): base case",
          body:
            "`i == n` means every element of `nums1` has been placed - nothing is left to add, so the call returns 0.\n\nThis leaf is what lets the recursion unwind.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign(2, 11)", args: "i = n → return 0", state: "returning" },
                { name: "assign(1, 01)", args: "waiting", state: "waiting" },
                { name: "assign(0, 00)", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "2" }, { name: "i", value: "2" }] },
          ],
        },
        {
          title: "Unwind: best = 1 + 0 = 1",
          body:
            "The leaf returned 0, so `assign(1, 01)` computes `best = min(∞, 1 + 0) = 1`, writes `memo[(1, 01)] = 1`, and returns 1 to its caller.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            { kind: "hash", label: "memo", entries: [{ key: "(1, 01)", value: "1", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign(1, 01)", args: "returns 1", state: "returning" },
                { name: "assign(0, 00)", args: "waiting on j = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Top level: 3 + 1 = 4, then j = 1",
          body:
            "The first candidate is `3 + 1 = 4`, so `best = 4` for now. Next `j = 1`: `1 ^ 3 = 2`, and we descend into `assign(1, 10)`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "calc", left: "1", op: "^", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign(1, 10)", args: "i = 1 · mask = 10", state: "active" },
                { name: "assign(0, 00)", args: "waiting on j = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "assign(1, 10) solves to 0",
          body:
            "Mask `10` means `nums2[1]` is taken, so the only choice is `j = 0`: `2 ^ 2 = 0`.\n\nThe base case returns 0 again, so `best = min(∞, 0 + 0) = 0` and `memo[(1, 10)] = 0`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "^", right: "2", result: "0" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 01)", value: "1" },
                { key: "(1, 10)", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back at the top: min(4, 2 + 0) = 2",
          body:
            "`assign(1, 10)` returned 0, so the second candidate is `2 + 0 = 2` - better than 4. `memo[(0, 00)] = 2` is stored.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "0", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 01)", value: "1" },
                { key: "(1, 10)", value: "0" },
                { key: "(0, 00)", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return assign(0, 0) = 2",
          body:
            "The top call returns 2. Each `(i, mask)` is solved at most once - in this 2-element example nothing repeats, but from `n = 3` on the same state is reached by different orderings and the memo starts paying off.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(1, 01)", value: "1" },
                { key: "(1, 10)", value: "0" },
                { key: "(0, 00)", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n · 2^n) time · O(2^n) states" },
          ],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP",
      tagline: "Fill dp[mask] bottom-up: mask is the set of nums2 elements already matched.",
      time: "O(n · 2^n)",
      space: "O(2^n)",
      pseudocode: [
        "dp[0] = 0, every other dp[mask] = ∞",
        "for mask in 0 .. (1 << n) - 1:",
        "    i = popcount(mask)          # nums1 elements already placed",
        "    for j in 0 .. n - 1:",
        "        if bit j is free in mask:",
        "            cost = dp[mask] + (nums1[i] ^ nums2[j])",
        "            dp[mask | (1 << j)] = min(dp[mask | (1 << j)], cost)",
        "return dp[(1 << n) - 1]",
      ],
      code: `def min_xor_sum(nums1, nums2):
    n = len(nums2)
    dp = [float("inf")] * (1 << n)
    dp[0] = 0
    for mask in range(1 << n):
        i = bin(mask).count("1")
        for j in range(n):
            if not mask & (1 << j):
                cost = dp[mask] + (nums1[i] ^ nums2[j])
                dp[mask | (1 << j)] = min(dp[mask | (1 << j)], cost)
    return dp[(1 << n) - 1]`,
      steps: [
        {
          title: "A mask = the nums2 elements used",
          body:
            "`dp[mask]` is the minimum XOR sum when the `nums2` elements in `mask` are matched with the first `popcount(mask)` elements of `nums1`. Bit `j` of the mask means `nums2[j]` is taken.\n\nStart with `dp[0] = 0` (nothing matched, cost 0) and every other state at infinity.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], caption: "matched in order 0, 1, ..." },
            { kind: "array", label: "nums2", values: [2, 3], caption: "bit 0 = 2 · bit 1 = 3" },
            {
              kind: "array",
              label: "dp",
              values: ["0", "∞", "∞", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 0: "active" },
              caption: "index = mask in binary",
            },
          ],
        },
        {
          title: "mask = 00 → i = 0",
          body:
            "No elements used yet, so `i = popcount(00) = 0` and the next element of `nums1` to match is `1`.\n\nBoth `j = 0` and `j = 1` are free from this state.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums1", values: [1, 2], pointers: [{ name: "i", index: 0 }], states: { 0: "active" } },
            { kind: "array", label: "nums2", values: [2, 3], caption: "both free" },
            {
              kind: "array",
              label: "dp",
              values: ["0", "∞", "∞", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              pointers: [{ name: "mask", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "mask", value: "00" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "j = 0: 1 ^ 2 = 3 → dp[01] = 3",
          body:
            "Try `j = 0`: the XOR is `1 ^ 2 = 3`, so the candidate cost is `dp[00] + 3 = 0 + 3 = 3`.\n\nWrite it into the state that used `nums2[0]`: `dp[01] = min(∞, 3) = 3`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums2", values: [2, 3], states: { 0: "compare" } },
            { kind: "calc", left: "1", op: "^", right: "2", result: "3" },
            {
              kind: "array",
              label: "dp",
              values: ["0", "3", "∞", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              pointers: [{ name: "mask", index: 0 }],
              states: { 0: "active", 1: "found" },
            },
          ],
        },
        {
          title: "j = 1: 1 ^ 3 = 2 → dp[10] = 2",
          body:
            "`j = 1` is free too: `1 ^ 3 = 2`, so `dp[10] = min(∞, 0 + 2) = 2`.\n\nMask `00` is done - both of its successors are written.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums2", values: [2, 3], states: { 0: "visited", 1: "compare" } },
            { kind: "calc", left: "1", op: "^", right: "3", result: "2" },
            {
              kind: "array",
              label: "dp",
              values: ["0", "3", "2", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              pointers: [{ name: "mask", index: 0 }],
              states: { 0: "active", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "mask = 01 → i = 1",
          body:
            "Move to `mask = 01`: one element of `nums2` is used, so one element of `nums1` is placed. `i = popcount(01) = 1`, and the next to match is `nums1[1] = 2`.\n\nOnly `j = 1` is still free.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2],
              pointers: [{ name: "i", index: 1 }],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "array", label: "nums2", values: [2, 3], states: { 0: "found", 1: "active" } },
            {
              kind: "array",
              label: "dp",
              values: ["0", "3", "2", "∞"],
              indexLabels: ["00", "01", "10", "11"],
              pointers: [{ name: "mask", index: 1 }],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "mask", value: "01" }, { name: "i", value: "1" }] },
          ],
        },
        {
          title: "j = 1: 2 ^ 3 = 1 → cost 3 + 1 = 4",
          body:
            "Pair `nums1[1] = 2` with `nums2[1] = 3`: `2 ^ 3 = 1`. Reaching `mask = 01` already cost `dp[01] = 3`, so the candidate is `3 + 1 = 4` and `dp[11] = min(∞, 4) = 4`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums2", values: [2, 3], states: { 0: "visited", 1: "compare" } },
            { kind: "calc", left: "2", op: "^", right: "3", result: "1" },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "array",
              label: "dp",
              values: ["0", "3", "2", "4"],
              indexLabels: ["00", "01", "10", "11"],
              pointers: [{ name: "mask", index: 1 }],
              states: { 1: "active", 3: "found" },
            },
          ],
        },
        {
          title: "mask = 10 → i = 1 again",
          body:
            "`mask = 10` also has one bit set: `i = 1` again, but now `nums2[0]` is the free element.\n\nDifferent mask, same row of `nums1` - exactly why the DP keys on the mask and not on the order of choices.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2],
              pointers: [{ name: "i", index: 1 }],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "array", label: "nums2", values: [2, 3], states: { 0: "active", 1: "found" } },
            {
              kind: "array",
              label: "dp",
              values: ["0", "3", "2", "4"],
              indexLabels: ["00", "01", "10", "11"],
              pointers: [{ name: "mask", index: 2 }],
              states: { 2: "active" },
            },
            { kind: "vars", items: [{ name: "mask", value: "10" }, { name: "i", value: "1" }] },
          ],
        },
        {
          title: "j = 0: 2 ^ 2 = 0 → dp[11] = min(4, 2)",
          body:
            "`2 ^ 2 = 0`, so the candidate is `dp[10] + 0 = 2 + 0 = 2`. Compare with the 4 already stored: `2 < 4`, so `dp[11]` improves to 2.\n\nThe same final state received two candidates and keeps the cheaper - that is the whole point of the DP.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums2", values: [2, 3], states: { 0: "compare", 1: "visited" } },
            { kind: "calc", left: "2", op: "^", right: "2", result: "0" },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2" },
            {
              kind: "array",
              label: "dp",
              values: ["0", "3", "2", "2"],
              indexLabels: ["00", "01", "10", "11"],
              pointers: [{ name: "mask", index: 2 }],
              states: { 2: "active", 3: "found" },
            },
          ],
        },
        {
          title: "Return dp[11] = 2",
          body:
            "Every mask has been expanded, and the full mask `11` holds the best total: 2. It corresponds to `1 ^ 3 + 2 ^ 2 = 2 + 0 = 2`.\n\nEach state is visited once and tries `n` transitions: `O(n · 2^n)` time, `O(2^n)` memory.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "3", "2", "2"],
              indexLabels: ["00", "01", "10", "11"],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n · 2^n) time · O(2^n) space" },
          ],
        },
      ],
    },
  ],
};
