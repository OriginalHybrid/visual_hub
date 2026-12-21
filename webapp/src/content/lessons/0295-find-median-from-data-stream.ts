import type { Lesson } from "../../lib/types";

export const findMedianFromDataStream: Lesson = {
  question: 295,
  statement:
    "Design a class `MedianFinder` that holds a stream of numbers. `addNum(num)` inserts a number and `findMedian()` returns the median of everything added so far - the middle value when the count is odd, or the average of the two middle values when it is even.",
  example: {
    input:
      'operations = ["MedianFinder","addNum","addNum","findMedian","addNum","findMedian"], args = [[],[1],[2],[],[3],[]]',
    output: "[null, null, null, 1.5, null, 2]",
    explanation: "After 1 and 2 the median is (1 + 2) / 2 = 1.5; adding 3 makes 2 the middle value.",
  },
  tags: ["Design", "Heap (Priority Queue)", "Sorting", "Data Stream"],
  approaches: [
    {
      id: "sort-on-demand",
      name: "Append + sort on demand",
      tagline: "Store numbers as they arrive, sort a copy only when the median is asked for.",
      time: "O(n log n) per findMedian",
      space: "O(n)",
      pseudocode: [
        "class MedianFinder:",
        "    __init__: nums = []",
        "    addNum(num): nums.append(num)",
        "    findMedian():",
        "        ordered = sorted(nums)",
        "        mid = len(ordered) // 2",
        "        if len(ordered) is odd: return ordered[mid]",
        "        return (ordered[mid-1] + ordered[mid]) / 2",
      ],
      code: `class MedianFinder:
    def __init__(self):
        self.nums = []
    def addNum(self, num):
        self.nums.append(num)
    def findMedian(self):
        ordered = sorted(self.nums)
        n = len(ordered)
        mid = n // 2
        if n % 2 == 1:
            return float(ordered[mid])
        return (ordered[mid - 1] + ordered[mid]) / 2.0`,
      steps: [
        {
          title: "MedianFinder() → empty stream",
          body:
            "The constructor only creates an empty list. In the output array this operation contributes `null`.\n\nEvery later operation works on this one list.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "nums", value: "[]" },
                { name: "output", value: "[null]" },
              ],
            },
          ],
        },
        {
          title: "addNum(1) → append",
          body:
            "Adding is trivial: put the number at the end. `nums = [1]`, and the operation returns nothing - another `null` in the output.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1] },
            { kind: "vars", items: [{ name: "output", value: "[null, null]" }] },
          ],
        },
        {
          title: "addNum(2) → append",
          body:
            "`nums = [1, 2]`. Note we never touch the order here - the list is just a bucket of everything seen so far.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 2] },
            { kind: "vars", items: [{ name: "output", value: "[null, null, null]" }] },
          ],
        },
        {
          title: "findMedian(): sort a copy",
          body:
            "Only now does order matter. `sorted` returns a new list `[1, 2]`; `nums` itself is untouched.\n\nSort first, decide later - the next step reads the size and the middle index from this ordered copy.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [1, 2],
              caption: "a sorted copy of nums",
            },
            {
              kind: "array",
              label: "nums (unchanged)",
              values: [1, 2],
              states: { 0: "muted", 1: "muted" },
            },
          ],
        },
        {
          title: "Compute n = 2, mid = 1",
          body:
            "`n = 2` and `mid = 2 // 2 = 1`. The middle index separates `ordered[0]` below from `ordered[1]` above.\n\nParity decides the formula: `n % 2 == 0`, so we will average the two values around `mid`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [1, 2],
              pointers: [{ name: "mid", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "mid", value: "1" },
                { name: "n % 2", value: "0 → even", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Even → average: (1 + 2) / 2 = 1.5",
          body:
            "With an even count there is no single middle, so take both neighbours of `mid`: `ordered[0] = 1` and `ordered[1] = 2`.\n\nTheir average is the median.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [1, 2],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "mid", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "average", tone: "amber" }],
            },
            { kind: "calc", left: "1 + 2", op: "/", right: "2", result: "1.5", verdict: "match", verdictText: "even count → average" },
            { kind: "answer", label: "findMedian() returns", value: "1.5" },
          ],
        },
        {
          title: "addNum(3) → append",
          body:
            "`nums = [1, 2, 3]`. The stored list is not sorted, but that does not matter - the next `findMedian` sorts again.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3] },
            { kind: "vars", items: [{ name: "output", value: "[null, null, null, 1.5, null]" }] },
          ],
        },
        {
          title: "findMedian(): sort → n = 3, mid = 1",
          body:
            "`ordered = [1, 2, 3]`, `n = 3`, `mid = 1`. Now `n % 2 == 1`, so the middle element itself is the answer - no averaging.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [1, 2, 3],
              pointers: [{ name: "mid", index: 1 }],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "mid", value: "1" },
                { name: "n % 2", value: "1 → odd", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Odd → return ordered[1] = 2",
          body:
            "The middle of three values is the second one: `2`.\n\nThe full output is `[null, null, null, 1.5, null, 2]`. Correct - but every `findMedian` re-sorts, and on a long stream that is a lot of repeated work.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "The cost",
            text: "addNum is O(1), but findMedian is O(n log n) on every call - even when nothing was added since the last one.",
          },
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [1, 2, 3],
              states: { 1: "found" },
            },
            { kind: "answer", label: "findMedian() returns", value: "2", sub: "odd count → the middle element" },
          ],
        },
      ],
    },
    {
      id: "sorted-insert",
      name: "Sorted insertion",
      tagline: "Keep the list sorted at insertion time, so the median is just one index away.",
      time: "O(n) per addNum",
      space: "O(n)",
      pseudocode: [
        "class MedianFinder:",
        "    __init__: nums = []          # always sorted",
        "    addNum(num): insort(nums, num)",
        "    findMedian():",
        "        mid = len(nums) // 2",
        "        if len(nums) is odd: return nums[mid]",
        "        return (nums[mid-1] + nums[mid]) / 2",
      ],
      code: `import bisect
class MedianFinder:
    def __init__(self):
        self.nums = []
    def addNum(self, num):
        bisect.insort(self.nums, num)
    def findMedian(self):
        n = len(self.nums)
        mid = n // 2
        if n % 2 == 1:
            return float(self.nums[mid])
        return (self.nums[mid - 1] + self.nums[mid]) / 2.0`,
      steps: [
        {
          title: "addNum(1): search, then insert",
          body:
            "`insort` does two things: a binary search for the position, then a shift of everything to its right. The list is empty, so the position is 0 and `nums = [1]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "position", value: "0" }, { name: "shifts", value: "0" }] },
          ],
        },
        {
          title: "addNum(2): binary search finds index 1",
          body:
            "The list is `[1]`. Compare `2` with the middle value `1`: 2 is larger, so the insertion point is after it, index 1.\n\nNothing needs to shift because we insert at the end: `nums = [1, 2]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 2], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "position", value: "1" }, { name: "shifts", value: "0" }] },
          ],
        },
        {
          title: "findMedian(): n = 2, mid = 1",
          body:
            "No sorting needed any more - the list is already ordered. Compute the size and the middle index first: `n = 2`, `mid = 1`.\n\n`n` is even, so the answer will be the average around `mid`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nums", values: [1, 2], pointers: [{ name: "mid", index: 1 }] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "mid", value: "1" },
                { name: "n % 2", value: "0 → even", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Even → average: (1 + 2) / 2 = 1.5",
          body:
            "`nums[mid-1] = 1` and `nums[mid] = 2`, so the median is `1.5` - the same value the first approach produced, without re-sorting.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2],
              states: { 0: "compare", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "average", tone: "amber" }],
            },
            { kind: "calc", left: "1 + 2", op: "/", right: "2", result: "1.5", verdict: "match", verdictText: "even count → average" },
            { kind: "answer", label: "findMedian() returns", value: "1.5" },
          ],
        },
        {
          title: "addNum(3): insert at the end again",
          body:
            "Binary search compares 3 with 2 and lands on index 2: `nums = [1, 2, 3]`, again with zero shifts.\n\nBut watch what would happen if 0 arrived instead: it belongs at index 0, and all three elements would have to shift right - that is the hidden O(n).",
          pseudoLine: 3,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Where the time goes",
            text: "The search is O(log n), but Python lists are arrays: inserting in the middle moves every element after it, O(n) per add.",
          },
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 2, 3], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "position", value: "2" }, { name: "shifts", value: "0" }] },
          ],
        },
        {
          title: "findMedian(): n = 3, mid = 1",
          body:
            "Now `n = 3` and `mid = 1`. `n % 2 == 1`, so the element at `mid` is returned directly.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              pointers: [{ name: "mid", index: 1 }],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "mid", value: "1" },
                { name: "n % 2", value: "1 → odd", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Odd → return nums[1] = 2",
          body:
            "The median of `[1, 2, 3]` is `2`, and the full output matches: `[null, null, null, 1.5, null, 2]`.\n\n`findMedian` is now O(1), but each `addNum` can cost O(n) of shifting - the opposite trade-off.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 3], states: { 1: "found" } },
            { kind: "answer", label: "findMedian() returns", value: "2", sub: "odd count → the middle element" },
          ],
        },
      ],
    },
    {
      id: "two-heaps",
      name: "Two heaps",
      tagline: "Split the stream into a smaller half and a larger half - the median lives at the two tops.",
      time: "O(log n) per addNum, O(1) per findMedian",
      space: "O(n)",
      pseudocode: [
        "lower = []   # max-heap (negated): the smaller half",
        "upper = []   # min-heap: the larger half",
        "addNum(num):",
        "    push num into lower",
        "    move lower's max into upper",
        "    if upper has more than lower:",
        "        move upper's min back into lower",
        "findMedian():",
        "    if lower has more: return lower's max",
        "    return (lower's max + upper's min) / 2",
      ],
      code: `import heapq
class MedianFinder:
    def __init__(self):
        self.lower = []      # max-heap (negated): smaller half
        self.upper = []      # min-heap: larger half
    def addNum(self, num):
        heapq.heappush(self.lower, -num)
        heapq.heappush(self.upper, -heapq.heappop(self.lower))
        if len(self.upper) > len(self.lower):
            heapq.heappush(self.lower, -heapq.heappop(self.upper))
    def findMedian(self):
        if len(self.lower) > len(self.upper):
            return float(-self.lower[0])
        return (-self.lower[0] + self.upper[0]) / 2.0`,
      steps: [
        {
          title: "addNum(1): push into lower",
          body:
            "`lower` is a **max-heap** of the smaller half (Python has only a min-heap, so values are negated); `upper` is a min-heap of the larger half.\n\nEvery new number is pushed into `lower` first: `lower = [1]`, `upper = []`. The sizes are 1 and 0.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "lower · max-heap (top = max)",
              values: [1],
              pointers: [{ name: "top", index: 0 }],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "len(lower)", value: "1" }, { name: "len(upper)", value: "0" }] },
          ],
        },
        {
          title: "addNum(1): move max → upper",
          body:
            "Line 8 always moves the largest of `lower` into `upper`, so nothing in `lower` can exceed anything in `upper`.\n\nAfter the move the sizes are `lower = 0`, `upper = 1` - now `upper` is bigger, which the next check will fix.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "upper · min-heap (top = min)",
              values: [1],
              pointers: [{ name: "top", index: 0 }],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "len(lower)", value: "0" }, { name: "len(upper)", value: "1" }] },
          ],
        },
        {
          title: "Rebalance: upper too big → move min back",
          body:
            "The check `len(upper) > len(lower)` is true (1 > 0), so the smallest of `upper` returns to `lower`.\n\nInvariant restored: `lower` holds the extra element when the total is odd. `lower = [1]`, `upper = []`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "lower · max-heap",
              values: [1],
              pointers: [{ name: "top", index: 0 }],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "lower", value: "[1]" }, { name: "upper", value: "[] (empty)" }, { name: "len(lower)", value: "1" }, { name: "len(upper)", value: "0" }] },
          ],
        },
        {
          title: "addNum(2): push, move, sizes 1 vs 1",
          body:
            "Push `2` into `lower` - it becomes a max-heap `[2, 1]` with top 2. Move that top into `upper`: `lower = [1]`, `upper = [2]`.\n\nNow `len(upper) = 1` is not greater than `len(lower) = 1`, so no rebalancing is needed.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "lower · max-heap",
              values: [1],
              pointers: [{ name: "top", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "upper · min-heap",
              values: [2],
              pointers: [{ name: "top", index: 0 }],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "len(lower)", value: "1" }, { name: "len(upper)", value: "1" }, { name: "balanced", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "findMedian(): read sizes before tops",
          body:
            "Sizes are equal (1 and 1), so the median is the average of the two tops: `lower` top = 1, `upper` top = 2.\n\nCompute it: `(1 + 2) / 2 = 1.5`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "lower · max-heap",
              values: [1],
              pointers: [{ name: "max", index: 0 }],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: "upper · min-heap",
              values: [2],
              pointers: [{ name: "min", index: 0 }],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [{ name: "len(lower)", value: "1" }, { name: "len(upper)", value: "1" }, { name: "sizes", value: "equal", state: "active" }],
            },
            { kind: "calc", left: "1 + 2", op: "/", right: "2", result: "1.5", verdict: "match", verdictText: "average of the two tops" },
            { kind: "answer", label: "findMedian() returns", value: "1.5" },
          ],
        },
        {
          title: "addNum(3): push, then move 3 up",
          body:
            "Push `3` into `lower` → max-heap `[3, 1]`, top 3. Move the top: `lower = [1]`, `upper = [2, 3]` with top 2.\n\nSizes are 1 and 2 - `upper` is bigger again.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "lower · max-heap",
              values: [1],
              pointers: [{ name: "top", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "upper · min-heap",
              values: [2, 3],
              pointers: [{ name: "top", index: 0 }],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "len(lower)", value: "1" }, { name: "len(upper)", value: "2" }] },
          ],
        },
        {
          title: "Rebalance: move min 2 back",
          body:
            "`len(upper) = 2 > len(lower) = 1`, so the smallest of `upper` (2) moves to `lower`: `lower = [2, 1]` (top 2), `upper = [3]`.\n\nCheck the invariant in the widget: every value of `lower` (1, 2) is ≤ every value of `upper` (3), and sizes are 2 vs 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "lower · max-heap",
              values: [2, 1],
              pointers: [{ name: "top", index: 0 }],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "upper · min-heap",
              values: [3],
              pointers: [{ name: "top", index: 0 }],
            },
            { kind: "vars", items: [{ name: "len(lower)", value: "2" }, { name: "len(upper)", value: "1" }] },
          ],
        },
        {
          title: "findMedian(): lower has the extra → 2",
          body:
            "`len(lower) = 2` is greater than `len(upper) = 1`, so the median is the top of `lower`: `2`. No averaging, no sorting - two heap tops at most.\n\nThe full output is `[null, null, null, 1.5, null, 2]`.",
          pseudoLine: 9,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why this is optimal",
            text: "Each add is one or two heap pushes/pops, O(log n); each median is O(1). Every number must be stored, so O(n) space is optimal too.",
          },
          visual: [
            {
              kind: "array",
              label: "lower · max-heap",
              values: [2, 1],
              pointers: [{ name: "max", index: 0 }],
              states: { 0: "found" },
            },
            { kind: "array", label: "upper · min-heap", values: [3] },
            { kind: "answer", label: "findMedian() returns", value: "2", sub: "odd total → top of the larger heap" },
          ],
        },
      ],
    },
  ],
};
