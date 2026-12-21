import type { Lesson } from "../../lib/types";

export const moveZeroes: Lesson = {
  question: 283,
  statement:
    "Given an integer array `nums`, move all `0`s to the end while keeping the relative order of the non-zero elements. Modify `nums` in place - nothing is returned.",
  example: {
    input: "nums = [0, 1, 0, 3, 12]",
    output: "[1, 3, 12, 0, 0]",
    explanation: "The non-zero values keep their order (1, 3, 12) and both zeros end up at the back.",
  },
  tags: ["Array", "Two Pointers"],
  approaches: [
    {
      id: "swap-next-nonzero",
      name: "Swap with the next non-zero",
      tagline: "For each zero, scan right for the first non-zero and swap the two.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i in 0..n-1:",
        "    if nums[i] == 0:",
        "        scan j = i+1 .. n-1 for the first nums[j] != 0",
        "        if found: swap nums[i], nums[j]",
      ],
      code: `def move_zeroes(nums):
    n = len(nums)
    for i in range(n):
        if nums[i] == 0:
            for j in range(i + 1, n):
                if nums[j] != 0:
                    nums[i], nums[j] = nums[j], nums[i]
                    break`,
      steps: [
        {
          title: "i = 0: nums[0] = 0",
          body:
            "The outer loop visits every index. At `i = 0` the value is `0`, so it has to travel to the end.\n\nNothing is swapped yet - the inner loop now scans right for a non-zero.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0, 3, 12],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "nums[i]", value: "0", state: "active" }] },
          ],
        },
        {
          title: "First non-zero is at j = 1",
          body:
            "`j` walks right from `i + 1`. At `j = 1` the value is `1 ≠ 0` - that is the first non-zero, so the scan stops.\n\nThe value was read before any decision: 1 is the number we will swap with.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0, 3, 12],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "nums[j]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Swap 0 ↔ 1",
          body:
            "`nums[0], nums[1] = nums[1], nums[0]` puts `1` in front and the zero at index 1: `[1, 0, 0, 3, 12]`.\n\nThe relative order of the non-zero values is untouched - only the zero moved right.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 3, 12],
              states: { 0: "found", 1: "out" },
            },
            { kind: "vars", items: [{ name: "swapped", value: "0 ↔ 1" }] },
          ],
        },
        {
          title: "i = 1: zero again - scan",
          body:
            "`nums[1] = 0`. Scanning right: `nums[2] = 0` is skipped, `nums[3] = 3 ≠ 0` becomes the new `j`.\n\nOnly the first non-zero matters - the zero in between will be handled by a later iteration.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 3, 12],
              states: { 1: "active", 2: "muted", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Swap 0 ↔ 3",
          body: "The zero at index 1 trades places with the `3` at index 3: `[1, 3, 0, 0, 12]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 0, 0, 12],
              states: { 1: "found", 3: "out" },
            },
          ],
        },
        {
          title: "i = 2: the last zero finds 12",
          body:
            "`nums[2] = 0`; scanning finds `nums[3] = 0` (skip) and `nums[4] = 12 ≠ 0` at `j = 4`.\n\nSame two phases every time: read the values, then move the first non-zero into the hole.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 0, 0, 12],
              states: { 2: "active", 3: "muted", 4: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Swap 0 ↔ 12",
          body: "After the swap: `[1, 3, 12, 0, 0]` - all non-zeros are packed at the front.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 12, 0, 0],
              states: { 2: "found", 4: "out" },
            },
          ],
        },
        {
          title: "No non-zero left - done",
          body:
            "At `i = 3` and `i = 4` the inner scan finds nothing non-zero to the right, so nothing happens.\n\nWorst case (all zeros first) every zero rescans the whole tail - that is the O(n²) cost.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 12, 0, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "final nums", value: "[1, 3, 12, 0, 0]", sub: "order preserved · O(n²) swaps" },
          ],
        },
      ],
    },
    {
      id: "write-and-fill",
      name: "Write forward, then fill zeros",
      tagline: "Copy every non-zero into the next free slot, then overwrite the tail with zeros.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "pos = 0                    # next slot to write",
        "for i in 0..n-1:",
        "    if nums[i] != 0:",
        "        nums[pos] = nums[i]",
        "        pos += 1",
        "for i in pos..n-1:",
        "    nums[i] = 0",
      ],
      code: `def move_zeroes(nums):
    pos = 0
    for i in range(len(nums)):
        if nums[i] != 0:
            nums[pos] = nums[i]
            pos += 1
    for i in range(pos, len(nums)):
        nums[i] = 0`,
      steps: [
        {
          title: "pos = 0, i = 0: skip the zero",
          body:
            "`pos` is the next free slot for a kept value. `nums[0] = 0` is not a kept value, so nothing is written and `pos` stays 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0, 3, 12],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "pos", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "i = 1: keep 1 → write at pos 0",
          body:
            "`nums[1] = 1 ≠ 0`, so `nums[0] = 1` and `pos` becomes 1.\n\nIndex 1 still shows `1` - a harmless duplicate that the fill pass will overwrite.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 3, 12],
              states: { 0: "found", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "pos", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "pos", value: "0 → 1" }] },
          ],
        },
        {
          title: "i = 2: 0 is skipped",
          body: "`nums[2] = 0` - nothing is written, `pos` stays 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 0, 3, 12],
              states: { 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "pos", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "i = 3: write 3 at pos 1",
          body:
            "`nums[3] = 3 ≠ 0` → `nums[1] = 3` and `pos` becomes 2. The array is `[1, 3, 0, 3, 12]`.\n\nThe prefix `0..pos-1` is always exactly the non-zeros seen so far, in order.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 0, 3, 12],
              states: { 1: "found", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "pos", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "pos", value: "1 → 2" }] },
          ],
        },
        {
          title: "i = 4: write 12 at pos 2",
          body: "`nums[4] = 12 ≠ 0` → `nums[2] = 12`, `pos` becomes 3. The scan is over: `[1, 3, 12, 3, 12]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 12, 3, 12],
              states: { 2: "found", 4: "active" },
              pointers: [{ name: "pos", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "pos", value: "2 → 3" }] },
          ],
        },
        {
          title: "Fill the tail with zeros",
          body:
            "The first `pos = 3` slots hold every non-zero in order. Everything from index 3 on must be zero: overwrite it in a simple loop.\n\nAfter `nums[3] = 0` and `nums[4] = 0` the array is `[1, 3, 12, 0, 0]` - the stale `12` is gone.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 12, 0, 0],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "pos", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "Done - two clean passes",
          body:
            "Each element is read once in the first pass and written at most once in the second - O(n) time with O(1) extra space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 12, 0, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "final nums", value: "[1, 3, 12, 0, 0]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "swap-two-pointers",
      name: "Two pointers, one pass",
      tagline: "i reads every value; pos marks the first hole. A non-zero simply swaps with the hole.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "pos = 0                       # first slot that may hold a zero",
        "for i in 0..n-1:",
        "    if nums[i] != 0:",
        "        swap nums[i], nums[pos]",
        "        pos += 1",
      ],
      code: `def move_zeroes(nums):
    pos = 0
    for i in range(len(nums)):
        if nums[i] != 0:
            nums[i], nums[pos] = nums[pos], nums[i]
            pos += 1`,
      steps: [
        {
          title: "pos = 0, i = 0: zero → skip",
          body:
            "`pos` marks the leftmost slot that does not yet hold a finalised non-zero. `nums[0] = 0`, so there is nothing to place - `i` moves on and `pos` stays.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0, 3, 12],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "pos", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "i = 1: nums[1] = 1 ≠ 0",
          body:
            "A non-zero was found. Before swapping, read both cells: `nums[i] = 1` and `nums[pos] = nums[0] = 0`.\n\nThe arc connects the pair that is about to trade places.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 0, 3, 12],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "pos", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 0, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "1" },
                { name: "nums[pos]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Swap → [1, 0, 0, 3, 12]",
          body:
            "The non-zero lands at index 0, the zero moves to index 1, and `pos` advances to 1 - the next slot waiting for a non-zero.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 3, 12],
              states: { 0: "found", 1: "out" },
              pointers: [{ name: "pos", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "pos", value: "0 → 1" }] },
          ],
        },
        {
          title: "i = 2: zero → skip",
          body: "`nums[2] = 0`; nothing to place, `pos` stays 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 3, 12],
              states: { 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "pos", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "i = 3: nums[3] = 3 ≠ 0",
          body: "Read the pair before acting: `nums[i] = 3` and `nums[pos] = nums[1] = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 0, 0, 3, 12],
              states: { 1: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "pos", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 1, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "3" },
                { name: "nums[pos]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Swap → [1, 3, 0, 0, 12]",
          body: "`3` lands at index 1, the zero goes to index 3, and `pos` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 0, 0, 12],
              states: { 1: "found", 3: "out" },
              pointers: [{ name: "pos", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "pos", value: "1 → 2" }] },
          ],
        },
        {
          title: "i = 4: nums[4] = 12 ≠ 0",
          body: "Last pair: `nums[i] = 12` versus `nums[pos] = nums[2] = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 0, 0, 12],
              states: { 2: "compare", 4: "active" },
              pointers: [
                { name: "i", index: 4 },
                { name: "pos", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 2, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nums[i]", value: "12" },
                { name: "nums[pos]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Swap → [1, 3, 12, 0, 0]",
          body: "`12` lands at index 2, `pos` becomes 3, and the loop runs out of indices.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 12, 0, 0],
              states: { 2: "found", 4: "out" },
              pointers: [{ name: "pos", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "pos", value: "2 → 3" }] },
          ],
        },
        {
          title: "One pass, in place",
          body:
            "Every index was read once and `pos` only ever moved forward - O(n) time, O(1) extra space. The zeros were never explicitly copied: each swap pushed one to the right.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 3, 12, 0, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "final nums", value: "[1, 3, 12, 0, 0]", sub: "one pass · O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
