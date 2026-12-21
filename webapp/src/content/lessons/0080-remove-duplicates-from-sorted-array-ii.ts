import type { Lesson } from "../../lib/types";

export const removeDuplicatesII: Lesson = {
  question: 80,
  statement:
    "Given an integer array `nums` sorted in non-decreasing order, remove some duplicates in place so that each unique value appears at most twice. Return `k`, the number of elements left - the first `k` slots of `nums` must hold the result, and the rest does not matter.",
  example: {
    input: "nums = [1, 1, 1, 2, 2, 3]",
    output: "5, nums = [1, 1, 2, 2, 3, _]",
    explanation:
      "1 and 2 each appear twice, 3 once; the underscore marks a slot that no longer matters.",
  },
  tags: ["Array", "Two Pointers"],
  approaches: [
    {
      id: "collect-then-copy",
      name: "Collect then copy back",
      tagline: "Build a clean list of surviving values, then copy it into nums in one slice assignment.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "kept = []",
        "for num in nums:",
        "    if len(kept) < 2 or kept[-2] != num:",
        "        kept.append(num)",
        "nums[:] = kept",
        "return len(kept)",
      ],
      code: `def remove_duplicates(nums):
    kept = []
    for num in nums:
        if len(kept) < 2 or kept[-2] != num:
            kept.append(num)
    nums[:] = kept
    return len(kept)`,
      steps: [
        {
          title: "First 1: kept is empty → append",
          body:
            "Sorted order means equal values sit together, so each value can be judged by the last two values we kept: it survives only if fewer than two copies are already in `kept`.\n\nAt the first element `len(kept) = 0 < 2`, so the `or` short-circuits - no comparison needed - and 1 is appended.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "array", label: "kept", values: [1], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "len(kept) before", value: "0" }, { name: "0 < 2", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Second 1: only one kept → append",
          body:
            "`len(kept) = 1 < 2` again, so the second 1 is appended as well. Now `kept = [1, 1]` - the maximum allowed for one value.\n\nThe third 1 will be the first element that actually has to be rejected.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "array", label: "kept", values: [1, 1], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "len(kept) before", value: "1" }, { name: "1 < 2", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Third 1: kept[-2] = 1 → skip",
          body:
            "Now `len(kept) = 2`, so the shortcut is off and the real test runs: `kept[-2]` is the value two slots back - 1 - and the new value is also 1. Two copies already exist, so appending would make three.\n\nThe condition is False and nothing is appended.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
            },
            { kind: "array", label: "kept", values: [1, 1], states: { 0: "found", 1: "found" } },
            {
              kind: "calc",
              left: "kept[-2] = 1",
              op: "==",
              right: "num = 1",
              result: "True",
              verdict: "match",
              verdictText: "two copies already → skip",
            },
          ],
        },
        {
          title: "First 2: 1 ≠ 2 → append",
          body:
            "A new value. `kept[-2] = 1` differs from 2, so the pair `(1, 2)` can never be three copies of the same number. Append: `kept = [1, 1, 2]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
            },
            {
              kind: "array",
              label: "kept",
              values: [1, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "kept[-2] = 1", op: "≠", right: "num = 2", result: "True" },
          ],
        },
        {
          title: "Second 2: kept[-2] = 1 → append",
          body:
            "`kept = [1, 1, 2]`, so `kept[-2]` is 1 again - and 1 ≠ 2. The second 2 is kept: `[1, 1, 2, 2]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "num", index: 4 }],
            },
            {
              kind: "array",
              label: "kept",
              values: [1, 1, 2, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", left: "kept[-2] = 1", op: "≠", right: "num = 2", result: "True" },
          ],
        },
        {
          title: "3: kept[-2] = 2 ≠ 3 → append",
          body:
            "`kept = [1, 1, 2, 2]`, so `kept[-2] = 2`. Since 2 ≠ 3 the last value is appended too: `kept = [1, 1, 2, 2, 3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "num", index: 5 }],
            },
            {
              kind: "array",
              label: "kept",
              values: [1, 1, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "calc", left: "kept[-2] = 2", op: "≠", right: "num = 3", result: "True" },
          ],
        },
        {
          title: "Copy back into nums",
          body:
            "The slice assignment `nums[:] = kept` replaces the whole content of `nums` in place, so the caller sees `[1, 1, 2, 2, 3]` - the list even shrinks to length 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "nums after the copy",
            },
            {
              kind: "array",
              label: "kept",
              values: [1, 1, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Return len(kept) = 5",
          body:
            "`k` is just the length of the clean list: 5. The first five slots hold the answer; the judge ignores whatever follows.\n\nThe extra list costs O(n) space - the next approaches do the same work in place.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "nums = [1, 1, 2, 2, 3, ...]" },
          ],
        },
      ],
    },
    {
      id: "read-write-same-flag",
      name: "Read / write pointers with a repeat flag",
      tagline: "One pointer reads, one writes, and a boolean remembers whether the last kept value is already a pair.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if nums is empty: return 0",
        "k, same = 0, False         # k = last written index",
        "for i in range(1, len(nums)):",
        "    if nums[k] != nums[i] or not same:",
        "        same = nums[k] == nums[i]",
        "        k += 1",
        "        nums[k] = nums[i]",
        "return k + 1",
      ],
      code: `def remove_duplicates(nums):
    if not nums:
        return 0
    k, same = 0, False
    for i in range(1, len(nums)):
        if nums[k] != nums[i] or not same:
            same = nums[k] == nums[i]
            k += 1
            nums[k] = nums[i]
    return k + 1`,
      steps: [
        {
          title: "k = 0, same = False",
          body:
            "`k` is the last accepted slot, so `nums[0] = 1` is already accepted. `same` answers one question: is the value at `nums[k]` already a repeated pair?\n\nReading starts at `i = 1` with `same = False` - the first value has only one copy so far.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "found", 1: "active" },
              pointers: [
                { name: "k", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "k", value: "0" }, { name: "same", value: "False" }] },
          ],
        },
        {
          title: "i = 1: equal, but first pair → keep",
          body:
            "Compute the condition `nums[k] != nums[i] or not same`: `1 != 1` is False, but `not same` is True, so the whole condition is True.\n\nWhy keep it? `same = False` means the last accepted value has only one copy - a second copy is still allowed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "k", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "nums[k] = 1", op: "==", right: "nums[i] = 1", result: "True" },
            { kind: "vars", items: [{ name: "same", value: "False" }, { name: "not same", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Write it: same = True, k = 1",
          body:
            "Inside the branch: `same` becomes True (a pair now exists), `k` moves to 1, and `nums[1] = nums[1]` is written - no visible change, but the bookkeeping matters.\n\nFrom now on one more 1 will be rejected.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "k", index: 1 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "same", value: "True", state: "found" }, { name: "k", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 2: 1 == 1 and same → skip",
          body:
            "`nums[k] = nums[1] = 1` equals `nums[2] = 1`, and this time `same` is True: `False or False` gives a False condition.\n\nThis would be the third 1, so nothing is written and `i` moves on to 3.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "The flag is the whole trick",
            text: "The array alone cannot tell a first repeat from a third copy - `same` remembers that the previous two values were already equal.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "k", index: 1 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "nums[k] = 1",
              op: "==",
              right: "nums[i] = 1",
              result: "True",
              verdict: "match",
              verdictText: "but same = True → skip",
            },
          ],
        },
        {
          title: "i = 3: 1 ≠ 2 → keep 2, k = 2",
          body:
            "A different value: `nums[k] = 1` against `nums[3] = 2` - `1 != 2` is True, so the condition holds whatever `same` says.\n\n`same` resets to False (2 has one copy), `k` becomes 2, and `nums[2] = 2` is written.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [
                { name: "k", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "nums[k] = 1", op: "≠", right: "nums[i] = 2", result: "True" },
            { kind: "vars", items: [{ name: "same", value: "False" }, { name: "k", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 4: second 2 → keep, k = 3",
          body:
            "`nums[2] = 2` equals `nums[4] = 2`, but `same` is False, so this is only the second 2: `same = True`, `k = 3`, `nums[3] = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [
                { name: "k", index: 3 },
                { name: "i", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "nums[k] = 2", op: "==", right: "nums[i] = 2", result: "True" },
            { kind: "vars", items: [{ name: "same", value: "True", state: "found" }, { name: "k", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 5: 2 ≠ 3 → keep 3, k = 4",
          body:
            "Different again: `same` resets to False, `k = 4`, and `nums[4] = 3`. The array becomes `[1, 1, 2, 2, 3, 3]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "active" },
              pointers: [
                { name: "k", index: 4 },
                { name: "i", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "nums[k] = 2", op: "≠", right: "nums[i] = 3", result: "True" },
          ],
        },
        {
          title: "Return k + 1 = 5",
          body:
            "`k` is the last written index, so the count is `k + 1 = 5`. One pass, two scalar variables - O(n) time and O(1) space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "out" },
              caption: "first 5 cells = the answer; the rest is ignored",
            },
            { kind: "answer", label: "return", value: "5", sub: "nums = [1, 1, 2, 2, 3, ...]" },
          ],
        },
      ],
    },
    {
      id: "compare-with-k-minus-2",
      name: "Write pointer, compare with nums[k-2]",
      tagline: "Keep a cleaned prefix; a value survives only if it differs from the value two slots behind the write pointer.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "k = 0",
        "for i, num in enumerate(nums):",
        "    if k < 2 or nums[k - 2] != num:",
        "        nums[k] = num",
        "        k += 1",
        "return k",
      ],
      code: `def remove_duplicates(nums):
    k = 0
    for i, num in enumerate(nums):
        if k < 2 or nums[k - 2] != num:
            nums[k] = num
            k += 1
    return k`,
      steps: [
        {
          title: "num = 1: k < 2 → keep",
          body:
            "One write pointer `k` and one read pointer `i`. Everything left of `k` is already cleaned, and `nums[k - 2]` is the second-to-last value kept.\n\nFor the first two values there is nothing to compare yet - `k < 2` short-circuits - so `nums[0] = 1` is written and `k` becomes 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "k", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "k before", value: "0" }, { name: "0 < 2", value: "True", state: "found" }] },
          ],
        },
        {
          title: "num = 1: k < 2 again → keep",
          body:
            "`k = 1 < 2`, so the second 1 is written too: `nums[1] = 1`, `k = 2`. The prefix `[1, 1]` is clean.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "k before", value: "1" }, { name: "1 < 2", value: "True", state: "found" }] },
          ],
        },
        {
          title: "num = 1: nums[k-2] = 1 → skip",
          body:
            "Now `k = 2`, so the guard is off and the comparison runs: `nums[k - 2] = nums[0] = 1` against `num = 1` - equal.\n\nA third 1 would break the at-most-twice rule, so nothing is written and `k` stays 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 1, 2, 2, 3],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "k", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "nums[0] = 1",
              op: "==",
              right: "num = 1",
              result: "True",
              verdict: "match",
              verdictText: "two 1s already → skip",
            },
          ],
        },
        {
          title: "num = 2: 1 ≠ 2 → write, k = 3",
          body:
            "`nums[k - 2] = nums[0] = 1` differs from 2, so this value survives: `nums[2] = 2`, `k = 3`.\n\nThe write lands behind the read pointer, so unread cells are never overwritten.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "k", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 2, label: "copy", tone: "amber" }],
            },
            { kind: "calc", left: "nums[0] = 1", op: "≠", right: "num = 2", result: "True" },
          ],
        },
        {
          title: "num = 2: 1 ≠ 2 again → write, k = 4",
          body:
            "`k = 3`, so the comparison is with `nums[1] = 1`: different, and the second 2 is written at index 3. `k` becomes 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [
                { name: "i", index: 4 },
                { name: "k", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 3, label: "copy", tone: "amber" }],
            },
            { kind: "calc", left: "nums[1] = 1", op: "≠", right: "num = 2", result: "True" },
          ],
        },
        {
          title: "num = 3: 2 ≠ 3 → write, k = 5",
          body:
            "Compare with `nums[2] = 2`: different → `nums[4] = 3`, `k = 5`. The array is now `[1, 1, 2, 2, 3, 3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "active" },
              pointers: [
                { name: "i", index: 5 },
                { name: "k", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 5, to: 4, label: "copy", tone: "amber" }],
            },
            { kind: "calc", left: "nums[2] = 2", op: "≠", right: "num = 3", result: "True" },
          ],
        },
        {
          title: "Return k = 5",
          body:
            "The first `k = 5` cells are the answer: `[1, 1, 2, 2, 3]`. Each element is read once and written at most once - O(n) time, O(1) extra space.\n\nThe same trick handles at most `m` copies: compare with `nums[k - m]`.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why k - 2 and not k - 1",
            text: "The prefix is already deduplicated, so nums[k-2] is the oldest of the last two kept values. If the new value equals it, two copies of that value are already stored.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2, 2, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "out" },
              caption: "first 5 cells = the answer",
            },
            { kind: "answer", label: "return", value: "5", sub: "nums = [1, 1, 2, 2, 3, ...]" },
          ],
        },
      ],
    },
  ],
};
