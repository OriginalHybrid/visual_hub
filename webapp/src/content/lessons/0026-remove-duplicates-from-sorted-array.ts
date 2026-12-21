import type { Lesson } from "../../lib/types";

export const removeDuplicatesFromSortedArray: Lesson = {
  question: 26,
  statement:
    "Given an integer array `nums` sorted in non-decreasing order, remove the duplicates in place so that each unique value appears only once. Keep the relative order. Return `k`, the number of unique values - the first `k` slots of `nums` must hold them, and the rest does not matter.",
  example: {
    input: "nums = [1, 1, 2]",
    output: "2, nums = [1, 2, _]",
    explanation: "The unique values are 1 and 2; the underscore marks a slot that no longer matters.",
  },
  tags: ["Array", "Two Pointers"],
  approaches: [
    {
      id: "pop-in-place",
      name: "Pop duplicates",
      tagline: "Scan from the right and pop any element equal to its left neighbor.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "i = len(nums) - 1",
        "while i > 0:",
        "    if nums[i] == nums[i - 1]:",
        "        nums.pop(i)",
        "    i -= 1",
        "return len(nums)",
      ],
      code: `def remove_duplicates(nums):
    i = len(nums) - 1
    while i > 0:
        if nums[i] == nums[i - 1]:
            nums.pop(i)
        i -= 1
    return len(nums)`,
      steps: [
        {
          title: "Walk from the end: i = 2",
          body:
            "Sorted order means duplicates are neighbors, so comparing each cell with its left neighbor is enough.\n\nWe scan **backwards** so that when `pop` shifts the tail left, it only shifts cells we have already checked. Start at `i = len(nums) - 1 = 2`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "len(nums)", value: "3" }] },
          ],
        },
        {
          title: "Compare 2 with 1",
          body:
            "Compute the comparison before deciding anything: `nums[2] = 2` against `nums[1] = 1` - `2 == 1` is false, so index 2 is not a duplicate.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 2: "active", 1: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "Not equal → i = 1",
          body: "Nothing to remove, so the loop simply moves left: `i -= 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 2: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "Compare 1 with 1",
          body: "Now both neighbors are 1: `1 == 1` is true - a duplicate pair at indexes 0 and 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 1: "active", 0: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "duplicate pair",
            },
          ],
        },
        {
          title: "Equal → pop index 1",
          body:
            "`nums.pop(1)` deletes the second 1, the 2 shifts left, and the array becomes `[1, 2]`. `i` drops to 0 and the loop ends.\n\nThat shift is the hidden cost: a pop is O(n).",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "Why this is slow",
            text: "On an array of n equal values every pop shifts the whole tail - about n²/2 moves in total.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2],
              states: { 0: "found", 1: "found" },
              caption: "after pop(1)",
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "popped", value: "1" }] },
          ],
        },
        {
          title: "Return len(nums) = 2",
          body: "All duplicates are gone, so the answer is just the current length: 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "[1, 2]" }],
        },
      ],
    },
    {
      id: "collect-then-copy",
      name: "Collect then copy back",
      tagline: "Build a clean list of unique values, then copy it into nums in one slice assignment.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "unique = []",
        "for x in nums:",
        "    if unique is empty or unique[-1] != x:",
        "        unique.append(x)",
        "nums[:] = unique",
        "return len(unique)",
      ],
      code: `def remove_duplicates(nums):
    unique = []
    for x in nums:
        if not unique or unique[-1] != x:
            unique.append(x)
    nums[:] = unique
    return len(nums)`,
      steps: [
        {
          title: "Collect into a new list",
          body:
            "The easy way out: build a clean list `unique` with the values we want, then copy it back into `nums`.\n\nBecause the input is sorted, a value is new exactly when it differs from the last one collected - no set needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "unique", entries: [], emptyHint: "nothing collected yet" },
          ],
        },
        {
          title: "x = 1: list is empty → append",
          body: "There is no last element yet, so the condition short-circuits to true and 1 is collected.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "unique", entries: [{ key: "1", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "not unique", value: "True" }] },
          ],
        },
        {
          title: "x = 1: compare 1 with unique[-1] = 1",
          body:
            "Now there is something to compare with: `1 == 1`, a duplicate. The append is skipped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "hash", label: "unique", entries: [{ key: "1", value: "✓" }] },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "duplicate → skip",
            },
          ],
        },
        {
          title: "x = 2: 2 ≠ 1 → append",
          body:
            "`unique[-1]` is 1 and the new value is 2 - different, so 2 is collected too. `unique` becomes `[1, 2]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            {
              kind: "hash",
              label: "unique",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "unique[-1] = 1", op: "≠", right: "x = 2", result: "True" },
          ],
        },
        {
          title: "Copy back: nums[:] = unique",
          body:
            "The slice assignment replaces the whole content of `nums` with `[1, 2]` - in place, so the caller sees the change, and the list even shrinks to length 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2],
              states: { 0: "found", 1: "found" },
              caption: "nums after the copy",
            },
            {
              kind: "hash",
              label: "unique",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Return len(nums) = 2",
          body: "The number of unique values is just the length of the list after the copy.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "[1, 2]" }],
        },
      ],
    },
    {
      id: "read-write-pointers",
      name: "Read / write two pointers",
      tagline: "One pointer reads every cell, the other writes only the values that survive.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if nums is empty: return 0",
        "k = 1                          # write pointer",
        "for i in range(1, len(nums)):   # read pointer",
        "    if nums[i] != nums[k - 1]:",
        "        nums[k] = nums[i]",
        "        k += 1",
        "return k",
      ],
      code: `def remove_duplicates(nums):
    if not nums:
        return 0
    k = 1
    for i in range(1, len(nums)):
        if nums[i] != nums[k - 1]:
            nums[k] = nums[i]
            k += 1
    return k`,
      steps: [
        {
          title: "k = 1, i = 1",
          body:
            "Two pointers in one array. `i` reads every cell from left to right; `k` is the next free write slot - so it also equals the number of unique values found so far.\n\n`nums[0] = 0` is unique by definition, so both pointers start one step in. We trace LeetCode's second example: 10 cells, only 5 unique values.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 1, 1, 1, 2, 2, 3, 3, 4],
              states: { 0: "found" },
              pointers: [
                { name: "k", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "1" }, { name: "i", value: "1" }] },
          ],
        },
        {
          title: "i = 1: compare 0 with nums[0] = 0",
          body:
            "The check is always `nums[i]` against the last accepted value `nums[k - 1]`: `0 == 0`, a duplicate.\n\nNothing is written - the `for` loop simply moves `i` on.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 1, 1, 1, 2, 2, 3, 3, 4],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "k", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "duplicate → skip",
            },
          ],
        },
        {
          title: "i = 2: compare 1 with 0",
          body:
            "A new value! `nums[2] = 1` against `nums[k - 1] = nums[0] = 0`: `1 == 0` is false, so this value is not a duplicate and must be kept.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 0, 1, 1, 1, 2, 2, 3, 3, 4],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "k", index: 0 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "0", result: "False" },
          ],
        },
        {
          title: "Write nums[1] = 1, k = 2",
          body:
            "Copy the kept value into the free slot: `nums[k] = nums[i]` → `nums[1] = 1`. Then bump `k` to 2, the next free slot.\n\nSlot 1 now holds an accepted value; slot 2's old 1 is stale until it is read.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 1, 2, 2, 3, 3, 4],
              states: { 0: "found", 1: "found", 2: "muted" },
              pointers: [
                { name: "k", index: 2 },
                { name: "i", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 1, label: "copy", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "k", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 3, 4: more 1s → skip",
          body:
            "`nums[3] = 1` equals `nums[k - 1] = nums[1] = 1`, and `nums[4]` is another 1. Both are duplicates of the value already accepted, so neither is written and `k` stays at 2.\n\n`i` races ahead of `k` - that gap is exactly the duplicate region.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1, 1, 1, 2, 2, 3, 3, 4],
              states: { 1: "active", 3: "compare", 4: "compare" },
              pointers: [
                { name: "k", index: 2 },
                { name: "i", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "duplicates → skip",
            },
          ],
        },
        {
          title: "i = 5: 2 ≠ 1 → write, k = 3",
          body:
            "`nums[5] = 2` differs from the last accepted 1, so it is copied into slot 2: `nums[2] = 2`, then `k` becomes 3.\n\nSlot 3 still shows the old 1 - stale until something overwrites it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 1, 1, 2, 2, 3, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
              pointers: [
                { name: "k", index: 3 },
                { name: "i", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 5, to: 2, label: "copy", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "==", right: "1", result: "False" },
            { kind: "vars", items: [{ name: "k", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 7: 3 ≠ 2 → write, k = 4",
          body:
            "`i = 6` was another 2 - equal, skipped. At `i = 7`, `nums[7] = 3` differs from `nums[2] = 2`, so `nums[3] = 3` and `k = 4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 1, 2, 2, 3, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted", 5: "muted", 6: "muted", 7: "active" },
              pointers: [
                { name: "k", index: 4 },
                { name: "i", index: 7, tone: "mint" },
              ],
              connectors: [{ from: 7, to: 3, label: "copy", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "==", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "k", value: "4", state: "found" }] },
          ],
        },
        {
          title: "i = 9: 4 ≠ 3 → write, k = 5",
          body:
            "`i = 8` was a 3 - equal, skipped. Finally `nums[9] = 4` differs from `nums[3] = 3`: `nums[4] = 4`, `k = 5`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4, 2, 2, 3, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "muted", 6: "muted", 7: "muted", 8: "muted", 9: "active" },
              pointers: [
                { name: "k", index: 5 },
                { name: "i", index: 9, tone: "mint" },
              ],
              connectors: [{ from: 9, to: 4, label: "copy", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "==", right: "3", result: "False" },
            { kind: "vars", items: [{ name: "k", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return k = 5",
          body:
            "The first `k` slots are `[0, 1, 2, 3, 4]`: every unique value, in order. The tail is leftover garbage the judge ignores.\n\nEach cell is read once and written at most once - O(n) time, O(1) extra space.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 2, 3, 4, 2, 2, 3, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "out", 6: "out", 7: "out", 8: "out", 9: "out" },
              caption: "first 5 cells = the answer; the rest is ignored",
            },
            { kind: "answer", label: "return", value: "5", sub: "nums = [0, 1, 2, 3, 4, ...]" },
          ],
        },
      ],
    },
  ],
};
