import type { Lesson } from "../../lib/types";

export const sortAnArray: Lesson = {
  question: 912,
  statement:
    "Given an array of integers `nums`, sort it in ascending order and return the sorted array. Solve it yourself without calling any built-in sort function.",
  example: {
    input: "nums = [5, 2, 3, 1]",
    output: "[1, 2, 3, 5]",
    explanation: "Every approach below is traced on this same four-element array, so the traces can be compared.",
  },
  tags: ["Array", "Sorting", "Divide and Conquer", "Merge Sort", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "insertion",
      name: "Insertion sort",
      tagline: "Keep a sorted prefix and slide each new value left until it fits.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i in 1..n-1:",
        "    key = nums[i]",
        "    j = i - 1",
        "    while j >= 0 and nums[j] > key:",
        "        nums[j+1] = nums[j]      # shift right",
        "        j -= 1",
        "    nums[j+1] = key             # drop key in place",
        "return nums",
      ],
      code: `def sort_array(nums):
    for i in range(1, len(nums)):
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key
    return nums`,
      steps: [
        {
          title: "i = 1: take key = 2",
          body:
            "The prefix `nums[0..i-1]` is already sorted - at the start that is just `[5]`. Take the next value as `key` and walk left while the neighbours are bigger.\n\n`i = 1`, so `key = nums[1] = 2` and `j = i - 1 = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 3, 1],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "key", value: "2" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare 5 > 2",
          body:
            "The while loop asks two things: is `j` still inside the array, and is `nums[j]` bigger than `key`?\n\nHere `5 > 2` - compute the comparison first, then act on it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 3, 1],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 0, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "compare", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: ">", right: "2", result: "True", verdict: "too-big", verdictText: "5 is bigger → shift it right" },
          ],
        },
        {
          title: "Shift 5 right, j becomes -1",
          body:
            "The bigger value slides one slot right: `nums[1] = 5`. The slot at index 0 is now a free copy, and `key = 2` is still held aside in a variable.\n\nThen `j -= 1` → `j = -1`, so the while condition fails next time.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 5, 3, 1],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
              caption: "the second 5 is a copy - the real 5 is still at index 1",
            },
            { kind: "vars", items: [{ name: "key", value: "2" }, { name: "j", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "Drop key 2 at index 0",
          body:
            "`j = -1` means no element left of the key is bigger, so the key belongs at `j + 1 = 0`.\n\n`[2, 5, 3, 1]` - the first two elements are now sorted.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 3, 1],
              states: { 0: "found", 1: "visited" },
            },
            { kind: "vars", items: [{ name: "key", value: "2" }, { name: "write at", value: "j + 1 = 0", state: "found" }] },
          ],
        },
        {
          title: "i = 2: key = 3",
          body:
            "Move to the next unsorted value: `key = nums[2] = 3`, `j = 1`. The sorted prefix is `[2, 5]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 3, 1],
              states: { 0: "visited", 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "key", value: "3" }, { name: "j", value: "1" }] },
          ],
        },
        {
          title: "Compare 5 > 3 → shift",
          body:
            "`5 > 3` is true, so 5 moves right into index 2 and `j` drops to 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 5, 1],
              states: { 0: "compare", 1: "visited", 2: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "5", op: ">", right: "3", result: "True", verdict: "too-big", verdictText: "5 is bigger → shift it right" },
          ],
        },
        {
          title: "Compare 2 > 3 → stop",
          body:
            "Now `j = 0`. The comparison is `2 > 3` → false, so the walking stops: everything left of the key is already smaller.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 5, 1],
              states: { 0: "compare", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: ">", right: "3", result: "False", verdict: "too-small", verdictText: "2 ≤ 3 → stop walking left" },
          ],
        },
        {
          title: "Drop key 3 at index 1",
          body: "Write the held key into the free slot: `nums[j + 1] = nums[1] = 3` → `[2, 3, 5, 1]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5, 1],
              states: { 0: "visited", 1: "found", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "key", value: "3" }, { name: "write at", value: "j + 1 = 1", state: "found" }] },
          ],
        },
        {
          title: "i = 3: key = 1 walks past 5, 3, 2",
          body:
            "`key = 1` is smaller than every value in the prefix, so the while loop runs three times: shift 5, then 3, then 2. Each shift moves `j` one step left until `j = -1`.\n\nThe array becomes `[2, 2, 3, 5]` - the three copies wait for the key.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "too-big", verdictText: "last comparison → shift 2 too" },
            { kind: "vars", items: [{ name: "key", value: "1" }, { name: "j", value: "-1" }, { name: "shifted", value: "5, 3, 2" }] },
          ],
        },
        {
          title: "Drop 1 at index 0 → sorted",
          body:
            "`j = -1`, so `key = 1` goes to index 0 and the array is `[1, 2, 3, 5]`.\n\nInsertion sort is correct but each value may walk past every earlier one - O(n²) shifts in the worst case.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Best case is O(n)",
            text: "On an already sorted array every comparison stops immediately, so only one pass happens. The O(n²) cost appears when the array is reversed.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3, 5]", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "merge",
      name: "Merge sort",
      tagline: "Split until pieces are single elements, then merge sorted pieces pairwise.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "if len(nums) <= 1: return nums",
        "mid = len(nums) // 2",
        "left = sort_array(nums[:mid])",
        "right = sort_array(nums[mid:])",
        "out, i, j = [], 0, 0",
        "while i < len(left) and j < len(right):",
        "    if left[i] <= right[j]: take left[i]",
        "    else: take right[j]",
        "append the leftover tail",
        "return out",
      ],
      code: `def sort_array(nums):
    def merge(left, right):
        out, i, j = [], 0, 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                out.append(left[i])
                i += 1
            else:
                out.append(right[j])
                j += 1
        return out + left[i:] + right[j:]
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = sort_array(nums[:mid])
    right = sort_array(nums[mid:])
    return merge(left, right)`,
      steps: [
        {
          title: "Split [5, 2, 3, 1] at mid = 2",
          body:
            "Merge sort never compares far-apart elements directly. It first cuts the array in half and sorts each half on its own.\n\n`mid = 4 // 2 = 2`, so the halves are `[5, 2]` and `[3, 1]`.",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 3, 1],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted" },
              window: { from: 0, to: 1 },
              caption: "highlighted: the left half sent to the first recursive call",
            },
            { kind: "vars", items: [{ name: "mid", value: "2" }, { name: "left", value: "[5, 2]" }, { name: "right", value: "[3, 1]" }] },
          ],
        },
        {
          title: "Recurse into [5, 2] and split again",
          body:
            "The left call gets `[5, 2]`. Its own `mid = 1`, so it splits into `[5]` and `[2]`.\n\nThe call stack grows - each frame waits for its children.",
          pseudoLine: 3,
          codeLine: 15,
          visual: [
            { kind: "array", label: "left half", values: [5, 2], states: { 0: "active", 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort([5, 2])", state: "active" },
                { name: "sort([5, 2, 3, 1])", args: "waiting for its halves", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: [5] and [2] return at once",
          body:
            "A single element is already sorted - that is the `len(nums) <= 1` line. Both `[5]` and `[2]` return without any comparison.\n\nNow `merge([5], [2])` is called to put the two sorted pieces together.",
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "sort([2])", args: "len 1 → return [2]", state: "returning" },
                { name: "sort([5])", args: "done → [5]", state: "done" },
                { name: "sort([5, 2])", args: "merge([5], [2]) next", state: "active" },
                { name: "sort([5, 2, 3, 1])", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Merge: compare 5 ≤ 2",
          body:
            "Merging walks both sorted pieces with `i` and `j` and always takes the smaller front value. Compute the comparison first: `5 ≤ 2` is false.\n\nSo the smaller front is `right[j] = 2`.",
          pseudoLine: 7,
          codeLine: 5,
          visual: [
            { kind: "array", label: "left", values: [5], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "right", values: [2], pointers: [{ name: "j", index: 0, tone: "mint" }] },
            { kind: "calc", left: "5", op: "≤", right: "2", result: "False", verdict: "too-big", verdictText: "left is bigger → take right[j]" },
          ],
        },
        {
          title: "Take 2, then append the leftover 5",
          body:
            "`2` goes into `out` and `j` becomes 1 - the right piece is exhausted. The `while` ends and `out + left[i:] + right[j:]` appends the rest of `left`: `[2] + [5] = [2, 5]`.\n\nA merge of two sorted pieces is always sorted.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: [2, 5],
              states: { 0: "found", 1: "visited" },
              caption: "2 came from the right piece, 5 was the leftover",
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "j", value: "1" }, { name: "out", value: "[2, 5]", state: "found" }] },
          ],
        },
        {
          title: "Right half: merge [3] and [1] → [1, 3]",
          body:
            "The same story on `[3, 1]`: compare `3 ≤ 1` → false, take 1, then append the leftover 3.\n\nNow both halves are sorted: `[2, 5]` and `[1, 3]`.",
          pseudoLine: 7,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "right half merged",
              values: [1, 3],
              states: { 0: "found", 1: "visited" },
            },
            { kind: "calc", left: "3", op: "≤", right: "1", result: "False", verdict: "too-big", verdictText: "take 1, then append 3" },
          ],
        },
        {
          title: "Final merge: compare 2 ≤ 1",
          body:
            "Now merge the two sorted halves `left = [2, 5]`, `right = [1, 3]`. The fronts are 2 and 1: `2 ≤ 1` is false, so 1 is taken into `out` and `j` becomes 1.",
          pseudoLine: 7,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [2, 5],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "right",
              values: [1, 3],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "≤", right: "1", result: "False", verdict: "too-big", verdictText: "take right[j] = 1" },
            { kind: "vars", items: [{ name: "out", value: "[1]" }] },
          ],
        },
        {
          title: "Compare 2 ≤ 3 → take 2",
          body:
            "`j` now points at 3 while `i` still points at 2. `2 ≤ 3` is true, so the left front wins and `i` moves to 1. `out = [1, 2]`.",
          pseudoLine: 7,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [2, 5],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "right",
              values: [1, 3],
              states: { 0: "visited" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "≤", right: "3", result: "True", verdict: "match", verdictText: "take left[i] = 2" },
            { kind: "vars", items: [{ name: "out", value: "[1, 2]" }] },
          ],
        },
        {
          title: "Compare 5 ≤ 3 → take 3",
          body:
            "`i = 1` points at 5, `j = 1` points at 3. `5 ≤ 3` is false, so 3 is taken and the right piece is exhausted. `out = [1, 2, 3]`.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [2, 5],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "right",
              values: [1, 3],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "≤", right: "3", result: "False", verdict: "too-big", verdictText: "take right[j] = 3" },
            { kind: "vars", items: [{ name: "out", value: "[1, 2, 3]" }] },
          ],
        },
        {
          title: "Append the leftover 5 → answer",
          body:
            "`j` ran out, so the tail of `left` (`[5]`) is appended: `[1, 2, 3] + [5] = [1, 2, 3, 5]`.\n\nEvery level of the recursion merges in linear time, and there are log n levels - that is where O(n log n) comes from.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3, 5]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "quick",
      name: "Quick sort",
      tagline: "Partition around a pivot until every piece around a fixed pivot is sorted.",
      time: "O(n log n) average, O(n²) worst",
      space: "O(log n) average stack",
      pseudocode: [
        "quick(lo, hi):",
        "    if lo >= hi: return",
        "    pivot = nums[hi]",
        "    i = lo - 1",
        "    for j in lo..hi-1:",
        "        if nums[j] <= pivot:",
        "            i += 1; swap nums[i], nums[j]",
        "    swap nums[i+1], nums[hi]      # pivot into place",
        "    quick(lo, i); quick(i+2, hi)",
        "quick(0, n-1); return nums",
      ],
      code: `def sort_array(nums):
    def partition(lo, hi):
        pivot = nums[hi]
        i = lo - 1
        for j in range(lo, hi):
            if nums[j] <= pivot:
                i += 1
                nums[i], nums[j] = nums[j], nums[i]
        nums[i + 1], nums[hi] = nums[hi], nums[i + 1]
        return i + 1
    def quick(lo, hi):
        if lo >= hi:
            return
        p = partition(lo, hi)
        quick(lo, p - 1)
        quick(p + 1, hi)
    quick(0, len(nums) - 1)
    return nums`,
      steps: [
        {
          title: "quick(0, 3): pivot = 1",
          body:
            "Quick sort picks a **pivot** and rearranges the range so that everything smaller sits to its left and everything bigger to its right. The pivot is then final.\n\nHere `pivot = nums[3] = 1`, `i = lo - 1 = -1`, and `j` will scan `0..2`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 3, 1],
              states: { 3: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "lo, hi", value: "0, 3" },
                { name: "pivot", value: "1" },
                { name: "i", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "j = 0: is 5 ≤ 1?",
          body:
            "Only values `<= pivot` are moved into the left zone. `5 ≤ 1` is false, so nothing happens - `i` stays at -1.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 3, 1],
              states: { 0: "compare", 3: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "≤", right: "1", result: "False", verdict: "too-big", verdictText: "leave 5 on the right side" },
          ],
        },
        {
          title: "j = 1: is 2 ≤ 1?",
          body:
            "`2 ≤ 1` is false again. The left zone stays empty and `i` is still -1.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 3, 1],
              states: { 0: "muted", 1: "compare", 3: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "≤", right: "1", result: "False", verdict: "too-big", verdictText: "still bigger than the pivot" },
          ],
        },
        {
          title: "j = 2: is 3 ≤ 1?",
          body:
            "`3 ≤ 1` is false too. Every element was bigger than the pivot, so the left zone never grew.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 2, 3, 1],
              states: { 0: "muted", 1: "muted", 2: "compare", 3: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "≤", right: "1", result: "False", verdict: "too-big", verdictText: "no swaps in this pass" },
          ],
        },
        {
          title: "Pivot 1 goes to the front",
          body:
            "The final swap puts the pivot right after the left zone: `nums[i+1] = nums[0]` swaps with `nums[hi] = nums[3]`.\n\nResult `[1, 2, 3, 5]` with `p = 0` - the pivot 1 is now in its final position.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "found" },
              connectors: [{ from: 0, to: 3, label: "swap", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "p", value: "i + 1 = 0", state: "found" }] },
          ],
        },
        {
          title: "quick(1, 3): pivot = 5",
          body:
            "The left side `quick(0, -1)` is empty. The right side is `[2, 3, 5]` at indexes 1..3: `pivot = nums[3] = 5`, `i = 0`, `j` scans 1..2.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "visited", 3: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "lo, hi", value: "1, 3" }, { name: "pivot", value: "5" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "j = 1: 2 ≤ 5 → swap with itself",
          body:
            "Now the comparison succeeds: `2 ≤ 5` is true, so `i` becomes 1 and `nums[1]` swaps with `nums[1]` - no visible change, but the left zone grew.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "visited", 1: "compare", 3: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }, { name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "≤", right: "5", result: "True", verdict: "match", verdictText: "i = 1, swap lands on the same cell" },
          ],
        },
        {
          title: "j = 2: 3 ≤ 5 → swap with itself",
          body:
            "`3 ≤ 5` is true as well: `i` becomes 2 and again the swap is a no-op because `i == j`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }, { name: "i", index: 2 }],
            },
            { kind: "calc", left: "3", op: "≤", right: "5", result: "True", verdict: "match", verdictText: "i = 2, still no visible swap" },
          ],
        },
        {
          title: "Pivot 5 is already last → p = 3",
          body:
            "Swap `nums[i+1] = nums[3]` with the pivot at `nums[3]` - same cell again. `p = 3`, so the next call is `quick(1, 2)`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "visited", 3: "found" },
            },
            { kind: "vars", items: [{ name: "p", value: "3", state: "found" }] },
          ],
        },
        {
          title: "quick(1, 2): 2 ≤ 3 → p = 2",
          body:
            "The last range is `[2, 3]`: pivot 3, `j = 1` points at 2. `2 ≤ 3` is true, `i` becomes 1, and the pivot swap keeps 3 at index 2.\n\nThen `quick(1, 1)` and `quick(3, 2)` both hit the base case `lo >= hi` and return.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 1: "compare", 2: "active", 3: "visited" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "≤", right: "3", result: "True", verdict: "match", verdictText: "pivot 3 stays at index 2" },
          ],
        },
        {
          title: "Every pivot is final → sorted",
          body:
            "Each call fixes exactly one pivot, and the pieces shrink until they have one element. The array is `[1, 2, 3, 5]`.\n\nAverage O(n log n), but a bad pivot (like the smallest element every time) gives O(n²) - here the first pivot 1 was the smallest possible.",
          pseudoLine: 10,
          codeLine: 18,
          note: {
            kind: "warn",
            title: "Worst case",
            text: "Already sorted input with last-element pivots peels off one element per call: n + (n-1) + ... comparisons. Random or median pivots avoid it in practice.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3, 5]", sub: "average O(n log n) · in-place" },
          ],
        },
      ],
    },
    {
      id: "heap",
      name: "Heap sort",
      tagline: "Turn the array into a max-heap, then pop the maximum to the back n times.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "# build a max-heap: index i has children 2i+1, 2i+2",
        "for i in n//2-1 down to 0:",
        "    sift(i, n-1)",
        "# sort: move the current max to the back",
        "for end in n-1 down to 1:",
        "    swap nums[0], nums[end]",
        "    sift(0, end-1)",
        "return nums",
        "sift(i, end):",
        "    while 2i+1 <= end:",
        "        child = 2i+1",
        "        if right child exists and is bigger: child += 1",
        "        if nums[i] >= nums[child]: return",
        "        swap nums[i], nums[child]; i = child",
      ],
      code: `def sort_array(nums):
    n = len(nums)
    def sift(i, end):
        while 2 * i + 1 <= end:
            child = 2 * i + 1
            if child + 1 <= end and nums[child] < nums[child + 1]:
                child += 1
            if nums[i] >= nums[child]:
                return
            nums[i], nums[child] = nums[child], nums[i]
            i = child
    for i in range(n // 2 - 1, -1, -1):
        sift(i, n - 1)
    for end in range(n - 1, 0, -1):
        nums[0], nums[end] = nums[end], nums[0]
        sift(0, end - 1)
    return nums`,
      steps: [
        {
          title: "Build: sift(1, 3)",
          body:
            "The array doubles as a binary tree: index `i` has children `2i+1` and `2i+2`. Index 1 has only child 3. Building starts at the last parent, `n//2 - 1 = 1`.\n\nCompare parent 2 with child 1: `2 ≥ 1` - already a valid max-heap piece, so `sift` returns.",
          pseudoLine: 13,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [5, 2, 3, 1],
              states: { 1: "active", 3: "compare" },
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "i", index: 1 }, { name: "child", index: 3, tone: "mint" }],
              caption: "i = 1 → children 3, 4 · only index 3 exists",
            },
            { kind: "calc", left: "2", op: "≥", right: "1", result: "True", verdict: "match", verdictText: "parent is bigger → stop" },
          ],
        },
        {
          title: "sift(0, 3): pick the bigger child",
          body:
            "Index 0 has children 1 (value 2) and 2 (value 3). A max-heap must compare the parent with the **larger** child, so first compute `2 < 3`.\n\nIt is true, so `child` becomes 2.",
          pseudoLine: 12,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [5, 2, 3, 1],
              states: { 0: "active", 1: "compare", 2: "compare" },
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "i", index: 0 }],
              caption: "children of 0 are 1 and 2",
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "match", verdictText: "child = 2 (value 3)" },
          ],
        },
        {
          title: "5 ≥ 3 → nothing to swap",
          body:
            "Compare the parent with the chosen child: `5 ≥ 3`. True, so the heap property holds and `sift` returns.\n\nAfter the whole build loop, `[5, 2, 3, 1]` is already a max-heap: every parent is at least as big as its children.",
          pseudoLine: 13,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: [5, 2, 3, 1],
              states: { 0: "active", 2: "compare" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "calc", left: "5", op: "≥", right: "3", result: "True", verdict: "match", verdictText: "max-heap ready" },
          ],
        },
        {
          title: "Extract max: swap 5 and 1",
          body:
            "The root is the maximum. Swap it with the last heap element: `[5, 2, 3, 1]` → `[1, 2, 3, 5]`. Index 3 is now sorted forever; the heap part is indexes 0..2.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "active", 3: "found" },
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "end", index: 3, tone: "mint" }],
              caption: "5 is in its final position",
            },
            { kind: "vars", items: [{ name: "end", value: "3" }] },
          ],
        },
        {
          title: "sift(0, 2): bigger child is 3",
          body:
            "The new root 1 is probably too small. Its children are 2 and 3: `2 < 3` → true, so the bigger child is index 2 with value 3.",
          pseudoLine: 12,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "active", 1: "compare", 2: "compare", 3: "found" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True", verdict: "match", verdictText: "child = 2 (value 3)" },
          ],
        },
        {
          title: "1 ≥ 3? No → swap down",
          body:
            "`1 ≥ 3` is false: the parent is smaller than its child, so swap them: `[3, 2, 1, 5]`. Then `i = 2`, which has no children in `0..2`, so the sift stops.",
          pseudoLine: 14,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 1, 5],
              states: { 0: "found", 2: "visited", 3: "found" },
              indexLabels: [0, 1, 2, 3],
              connectors: [{ from: 0, to: 2, label: "swap", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "≥", right: "3", result: "False", verdict: "too-small", verdictText: "swap parent and child" },
          ],
        },
        {
          title: "Extract again: swap 3 and 1",
          body:
            "The root 3 is the maximum of the remaining heap. Swap it with the last heap cell (index 2): `[1, 2, 3, 5]`, and `end` becomes 2.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "active", 2: "found", 3: "found" },
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "end", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "end", value: "2" }] },
          ],
        },
        {
          title: "sift(0, 1): 1 ≥ 2? No → swap",
          body:
            "Child 1 has value 2. `1 ≥ 2` is false, so swap: `[2, 1, 3, 5]`. The heap part is `[2, 1]`, a valid max-heap.",
          pseudoLine: 14,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3, 5],
              states: { 0: "found", 1: "visited", 2: "found", 3: "found" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "calc", left: "1", op: "≥", right: "2", result: "False", verdict: "too-small", verdictText: "swap parent and child" },
          ],
        },
        {
          title: "Last extract: swap 2 and 1",
          body:
            "`end = 1`: swap the root 2 with index 1 → `[1, 2, 3, 5]`. Then `sift(0, 0)` finds no child and returns immediately.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "active", 1: "found", 2: "found", 3: "found" },
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "vars", items: [{ name: "end", value: "1" }, { name: "heap left", value: "[1]" }] },
          ],
        },
        {
          title: "Sorted in place",
          body:
            "Every extraction placed one maximum at the back, so the array is `[1, 2, 3, 5]`.\n\nHeap sort is the only approach here that is both O(n log n) **worst case** and O(1) extra space.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 5],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2, 3, 5]", sub: "O(n log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
