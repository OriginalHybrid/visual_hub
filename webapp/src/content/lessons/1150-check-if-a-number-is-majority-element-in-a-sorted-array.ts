import type { Lesson } from "../../lib/types";

export const checkMajorityInSortedArray: Lesson = {
  question: 1150,
  statement:
    "Given an integer array `nums` sorted in non-decreasing order and an integer `target`, return `true` if `target` is the majority element of `nums`, and `false` otherwise. An element is a majority element when it appears more than `nums.length / 2` times.",
  example: {
    input: "nums = [2,4,5,5,5,5,5,6,6], target = 5",
    output: "true",
    explanation: "5 appears 5 times, and 5 > 9 / 2 = 4.5.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-count",
      name: "Linear count",
      tagline: "Count every occurrence of target in one pass, then compare with n / 2.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for num in nums:",
        "    if num == target:",
        "        count += 1",
        "return count * 2 > len(nums)",
      ],
      code: `def is_majority_element(nums, target):
    count = 0
    for num in nums:
        if num == target:
            count += 1
    return count * 2 > len(nums)`,
      steps: [
        {
          title: "Need more than half",
          body:
            "A majority element must appear **more than n/2** times. With `n = 9` the threshold is `9 / 2 = 4.5`, so we need at least 5 copies of 5.\n\nThe most literal plan: walk the array once and count every element equal to `target`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "5" },
                { name: "n", value: "9" },
                { name: "count", value: "0" },
              ],
            },
            { kind: "calc", label: "threshold", left: "9", op: "/", right: "2", result: "4.5" },
          ],
        },
        {
          title: "i = 0: 2 == 5?",
          body:
            "Compare the first element with the target before touching the counter. `2` is not `5`, so `count` stays 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "2 < 5 → no match",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 4 == 5?",
          body:
            "Same check on the next cell - still no match, so nothing is counted and the scan just moves on.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "==",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "4 < 5 → no match",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "i = 2: 5 == 5 → count = 1",
          body:
            "First hit. The value equals the target, so the body of the `if` runs and the counter becomes 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "match → count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 3: count = 2",
          body:
            "Another 5. The sorted array keeps equal values side by side, and the counter simply keeps rising.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "match → count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "i = 4: count = 3",
          body: "Three 5s counted so far. Nothing decides yet - the check happens only after the loop.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "count", value: "3" }] },
          ],
        },
        {
          title: "i = 5: count = 4",
          body: "Four 5s - one short of the 5 needed to pass 4.5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "vars", items: [{ name: "count", value: "4" }] },
          ],
        },
        {
          title: "i = 6: count = 5",
          body:
            "Five 5s - already more than half. But the loop does not know it: the comparison lives after the loop, so it keeps scanning.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "No early exit",
            text: "A sorted array would let us stop here, but this literal version checks only once, at the end.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "vars", items: [{ name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "i = 7: 6 == 5?",
          body: "The run of 5s is over. 6 is bigger than the target, so it is not counted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "compare" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "calc",
              left: "6",
              op: "==",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "6 > 5 → no match",
            },
            { kind: "vars", items: [{ name: "count", value: "5" }] },
          ],
        },
        {
          title: "i = 8: 6 == 5?",
          body: "The last element fails the same way. The scan is finally over with `count = 5`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "visited", 8: "compare" },
              pointers: [{ name: "i", index: 8 }],
            },
            {
              kind: "calc",
              left: "6",
              op: "==",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "6 > 5 → no match",
            },
            { kind: "vars", items: [{ name: "count", value: "5" }] },
          ],
        },
        {
          title: "5 × 2 = 10 > 9 → true",
          body:
            "Now the single check runs: `count * 2 = 10` is greater than `9`, so 5 is a majority element.\n\nDoubling avoids fractions - `count > n / 2` is exactly `count * 2 > n`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "visited", 8: "visited" },
            },
            {
              kind: "calc",
              left: "5",
              op: "×",
              right: "2",
              result: "10",
              verdict: "match",
              verdictText: "10 > 9 → majority",
            },
            { kind: "answer", label: "return", value: "True", sub: "5 appears 5 times out of 9" },
          ],
        },
      ],
    },
    {
      id: "binary-search-bounds",
      name: "Binary search bounds",
      tagline: "The 5s form one contiguous run - binary search its left and right edges instead of counting.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, len(nums)              # half-open range [lo, hi)",
        "while lo < hi:                    # left bound: first index >= target",
        "    mid = (lo + hi) // 2",
        "    if nums[mid] < target: lo = mid + 1",
        "    else: hi = mid",
        "left = lo",
        "lo, hi = 0, len(nums)",
        "while lo < hi:                    # right bound: first index > target",
        "    mid = (lo + hi) // 2",
        "    if nums[mid] <= target: lo = mid + 1",
        "    else: hi = mid",
        "right = lo",
        "count = right - left",
        "return count * 2 > len(nums)",
      ],
      code: `def is_majority_element(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    left = lo
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] <= target:
            lo = mid + 1
        else:
            hi = mid
    right = lo
    count = right - left
    return count * 2 > len(nums)`,
      steps: [
        {
          title: "Two bounds around one run",
          body:
            "Because the array is sorted, all 5s sit in a single contiguous block. If we find the first index `left` with `nums[left] >= 5` and the first index `right` with `nums[right] > 5`, then every 5 is in `[left, right)` and `count = right - left`.\n\nBoth searches use the half-open range `[lo, hi)` - the answer always stays inside it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "5" },
                { name: "lo", value: "0" },
                { name: "hi", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Left probe: mid = (0 + 9) // 2 = 4",
          body:
            "Start the left-bound search: compute the middle of `[0, 9)` - `(0 + 9) // 2 = 4` - and look at `nums[4] = 5` before deciding anything.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 4: "active" },
              pointers: [{ name: "mid", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "(0 + 9)", op: "//", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "9" }] },
          ],
        },
        {
          title: "5 < 5 is false → hi = 4",
          body:
            "`nums[mid] = 5` is **not** smaller than the target, so the first value >= 5 must be at index 4 or earlier. Everything to the right of `mid` is discarded: `hi = mid = 4`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 4: "compare", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [{ name: "mid", index: 4, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "not smaller → hi = mid",
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Left probe: mid = (0 + 4) // 2 = 2",
          body: "The range is now `[0, 4)`. Its middle is `(0 + 4) // 2 = 2`, and that cell holds another 5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 2: "active", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [{ name: "mid", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "(0 + 4)", op: "//", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "4" }] },
          ],
        },
        {
          title: "5 < 5 is false again → hi = 2",
          body:
            "Same outcome: index 2 is not smaller than 5, so the first 5 is at 2 or before. Shrink the range: `hi = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 2: "compare", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [{ name: "mid", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "not smaller → hi = mid",
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Left probe: mid = (0 + 2) // 2 = 1",
          body: "One cell left in the middle: `(0 + 2) // 2 = 1`, and `nums[1] = 4` - the first value that is actually smaller than 5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 1: "active", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [{ name: "mid", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "(0 + 2)", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "2" }] },
          ],
        },
        {
          title: "4 < 5 → lo = 2, so left = 2",
          body:
            "Now the comparison is true: 4 is smaller than 5, so index 1 and everything before it is too small. `lo = mid + 1 = 2`.\n\nNow `lo == hi`, the loop ends, and `left = 2` - the first 5 sits at index 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 0: "out", 1: "out", 2: "found", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [{ name: "left", index: 2 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "5",
              result: "True",
              verdict: "too-small",
              verdictText: "smaller → lo = mid + 1",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "2" },
                { name: "hi", value: "2" },
                { name: "left", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Right probe: mid = 4, 5 <= 5 → lo = 5",
          body:
            "The right bound is the first index holding a value **greater** than target. Reset `[lo, hi) = [0, 9)` and probe `mid = (0 + 9) // 2 = 4` again.\n\nThis time `nums[mid] = 5 <= 5`, so no index up to 4 can be the first value > 5: `lo = 5`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "compare" },
              pointers: [{ name: "mid", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "(0 + 9)", op: "//", right: "2", result: "4" },
            {
              kind: "calc",
              left: "5",
              op: "<=",
              right: "5",
              result: "True",
              verdict: "too-small",
              verdictText: "not greater → lo = mid + 1",
            },
            { kind: "vars", items: [{ name: "lo", value: "5", state: "active" }, { name: "hi", value: "9" }] },
          ],
        },
        {
          title: "mid = 7: 6 <= 5 is false → hi = 7",
          body:
            "The range `[5, 9)` has middle `(5 + 9) // 2 = 7`, holding 6. Since 6 is greater than 5, the first value > 5 is at 7 or before: `hi = 7`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "found", 7: "compare", 8: "out" },
              pointers: [{ name: "mid", index: 7, tone: "mint" }],
            },
            { kind: "calc", left: "(5 + 9)", op: "//", right: "2", result: "7" },
            {
              kind: "calc",
              left: "6",
              op: "<=",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "greater → hi = mid",
            },
            { kind: "vars", items: [{ name: "lo", value: "5" }, { name: "hi", value: "7", state: "active" }] },
          ],
        },
        {
          title: "mid = 6: 5 <= 5 → lo = 7, right = 7",
          body:
            "Middle of `[5, 7)` is `(5 + 7) // 2 = 6`, another 5. It is <= target, so `lo = 7` - and `lo == hi` ends the loop. `right = 7`, so the run of 5s is `[2, 7)`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "compare", 8: "out" },
              pointers: [{ name: "right", index: 7 }],
            },
            { kind: "calc", left: "(5 + 7)", op: "//", right: "2", result: "6" },
            {
              kind: "calc",
              left: "5",
              op: "<=",
              right: "5",
              result: "True",
              verdict: "too-small",
              verdictText: "not greater → lo = mid + 1",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "7" },
                { name: "hi", value: "7" },
                { name: "right", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Count the run: right − left",
          body: "The two bounds bracket every 5 exactly: from index 2 up to (not including) index 7.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "out", 8: "out" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 7, tone: "muted" },
              ],
            },
            { kind: "calc", left: "7", op: "−", right: "2", result: "5" },
            { kind: "vars", items: [{ name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "5 × 2 = 10 > 9 → true",
          body:
            "Double the count instead of dividing: `10 > 9`, so 5 occupies more than half of the array.\n\nA cheap extra filter: in a sorted array a majority target must also sit on the middle cell, so `nums[n // 2] != target` could return `False` immediately.",
          pseudoLine: 14,
          codeLine: 19,
          note: {
            kind: "tip",
            title: "Why O(log n)",
            text: "Each probe throws away half of the remaining range. Two searches of log2(9) ≈ 4 probes each beat 9 comparisons as n grows.",
          },
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "×",
              right: "2",
              result: "10",
              verdict: "match",
              verdictText: "10 > 9 → majority",
            },
            { kind: "answer", label: "return", value: "True", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "one-bound",
      name: "One bound is enough",
      tagline: "Find where the run starts, then read one cell n/2 to its right - that single cell decides.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "lo, hi = 0, len(nums)",
        "while lo < hi:                    # find the first index >= target",
        "    mid = (lo + hi) // 2",
        "    if nums[mid] < target: lo = mid + 1",
        "    else: hi = mid",
        "left = lo",
        "check = left + len(nums) // 2",
        "return check < len(nums) and nums[check] == target",
      ],
      code: `def is_majority_element(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    left = lo
    check = left + len(nums) // 2
    return check < len(nums) and nums[check] == target`,
      steps: [
        {
          title: "One cell can prove it",
          body:
            "The 5s occupy a contiguous block starting at `left`. If there are `k` of them, they fill `left .. left + k - 1`.\n\nMajority means `k > n/2`, i.e. `k >= n // 2 + 1` - so the cell at `left + n // 2` is still inside the block. And if that one cell is a 5, there must be at least `n // 2 + 1` copies. Find `left`, read a single cell, done.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "5" },
                { name: "n", value: "9" },
                { name: "n // 2", value: "4" },
              ],
            },
            { kind: "calc", label: "how far to look", left: "9", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "Find left: mid = 4 → hi = 4",
          body:
            "Binary search the first index >= 5, exactly as before. `(0 + 9) // 2 = 4` and `nums[4] = 5` is not smaller than 5, so `hi = 4`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 4: "compare" },
              pointers: [{ name: "mid", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "(0 + 9)", op: "//", right: "2", result: "4" },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "not smaller → hi = mid",
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "4" }] },
          ],
        },
        {
          title: "mid = 2 → hi = 2",
          body: "`(0 + 4) // 2 = 2` is again a 5, again not smaller than 5: `hi = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 2: "compare", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [{ name: "mid", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "(0 + 4)", op: "//", right: "2", result: "2" },
            {
              kind: "calc",
              left: "5",
              op: "<",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "not smaller → hi = mid",
            },
            { kind: "vars", items: [{ name: "lo", value: "0" }, { name: "hi", value: "2" }] },
          ],
        },
        {
          title: "mid = 1 → lo = 2, left = 2",
          body: "`(0 + 2) // 2 = 1` holds 4 < 5, so `lo = 2`. The loop ends and `left = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 0: "out", 1: "out", 2: "found", 5: "out", 6: "out", 7: "out", 8: "out" },
              pointers: [{ name: "left", index: 2 }],
            },
            { kind: "calc", left: "(0 + 2)", op: "//", right: "2", result: "1" },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "5",
              result: "True",
              verdict: "too-small",
              verdictText: "smaller → lo = mid + 1",
            },
            { kind: "vars", items: [{ name: "left", value: "2", state: "found" }] },
          ],
        },
        {
          title: "check = left + n // 2 = 6",
          body:
            "Add the half to the start of the run: `2 + 4 = 6`. If five or more 5s exist, index 6 must still be inside the run.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 2: "found", 6: "active" },
              pointers: [{ name: "check", index: 6, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "+", right: "4", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "n // 2", value: "4" },
                { name: "check", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "nums[6] = 5 == 5 → true",
          body:
            "`nums[6]` is 5, so the run reaches at least index 6 - that is 5 copies, more than half of 9. Return `True`.\n\nThe range guard matters when the target is rare: for `[10,100,101,101]` with target 101, `left = 2` and `check = 2 + 2 = 4`, which is out of range → `False`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 5, 5, 5, 5, 5, 6, 6],
              states: { 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
              pointers: [{ name: "check", index: 6, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "still target → majority",
            },
            { kind: "answer", label: "return", value: "True", sub: "one binary search + one comparison" },
          ],
        },
      ],
    },
  ],
};
