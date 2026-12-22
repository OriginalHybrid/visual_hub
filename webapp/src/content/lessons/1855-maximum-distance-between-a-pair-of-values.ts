import type { Lesson } from "../../lib/types";

export const maximumDistanceBetweenAPairOfValues: Lesson = {
  question: 1855,
  statement:
    "You are given two integer arrays `nums1` and `nums2`, both sorted in non-increasing order. A pair of indices `(i, j)` with `i <= j` is valid when `nums1[i] <= nums2[j]`. Return the maximum value of `j - i` over all valid pairs, or `0` if no valid pair exists.",
  example: {
    input: "nums1 = [55,30,5,4,2], nums2 = [100,20,10,10,5]",
    output: "2",
    explanation:
      "The valid pairs are (0,0), (2,2), (2,3), (2,4), (3,3), (3,4), (4,4); the largest distance is 4 - 2 = 2 for (2,4), since 5 <= 5.",
  },
  tags: ["Array", "Two Pointers", "Binary Search"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Check every (i, j) pair and keep the largest distance.",
      time: "O(n · m)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..len(nums1)-1:",
        "    for j in i..len(nums2)-1:",
        "        if nums1[i] <= nums2[j]:",
        "            best = max(best, j - i)",
        "return best",
      ],
      code: `def max_distance(nums1, nums2):
    best = 0
    for i in range(len(nums1)):
        for j in range(i, len(nums2)):
            if nums1[i] <= nums2[j]:
                best = max(best, j - i)
    return best`,
      steps: [
        {
          title: "Fifteen pairs to check",
          body:
            "A pair is valid when `i <= j` and `nums1[i] <= nums2[j]`, and its distance is `j - i`. The literal solution pins `i`, then lets `j` run from `i` to the end of `nums2`.\n\nWith 5 elements in each array there are 5 + 4 + 3 + 2 + 1 = **15** pairs, and `best` keeps the largest distance seen.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "pairs", value: "15" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 0: 55 vs 100",
          body:
            "Compare the cells under the pointers: `55 <= 100` is true, so the pair is valid. Its distance is `0 - 0 = 0`, so `best = max(0, 0) = 0`.\n\nThen `j` advances to 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "55",
              op: "≤",
              right: "100",
              result: "True",
              verdictText: "valid pair · distance 0",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 0, j = 1: 55 vs 20",
          body:
            "`55 <= 20` is false. Because `nums2` is non-increasing, every later `j` holds an even smaller value - none of them can reach 55.\n\nSo the row for `i = 0` is finished and `i` moves to 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 1: "compare", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "55", op: "≤", right: "20", result: "False", verdictText: "and every later j is smaller" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 30 vs 100, then 10",
          body:
            "`j` restarts at `i = 1`. `30 <= 100` is true, so `best = max(0, 1 - 1) = 0`. Next `30 <= 10` is false and the rest of the row is again hopeless.\n\n`i` moves to 2 without improving `best`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 1: "visited", 2: "compare", 3: "muted", 4: "muted" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "30", op: "≤", right: "100", result: "True", verdictText: "distance 0 · best stays 0" },
            { kind: "calc", left: "30", op: "≤", right: "10", result: "False", verdictText: "row over" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 2: the distance finally grows",
          body:
            "`nums1[2] = 5` is small enough to pair with several right indices. `j = 2` gives distance 0, `j = 3` gives 1, and `j = 4` gives 2 - `best` climbs 0 → 1 → 2.\n\nEvery one of those pairs satisfies `5 <= nums2[j]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 2: "visited", 3: "visited", 4: "found" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
              window: { from: 2, to: 4 },
            },
            {
              kind: "calc",
              left: "5",
              op: "≤",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "distance 4 - 2 = 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 3, 4: nothing longer",
          body:
            "For `i = 3` only `j = 3` and `j = 4` are valid - distances 0 and 1. For `i = 4`, just `j = 4` - distance 0.\n\nNone beats 2, so the loops end and `best = 2` is returned.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              states: { 3: "active", 4: "muted" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 4: "compare" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "≤", right: "5", result: "True", verdictText: "distance 1 < best 2" },
            { kind: "answer", label: "return", value: "2", sub: "brute force · O(n · m) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search",
      tagline: "For each i, binary search the rightmost j that is still big enough.",
      time: "O(n log m)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..len(nums1)-1:",
        "    lo, hi = i, len(nums2) - 1",
        "    while lo <= hi:",
        "        mid = (lo + hi) // 2",
        "        if nums2[mid] >= nums1[i]:",
        "            best = max(best, mid - i)",
        "            lo = mid + 1          # valid → try further right",
        "        else:",
        "            hi = mid - 1",
        "return best",
      ],
      code: `def max_distance(nums1, nums2):
    best = 0
    for i in range(len(nums1)):
        lo, hi = i, len(nums2) - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            if nums2[mid] >= nums1[i]:
                best = max(best, mid - i)
                lo = mid + 1
            else:
                hi = mid - 1
    return best`,
      steps: [
        {
          title: "The valid j's form a prefix",
          body:
            "For a fixed `i`, once `nums2[j]` drops below `nums1[i]` at some `j`, every later index is even smaller - so the valid right indices are exactly a prefix `[i .. J]`.\n\nThe best pair for this `i` uses the rightmost valid `j`, so binary search for that boundary: `O(log m)` probes instead of `m`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "J", index: 1, tone: "mint" }],
              caption: "green = still >= nums1[i] · muted = too small",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 0: mid = 2 is too small",
          body:
            "`lo = 0`, `hi = 4` → `mid = 2`. We need `nums2[2] >= 55`: `10 >= 55` is false.\n\nThe boundary lies left of 2, so `hi = mid - 1 = 1`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 2: "compare" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 4, tone: "muted" },
                { name: "mid", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "10", op: "≥", right: "55", result: "False", verdictText: "too small → hi = 1" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 0: 100 works, 20 does not",
          body:
            "`mid = 0`: `100 >= 55` is true → `best = max(0, 0) = 0` and `lo = 1` to look further right.\n\n`mid = 1`: `20 >= 55` is false → `hi = 0`. The window is empty; for `i = 0` the best distance is 0.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 0: "found", 1: "compare", 2: "muted" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 1, tone: "muted" },
                { name: "mid", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "100", op: "≥", right: "55", result: "True", verdictText: "valid → best = 0, lo = 1" },
            { kind: "calc", left: "20", op: "≥", right: "55", result: "False", verdictText: "hi = 0 → done" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 2: 10 is big enough",
          body:
            "`i = 2` needs `nums2[j] >= 5`. `lo = 2`, `hi = 4`, `mid = 3`: `10 >= 5` is true, so distance `3 - 2 = 1` is valid: `best = 1`, and `lo = 4` tries even further right.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 3: "compare" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 4, tone: "muted" },
                { name: "mid", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "10", op: "≥", right: "5", result: "True", verdictText: "valid → best = 1, lo = 4" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 2: mid = 4 improves again",
          body:
            "`mid = 4`: `5 >= 5` is true → `best = max(1, 4 - 2) = 2`, and `lo = 5` empties the window.\n\nThis is the widest pair for `i = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 4: "found" },
              pointers: [
                { name: "lo", index: 4 },
                { name: "hi", index: 4, tone: "muted" },
                { name: "mid", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: "≥", right: "5", result: "True", verdict: "match", verdictText: "best = 2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 3, 4 add nothing",
          body:
            "For `i = 3` the rightmost valid `j` is 4 → distance 1; for `i = 4` it is 4 → distance 0. Both are below 2.\n\nReturn `best = 2`. Each `i` costs at most `log m` probes: O(n log m) time, O(1) space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "binary search · O(n log m) time · O(1) space" }],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Both arrays are sorted - move the pointer that cannot produce a longer pair.",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: [
        "best = i = j = 0",
        "while i < len(nums1) and j < len(nums2):",
        "    if nums1[i] > nums2[j]:",
        "        i += 1              # nums1[i] is too big for any later j",
        "    else:",
        "        best = max(best, j - i)",
        "        j += 1              # valid pair - try to widen it",
        "return best",
      ],
      code: `def max_distance(nums1, nums2):
    best = i = j = 0
    while i < len(nums1) and j < len(nums2):
        if nums1[i] > nums2[j]:
            i += 1
        else:
            best = max(best, j - i)
            j += 1
    return best`,
      steps: [
        {
          title: "Two pointers, both moving right",
          body:
            "`i` walks `nums1`, `j` walks `nums2`, and neither ever moves left. At each step exactly one pair is examined.\n\nIf `nums1[i] <= nums2[j]` the pair is valid: record `j - i`, then push `j` right to try for a longer distance. Otherwise `nums1[i]` is too big for this `j` and every later one, so move `i` right instead.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "55 ≤ 100 → record and widen",
          body:
            "`(0, 0)` is the first pair: `55 <= 100` is true. Record `best = max(0, 0 - 0) = 0`, then advance `j` to 1.\n\nKeeping `i` fixed is the point - a larger `j` means a larger distance.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "55", op: "≤", right: "100", result: "True", verdictText: "distance 0 · j → 1" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "55 > 20 → move i",
          body:
            "`55 <= 20` is false. `nums2` only shrinks from here, so no `j >= 1` can pair with 55. Move `i` to 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 1: "compare", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "55", op: ">", right: "20", result: "True", verdictText: "move i" },
          ],
        },
        {
          title: "30 > 20 → move i again",
          body:
            "`nums1[1] = 30` is still larger than `nums2[1] = 20`, so `i` advances to 2. `j` stays put - it never needs to rewind.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "30", op: ">", right: "20", result: "True", verdictText: "move i" },
          ],
        },
        {
          title: "5 ≤ 20 → record, j moves",
          body:
            "Now the values pass: `5 <= 20`. Record `best = max(0, 1 - 2) = 0` - here `j - i` is negative, and a pair with `i > j` is invalid anyway, so `max` ignores it - then advance `j` to 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 1: "visited" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "≤", right: "20", result: "True", verdictText: "j - i = -1 · best stays 0" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "j = 2, 3: best climbs to 1",
          body:
            "`5 <= 10` is true at `j = 2`: `best = max(0, 0) = 0`, `j` → 3. It is true again at `j = 3`: `best = max(0, 1) = 1`, `j` → 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 2: "visited", 3: "compare" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "≤", right: "10", result: "True", verdictText: "j = 2 · distance 0" },
            { kind: "calc", left: "5", op: "≤", right: "10", result: "True", verdictText: "j = 3 · best = 1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "5 ≤ 5 → best = 2, j runs out",
          body:
            "`j = 4`: `5 <= 5` is true → `best = max(1, 4 - 2) = 2`, and `j` becomes 5 - the end of `nums2`, so the loop stops.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 4: "found" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", left: "5", op: "≤", right: "5", result: "True", verdict: "match", verdictText: "distance 4 - 2 = 2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Each pointer only moves forward, so there are at most `n + m` iterations: O(n + m) time and O(1) space - the optimal approach.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums1",
              values: [55, 30, 5, 4, 2],
              states: { 2: "found" },
            },
            {
              kind: "array",
              label: "nums2",
              values: [100, 20, 10, 10, 5],
              states: { 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "two pointers · O(n + m) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
