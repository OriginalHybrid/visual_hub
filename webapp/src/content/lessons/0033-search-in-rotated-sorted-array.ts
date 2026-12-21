import type { Lesson } from "../../lib/types";

export const searchInRotatedSortedArray: Lesson = {
  question: 33,
  statement:
    "Given `nums`, an ascending sorted array of distinct integers that has been rotated at an unknown pivot, and a `target`, return the index of `target` if it is present, or `-1` if it is not. The algorithm must run in `O(log n)` time.",
  example: {
    input: "nums = [4, 5, 6, 7, 0, 1, 2], target = 0",
    output: "4",
    explanation: "0 sits at index 4 - the rotation point. Searching for 3 would return -1.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Ignore the rotation entirely and compare every value with the target.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i, num in enumerate(nums):",
        "    if num == target:",
        "        return i",
        "return -1",
      ],
      code: `def search(nums, target):
    for i, num in enumerate(nums):
        if num == target:
            return i
    return -1`,
      steps: [
        {
          title: "Ignore the rotation, scan everything",
          body:
            "The array is sorted-then-rotated, but every value still sits at exactly one index. The most literal solution: walk left to right and compare.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "target", value: "0" }] },
          ],
        },
        {
          title: "i = 0: 4 == 0?",
          body: "Compare the current value with the target: `4 == 0` is False, so move on.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "4", op: "==", right: "0", result: "False" },
          ],
        },
        {
          title: "i = 1..3: 5, 6, 7 - still no",
          body:
            "Each step repeats the same comparison. At `i = 3` the value is 7: `7 == 0` is False again, so the scan keeps moving.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "7", op: "==", right: "0", result: "False" },
          ],
        },
        {
          title: "i = 4: 0 == 0 ✓",
          body:
            "Finally a match: `0 == 0` is True, so line 4 returns the current index.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "return index 4",
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "If the loop finished without a match, `return -1` would report the target as absent.\n\nThis is correct, but it ignores the sorted structure the problem worked so hard to give us.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "Too slow for the requirement",
            text: "The statement asks for O(log n). A full scan is O(n) - for an array of a million entries that is a million comparisons instead of about 20.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 4: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "index of 0" },
          ],
        },
      ],
    },
    {
      id: "find-pivot",
      name: "Find the pivot, then binary search",
      tagline:
        "One binary search locates the minimum; a second searches the sorted run that must contain the target.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, n - 1",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if nums[mid] > nums[hi]: lo = mid + 1",
        "    else: hi = mid",
        "pivot = lo",
        "if nums[pivot] <= target <= nums[-1]:",
        "    lo, hi = pivot, n - 1",
        "else:",
        "    lo, hi = 0, pivot - 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if nums[mid] == target: return mid",
        "    if nums[mid] < target: lo = mid + 1",
        "    else: hi = mid - 1",
        "return -1",
      ],
      code: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo < hi:                    # 1) find the minimum
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    pivot = lo
    if nums[pivot] <= target <= nums[-1]:
        lo, hi = pivot, len(nums) - 1  # 2) search the right run
    else:
        lo, hi = 0, pivot - 1          #    or the left run
    while lo <= hi:                   # 3) plain binary search
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
      steps: [
        {
          title: "Find the pivot first",
          body:
            "The array is two sorted runs glued together: `[4,5,6,7]` then `[0,1,2]`. The pivot is the index of the minimum (4 here).\n\nOnce the pivot is known, a plain binary search on the correct run finishes the job.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 0, to: 6 },
              caption: "ascending, then it wraps - find where",
            },
            { kind: "vars", items: [{ name: "target", value: "0" }] },
          ],
        },
        {
          title: "mid = (0 + 6) // 2 = 3",
          body:
            "Compare the middle value with the value at `hi`: `nums[mid] = 7`, `nums[hi] = 2`.\n\nIf `nums[mid] > nums[hi]` the array wraps somewhere to the right of `mid`, so the minimum must be there.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 3: "compare", 6: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 3 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 0, to: 6 },
            },
            { kind: "calc", label: "mid", left: "6", op: "//", right: "2", result: "3" },
            { kind: "calc", label: "nums[mid] vs nums[hi]", left: "7", op: ">", right: "2", result: "True" },
          ],
        },
        {
          title: "7 > 2 → lo = 4",
          body:
            "The comparison is True, so discard everything up to `mid`: `lo = mid + 1 = 4`. The left run `[4,5,6,7]` is fully sorted and way too big to contain the minimum.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 4, to: 6 },
            },
            {
              kind: "calc",
              left: "7",
              op: ">",
              right: "2",
              result: "True",
              verdictText: "the wrap is to the right",
            },
          ],
        },
        {
          title: "mid = (4 + 6) // 2 = 5",
          body: "Now `nums[mid] = 1` and `nums[hi] = 2`. Compare them.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 5: "compare", 6: "compare" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "mid", index: 5 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 4, to: 6 },
            },
            { kind: "calc", label: "mid", left: "10", op: "//", right: "2", result: "5" },
          ],
        },
        {
          title: "1 ≤ 2 → hi = mid = 5",
          body:
            "The comparison is False: `nums[mid] <= nums[hi]`, so `mid` might itself be the minimum. Keep it in range and move `hi` down to 5.\n\nThis is the classic \"minimum in a rotated array\" binary search.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 5: "active" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 5, tone: "mint" },
              ],
              window: { from: 4, to: 5 },
            },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "mid = (4 + 5) // 2 = 4",
          body: "`nums[mid] = 0` versus `nums[hi] = 1` - one more comparison.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "compare", 5: "compare" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "mid", index: 4 },
                { name: "hi", index: 5, tone: "mint" },
              ],
              window: { from: 4, to: 5 },
            },
            { kind: "calc", label: "mid", left: "9", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "0 ≤ 1 → hi = 4 → pivot = 4",
          body:
            "False again → `hi = 4`. Now `lo == hi`, the while loop ends, and `pivot = lo = 4`.\n\nBoth runs are sorted: `[4,5,6,7]` on the left of the pivot and `[0,1,2]` from it to the end.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 4, tone: "mint" },
                { name: "pivot", index: 4, tone: "accent" },
              ],
              window: { from: 4, to: 4 },
            },
            { kind: "vars", items: [{ name: "pivot", value: "4", state: "found" }] },
          ],
        },
        {
          title: "target 0 ≥ nums[4] = 0 → right run",
          body:
            "The right run covers indexes 4..6. If the target is at least `nums[pivot]` it can only live there; otherwise it must be in the left run. `0 >= 0` → search `[4..6]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 4, to: 6 },
            },
            {
              kind: "calc",
              label: "nums[pivot] ≤ target",
              left: "0",
              op: "≤",
              right: "0",
              result: "True",
              verdictText: "and 0 ≤ 2 → the right run",
            },
          ],
        },
        {
          title: "Binary search: mid = 5",
          body:
            "Plain binary search inside the run: `mid = (4 + 6) // 2 = 5` and `nums[5] = 1`. Compare with the target: `1 < 0` is False.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 5: "compare" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "mid", index: 5 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 4, to: 6 },
            },
            { kind: "calc", label: "mid", left: "10", op: "//", right: "2", result: "5" },
            { kind: "calc", label: "nums[mid] < target", left: "1", op: "<", right: "0", result: "False" },
          ],
        },
        {
          title: "Not smaller → hi = 4",
          body:
            "Since `nums[mid]` is not below the target, the target can only be at `mid` or to its left: `hi = mid - 1 = 4`.",
          pseudoLine: 15,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 5: "out" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 4, to: 4 },
            },
          ],
        },
        {
          title: "mid = 4: 0 == 0 → return 4",
          body:
            "`mid = (4 + 4) // 2 = 4` and `nums[4] == 0` → match, return 4.\n\nTwo binary searches, each O(log n) - still O(log n) overall with O(1) space.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "mid", index: 4 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "return index 4",
            },
            { kind: "answer", label: "return", value: "4", sub: "index of 0" },
          ],
        },
      ],
    },
    {
      id: "pruned-binary-search",
      name: "One binary search, prune the sorted half",
      tagline:
        "At every mid one half is sorted - test whether the target lies inside it and discard the other half.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, n - 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if nums[mid] == target: return mid",
        "    if nums[lo] <= nums[mid]:          # left half sorted",
        "        if nums[lo] <= target < nums[mid]: hi = mid - 1",
        "        else: lo = mid + 1",
        "    else:                             # right half sorted",
        "        if nums[mid] < target <= nums[hi]: lo = mid + 1",
        "        else: hi = mid - 1",
        "return -1",
      ],
      code: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:          # left half is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:                             # right half is sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
      steps: [
        {
          title: "The invariant: one half is sorted",
          body:
            "Cut a rotated sorted array at any `mid`: at least one of `[lo..mid]` and `[mid..hi]` is sorted ascending. That single fact drives the search.\n\nAt each step: if the target lies inside the sorted half, keep it; otherwise keep the other half.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 0, to: 6 },
            },
            { kind: "vars", items: [{ name: "target", value: "0" }] },
          ],
        },
        {
          title: "mid = 3: nums[3] = 7 ≠ 0",
          body:
            "`mid = (0 + 6) // 2 = 3`. First the easy exit: is `nums[mid] == target`? `7 == 0` is False, so keep going.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 3: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 3 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 0, to: 6 },
            },
            { kind: "calc", label: "mid", left: "6", op: "//", right: "2", result: "3" },
            { kind: "calc", left: "7", op: "==", right: "0", result: "False" },
          ],
        },
        {
          title: "Left half sorted: 4 ≤ 7",
          body:
            "Compare the ends of the left half: `nums[lo] = 4 <= nums[mid] = 7` → True, so `[4,5,6,7]` is sorted ascending.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 3 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "4", op: "≤", right: "7", result: "True" },
          ],
        },
        {
          title: "0 ∉ [4, 7) → discard the left half",
          body:
            "The target must satisfy `nums[lo] <= target < nums[mid]` to be inside the sorted left half. `4 <= 0` is False → it cannot be there, so `lo = mid + 1 = 4`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 4, to: 6 },
            },
            { kind: "calc", left: "4", op: "≤", right: "0", result: "False" },
          ],
        },
        {
          title: "mid = 5: nums[5] = 1 ≠ 0",
          body: "`mid = (4 + 6) // 2 = 5`, and `1 == 0` is False again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 5: "compare" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "mid", index: 5 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 4, to: 6 },
            },
            { kind: "calc", label: "mid", left: "10", op: "//", right: "2", result: "5" },
            { kind: "calc", left: "1", op: "==", right: "0", result: "False" },
          ],
        },
        {
          title: "Left half sorted: 0 ≤ 1",
          body:
            "`nums[lo] = 0 <= nums[mid] = 1` → True, so `[0, 1]` is sorted. (If this were False the right half would be the sorted one, and we would test `nums[mid] < target <= nums[hi]` instead.)",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "visited", 5: "visited" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "mid", index: 5 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 4, to: 5 },
            },
            { kind: "calc", left: "0", op: "≤", right: "1", result: "True" },
          ],
        },
        {
          title: "0 ∈ [0, 1) → hi = 4",
          body:
            "`nums[lo] <= target < nums[mid]`: `0 <= 0 < 1` is True → the target must be in the left half, so discard the right: `hi = mid - 1 = 4`.\n\nDiscarding `mid` itself is safe - we already proved `nums[mid] != target`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active", 5: "out", 6: "out" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 4, to: 4 },
            },
            { kind: "calc", left: "0", op: "≤", right: "0", result: "True" },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True" },
          ],
        },
        {
          title: "mid = 4: 0 == 0 → return 4",
          body:
            "`mid = (4 + 4) // 2 = 4` and `nums[4] == 0` → match. Return 4.\n\nHad the loop ended without a match, the last line would return −1. Each iteration halves the range, so this is O(log n) with O(1) space.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 6, 7, 0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "mid", index: 4 },
                { name: "hi", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "8", op: "//", right: "2", result: "4" },
            {
              kind: "calc",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "return index 4",
            },
            { kind: "answer", label: "return", value: "4", sub: "index of 0 · O(log n) time, O(1) space" },
          ],
        },
      ],
    },
  ],
};
