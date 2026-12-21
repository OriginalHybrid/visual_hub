import type { Lesson } from "../../lib/types";

export const findFirstAndLastPosition: Lesson = {
  question: 34,
  statement:
    "Given an integer array `nums` sorted in non-decreasing order and a `target`, return the first and last index where the target appears as `[first, last]`. If the target is not present, return `[-1, -1]`. The expected solution runs in O(log n).",
  example: {
    input: "nums = [5, 7, 7, 8, 8, 10], target = 8",
    output: "[3, 4]",
    explanation: "8 first appears at index 3 and last at index 4.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Walk the whole array once, keeping the first and last matching index.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "first, last = -1, -1",
        "for i, num in enumerate(nums):",
        "    if num == target:",
        "        if first == -1:",
        "            first = i",
        "        last = i",
        "return [first, last]",
      ],
      code: `def search_range(nums, target):
    first, last = -1, -1
    for i, num in enumerate(nums):
        if num == target:
            if first == -1:
                first = i
            last = i
    return [first, last]`,
      steps: [
        {
          title: "Track both edges",
          body:
            "The most literal solution: look at every element and compare it with the target. Two markers start at -1 - `first` is filled by the first match, `last` is overwritten by every match.\n\nWhen the loop ends, `[first, last]` is exactly the span of 8s, or `[-1, -1]` if 8 never appears.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "8" },
                { name: "first", value: "-1" },
                { name: "last", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 5 == 8?",
          body:
            "Compare the first element with the target. `5 != 8`, so nothing is recorded and the scan simply moves on.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "8",
              result: "False",
              verdict: "too-small",
              verdictText: "5 < 8, not a match",
            },
          ],
        },
        {
          title: "i = 1: 7 == 8?",
          body:
            "Same check on 7 - still no match. The cell we just left turns into a visited cell.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "7",
              op: "==",
              right: "8",
              result: "False",
              verdict: "too-small",
              verdictText: "7 < 8, not a match",
            },
          ],
        },
        {
          title: "i = 2: the second 7",
          body:
            "Duplicates are checked one at a time - the second 7 fails exactly like the first. A sorted array could skip these, but this scan does not use the order at all.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "7",
              op: "==",
              right: "8",
              result: "False",
              verdict: "too-small",
              verdictText: "7 < 8, not a match",
            },
          ],
        },
        {
          title: "i = 3: 8 == 8 → hit",
          body:
            "Finally a match. Both markers are still -1, so this hit will fill `first` - and it also fills `last`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "8",
              op: "==",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "match!",
            },
          ],
        },
        {
          title: "first = 3, last = 3",
          body:
            "`first` is -1, so the inner check passes and both markers take the current index. From now on `first` is locked - only `last` will move.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "3", state: "found" },
                { name: "last", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 4: another 8 → last = 4",
          body:
            "The next element matches again. `first` is no longer -1, so only the last assignment runs: `last = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              left: "8",
              op: "==",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "match → last = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "3" },
                { name: "last", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 5: 10 == 8?",
          body:
            "10 is larger than the target, so the run of 8s is over. No more matches can follow in this sorted array - but the plain scan keeps going until the loop ends.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 3: "found", 4: "found", 5: "compare" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "calc",
              left: "10",
              op: "==",
              right: "8",
              result: "False",
              verdict: "too-big",
              verdictText: "10 > 8, not a match",
            },
          ],
        },
        {
          title: "Return [3, 4]",
          body:
            "The loop is done: `[first, last] = [3, 4]`. Correct, but we touched all 6 elements - the sorted order was never used.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found", 5: "visited" },
            },
            { kind: "answer", label: "return", value: "[3, 4]", sub: "first and last index of 8" },
          ],
        },
      ],
    },
    {
      id: "binary-search-expand",
      name: "Binary search + expand",
      tagline: "Find any occurrence in O(log n), then walk outward while the neighbours match.",
      time: "O(log n + k)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, len(nums) - 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if nums[mid] == target:",
        "        first = last = mid",
        "        move first left while nums[first-1] == target",
        "        move last right while nums[last+1] == target",
        "        return [first, last]",
        "    if nums[mid] < target: lo = mid + 1",
        "    else: hi = mid - 1",
        "return [-1, -1]",
      ],
      code: `def search_range(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            first = last = mid
            while first > 0 and nums[first - 1] == target:
                first -= 1
            while last + 1 < len(nums) and nums[last + 1] == target:
                last += 1
            return [first, last]
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return [-1, -1]`,
      steps: [
        {
          title: "Search first, expand later",
          body:
            "A classic binary search over the closed range `[lo, hi]` finds *some* index holding the target. Because duplicates may sit on both sides, we then walk outward while the neighbours are still equal to the target.\n\nStart with the whole array: `lo = 0`, `hi = 5`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "target", value: "8" }] },
          ],
        },
        {
          title: "mid = (0 + 5) // 2 = 2",
          body:
            "Compute the middle of the current range before comparing anything: `mid = 2`, pointing at 7.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 2: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "hi", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(0 + 5)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "7 < 8 → lo = 3",
          body:
            "`nums[mid] = 7` is smaller than the target, so every index up to `mid` is useless - a sorted array puts all values <= 7 before any 8.\n\nDiscard them: `lo = mid + 1 = 3`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "hi", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "7",
              op: "<",
              right: "8",
              result: "True",
              verdict: "too-small",
              verdictText: "too small → move lo right",
            },
          ],
        },
        {
          title: "mid = (3 + 5) // 2 = 4",
          body: "The new middle of `[3, 5]` is 4 - and this cell holds an 8.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 0: "out", 1: "out", 2: "out", 4: "active" },
              pointers: [
                { name: "lo", index: 3 },
                { name: "mid", index: 4, tone: "mint" },
                { name: "hi", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(3 + 5)", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "8 == 8 → hit at 4",
          body:
            "The middle value equals the target, so the search stops - index 4 is *one* occurrence, not necessarily an edge.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 0: "out", 1: "out", 2: "out", 4: "found" },
              pointers: [{ name: "mid", index: 4, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "8",
              op: "==",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "found an occurrence",
            },
          ],
        },
        {
          title: "Expand left: first = 3",
          body:
            "Seed both edges at the hit: `first = last = 4`. Then check the left neighbour - `nums[3] = 8` too, so `first` becomes 3. The next neighbour is 7, which stops the walk.\n\nThis expansion is why the worst case is O(n): many duplicates mean many steps.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 2: "compare", 3: "found", 4: "found" },
              pointers: [
                { name: "first", index: 3 },
                { name: "last", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "8",
              op: "==",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "nums[3] matches → first = 3",
            },
          ],
        },
        {
          title: "Expand right: 10 stops it",
          body:
            "Now the other direction: `nums[5] = 10` differs, so the while loop never runs and `last` stays at 4.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 3: "found", 4: "found", 5: "compare" },
              pointers: [
                { name: "first", index: 3 },
                { name: "last", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "10",
              op: "==",
              right: "8",
              result: "False",
              verdict: "too-big",
              verdictText: "nums[5] = 10 ≠ 8 → stop",
            },
          ],
        },
        {
          title: "Return [3, 4]",
          body:
            "Both edges are known: `[first, last] = [3, 4]`. The binary search did O(log n) work; only the duplicate run was walked element by element.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[3, 4]", sub: "O(log n + k) · k = number of 8s" },
          ],
        },
      ],
    },
    {
      id: "two-bounds",
      name: "Lower + upper bound",
      tagline: "One helper finds the first index >= limit; call it twice to get both edges in O(log n).",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "bound(limit) = first i with nums[i] >= limit",
        "lo, hi = 0, len(nums)          # search the half-open range [lo, hi)",
        "while lo < hi:",
        "    mid = (lo + hi) // 2",
        "    if nums[mid] < limit: lo = mid + 1",
        "    else: hi = mid",
        "return lo",
        "first = bound(target)",
        "if first == len(nums) or nums[first] != target: return [-1, -1]",
        "last = bound(target + 1) - 1",
        "return [first, last]",
      ],
      code: `def search_range(nums, target):
    def bound(limit):
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < limit:
                lo = mid + 1
            else:
                hi = mid
        return lo
    first = bound(target)
    if first == len(nums) or nums[first] != target:
        return [-1, -1]
    return [first, bound(target + 1) - 1]`,
      steps: [
        {
          title: "One helper, two calls",
          body:
            "`bound(limit)` returns the first index whose value is at least `limit`. So `bound(8)` is the first 8, and `bound(9)` is the first value greater than 8 - exactly one past the last 8.\n\nSearch the half-open range `[lo, hi) = [0, 6)`; the answer always stays inside it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "8" },
                { name: "lo", value: "0" },
                { name: "hi", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Probe mid = (0 + 6) // 2 = 3",
          body: "The middle of the half-open range is index 3. Look at what is there before deciding.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 3: "active" },
              pointers: [{ name: "mid", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "(0 + 6)", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "8 < 8 is false → hi = 3",
          body:
            "`nums[mid] = 8` is not smaller than `limit = 8`, so the first value >= 8 must be at or before `mid`. Throw away the right half: `hi = mid = 3`.\n\nNote that index 3 itself is excluded from the range but stays the current best candidate.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 3: "compare", 4: "out", 5: "out" },
              pointers: [{ name: "mid", index: 3, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "8",
              op: "<",
              right: "8",
              result: "False",
              verdict: "too-big",
              verdictText: "not smaller → hi = mid",
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Probe mid = (0 + 3) // 2 = 1",
          body: "The range is now `[0, 3)`; its middle is index 1, holding 7.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 1: "active", 4: "out", 5: "out" },
              pointers: [{ name: "mid", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "(0 + 3)", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "7 < 8 → lo = 2",
          body:
            "7 is smaller than 8, so index 1 and everything left of it cannot be the first 8. Move the floor up: `lo = mid + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 0: "out", 1: "out", 4: "out", 5: "out" },
            },
            {
              kind: "calc",
              left: "7",
              op: "<",
              right: "8",
              result: "True",
              verdict: "too-small",
              verdictText: "smaller → lo = mid + 1",
            },
            { kind: "vars", items: [{ name: "lo", value: "2", state: "active" }, { name: "hi", value: "3" }] },
          ],
        },
        {
          title: "Probe mid = (2 + 3) // 2 = 2",
          body: "One element is left in the range: index 2, another 7.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 0: "out", 1: "out", 2: "active", 4: "out", 5: "out" },
              pointers: [{ name: "mid", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "(2 + 3)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "7 < 8 → lo = 3, loop ends",
          body:
            "Still smaller, so `lo = 3`. Now `lo == hi` and the while loop stops - `bound(8)` returns 3, the first index that could hold an 8.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 0: "out", 1: "out", 2: "out", 4: "out", 5: "out" },
            },
            {
              kind: "calc",
              left: "7",
              op: "<",
              right: "8",
              result: "True",
              verdict: "too-small",
              verdictText: "smaller → lo = 3",
            },
            { kind: "vars", items: [{ name: "lo", value: "3" }, { name: "hi", value: "3" }] },
          ],
        },
        {
          title: "first = 3, nums[3] = 8",
          body:
            "Verify the bound before trusting it: `nums[3] = 8` equals the target, so we skip the `[-1, -1]` return and go find the right edge.\n\n(For `target = 6` this check would fail: `bound(6) = 1` and `nums[1] = 7 != 6`, giving `[-1, -1]`.)",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [5, 7, 7, 8, 8, 10],
              states: { 3: "found" },
              pointers: [{ name: "first", index: 3 }],
            },
            {
              kind: "calc",
              left: "nums[3]",
              op: "==",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "target exists → continue",
            },
          ],
        },
        {
          title: "bound(9) = 5 → last = 4",
          body:
            "The second call repeats the same search with `limit = 9`: mid = 3 gives 8 < 9 so `lo = 4`, mid = 5 gives 10 >= 9 so `hi = 5`, and mid = 4 gives 8 < 9 so `lo = 5` - the loop ends.\n\n`bound(9) = 5` is one past the last 8, so `last = 5 - 1 = 4`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "first = bound(8)", value: "3" },
                { name: "bound(9)", value: "5" },
                { name: "last", value: "4", state: "found" },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
            { kind: "answer", label: "return", value: "[3, 4]", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
