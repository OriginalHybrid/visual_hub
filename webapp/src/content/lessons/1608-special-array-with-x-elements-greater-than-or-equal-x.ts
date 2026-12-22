import type { Lesson } from "../../lib/types";

export const specialArray: Lesson = {
  question: 1608,
  statement:
    "An array `nums` is special if there is a number `x` such that exactly `x` elements of `nums` are greater than or equal to `x` - `x` itself does not have to appear in `nums`. Return `x` if the array is special, otherwise return `-1`. When it exists, `x` is unique.",
  example: {
    input: "nums = [0, 4, 3, 0, 4]",
    output: "3",
    explanation: "Three values (4, 3 and 4) are ≥ 3, and no other x has exactly x values ≥ x.",
  },
  tags: ["Array", "Binary Search", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every x and recount the values that reach it.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for x in range(n + 1):",
        "    count = 0",
        "    for v in nums:",
        "        if v >= x:",
        "            count += 1",
        "    if count == x:",
        "        return x",
        "return -1",
      ],
      code: `def special_array(nums):
    n = len(nums)
    for x in range(n + 1):
        count = 0
        for v in nums:
            if v >= x:
                count += 1
        if count == x:
            return x
    return -1`,
      steps: [
        {
          title: "Try every x from 0 to n",
          body:
            "`x` never needs to exceed `n = 5`: there are only 5 values, so for any `x > 5` the count of values ≥ x is at most 5, which is smaller than x.\n\nThe most literal solution simply tries `x = 0, 1, 2, 3, 4, 5` and recounts each time.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [0, 4, 3, 0, 4] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "x", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 0: all five values count",
          body:
            "For `x = 0` every element passes `v >= 0`, so all five cells light up and `count = 5`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 4, 3, 0, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "count", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "5 ≠ 0 → x = 1",
          body:
            "Compare `count` with `x`: `5 = 0` is false, so 0 is not special. Move on to `x = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 4, 3, 0, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "calc",
              left: "5",
              op: "=",
              right: "0",
              result: "False",
              verdict: "too-big",
              verdictText: "count > x → not special",
            },
          ],
        },
        {
          title: "x = 1: only 4, 3, 4 reach",
          body:
            "The two zeros fail `v >= 1`; the other three values pass. `count = 3`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 4, 3, 0, 4],
              states: { 0: "out", 1: "found", 2: "found", 3: "out", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "count", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "3 ≠ 1 → x = 2",
          body: "`3 = 1` is false. Next candidate: `x = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 4, 3, 0, 4],
              states: { 0: "out", 1: "found", 2: "found", 3: "out", 4: "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "=",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "count > x → not special",
            },
          ],
        },
        {
          title: "x = 2: still three values",
          body:
            "No element equals 1 or 2, so going from `x = 1` to `x = 2` drops nothing: still `count = 3`.\n\nThe count only shrinks when `x` passes a value that actually exists.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 4, 3, 0, 4],
              states: { 0: "out", 1: "found", 2: "found", 3: "out", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "count", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "3 ≠ 2 → x = 3",
          body: "Still too many values: `3 = 2` is false. Try `x = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 4, 3, 0, 4],
              states: { 0: "out", 1: "found", 2: "found", 3: "out", 4: "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "=",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "count > x → not special",
            },
          ],
        },
        {
          title: "x = 3: exactly three values",
          body:
            "Values ≥ 3 are 4, 3 and 4 - three of them. `count = 3`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 4, 3, 0, 4],
              states: { 0: "out", 1: "found", 2: "found", 3: "out", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "count", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "3 = 3 → return 3",
          body:
            "Now `count == x`: exactly 3 values are ≥ 3. That is the definition of special, and the answer is unique, so return `3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 4, 3, 0, 4],
              states: { 0: "out", 1: "found", 2: "found", 3: "out", 4: "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "count == x → special",
            },
            { kind: "answer", label: "return", value: "3", sub: "three values ≥ 3" },
          ],
        },
      ],
    },
    {
      id: "sort-scan",
      name: "Sort + scan",
      tagline: "Sort descending, then walk x down: the count is just a prefix length.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "nums.sort(reverse=True)",
        "i = 0                      # values >= x so far",
        "for x in range(len(nums), 0, -1):",
        "    while i < len(nums) and nums[i] >= x:",
        "        i += 1",
        "    if i == x:",
        "        return x",
        "return -1",
      ],
      code: `def special_array(nums):
    nums.sort(reverse=True)
    i = 0
    for x in range(len(nums), 0, -1):
        while i < len(nums) and nums[i] >= x:
            i += 1
        if i == x:
            return x
    return -1`,
      steps: [
        {
          title: "Sort descending",
          body:
            "After sorting `[0, 4, 3, 0, 4]` descending we get `[4, 4, 3, 0, 0]`.\n\nNow the values ≥ x always form a prefix, so `count(x)` is just the length of that prefix - and it can only shrink as `x` grows. One pointer `i` can sweep both at once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums sorted descending",
              values: [4, 4, 3, 0, 0],
              caption: "i will count the prefix of values >= x",
            },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "x = 5: is nums[0] ≥ 5?",
          body:
            "Walk `x` down from `n = 5`. The while loop tests the front of the remaining suffix: `nums[0] = 4 >= 5` is false, so nothing is consumed and `i` stays 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums sorted descending",
              values: [4, 4, 3, 0, 0],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "4", op: "≥", right: "5", result: "False", verdictText: "while stops" },
          ],
        },
        {
          title: "0 ≠ 5 → x = 4",
          body:
            "`i = 0` values reach 5, but `x = 5` would need 5. Not special - lower x.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums sorted descending",
              values: [4, 4, 3, 0, 0],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "=",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "i < x → keep going",
            },
          ],
        },
        {
          title: "x = 4: consume both 4s",
          body:
            "`nums[0] = 4 >= 4` → `i = 1`. `nums[1] = 4 >= 4` → `i = 2`. `nums[2] = 3 >= 4` → stop.\n\nTwo values reach 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums sorted descending",
              values: [4, 4, 3, 0, 0],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "4", op: "≥", right: "4", result: "True" },
            { kind: "calc", left: "3", op: "≥", right: "4", result: "False", verdictText: "while stops" },
          ],
        },
        {
          title: "2 ≠ 4 → x = 3",
          body: "`i = 2` values reach 4, not 4. Lower x again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums sorted descending",
              values: [4, 4, 3, 0, 0],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "=",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "i < x → keep going",
            },
          ],
        },
        {
          title: "x = 3: consume the 3",
          body:
            "`nums[2] = 3 >= 3` → `i = 3`. `nums[3] = 0 >= 3` → stop.\n\nNow three values reach 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums sorted descending",
              values: [4, 4, 3, 0, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "3", op: "≥", right: "3", result: "True" },
            { kind: "calc", left: "0", op: "≥", right: "3", result: "False", verdictText: "while stops" },
          ],
        },
        {
          title: "3 = 3 → return 3",
          body:
            "`i == x` → exactly 3 values are ≥ 3. Return `3`.\n\nEvery x is checked once and `i` only ever moves right, so after the sort the scan is O(n).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums sorted descending",
              values: [4, 4, 3, 0, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out" },
            },
            {
              kind: "calc",
              left: "3",
              op: "=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "i == x → special",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "counting",
      name: "Counting array",
      tagline: "Bucket the values once, then sweep x downward with a running suffix count.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "freq = [0] * (n + 1)",
        "for v in nums:",
        "    freq[min(v, n)] += 1      # values >= n share the last bucket",
        "at_least = 0",
        "for x in range(n, -1, -1):",
        "    at_least += freq[x]      # now at_least = values >= x",
        "    if at_least == x:",
        "        return x",
        "return -1",
      ],
      code: `def special_array(nums):
    n = len(nums)
    freq = [0] * (n + 1)
    for v in nums:
        freq[min(v, n)] += 1
    at_least = 0
    for x in range(n, -1, -1):
        at_least += freq[x]
        if at_least == x:
            return x
    return -1`,
      steps: [
        {
          title: "Bucket every value",
          body:
            "`freq[v]` counts occurrences of `v`, capped at `n`: a value larger than `n` lands in bucket `n` because only 'is it ≥ x' matters, and `x` never exceeds `n`.\n\nFor `[0, 4, 3, 0, 4]` with `n = 5`: `freq = [2, 0, 0, 1, 2, 0]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [0, 4, 3, 0, 4] },
            {
              kind: "array",
              label: "freq",
              values: [2, 0, 0, 1, 2, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "bucket 0 holds two zeros, bucket 4 holds two fours, ...",
            },
          ],
        },
        {
          title: "Sweep x downward",
          body:
            "Start at `x = 5` with `at_least = 0`. Each step adds one bucket, so after adding `freq[x]`, `at_least` is exactly the number of values ≥ x - a running suffix sum, O(1) per x.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [2, 0, 0, 1, 2, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "5" },
                { name: "at_least", value: "0" },
              ],
            },
          ],
        },
        {
          title: "x = 5: add freq[5] = 0",
          body: "No value sits in bucket 5, so `at_least = 0 + 0 = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [2, 0, 0, 1, 2, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0" },
          ],
        },
        {
          title: "x = 5: 0 ≠ 5",
          body: "Zero values reach 5, but 5 would be special only if exactly 5 did. Continue.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [2, 0, 0, 1, 2, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "out" },
            },
            {
              kind: "calc",
              left: "0",
              op: "=",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "at_least < x",
            },
          ],
        },
        {
          title: "x = 4: add freq[4] = 2",
          body: "Two values equal 4, so `at_least = 0 + 2 = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [2, 0, 0, 1, 2, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 4: "active", 5: "out" },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "x = 4: 2 ≠ 4",
          body: "Only two values reach 4. Keep going down.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [2, 0, 0, 1, 2, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 4: "out", 5: "out" },
            },
            {
              kind: "calc",
              left: "2",
              op: "=",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "at_least < x",
            },
          ],
        },
        {
          title: "x = 3: add freq[3] = 1",
          body: "One value equals 3: `at_least = 2 + 1 = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [2, 0, 0, 1, 2, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 3: "active", 4: "out", 5: "out" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "x = 3: 3 = 3 → return 3",
          body:
            "Exactly three values are ≥ 3 - special! Return `3`.\n\nEach bucket is visited once: O(n) time and O(n) extra space, with no sorting.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "freq",
              values: [2, 0, 0, 1, 2, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 3: "found", 4: "out", 5: "out" },
            },
            {
              kind: "calc",
              left: "3",
              op: "=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "at_least == x → special",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
