import type { Lesson } from "../../lib/types";

export const mergeSortedArray: Lesson = {
  question: 88,
  statement:
    "You are given two non-decreasing integer arrays `nums1` and `nums2` and counts `m` and `n` of their real elements. `nums1` has `m + n` slots - the last `n` are placeholders. Merge `nums2` into `nums1` as one sorted array, stored in place.",
  example: {
    input: "nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3",
    output: "[1,2,2,3,5,6]",
    explanation:
      "The merged values are written back into nums1, whose first m + n = 6 slots the judge reads.",
  },
  tags: ["Array", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "concat-sort",
      name: "Concat + sort",
      tagline: "Throw both arrays together and let Python's sort do the merging.",
      time: "O((m+n) log(m+n))",
      space: "O(m+n)",
      pseudocode: [
        "merged = nums1[:m] + nums2",
        "merged.sort()",
        "nums1[:] = merged",
      ],
      code: `def merge(nums1, m, nums2, n):
    merged = nums1[:m] + nums2
    merged.sort()
    nums1[:] = merged`,
      steps: [
        {
          title: "Only the first m slots are real",
          body:
            "`nums1` has `m + n = 6` slots but only the first `m = 3` hold values - the trailing zeros are free space reserved for the merge. `nums2` brings the other `n = 3` values.\n\nThe job: end with all 6 numbers sorted inside `nums1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums1 (m + n slots)",
              values: [1, 2, 3, 0, 0, 0],
              states: { 3: "muted", 4: "muted", 5: "muted" },
              caption: "only the first m = 3 slots hold real values",
            },
            { kind: "array", label: "nums2", values: [2, 5, 6] },
            {
              kind: "vars",
              items: [
                { name: "m", value: "3" },
                { name: "n", value: "3" },
                { name: "m + n", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Concat: [1,2,3] + [2,5,6]",
          body:
            "`nums1[:m]` slices off the placeholder zeros, and `+ nums2` glues the second array on. Now all six values live in one list - but it is **not sorted**: 3 sits right before 2.\n\nThat seam is exactly what the sort has to fix.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "merged (after concat)",
              values: [1, 2, 3, 2, 5, 6],
              states: { 2: "compare", 3: "compare" },
              connectors: [{ from: 2, to: 3, label: "3 > 2", tone: "amber" }],
              caption: "the join point between the two arrays is out of order",
            },
            { kind: "vars", items: [{ name: "len(merged)", value: "6" }] },
          ],
        },
        {
          title: "Sort the combined list",
          body:
            "`merged.sort()` puts everything in non-decreasing order: `[1, 2, 2, 3, 5, 6]`. The two 2s end up adjacent, exactly where a merge would have put them.\n\nIt works - but it ignores that both inputs were already sorted, so we pay a full sort for order we almost had.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Sorting m+n items is O((m+n) log(m+n)) and the merged buffer is O(m+n) extra space. The last approach does it in one linear pass with no extra space.",
          },
          visual: [
            {
              kind: "array",
              label: "merged (sorted)",
              values: [1, 2, 2, 3, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Copy back into nums1",
          body:
            "`nums1[:] = merged` replaces the **contents** of the list the caller passed in - the zeros disappear and `nums1` becomes `[1, 2, 2, 3, 5, 6]`.\n\nWriting `nums1 = merged` would only rebind a local name and the caller's array would stay unchanged. The `[:]` is what makes it in place.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums1 (in place)",
              values: [1, 2, 2, 3, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              caption: "the placeholders are overwritten",
            },
            { kind: "answer", label: "nums1", value: "[1, 2, 2, 3, 5, 6]" },
          ],
        },
      ],
    },
    {
      id: "front-buffer",
      name: "Front merge into a buffer",
      tagline: "Walk both sorted arrays with two read pointers and collect the smaller head each time.",
      time: "O(m+n)",
      space: "O(m+n)",
      pseudocode: [
        "merged = []",
        "i, j = 0, 0",
        "while i < m and j < n:",
        "    if nums1[i] <= nums2[j]:",
        "        merged.append(nums1[i]); i += 1",
        "    else:",
        "        merged.append(nums2[j]); j += 1",
        "merged.extend(nums1[i:m])",
        "merged.extend(nums2[j:n])",
        "nums1[:] = merged",
      ],
      code: `def merge(nums1, m, nums2, n):
    merged = []
    i = j = 0
    while i < m and j < n:
        if nums1[i] <= nums2[j]:
            merged.append(nums1[i])
            i += 1
        else:
            merged.append(nums2[j])
            j += 1
    merged.extend(nums1[i:m])
    merged.extend(nums2[j:n])
    nums1[:] = merged`,
      steps: [
        {
          title: "Two read pointers, one buffer",
          body:
            "Both inputs are already sorted, so the smallest remaining value is always at one of the two heads. Keep pointers `i` on `nums1` and `j` on `nums2`, and pour the winner into a fresh buffer `merged`.\n\nStart with `i = 0`, `j = 0` and an empty buffer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 0],
              states: { 0: "active", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "merged", value: "[]" }, { name: "i", value: "0" }, { name: "j", value: "0" }] },
          ],
        },
        {
          title: "Compare heads: 1 vs 2",
          body:
            "Before taking anything, compare the two heads: `nums1[0] = 1` against `nums2[0] = 2`.\n\n`1 <= 2` is true, so the next value in merged order must be 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 0],
              states: { 0: "compare", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "take nums1[i]",
            },
          ],
        },
        {
          title: "Take 1 → merged = [1], i = 1",
          body:
            "Append the winner and advance only its pointer: `merged = [1]`, `i = 1`. The `j` pointer has not moved.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 0],
              states: { 0: "visited", 1: "active", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "array", label: "merged", values: [1], states: { 0: "found" } },
          ],
        },
        {
          title: "Compare again: 2 vs 2 - a tie",
          body:
            "New heads: `nums1[1] = 2` and `nums2[0] = 2`.\n\n`2 <= 2` is true, so the tie goes to `nums1`. Using `<=` keeps the first array's equal values ahead - a small stability detail.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 0],
              states: { 0: "visited", 1: "compare", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "tie → nums1 wins",
            },
          ],
        },
        {
          title: "Take 2 → merged = [1, 2], i = 2",
          body:
            "Append `nums1[1]` and move `i` to 2. `merged` is `[1, 2]` and `j` is still 0 - the 2 from `nums2` is still waiting.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "array", label: "merged", values: [1, 2], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Compare: 3 vs 2",
          body:
            "Heads are now `nums1[2] = 3` and `nums2[0] = 2`.\n\n`3 <= 2` is false - this time `nums2` holds the smaller value.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "≤", right: "2", result: "False", verdictText: "3 > 2 → take nums2[j]" },
          ],
        },
        {
          title: "Take 2 from nums2 → j = 1",
          body:
            "The `else` branch appends `nums2[0] = 2` and advances `j` to 1. `merged` is `[1, 2, 2]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "array", label: "merged", values: [1, 2, 2], states: { 2: "found" } },
          ],
        },
        {
          title: "Compare: 3 vs 5",
          body:
            "Heads: `nums1[2] = 3` and `nums2[1] = 5`.\n\n`3 <= 5` is true, so 3 goes next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "take nums1[i]",
            },
          ],
        },
        {
          title: "Take 3 → i = 3 = m, loop ends",
          body:
            "Append 3 and move `i` to 3. Now `i == m`: `nums1` has no real values left, so the `while` condition fails.\n\nThe remaining values in `nums2` are already sorted - they just get appended.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 4: "out", 5: "out" },
              pointers: [{ name: "i", index: 3 }],
              caption: "i = m → exhausted",
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "array", label: "merged", values: [1, 2, 2, 3], states: { 3: "found" } },
          ],
        },
        {
          title: "Append the leftovers: [5, 6]",
          body:
            "`nums1[i:m] = nums1[3:3]` is empty, so only `nums2[j:n] = [5, 6]` is copied. The buffer becomes `[1, 2, 2, 3, 5, 6]`.",
          pseudoLine: 9,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why leftovers are already sorted",
            text: "Both inputs are sorted, so whatever remains in one of them is in order - no comparisons needed, just copy.",
          },
          visual: [
            {
              kind: "array",
              label: "nums2 leftovers",
              values: [5, 6],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "array",
              label: "merged",
              values: [1, 2, 2, 3, 5, 6],
              states: { 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Copy back and return",
          body:
            "`nums1[:] = merged` writes the buffer into the caller's array. The result is correct - but we used an extra buffer of size `m + n`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums1 (in place)",
              values: [1, 2, 2, 3, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "nums1", value: "[1, 2, 2, 3, 5, 6]", sub: "O(m+n) time · O(m+n) space" },
          ],
        },
      ],
    },
    {
      id: "backward-in-place",
      name: "Merge backwards in place",
      tagline: "Fill nums1 from the end: the biggest remaining value always belongs in the last free slot.",
      time: "O(m+n)",
      space: "O(1)",
      pseudocode: [
        "last = m + n - 1",
        "i, j = m - 1, n - 1",
        "while i >= 0 and j >= 0:",
        "    if nums1[i] > nums2[j]:",
        "        nums1[last] = nums1[i]",
        "        i -= 1",
        "    else:",
        "        nums1[last] = nums2[j]",
        "        j -= 1",
        "    last -= 1",
        "while j >= 0:",
        "    nums1[last] = nums2[j]",
        "    last -= 1",
        "    j -= 1",
      ],
      code: `def merge(nums1, m, nums2, n):
    last = m + n - 1
    i, j = m - 1, n - 1
    while i >= 0 and j >= 0:
        if nums1[i] > nums2[j]:
            nums1[last] = nums1[i]
            i -= 1
        else:
            nums1[last] = nums2[j]
            j -= 1
        last -= 1
    while j >= 0:
        nums1[last] = nums2[j]
        last -= 1
        j -= 1`,
      steps: [
        {
          title: "Write from the back: last = 5",
          body:
            "The largest merged value belongs at the very end, and the end of `nums1` is empty placeholder space. So writing backwards **never overwrites a value we still need to read**.\n\n`last = m + n - 1 = 5` is the next write slot.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 0],
              states: { 5: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "last", index: 5 }],
            },
            { kind: "array", label: "nums2", values: [2, 5, 6] },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "n", value: "3" }, { name: "last", value: "5" }] },
          ],
        },
        {
          title: "Read pointers: i = 2, j = 2",
          body:
            "`i = m - 1 = 2` points at the last real value of `nums1`; `j = n - 1 = 2` points at the last value of `nums2`. Compare the two tails and place the larger one.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 0],
              states: { 2: "active", 3: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 2 },
                { name: "last", index: 5, tone: "muted" },
              ],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "Compare 3 vs 6",
          body:
            "Compute the comparison before moving anything: `nums1[i] = 3` against `nums2[j] = 6`.\n\n`3 > 6` is false, so 6 is the larger tail.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 0],
              states: { 2: "compare", 3: "muted", 4: "muted", 5: "muted" },
              pointers: [{ name: "i", index: 2 }, { name: "last", index: 5, tone: "muted" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 2: "compare" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "3 is smaller → 6 goes in",
            },
          ],
        },
        {
          title: "6 is larger → write it at index 5",
          body:
            "The `else` branch copies `nums2[j] = 6` into the free slot: `nums1[5] = 6`. Then `j` moves to 1 and `last` to 4.\n\nNo value was lost - index 5 held a placeholder.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 6],
              states: { 2: "active", 5: "found", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 2 }, { name: "last", index: 4 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 2: "out", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "j", value: "1" }, { name: "last", value: "4" }] },
          ],
        },
        {
          title: "Compare 3 vs 5",
          body:
            "Now the tails are `nums1[2] = 3` and `nums2[1] = 5`.\n\n`3 > 5` is false again - 5 is larger.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 0, 6],
              states: { 2: "compare", 5: "found", 3: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 2 }, { name: "last", index: 4 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 1: "compare", 2: "out" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "3 is smaller → 5 goes in",
            },
          ],
        },
        {
          title: "5 goes to index 4",
          body:
            "`nums1[4] = 5`, then `j = 0` and `last = 3`. The tail of `nums1` now reads `[_, _, _, _, 5, 6]` - two values placed, both larger than anything left.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 5, 6],
              states: { 2: "active", 4: "found", 5: "found", 3: "muted" },
              pointers: [{ name: "i", index: 2 }, { name: "last", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "active", 1: "out", 2: "out" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "j", value: "0" }, { name: "last", value: "3" }] },
          ],
        },
        {
          title: "Compare 3 vs 2",
          body:
            "Tails: `nums1[2] = 3` and `nums2[0] = 2`.\n\n`3 > 2` is true this time - the 3 already in `nums1` is the bigger one.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 0, 5, 6],
              states: { 2: "compare", 4: "found", 5: "found", 3: "muted" },
              pointers: [{ name: "i", index: 2 }, { name: "last", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "compare", 1: "out", 2: "out" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "3 is bigger → stays in nums1",
            },
          ],
        },
        {
          title: "3 is larger → write it at index 3",
          body:
            "The `if` branch copies `nums1[i] = 3` into slot 3 and moves `i` to 1. Slot 3 was a placeholder, so nothing unread was overwritten.\n\n`last` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 3, 5, 6],
              states: { 2: "muted", 3: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "last", index: 2 }],
              connectors: [{ from: 2, to: 3, label: "move", tone: "amber" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "active", 1: "out", 2: "out" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "last", value: "2" }] },
          ],
        },
        {
          title: "Compare 2 vs 2",
          body:
            "Tails: `nums1[1] = 2` and `nums2[0] = 2`.\n\n`2 > 2` is false - the `else` branch takes the value from `nums2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 3, 3, 5, 6],
              states: { 1: "compare", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 1 }, { name: "last", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "compare", 1: "out", 2: "out" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False", verdictText: "tie → else branch" },
          ],
        },
        {
          title: "2 goes to index 2 → nums2 exhausted",
          body:
            "`nums1[2] = 2`, then `j = -1` and `last = 1`. Since `j < 0`, the first `while` ends - every value from `nums2` has been placed.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [1, 2, 2, 3, 5, 6],
              states: { 1: "active", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 1 }, { name: "last", index: 1, tone: "muted" }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [2, 5, 6],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            { kind: "vars", items: [{ name: "j", value: "-1", state: "active" }, { name: "last", value: "1" }] },
          ],
        },
        {
          title: "nums2 is empty → done",
          body:
            "`j < 0`, so the second `while` is skipped too. The remaining prefix `nums1[0..1] = [1, 2]` is already sorted and already in place - that is exactly why we merged from the back.\n\nIf `nums2` still had items, the second `while` would copy them into the front.",
          pseudoLine: 11,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "O(1) extra space",
            text: "Every value is written at most once and read at most once, and the input arrays are the only storage - O(m+n) time, O(1) space.",
          },
          visual: [
            {
              kind: "array",
              label: "nums1 (final)",
              values: [1, 2, 2, 3, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 1 }],
              caption: "prefix [1, 2] was never moved",
            },
            { kind: "answer", label: "nums1", value: "[1, 2, 2, 3, 5, 6]", sub: "O(m+n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
