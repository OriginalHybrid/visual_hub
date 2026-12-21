import type { Lesson } from "../../lib/types";

export const intersectionOfTwoArrays: Lesson = {
  question: 349,
  statement:
    "Given two integer arrays `nums1` and `nums2`, return an array of their intersection. Each element in the result must be unique, and the result may be returned in any order.",
  example: {
    input: "nums1 = [1,2,2,1], nums2 = [2,2]",
    output: "[2]",
    explanation: "2 is the only value present in both arrays - the duplicate 2s collapse into one result.",
  },
  tags: ["Array", "Hash Table", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "brute-force-membership",
      name: "Brute force with `in`",
      tagline: "For every value of nums1, scan nums2 - and keep the result unique by hand.",
      time: "O(m·n)",
      space: "O(1) extra",
      pseudocode: [
        "res = []",
        "for each x in nums1:",
        "    if x in nums2 and x not in res:",
        "        append x to res",
        "return res",
      ],
      code: `def intersection(nums1, nums2):
    res = []
    for x in nums1:
        if x in nums2 and x not in res:
            res.append(x)
    return res`,
      steps: [
        {
          title: "x = 1: is 1 in nums2?",
          body:
            "The most literal reading: for every value of `nums1`, ask whether `nums2` contains it. Python's `in` hides a loop - it compares 1 with 2, then with the second 2, before answering.\n\n1 is not there, so nothing is added and `res` stays empty.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              caption: "`x in nums2` scans this whole array",
            },
            { kind: "calc", label: "membership", left: "1", op: "in", right: "[2, 2]", result: "False" },
            { kind: "vars", items: [{ name: "res", value: "[]" }] },
          ],
        },
        {
          title: "x = 2: 2 is in nums2",
          body:
            "Second element is 2. The hidden scan compares it with the first 2 and stops - found.\n\nBut being in `nums2` is only half of the condition: the value must also be new to `res`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 1],
              states: { 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "array", label: "nums2", values: [2, 2] },
            { kind: "calc", label: "membership", left: "2", op: "in", right: "[2, 2]", result: "True" },
            { kind: "vars", items: [{ name: "res", value: "[]" }] },
          ],
        },
        {
          title: "2 is not in res yet → append",
          body:
            "`res` is still empty, so `2 not in res` is true as well. Both halves of the condition hold and the value is appended: `res = [2]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 1],
              states: { 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "uniqueness", left: "2", op: "in", right: "[ ]", result: "False" },
            { kind: "array", label: "res", values: [2], states: { 0: "found" }, caption: "appended" },
          ],
        },
        {
          title: "x = 2 again: already in res → skip",
          body:
            "The third element is 2 again. It is in `nums2`, but `2 in res` is now true, so the `and` fails and nothing is appended.\n\nThis manual duplicate check is what keeps the answer unique.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "membership", left: "2", op: "in", right: "[2, 2]", result: "True" },
            { kind: "array", label: "res", values: [2], states: { 0: "found" }, caption: "2 is already there → skip" },
          ],
        },
        {
          title: "x = 1: the last 1 misses",
          body:
            "The last element is 1 - the same miss as the first occurrence. `res` is unchanged: `[2]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 1],
              states: { 3: "active" },
              pointers: [{ name: "x", index: 3 }],
            },
            { kind: "array", label: "nums2", values: [2, 2] },
            { kind: "calc", label: "membership", left: "1", op: "in", right: "[2, 2]", result: "False" },
            { kind: "vars", items: [{ name: "res", value: "[2]" }] },
          ],
        },
        {
          title: "Return [2]",
          body:
            "After the loop the answer is `[2]`.\n\nEvery `in` is a linear scan: m values against n values is O(m·n) comparisons, and `x not in res` adds yet another scan. The next approaches remove the hidden loops.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Three nested scans",
            text: "for x in nums1 (m) x in nums2 (n) + x in res (up to m). On two 10,000-element arrays that is over 100 million comparisons.",
          },
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 1],
              states: { 0: "out", 1: "found", 2: "out", 3: "out" },
            },
            { kind: "array", label: "res", values: [2], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "[2]" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort both arrays, then walk them together - equal values line up, everything else is discarded.",
      time: "O(m log m + n log n)",
      space: "O(1) extra",
      pseudocode: [
        "sort nums1, nums2",
        "res = []; i = j = 0",
        "while i < len(nums1) and j < len(nums2):",
        "    if nums1[i] < nums2[j]: i += 1",
        "    elif nums1[i] > nums2[j]: j += 1",
        "    else:",
        "        if res is empty or res[-1] != nums1[i]:",
        "            append nums1[i]",
        "        i += 1; j += 1",
        "return res",
      ],
      code: `def intersection(nums1, nums2):
    nums1.sort()
    nums2.sort()
    res = []
    i = j = 0
    while i < len(nums1) and j < len(nums2):
        if nums1[i] < nums2[j]:
            i += 1
        elif nums1[i] > nums2[j]:
            j += 1
        else:
            if not res or res[-1] != nums1[i]:
                res.append(nums1[i])
            i += 1
            j += 1
    return res`,
      steps: [
        {
          title: "Sort both arrays",
          body:
            "Sorting costs O(m log m + n log n) once, but it unlocks a linear walk: equal values become neighbours, so matches are found by comparing only the two current cells.\n\nAfter sorting, `nums1 = [1, 1, 2, 2]` and `nums2 = [2, 2]` - the input order no longer matters.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums1 (sorted)",
              values: [1, 1, 2, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2 (sorted)",
              values: [2, 2],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "res", value: "[]" }] },
          ],
        },
        {
          title: "Compare 1 and 2: 1 is smaller",
          body:
            "One pointer per array. At `i = 0, j = 0` we compare 1 with 2.\n\nBecause `nums2` is sorted, 2 is the smallest value it still contains - so 1 is smaller than everything left in `nums2` and can never match. Computation first: `1 < 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "Discard the 1 → i = 1",
          body:
            "Drop the smaller value: `i` moves right. The next value is also 1 - still smaller than 2 - so it will be dropped the same way.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Compare 1 and 2 again",
          body:
            "The second 1 meets the same 2. The comparison is identical - `1 < 2` - so this 1 is also useless.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "Discard again → i = 2",
          body:
            "`i` advances once more. Now `nums1[i] = 2` and `nums2[j] = 2` - the first real chance of equality.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Compare 2 and 2: equal",
          body:
            "Neither `2 < 2` nor `2 > 2` holds, so control falls into the `else` branch: the values are equal.\n\nBefore appending anything, the code checks whether `res` already ends with this value.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "out", 1: "out", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True" },
          ],
        },
        {
          title: "res is empty → append allowed",
          body:
            "The guard is `not res or res[-1] != nums1[i]`. Right now `res` is empty, so the first half is true - the value has not been reported yet.\n\nThe decision is made; the append happens next.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              label: "guard",
              items: [
                { name: "res", value: "[]" },
                { name: "not res", value: "True", state: "found" },
                { name: "append?", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "Append 2, advance both",
          body:
            "`res = [2]`, and since both current values were consumed, `i = 3` and `j = 1`.\n\nThe pointers stay in lockstep on matches - that is what makes the walk linear.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "array", label: "res", values: [2], states: { 0: "found" } },
          ],
        },
        {
          title: "2 = 2 again, but duplicate → skip",
          body:
            "The last pair is 2 and 2 - equal again. This time `res[-1] == 2`, so the guard is false and nothing is appended. Both pointers advance and the loop ends.\n\nThis `res[-1]` check is the sorted-array replacement for the old `x not in res` scan: duplicates are adjacent, so looking at the last element is enough.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 1, 2, 2],
              states: { 0: "out", 1: "out", 2: "found", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "array", label: "res", values: [2], states: { 0: "found" }, caption: "res[-1] == 2 → skip" },
          ],
        },
        {
          title: "Return [2]",
          body:
            "The pointers ran off the end of `nums2`, so the walk stops and `[2]` is returned.\n\nEvery element was visited at most once after sorting, so the walk itself is O(m + n) - the sort dominates.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [2],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "[2]", sub: "O(m log m + n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "hash-set",
      name: "Hash set",
      tagline: "Put nums1 in a set, then probe it once per value of nums2 - removing hits so the result stays unique.",
      time: "O(m + n)",
      space: "O(m)",
      pseudocode: [
        "seen = set(nums1)",
        "res = []",
        "for each x in nums2:",
        "    if x in seen:",
        "        append x to res",
        "        remove x from seen",
        "return res",
      ],
      code: `def intersection(nums1, nums2):
    seen = set(nums1)
    res = []
    for x in nums2:
        if x in seen:
            res.append(x)
            seen.remove(x)
    return res`,
      steps: [
        {
          title: "Build the set from nums1",
          body:
            "A set turns every `in` into an O(1) probe. Building it from `nums1` collapses duplicates immediately: `[1, 2, 2, 1]` becomes `{1, 2}`.\n\nNow membership questions about `nums1` cost one hash lookup, not a loop.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "present", state: "new" },
                { key: "2", value: "present", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "res", value: "[]" }] },
          ],
        },
        {
          title: "x = 2: probe the set → hit",
          body:
            "Walk `nums2` - each of its values is checked once. For `x = 2`, the membership test `2 in seen` succeeds.\n\nNothing is written yet: the probe comes first.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "present" },
                { key: "2", value: "present", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "2 in seen", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Record the hit: res = [2]",
          body: "The hit is appended to the result.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "array", label: "res", values: [2], states: { 0: "found" } },
          ],
        },
        {
          title: "Remove 2 from the set",
          body:
            "Then `seen.remove(2)` deletes the value. This is the trick that keeps the result unique: a value can be reported at most once, no matter how often `nums2` repeats it.\n\nA `discard` would also be safe, but `remove` states the intent - we know it is there.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "present" },
                { key: "2", value: "removed", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "res", value: "[2]" }] },
          ],
        },
        {
          title: "x = 2 again: probe → miss",
          body:
            "The second 2 probes the set again - and it is gone, so the test fails and nothing is appended.\n\nWithout the removal this duplicate would have been added too.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [2, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "present" }] },
            { kind: "vars", items: [{ name: "2 in seen", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Return [2]",
          body:
            "The loop is done: `[2]`.\n\nEach value of `nums1` is hashed once and each value of `nums2` probed once - O(m + n) on average, the optimal approach here.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Which array to hash?",
            text: "Building the set from the smaller array keeps space at O(min(m, n)). Here nums1 is the longer one, so a swap would save a little memory.",
          },
          visual: [
            { kind: "array", label: "res", values: [2], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "[2]", sub: "O(m + n) time · O(m) space" },
          ],
        },
      ],
    },
  ],
};
