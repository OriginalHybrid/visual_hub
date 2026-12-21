import type { Lesson } from "../../lib/types";

export const removeElement: Lesson = {
  question: 27,
  statement:
    "Given an integer array `nums` and an integer `val`, remove every occurrence of `val` in place. The order of the remaining elements may change. Return `k`, the count of remaining elements - the first `k` slots of `nums` must hold them, and the rest does not matter.",
  example: {
    input: "nums = [3, 2, 2, 3], val = 3",
    output: "2, nums = [2, 2, _, _]",
    explanation: "Both 3s are removed; the two 2s stay.",
  },
  tags: ["Array", "Two Pointers"],
  approaches: [
    {
      id: "pop-in-place",
      name: "Pop matches",
      tagline: "Scan left to right and pop any element equal to val, without advancing.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "i = 0",
        "while i < len(nums):",
        "    if nums[i] == val:",
        "        nums.pop(i)",
        "    else:",
        "        i += 1",
        "return len(nums)",
      ],
      code: `def remove_element(nums, val):
    i = 0
    while i < len(nums):
        if nums[i] == val:
            nums.pop(i)
        else:
            i += 1
    return len(nums)`,
      steps: [
        {
          title: "i = 0, val = 3",
          body:
            "The most literal solution: delete every 3 you see.\n\n`pop(i)` shifts everything after `i` one slot left - so after a removal we must **not** advance `i`: the next element has slid into the same slot.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "val", value: "3" }, { name: "len(nums)", value: "4" }] },
          ],
        },
        {
          title: "Compare nums[0] = 3 with val = 3",
          body: "Compute before acting: `3 == 3` is true, so index 0 has to be removed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "nums[0] = 3",
              op: "==",
              right: "val = 3",
              result: "True",
              verdict: "match",
              verdictText: "remove it",
            },
          ],
        },
        {
          title: "Pop index 0 → [2, 2, 3]",
          body:
            "The 3 is gone and everything shifts left. `i` stays at 0 - the next element to examine is now `nums[0] = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "after pop(0)",
            },
            { kind: "vars", items: [{ name: "i", value: "0 (unchanged)" }, { name: "len(nums)", value: "3" }] },
          ],
        },
        {
          title: "2 ≠ 3 → advance i twice",
          body:
            "`nums[0] = 2` and `2 == 3` is false, so the else branch runs `i += 1`. The next cell is another 2, so `i` advances once more - now `i = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "==", right: "3", result: "False" },
          ],
        },
        {
          title: "Compare nums[2] = 3 with val = 3",
          body: "Another match: `3 == 3` is true.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "nums[2] = 3",
              op: "==",
              right: "val = 3",
              result: "True",
              verdict: "match",
              verdictText: "remove it",
            },
          ],
        },
        {
          title: "Pop index 2 → [2, 2]",
          body:
            "The last 3 is removed. Now `i = 2` equals `len(nums) = 2`, so the while condition fails and the loop ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2],
              states: { 0: "found", 1: "found" },
              caption: "after pop(2)",
            },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "len(nums)", value: "2" }] },
          ],
        },
        {
          title: "Return len(nums) = 2",
          body: "The array holds only the two 2s, so the answer is its length.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "[2, 2]" }],
        },
      ],
    },
    {
      id: "write-pointer",
      name: "Write pointer",
      tagline: "Read every element, write back only the ones that are not val.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "k = 0",
        "for x in nums:",
        "    if x != val:",
        "        nums[k] = x",
        "        k += 1",
        "return k",
      ],
      code: `def remove_element(nums, val):
    k = 0
    for x in nums:
        if x != val:
            nums[k] = x
            k += 1
    return k`,
      steps: [
        {
          title: "k = 0: next write slot",
          body:
            "`k` marks where the next kept element goes. `x` walks over every element - the `for` loop handles the read side.\n\nStart with `k = 0`: the first kept value will overwrite `nums[0]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 2, 3],
              pointers: [
                { name: "k", index: 0 },
                { name: "x", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "0" }, { name: "val", value: "3" }] },
          ],
        },
        {
          title: "x = 3: 3 ≠ 3 is False → skip",
          body:
            "The condition `x != val` decides everything: false means this element is removed, so there is no write and `k` stays 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 2, 3],
              states: { 0: "compare" },
              pointers: [
                { name: "k", index: 0 },
                { name: "x", index: 0, tone: "mint" },
              ],
            },
            { kind: "calc", left: "x = 3", op: "≠", right: "val = 3", result: "False" },
          ],
        },
        {
          title: "x = 2: write nums[0] = 2, k = 1",
          body:
            "`2 ≠ 3` is true, so the 2 is kept: it is copied to slot `k` and `k` moves right.\n\nThe original cell at index 1 still holds its 2 - the copy duplicates it on purpose.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 3],
              states: { 0: "found", 1: "active" },
              pointers: [
                { name: "k", index: 1 },
                { name: "x", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 0, label: "copy", tone: "amber" }],
            },
            { kind: "calc", left: "x = 2", op: "≠", right: "val = 3", result: "True" },
          ],
        },
        {
          title: "x = 2: write nums[1] = 2, k = 2",
          body:
            "Another 2 passes the check and is written to slot 1. The array looks unchanged because the value is identical - but the write and the `k` bump really happen.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [
                { name: "k", index: 2 },
                { name: "x", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 1, label: "copy", tone: "amber" }],
            },
            { kind: "calc", left: "x = 2", op: "≠", right: "val = 3", result: "True" },
          ],
        },
        {
          title: "x = 3: 3 ≠ 3 is False → skip",
          body: "The last element is the value to remove, so it is ignored. `k` stays 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare" },
              pointers: [
                { name: "k", index: 2 },
                { name: "x", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "x = 3", op: "≠", right: "val = 3", result: "False" },
          ],
        },
        {
          title: "Return k = 2",
          body:
            "The first `k = 2` slots hold `[2, 2]` - everything that survived. Each element was read once and written at most once: O(n) time, O(1) space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
              caption: "first 2 cells = the answer",
            },
            { kind: "answer", label: "return", value: "2", sub: "[2, 2]" },
          ],
        },
      ],
    },
    {
      id: "swap-with-end",
      name: "Swap with the end",
      tagline: "When a match is found, swap it with the last live element and shrink from the right.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i, last = 0, len(nums) - 1",
        "while i <= last:",
        "    if nums[i] == val:",
        "        swap nums[i] with nums[last]",
        "        last -= 1",
        "    else:",
        "        i += 1",
        "return last + 1",
      ],
      code: `def remove_element(nums, val):
    i, last = 0, len(nums) - 1
    while i <= last:
        if nums[i] == val:
            nums[i], nums[last] = nums[last], nums[i]
            last -= 1
        else:
            i += 1
    return last + 1`,
      steps: [
        {
          title: "i = 0, last = 3",
          body:
            "Everything in `[i..last]` is still live; everything right of `last` is already removed.\n\nWhen `nums[i]` is the target, swap it with `nums[last]` and shrink the live region - no shifting at all. Here `last = len(nums) - 1 = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 2, 3],
              pointers: [
                { name: "i", index: 0 },
                { name: "last", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "val", value: "3" }, { name: "live", value: "i..last" }] },
          ],
        },
        {
          title: "Compare nums[0] = 3 with val = 3",
          body: "Compute: `3 == 3` - a match, so a swap is coming.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 2, 3],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "last", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "swap it away",
            },
          ],
        },
        {
          title: "Swap 0 ↔ 3, last = 2",
          body:
            "`nums[0]` and `nums[3]` are both 3, so the array looks unchanged after the swap - but `last` shrinks to 2 and `i` stays at 0.\n\nThe value that arrived at `i` must be checked again - it could itself be the target, as it is here.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 2, 3],
              states: { 0: "active", 3: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "last", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "swap", tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "last", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Compare again: 3 == 3",
          body:
            "Exactly the case the previous step warned about: the swapped-in value is another 3. Compute `3 == 3` - true again.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 2, 2, 3],
              states: { 0: "active", 2: "compare", 3: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "last", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "swap again",
            },
          ],
        },
        {
          title: "Swap 0 ↔ 2 → [2, 2, 3, 3], last = 1",
          body:
            "This time a 2 arrives in slot 0 and the 3 moves to slot 2, which leaves the live region. `last` becomes 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 3],
              states: { 0: "found", 2: "found", 3: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "last", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "swap", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "last", value: "1", state: "active" }] },
          ],
        },
        {
          title: "2 ≠ 3 → i walks past last",
          body:
            "`2 == 3` is false for slot 0 and for slot 1, so the else branch advances `i` twice. Now `i = 2 > last = 1`: the live region is empty and the loop stops.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 3],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "out" },
              pointers: [
                { name: "i", index: 2 },
                { name: "last", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "3", result: "False" },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "last", value: "1" }] },
          ],
        },
        {
          title: "Return last + 1 = 2",
          body:
            "The live region `[0..last]` has `last + 1 = 2` elements - exactly the kept ones. When removals are rare, this version does far fewer writes than the write-pointer one.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 2, 3, 3],
              states: { 0: "found", 1: "found", 2: "out", 3: "out" },
              caption: "first 2 cells = the answer",
            },
            { kind: "answer", label: "return", value: "2", sub: "[2, 2]" },
          ],
        },
      ],
    },
  ],
};
