import type { Lesson } from "../../lib/types";

export const sortIntegersByTheNumberOf1Bits: Lesson = {
  question: 1356,
  statement:
    "Given an integer array `arr`, sort it in ascending order by the number of `1`s in each number's binary representation. Numbers with the same number of `1`s are sorted ascending by value.",
  example: {
    input: "arr = [0,1,2,3,4,5,6,7,8]",
    output: "[0,1,2,4,8,3,5,6,7]",
    explanation:
      "0 has no 1-bits; 1, 2, 4 and 8 have one; 3, 5 and 6 have two; 7 has three. Ties are ordered by value.",
  },
  tags: ["Array", "Bit Manipulation", "Sorting"],
  approaches: [
    {
      id: "binary-string-sort",
      name: "Binary strings + sort",
      tagline: "Turn each number into a binary string, count the 1s, sort by (count, value).",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "ones(x) = bin(x).count('1')",
        "key(x) = (ones(x), x)",
        "return sorted(arr, key=key)",
      ],
      code: `def sort_by_bits(arr):
    def ones(x):
        return bin(x).count('1')
    return sorted(arr, key=lambda x: (ones(x), x))`,
      steps: [
        {
          title: "The key: (1-bits, value)",
          body:
            "The order is decided by a tuple `(number of 1-bits, value)`: the bit count comes first, and the value only breaks ties. Python compares tuples left to right, so this single key captures the whole rule.\n\nThe first component is computed by an `ones` helper - and the simplest way to count 1-bits is to render the number as a binary string and count the `'1'` characters.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              caption: "the canonical example - nine numbers to order",
            },
          ],
        },
        {
          title: "5 → '101' → 2",
          body:
            "`bin(5)` is `'101'`: three bits, and the `1`s sit in the 4s and 1s places. Counting the characters gives `ones(5) = 2`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bin(5)",
              chars: true,
              values: ["1", "0", "1"],
              states: { 0: "found", 2: "found" },
              indexLabels: [4, 2, 1],
              caption: "highlighted = bits that are 1",
            },
            { kind: "vars", items: [{ name: "ones(5)", value: "2", state: "found" }] },
          ],
        },
        {
          title: "8 → '1000' → 1",
          body:
            "`bin(8)` is `'1000'` - a single 1-bit, in the 8s place. So 8's key is `(1, 8)` while 3's key is `(2, 3)`.\n\nThe larger number gets the smaller key, because the bit count dominates.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bin(8)",
              chars: true,
              values: ["1", "0", "0", "0"],
              states: { 0: "found" },
              indexLabels: [8, 4, 2, 1],
            },
            { kind: "vars", items: [{ name: "ones(8)", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Keys for all nine numbers",
          body:
            "Run `ones` on every element and pair the count with the value. The table is the input rewritten in the language the sort understands.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "key = (ones, value)",
              entries: [
                { key: "0", value: "(0, 0)" },
                { key: "1", value: "(1, 1)" },
                { key: "2", value: "(1, 2)" },
                { key: "3", value: "(2, 3)" },
                { key: "4", value: "(1, 4)" },
                { key: "5", value: "(2, 5)" },
                { key: "6", value: "(2, 6)" },
                { key: "7", value: "(3, 7)" },
                { key: "8", value: "(1, 8)" },
              ],
            },
          ],
        },
        {
          title: "Tuple order: 8 before 3",
          body:
            "Compare `(1, 8)` with `(2, 3)`. The first components already differ - `1 < 2` - so the comparison stops there and 8 wins.\n\nThe second component only matters when the counts are equal, as in `(1, 2)` vs `(1, 4)`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "two candidates",
              values: [8, 3],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "key(8)", value: "(1, 8)" },
                { name: "key(3)", value: "(2, 3)" },
                { name: "smaller", value: "8", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sorted tuples",
          body:
            "Sorting the nine pairs gives `(0,0) (1,1) (1,2) (1,4) (1,8) (2,3) (2,5) (2,6) (3,7)`. Inside each bit-count group the values stay ascending.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "sorted keys",
              values: ["(0,0)", "(1,1)", "(1,2)", "(1,4)", "(1,8)", "(2,3)", "(2,5)", "(2,6)", "(3,7)"],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "group sizes: 1 · 4 · 3 · 1 - the 1-bit group is highlighted",
            },
          ],
        },
        {
          title: "Read back the values",
          body:
            "Keep the second component of every tuple: `[0, 1, 2, 4, 8, 3, 5, 6, 7]`.\n\nShort and correct - but building a string for every number costs time and memory, which the next approach avoids.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr (sorted)",
              values: [0, 1, 2, 4, 8, 3, 5, 6, 7],
              caption: "1 · 4 · 3 · 1 numbers per bit count",
            },
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 2, 4, 8, 3, 5, 6, 7]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "kernighan-popcount",
      name: "Popcount with n & (n−1)",
      tagline: "Clear the lowest 1-bit over and over - the number of rounds is the number of 1-bits.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "def popcount(n):",
        "    ones = 0",
        "    while n:",
        "        n = n & (n - 1)",
        "        ones += 1",
        "    return ones",
        "arr.sort(key=lambda x: (popcount(x), x))",
        "return arr",
      ],
      code: `def sort_by_bits(arr):
    def popcount(n):
        ones = 0
        while n:
            n &= n - 1
            ones += 1
        return ones
    arr.sort(key=lambda x: (popcount(x), x))
    return arr`,
      steps: [
        {
          title: "One AND clears one 1-bit",
          body:
            "`n - 1` flips the lowest 1-bit to 0 and every 0 below it to 1. ANDing with the original `n` keeps only bits that are 1 in both - so the lowest 1-bit disappears and nothing else changes.\n\nRepeat until `n` is 0: the number of rounds is exactly the number of 1-bits.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "n = 6",
              chars: true,
              values: ["1", "1", "0"],
              indexLabels: [4, 2, 1],
              caption: "6 = 4 + 2",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "ones", value: "0" },
              ],
            },
          ],
        },
        {
          title: "6 − 1 = 5",
          body:
            "`6 = 110₂`. Subtracting 1 borrows into the lowest 1-bit: that bit becomes 0 and the bits below it become 1, so `110₂ → 101₂ = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "n = 6",
              chars: true,
              values: ["1", "1", "0"],
              states: { 1: "active" },
              indexLabels: [4, 2, 1],
            },
            {
              kind: "array",
              label: "n − 1 = 5",
              chars: true,
              values: ["1", "0", "1"],
              states: { 1: "active", 2: "active" },
              indexLabels: [4, 2, 1],
            },
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
          ],
        },
        {
          title: "6 & 5 = 4",
          body:
            "Bit by bit: `1 & 1 = 1`, `1 & 0 = 0`, `0 & 1 = 0`, so `110₂ & 101₂ = 100₂ = 4`.\n\nExactly the lowest 1-bit was removed - one round complete.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "6", op: "&", right: "5", result: "4" },
            {
              kind: "array",
              label: "6 & 5 = 4",
              chars: true,
              values: ["1", "0", "0"],
              states: { 0: "found" },
              indexLabels: [4, 2, 1],
            },
          ],
        },
        {
          title: "Count the round: ones = 1",
          body:
            "A 1-bit disappeared, so increment the counter. Now `n = 4 = 100₂` - one more 1-bit left to clear.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "ones", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "4 − 1 = 3",
          body:
            "`4 = 100₂`; subtracting 1 drops the 4s bit and fills everything below with 1s: `011₂ = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "n = 4",
              chars: true,
              values: ["1", "0", "0"],
              states: { 0: "active" },
              indexLabels: [4, 2, 1],
            },
            {
              kind: "array",
              label: "n − 1 = 3",
              chars: true,
              values: ["0", "1", "1"],
              states: { 0: "active", 1: "active", 2: "active" },
              indexLabels: [4, 2, 1],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "4 & 3 = 0",
          body:
            "`100₂ & 011₂ = 000₂` - the last 1-bit is cleared and `n` becomes 0, so the loop is about to stop.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: "&", right: "3", result: "0" },
            {
              kind: "array",
              label: "4 & 3 = 0",
              chars: true,
              values: ["0", "0", "0"],
              indexLabels: [4, 2, 1],
            },
          ],
        },
        {
          title: "ones = 2 → return 2",
          body:
            "The `while n` test fails, so `popcount(6)` returns 2 - exactly what `bin(6).count('1')` gave, but without building a string.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "ones", value: "2", state: "found" },
                { name: "n", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Popcounts for all nine",
          body:
            "Each value is measured by how many rounds it survives. 0 needs none; `7 = 111₂` needs three.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "popcount(x)",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "1" },
                { key: "5", value: "2" },
                { key: "6", value: "2" },
                { key: "7", value: "3" },
                { key: "8", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Sort by (popcount, value)",
          body:
            "Same key as before, now computed with bit tricks instead of strings: `arr.sort(key=lambda x: (popcount(x), x))`. Python's sort is stable and compares the tuples left to right.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "before", values: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
            {
              kind: "array",
              label: "after",
              values: [0, 1, 2, 4, 8, 3, 5, 6, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "the five smallest keys first",
            },
          ],
        },
        {
          title: "Return the sorted array",
          body:
            "`arr` is sorted in place and returned - no extra list, no binary strings.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 2, 4, 8, 3, 5, 6, 7]",
              sub: "O(n log n) time · sort in place",
            },
          ],
        },
      ],
    },
    {
      id: "bucket-by-popcount",
      name: "Bucket by bit count",
      tagline: "Distribute numbers into 32 buckets indexed by popcount, sort each bucket, then concatenate.",
      time: "O(n log n) worst case",
      space: "O(n)",
      pseudocode: [
        "buckets = [[] for _ in range(32)]",
        "for x in arr:",
        "    buckets[bin(x).count('1')].append(x)",
        "result = []",
        "for bucket in buckets:",
        "    result.extend(sorted(bucket))",
        "return result",
      ],
      code: `def sort_by_bits(arr):
    buckets = [[] for _ in range(32)]
    for x in arr:
        buckets[bin(x).count('1')].append(x)
    result = []
    for bucket in buckets:
        result.extend(sorted(bucket))
    return result`,
      steps: [
        {
          title: "One bucket per bit count",
          body:
            "A number with `k` 1-bits belongs in bucket `k`. At most 32 bit positions exist, so 32 empty lists cover every possible count.\n\nNothing is compared while filling - each number simply lands in its group.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr", values: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "0", value: "[]", state: "muted" },
                { key: "1", value: "[]", state: "muted" },
                { key: "2", value: "[]", state: "muted" },
                { key: "3", value: "[]", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "buckets 4..31", value: "[] (unused here)" }] },
          ],
        },
        {
          title: "5 lands in bucket 2",
          body:
            "`bin(5) = '101'` has two 1-bits, so `buckets[2].append(5)`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "bin(5)",
              chars: true,
              values: ["1", "0", "1"],
              states: { 0: "found", 2: "found" },
              indexLabels: [4, 2, 1],
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "0", value: "[]", state: "muted" },
                { key: "1", value: "[]", state: "muted" },
                { key: "2", value: "[5]", state: "new" },
                { key: "3", value: "[]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "All nine bucketed",
          body:
            "Processing the whole array gives `0: [0]`, `1: [1, 2, 4, 8]`, `2: [3, 5, 6]`, `3: [7]`.\n\nEach bucket keeps the arrival order of its numbers - which is not necessarily sorted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "0", value: "[0]", state: "active" },
                { key: "1", value: "[1, 2, 4, 8]", state: "active" },
                { key: "2", value: "[3, 5, 6]", state: "active" },
                { key: "3", value: "[7]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Why sort inside a bucket",
          body:
            "Example 2 is `[1024, 512, ..., 2, 1]` - every value has one bit, so all of them land in the same bucket in decreasing order. Concatenating without sorting would return them backwards.\n\nSo each bucket is sorted before it is appended: `sorted(bucket)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "bucket 1 for example 2",
              values: [1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1],
              caption: "arrival order - decreasing",
            },
            {
              kind: "array",
              label: "after sorted()",
              values: [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
              },
              caption: "ascending - ties resolved by value",
            },
          ],
        },
        {
          title: "Concatenate the buckets",
          body:
            "Walking buckets 0 to 31 and extending the result gives `[0] + [1, 2, 4, 8] + [3, 5, 6] + [7]`.\n\nEmpty buckets contribute nothing, so the whole array comes out ordered by bit count.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [0, 1, 2, 4, 8, 3, 5, 6, 7],
              caption: "bucket 0 · bucket 1 · bucket 2 · bucket 3",
            },
          ],
        },
        {
          title: "Return the result",
          body:
            "The final list is ordered by bit count, and by value inside each count - exactly the answer. Filling the buckets costs O(n); only the per-bucket sorts cost comparisons.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[0, 1, 2, 4, 8, 3, 5, 6, 7]",
              sub: "O(n log n) worst case · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
