import type { Lesson } from "../../lib/types";

export const insertInterval: Lesson = {
  question: 57,
  statement:
    "You are given `intervals`, a list of non-overlapping intervals sorted by start, and a `newInterval`. Insert the new interval so the list is still sorted and non-overlapping - merging it with every interval it touches - and return the result. You do not need to modify `intervals` in place.",
  example: {
    input: "intervals = [[1,3],[6,9]], newInterval = [2,5]",
    output: "[[1,5],[6,9]]",
    explanation: "[2,5] overlaps [1,3], so the two merge into [1,5]. [6,9] starts after 5, so it stays.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "append-and-merge",
      name: "Append, then merge",
      tagline: "Drop the new interval into the list, sort, and run the merge sweep you already know.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "merged = sorted(intervals + [new_interval])",
        "result = []",
        "for start, end in merged:",
        "    if result and start <= result[-1][1]:",
        "        result[-1][1] = max(result[-1][1], end)",
        "    else:",
        "        result.append([start, end])",
        "return result",
      ],
      code: `def insert(intervals, new_interval):
    merged = sorted(intervals + [new_interval])
    result = []
    for start, end in merged:
        if result and start <= result[-1][1]:
            result[-1][1] = max(result[-1][1], end)
        else:
            result.append([start, end])
    return result`,
      steps: [
        {
          title: "Drop [2,5] into the list",
          body:
            "The most literal idea: an insertion is just a normal interval added to the pile. Put it at the end of the list first.\n\nNothing is sorted or merged yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "intervals + [newInterval]",
              values: ["[1, 3]", "[6, 9]", "[2, 5]"],
              states: { 2: "active" },
            },
            { kind: "vars", items: [{ name: "newInterval", value: "[2, 5]" }] },
          ],
        },
        {
          title: "Sort by start",
          body:
            "After sorting, [2,5] sits between [1,3] and [6,9]. That is exactly what the merge sweep needs: any interval that can overlap a block comes right after it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: ["[1, 3]", "[2, 5]", "[6, 9]"],
              states: { 1: "active" },
              caption: "sorted by start (then end)",
            },
          ],
        },
        {
          title: "First block: append [1,3]",
          body:
            "`result` is empty, so `result and ...` is false and the else branch runs: append [1,3] as the first block.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: ["[1, 3]", "[2, 5]", "[6, 9]"],
              states: { 0: "visited" },
            },
            { kind: "array", label: "result", values: ["[1, 3]"] },
          ],
        },
        {
          title: "Is 2 ≤ 3?",
          body:
            "Next interval [2,5] against the last block [1,3]. They overlap if the new start is inside the block. Compute it before deciding.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: ["[1, 3]", "[2, 5]", "[6, 9]"],
              states: { 0: "found", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "2 ≤ 3?", tone: "amber" }],
            },
            { kind: "array", label: "result", values: ["[1, 3]"], states: { 0: "found" } },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "starts inside the last block",
            },
          ],
        },
        {
          title: "Extend: [1,3] ∪ [2,5] = [1,5]",
          body:
            "True → merge instead of appending. The block's end becomes max(3, 5) = 5 and its start stays 1, because 2 is already inside.\n\n`result` now holds [[1,5]].",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: ["[1, 3]", "[2, 5]", "[6, 9]"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "array", label: "result", values: ["[1, 5]"], states: { 0: "found" } },
            {
              kind: "calc",
              label: "merged block",
              left: "[1, 3]",
              op: "∪",
              right: "[2, 5]",
              result: "[1, 5]",
              verdict: "match",
            },
          ],
        },
        {
          title: "[6,9]: is 6 ≤ 5?",
          body:
            "Next interval [6,9] against the extended block [1,5]. Compute 6 ≤ 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: ["[1, 3]", "[2, 5]", "[6, 9]"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            { kind: "array", label: "result", values: ["[1, 5]"] },
            {
              kind: "calc",
              left: "6",
              op: "≤",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "6 > 5 → no overlap",
            },
          ],
        },
        {
          title: "Append [6,9]",
          body:
            "False → the interval starts after the block ends, so it becomes a new block. `result` becomes [[1,5],[6,9]].",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: ["[1, 3]", "[2, 5]", "[6, 9]"],
              states: { 2: "found" },
            },
            {
              kind: "array",
              label: "result",
              values: ["[1, 5]", "[6, 9]"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "Return [[1,5],[6,9]]",
          body:
            "Correct, but it re-sorts the whole list even though the input was already sorted - O(n log n) where O(n) is possible.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[1,5],[6,9]]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "three-phase-scan",
      name: "Three-phase linear scan",
      tagline: "The input is already sorted: copy what ends before the new interval, absorb what it overlaps, copy the rest.",
      time: "O(n)",
      space: "O(n) output · O(1) extra",
      pseudocode: [
        "result = []",
        "i = 0",
        "while i < n and new[0] > intervals[i][1]:",
        "    result.append(intervals[i]); i += 1",
        "while i < n and new[1] >= intervals[i][0]:",
        "    new = [min(new[0], intervals[i][0]), max(new[1], intervals[i][1])]",
        "    i += 1",
        "result.append(new)",
        "result.extend(intervals[i:])",
        "return result",
      ],
      code: `def insert(intervals, new_interval):
    result = []
    i = 0
    while i < len(intervals) and new_interval[0] > intervals[i][1]:
        result.append(intervals[i])
        i += 1
    while i < len(intervals) and new_interval[1] >= intervals[i][0]:
        new_interval = [min(new_interval[0], intervals[i][0]),
                        max(new_interval[1], intervals[i][1])]
        i += 1
    result.append(new_interval)
    result.extend(intervals[i:])
    return result`,
      steps: [
        {
          title: "Set up the scan",
          body:
            "`i` walks the sorted input from left to right and `result` collects the output. `newInterval` is the interval being placed.\n\nNothing is copied yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 3]", "[6, 9]"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[]" },
                { name: "newInterval", value: "[2, 5]" },
              ],
            },
          ],
        },
        {
          title: "Phase 1: is 2 > 3?",
          body:
            "Phase 1 copies intervals that end before the new interval starts. Compute newInterval[0] > intervals[0][1].\n\n2 > 3 is false: [1,3] reaches into [2,5], so it must NOT be copied - phase 1 stops right here.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 3]", "[6, 9]"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "2 ≤ 3 → [1,3] overlaps the new interval",
            },
          ],
        },
        {
          title: "Phase 2: is 5 ≥ 1?",
          body:
            "Phase 2 absorbs every interval that overlaps the new one. Compute newInterval[1] >= intervals[0][0].\n\n5 ≥ 1 is true, so [1,3] must be merged into the new interval.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 3]", "[6, 9]"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "5",
              op: "≥",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "overlap → absorb [1,3]",
            },
          ],
        },
        {
          title: "Absorb: newInterval = [1, 5]",
          body:
            "The merged interval spans both: start = min(2, 1) = 1, end = max(5, 3) = 5.\n\nThen `i` advances to 1 (line 10) and the while loop checks the next interval.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 3]", "[6, 9]"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "absorb",
              left: "[2, 5]",
              op: "∪",
              right: "[1, 3]",
              result: "[1, 5]",
              verdict: "match",
            },
            {
              kind: "vars",
              items: [
                { name: "newInterval", value: "[1, 5]", state: "new" },
                { name: "i", value: "0 → 1" },
              ],
            },
          ],
        },
        {
          title: "Next: is 5 ≥ 6?",
          body:
            "With i = 1 the check reads intervals[1] = [6,9]. Compute 5 ≥ 6.\n\nFalse: [6,9] starts after the merged interval ends, so absorption stops.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 3]", "[6, 9]"],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "newInterval", value: "[1, 5]" }] },
            {
              kind: "calc",
              left: "5",
              op: "≥",
              right: "6",
              result: "False",
              verdict: "too-big",
              verdictText: "5 < 6 → no overlap",
            },
          ],
        },
        {
          title: "Append the merged interval",
          body:
            "Everything the new interval touched has been absorbed into [1,5], so append it to `result`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 3]", "[6, 9]"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "result", values: ["[1, 5]"], states: { 0: "found" } },
          ],
        },
        {
          title: "Copy the untouched tail",
          body:
            "intervals[i:] is everything from i = 1 on, which never overlapped. Extend `result` with it.\n\nThe output is complete.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[1, 5]", "[6, 9]"],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "copied tail", value: "[[6, 9]]" }] },
          ],
        },
        {
          title: "Return [[1,5],[6,9]]",
          body:
            "One pass over the input, each interval handled exactly once - O(n).",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[1,5],[6,9]]",
              sub: "O(n) time · O(n) output",
            },
          ],
        },
      ],
    },
    {
      id: "binary-search-splice",
      name: "Binary search + splice",
      tagline: "Bisect to the insertion point, back up one if needed, absorb only the intervals the new one touches, splice.",
      time: "O(log n + k)",
      space: "O(n)",
      pseudocode: [
        "starts = [iv[0] for iv in intervals]     # already sorted",
        "i = bisect_left(starts, new[0])",
        "if i > 0 and intervals[i-1][1] >= new[0]:",
        "    i -= 1",
        "merged = new",
        "j = i",
        "while j < n and intervals[j][0] <= merged[1]:",
        "    merged = [min(merged[0], intervals[j][0]), max(merged[1], intervals[j][1])]",
        "    j += 1",
        "return intervals[:i] + [merged] + intervals[j:]",
      ],
      code: `from bisect import bisect_left
def insert(intervals, new_interval):
    starts = [iv[0] for iv in intervals]
    i = bisect_left(starts, new_interval[0])
    if i > 0 and intervals[i - 1][1] >= new_interval[0]:
        i -= 1
    merged = new_interval
    j = i
    while j < len(intervals) and intervals[j][0] <= merged[1]:
        merged = [min(merged[0], intervals[j][0]),
                  max(merged[1], intervals[j][1])]
        j += 1
    return intervals[:i] + [merged] + intervals[j:]`,
      steps: [
        {
          title: "Only the starts matter for locating",
          body:
            "Because `intervals` is sorted, the list of starts is sorted too - binary search can run on it directly.\n\n`starts = [1, 6]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [1, 6],
              caption: "intervals sorted by start → starts sorted",
            },
            { kind: "array", label: "intervals", values: ["[1, 3]", "[6, 9]"] },
          ],
        },
        {
          title: "Bisect for 2 → i = 1",
          body:
            "`bisect_left` returns the first index whose start is ≥ 2. Compute the boundary facts.\n\nstarts[0] = 1 < 2, and starts[1] = 6 ≥ 2 - so 2 belongs before index 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [1, 6],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "starts[0] is too small",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "too-small",
              verdictText: "skip index 0",
            },
            {
              kind: "calc",
              label: "starts[1] is the first ≥ 2",
              left: "6",
              op: "≥",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "bisect_left → i = 1",
            },
          ],
        },
        {
          title: "Back up if [1,3] reaches 2",
          body:
            "The interval just before position 1 is [1,3]. If its end is ≥ the new start, it overlaps and the merge region must begin one index earlier. Compute 3 ≥ 2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 3]", "[6, 9]"],
              states: { 0: "compare" },
              pointers: [
                { name: "i-1", index: 0 },
                { name: "i", index: 1, tone: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "overlap → move i back to 0",
            },
          ],
        },
        {
          title: "Seed merged = [2,5] at j = 0",
          body:
            "The `if` fired, so i -= 1 puts `i` at 0. `merged` starts as the new interval and `j` starts at `i`.\n\nNow absorb every interval whose start is ≤ merged's end.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 3]", "[6, 9]"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0", state: "new" },
                { name: "merged", value: "[2, 5]" },
                { name: "j", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Does [1,3] start before 5?",
          body:
            "Compute intervals[j][0] <= merged[1] → 1 ≤ 5.\n\nTrue: [1,3] touches the merged interval and must be absorbed.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 3]", "[6, 9]"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "merged", value: "[2, 5]" }] },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "overlap → absorb",
            },
          ],
        },
        {
          title: "Absorb: merged = [1, 5]",
          body:
            "Take the union: start = min(2, 1) = 1, end = max(5, 3) = 5. Then `j` advances to 1.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 3]", "[6, 9]"],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              label: "absorb",
              left: "[2, 5]",
              op: "∪",
              right: "[1, 3]",
              result: "[1, 5]",
              verdict: "match",
            },
            {
              kind: "vars",
              items: [
                { name: "merged", value: "[1, 5]", state: "new" },
                { name: "j", value: "0 → 1" },
              ],
            },
          ],
        },
        {
          title: "Next: is 6 ≤ 5?",
          body:
            "Now j = 1, intervals[1] = [6,9]. Compute 6 ≤ 5.\n\nFalse - the remaining intervals start after the merged block ends.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[1, 3]", "[6, 9]"],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "calc",
              left: "6",
              op: "≤",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "6 > 5 → stop merging",
            },
          ],
        },
        {
          title: "Splice: before + merged + after",
          body:
            "intervals[:0] is empty, merged is [1,5], and intervals[1:] is [[6,9]]. Concatenate the three pieces.\n\nOnly the intervals around the insertion point were touched - the rest is copied as-is.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["[1, 5]", "[6, 9]"],
              states: { 0: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,5],[6,9]]",
              sub: "O(log n) to locate + O(k) merges",
            },
          ],
        },
      ],
    },
  ],
};
