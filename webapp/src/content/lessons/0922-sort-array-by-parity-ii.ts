import type { Lesson } from "../../lib/types";

export const sortArrayByParityII: Lesson = {
  question: 922,
  statement:
    "Given an integer array `nums` where exactly half of the numbers are even and half are odd, rearrange it so that every even number sits at an even index and every odd number sits at an odd index. Return any valid arrangement.",
  example: {
    input: "nums = [4, 2, 5, 7]",
    output: "[4, 5, 2, 7]",
    explanation:
      "Index 0 holds 4 (even), index 1 holds 5 (odd), index 2 holds 2 (even), index 3 holds 7 (odd).",
  },
  tags: ["Array", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "split-and-interleave",
      name: "Evens and odds, interleaved",
      tagline: "Collect the evens and the odds in two lists, then drop them into alternating slots.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "evens = [x for x in nums if x % 2 == 0]",
        "odds  = [x for x in nums if x % 2 == 1]",
        "result = [0] * len(nums)",
        "for k in range(len(evens)):",
        "    result[2*k]     = evens[k]",
        "    result[2*k + 1] = odds[k]",
        "return result",
      ],
      code: `def sort_array_by_parity_ii(nums):
    evens = [x for x in nums if x % 2 == 0]
    odds = [x for x in nums if x % 2 == 1]
    result = [0] * len(nums)
    for k in range(len(evens)):
        result[2 * k] = evens[k]
        result[2 * k + 1] = odds[k]
    return result`,
      steps: [
        {
          title: "Two lanes: even and odd slots",
          body:
            "Index 0, 2, 4… must hold even numbers and index 1, 3, 5… must hold odd numbers. Because exactly half of `nums` is even, both lanes have the same length.\n\nThe most literal plan: collect the evens in one list and the odds in another, then interleave them.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              pointers: [{ name: "x", index: 0 }],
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
          title: "x = 4: 4 % 2 = 0",
          body:
            "Test the first number before deciding anything: `4 % 2 = 0`, so 4 is even and belongs to the evens lane.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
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
                { name: "evens", value: "[4]", state: "found" },
                { name: "odds", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "x = 2: 2 % 2 = 0",
          body:
            "`2 % 2 = 0` as well, so `evens = [4, 2]`. Both even numbers are collected and the odds list is still empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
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
                { name: "evens", value: "[4, 2]", state: "found" },
                { name: "odds", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "x = 5: 5 % 2 = 1",
          body:
            "`5 % 2 = 1` - odd. The odds list gets its first member.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → append to odds",
            },
            {
              kind: "vars",
              items: [
                { name: "evens", value: "[4, 2]" },
                { name: "odds", value: "[5]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "x = 7: 7 % 2 = 1",
          body:
            "The last number is odd too: `odds = [5, 7]`. Both lists are complete - now they only need to be placed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            {
              kind: "calc",
              left: "7",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → append to odds",
            },
            {
              kind: "vars",
              items: [
                { name: "evens", value: "[4, 2]" },
                { name: "odds", value: "[5, 7]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "k = 0: even at index 0",
          body:
            "`result[2 * 0] = evens[0]` writes 4 into slot 0. Even values always land on even indexes: 0, 2, 4…",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["4", "?", "?", "?"],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "evens[k]", value: "4" },
              ],
            },
          ],
        },
        {
          title: "k = 0: odd at index 1",
          body:
            "`result[2 * 0 + 1] = odds[0]` writes 5 into slot 1. The first even/odd pair is placed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["4", "5", "?", "?"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "odds[k]", value: "5" },
              ],
            },
          ],
        },
        {
          title: "k = 1: the last two slots",
          body:
            "`k = 1` repeats the pair of writes: `result[2] = evens[1] = 2` and `result[3] = odds[1] = 7`. The result array is now full.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["4", "5", "2", "7"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "k", value: "1" }],
            },
          ],
        },
        {
          title: "Return [4, 5, 2, 7]",
          body:
            "Every number was scanned once and written once - O(n) time. The two helper lists cost O(n) extra space, which the next approaches remove.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "[4, 5, 2, 7]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-lane-pointers",
      name: "Two pointers, one per lane",
      tagline: "i hunts odd values on even indexes, j hunts even values on odd indexes - swap when both find one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i, j = 0, 1                  # i: even lane, j: odd lane",
        "while i < n and j < n:",
        "    while i < n and nums[i] % 2 == 0: i += 2",
        "    while j < n and nums[j] % 2 == 1: j += 2",
        "    if i < n and j < n:",
        "        nums[i], nums[j] = nums[j], nums[i]",
        "return nums",
      ],
      code: `def sort_array_by_parity_ii(nums):
    n = len(nums)
    i, j = 0, 1
    while i < n and j < n:
        while i < n and nums[i] % 2 == 0:
            i += 2
        while j < n and nums[j] % 2 == 1:
            j += 2
        if i < n and j < n:
            nums[i], nums[j] = nums[j], nums[i]
    return nums`,
      steps: [
        {
          title: "i and j guard opposite lanes",
          body:
            "`i` only visits even indexes and looks for an odd value - a number sitting in the wrong lane. `j` only visits odd indexes and looks for an even value.\n\nWhen both point at a misplaced number, one swap fixes both. Here `n = 4`, `i = 0`, `j = 1`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "i", value: "0" },
                { name: "j", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 4 % 2 = 0 → advance",
          body:
            "Compute the parity of `nums[i]` before deciding: `4 % 2 = 0`. An even number on an even index is exactly right, so `i` jumps to the next even index, 2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even on an even index → i += 2",
            },
            { kind: "vars", items: [{ name: "i", value: "2", state: "active" }] },
          ],
        },
        {
          title: "i = 2: 5 % 2 = 1 → stop",
          body:
            "Now `5 % 2 = 1`: an odd number on an even index. This is a misplaced cell, so the i-loop stops and waits for `j` to find a partner.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              states: { 0: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "5",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd on an even index → needs to move",
            },
          ],
        },
        {
          title: "j = 1: 2 % 2 = 0 → stop",
          body:
            "`2 % 2 = 0`: an even number on an odd index - the mirror-image problem. Both pointers now hold misplaced values, so a swap is next.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              states: { 2: "compare", 1: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "both misplaced", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even on an odd index → needs to move",
            },
          ],
        },
        {
          title: "Swap 5 and 2",
          body:
            "`nums[2]` and `nums[1]` trade places: `[4, 5, 2, 7]`. Both values are now in their correct lanes, and the pointers have not moved yet.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 2, 7],
              states: { 1: "found", 2: "found" },
              pointers: [
                { name: "j", index: 1, tone: "mint" },
                { name: "i", index: 2 },
              ],
              connectors: [{ from: 1, to: 2, label: "swap", tone: "mint" }],
            },
          ],
        },
        {
          title: "Re-check i = 2: 2 % 2 = 0",
          body:
            "The outer loop starts over. `nums[2]` is now 2: `2 % 2 = 0`, so `i` advances to 4 - past the end of the array.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 2, 7],
              states: { 1: "found", 2: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even → i += 2",
            },
            { kind: "vars", items: [{ name: "i", value: "4 (out of range)", state: "muted" }] },
          ],
        },
        {
          title: "Re-check j: 5 and 7 are odd",
          body:
            "`j = 1` now holds 5: `5 % 2 = 1`, so `j` jumps to 3. There `nums[3] = 7` gives `7 % 2 = 1` again, so `j` jumps to 5.\n\nBoth pointers are out of range - the loop ends.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 2, 7],
              states: { 1: "visited", 3: "visited" },
            },
            {
              kind: "calc",
              left: "5",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → j += 2",
            },
            {
              kind: "calc",
              left: "7",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → j += 2 again",
            },
            { kind: "vars", items: [{ name: "j", value: "5 (out of range)", state: "muted" }] },
          ],
        },
        {
          title: "Return [4, 5, 2, 7]",
          body:
            "Each pointer only moves forward, two indexes at a time, so the whole scan is O(n) with no extra memory.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 2, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "[4, 5, 2, 7]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "odd-index-chase",
      name: "Odd-index chase",
      tagline: "Scan only even indexes; a second index j remembers where the next even number on an odd index lives.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "j = 1                  # next odd index to inspect",
        "for i in range(0, n, 2):",
        "    if nums[i] % 2 == 1:",
        "        while nums[j] % 2 == 1:",
        "            j += 2",
        "        nums[i], nums[j] = nums[j], nums[i]",
        "return nums",
      ],
      code: `def sort_array_by_parity_ii(nums):
    j = 1
    for i in range(0, len(nums), 2):
        if nums[i] % 2 == 1:
            while nums[j] % 2 == 1:
                j += 2
            nums[i], nums[j] = nums[j], nums[i]
    return nums`,
      steps: [
        {
          title: "i scans even slots, j chases odds",
          body:
            "`i` walks only over even indexes. If `nums[i]` is odd it is misplaced, and the only place it can go is an odd index that currently holds an even number.\n\n`j` remembers the first odd index worth checking - and it never moves backwards.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i visits", value: "0, 2, 4…" },
                { name: "j visits", value: "1, 3, 5…" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 4 % 2 = 0 → leave it",
          body:
            "Compute the parity first: `4 % 2 = 0`. An even number on an even index is already correct, so nothing happens and the for loop moves `i` to 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even on an even index → ok",
            },
          ],
        },
        {
          title: "i = 2: 5 % 2 = 1 → misplaced",
          body:
            "`5 % 2 = 1`: an odd number on an even index. The `if` fires and the chase for a new home begins.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              states: { 0: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "5",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "odd on an even index → must move",
            },
          ],
        },
        {
          title: "j = 1: 2 % 2 = 0 → stop chasing",
          body:
            "The while asks whether `nums[j]` is odd. `2 % 2 = 0`, so the answer is no and the loop body never runs - index 1 is exactly the even-valued odd slot that 5 needs.\n\nIf `nums[j]` had been odd, `j` would have jumped forward by 2 instead.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why j never resets keeps this O(n)",
            text: "j only ever moves forward, at most n/2 times in the whole run - so the inner while loops cost O(n) in total, not O(n) per i.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 2, 5, 7],
              states: { 2: "compare", 1: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "swap partners", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even on an odd index → swap here",
            },
          ],
        },
        {
          title: "Swap 5 and 2",
          body:
            "`nums[2], nums[1] = nums[1], nums[2]` → `[4, 5, 2, 7]`. The misplaced odd went to an odd index and the misplaced even went to an even index - two problems fixed with one swap.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 2, 7],
              states: { 1: "found", 2: "found" },
              connectors: [{ from: 1, to: 2, label: "swapped", tone: "mint" }],
            },
          ],
        },
        {
          title: "Return [4, 5, 2, 7]",
          body:
            "The for loop is finished - `i = 2` was the last even index. Check the final layout: 4 at 0 (even), 5 at 1 (odd), 2 at 2 (even), 7 at 3 (odd).\n\nThis is the reference solution: O(n) time and O(1) extra space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [4, 5, 2, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "even at 0 and 2 · odd at 1 and 3",
            },
            { kind: "answer", label: "return", value: "[4, 5, 2, 7]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
