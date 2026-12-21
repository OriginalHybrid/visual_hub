import type { Lesson } from "../../lib/types";

export const kthLargestElement: Lesson = {
  question: 215,
  statement:
    "Given an integer array `nums` and an integer `k`, return the k-th largest element in the array. It is the k-th largest in sorted order, not the k-th distinct element - `nums` may contain duplicates.",
  example: {
    input: "nums = [3, 2, 1, 5, 6, 4], k = 2",
    output: "5",
    explanation: "Sorted from largest: [6, 5, 4, 3, 2, 1]. The 2nd element is 5.",
  },
  tags: ["Array", "Sorting", "Heap (Priority Queue)", "Quickselect"],
  approaches: [
    {
      id: "sort",
      name: "Sort",
      tagline: "Sort from largest to smallest, then read index k - 1.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "ordered = sorted(nums, reverse=True)   # largest first",
        "return ordered[k - 1]                  # 0-based rank",
      ],
      code: `def find_kth_largest(nums, k):
    ordered = sorted(nums, reverse=True)
    return ordered[k - 1]`,
      steps: [
        {
          title: "The kth largest is a position",
          body:
            "If the array were sorted from largest to smallest, the kth largest would simply be the element at index `k - 1` - indexes start at 0, so the 2nd largest sits at index 1.\n\nThe whole approach is just: sort, then read that cell.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "Sorted, largest first",
          body:
            "`sorted(nums, reverse=True)` produces `[6, 5, 4, 3, 2, 1]`. Every cell is no larger than the one on its left, so counting from the left is counting by rank.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [6, 5, 4, 3, 2, 1],
              caption: "sorted(nums, reverse=True)",
            },
          ],
        },
        {
          title: "Compute the index: k − 1",
          body:
            "Turn the 1-based rank into a 0-based index before touching the array: `2 - 1 = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "index = k − 1", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "array",
              label: "ordered",
              values: [6, 5, 4, 3, 2, 1],
              pointers: [{ name: "k-1", index: 1 }],
            },
          ],
        },
        {
          title: "Read ordered[1] = 5",
          body:
            "Index 1 holds `5`, and exactly one element (`6`) is larger - precisely the meaning of 2nd largest. Duplicates would sit side by side after sorting, so the position rule survives them too.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [6, 5, 4, 3, 2, 1],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "k-1", index: 1 }],
              caption: "one element (6) ranks above 5",
            },
            { kind: "vars", items: [{ name: "larger before it", value: "1" }, { name: "answer", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "Correct - but the sort ordered all 6 values (`O(n log n)` work) just to read one of them. The next approaches keep only what matters.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Min-heap of size k",
      tagline: "Keep the k largest values seen so far in a min-heap - its root is the kth largest.",
      time: "O(n log k)",
      space: "O(k)",
      pseudocode: [
        "heap = []                    # min-heap of the k largest so far",
        "for num in nums:",
        "    push num onto heap",
        "    if len(heap) > k:",
        "        pop the smallest",
        "return heap[0]               # smallest kept = kth largest",
      ],
      code: `import heapq

def find_kth_largest(nums, k):
    heap = []
    for num in nums:
        heapq.heappush(heap, num)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`,
      steps: [
        {
          title: "Keep only the k largest",
          body:
            "After scanning every number, a min-heap of size `k` holds exactly the k largest values - and its root is the *smallest of those*, which is the kth largest by definition.\n\nSo: push each number, and whenever the heap grows past `k`, pop the smallest.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "heap", value: "empty" }] },
          ],
        },
        {
          title: "Push 3",
          body:
            "The heap starts empty. Push `3`: it becomes the root and the size is 1, still below `k = 2`, so nothing is popped.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "array", label: "heap", values: [3], states: { 0: "active" }, caption: "min-heap: index 0 is the smallest" },
            {
              kind: "calc",
              label: "size check",
              left: "1",
              op: ">",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "1 < k → keep everything",
            },
          ],
        },
        {
          title: "Push 2 - heap reaches k",
          body:
            "Push `2`. It is smaller than `3`, so it becomes the new root. The size is now 2, exactly `k`: full, but not over.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "array", label: "heap", values: [2, 3], states: { 0: "active" }, caption: "root 2 is the smallest kept" },
            {
              kind: "calc",
              label: "size check",
              left: "2",
              op: ">",
              right: "2",
              result: "False",
              verdict: "match",
              verdictText: "2 = k → full, no pop",
            },
          ],
        },
        {
          title: "Push 1 - one too many",
          body:
            "Push `1`: it becomes the root and the heap holds 3 items. Look at the comparison before acting: `3 > 2` is true, so the smallest must go.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "array", label: "heap", values: [1, 2, 3], states: { 0: "active" }, caption: "after the push: 3 items" },
            {
              kind: "calc",
              label: "size check",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "3 > k → must pop",
            },
          ],
        },
        {
          title: "Pop the smallest: 1",
          body:
            "`heappop` removes the root - `1`, the smallest value kept. The heap is back to size 2 with root `2`.\n\nWhy is dropping 1 safe? Two kept values are already ≥ it, so it can never be the 2nd largest.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "array", label: "heap", values: [2, 3], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "popped", value: "1", state: "muted" }, { name: "len(heap)", value: "2" }] },
          ],
        },
        {
          title: "Push 5",
          body:
            "Next number `5`. After the push the heap is `[2, 3, 5]`, size 3 again. The comparison `3 > 2` still says one must be popped - and the root tells us which.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "array", label: "heap", values: [2, 3, 5], states: { 0: "active" }, caption: "after the push: 3 items" },
            {
              kind: "calc",
              label: "size check",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "3 > k → must pop",
            },
          ],
        },
        {
          title: "Pop 2 → heap [3, 5]",
          body: "The root `2` leaves. The heap now keeps the two largest values seen so far: `3` and `5`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
            { kind: "array", label: "heap", values: [3, 5], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "popped", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "Push 6",
          body:
            "Push `6` → `[3, 5, 6]`, size 3. The root is still the smallest kept (`3`), so `3 > 2` triggers another pop.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "num", index: 4 }],
            },
            { kind: "array", label: "heap", values: [3, 5, 6], states: { 0: "active" }, caption: "after the push: 3 items" },
            {
              kind: "calc",
              label: "size check",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "3 > k → must pop",
            },
          ],
        },
        {
          title: "Pop 3 → heap [5, 6]",
          body: "`3` is removed; the kept pair is now `[5, 6]` - the two largest values in the whole array.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "num", index: 4 }],
            },
            { kind: "array", label: "heap", values: [5, 6], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "popped", value: "3", state: "muted" }] },
          ],
        },
        {
          title: "Push 4",
          body: "The last number is `4`. Push → `[4, 5, 6]`, size 3, and `3 > 2` once more.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "num", index: 5 }],
            },
            { kind: "array", label: "heap", values: [4, 5, 6], states: { 0: "active" }, caption: "after the push: 3 items" },
            {
              kind: "calc",
              label: "size check",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "3 > k → must pop",
            },
          ],
        },
        {
          title: "Pop 4 → heap [5, 6]",
          body:
            "`4` is the smallest kept, so it leaves. The heap never held more than 3 items and always held the k largest seen so far.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "array", label: "heap", values: [5, 6], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "popped", value: "4", state: "muted" }] },
          ],
        },
        {
          title: "Return heap[0] = 5",
          body:
            "The root is the smallest of the k largest values - the 2nd largest overall: `5`.\n\nEach push and pop costs `log k`, and there are n of them: `O(n log k)` time.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "heap", values: [5, 6], states: { 0: "found" }, caption: "root = kth largest" },
            { kind: "answer", label: "return", value: "5", sub: "O(n log k) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "quickselect",
      name: "Quickselect",
      tagline: "Partition like quicksort, but recurse only into the side that contains rank k - 1.",
      time: "O(n) average",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, len(nums) - 1",
        "target = k - 1                 # 0-based rank of the kth largest",
        "while left <= right:",
        "    pivot = nums[right]",
        "    i = left                   # next slot for a value > pivot",
        "    for j in left..right-1:",
        "        if nums[j] > pivot:",
        "            swap nums[i], nums[j]; i += 1",
        "    swap nums[i], nums[right]   # pivot lands at its final index i",
        "    if i == target: return nums[i]",
        "    if i > target: right = i - 1   # answer is left of the pivot",
        "    else: left = i + 1             # answer is right of the pivot",
      ],
      code: `def find_kth_largest(nums, k):
    left, right = 0, len(nums) - 1
    target = k - 1
    while left <= right:
        pivot = nums[right]
        i = left
        for j in range(left, right):
            if nums[j] > pivot:
                nums[i], nums[j] = nums[j], nums[i]
                i += 1
        nums[i], nums[right] = nums[right], nums[i]
        if i == target:
            return nums[i]
        if i > target:
            right = i - 1
        else:
            left = i + 1
    return nums[left]`,
      steps: [
        {
          title: "Only index k − 1 matters",
          body:
            "Quickselect is quicksort that refuses to sort. Put the kth largest at index `k - 1` and everything to its left is larger - the rest can stay unsorted.\n\nStart with the whole range `[0..5]` and compute the target rank `2 - 1 = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "target = k − 1", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Pivot = nums[right] = 4",
          body:
            "The last element of the range, `4`, becomes the pivot. After partitioning, every value greater than 4 will sit to its left.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              states: { 5: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "pivot", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "pivot", value: "4" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "Scan 3, 2, 1 - none beats 4",
          body:
            "`i` marks the next slot for a value greater than the pivot. For `j = 0, 1, 2` the test `nums[j] > 4` is false, so nothing moves and `i` stays at 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5, 6, 4],
              states: { 0: "compare", 1: "compare", 2: "compare", 5: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "3 > 4", value: "no" },
                { name: "2 > 4", value: "no" },
                { name: "1 > 4", value: "no" },
              ],
            },
          ],
        },
        {
          title: "5 > 4 → swap it left",
          body:
            "At `j = 3` we get `5 > 4`: true. Swap `nums[i]` with `nums[j]` - `5` moves to index 0 - and advance `i` to 1.\n\nThe greater-than-pivot zone grows.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 1, 3, 6, 4],
              states: { 0: "found", 3: "muted", 5: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: ">", right: "4", result: "True", verdict: "match", verdictText: "greater → swap into the left zone" },
          ],
        },
        {
          title: "6 > 4 → swap again",
          body:
            "At `j = 4`: `6 > 4` is true, so swap `nums[1]` with `nums[4]`: `6` joins the big side and `i` becomes 2.\n\nArray so far: `[5, 6, 1, 3, 2, 4]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 1, 3, 2, 4],
              states: { 0: "found", 1: "found", 4: "muted", 5: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "6", op: ">", right: "4", result: "True", verdict: "match", verdictText: "greater → swap into the left zone" },
          ],
        },
        {
          title: "Drop the pivot into index 2",
          body:
            "The scan is over. Swap the pivot `4` with `nums[i] = nums[2]`: `[5, 6, 4, 3, 2, 1]`.\n\nThe partition is complete - everything left of index 2 is greater than 4, everything right is not.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 4, 3, 2, 1],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "pivot", index: 2, tone: "mint" }],
              caption: "pivot 4 is now at its final index 2",
            },
          ],
        },
        {
          title: "Pivot index 2 > target 1 → go left",
          body:
            "Compute the comparison first: the pivot's final index is `2`, the target rank is `1`, and `2 > 1`. The answer must be to the left, so the right half is discarded: `right = 1`.\n\nOne comparison threw away three elements.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 4, 3, 2, 1],
              states: { 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "too-big", verdictText: "pivot index > target → search left" },
          ],
        },
        {
          title: "Second pivot: nums[1] = 6",
          body: "The range is now `[0..1]`. Its last element, `6`, becomes the pivot.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 4, 3, 2, 1],
              states: { 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "pivot", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "vars", items: [{ name: "pivot", value: "6" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "5 > 6? No",
          body:
            "The only `j` is 0: `5 > 6` is false, so no swap happens and `i` stays 0.\n\nA pivot that is already the largest of its range ends up at the left edge.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 6, 4, 3, 2, 1],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: ">", right: "6", result: "False", verdict: "too-small", verdictText: "not greater → leave 5 where it is" },
          ],
        },
        {
          title: "Pivot 6 lands at index 0",
          body: "Swap the pivot with `nums[0]`: `[6, 5, 4, 3, 2, 1]`. The pivot's final index is `0` - one slot left of the target.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 5, 4, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "pivot", index: 0, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
          ],
        },
        {
          title: "0 < target 1 → go right",
          body:
            "Now `0 < 1`, so the answer is on the right of the pivot: `left = 1`. The range shrinks to the single index `[1..1]`.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 5, 4, 3, 2, 1],
              states: { 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True", verdict: "too-small", verdictText: "pivot index < target → search right" },
          ],
        },
        {
          title: "Final pass: index 1 = target",
          body:
            "`left = right = 1`: the range is one cell holding `5`. The scan is empty, the pivot swaps with itself, and its index `1` equals the target.\n\nReturn `nums[1] = 5`. On average each partition halves the range, giving `O(n)` expected time.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 5, 4, 3, 2, 1],
              states: { 1: "found" },
              pointers: [{ name: "target", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "=", right: "1", result: "True", verdict: "match", verdictText: "pivot index = target → return nums[1]" },
            { kind: "answer", label: "return", value: "5", sub: "O(n) average · O(1) extra space · O(n²) worst case" },
          ],
        },
      ],
    },
  ],
};
