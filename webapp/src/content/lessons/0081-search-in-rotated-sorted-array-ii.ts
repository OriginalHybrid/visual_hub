import type { Lesson } from "../../lib/types";

export const searchInRotatedSortedArrayII: Lesson = {
  question: 81,
  statement:
    "Given the integer array `nums` - sorted in non-decreasing order, then rotated at an unknown pivot, possibly with duplicates - and a `target`, return `True` if `target` is in `nums`, else `False`. Reduce the search space like a binary search instead of scanning everything.",
  example: {
    input: "nums = [2, 5, 6, 0, 0, 1, 2], target = 0",
    output: "True",
    explanation: "0 appears at indexes 3 and 4. Searching for 3 in the same array would return False.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Ignore the rotation and compare every value with the target.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i, num in enumerate(nums):",
        "    if num == target:",
        "        return True",
        "return False",
      ],
      code: `def search(nums, target):
    for i, num in enumerate(nums):
        if num == target:
            return True
    return False`,
      steps: [
        {
          title: "The rotation loses nothing",
          body:
            "Rotating only reorders the array - every element is still at some index. So the most literal solution ignores the structure completely: walk left to right and compare each value with the target.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "target", value: "0" }] },
          ],
        },
        {
          title: "i = 0: 2 == 0? No",
          body: "Compute the comparison first: `2 == 0` is False, so the scan moves on.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "2", op: "==", right: "0", result: "False" },
          ],
        },
        {
          title: "i = 1..2: 5 and 6 miss too",
          body:
            "The same check repeats: at `i = 2`, `6 == 0` is False. Nothing is skipped - even the fact that the array is sorted is ignored.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "6", op: "==", right: "0", result: "False" },
          ],
        },
        {
          title: "i = 3: 0 == 0 → True",
          body:
            "Finally `nums[3] = 0` equals the target, so return True.\n\nCorrect - but in the worst case every element is examined. The sorted-rotated structure deserves better.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "O(n) is the whole array",
            text: "Duplicates can force a linear scan, but a plain scan also wastes the sorted order on every input. The next approaches prune instead.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "return True",
            },
            { kind: "answer", label: "return", value: "True", sub: "target 0 is in nums" },
          ],
        },
      ],
    },
    {
      id: "sorted-half-shrink-left",
      name: "Sorted-half binary search",
      tagline: "At every mid one half is sorted; test the target range there. On a tie, drop the left end.",
      time: "O(log n) average, O(n) worst",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, len(nums) - 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if nums[mid] == target: return True",
        "    if nums[lo] < nums[mid]:            # left half sorted",
        "        if nums[lo] <= target < nums[mid]: hi = mid - 1",
        "        else: lo = mid + 1",
        "    elif nums[lo] > nums[mid]:          # right half sorted",
        "        if nums[mid] < target <= nums[hi]: lo = mid + 1",
        "        else: hi = mid - 1",
        "    else:                              # nums[lo] == nums[mid]",
        "        lo += 1",
        "return False",
      ],
      code: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return True
        if nums[lo] < nums[mid]:           # left half is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        elif nums[lo] > nums[mid]:         # right half is sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
        else:                             # nums[lo] == nums[mid]
            lo += 1
    return False`,
      steps: [
        {
          title: "Keep a window [lo..hi]",
          body:
            "Binary search on a rotated array: cut at `mid` and at least one side is a normal sorted run. If the target fits inside that run's value range, search there; otherwise it must be on the other side.\n\nDuplicates are the catch: when `nums[lo] == nums[mid]` we cannot tell which side is sorted - this approach simply discards the left end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 0, to: 6 },
            },
            { kind: "vars", items: [{ name: "target", value: "3" }] },
          ],
        },
        {
          title: "mid = (0 + 6) // 2 = 3",
          body:
            "`nums[3] = 0`, which is not 3. The easy exit failed, so the next question is which half is sorted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              states: { 3: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 3 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 0, to: 6 },
            },
            { kind: "calc", label: "mid", left: "6", op: "//", right: "2", result: "3" },
            { kind: "calc", left: "nums[mid] = 0", op: "==", right: "target = 3", result: "False" },
          ],
        },
        {
          title: "Right half sorted: 2 > 0",
          body:
            "Compare the window ends with `mid`: `nums[lo] = 2` is not smaller than `nums[mid] = 0`, but it is larger. That means the rotation point lies left of `mid`, so `[mid..hi] = [0, 0, 1, 2]` is a sorted run.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              states: { 0: "compare", 3: "compare", 6: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 3 },
                { name: "hi", index: 6, tone: "mint" },
              ],
              window: { from: 0, to: 6 },
            },
            { kind: "calc", left: "2", op: "<", right: "0", result: "False" },
            { kind: "calc", left: "2", op: ">", right: "0", result: "True" },
          ],
        },
        {
          title: "3 ∉ [0, 2] → hi = 2",
          body:
            "The sorted right run covers values 0 through 2. The target must satisfy `nums[mid] < target <= nums[hi]`: `0 < 3` is True but `3 <= 2` is False, so 3 cannot be there.\n\nDiscard that run: `hi = mid - 1 = 2`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              states: { 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "0", op: "<", right: "3", result: "True" },
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "not in the right run",
            },
          ],
        },
        {
          title: "mid = (0 + 2) // 2 = 1",
          body: "`nums[1] = 5` is not 3 either. Two elements left on the left side of the window.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              states: { 3: "out", 4: "out", 5: "out", 6: "out", 1: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1 },
                { name: "hi", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "mid", left: "2", op: "//", right: "2", result: "1" },
            { kind: "calc", left: "nums[mid] = 5", op: "==", right: "target = 3", result: "False" },
          ],
        },
        {
          title: "2 < 5 → left half sorted",
          body:
            "`nums[lo] = 2 < nums[mid] = 5` → the left run `[2, 5]` is sorted ascending (no rotation inside it).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              states: { 0: "compare", 1: "compare", 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 1 },
                { name: "hi", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True" },
          ],
        },
        {
          title: "3 ∈ [2, 5) → hi = 0",
          body:
            "`nums[lo] <= target < nums[mid]`: `2 <= 3` and `3 < 5` are both True, so the target can only be in the left run. Move `hi` to `mid - 1 = 0`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              states: { 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 0: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "2", op: "≤", right: "3", result: "True" },
            { kind: "calc", left: "3", op: "<", right: "5", result: "True" },
          ],
        },
        {
          title: "2 == 2 → ambiguous, lo = 1",
          body:
            "One element left: `nums[0] = 2` is not 3. Now `nums[lo] = nums[mid] = 2` - neither `<` nor `>` holds, so we cannot reason about sorted halves.\n\nThe tie branch throws `nums[lo]` away. Since it equals `nums[mid]`, and `nums[mid]` is not the target, it is safe.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              states: { 0: "compare", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 0 },
                { name: "hi", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "<", right: "2", result: "False" },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "lo = 1 > hi = 0 → False",
          body:
            "The window is empty: every index was either checked or discarded. Return False - 3 is not in the array.\n\nOn average each step halves the window; with many equal values the tie branch only removes one end, which is why the worst case is O(n).",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 0, 0, 1, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out" },
              caption: "nothing left to search",
            },
            { kind: "answer", label: "return", value: "False", sub: "3 is not in nums" },
          ],
        },
      ],
    },
    {
      id: "three-way-tie-check",
      name: "Three-way check: shrink both ends on ties",
      tagline: "When lo, mid and hi all hold the same value, discard both ends at once; otherwise search the sorted half.",
      time: "O(log n) average, O(n) worst",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, len(nums) - 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if nums[mid] == target: return True",
        "    if nums[lo] == nums[mid] == nums[hi]:",
        "        lo, hi = lo + 1, hi - 1",
        "    elif nums[lo] <= nums[mid]:            # left half sorted",
        "        if nums[lo] <= target < nums[mid]: hi = mid - 1",
        "        else: lo = mid + 1",
        "    else:                                 # right half sorted",
        "        if nums[mid] < target <= nums[hi]: lo = mid + 1",
        "        else: hi = mid - 1",
        "return False",
      ],
      code: `def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return True
        if nums[lo] == nums[mid] == nums[hi]:
            lo, hi = lo + 1, hi - 1
        elif nums[lo] <= nums[mid]:        # left half is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:                             # right half is sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return False`,
      steps: [
        {
          title: "The hard case: [1, 0, 1, 1, 1]",
          body:
            "The classic duplicate trap. `lo`, `mid` and `hi` can all hold 1, so comparing ends with `mid` says nothing about which side is sorted.\n\nThis approach detects exactly that situation - all three equal - and discards the two ends. Trace: `target = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 1],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "vars", items: [{ name: "target", value: "0" }] },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body: "`nums[2] = 1` is not 0, so continue. Next we compare the three positions lo, mid and hi.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 1],
              states: { 2: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", label: "mid", left: "4", op: "//", right: "2", result: "2" },
            { kind: "calc", left: "nums[mid] = 1", op: "==", right: "target = 0", result: "False" },
          ],
        },
        {
          title: "1 == 1 == 1 → all three equal",
          body:
            "Compute both comparisons: `nums[lo] = 1` equals `nums[mid] = 1`, and `nums[mid] = 1` equals `nums[hi] = 1`.\n\nWith all three equal, the usual sorted-half test is meaningless - this is the branch that makes the problem medium.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 1],
              states: { 0: "compare", 2: "compare", 4: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2 },
                { name: "hi", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            { kind: "calc", left: "nums[lo] = 1", op: "==", right: "nums[mid] = 1", result: "True" },
            { kind: "calc", left: "nums[mid] = 1", op: "==", right: "nums[hi] = 1", result: "True" },
          ],
        },
        {
          title: "Shrink both ends: lo = 1, hi = 3",
          body:
            "Both end values equal `nums[mid]`, and `nums[mid]` is not the target - so neither end can be the target either. Discard both: `lo = 1`, `hi = 3`.\n\nWith many equal values this shrinks the window by two per step, which is why the worst case degrades to O(n).",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why discarding is safe",
            text: "Only cells equal to nums[mid] are thrown away, and nums[mid] was just proven different from the target.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 1],
              states: { 0: "out", 4: "out", 1: "active", 3: "active" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
          ],
        },
        {
          title: "mid = (1 + 3) // 2 = 2",
          body: "New window `[0, 1, 1]`: `nums[2] = 1` is not 0 again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 1],
              states: { 0: "out", 4: "out", 2: "compare" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", label: "mid", left: "4", op: "//", right: "2", result: "2" },
            { kind: "calc", left: "nums[mid] = 1", op: "==", right: "target = 0", result: "False" },
          ],
        },
        {
          title: "0 == 1? No → not the tie case",
          body:
            "`nums[lo] = 0` differs from `nums[mid] = 1`, so the tie branch is skipped and we can use the sorted-half test.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 1],
              states: { 0: "out", 4: "out", 1: "compare", 2: "compare" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "nums[lo] = 0", op: "==", right: "nums[mid] = 1", result: "False" },
          ],
        },
        {
          title: "0 ≤ 1 → left half [0, 1] sorted",
          body: "`nums[lo] = 0 <= nums[mid] = 1` → the left run is sorted ascending.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 1],
              states: { 0: "out", 4: "out", 1: "compare", 2: "compare" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 2 },
                { name: "hi", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "0", op: "≤", right: "1", result: "True" },
          ],
        },
        {
          title: "0 ≤ 0 < 1 → hi = 1",
          body:
            "Check the target against the sorted run: `0 <= 0` is True and `0 < 1` is True, so the target must be inside `[lo..mid]`. Discard the right side: `hi = mid - 1 = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 1],
              states: { 0: "out", 2: "out", 3: "out", 4: "out", 1: "active" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "0", op: "≤", right: "0", result: "True" },
            { kind: "calc", left: "0", op: "<", right: "1", result: "True" },
          ],
        },
        {
          title: "mid = 1: 0 == 0 → True",
          body:
            "`mid = (1 + 1) // 2 = 1` and `nums[1] = 0` equals the target - return True.\n\nEach step either halves the window or trims equal ends; O(1) space and no recursion.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 1, 1, 1],
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "mid", index: 1 },
                { name: "hi", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "calc",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "return True",
            },
            { kind: "answer", label: "return", value: "True", sub: "target 0 is in nums" },
          ],
        },
      ],
    },
  ],
};
