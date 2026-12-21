import type { Lesson } from "../../lib/types";

export const rangeSumQueryMutable: Lesson = {
  question: 307,
  statement:
    "Design a class `NumArray` over an integer array `nums`. `update(i, val)` changes `nums[i]` to `val`, and `sumRange(i, j)` returns the sum of `nums[i..j]` inclusive. Both operations are called many times, so they should be fast.",
  example: {
    input: "nums = [1, 3, 5]; sumRange(0, 2); update(1, 2); sumRange(0, 2)",
    output: "9, then 8",
    explanation: "1 + 3 + 5 = 9. After update(1, 2) the array is [1, 2, 5] and 1 + 2 + 5 = 8.",
  },
  tags: ["Array", "Design", "Binary Indexed Tree", "Segment Tree"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Keep the array, add the range on every query. Updates are instant, queries are linear.",
      time: "update O(1), sumRange O(n)",
      space: "O(1)",
      pseudocode: [
        "class NumArray:",
        "    def __init__(nums): self.nums = nums",
        "    def update(i, val): self.nums[i] = val",
        "    def sumRange(i, j): return sum(self.nums[i .. j])",
      ],
      code: `class NumArray:
    def __init__(self, nums):
        self.nums = nums

    def update(self, i, val):
        self.nums[i] = val

    def sumRange(self, i, j):
        return sum(self.nums[i:j + 1])`,
      steps: [
        {
          title: "Store the plain array",
          body:
            "The literal solution: keep `nums` exactly as given. `update` is a single assignment and `sumRange` just walks the requested slice.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5], caption: "three elements" },
            {
              kind: "vars",
              items: [
                { name: "update", value: "O(1)" },
                { name: "sumRange", value: "O(n)" },
              ],
            },
          ],
        },
        {
          title: "sumRange(0, 2): add 1 + 3",
          body:
            "The query sums `nums[0..2]`. First pair: `1 + 3 = 4`. Both cells are highlighted because both are being read.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 2 },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "4 + 5 = 9 → return 9",
          body: "Add the running total to the last element: `4 + 5 = 9`, so `sumRange(0, 2)` returns `9`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9", verdict: "match", verdictText: "sumRange(0, 2) = 9" },
          ],
        },
        {
          title: "update(1, 2): one write",
          body:
            "The update is trivial: `nums[1] = 2` overwrites the old 3. No other structure exists, so there is nothing else to fix.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 5],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "old", value: "3", state: "muted" },
                { name: "new", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "sumRange(0, 2) again: 1 + 2",
          body:
            "The next query rescans from scratch: `1 + 2 = 3`. Nothing was cached, so the previous query does not help.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 5],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "3 + 5 = 8 → return 8",
          body:
            "Finish the sum: `3 + 5 = 8`.\n\nCorrect, but every query is O(n) - with 10⁴ elements and 10⁴ queries that is 10⁸ additions. The next approaches precompute to make queries cheaper.",
          pseudoLine: 4,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The imbalance",
            text: "Updates are O(1) but queries are O(n). A structure that shares the work between both is the goal.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 5],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "3", op: "+", right: "5", result: "8", verdict: "match", verdictText: "sumRange(0, 2) = 8" },
            { kind: "answer", label: "return", value: "8", sub: "after update · first query was 9" },
          ],
        },
      ],
    },
    {
      id: "sqrt-decomposition",
      name: "Sqrt decomposition",
      tagline: "Split the array into blocks of √n and keep each block's sum - a cheap middle ground.",
      time: "update O(1), sumRange O(√n)",
      space: "O(√n)",
      pseudocode: [
        "size = floor(sqrt(n)) + 1",
        "blocks[k] = sum of nums in block k",
        "update(i, val):",
        "    blocks[i // size] += val - nums[i]",
        "    nums[i] = val",
        "sumRange(i, j):",
        "    total = 0",
        "    while i <= j and i is not block-aligned: total += nums[i]; i += 1",
        "    while a full block fits: total += blocks[i // size]; i += size",
        "    while i <= j: total += nums[i]; i += 1",
        "    return total",
      ],
      code: `class NumArray:
    def __init__(self, nums):
        self.nums = nums
        self.size = int(len(nums) ** 0.5) + 1
        self.blocks = [0] * ((len(nums) + self.size - 1) // self.size)
        for k, v in enumerate(nums):
            self.blocks[k // self.size] += v

    def update(self, i, val):
        self.blocks[i // self.size] += val - self.nums[i]
        self.nums[i] = val

    def sumRange(self, i, j):
        total, size = 0, self.size
        while i <= j and i % size:
            total += self.nums[i]
            i += 1
        while i + size - 1 <= j:
            total += self.blocks[i // size]
            i += size
        while i <= j:
            total += self.nums[i]
            i += 1
        return total`,
      steps: [
        {
          title: "Block size: floor(√3) + 1 = 2",
          body:
            "Group the array into blocks of about √n. With `n = 3`, `size = floor(1.73) + 1 = 2`, so the blocks are `[1, 3]` and `[5]`.\n\nA query then touches at most two partial blocks plus a handful of whole ones.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5], window: { from: 0, to: 1 }, caption: "block 0 = indices 0..1" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "size", value: "2" },
                { name: "blocks", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Block sums: [1 + 3, 5] = [4, 5]",
          body:
            "Each element is added into its block's bucket: `blocks[0] = 1 + 3 = 4` and `blocks[1] = 5`. Building costs one pass, O(n).",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "blocks", values: [4, 5], states: { 0: "active", 1: "active" }, caption: "one sum per block" },
          ],
        },
        {
          title: "sumRange(0, 2): i = 0 is aligned",
          body:
            "The query starts with `i = 0`. The first loop adds single elements only until `i` sits on a block boundary - and 0 is already aligned (`0 % 2 == 0`), so it does nothing.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5], pointers: [{ name: "i", index: 0 }], window: { from: 0, to: 2 } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "2" },
                { name: "i % 2", value: "0 → aligned", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Take whole block 0: total = 4",
          body:
            "`i = 0` and a full block fits (`0 + 2 - 1 = 1 ≤ 2`), so add the stored sum at once: `total = blocks[0] = 4`, then jump `i = 2`.\n\nOne addition replaces reading two elements.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5], states: { 0: "muted", 1: "muted" }, pointers: [{ name: "i", index: 0 }], window: { from: 0, to: 2 } },
            { kind: "array", label: "blocks", values: [4, 5], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "total", value: "4" }] },
          ],
        },
        {
          title: "Tail: 4 + 5 = 9 → return 9",
          body:
            "`i = 2` is past the last full block, so the tail loop adds the remaining elements one by one: `4 + 5 = 9`.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5], states: { 0: "visited", 1: "visited", 2: "compare" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9", verdict: "match", verdictText: "sumRange(0, 2) = 9" },
          ],
        },
        {
          title: "update(1, 2): delta = 2 − 3 = −1",
          body:
            "For an update, compute the change first: `val - nums[1] = 2 - 3 = -1`.\n\nOnly the block containing index 1 needs to know about it.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5], states: { 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", left: "2", op: "−", right: "3", result: "−1" },
          ],
        },
        {
          title: "block 0: 4 − 1 = 3, nums[1] = 2",
          body:
            "Apply the delta to the block sum: `blocks[0] = 4 + (-1) = 3`, then write `nums[1] = 2`. Both structures stay consistent in O(1).",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 5], states: { 1: "found" } },
            { kind: "array", label: "blocks", values: [3, 5], states: { 0: "found" } },
            { kind: "calc", left: "4", op: "+", right: "−1", result: "3" },
          ],
        },
        {
          title: "Query again: 3 + 5 = 8",
          body:
            "The second `sumRange(0, 2)` reuses the corrected block: `blocks[0] = 3` for `[1, 2]`, then the tail `+ 5` gives `8`.\n\nEach query reads at most O(√n) blocks and elements - much better than O(n) when the array is long.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 5], states: { 0: "visited", 1: "visited", 2: "compare" }, window: { from: 0, to: 2 } },
            { kind: "array", label: "blocks", values: [3, 5], states: { 0: "active" } },
            { kind: "calc", left: "3", op: "+", right: "5", result: "8", verdict: "match", verdictText: "sumRange(0, 2) = 8" },
            { kind: "answer", label: "return", value: "8", sub: "O(√n) per query · O(1) per update" },
          ],
        },
      ],
    },
    {
      id: "fenwick",
      name: "Fenwick tree (BIT)",
      tagline: "A binary indexed tree stores partial sums so both update and query touch only O(log n) nodes.",
      time: "update O(log n), sumRange O(log n)",
      space: "O(n)",
      pseudocode: [
        "add(i, delta):",
        "    i += 1                        # BIT is 1-indexed",
        "    while i <= n:",
        "        bit[i] += delta",
        "        i += i & -i               # jump to the next node that covers i",
        "prefix(i):",
        "    i += 1",
        "    total = 0",
        "    while i > 0:",
        "        total += bit[i]",
        "        i -= i & -i               # strip the lowest set bit",
        "    return total",
        "build: for each k: add(k, nums[k])",
        "update(i, val): add(i, val - nums[i]); nums[i] = val",
        "sumRange(i, j): return prefix(j) - prefix(i - 1)",
      ],
      code: `class NumArray:
    def __init__(self, nums):
        self.nums = nums
        self.bit = [0] * (len(nums) + 1)
        for i, v in enumerate(nums):
            self.add(i, v)

    def add(self, i, delta):
        i += 1
        while i < len(self.bit):
            self.bit[i] += delta
            i += i & -i

    def prefix(self, i):
        i, total = i + 1, 0
        while i > 0:
            total += self.bit[i]
            i -= i & -i
        return total

    def update(self, i, val):
        self.add(i, val - self.nums[i])
        self.nums[i] = val

    def sumRange(self, i, j):
        return self.prefix(j) - self.prefix(i - 1)`,
      steps: [
        {
          title: "1-indexed tree over 3 slots",
          body:
            "A Fenwick tree (`bit`) uses the same indices as `nums`, but shifted by one: `bit[1]` corresponds to `nums[0]`, `bit[2]` to `nums[1]`, and so on. `bit[0]` is unused.\n\nEach node stores the sum of a range that ends at its index - the range size is the lowest set bit of the index.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5] },
            { kind: "array", label: "bit", values: [0, 0, 0], indexLabels: ["1", "2", "3"] },
          ],
        },
        {
          title: "add(0, 1): 1 climbs 1 → 2 → 4",
          body:
            "Inserting `nums[0] = 1` starts at `i = 0 + 1 = 1`: add 1 to `bit[1]`, then `i += lowbit(1) = 1` → 2: add 1 to `bit[2]`, then `i = 4` is out of range and the climb stops.\n\nBoth nodes that cover index 1 received the value.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5], states: { 0: "active" } },
            { kind: "array", label: "bit", values: [1, 1, 0], indexLabels: ["1", "2", "3"], states: { 0: "active", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1 → 2 → 4" },
                { name: "delta", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "add(1, 3): bit[2] = 1 + 3 = 4",
          body:
            "For `nums[1] = 3`, start at `i = 2`: `bit[2] += 3` → 4, then `i += lowbit(2) = 2` → 4, out of range.\n\n`bit[2]` now holds `nums[0] + nums[1] = 1 + 3`.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "bit", values: [1, 4, 0], indexLabels: ["1", "2", "3"], states: { 1: "active" } },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "add(2, 5): bit[3] = 5",
          body:
            "For `nums[2] = 5`, start at `i = 3`: `bit[3] += 5` → 5, then `i += lowbit(3) = 1` → 4, stop.\n\nThe tree is built.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5], states: { 0: "visited", 1: "visited", 2: "active" } },
            { kind: "array", label: "bit", values: [1, 4, 5], indexLabels: ["1", "2", "3"], states: { 2: "active" } },
          ],
        },
        {
          title: "What each node covers",
          body:
            "Node `i` covers `i - lowbit(i) + 1 .. i`: `bit[1]` covers `nums[0]`, `bit[2]` covers `nums[0..1]`, `bit[3]` covers `nums[2]`.\n\nThat is why an update touches exactly the nodes whose ranges contain the index, and a prefix sum touches exactly the nodes that tile `0..i`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "coverage",
              entries: [
                { key: "bit[1]", value: "nums[0]" },
                { key: "bit[2]", value: "nums[0..1]" },
                { key: "bit[3]", value: "nums[2]" },
              ],
            },
          ],
        },
        {
          title: "prefix(2): total += bit[3] = 5",
          body:
            "`sumRange(0, 2)` is `prefix(2) - prefix(-1)`. The prefix starts at `i = 2 + 1 = 3` and adds `bit[3] = 5`, then strips the lowest bit: `i = 3 - 1 = 2`.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "array", label: "bit", values: [1, 4, 5], indexLabels: ["1", "2", "3"], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "vars", items: [{ name: "total", value: "5" }, { name: "i", value: "2" }] },
          ],
        },
        {
          title: "i = 2: total = 5 + 4 = 9",
          body:
            "Add `bit[2] = 4`, then `i = 2 - 2 = 0` ends the loop: `prefix(2) = 9`.\n\nOnly two nodes were read instead of three elements - and for a long array it would be about log₂ n nodes.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "array", label: "bit", values: [1, 4, 5], indexLabels: ["1", "2", "3"], states: { 1: "active", 2: "visited" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "calc", left: "5", op: "+", right: "4", result: "9" },
          ],
        },
        {
          title: "prefix(−1) = 0 → 9 − 0 = 9",
          body:
            "For `i = -1` the loop never runs (`i + 1 = 0`), so `prefix(-1) = 0` and the first query returns `9 - 0 = 9`.",
          pseudoLine: 15,
          codeLine: 26,
          visual: [
            { kind: "calc", left: "9", op: "−", right: "0", result: "9", verdict: "match", verdictText: "sumRange(0, 2) = 9" },
          ],
        },
        {
          title: "update(1, 2): delta = 2 − 3 = −1",
          body:
            "Updates are stored as a difference: `delta = new - old = 2 - 3 = -1`.\n\nComputing the delta first means the tree only ever needs `add`.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [
            { kind: "array", label: "nums", values: [1, 3, 5], states: { 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", left: "2", op: "−", right: "3", result: "−1" },
          ],
        },
        {
          title: "add(1, −1): bit[2] = 4 − 1 = 3",
          body:
            "The delta climbs the same path as before: `i = 2` → `bit[2] = 4 - 1 = 3`, then `i = 4` stops. Finally `nums[1] = 2`.\n\nThe tree is corrected *before* any query runs.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 5], states: { 1: "found" } },
            { kind: "array", label: "bit", values: [1, 3, 5], indexLabels: ["1", "2", "3"], states: { 1: "active" } },
            { kind: "calc", left: "4", op: "+", right: "−1", result: "3" },
          ],
        },
        {
          title: "Query: bit[3] + bit[2] = 5 + 3 = 8",
          body:
            "The second `sumRange(0, 2)` walks the same two nodes with the updated values: `5 + 3 = 8`, and `prefix(-1) = 0` again, so it returns `8`.\n\nBoth operations cost O(log n) - the balanced choice for a workload with many updates and many queries.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "array", label: "bit", values: [1, 3, 5], indexLabels: ["1", "2", "3"], states: { 1: "active", 2: "active" } },
            { kind: "calc", left: "5", op: "+", right: "3", result: "8", verdict: "match", verdictText: "sumRange(0, 2) = 8" },
            { kind: "answer", label: "return", value: "8", sub: "O(log n) per update and query" },
          ],
        },
      ],
    },
  ],
};
