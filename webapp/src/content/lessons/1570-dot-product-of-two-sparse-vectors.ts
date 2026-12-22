import type { Lesson } from "../../lib/types";

export const dotProductOfTwoSparseVectors: Lesson = {
  question: 1570,
  statement:
    "Design a class `SparseVector` that stores a sparse vector and computes its dot product with another one. `SparseVector(nums)` receives the dense list; `dotProduct(vec)` returns the sum of `nums1[i] * nums2[i]` over all indexes. Since most entries are zero, store only the non-zero ones.",
  example: {
    input: "nums1 = [1,0,0,2,3], nums2 = [0,3,0,4,0]",
    output: "8",
    explanation: "1·0 + 0·3 + 0·0 + 2·4 + 3·0 = 8 - only index 3 has non-zeros on both sides.",
  },
  tags: ["Array", "Hash Table", "Two Pointers", "Design"],
  approaches: [
    {
      id: "dense-scan",
      name: "Dense scan",
      tagline: "Store the vectors exactly as given and multiply index by index.",
      time: "O(n) per call",
      space: "O(n)",
      pseudocode: [
        "SparseVector(nums):",
        "    self.nums = nums            # keep every entry, zeros included",
        "dotProduct(vec):",
        "    total = 0",
        "    for i in range(len(self.nums)):",
        "        total += self.nums[i] * vec.nums[i]",
        "    return total",
      ],
      code: `class SparseVector:
    def __init__(self, nums):
        self.nums = nums

    def dotProduct(self, vec):
        total = 0
        for i in range(len(self.nums)):
            total += self.nums[i] * vec.nums[i]
        return total`,
      steps: [
        {
          title: "Keep the vectors dense",
          body:
            "The dot product pairs entries by index - `v1[i] * v2[i]` - and sums the products. The simplest class stores the input list untouched, zeros and all, and loops over every index.\n\n`v1 = [1, 0, 0, 2, 3]` and `v2 = [0, 3, 0, 4, 0]`, both length 5.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "v1", values: [1, 0, 0, 2, 3] },
            { kind: "array", label: "v2", values: [0, 3, 0, 4, 0] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 × 0 = 0",
          body:
            "Multiply the entries that share index 0: `1 × 0 = 0`. `total` stays 0.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "v1",
              values: [1, 0, 0, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "v2",
              values: [0, 3, 0, 4, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "×", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 0 × 3 = 0",
          body:
            "`0 × 3 = 0` - a zero on the left kills the product no matter what the right side holds.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "v1",
              values: [1, 0, 0, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "v2",
              values: [0, 3, 0, 4, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "×", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 2: 0 × 0 = 0",
          body:
            "Both entries are zero: `0 × 0 = 0`. Two zeros, still one wasted multiplication.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "v1",
              values: [1, 0, 0, 2, 3],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "v2",
              values: [0, 3, 0, 4, 0],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "0", op: "×", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 3: 2 × 4 = 8",
          body:
            "The first index where both entries are non-zero: `2 × 4 = 8`. `total` becomes 8 - this is the only product that will matter.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "v1",
              values: [1, 0, 0, 2, 3],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "v2",
              values: [0, 3, 0, 4, 0],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "2", op: "×", right: "4", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "new" }] },
          ],
        },
        {
          title: "i = 4: 3 × 0 = 0",
          body:
            "`3 × 0 = 0` - now the right side is zero. `total` stays 8 and the loop ends.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "v1",
              values: [1, 0, 0, 2, 3],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "v2",
              values: [0, 3, 0, 4, 0],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "3", op: "×", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "8" }] },
          ],
        },
        {
          title: "Return 8",
          body:
            "Only one of the five products mattered - the one where both factors were non-zero. With vectors of length 10⁶ holding a handful of non-zeros, almost every multiplication is wasted work. That is exactly what the next two approaches fix.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "v1",
              values: [1, 0, 0, 2, 3],
              states: { 3: "found" },
            },
            {
              kind: "array",
              label: "v2",
              values: [0, 3, 0, 4, 0],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "8", sub: "only index 3 contributed" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers on non-zero pairs",
      tagline: "Compact each vector to (index, value) pairs and walk both sorted lists together.",
      time: "O(nnz₁ + nnz₂) per call",
      space: "O(nnz₁ + nnz₂)",
      pseudocode: [
        "SparseVector(nums):",
        "    pairs = [(i, v) for i, v in enumerate(nums) if v]",
        "dotProduct(vec):",
        "    p = q = total = 0",
        "    while p < len(self.pairs) and q < len(vec.pairs):",
        "        i, v = self.pairs[p]",
        "        j, w = vec.pairs[q]",
        "        if i == j:",
        "            total += v * w",
        "            p += 1; q += 1",
        "        elif i < j:",
        "            p += 1",
        "        else:",
        "            q += 1",
        "    return total",
      ],
      code: `class SparseVector:
    def __init__(self, nums):
        self.pairs = [(i, v) for i, v in enumerate(nums) if v]

    def dotProduct(self, vec):
        p = q = total = 0
        while p < len(self.pairs) and q < len(vec.pairs):
            i, v = self.pairs[p]
            j, w = vec.pairs[q]
            if i == j:
                total += v * w
                p += 1
                q += 1
            elif i < j:
                p += 1
            else:
                q += 1
        return total`,
      steps: [
        {
          title: "Keep only non-zero pairs",
          body:
            "Each vector becomes a list of `(index, value)` pairs, in increasing index order - zeros carry no information for a product, so they are dropped.\n\n`v1 → [(0, 1), (3, 2), (4, 3)]` (3 pairs) and `v2 → [(1, 3), (3, 4)]` (2 pairs).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "v1",
              values: [1, 0, 0, 2, 3],
              states: { 1: "muted", 2: "muted" },
              caption: "zeros are dropped",
            },
            {
              kind: "array",
              label: "v2",
              values: [0, 3, 0, 4, 0],
              states: { 0: "muted", 2: "muted", 4: "muted" },
            },
            {
              kind: "hash",
              label: "v1 pairs (index → value)",
              entries: [
                { key: "0", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "v2 pairs (index → value)",
              entries: [
                { key: "1", value: "3" },
                { key: "3", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Compare indexes 0 and 1",
          body:
            "`p` and `q` sit on the first pair of each list. The indexes differ - `0 == 1` is False - so there is no product here. To decide who moves, compare them: `0 < 1`, so the left list is behind.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "v1 pairs",
              entries: [
                { key: "0", value: "1", state: "active" },
                { key: "3", value: "2" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "v2 pairs",
              entries: [
                { key: "1", value: "3", state: "active" },
                { key: "3", value: "4" },
              ],
            },
            { kind: "calc", left: "0", op: "==", right: "1", result: "False" },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True" },
          ],
        },
        {
          title: "Advance p → 1",
          body:
            "Index 0 cannot match anything later in `v2` either - `v2`'s indexes only grow, and 1 is already larger. So `(0, 1)` is discarded forever and `p` moves on.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "v1 pairs",
              entries: [
                { key: "0", value: "1", state: "muted" },
                { key: "3", value: "2", state: "active" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "v2 pairs",
              entries: [
                { key: "1", value: "3", state: "active" },
                { key: "3", value: "4" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "1", state: "new" },
                { name: "q", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare indexes 3 and 1",
          body:
            "`3 == 1` is False, and this time `3 < 1` is False too - so the right list is the one that is behind.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "v1 pairs",
              entries: [
                { key: "0", value: "1", state: "muted" },
                { key: "3", value: "2", state: "active" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "v2 pairs",
              entries: [
                { key: "1", value: "3", state: "active" },
                { key: "3", value: "4" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "1", result: "False" },
            { kind: "calc", left: "3", op: "<", right: "1", result: "False" },
          ],
        },
        {
          title: "Advance q → 1",
          body:
            "`(1, 3)` is too small to ever meet index 3 or 4, so it is discarded and `q` moves on. Both pointers now sit on index 3.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "v1 pairs",
              entries: [
                { key: "0", value: "1", state: "muted" },
                { key: "3", value: "2", state: "active" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "v2 pairs",
              entries: [
                { key: "1", value: "3", state: "muted" },
                { key: "3", value: "4", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "1" },
                { name: "q", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Compare indexes 3 and 3 → equal",
          body:
            "`3 == 3` is True: both pairs describe the same index, so they can be multiplied together.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "v1 pairs",
              entries: [
                { key: "0", value: "1", state: "muted" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "v2 pairs",
              entries: [
                { key: "1", value: "3", state: "muted" },
                { key: "3", value: "4", state: "found" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match", verdictText: "same index → multiply" },
          ],
        },
        {
          title: "Multiply 2 × 4 = 8",
          body:
            "`v * w = 2 × 4 = 8`, added to `total`. Both pointers advance past the matched pair.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "v1 pairs",
              entries: [
                { key: "0", value: "1", state: "muted" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "v2 pairs",
              entries: [
                { key: "1", value: "3", state: "muted" },
                { key: "3", value: "4", state: "found" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "4", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "new" }] },
          ],
        },
        {
          title: "q = 2 → loop ends",
          body:
            "`q = 2` reaches `len(v2.pairs) = 2`, so the `while` condition fails. The leftover pair `(4, 3)` is never touched - `v2` has nothing at index 4 or beyond. The dot product is 8.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "v1 pairs",
              entries: [
                { key: "0", value: "1", state: "muted" },
                { key: "3", value: "2", state: "muted" },
                { key: "4", value: "3", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "v2 pairs",
              entries: [
                { key: "1", value: "3", state: "muted" },
                { key: "3", value: "4", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "q", value: "2" },
                { name: "while", value: "q = len(v2) → stop", state: "muted" },
                { name: "total", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Return 8",
          body:
            "Every comparison advanced at least one pointer, so there are at most `nnz₁ + nnz₂` pointer steps. Here: 3 loop iterations for the two vectors instead of 5 index-by-index multiplications - and the gap grows with vector length.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "8", sub: "O(nnz₁ + nnz₂) time" },
          ],
        },
      ],
    },
    {
      id: "hash-map",
      name: "Hash map of non-zeros",
      tagline: "Store index → value in a dict, then iterate the smaller dict and probe the other one.",
      time: "O(min(nnz₁, nnz₂)) per call on average",
      space: "O(nnz₁ + nnz₂)",
      pseudocode: [
        "SparseVector(nums):",
        "    lookup = {i: v for i, v in enumerate(nums) if v}",
        "dotProduct(vec):",
        "    if len(self.lookup) > len(vec.lookup):",
        "        swap self and vec        # iterate the smaller map",
        "    total = 0",
        "    for i, v in self.lookup:",
        "        if i in vec.lookup:",
        "            total += v * vec.lookup[i]",
        "    return total",
      ],
      code: `class SparseVector:
    def __init__(self, nums):
        self.lookup = {i: v for i, v in enumerate(nums) if v}

    def dotProduct(self, vec):
        if len(self.lookup) > len(vec.lookup):
            self, vec = vec, self          # iterate the smaller map
        return sum(v * vec.lookup[i] for i, v in self.lookup.items() if i in vec.lookup)`,
      steps: [
        {
          title: "Store non-zeros in a dict",
          body:
            "A dictionary keeps the same information as the pair list, but answers \"what is at index `i`?\" in O(1) instead of a walk.\n\n`lookup1 = {0: 1, 3: 2, 4: 3}` and `lookup2 = {1: 3, 3: 4}`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "lookup1 (v1)",
              entries: [
                { key: "0", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "3" },
              ],
            },
            {
              kind: "hash",
              label: "lookup2 (v2)",
              entries: [
                { key: "1", value: "3" },
                { key: "3", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Which map is smaller? 3 > 2",
          body:
            "Iterating a map and probing the other one costs one lookup per entry. Probing entries that the other map does not even contain is wasted work, so always iterate the smaller map - here `lookup2` with 2 entries.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "len(lookup1) > len(lookup2)", left: "3", op: ">", right: "2", result: "True", verdict: "too-big", verdictText: "v1 is larger → swap so v2 is iterated" },
            {
              kind: "vars",
              items: [
                { name: "len(lookup1)", value: "3" },
                { name: "len(lookup2)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Swap: iterate v2, probe v1",
          body:
            "`self, vec = vec, self` rebinds the local names: from now on `self` is the 2-entry map and `vec` the 3-entry one. Every probe is an O(1) membership test in the bigger map.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "self.lookup (iterate)",
              entries: [
                { key: "1", value: "3", state: "new" },
                { key: "3", value: "4", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "vec.lookup (probe)",
              entries: [
                { key: "0", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Entry (1, 3): is 1 present? No",
          body:
            "Take the first entry of the smaller map: `i = 1, v = 3`. The membership test `1 in vec.lookup` is False, so the entry contributes nothing and is skipped - without ever multiplying.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "self.lookup",
              entries: [
                { key: "1", value: "3", state: "active" },
                { key: "3", value: "4" },
              ],
            },
            {
              kind: "hash",
              label: "vec.lookup",
              entries: [
                { key: "0", value: "1", state: "muted" },
                { key: "3", value: "2", state: "muted" },
                { key: "4", value: "3", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "i in vec.lookup", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Entry (3, 4): 3 is present → 8",
          body:
            "Next entry: `i = 3, v = 4`. Now `3 in vec.lookup` is True, and the stored value there is 2, so the product is `4 × 2 = 8`.",
          pseudoLine: 9,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "self.lookup",
              entries: [
                { key: "1", value: "3", state: "muted" },
                { key: "3", value: "4", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "vec.lookup",
              entries: [
                { key: "0", value: "1", state: "muted" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "3", state: "muted" },
              ],
            },
            { kind: "calc", left: "4", op: "×", right: "2", result: "8" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Return 8",
          body:
            "Only 2 entries were probed - the size of the smaller map - instead of 5. Construction is O(n) per vector; each dot product is O(min(nnz₁, nnz₂)) on average, with O(nnz₁ + nnz₂) space.",
          pseudoLine: 10,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "8", sub: "2 probes instead of 5 multiplications" },
          ],
        },
      ],
    },
  ],
};
