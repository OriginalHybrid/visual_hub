import type { Lesson } from "../../lib/types";

export const findAllNumbersDisappeared: Lesson = {
  question: 448,
  statement:
    "Given an array `nums` of `n` integers where every `nums[i]` lies in `[1, n]`, return all the integers in `[1, n]` that do not appear in `nums`. Duplicates make some numbers disappear - in the example 2 and 3 appear twice, so two values must be missing.",
  example: {
    input: "nums = [4,3,2,7,8,2,3,1]",
    output: "[5,6]",
    explanation: "1, 2, 3, 4, 7 and 8 appear; 5 and 6 never do.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "brute-search",
      name: "Search every candidate",
      tagline: "For each v from 1 to n, scan the whole array and keep v if nothing equals it.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for v in 1..n:",
        "    found = False",
        "    for x in nums:",
        "        if x == v: found = True; break",
        "    if not found:",
        "        result.append(v)",
        "return result",
      ],
      code: `def find_disappeared_numbers(nums):
    n = len(nums)
    result = []
    for v in range(1, n + 1):
        found = False
        for x in nums:
            if x == v:
                found = True
                break
        if not found:
            result.append(v)
    return result`,
      steps: [
        {
          title: "Try each candidate 1..n",
          body:
            "The most literal idea: a number is missing if it appears nowhere. So for every candidate `v` from 1 to n, scan `nums` looking for it.\n\nWith `n = 8` that is 8 candidates × up to 8 comparisons.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              pointers: [{ name: "v", index: 0 }],
            },
            { kind: "vars", items: [{ name: "n", value: "8" }, { name: "v", value: "1" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "v = 1: scan until it matches",
          body:
            "Compare 1 with each cell left to right: `4, 3, 2, 7, 8, 2, 3` all differ, and `nums[7] = 1` matches. `found = True` and the scan breaks after **8 comparisons**.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "found" },
              pointers: [{ name: "scan", index: 7 }],
              caption: "first cell equal to 1",
            },
            { kind: "vars", items: [{ name: "v", value: "1" }, { name: "comparisons", value: "8" }, { name: "found", value: "True", state: "found" }] },
          ],
        },
        {
          title: "v = 2, 3, 4: each found",
          body:
            "`v = 2` matches at index 2, `v = 3` at index 1, `v = 4` at index 0 - 3, 2 and 1 comparisons. All three are present, so nothing is appended.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
              caption: "where 2, 3 and 4 were found",
            },
            { kind: "vars", items: [{ name: "v", value: "2, 3, 4" }, { name: "found", value: "True", state: "found" }] },
          ],
        },
        {
          title: "v = 5: scan all 8 - no match",
          body:
            "Now `v = 5`. Every one of the 8 cells differs from 5, so the loop ends without `break` and `found` stays `False`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
              caption: "all 8 compared, none equals 5",
            },
            { kind: "vars", items: [{ name: "v", value: "5" }, { name: "comparisons", value: "8" }, { name: "found", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Append 5 → result = [5]",
          body:
            "The scan ended with `found = False`, so `not found` is true and 5 is disappeared: `result = [5]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "v", value: "5" }, { name: "not found", value: "True", state: "active" }, { name: "result", value: "[5]", state: "found" }] },
          ],
        },
        {
          title: "v = 6: again no match",
          body: "Same story for 6 - 8 comparisons, no equal cell, `found` stays `False`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
              caption: "all 8 compared, none equals 6",
            },
            { kind: "vars", items: [{ name: "v", value: "6" }, { name: "found", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Append 6 → [5, 6]",
          body:
            "`result = [5, 6]`. The remaining candidates 7 and 8 are found at indexes 3 and 4, so nothing else is appended.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "v", value: "6" }, { name: "result", value: "[5, 6]", state: "found" }, { name: "v = 7, 8", value: "found" }] },
          ],
        },
        {
          title: "Return [5, 6]",
          body:
            "Correct, but each of n candidates scans n cells: O(n²) time, O(1) extra space.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "[5, 6]", sub: "O(n²) time · O(1) space" }],
        },
      ],
    },
    {
      id: "set-difference",
      name: "Set difference",
      tagline: "Turn nums into a set once, then every candidate is a single O(1) membership test.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "present = set(nums)",
        "result = []",
        "for v in 1..n:",
        "    if v not in present:",
        "        result.append(v)",
        "return result",
      ],
      code: `def find_disappeared_numbers(nums):
    n = len(nums)
    present = set(nums)
    result = []
    for v in range(1, n + 1):
        if v not in present:
            result.append(v)
    return result`,
      steps: [
        {
          title: "Build the set of present values",
          body:
            "One pass over `nums` builds a set. Duplicates collapse: the 8 values contain only **6 distinct** numbers - `2` and `3` each appear twice.\n\nAfterwards, 'does v appear?' is a single O(1) lookup.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 1: "active", 5: "active" },
              caption: "the two duplicated positions (values 3 and 2)",
            },
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
                { key: "4", value: "✓" },
                { key: "7", value: "✓" },
                { key: "8", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "8" }, { name: "distinct", value: "6" }] },
          ],
        },
        {
          title: "v = 1: lookup hit",
          body: "Check candidates in order. `1 in present` → the condition `v not in present` is false, so 1 is skipped. It is not missing.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "present", entries: [{ key: "1", value: "✓", state: "found" }, { key: "2", value: "✓" }, { key: "3", value: "✓" }, { key: "4", value: "✓" }, { key: "7", value: "✓" }, { key: "8", value: "✓" }] },
            { kind: "vars", items: [{ name: "v", value: "1" }, { name: "v not in present", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "v = 5: lookup miss",
          body:
            "`5` is not a key of the set. One dictionary probe answers what the brute force needed 8 comparisons for.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "present", entries: [{ key: "1", value: "✓", state: "muted" }, { key: "2", value: "✓", state: "muted" }, { key: "3", value: "✓", state: "muted" }, { key: "4", value: "✓", state: "muted" }, { key: "7", value: "✓", state: "muted" }, { key: "8", value: "✓", state: "muted" }], emptyHint: "5 is not here" },
            { kind: "vars", items: [{ name: "v", value: "5" }, { name: "v not in present", value: "True", state: "active" }] },
          ],
        },
        {
          title: "Append 5",
          body: "A miss means disappeared: `result = [5]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "vars", items: [{ name: "v", value: "5" }, { name: "result", value: "[5]", state: "found" }] }],
        },
        {
          title: "v = 6: lookup miss",
          body: "6 is missing too - the set has no key 6.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "present", entries: [{ key: "1", value: "✓", state: "muted" }, { key: "2", value: "✓", state: "muted" }, { key: "3", value: "✓", state: "muted" }, { key: "4", value: "✓", state: "muted" }, { key: "7", value: "✓", state: "muted" }, { key: "8", value: "✓", state: "muted" }], emptyHint: "6 is not here" },
            { kind: "vars", items: [{ name: "v", value: "6" }, { name: "v not in present", value: "True", state: "active" }] },
          ],
        },
        {
          title: "Append 6 → [5, 6]",
          body: "`result = [5, 6]`. Candidates 7 and 8 are present, so the loop ends.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "vars", items: [{ name: "v", value: "6" }, { name: "result", value: "[5, 6]", state: "found" }] }],
        },
        {
          title: "Return [5, 6]",
          body:
            "O(n) time - but the set holds up to n extra numbers, O(n) space. The next approaches keep the time and shrink the space.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "[5, 6]", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "sort-scan",
      name: "Sort + expected pointer",
      tagline: "Sort, then walk with the smallest value you still hope to see and fill every gap.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort()",
        "result = []",
        "expected = 1",
        "for x in nums:",
        "    if x == expected: expected += 1",
        "    elif x > expected:",
        "        result.extend(expected .. x - 1)",
        "        expected = x + 1",
        "result.extend(expected .. n)",
        "return result",
      ],
      code: `def find_disappeared_numbers(nums):
    nums.sort()
    result = []
    expected = 1
    for x in nums:
        if x == expected:
            expected += 1
        elif x > expected:
            result.extend(range(expected, x))
            expected = x + 1
    result.extend(range(expected, len(nums) + 1))
    return result`,
      steps: [
        {
          title: "Sort nums",
          body:
            "Sorted, equal values sit together and the array is non-decreasing: `[1, 2, 2, 3, 3, 4, 7, 8]`.\n\nWalk it with `expected` - the smallest number still missing so far.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums (sorted)", values: [1, 2, 2, 3, 3, 4, 7, 8] },
            { kind: "vars", items: [{ name: "expected", value: "1" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Matches 1, 2, 3, 4 → expected = 5",
          body:
            "Reading left to right: `1 == 1`, `2 == 2`, `3 == 3`, `4 == 4`, each bumping `expected`. By the time the duplicate `2` and `3` arrive they are smaller than `expected`, so they are ignored.\n\nAfter the 4 at index 5: `expected = 5`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 2, 3, 3, 4, 7, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "x", index: 5 }],
            },
            { kind: "vars", items: [{ name: "x", value: "4" }, { name: "expected", value: "5", state: "active" }] },
          ],
        },
        {
          title: "7 > 5 → a gap opens",
          body:
            "Next is `x = 7`, greater than `expected = 5`. Everything from 5 up to 6 is missing - that is `7 − 5 = 2` numbers.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 2, 3, 3, 4, 7, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "x", index: 6 }],
            },
            { kind: "calc", label: "gap size", left: "7", op: "−", right: "5", result: "2" },
            { kind: "vars", items: [{ name: "expected", value: "5" }] },
          ],
        },
        {
          title: "Extend result with 5 and 6",
          body:
            "`result.extend(range(5, 7))` appends `5` and `6`: the gap is copied into the answer in one call.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "vars", items: [{ name: "range", value: "5 .. 6" }, { name: "result", value: "[5, 6]", state: "found" }] }],
        },
        {
          title: "expected jumps to 8",
          body:
            "After filling the gap, continue right after `x`: `expected = 7 + 1 = 8`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "vars", items: [{ name: "x", value: "7" }, { name: "expected", value: "8", state: "active" }] }],
        },
        {
          title: "x = 8 matches → expected = 9",
          body:
            "`8 == 8`, so `expected = 9`. The loop ends.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 2, 2, 3, 3, 4, 7, 8],
              states: { 6: "visited", 7: "active" },
              pointers: [{ name: "x", index: 7 }],
            },
            { kind: "vars", items: [{ name: "expected", value: "9", state: "active" }] },
          ],
        },
        {
          title: "Tail check: nothing left",
          body:
            "`range(9, n + 1)` is empty - every value was accounted for. If the array had ended at 7, this tail line would append the final missing values.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "vars", items: [{ name: "expected", value: "9" }, { name: "tail", value: "[]" }] }],
        },
        {
          title: "Return [5, 6]",
          body:
            "Sorting costs O(n log n) and the scan is linear. No extra array beyond the result: O(1) extra space if sorting in place (O(n) if you keep the input intact).",
          pseudoLine: 10,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "[5, 6]", sub: "O(n log n) time · O(1) extra space" }],
        },
      ],
    },
    {
      id: "sign-marking",
      name: "In-place sign marking",
      tagline: "Use each value as an index into the array itself and negate that slot - the array becomes its own presence table.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i in range(n):",
        "    index = abs(nums[i]) - 1",
        "    nums[index] = -abs(nums[index])",
        "result = []",
        "for i in range(n):",
        "    if nums[i] > 0: result.append(i + 1)",
        "return result",
      ],
      code: `def find_disappeared_numbers(nums):
    for i in range(len(nums)):
        index = abs(nums[i]) - 1
        nums[index] = -abs(nums[index])
    result = []
    for i in range(len(nums)):
        if nums[i] > 0:
            result.append(i + 1)
    return result`,
      steps: [
        {
          title: "The array becomes a presence table",
          body:
            "Every value lies in `[1, n]`, so `v` can point at slot `v − 1`. Mark 'I saw v' by making that slot **negative** - no set, no extra array.\n\nAfterwards, slot `i` is positive exactly when `i + 1` was never seen.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [4, 3, 2, 7, 8, 2, 3, 1], caption: "slot i stands for the value i + 1" },
            { kind: "vars", items: [{ name: "n", value: "8" }] },
          ],
        },
        {
          title: "i = 0: index = 4 − 1 = 3",
          body:
            "Read `nums[0] = 4` and compute the slot it points at: `4 − 1 = 3`. `abs` is used because a value may already have been negated by an earlier mark.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, 7, 8, 2, 3, 1],
              states: { 0: "active", 3: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "index = abs(nums[i]) − 1", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Mark slot 3: 7 → −7",
          body:
            "`nums[3]` was 7; negate it: `−abs(7) = −7`. Slot 3 now records 'value 4 has been seen'.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, -7, 8, 2, 3, 1],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "−abs(nums[3])", left: "−1", op: "×", right: "7", result: "−7" },
          ],
        },
        {
          title: "i = 1: index = 3 − 1 = 2",
          body: "`nums[1] = 3`, so the slot is `3 − 1 = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, 2, -7, 8, 2, 3, 1],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Mark slot 2: 2 → −2",
          body: "`−abs(2) = −2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, -2, -7, 8, 2, 3, 1],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "−1", op: "×", right: "2", result: "−2" },
          ],
        },
        {
          title: "i = 2: nums[2] = −2 → abs → slot 1",
          body:
            "This value was already negated, so `abs(−2) = 2` and the target is slot `2 − 1 = 1`. Without `abs` we would index at −3.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 3, -2, -7, 8, 2, 3, 1],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "|−2|", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Mark slot 1: 3 → −3",
          body: "`nums[1] = 3` becomes `−3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, -3, -2, -7, 8, 2, 3, 1],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "−1", op: "×", right: "3", result: "−3" },
          ],
        },
        {
          title: "Finish the loop",
          body:
            "The rest does the same: `i = 3`: `|−7| − 1 = 6` → `−3`; `i = 4`: `8 − 1 = 7` → `−1`; `i = 5`: `2 − 1 = 1`, already `−3`; `i = 6`: `|−3| − 1 = 2`, already `−2`; `i = 7`: `|−1| − 1 = 0` → `−4`.\n\nFinal array: `[−4, −3, −2, −7, 8, 2, −3, −1]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums (after marking)",
              values: [-4, -3, -2, -7, 8, 2, -3, -1],
              states: { 4: "found", 5: "found" },
              caption: "negative = seen · positive = missing",
            },
          ],
        },
        {
          title: "Scan for positive slots",
          body:
            "Second pass: `nums[i] > 0` means `i + 1` never appeared. Index 4 holds `8 > 0` → 5 is missing; index 5 holds `2 > 0` → 6 is missing. Every other slot is negative.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-4, -3, -2, -7, 8, 2, -3, -1],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 5: "active", 6: "muted", 7: "muted" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "i = 4", value: "8 > 0 → 5" }, { name: "i = 5", value: "2 > 0 → 6" }] },
          ],
        },
        {
          title: "Return [5, 6]",
          body:
            "Two linear passes, no extra memory: O(n) time, O(1) space - the expected interview solution.\n\nThe array is mutated, so mention it to the interviewer (or restore the signs at the end).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "[5, 6]", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
