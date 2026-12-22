import type { Lesson } from "../../lib/types";

export const numberOfSubarraysWithBoundedMaximum: Lesson = {
  question: 795,
  statement:
    "Given an integer array `nums` and two integers `left` and `right`, return the number of contiguous non-empty subarrays whose maximum element `m` satisfies `left <= m <= right`.",
  example: {
    input: "nums = [2,1,4,3], left = 2, right = 3",
    output: "3",
    explanation: "The valid subarrays are [2], [2,1] and [3] - their maximums are 2, 2 and 3.",
  },
  tags: ["Array", "Two Pointers", "Sliding Window"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Enumerate every subarray, carry its maximum, and keep the ones inside [left, right].",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for i in 0..n-1:",
        "    cur = nums[i]          # max of nums[i..j]",
        "    for j in i..n-1:",
        "        cur = max(cur, nums[j])",
        "        if left <= cur <= right:",
        "            count += 1",
        "return count",
      ],
      code: `def num_bounded_max(nums, left, right):
    count = 0
    for i in range(len(nums)):
        cur = nums[i]
        for j in range(i, len(nums)):
            cur = max(cur, nums[j])
            if left <= cur <= right:
                count += 1
    return count`,
      steps: [
        {
          title: "i = 0: pin the first start",
          body:
            "Every subarray is a window `nums[i..j]`. Pin `i = 0` and let `j` grow right, carrying `cur` - the maximum of the current window.\n\n`cur` starts as `nums[0] = 2`, the maximum of the one-element window `[2]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "3" },
                { name: "count", value: "0" },
                { name: "cur", value: "2" },
              ],
            },
          ],
        },
        {
          title: "j = 0: max(2, 2) = 2 → count 1",
          body:
            "Extend the window to `j = 0`: `cur = max(2, 2) = 2`.\n\nNow test the range: `2` lies in `[2, 3]`, so `[2]` is valid and `count` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "max(2, 2) = 2" },
                { name: "count", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "in",
              right: "[2, 3]",
              result: "True",
              verdict: "match",
              verdictText: "count += 1",
            },
          ],
        },
        {
          title: "j = 1: max(2, 1) = 2 → count 2",
          body:
            "Grow the window to `[2, 1]`: `cur = max(2, 1) = 2` - adding 1 cannot raise the maximum.\n\n`2 in [2, 3]` is still true, so `count = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "max(2, 1) = 2" },
                { name: "count", value: "2", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "in",
              right: "[2, 3]",
              result: "True",
              verdict: "match",
              verdictText: "[2, 1] is valid",
            },
          ],
        },
        {
          title: "j = 2: max(2, 4) = 4 → too big",
          body:
            "`cur = max(2, 4) = 4`. That is above `right = 3`, so `[2, 1, 4]` is invalid and `count` stays 2.\n\nA maximum never shrinks when the window grows - once it passes `right`, every longer window starting here is invalid too.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "muted", 1: "muted", 2: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "max(2, 4) = 4", state: "active" },
                { name: "count", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "in",
              right: "[2, 3]",
              result: "False",
              verdict: "too-big",
              verdictText: "4 > right 3",
            },
          ],
        },
        {
          title: "j = 3: max stays 4 → skip",
          body:
            "`cur = max(4, 3) = 4` - appending 3 cannot lower a maximum.\n\nAll four windows starting at 0 are checked, so `i` advances to 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "max(4, 3) = 4" },
                { name: "count", value: "2" },
                { name: "i", value: "0 → 1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: max(1, 1) = 1 → below left",
          body:
            "`cur` resets to `nums[1] = 1`. At `j = 1`, `cur = max(1, 1) = 1`, which is below `left = 2` - invalid, `count` stays 2.\n\nThe rest of this start is hopeless too: `j = 2` brings in the 4 and `j = 3` keeps it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "visited", 1: "compare", 2: "out", 3: "out" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 1, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "max(1, 1) = 1" },
                { name: "count", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "in",
              right: "[2, 3]",
              result: "False",
              verdict: "too-small",
              verdictText: "1 < left 2",
            },
          ],
        },
        {
          title: "i = 2: the window starts at 4",
          body:
            "`cur = nums[2] = 4` already exceeds `right`; `j = 3` only gives `max(4, 3) = 4`.\n\nNothing that starts at 2 can be valid - two more windows checked, still `count = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "muted", 1: "muted", 2: "out", 3: "muted" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 2, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "4" },
                { name: "count", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "in",
              right: "[2, 3]",
              result: "False",
              verdict: "too-big",
              verdictText: "4 > right 3",
            },
          ],
        },
        {
          title: "i = 3: max(3, 3) = 3 → count 3",
          body:
            "The last start: `i = 3`, so the only window is `[3]`. `cur = max(3, 3) = 3` is inside `[2, 3]` → `count = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 3, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "max(3, 3) = 3" },
                { name: "count", value: "3", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "in",
              right: "[2, 3]",
              result: "True",
              verdict: "match",
              verdictText: "count += 1",
            },
          ],
        },
        {
          title: "Return count = 3",
          body:
            "All 4·5/2 = 10 windows were checked and 3 were valid: `[2]`, `[2, 1]` and `[3]`.\n\nEvery start scans to the end, so this is O(n²) - fine for small inputs, slow for n = 100,000.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "found", 1: "found", 2: "out", 3: "found" },
              caption: "green = part of a valid subarray",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Remember the last too-big index and the last in-range index; every start between them is valid.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "blocked = -1    # last index with nums[i] > right",
        "valid = -1      # last index with left <= nums[i] <= right",
        "for r in 0..n-1:",
        "    if nums[r] > right: blocked = r",
        "    elif nums[r] >= left: valid = r",
        "    if valid > blocked:",
        "        count += valid - blocked",
        "return count",
      ],
      code: `def num_bounded_max(nums, left, right):
    count = 0
    blocked = -1
    valid = -1
    for r, x in enumerate(nums):
        if x > right:
            blocked = r
        elif x >= left:
            valid = r
        if valid > blocked:
            count += valid - blocked
    return count`,
      steps: [
        {
          title: "Fix the right end r",
          body:
            "For subarrays ending at `r`, being valid means: no element above `right` inside, and at least one element in `[left, right]`.\n\nSo the start `i` must be after the last too-big index (`blocked`) and at or before the last in-range index (`valid`). That is `valid - blocked` possible starts.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why valid - blocked",
            text: "Starts blocked+1 .. valid all avoid the too-big element and include the in-range one. There are exactly valid - blocked of them.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              caption: "no index processed yet",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "3" },
                { name: "blocked", value: "-1" },
                { name: "valid", value: "-1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "r = 0: 2 is in range → valid = 0",
          body:
            "`x = 2` satisfies `left <= x <= right`, so index 0 is a usable maximum: `valid = 0`. Nothing above `right` has been seen, so `blocked` stays -1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "active" },
              pointers: [{ name: "r", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "blocked", value: "-1" },
                { name: "valid", value: "0", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "in", right: "[2, 3]", result: "True" },
          ],
        },
        {
          title: "Count endings at r = 0: 0 - (-1) = 1",
          body:
            "Starts range over `blocked + 1 = 0` to `valid = 0` - just one choice. The formula gives `valid - blocked = 0 - (-1) = 1`.\n\n`count = 1`: the subarray `[2]`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "found" },
              pointers: [{ name: "r", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "(-1)",
              result: "1",
              verdict: "match",
              verdictText: "positive → add 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "r = 1: x = 1 changes nothing",
          body:
            "`x = 1` is below `left`, so it can never be a maximum. Neither `valid` nor `blocked` moves.\n\nBut subarrays ending at 1 can still be valid: `[2, 1]` contains the earlier 2. The pointers remember it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 1: "compare" },
              pointers: [{ name: "r", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "blocked", value: "-1" },
                { name: "valid", value: "0" },
              ],
            },
            { kind: "calc", left: "1", op: "in", right: "[2, 3]", result: "False", verdict: "too-small", verdictText: "1 < left 2" },
          ],
        },
        {
          title: "Count endings at r = 1: 0 - (-1) = 1",
          body:
            "`valid - blocked = 0 - (-1) = 1` again: exactly one start works, `i = 0`, giving `[2, 1]`. Starting at 1 gives `[1]`, whose max 1 is too small.\n\n`count = 2`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "r", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "(-1)",
              result: "1",
              verdict: "match",
              verdictText: "positive → add 1",
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "r = 2: 4 > right → blocked = 2",
          body:
            "`x = 4` is above `right = 3`, so index 2 poisons every subarray containing it: `blocked = 2`.\n\nAny start `i <= 2` now has a maximum above `right`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 2: "out" },
              pointers: [{ name: "r", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "blocked", value: "2", state: "active" },
                { name: "valid", value: "0" },
              ],
            },
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdict: "too-big", verdictText: "4 > right 3" },
          ],
        },
        {
          title: "Count endings at r = 2: 0 - 2 = -2",
          body:
            "`valid - blocked = 0 - 2 = -2` - negative, so no start works: every subarray ending at 2 contains the 4.\n\nAdd only when the difference is positive; `count` stays 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 2: "out" },
              pointers: [{ name: "r", index: 2 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "2",
              result: "-2",
              verdict: "too-small",
              verdictText: "≤ 0 → add nothing",
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "r = 3: 3 is in range → valid = 3",
          body:
            "`x = 3` lies in `[2, 3]`, so `valid = 3`. The block at index 2 is still remembered in `blocked`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 3: "active" },
              pointers: [{ name: "r", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "blocked", value: "2" },
                { name: "valid", value: "3", state: "new" },
              ],
            },
            { kind: "calc", left: "3", op: "in", right: "[2, 3]", result: "True" },
          ],
        },
        {
          title: "Count endings at r = 3: 3 - 2 = 1",
          body:
            "`valid - blocked = 3 - 2 = 1`: only start `i = 3` works, giving `[3]`. Starts 0, 1 and 2 all include the 4.\n\n`count = 3`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 2: "out", 3: "found" },
              pointers: [{ name: "r", index: 3 }],
              window: { from: 3, to: 3 },
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "positive → add 1",
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return count = 3",
          body:
            "One pass over the array: O(n) time and O(1) extra space.\n\nEach element updates at most one pointer and contributes one subtraction.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
    {
      id: "count-runs",
      name: "Count runs",
      tagline: "Count subarrays with max ≤ bound in one linear pass, then subtract count(≤ left-1) from count(≤ right).",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0, run = 0           # bound = right",
        "for x in nums:",
        "    run = run + 1 if x <= bound else 0",
        "    total += run",
        "at_most_right = total",
        "total = 0, run = 0           # bound = left - 1",
        "for x in nums:",
        "    run = run + 1 if x <= bound else 0",
        "    total += run",
        "return at_most_right - total",
      ],
      code: `def num_bounded_max(nums, left, right):
    def count_at_most(bound):
        total = run = 0
        for x in nums:
            run = run + 1 if x <= bound else 0
            total += run
        return total

    at_most_right = count_at_most(right)
    return at_most_right - count_at_most(left - 1)`,
      steps: [
        {
          title: "Count by bound, then subtract",
          body:
            "Let `count_at_most(b)` = number of subarrays whose maximum is ≤ b. A subarray with max ≤ right either has max ≤ left-1 (too small) or max in [left, right] (exactly what we want).\n\nSo the answer is `count_at_most(3) - count_at_most(1)`. First pass: bound = 3.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [2, 1, 4, 3] },
            {
              kind: "vars",
              items: [
                { name: "bound", value: "3" },
                { name: "run", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 2: run = 1, total = 1",
          body:
            "`2 <= 3`, so the run of elements ≤ bound grows: `run = 0 + 1 = 1`.\n\n`run` counts subarrays **ending here** whose max ≤ 3. Add them all: `total = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", label: "run = run + 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "total += run", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "x = 1: run = 2, total = 3",
          body:
            "`1 <= 3` → `run = 1 + 1 = 2`. The two subarrays ending here are `[1]` and `[2, 1]`, both with max ≤ 3.\n\n`total = 1 + 2 = 3`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "run = run + 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "total += run", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "x = 4: 4 > 3 → run resets",
          body:
            "`4 <= 3` is false, so `run = 0`: every subarray ending at 4 contains the 4, whose max exceeds 3.\n\n`total` stays 3.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 2: "out" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "<=",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "run = 0",
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "0", state: "muted" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: "x = 3: run = 1, total = 4",
          body:
            "`3 <= 3` → `run = 0 + 1 = 1` (only `[3]`) and `total = 3 + 1 = 4`.\n\nFirst pass done: `count_at_most(3) = 4` - the subarrays `[2]`, `[2, 1]`, `[1]`, `[3]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "calc", label: "run = run + 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "total += run", left: "3", op: "+", right: "1", result: "4" },
            { kind: "vars", items: [{ name: "at_most_right", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Pass 2: bound = 1 · x = 2 → run = 0",
          body:
            "Now count what must be removed: subarrays with max ≤ `left - 1 = 1`. Reset `total = run = 0` and start again.\n\n`2 <= 1` is false → `run = 0`, `total` stays 0.",
          pseudoLine: 8,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 0: "out" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<=",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "run = 0",
            },
            {
              kind: "vars",
              items: [
                { name: "bound", value: "1" },
                { name: "run", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 1: run = 1, total = 1",
          body:
            "`1 <= 1` → `run = 0 + 1 = 1` and `total = 0 + 1 = 1`.\n\nThe only subarray so far with max ≤ 1 is `[1]`.",
          pseudoLine: 8,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "run = run + 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "total += run", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "x = 4: run resets to 0",
          body: "`4 <= 1` is false → `run = 0`. `total` stays 1.",
          pseudoLine: 8,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 2: "out" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "<=",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "run = 0",
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "0", state: "muted" },
                { name: "total", value: "1" },
              ],
            },
          ],
        },
        {
          title: "x = 3: run stays 0 → second total = 1",
          body:
            "`3 <= 1` is false → `run = 0`. The second pass ends with `total = 1`.\n\nSo `count_at_most(1) = 1` - only `[1]` has max ≤ 1.",
          pseudoLine: 9,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 4, 3],
              states: { 3: "out" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "<=",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "run = 0",
            },
            { kind: "vars", items: [{ name: "at_most_left", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Subtract: 4 - 1 = 3",
          body:
            "`count_at_most(3) - count_at_most(1) = 4 - 1 = 3`.\n\nWhat remains is exactly the subarrays whose maximum lies in `[2, 3]`. Two linear passes, O(1) extra space.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "max in [2, 3]",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
