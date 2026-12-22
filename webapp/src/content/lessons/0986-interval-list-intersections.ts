import type { Lesson } from "../../lib/types";

export const intervalListIntersections: Lesson = {
  question: 986,
  statement:
    "You are given two lists of closed intervals, `firstList` and `secondList`, where each list is pairwise disjoint and sorted in ascending order. Return the intersection of the two interval lists: every interval that lies inside both one interval of `firstList` and one interval of `secondList`, in sorted order.",
  example: {
    input:
      "firstList = [[0,2],[5,10],[13,23],[24,25]], secondList = [[1,5],[8,12],[15,24],[25,26]]",
    output: "[[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]",
    explanation:
      "Each result is the overlap of one interval from each list: max of the starts, min of the ends. Single points like [5,5] count because the intervals are closed.",
  },
  tags: ["Array", "Two Pointers", "Sweep Line"],
  approaches: [
    {
      id: "every-pair",
      name: "Check every pair",
      tagline: "The literal definition: test all m × n pairs and keep every non-empty overlap.",
      time: "O(m·n log(m·n))",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "for each A[i] in firstList:",
        "    for each B[j] in secondList:",
        "        left, right = max(A[i].start, B[j].start), min(A[i].end, B[j].end)",
        "        if left <= right:",
        "            result.append([left, right])",
        "result.sort()",
        "return result",
      ],
      code: `def interval_intersection(A, B):
    result = []
    for a_start, a_end in A:
        for b_start, b_end in B:
            left, right = max(a_start, b_start), min(a_end, b_end)
            if left <= right:
                result.append([left, right])
    result.sort()
    return result`,
      steps: [
        {
          title: "16 pairs to check",
          body:
            "An intersection needs one interval from **each** list, so the literal solution is a double loop: for every `A[i]`, try every `B[j]`.\n\nWith 4 + 4 intervals that is 4 × 4 = 16 pairs. `i` walks `firstList`, `j` walks `secondList`, and `result` starts empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "hash", label: "result", entries: [], emptyHint: "no intersections yet" },
          ],
        },
        {
          title: "Pair [0,2] × [1,5]: compute bounds",
          body:
            "The overlap of two closed intervals is itself an interval: it starts at the **later** start and ends at the **earlier** end.\n\nCompute both numbers before deciding anything: `left = max(0, 1) = 1` and `right = min(2, 5) = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", label: "left = max(starts)", left: "0", op: "max", right: "1", result: "1" },
            { kind: "calc", label: "right = min(ends)", left: "2", op: "min", right: "5", result: "2" },
          ],
        },
        {
          title: "1 ≤ 2 → append [1, 2]",
          body:
            "The bounds form a valid interval only when `left <= right`. Here `1 <= 2`, so `[1, 2]` is a real intersection and it is appended to `result`.\n\nCompare with `[5, 5]` later: a single shared point is still an intersection, because the intervals are closed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "non-empty overlap → append",
            },
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 2]],
              states: { "0,0": "found", "0,1": "found" },
            },
          ],
        },
        {
          title: "Pair [0,2] × [8,12]: compute bounds",
          body:
            "Next `j = 1`. Compute again before comparing: `left = max(0, 8) = 8`, `right = min(2, 12) = 2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", label: "left = max(starts)", left: "0", op: "max", right: "8", result: "8" },
            { kind: "calc", label: "right = min(ends)", left: "2", op: "min", right: "12", result: "2" },
          ],
        },
        {
          title: "8 ≤ 2 is false → skip",
          body:
            "`8 > 2` - the bounds are crossed, so the pair shares no point and nothing is appended.\n\nAll later `B` intervals start even further right, so none of them can overlap `[0, 2]` either.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              left: "8",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "no overlap → nothing appended",
            },
            { kind: "matrix", label: "result", rows: [[1, 2]], states: { "0,0": "muted", "0,1": "muted" } },
          ],
        },
        {
          title: "Jump to pair [5,10] × [8,12]",
          body:
            "Instead of playing out all 16 pairs, look at another interesting one: `i = 1`, `j = 1`. Compute `left = max(5, 8) = 8`, `right = min(10, 12) = 10`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", label: "left = max(starts)", left: "5", op: "max", right: "8", result: "8" },
            { kind: "calc", label: "right = min(ends)", left: "10", op: "min", right: "12", result: "10" },
          ],
        },
        {
          title: "8 ≤ 10 → append [8, 10]",
          body:
            "Valid overlap, appended. `result` now holds `[[1, 2], [8, 10]]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: "≤",
              right: "10",
              result: "True",
              verdict: "match",
              verdictText: "non-empty overlap → append",
            },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 2],
                [8, 10],
              ],
              states: { "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "Pair [13,23] × [8,12]: compute bounds",
          body:
            "`i = 2`, `j = 1`: `left = max(13, 8) = 13`, `right = min(23, 12) = 12`. Compute first.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", label: "left = max(starts)", left: "13", op: "max", right: "8", result: "13" },
            { kind: "calc", label: "right = min(ends)", left: "23", op: "min", right: "12", result: "12" },
          ],
        },
        {
          title: "13 ≤ 12 is false → skip",
          body:
            "Empty again. But `[13, 23]` is not useless: it still overlaps the next interval `[15, 24]`. A brute force simply moves on to the next pair.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "13",
              op: "≤",
              right: "12",
              result: "False",
              verdict: "too-big",
              verdictText: "no overlap → nothing appended",
            },
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
          ],
        },
        {
          title: "All 16 pairs → sort the result",
          body:
            "The loop found six overlaps: `[1,2]`, `[5,5]`, `[8,10]`, `[15,23]`, `[24,24]`, `[25,25]`. The pair order is not guaranteed to be the output order, so the brute force sorts at the end.\n\nThat is O(m·n log(m·n)) - correct, but it throws away the fact that both lists are already sorted.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "result (sorted)",
              rows: [
                [1, 2],
                [5, 5],
                [8, 10],
                [15, 23],
                [24, 24],
                [25, 25],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
                "3,0": "found",
                "3,1": "found",
                "4,0": "found",
                "4,1": "found",
                "5,0": "found",
                "5,1": "found",
              },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]",
              sub: "after sorting all found overlaps",
            },
          ],
        },
      ],
    },
    {
      id: "binary-search-skip",
      name: "Binary-search the next partner",
      tagline: "Precompute B's ends, then jump straight to the first interval that can still overlap each A[i].",
      time: "O(m log n + k)",
      space: "O(n)",
      pseudocode: [
        "ends = [end of every interval in secondList]",
        "result = []",
        "for each A[i] in firstList:",
        "    j = first index with ends[j] >= A[i].start",
        "    while j < len(B) and B[j].start <= A[i].end:",
        "        left, right = max(starts), min(ends)",
        "        result.append([left, right])",
        "        j += 1",
        "return result",
      ],
      code: `import bisect

def interval_intersection(A, B):
    ends = [b_end for _, b_end in B]
    result = []
    for a_start, a_end in A:
        j = bisect.bisect_left(ends, a_start)
        while j < len(B) and B[j][0] <= a_end:
            left, right = max(a_start, B[j][0]), min(a_end, B[j][1])
            result.append([left, right])
            j += 1
    return result`,
      steps: [
        {
          title: "Precompute every end of B",
          body:
            "Scanning `B` from index 0 for every `A[i]` repeats work: any `B` interval that ends before `A[i]` starts can never overlap it.\n\nCollect B's ends once: `ends = [5, 12, 24, 26]`. For a given start, the first possible partner is the first `B` whose end is ≥ that start - a binary search finds it.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
            },
            {
              kind: "array",
              label: "ends",
              values: [5, 12, 24, 26],
              caption: "ends[j] is the end of secondList[j]",
            },
            { kind: "hash", label: "result", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "A[0] starts at 0 → j = 0",
          body:
            "`bisect_left(ends, 0)` returns the first index whose end is ≥ 0. Even the smallest end, 5, qualifies, so `j = 0`: `[0, 2]` is compared with `[1, 5]` first.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [5, 12, 24, 26],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "5", op: "≥", right: "0", result: "True", verdict: "match", verdictText: "ends[0] qualifies → j = 0" },
          ],
        },
        {
          title: "A[0] × B[0]: compute bounds",
          body:
            "Now the ordinary overlap formula on `[0, 2]` and `[1, 5]`: `left = max(0, 1) = 1`, `right = min(2, 5) = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", label: "left = max(starts)", left: "0", op: "max", right: "1", result: "1" },
            { kind: "calc", label: "right = min(ends)", left: "2", op: "min", right: "5", result: "2" },
          ],
        },
        {
          title: "1 ≤ 2 → append [1, 2], then stop",
          body:
            "`[1, 2]` is appended. The while loop continues only while `B[j].start <= A[i].end`: the next start is 8 and `8 > 2`, so it stops.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [[1, 2]],
              states: { "0,0": "found", "0,1": "found" },
            },
            {
              kind: "calc",
              left: "8",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "next B starts too far right → stop",
            },
          ],
        },
        {
          title: "A[1] starts at 5 → j = 0 again",
          body:
            "`bisect_left(ends, 5)` is 0, because `ends[0] = 5` is exactly 5. Touching intervals still intersect at one point, so `B[0]` must be checked.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [5, 12, 24, 26],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "5", op: "≥", right: "5", result: "True", verdict: "match", verdictText: "ends[0] qualifies → j = 0" },
          ],
        },
        {
          title: "A[1] × B[0]: 5 ≤ 5 → append [5, 5]",
          body:
            "`left = max(5, 1) = 5`, `right = min(10, 5) = 5`. The bound is a single point, still appended. `B[1]` starts at 8 ≤ 10, so the loop continues.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "left = max(starts)", left: "5", op: "max", right: "1", result: "5" },
            { kind: "calc", label: "right = min(ends)", left: "10", op: "min", right: "5", result: "5" },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 2],
                [5, 5],
              ],
              states: { "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "A[1] × B[1]: 8 ≤ 10 → append [8, 10]",
          body:
            "`left = max(5, 8) = 8`, `right = min(10, 12) = 10`. Appended. `B[2]` starts at 15 > 10, so the while loop stops and A[1] is finished.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "left = max(starts)", left: "5", op: "max", right: "8", result: "8" },
            { kind: "calc", label: "right = min(ends)", left: "10", op: "min", right: "12", result: "10" },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 2],
                [5, 5],
                [8, 10],
              ],
              states: { "2,0": "found", "2,1": "found" },
            },
          ],
        },
        {
          title: "A[2] starts at 13 → the jump pays off",
          body:
            "`bisect_left(ends, 13) = 2`: ends 5 and 12 are both too small, so `B[0]` and `B[1]` are skipped in one step instead of two while-loop checks.\n\nThe first candidate is `[15, 24]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [5, 12, 24, 26],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ends[0]", value: "5 < 13", state: "muted" },
                { name: "ends[1]", value: "12 < 13", state: "muted" },
                { name: "ends[2]", value: "24 ≥ 13", state: "found" },
              ],
            },
          ],
        },
        {
          title: "A[2] × B[2]: 15 ≤ 23 → append [15, 23]",
          body:
            "`left = max(13, 15) = 15`, `right = min(23, 24) = 23`. Appended. `B[3]` starts at 25 > 23, so the loop stops.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "left = max(starts)", left: "13", op: "max", right: "15", result: "15" },
            { kind: "calc", label: "right = min(ends)", left: "23", op: "min", right: "24", result: "23" },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 2],
                [5, 5],
                [8, 10],
                [15, 23],
              ],
              states: { "3,0": "found", "3,1": "found" },
            },
          ],
        },
        {
          title: "A[3] starts at 24 → j = 2",
          body:
            "`bisect_left(ends, 24) = 2`, because `ends[2] = 24` is exactly 24. `B[2]` is checked first, and `B[3]` may follow.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "ends",
              values: [5, 12, 24, 26],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "24", op: "≥", right: "24", result: "True", verdict: "match", verdictText: "ends[2] qualifies → j = 2" },
          ],
        },
        {
          title: "A[3] × B[2]: 24 ≤ 25 → append [24, 24]",
          body:
            "`left = max(24, 15) = 24`, `right = min(25, 24) = 24`. Appended. `B[3]` starts at 25 ≤ 25, so one more check is allowed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "left = max(starts)", left: "24", op: "max", right: "15", result: "24" },
            { kind: "calc", label: "right = min(ends)", left: "25", op: "min", right: "24", result: "24" },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 2],
                [5, 5],
                [8, 10],
                [15, 23],
                [24, 24],
              ],
              states: { "4,0": "found", "4,1": "found" },
            },
          ],
        },
        {
          title: "A[3] × B[3]: 25 ≤ 25 → append [25, 25]",
          body:
            "`left = max(24, 25) = 25`, `right = min(25, 26) = 25`. Appended, then `j = 4` runs off the end of `B` and everything stops.\n\nEach `A[i]` costs one binary search plus the overlaps it actually produces - O(m log n + k).",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "left = max(starts)", left: "24", op: "max", right: "25", result: "25" },
            { kind: "calc", label: "right = min(ends)", left: "25", op: "min", right: "26", result: "25" },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 2],
                [5, 5],
                [8, 10],
                [15, 23],
                [24, 24],
                [25, 25],
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]",
              sub: "O(m log n + k) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "One pointer per list: emit the overlap, then retire whichever interval ends first.",
      time: "O(m + n)",
      space: "O(1) extra",
      pseudocode: [
        "result = []",
        "i, j = 0, 0",
        "while i < len(A) and j < len(B):",
        "    left, right = max(A[i].start, B[j].start), min(A[i].end, B[j].end)",
        "    if left <= right: result.append([left, right])",
        "    if A[i].end < B[j].end: i += 1",
        "    else: j += 1",
        "return result",
      ],
      code: `def interval_intersection(A, B):
    result = []
    i = j = 0
    while i < len(A) and j < len(B):
        left, right = max(A[i][0], B[j][0]), min(A[i][1], B[j][1])
        if left <= right:
            result.append([left, right])
        if A[i][1] < B[j][1]:
            i += 1
        else:
            j += 1
    return result`,
      steps: [
        {
          title: "One pointer per list",
          body:
            "Both lists are sorted and internally disjoint. So an interval from `A` only needs to meet the `B` interval under `j` - and whichever interval ends first can never overlap anything later, so it is retired immediately.\n\nStart with `i = 0`, `j = 0`, `result = []`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "hash", label: "result", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "Overlap of [0,2] and [1,5]",
          body:
            "One pair at a time now. Compute the bounds: `left = max(0, 1) = 1`, `right = min(2, 5) = 2`.\n\nNothing is decided yet - just the arithmetic.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "left = max(starts)", left: "0", op: "max", right: "1", result: "1" },
            { kind: "calc", label: "right = min(ends)", left: "2", op: "min", right: "5", result: "2" },
          ],
        },
        {
          title: "1 ≤ 2 → append [1, 2], retire A[0]",
          body:
            "Overlap confirmed, so `[1, 2]` joins the result. Which pointer moves? The interval that ends first cannot overlap anything else: `A[0]` ends at 2, `B[0]` ends at 5, and `2 < 5` - so `i` advances.\n\n`j` stays on `[1, 5]`, which may still overlap `[5, 10]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True", verdict: "match", verdictText: "A[0] ends first → i = 1" },
            { kind: "matrix", label: "result", rows: [[1, 2]], states: { "0,0": "found", "0,1": "found" } },
          ],
        },
        {
          title: "Overlap of [5,10] and [1,5]",
          body: "Compute again: `left = max(5, 1) = 5`, `right = min(10, 5) = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "left = max(starts)", left: "5", op: "max", right: "1", result: "5" },
            { kind: "calc", label: "right = min(ends)", left: "10", op: "min", right: "5", result: "5" },
          ],
        },
        {
          title: "5 ≤ 5 → append [5, 5], retire B[0]",
          body:
            "A single shared point still counts, so `[5, 5]` is appended. Ends: `10` vs `5` - `B[0]` ends first, so `j` advances to 1.\n\n`A[1]` stays: `[5, 10]` may still overlap `[8, 12]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "10", op: ">", right: "5", result: "True", verdict: "match", verdictText: "B[0] ends first → j = 1" },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 2],
                [5, 5],
              ],
              states: { "1,0": "found", "1,1": "found" },
            },
          ],
        },
        {
          title: "Overlap of [5,10] and [8,12]",
          body: "`left = max(5, 8) = 8`, `right = min(10, 12) = 10`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "left = max(starts)", left: "5", op: "max", right: "8", result: "8" },
            { kind: "calc", label: "right = min(ends)", left: "10", op: "min", right: "12", result: "10" },
          ],
        },
        {
          title: "8 ≤ 10 → append [8, 10], retire A[1]",
          body: "Appended. Ends: `10 < 12`, so `A[1]` is retired and `i` moves to 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "10", op: "<", right: "12", result: "True", verdict: "match", verdictText: "A[1] ends first → i = 2" },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 2],
                [5, 5],
                [8, 10],
              ],
              states: { "2,0": "found", "2,1": "found" },
            },
          ],
        },
        {
          title: "Overlap of [13,23] and [8,12]",
          body: "`left = max(13, 8) = 13`, `right = min(23, 12) = 12`. Compute first.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "left = max(starts)", left: "13", op: "max", right: "8", result: "13" },
            { kind: "calc", label: "right = min(ends)", left: "23", op: "min", right: "12", result: "12" },
          ],
        },
        {
          title: "13 > 12 → nothing, retire B[1]",
          body:
            "Crossed bounds - this pair is empty, so nothing is appended. Ends: `23 > 12`, so `B[1]` is retired and `j` moves to 2.\n\nNo other `B` interval before index 1 needed checking either.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "13",
              op: "≤",
              right: "12",
              result: "False",
              verdict: "too-big",
              verdictText: "empty overlap → nothing appended",
            },
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 1: "out", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "Repeat to the end",
          body:
            "The remaining rounds: `[13,23] × [15,24] → [15, 23]` (retire A[2]), `[24,25] × [15,24] → [24, 24]` (retire B[2]), `[24,25] × [25,26] → [25, 25]` (retire A[3]), then `i` runs off the end.\n\nEach interval is visited at most once per list: O(m + n), and the output order is already correct.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "firstList",
              values: ["[0, 2]", "[5, 10]", "[13, 23]", "[24, 25]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "secondList",
              values: ["[1, 5]", "[8, 12]", "[15, 24]", "[25, 26]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "matrix",
              label: "result",
              rows: [
                [1, 2],
                [5, 5],
                [8, 10],
                [15, 23],
                [24, 24],
                [25, 25],
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]",
              sub: "O(m + n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
