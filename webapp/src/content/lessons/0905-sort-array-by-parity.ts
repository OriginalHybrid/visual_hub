import type { Lesson } from "../../lib/types";

export const sortArrayByParity: Lesson = {
  question: 905,
  statement:
    "Given an integer array `nums`, return an array with every even integer before every odd integer. Any arrangement that satisfies this is accepted - the relative order inside each group does not matter.",
  example: {
    input: "nums = [3, 1, 2, 4]",
    output: "[2, 4, 3, 1]",
    explanation:
      "All evens (2, 4) come first, then all odds (3, 1). [4, 2, 1, 3] is just as valid.",
  },
  tags: ["Array", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "evens-then-odds",
      name: "Evens then odds",
      tagline: "Filter the evens into one list, the odds into another, and glue them together.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "evens = [x for x in nums if x % 2 == 0]",
        "odds = [x for x in nums if x % 2 == 1]",
        "return evens + odds",
      ],
      code: `def sort_array_by_parity(nums):
    evens = [x for x in nums if x % 2 == 0]
    odds = [x for x in nums if x % 2 == 1]
    return evens + odds`,
      steps: [
        {
          title: "Parity decides everything",
          body:
            "A number is even when `x % 2 == 0` and odd when it is 1. The easiest plan: one pass collects the evens, a second pass collects the odds, then glue the lists.\n\nFirst test: `3 % 2 = 1`, so 3 is odd and does not belong in `evens`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → skip in the evens pass",
            },
            {
              kind: "vars",
              items: [
                { name: "evens", value: "[]" },
                { name: "odds", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "2 % 2 = 0 → keep 2",
          body:
            "1 is odd too, and then 2 gives `2 % 2 = 0` - even. So `evens = [2]`.\n\nThe cells for 3 and 1 are already skipped; 4 is still unchecked.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → append to evens",
            },
            {
              kind: "vars",
              items: [
                { name: "evens", value: "[2]", state: "found" },
                { name: "odds", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "4 % 2 = 0 → evens = [2, 4]",
          body:
            "The last number, 4, is even as well: `4 % 2 = 0`. The first pass ends with `evens = [2, 4]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → append to evens",
            },
            {
              kind: "vars",
              items: [
                { name: "evens", value: "[2, 4]", state: "found" },
                { name: "odds", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Second pass: 3 % 2 = 1 → odds",
          body:
            "Now the same scan, keeping `x % 2 == 1`. The first number, 3, passes: `odds = [3]`.\n\nThe evens 2 and 4 fail this test and are ignored in this pass.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "odd → append to odds",
            },
            {
              kind: "vars",
              items: [
                { name: "evens", value: "[2, 4]" },
                { name: "odds", value: "[3]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1 % 2 = 1 → odds = [3, 1]",
          body:
            "The last number, 1, is odd too. `odds = [3, 1]` and both passes are done - each number was tested twice at most, still O(n).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "found", 1: "active", 2: "muted", 3: "muted" },
              pointers: [{ name: "x", index: 1 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "odd → append to odds",
            },
            {
              kind: "vars",
              items: [
                { name: "evens", value: "[2, 4]" },
                { name: "odds", value: "[3, 1]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Glue: [2, 4] + [3, 1]",
          body:
            "Concatenating the two lists puts every even before every odd: `[2, 4, 3, 1]`.\n\nThe price is the extra lists - O(n) memory - which the in-place approaches remove.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              values: [2, 4, 3, 1],
              states: { 0: "found", 1: "found", 2: "active", 3: "active" },
              caption: "evens first, then odds",
            },
            { kind: "answer", label: "return", value: "[2, 4, 3, 1]", sub: "one of many valid orders" },
          ],
        },
      ],
    },
    {
      id: "swap-from-both-ends",
      name: "Swap from both ends",
      tagline: "An odd near the left and an even near the right are both misplaced - swap them.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, len(nums) - 1",
        "while left < right:",
        "    if nums[left] % 2 == 1 and nums[right] % 2 == 0:",
        "        nums[left], nums[right] = nums[right], nums[left]",
        "    if nums[left] % 2 == 0:",
        "        left += 1",
        "    if nums[right] % 2 == 1:",
        "        right -= 1",
        "return nums",
      ],
      code: `def sort_array_by_parity(nums):
    left, right = 0, len(nums) - 1
    while left < right:
        if nums[left] % 2 == 1 and nums[right] % 2 == 0:
            nums[left], nums[right] = nums[right], nums[left]
        if nums[left] % 2 == 0:
            left += 1
        if nums[right] % 2 == 1:
            right -= 1
    return nums`,
      steps: [
        {
          title: "Pointers at both ends",
          body:
            "Idea: the left side should be even and the right side odd. `left` moves right past evens, `right` moves left past odds, and when both point at misplaced values we swap.\n\nStart with `left = 0` and `right = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Read the pair: 3 odd, 4 even",
          body:
            "Compute the parities of the two ends: `3 % 2 = 1` (odd) and `4 % 2 = 0` (even).\n\nOdd on the left and even on the right - exactly the misplaced pair, so a swap is coming.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "compare", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "misplaced pair", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "nums[left]",
              left: "3",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd - belongs right",
            },
            {
              kind: "calc",
              label: "nums[right]",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even - belongs left",
            },
          ],
        },
        {
          title: "Swap 3 and 4",
          body:
            "Exchange the two cells: `[4, 1, 2, 3]`. Both numbers are now in the correct half.\n\nAfter a swap the same pointers are re-checked - the new values may need to move too.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 3],
              states: { 0: "found", 3: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "swap", tone: "mint" }],
            },
          ],
        },
        {
          title: "Left is even → left = 1",
          body:
            "Now `nums[left] = 4`, and `4 % 2 = 0`, so the left cell is already fine. Advance `left` to 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 3],
              states: { 0: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even → left += 1",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "active" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Right is odd → right = 2",
          body:
            "`nums[right] = 3` gives `3 % 2 = 1`, so the right cell belongs there too. Move `right` to 2.\n\nPointers sit at 1 and 2 - still `left < right`, so inspect the next pair.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 3],
              states: { 3: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → right -= 1",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Next pair: 1 odd, 2 even",
          body:
            "`1 % 2 = 1` and `2 % 2 = 0`: again odd on the left, even on the right. They must trade places.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 1, 2, 3],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "misplaced pair", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "nums[left]",
              left: "1",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd - belongs right",
            },
            {
              kind: "calc",
              label: "nums[right]",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even - belongs left",
            },
          ],
        },
        {
          title: "Swap 1 and 2",
          body:
            "`[4, 2, 1, 3]` - every even now sits before every odd.\n\nThe remaining checks only advance the pointers until they cross.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 1, 3],
              states: { 1: "found", 2: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "swap", tone: "mint" }],
            },
          ],
        },
        {
          title: "Left is even → left = 2",
          body:
            "`nums[1] = 2` gives `2 % 2 = 0`, so `left` advances to 2. The while loop is checked again after the right pointer moves.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 1, 3],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even → left += 1",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2", state: "active" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Right is odd → right = 1 → crossed",
          body:
            "`nums[2] = 1` gives `1 % 2 = 1`, so `right` becomes 1. Now `left = 2` and `right = 1`: the condition `left < right` is false and the loop stops.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 1, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → right -= 1",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "1", state: "active" },
                { name: "left < right", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return [4, 2, 1, 3]",
          body:
            "One of many valid answers: 4 and 2 are even, 1 and 3 are odd.\n\nEach pointer crosses the array once, so it is O(n) time with O(1) extra space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 1, 3],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
              caption: "evens on the left, odds on the right",
            },
            { kind: "answer", label: "return", value: "[4, 2, 1, 3]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "write-pointer",
      name: "Write pointer partition",
      tagline: "One pass: i marks the next even slot, j scans, and every even swaps forward.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i = 0",
        "for j in range(len(nums)):",
        "    if nums[j] % 2 == 0:",
        "        nums[i], nums[j] = nums[j], nums[i]",
        "        i += 1",
        "return nums",
      ],
      code: `def sort_array_by_parity(nums):
    i = 0
    for j in range(len(nums)):
        if nums[j] % 2 == 0:
            nums[i], nums[j] = nums[j], nums[i]
            i += 1
    return nums`,
      steps: [
        {
          title: "i marks the next even slot",
          body:
            "Single pass with two pointers: `j` scans every element, `i` is the first slot where the next even number should land.\n\nEverything left of `i` is already even, and everything before `j` has been inspected.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "j = 0: 3 % 2 = 1 → skip",
          body:
            "3 is odd, so it already belongs after all the evens - leave it and let `j` move on. `i` stays at 0 because no even has been placed yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → no swap",
            },
          ],
        },
        {
          title: "j = 1: 1 % 2 = 1 → skip",
          body:
            "1 is odd as well: `1 % 2 = 1`. Another skip - `i` is still 0, waiting for the first even number.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "visited", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → no swap",
            },
          ],
        },
        {
          title: "j = 2: 2 % 2 = 0 → even!",
          body:
            "2 is even. Compute first: `2 % 2 = 0`. Slot `i = 0` is the first place reserved for an even, so 2 and `nums[0]` are about to swap.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 2, 4],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "swap next", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → swap into slot i",
            },
          ],
        },
        {
          title: "Swap: [2, 1, 3, 4], i = 1",
          body:
            "`nums[0]` and `nums[2]` trade places. 2 now sits in the even zone, so the zone grows: `i = 1`.\n\nThe odd 3 lands in the unsorted tail - exactly where odds belong.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3, 4],
              states: { 0: "found", 2: "visited" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "swapped", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "i", value: "1", state: "active" }] },
          ],
        },
        {
          title: "j = 3: 4 % 2 = 0 → even!",
          body:
            "The last number is even too: `4 % 2 = 0`. Slot `i = 1` is waiting, so 4 will swap with `nums[1] = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 1, 3, 4],
              states: { 1: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "swap next", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → swap into slot i",
            },
          ],
        },
        {
          title: "Swap: [2, 4, 3, 1], i = 2",
          body:
            "4 lands at index 1 and the odd 1 is pushed to the end. `i = 2` - the scan is over and the evens are packed in front, keeping their original order.\n\nEverything from index 2 on must be odd: every even was moved forward.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 4, 3, 1],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "swapped", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "i", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Return [2, 4, 3, 1]",
          body:
            "One pass, one swap per even number: O(n) time and O(1) extra space.\n\nThis is the reference solution - short, in place, and stable for the evens.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "[2, 4, 3, 1]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
