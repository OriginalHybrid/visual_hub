import type { Lesson } from "../../lib/types";

export const kthLargestElementInAStream: Lesson = {
  question: 703,
  statement:
    "Design a class `KthLargest` that finds the k-th largest element in a stream. The constructor receives `k` and an initial list `nums`, and `add(val)` inserts one value and returns the k-th largest value among everything seen so far.",
  example: {
    input: "k = 3, nums = [4, 5, 8, 2]; add(3), add(5), add(10), add(9), add(4)",
    output: "4, 5, 5, 8, 8",
    explanation: "After each insert, the 3rd largest of all values seen so far is returned.",
  },
  tags: ["Heap (Priority Queue)", "Binary Search", "Design", "Data Stream"],
  approaches: [
    {
      id: "resort-each-add",
      name: "Re-sort on every add",
      tagline: "Keep every value in one list, sort it after each insert, and read the k-th from the end.",
      time: "O(n log n) per add",
      space: "O(n)",
      pseudocode: [
        "init: k, data = k, list(nums)",
        "add(val):",
        "    append val to data",
        "    sort data ascending",
        "    return data[-k]        # k-th from the end",
      ],
      code: `class KthLargest:
    def __init__(self, k, nums):
        self.k = k
        self.data = list(nums)

    def add(self, val):
        self.data.append(val)
        self.data.sort()
        return self.data[-self.k]`,
      steps: [
        {
          title: "Remember k and the numbers",
          body:
            "The most literal design keeps **every** value ever seen in one plain list, plus the constant `k`.\n\nWith `k = 3, nums = [4, 5, 8, 2]` the list is just `[4, 5, 8, 2]` - unsorted, so the 3rd largest (4) is not obvious yet.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [4, 5, 8, 2],
            },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "add(3): append 3",
          body:
            "An insert is just an append: 3 lands at the end and the list grows to 5 values.\n\nNothing is ordered yet, so we cannot answer from this list.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [4, 5, 8, 2, 3],
              states: { 4: "active" },
            },
            { kind: "vars", items: [{ name: "len(data)", value: "5" }, { name: "k", value: "3" }] },
          ],
        },
        {
          title: "Sort: [2, 3, 4, 5, 8]",
          body:
            "`data.sort()` orders everything ascending: `[2, 3, 4, 5, 8]`.\n\nThe largest value is the last cell, so the 3rd largest sits 3 cells from the end.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 3, 4, 5, 8],
              states: { 2: "found", 3: "muted", 4: "muted" },
            },
            { kind: "calc", label: "index = len − k", left: "5", op: "−", right: "3", result: "2" },
          ],
        },
        {
          title: "data[-3] = 4 → return 4",
          body:
            "Negative indexing counts from the end: `data[-3]` is `data[5 - 3] = data[2] = 4`.\n\nThat is the k-th largest after add(3).",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 3, 4, 5, 8],
              states: { 2: "found" },
              pointers: [{ name: "data[-3]", index: 2, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "4" },
          ],
        },
        {
          title: "add(5) → 5",
          body:
            "Append 5 and sort: `[2, 3, 4, 5, 5, 8]`. Now `6 - 3 = 3`, and `data[3] = 5`.\n\nThe duplicate 5 needs no special care - sorting handles ties.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 3, 4, 5, 5, 8],
              states: { 3: "found", 4: "active" },
            },
            { kind: "calc", label: "index = len − k", left: "6", op: "−", right: "3", result: "3" },
            { kind: "answer", label: "return", value: "5" },
          ],
        },
        {
          title: "add(10) → 5",
          body:
            "`[2, 3, 4, 5, 5, 8, 10]`: `7 - 3 = 4`, so `data[4] = 5`.\n\nThe new 10 only joined the top ranks - the 3rd largest did not move.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 3, 4, 5, 5, 8, 10],
              states: { 4: "found", 6: "active" },
            },
            { kind: "calc", label: "index = len − k", left: "7", op: "−", right: "3", result: "4" },
            { kind: "answer", label: "return", value: "5" },
          ],
        },
        {
          title: "add(9) → 8",
          body:
            "`[2, 3, 4, 5, 5, 8, 9, 10]`: `8 - 3 = 5`, so `data[5] = 8`.\n\nExactly two values (9 and 10) sit above it - that is what being 3rd largest means.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 3, 4, 5, 5, 8, 9, 10],
              states: { 5: "found", 6: "active", 7: "active" },
            },
            { kind: "calc", label: "index = len − k", left: "8", op: "−", right: "3", result: "5" },
            { kind: "answer", label: "return", value: "8" },
          ],
        },
        {
          title: "add(4) → 8",
          body:
            "`[2, 3, 4, 4, 5, 5, 8, 9, 10]`: `9 - 3 = 6`, so `data[6] = 8`.\n\nEvery add pays for a full sort - O(n log n) each time, with n growing forever.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 3, 4, 4, 5, 5, 8, 9, 10],
              states: { 3: "active", 6: "found" },
            },
            { kind: "calc", label: "index = len − k", left: "9", op: "−", right: "3", result: "6" },
            { kind: "answer", label: "return", value: "8", sub: "correct, but re-sorting is wasteful" },
          ],
        },
      ],
    },
    {
      id: "sorted-insert",
      name: "Insert into a sorted list",
      tagline: "Keep the list sorted at all times, so an insert only shifts a slice instead of re-sorting.",
      time: "O(n) per add",
      space: "O(n)",
      pseudocode: [
        "init: k, data = k, sorted(nums)",
        "add(val):",
        "    pos = binary search for val in data",
        "    shift data[pos:] right, put val at pos",
        "    return data[-k]",
      ],
      code: `import bisect

class KthLargest:
    def __init__(self, k, nums):
        self.k = k
        self.data = sorted(nums)

    def add(self, val):
        bisect.insort(self.data, val)
        return self.data[-self.k]`,
      steps: [
        {
          title: "Sort once in the constructor",
          body:
            "Same list idea, but the list is sorted **at all times**: the constructor sorts once and every insert keeps the order.\n\n`[4, 5, 8, 2]` becomes `[2, 4, 5, 8]`, so `data[-3] = 4` is available immediately.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 4, 5, 8],
              states: { 1: "active" },
              pointers: [{ name: "data[-3]", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "k", value: "3" }, { name: "data[-3]", value: "4" }] },
          ],
        },
        {
          title: "add(3): where does 3 go?",
          body:
            "`bisect.insort` first binary-searches for the insertion point: 3 is bigger than 2 and smaller than 4, so index 1 is the spot.\n\nOnly the neighbours are compared - the rest of the list is skipped.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 4, 5, 8],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "calc",
              label: "3 fits between",
              left: "2",
              op: "<",
              right: "3",
              result: "True",
              verdict: "too-small",
              verdictText: "insert after 2 → pos = 1",
            },
          ],
        },
        {
          title: "Insert at 1 → [2, 3, 4, 5, 8]",
          body:
            "Everything from index 1 on shifts right by one and 3 fills the gap. The list stays sorted - but the shift costs O(n) moves.\n\nThe length is now 5.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 3, 4, 5, 8],
              states: { 1: "active" },
            },
            { kind: "calc", label: "new length", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "data[-3] = 4 → return 4",
          body: "With length 5 and `k = 3`, the answer sits at index `5 - 3 = 2`: `data[2] = 4`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 3, 4, 5, 8],
              states: { 2: "found" },
              pointers: [{ name: "data[-3]", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "index = len − k", left: "5", op: "−", right: "3", result: "2" },
            { kind: "answer", label: "return", value: "4" },
          ],
        },
        {
          title: "add(5) → 5",
          body:
            "5 goes **after** the existing 5 (insort keeps equal values in order), at index 4. The list becomes `[2, 3, 4, 5, 5, 8]`.\n\n`6 - 3 = 3` → `data[3] = 5`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 3, 4, 5, 5, 8],
              states: { 3: "found", 4: "active" },
            },
            { kind: "calc", label: "index = len − k", left: "6", op: "−", right: "3", result: "3" },
            { kind: "answer", label: "return", value: "5" },
          ],
        },
        {
          title: "add(10) → 5",
          body:
            "10 is the largest value, so it is inserted at the end: `[2, 3, 4, 5, 5, 8, 10]`.\n\n`7 - 3 = 4` → `data[4] = 5`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 3, 4, 5, 5, 8, 10],
              states: { 4: "found", 6: "active" },
            },
            { kind: "calc", label: "index = len − k", left: "7", op: "−", right: "3", result: "4" },
            { kind: "answer", label: "return", value: "5" },
          ],
        },
        {
          title: "add(9) → 8",
          body:
            "9 is inserted just before 10: `[2, 3, 4, 5, 5, 8, 9, 10]`.\n\n`8 - 3 = 5` → `data[5] = 8`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 3, 4, 5, 5, 8, 9, 10],
              states: { 5: "found", 6: "active", 7: "muted" },
            },
            { kind: "calc", label: "index = len − k", left: "8", op: "−", right: "3", result: "5" },
            { kind: "answer", label: "return", value: "8" },
          ],
        },
        {
          title: "add(4) → 8",
          body:
            "4 is inserted after the existing 4: `[2, 3, 4, 4, 5, 5, 8, 9, 10]`.\n\n`9 - 3 = 6` → `data[6] = 8`. The lookup is O(1), but each insert still shifts O(n) values.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "data (sorted)",
              values: [2, 3, 4, 4, 5, 5, 8, 9, 10],
              states: { 3: "active", 6: "found" },
            },
            { kind: "calc", label: "index = len − k", left: "9", op: "−", right: "3", result: "6" },
            { kind: "answer", label: "return", value: "8", sub: "O(n) insert · O(1) lookup" },
          ],
        },
      ],
    },
    {
      id: "min-heap-of-size-k",
      name: "Min-heap of size k",
      tagline: "Keep only the k largest values in a min-heap - its root is exactly the k-th largest.",
      time: "O(log k) per add",
      space: "O(k)",
      pseudocode: [
        "init: k, heap = k, heapify(nums)",
        "while len(heap) > k:",
        "    pop the smallest      # the k largest survive",
        "add(val):",
        "    push val",
        "    if len(heap) > k: pop the smallest",
        "    return heap[0]        # the k-th largest",
      ],
      code: `import heapq

class KthLargest:
    def __init__(self, k, nums):
        self.k = k
        self.heap = list(nums)
        heapq.heapify(self.heap)
        while len(self.heap) > k:
            heapq.heappop(self.heap)

    def add(self, val):
        heapq.heappush(self.heap, val)
        if len(self.heap) > self.k:
            heapq.heappop(self.heap)
        return self.heap[0]`,
      steps: [
        {
          title: "Heapify [4, 5, 8, 2]",
          body:
            "Flip the goal: instead of storing everything sorted, keep only the **k largest** values in a min-heap. The smallest of those k is exactly the k-th largest overall.\n\n`heapify` rearranges the list in place into a valid min-heap - the root (index 0) is 2.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [2, 4, 8, 5],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
              caption: "heap array: only the root is guaranteed - it is the minimum",
            },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "4 values > k → pop the root",
          body:
            "The heap started with 4 values but we only need `k = 3`. `4 - 3 = 1`, so exactly one value must go - and it must be the smallest, which always sits at the root.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [2, 4, 8, 5],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
              caption: "the root 2 is the smallest of the four",
            },
            {
              kind: "calc",
              label: "size over k",
              left: "4",
              op: "−",
              right: "3",
              result: "1",
              verdict: "too-big",
              verdictText: "one value too many → pop 2",
            },
          ],
        },
        {
          title: "Heap = the 3 largest: {4, 5, 8}",
          body:
            "After `heappop`, the heap holds exactly the 3 largest values `{4, 5, 8}`.\n\nThe root is now 4 - the 3rd largest of the initial numbers, ready for the first `add`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [4, 5, 8],
              states: { 0: "found" },
              pointers: [{ name: "min", index: 0 }],
              caption: "size 3 = k · root 4 is the 3rd largest",
            },
            {
              kind: "vars",
              items: [
                { name: "size", value: "3" },
                { name: "k", value: "3" },
                { name: "kth largest", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "add(3): push → size 4",
          body:
            "Before pushing, the heap held 3 values. Push 3: it bubbles to the root because it is the smallest, so the size becomes 4.\n\n`3 + 1 = 4 > k`, so the root must be popped.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "heap after push",
              values: [3, 4, 8, 5],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              label: "size before push + 1",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > k = 3 → pop the root",
            },
          ],
        },
        {
          title: "Pop 3 → return 4",
          body:
            "The popped value is 3, the smallest of the four. What remains is still the 3 largest, and the new root is 4.\n\nReturn `heap[0] = 4`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [4, 5, 8],
              states: { 0: "found" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "answer", label: "return", value: "4", sub: "new root after popping 3" },
          ],
        },
        {
          title: "add(5) → 5",
          body:
            "Push 5 (it stays below its parent 5). Size 4 > 3, so pop the root 4.\n\nThe heap becomes `{5, 5, 8}` and the new root 5 is returned.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "heap after push",
              values: [4, 5, 8, 5],
              states: { 0: "active", 3: "compare" },
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              label: "size before push + 1",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "pop the root 4",
            },
            { kind: "answer", label: "return", value: "5", sub: "heap {5, 5, 8}" },
          ],
        },
        {
          title: "add(10) → 5",
          body:
            "Push 10 - the largest member, so it rests at the bottom. Size 4 > 3, so pop the root 5.\n\nThe heap becomes `{5, 8, 10}`; the root is still 5.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "heap after push",
              values: [5, 5, 8, 10],
              states: { 0: "active", 3: "compare" },
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              label: "size before push + 1",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "pop the root 5",
            },
            { kind: "answer", label: "return", value: "5", sub: "heap {5, 8, 10}" },
          ],
        },
        {
          title: "add(9) → 8",
          body:
            "Push 9: it bubbles above 10. Size 4 > 3, so pop the root 5.\n\nFor the first time the root changes: `heap[0] = 8`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "heap after push",
              values: [5, 9, 8, 10],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              label: "size before push + 1",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "pop the root 5",
            },
            { kind: "answer", label: "return", value: "8", sub: "heap {8, 9, 10}" },
          ],
        },
        {
          title: "add(4) → 8",
          body:
            "Push 4 - smaller than everything, so it becomes the root - then pop it again. The heap returns to `{8, 9, 10}`.\n\nEach add touches at most `k = 3` values: O(log k), and memory never exceeds k.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "heap after push",
              values: [4, 8, 10, 9],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              label: "size before push + 1",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "pop the root 4",
            },
            { kind: "answer", label: "return", value: "8", sub: "O(log k) per add · O(k) space" },
          ],
        },
      ],
    },
  ],
};
