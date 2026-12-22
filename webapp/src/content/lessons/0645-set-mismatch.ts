import type { Lesson } from "../../lib/types";

export const setMismatch: Lesson = {
  question: 645,
  statement:
    "A set originally contained every integer from `1` to `n`. Because of an error, one value was duplicated (and another was lost), so exactly one number appears twice and exactly one is missing. Given the corrupted array `nums`, return `[duplicate, missing]`.",
  example: {
    input: "nums = [1, 2, 2, 4]",
    output: "[2, 3]",
    explanation: "2 appears twice, and 3 is the only value in 1..4 that never appears.",
  },
  tags: ["Array", "Hash Table", "Sorting", "Math"],
  approaches: [
    {
      id: "sort-scan",
      name: "Sort + scan neighbours",
      tagline: "After sorting, a duplicate touches itself and a missing value leaves a gap of 2.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "nums = sorted(nums)",
        "dup = missing = -1",
        "for i in 1..n-1:",
        "    if nums[i] == nums[i-1]: dup = nums[i]",
        "    elif nums[i] - nums[i-1] == 2: missing = nums[i-1] + 1",
        "if missing == -1:",
        "    missing = 1 if nums[0] != 1 else n",
        "return [dup, missing]",
      ],
      code: `def find_error_nums(nums):
    nums = sorted(nums)
    dup = missing = -1
    for i in range(1, len(nums)):
        if nums[i] == nums[i - 1]:
            dup = nums[i]
        elif nums[i] - nums[i - 1] == 2:
            missing = nums[i - 1] + 1
    if missing == -1:
        missing = 1 if nums[0] != 1 else len(nums)
    return [dup, missing]`,
      steps: [
        {
          title: "Sort first: [1, 2, 2, 4]",
          body:
            "After sorting, equal values sit side by side, and a missing value leaves a **gap of exactly 2** between neighbours (2 → 4 means 3 is missing).\n\nSo one left-to-right pass over neighbour pairs can find both answers.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 2, 2, 4] },
            { kind: "vars", items: [{ name: "dup", value: "−1" }, { name: "missing", value: "−1" }] },
          ],
        },
        {
          title: "i = 1: 2 vs 1 → nothing",
          body:
            "Compare `nums[1] = 2` with `nums[0] = 1`. They are not equal (no duplicate), and the difference is 1 (no gap).\n\nBoth branches fail, so move on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 4],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "prev", index: 0 }, { name: "i", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "duplicate?", left: "2", op: "==", right: "1", result: "False" },
            { kind: "calc", label: "gap?", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 2: 2 == 2 → duplicate",
          body:
            "`nums[2] = 2` equals its left neighbour `nums[1] = 2`, so the `if` fires and stores `dup = 2`.\n\nNotice the gap test is skipped - a duplicated value cannot also be a gap.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 4],
              states: { 0: "visited", 1: "found", 2: "found" },
              pointers: [{ name: "prev", index: 1 }, { name: "i", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "duplicate?", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "store dup = 2" },
            { kind: "vars", items: [{ name: "dup", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 3: 4 − 2 = 2 → missing 3",
          body:
            "`4` is not equal to `2`, but the difference is exactly 2 - one value was skipped between them.\n\nThat value is `nums[i-1] + 1 = 2 + 1 = 3`, so `missing = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 4],
              states: { 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "prev", index: 2 }, { name: "i", index: 3, tone: "mint" }],
            },
            { kind: "calc", label: "gap?", left: "4", op: "−", right: "2", result: "2", verdict: "match", verdictText: "gap of 2 → one value skipped" },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "missing", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Fix-up only if missing is still −1",
          body:
            "A gap at the very start or end is invisible to neighbour pairs - `[1, 1]` misses 2, `[2, 2]` misses 1. That is why the code patches `missing` afterwards: `1` if the first value is not 1, otherwise `n`.\n\nHere `missing = 3`, so the fix-up is skipped.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 4],
              states: { 0: "visited", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "dup", value: "2" }, { name: "missing", value: "3", state: "found" }, { name: "fix-up", value: "not needed (missing ≠ −1)", state: "muted" }] },
          ],
        },
        {
          title: "Return [2, 3]",
          body:
            "Both values are known: the duplicate came from equal neighbours, the missing one from the gap.\n\nSorting costs O(n log n) - the next approaches get linear time.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 4],
              states: { 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[2, 3]", sub: "duplicate 2 · missing 3" },
          ],
        },
      ],
    },
    {
      id: "count-map",
      name: "Count occurrences",
      tagline: "Tally how often each value appears, then read v = 1..n: a 2 is the duplicate, a 0 is the missing.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count = {}",
        "for x in nums: count[x] += 1",
        "for v in 1..n:",
        "    c = count.get(v, 0)",
        "    if c == 2: dup = v",
        "    elif c == 0: missing = v",
        "return [dup, missing]",
      ],
      code: `def find_error_nums(nums):
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
    dup = missing = -1
    for v in range(1, len(nums) + 1):
        c = count.get(v, 0)
        if c == 2:
            dup = v
        elif c == 0:
            missing = v
    return [dup, missing]`,
      steps: [
        {
          title: "Tally every value",
          body:
            "Build a dictionary `value → how many times it appears` in one pass: 1 once, 2 twice, 4 once.\n\nThen walk `v = 1..n` and read each count - a count of 2 is the duplicate, a count of 0 is the missing number.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1×" },
                { key: "2", value: "2×" },
                { key: "4", value: "1×" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "v = 1: count 1 → neither branch",
          body:
            "`count.get(1, 0)` is 1: not 2 (not duplicated) and not 0 (not missing).\n\nA perfectly normal value - move on to 2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1×", state: "active" },
                { key: "2", value: "2×" },
                { key: "4", value: "1×" },
              ],
            },
            { kind: "calc", label: "is it the duplicate?", left: "1", op: "==", right: "2", result: "False" },
            { kind: "calc", label: "is it missing?", left: "1", op: "==", right: "0", result: "False" },
          ],
        },
        {
          title: "v = 2: count 2 → duplicate",
          body:
            "The tally says 2 appears twice: `count[2] = 2`. The first branch fires and records `dup = 2`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1×" },
                { key: "2", value: "2×", state: "found" },
                { key: "4", value: "1×" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "duplicate = 2" },
            { kind: "vars", items: [{ name: "dup", value: "2", state: "found" }] },
          ],
        },
        {
          title: "v = 3: count 0 → missing",
          body:
            "3 has no row in the tally, so `count.get(3, 0)` returns the default 0 - the second branch records `missing = 3`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1×" },
                { key: "2", value: "2×" },
                { key: "4", value: "1×" },
              ],
            },
            { kind: "vars", items: [{ name: "v", value: "3" }, { name: "count.get(3, 0)", value: "0", state: "new" }] },
            { kind: "vars", items: [{ name: "missing", value: "3", state: "found" }] },
          ],
        },
        {
          title: "v = 4: count 1 → done, return [2, 3]",
          body:
            "The last value appears once - neither branch fires. Every `v` in 1..4 has been checked, so both answers are final.\n\nO(n) time, but the dictionary costs O(n) extra space. Can the array itself hold the tally?",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1×" },
                { key: "2", value: "2×", state: "found" },
                { key: "4", value: "1×", state: "active" },
              ],
            },
            { kind: "answer", label: "return", value: "[2, 3]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sign-marking",
      name: "Sign marking",
      tagline: "Use the array as its own hash table: flip nums[v - 1] negative when v is seen; a cell already negative is the duplicate.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dup = missing = -1",
        "for v in nums:",
        "    idx = abs(v) - 1",
        "    if nums[idx] < 0: dup = abs(v)",
        "    else: nums[idx] = -nums[idx]",
        "for i, v in enumerate(nums):",
        "    if v > 0: missing = i + 1",
        "return [dup, missing]",
      ],
      code: `def find_error_nums(nums):
    dup = missing = -1
    for v in nums:
        idx = abs(v) - 1
        if nums[idx] < 0:
            dup = abs(v)
        else:
            nums[idx] = -nums[idx]
    for i, v in enumerate(nums):
        if v > 0:
            missing = i + 1
        else:
            nums[i] = -v
    return [dup, missing]`,
      steps: [
        {
          title: "The sign is a seen-marker",
          body:
            "Value `v` belongs at index `v − 1`. When we meet `v`, flip the sign of `nums[v − 1]` to negative. A cell that is **already** negative means `v` was seen before - that is the duplicate.\n\nAfterwards the single positive cell marks the missing number. No extra memory at all.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2, 4] },
            { kind: "vars", items: [{ name: "dup", value: "−1" }, { name: "missing", value: "−1" }] },
          ],
        },
        {
          title: "v = 1: index 0 holds +1 → flip",
          body:
            "`idx = 1 − 1 = 0`. Look at `nums[0] = 1` first: it is positive, so 1 has not been seen yet. Now the `else` branch marks it: `nums[0] = −1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (before flip)",
              values: [1, 2, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "idx", index: 0 }],
            },
            { kind: "calc", label: "idx", left: "1", op: "−", right: "1", result: "0" },
            { kind: "calc", label: "already seen?", left: "1", op: "<", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "mark", value: "nums[0] = −1", state: "new" }] },
          ],
        },
        {
          title: "v = 2: index 1 holds +2 → flip",
          body:
            "`idx = 2 − 1 = 1`, and `nums[1] = 2` is still positive → mark it: `nums[1] = −2`.\n\nThe array is now `[−1, −2, 2, 4]`: indices 0 and 1 carry “1 and 2 were seen”.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (before flip)",
              values: [-1, 2, 2, 4],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "idx", index: 1 }],
            },
            { kind: "calc", label: "already seen?", left: "2", op: "<", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "mark", value: "nums[1] = −2", state: "new" }] },
          ],
        },
        {
          title: "v = 2 again: index 1 is −2 → duplicate",
          body:
            "The second 2 points at index 1 again - but now `nums[1] = −2 < 0`: someone already marked it. The `if` fires and `dup = abs(v) = 2`.\n\nThis is the whole trick: the array remembers what has been seen.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, 2, 4],
              states: { 1: "found" },
              pointers: [{ name: "idx", index: 1 }],
            },
            { kind: "calc", label: "already seen?", left: "−2", op: "<", right: "0", result: "True", verdict: "match", verdictText: "duplicate found" },
            { kind: "vars", items: [{ name: "dup", value: "2", state: "found" }] },
          ],
        },
        {
          title: "v = 4: index 3 holds +4 → flip",
          body:
            "`idx = 4 − 1 = 3`, `nums[3] = 4` is positive → mark it. Marking pass done: `[−1, −2, 2, −4]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (before flip)",
              values: [-1, -2, 2, 4],
              states: { 1: "visited", 3: "active" },
              pointers: [{ name: "idx", index: 3 }],
            },
            { kind: "calc", label: "already seen?", left: "4", op: "<", right: "0", result: "False" },
            { kind: "vars", items: [{ name: "mark", value: "nums[3] = −4", state: "new" }] },
          ],
        },
        {
          title: "Scan: index 2 is +2 → missing 3",
          body:
            "Walk the array: indices 0, 1 and 3 are negative (their values exist), but index 2 still holds `+2` - value 3 never marked it.\n\nSo `missing = 2 + 1 = 3` and the answer is `[2, 3]`. O(n) time, O(1) space - and the array is restored on the way out.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-1, -2, 2, -4],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "answer", label: "return", value: "[2, 3]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "sum-and-squares",
      name: "Sum and square sum",
      tagline: "Two totals give two equations: d − m from the sum, d + m from the squares - then solve.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "n = len(nums)",
        "s1 = sum(nums) - n(n+1)/2      # dup - missing",
        "s2 = sum(x²) - n(n+1)(2n+1)/6  # dup² - missing²",
        "d_plus_m = s2 // s1           # dup + missing",
        "dup = (d_plus_m + s1) // 2",
        "missing = (d_plus_m - s1) // 2",
        "return [dup, missing]",
      ],
      code: `def find_error_nums(nums):
    n = len(nums)
    s1 = sum(nums) - n * (n + 1) // 2            # dup - missing
    s2 = sum(x * x for x in nums) - n * (n + 1) * (2 * n + 1) // 6
    d_plus_m = s2 // s1                          # dup + missing
    dup = (d_plus_m + s1) // 2
    missing = (d_plus_m - s1) // 2
    return [dup, missing]`,
      steps: [
        {
          title: "Sum nums: 1 + 2 + 2 + 4 = 9",
          body:
            "Let `d` be the duplicate and `m` the missing value. The array holds every value 1..n once, except `d` twice and `m` zero times.\n\nSo `sum(nums) = n(n+1)/2 + d − m`. Compute the actual sum first.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2, 4], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" } },
            {
              kind: "vars",
              items: [
                { name: "sum(nums)", value: "1 + 2 + 2 + 4 = 9" },
                { name: "clean 1..4", value: "1 + 2 + 3 + 4 = 10" },
              ],
            },
          ],
        },
        {
          title: "s1 = 9 − 10 = −1 = d − m",
          body:
            "Subtract the expected total: `9 − 10 = −1`. Since the clean set sums to 10, this difference is exactly `d − m = 2 − 3`.\n\nOne equation, two unknowns - not enough yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "s1", left: "9", op: "−", right: "10", result: "−1" },
            { kind: "vars", items: [{ name: "s1", value: "−1 = d − m", state: "active" }] },
          ],
        },
        {
          title: "Squares: 1 + 4 + 4 + 16 = 25",
          body:
            "Squaring separates the two unknowns: `sum(x²) = n(n+1)(2n+1)/6 + d² − m²`.\n\nThe squares of our values are 1, 4, 4 and 16.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2, 4], caption: "squares: 1 · 4 · 4 · 16" },
            {
              kind: "vars",
              items: [
                { name: "sum of squares", value: "1 + 4 + 4 + 16 = 25" },
                { name: "clean 1..4", value: "1 + 4 + 9 + 16 = 30" },
              ],
            },
          ],
        },
        {
          title: "s2 = 25 − 30 = −5 = d² − m²",
          body:
            "The difference is `−5`, which factors as `(d − m)(d + m) = −1 · 5`.\n\nSo dividing it by `s1` will hand us `d + m`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "s2", left: "25", op: "−", right: "30", result: "−5" },
            { kind: "vars", items: [{ name: "s2", value: "−5 = d² − m²", state: "active" }] },
          ],
        },
        {
          title: "Divide: d + m = −5 ÷ −1 = 5",
          body:
            "`s2 = s1 · (d + m)` and `s1 = −1 ≠ 0`, so `d + m = s2 ÷ s1 = −5 ÷ −1 = 5`.\n\nNow there are two clean equations: `d − m = −1` and `d + m = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "(−5)", op: "÷", right: "(−1)", result: "5" },
            { kind: "vars", items: [{ name: "d − m", value: "−1" }, { name: "d + m", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Add them: d = (5 + (−1)) ÷ 2 = 2",
          body:
            "Adding the equations cancels `m`: `2d = 5 + (−1) = 4`, so `d = 2` - the duplicate.\n\nNo sorting, no dictionary, no mutation: just arithmetic over the input.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "calc", label: "dup", left: "(5 + (−1))", op: "÷", right: "2", result: "2" }, { kind: "vars", items: [{ name: "dup", value: "2", state: "found" }] }],
        },
        {
          title: "Subtract: missing = 3 → return",
          body:
            "Subtracting cancels `d`: `2m = 5 − (−1) = 6`, so `m = 3`.\n\nReturn `[2, 3]` - O(n) time and O(1) extra space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "missing", left: "(5 − (−1))", op: "÷", right: "2", result: "3" },
            { kind: "answer", label: "return", value: "[2, 3]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
