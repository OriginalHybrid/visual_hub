import type { Lesson } from "../../lib/types";

export const findTheKthLargestInteger: Lesson = {
  question: 1985,
  statement:
    "You are given an array of strings `nums` and an integer `k`. Each string represents a non-negative integer without leading zeros. Return the string that represents the k-th largest integer in `nums` - duplicate numbers count as separate entries.",
  example: {
    input: 'nums = ["3","6","7","10"], k = 4',
    output: '"3"',
    explanation: "Sorted from largest to smallest: 10, 7, 6, 3 - the 4th largest is 3.",
  },
  tags: ["Array", "String", "Sorting", "Heap (Priority Queue)", "Quickselect"],
  approaches: [
    {
      id: "sort-as-ints",
      name: "Sort as integers",
      tagline: "Convert every string to a number, sort descending, read index k - 1.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "values = [int(s) for s in nums]",
        "sort values from largest to smallest",
        "return str(values[k - 1])        # k is 1-based",
      ],
      code: `def kth_largest_number(nums, k):
    values = sorted((int(s) for s in nums), reverse=True)
    return str(values[k - 1])`,
      steps: [
        {
          title: "Strings → integers",
          body:
            "`nums` holds text, not numbers, so convert each entry with `int(s)`: `\"3\"` becomes 3 and `\"10\"` becomes 10.\n\nOnly now can we compare them numerically - as text, `\"10\"` would sort before `\"3\"`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums (strings)", values: ["3", "6", "7", "10"] },
            {
              kind: "array",
              label: "values (ints)",
              values: [3, 6, 7, 10],
              caption: "same order, numeric meaning",
            },
          ],
        },
        {
          title: "Sort largest first",
          body:
            "`sorted(..., reverse=True)` puts the biggest value at index 0: `[10, 7, 6, 3]`.\n\nIndex 0 is the 1st largest, index 1 the 2nd - the rank is just the index plus one.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [10, 7, 6, 3],
              indexLabels: ["1st", "2nd", "3rd", "4th"],
              caption: "index 3 holds the 4th largest",
            },
          ],
        },
        {
          title: "k is 1-based → index 3",
          body:
            "The problem counts from 1 (\"4th largest\") but Python indexes from 0, so the element we want sits at `k - 1`.\n\nCompute it first: `4 - 1 = 3`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "target index", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "array",
              label: "values (sorted)",
              values: [10, 7, 6, 3],
              indexLabels: ["1st", "2nd", "3rd", "4th"],
              pointers: [{ name: "k-1", index: 3 }],
            },
          ],
        },
        {
          title: "Read index 3",
          body:
            "`values[3] = 3`, and `str(3)` turns it back into the required string `\"3\"`.\n\nThat is the whole approach: convert, sort, index.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "values (sorted)",
              values: [10, 7, 6, 3],
              indexLabels: ["1st", "2nd", "3rd", "4th"],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
              pointers: [{ name: "k-1", index: 3, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: '"3"', sub: "str(values[4 - 1])" },
          ],
        },
      ],
    },
    {
      id: "sort-by-length-then-text",
      name: "Sort by length, then text",
      tagline: "Bigger numbers have more digits - compare (length, text) and never convert to int.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "key(s) = (len(s), s)          # length first, text as tie-break",
        "ordered = sorted(nums, key=key, reverse=True)",
        "return ordered[k - 1]",
      ],
      code: `def kth_largest_number(nums, k):
    def key(s):
        return (len(s), s)
    ordered = sorted(nums, key=key, reverse=True)
    return ordered[k - 1]`,
      steps: [
        {
          title: "Text order lies",
          body:
            "Python compares strings character by character, so `\"7\" > \"10\"` is True - `'7'` beats `'1'`.\n\nBut 7 < 10. Text order only agrees with numeric order when the lengths are equal, so length must be compared first.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "as text", values: ["10", "7"], caption: 'text: "7" is bigger' },
            {
              kind: "vars",
              items: [
                { name: '"7" > "10"', value: "True (text)" },
                { name: "7 > 10", value: "False (numbers)" },
              ],
            },
          ],
        },
        {
          title: "Build the keys",
          body:
            "For each entry the key is `(len(s), s)`: `\"3\" → (1, \"3\")`, `\"6\" → (1, \"6\")`, `\"7\" → (1, \"7\")`, `\"10\" → (2, \"10\")`.\n\nA longer string is a bigger number, and equal lengths fall back to text - which matches numeric order digit by digit.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: ["3", "6", "7", "10"],
              caption: 'keys: (1,"3") · (1,"6") · (1,"7") · (2,"10")',
            },
          ],
        },
        {
          title: "Sort descending by key",
          body:
            "`reverse=True` puts the longest string first and orders equal lengths by text: `[\"10\", \"7\", \"6\", \"3\"]`.\n\nThe top key `(2, \"10\")` beats every length-1 key.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["10", "7", "6", "3"],
              indexLabels: ["1st", "2nd", "3rd", "4th"],
            },
          ],
        },
        {
          title: "k - 1 = 3",
          body:
            "Same 1-based to 0-based conversion: `4 - 1 = 3`.\n\n`ordered[3]` is the 4th largest entry.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "target index", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "array",
              label: "ordered",
              values: ["10", "7", "6", "3"],
              indexLabels: ["1st", "2nd", "3rd", "4th"],
              states: { 3: "found" },
              pointers: [{ name: "k-1", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "Return \"3\"",
          body:
            "No string was ever converted to an integer - that is the real win here, since `nums[i]` may have hundreds of digits.\n\nThe answer is `ordered[k - 1] = \"3\"`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: ["10", "7", "6", "3"],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"3"', sub: "ordered[4 - 1]" },
          ],
        },
      ],
    },
    {
      id: "min-heap-of-k",
      name: "Min-heap of size k",
      tagline: "Keep the k largest values in a heap - its root is exactly the k-th largest.",
      time: "O(n log k)",
      space: "O(k)",
      pseudocode: [
        "heap = []                      # min-heap of (len, text)",
        "for s in nums:",
        "    push (len(s), s)",
        "    if len(heap) > k: pop the smallest",
        "return heap[0][1]              # text of the smallest of the k largest",
      ],
      code: `from heapq import heappush, heappop

def kth_largest_number(nums, k):
    heap = []
    for s in nums:
        heappush(heap, (len(s), s))
        if len(heap) > k:
            heappop(heap)
    return heap[0][1]`,
      steps: [
        {
          title: "Only k values matter",
          body:
            "A min-heap of size `k` keeps exactly the k largest values seen so far: once it is full, its root is the smallest of those k - which is precisely the k-th largest.\n\nStart empty, with `k = 4`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "heap", value: "[]" }, { name: "k", value: "4" }] },
          ],
        },
        {
          title: "Push \"3\"",
          body:
            "Insert `(1, \"3\")`. The heap `[\"3\"]` has one element, so it is both root and minimum.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["3"],
              states: { 0: "active" },
              caption: "index 0 = minimum",
            },
          ],
        },
        {
          title: "Push \"6\"",
          body:
            "`(1, \"6\")` is appended, then sifted up while it is smaller than its parent.\n\n`\"6\" > \"3\"`, so nothing moves: `[\"3\", \"6\"]` with `\"3\"` still at the root.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["3", "6"],
              states: { 0: "active", 1: "compare" },
              caption: "index 0 = minimum",
            },
            { kind: "vars", items: [{ name: "size", value: "2" }, { name: "k", value: "4" }] },
          ],
        },
        {
          title: "Push \"7\"",
          body:
            "Same again: `\"7\"` is bigger than the root `\"3\"`, so it stays at index 2.\n\nHeap: `[\"3\", \"6\", \"7\"]`, still within `k`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["3", "6", "7"],
              states: { 0: "active", 2: "compare" },
            },
          ],
        },
        {
          title: "Push \"10\" - no pop",
          body:
            "`(2, \"10\")` is appended at index 3 and compared with its parent `\"6\"`: it is longer, so it stays. Heap: `[\"3\", \"6\", \"7\", \"10\"]`.\n\nNow `len(heap) = 4`, which is not greater than `k`, so nothing is popped. With a smaller `k` the root would be popped here.",
          pseudoLine: 4,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why popping the root is safe",
            text: "When the heap holds k + 1 candidates, its root is the smallest of them - at least k values are larger, so it cannot be the k-th largest.",
          },
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["3", "6", "7", "10"],
              states: { 0: "active", 3: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "size", value: "4" },
                { name: "k", value: "4" },
                { name: "4 > 4", value: "False → no pop" },
              ],
            },
          ],
        },
        {
          title: "Root is the answer",
          body:
            "The heap now holds all four values and its root is `(1, \"3\")` - the smallest of them.\n\nOn a general input every value below the k-th largest was popped along the way, so the root's text is exactly the k-th largest: `heap[0][1] = \"3\"`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["3", "6", "7", "10"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: '"3"',
              sub: "heap[0][1] - text of the smallest of the k largest",
            },
          ],
        },
      ],
    },
    {
      id: "quickselect",
      name: "Quickselect",
      tagline: "Partition around a pivot and only descend into the side that contains rank k - 1.",
      time: "O(n) average · O(n²) worst",
      space: "O(1)",
      pseudocode: [
        "rank = k - 1",
        "lo, hi = 0, len(nums) - 1",
        "while lo <= hi:",
        "    pivot, store = nums[hi], lo",
        "    for i in lo..hi-1:",
        "        if nums[i] is bigger than pivot: swap to store, store += 1",
        "    swap pivot into nums[store]",
        "    if store == rank: return nums[store]",
        "    if store < rank: lo = store + 1",
        "    else: hi = store - 1",
      ],
      code: `def kth_largest_number(nums, k):
    rank = k - 1
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        pivot, store = nums[hi], lo
        for i in range(lo, hi):
            a, b = nums[i], pivot
            if (len(a), a) > (len(b), b):
                nums[store], nums[i] = nums[i], nums[store]
                store += 1
        nums[store], nums[hi] = nums[hi], nums[store]
        if store == rank:
            return nums[store]
        if store < rank:
            lo = store + 1
        else:
            hi = store - 1
    return nums[rank]`,
      steps: [
        {
          title: "The answer sits at rank k - 1",
          body:
            "If `nums` were sorted descending, the k-th largest would be at index `k - 1 = 3`.\n\nQuickselect finds exactly that position without sorting everything: partition around a pivot until the pivot lands on index 3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: ["3", "6", "7", "10"],
              pointers: [{ name: "rank", index: 3, tone: "mint" }],
              caption: "the position the k-th largest must occupy once partitioned",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "4" },
                { name: "rank", value: "k - 1 = 3" },
              ],
            },
          ],
        },
        {
          title: "First pivot: nums[3] = \"10\"",
          body:
            "The window is `[lo, hi] = [0, 3]` and the pivot is the last element, `\"10\"`. `store` marks where the pivot will end up: everything bigger gets swapped before it.\n\nStart with `store = lo = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: ["3", "6", "7", "10"],
              states: { 3: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 3, tone: "mint" },
                { name: "store", index: 0, tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "pivot", value: '"10"' }, { name: "store", value: "0" }] },
          ],
        },
        {
          title: "Compare 3, 6, 7 with \"10\"",
          body:
            "For each `i`, check `(len(a), a) > (len(b), b)` against the pivot.\n\n`\"3\"`, `\"6\"` and `\"7\"` all have length 1 while `\"10\"` has length 2 - none is bigger, so `store` never advances.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: ["3", "6", "7", "10"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: '(1,"3") > (2,"10")', value: "False" },
                { name: '(1,"6") > (2,"10")', value: "False" },
                { name: '(1,"7") > (2,"10")', value: "False" },
              ],
            },
          ],
        },
        {
          title: "Pivot lands at index 0",
          body:
            "After the scan, swap the pivot into `nums[store]`: `\"10\"` and `\"3\"` trade places.\n\nArray: `[\"10\", \"6\", \"7\", \"3\"]`, pivot final index `store = 0`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: ["10", "6", "7", "3"],
              states: { 0: "found" },
              pointers: [{ name: "store", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "0 < 3 → search the right half",
          body:
            "The pivot sits left of `rank = 3`, so the k-th largest must be among the smaller values on its right.\n\nMove the window: `lo = store + 1 = 1`, keeping `hi = 3`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: ["10", "6", "7", "3"],
              states: { 0: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
          ],
        },
        {
          title: "Second pivot: \"3\"",
          body:
            "Now `pivot = nums[3] = \"3\"` and `store = 1`. Compare `\"6\"` and `\"7\"` with `\"3\"`: both are bigger, so each is swapped into `store` and `store` advances.\n\nThey already sit at those indexes, so the swaps write the same values back - the array looks unchanged, but `store` ends at 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: ["10", "6", "7", "3"],
              states: { 0: "out", 1: "compare", 2: "compare", 3: "active" },
              pointers: [{ name: "store", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: '(1,"6") > (1,"3")', value: "True → store 2" },
                { name: '(1,"7") > (1,"3")', value: "True → store 3" },
              ],
            },
          ],
        },
        {
          title: "store == rank → return",
          body:
            "The pivot is swapped into index 3 (again a no-op) and the check `store == rank` succeeds: `3 == 3`.\n\nEverything left of index 3 is at least `\"3\"`, so `nums[3] = \"3\"` is exactly the 4th largest.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: ["10", "6", "7", "3"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found" },
              pointers: [{ name: "rank", index: 3, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: '"3"', sub: "nums[rank]" },
          ],
        },
      ],
    },
  ],
};
