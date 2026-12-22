import type { Lesson } from "../../lib/types";

export const mergeIntervals: Lesson = {
  question: 56,
  statement:
    "Given an array of intervals where `intervals[i] = [start_i, end_i]`, merge every pair that overlaps and return the non-overlapping intervals that cover all of them. Two intervals overlap when they share at least one point - touching counts, so `[1,4]` and `[4,5]` merge into `[1,5]`.",
  example: {
    input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
    output: "[[1,6],[8,10],[15,18]]",
    explanation: "[1,3] and [2,6] overlap, so they merge into [1,6]. The other two intervals share no point with anything.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "merge-pairs-until-stable",
      name: "Merge pairs until stable",
      tagline: "Compare every pair, merge the first overlap you find, and repeat until a full pass changes nothing.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "result = copy of intervals",
        "changed = True",
        "while changed:",
        "    changed = False",
        "    for every pair i < j in result:",
        "        if a[0] <= b[1] and b[0] <= a[1]:",
        "            a = [min(a[0], b[0]), max(a[1], b[1])]",
        "            remove b; changed = True; restart the scan",
        "result.sort()",
        "return result",
      ],
      code: `def merge(intervals):
    result = [list(iv) for iv in intervals]
    changed = True
    while changed:
        changed = False
        for i in range(len(result)):
            for j in range(i + 1, len(result)):
                a, b = result[i], result[j]
                if a[0] <= b[1] and b[0] <= a[1]:
                    a[0] = min(a[0], b[0])
                    a[1] = max(a[1], b[1])
                    result.pop(j)
                    changed = True
                    break
            if changed:
                break
    result.sort()
    return result`,
      steps: [
        {
          title: "Copy the intervals",
          body:
            "`result` is a working copy, so merging never damages the input. With 4 intervals the nested loops can compare C(4,2) = 6 pairs, and `changed` decides whether another full pass is needed.\n\nNothing has merged yet, so the whole list is still untouched.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 3 },
                { start: 2, end: 6 },
                { start: 8, end: 10 },
                { start: 15, end: 18 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "changed", value: "True" },
                { name: "pairs", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Compare [1,3] and [2,6]",
          body:
            "First pair: `a = [1,3]`, `b = [2,6]`. They overlap when each one starts before the other ends. Compute both inequalities before deciding anything.\n\nBoth are true, so this pair overlaps.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 3, state: "active" },
                { start: 2, end: 6, state: "compare" },
                { start: 8, end: 10 },
                { start: 15, end: 18 },
              ],
              markers: [2, 3],
            },
            {
              kind: "calc",
              label: "a[0] ≤ b[1]",
              left: "1",
              op: "≤",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "a starts before b ends",
            },
            {
              kind: "calc",
              label: "b[0] ≤ a[1]",
              left: "2",
              op: "≤",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "b starts before a ends → overlap",
            },
          ],
        },
        {
          title: "Merge into [1, 6]",
          body:
            "The merged interval must cover both: start = min(1, 2) = 1, end = max(3, 6) = 6. Line 10 writes the start and line 11 the end.\n\n`a` is now `[1, 6]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 3, state: "found" },
                { start: 2, end: 6, state: "out" },
                { start: 8, end: 10, state: "out" },
                { start: 15, end: 18, state: "out" },
              ],
              markers: [3, 6],
            },
            {
              kind: "calc",
              label: "merged",
              left: "[1, 3]",
              op: "∪",
              right: "[2, 6]",
              result: "[1, 6]",
              verdict: "match",
              verdictText: "min start 1 · max end 6",
            },
            {
              kind: "vars",
              items: [
                { name: "a[0]", value: "min(1, 2) = 1", state: "new" },
                { name: "a[1]", value: "max(3, 6) = 6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Remove [2,6] and restart",
          body:
            "`b` is popped from the list and `changed` becomes True, so both loops break and a fresh pass begins from the first pair.\n\nThe list shrinks to 3 intervals.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 6, state: "found" },
                { start: 8, end: 10 },
                { start: 15, end: 18 },
              ],
              caption: "[2, 6] was absorbed into [1, 6] and removed",
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "[2, 6]" },
                { name: "changed", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pass 2: [1,6] vs [8,10]",
          body:
            "The scan restarts. Compute the overlap test for the new first pair: 1 ≤ 10 is true, but 8 ≤ 6 is not.\n\nOne failed inequality is enough - no overlap.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 6, state: "active" },
                { start: 8, end: 10, state: "compare" },
                { start: 15, end: 18 },
              ],
              markers: [6, 8],
            },
            {
              kind: "calc",
              label: "a[0] ≤ b[1]",
              left: "1",
              op: "≤",
              right: "10",
              result: "True",
            },
            {
              kind: "calc",
              label: "b[0] ≤ a[1]",
              left: "8",
              op: "≤",
              right: "6",
              result: "False",
              verdict: "too-big",
              verdictText: "8 > 6 → no overlap",
            },
          ],
        },
        {
          title: "Next pair: [8,10] vs [15,18]",
          body:
            "`j` advances; the pair [1,6] vs [15,18] was also tested and skipped. Now: 8 ≤ 18 is true, 15 ≤ 10 is false.\n\nStill no overlap, and there are no more pairs.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 6 },
                { start: 8, end: 10, state: "active" },
                { start: 15, end: 18, state: "compare" },
              ],
              markers: [10, 15],
            },
            {
              kind: "calc",
              label: "a[0] ≤ b[1]",
              left: "8",
              op: "≤",
              right: "18",
              result: "True",
            },
            {
              kind: "calc",
              label: "b[0] ≤ a[1]",
              left: "15",
              op: "≤",
              right: "10",
              result: "False",
              verdict: "too-big",
              verdictText: "15 > 10 → no overlap",
            },
          ],
        },
        {
          title: "A clean pass → stop",
          body:
            "No pair merged, so `changed` stayed False and the while condition is now false. The loop exits.\n\nEvery overlap has been absorbed, so what is left is final.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 6, state: "found" },
                { start: 8, end: 10, state: "found" },
                { start: 15, end: 18, state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "changed", value: "False" }] },
          ],
        },
        {
          title: "Return the merged list",
          body:
            "Merging can leave the blocks out of order when the input starts unsorted, so line 17 sorts them before returning. The brute force is correct but wasteful: every pass rechecks pairs it already rejected, giving O(n³) in the worst case.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 6, state: "found" },
                { start: 8, end: 10, state: "found" },
                { start: 15, end: 18, state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,6],[8,10],[15,18]]",
              sub: "three disjoint intervals",
            },
          ],
        },
      ],
    },
    {
      id: "sort-and-sweep",
      name: "Sort + sweep",
      tagline: "Sort by start once, then carry the last merged block and extend it whenever the next start is not past its end.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "intervals.sort()                          # by start, then end",
        "result = []",
        "for interval in intervals:",
        "    if result is empty or interval[0] > result[-1][1]:",
        "        result.append(interval)",
        "    else:",
        "        result[-1][1] = max(result[-1][1], interval[1])",
        "return result",
      ],
      code: `def merge(intervals):
    intervals.sort()
    result = []
    for interval in intervals:
        if not result or interval[0] > result[-1][1]:
            result.append(interval)
        else:
            result[-1][1] = max(result[-1][1], interval[1])
    return result`,
      steps: [
        {
          title: "Sort by start",
          body:
            "After sorting, intervals that can overlap are neighbours: a later interval can only overlap the most recent merged block, never an older one.\n\nThis example is already sorted, so the order is unchanged.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "intervals",
              label: "intervals",
              rows: [
                { start: 1, end: 3 },
                { start: 2, end: 6 },
                { start: 8, end: 10 },
                { start: 15, end: 18 },
              ],
              caption: "sorted by start (then end)",
            },
          ],
        },
        {
          title: "First interval → append",
          body:
            "`result` is empty, so `not result` is True and the `or` short-circuits before any comparison. [1,3] becomes the first block.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "intervals",
              label: "intervals",
              rows: [
                { start: 1, end: 3, state: "active" },
                { start: 2, end: 6 },
                { start: 8, end: 10 },
                { start: 15, end: 18 },
              ],
            },
            { kind: "intervals", label: "result", rows: [{ start: 1, end: 3 }] },
          ],
        },
        {
          title: "Is 2 > 3?",
          body:
            "Current interval [2,6], last block [1,3]. The only question is whether the new start is strictly past the block's end. Compute it first.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "intervals",
              label: "intervals",
              rows: [
                { start: 1, end: 3, state: "found" },
                { start: 2, end: 6, state: "active" },
                { start: 8, end: 10 },
                { start: 15, end: 18 },
              ],
              markers: [2, 3],
            },
            { kind: "intervals", label: "result", rows: [{ start: 1, end: 3 }] },
            {
              kind: "calc",
              label: "interval[0] > result[-1][1]",
              left: "2",
              op: ">",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "2 ≤ 3 → the intervals overlap",
            },
          ],
        },
        {
          title: "Overlap → extend to [1, 6]",
          body:
            "False means overlap, so the else branch runs: the block's end becomes max(3, 6) = 6. Its start cannot move left because the list is sorted.\n\nThe block grows to [1, 6].",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "intervals",
              label: "intervals",
              rows: [
                { start: 1, end: 3, state: "found" },
                { start: 2, end: 6, state: "found" },
                { start: 8, end: 10 },
                { start: 15, end: 18 },
              ],
            },
            { kind: "intervals", label: "result", rows: [{ start: 1, end: 6, state: "found" }] },
            {
              kind: "calc",
              label: "merged block",
              left: "[1, 3]",
              op: "∪",
              right: "[2, 6]",
              result: "[1, 6]",
              verdict: "match",
            },
          ],
        },
        {
          title: "Is 8 > 6?",
          body:
            "Next interval [8,10] against the block [1,6]. Compute `8 > 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "intervals",
              label: "intervals",
              rows: [
                { start: 1, end: 3, state: "out" },
                { start: 2, end: 6, state: "out" },
                { start: 8, end: 10, state: "active" },
                { start: 15, end: 18 },
              ],
              markers: [6, 8],
            },
            { kind: "intervals", label: "result", rows: [{ start: 1, end: 6 }] },
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "starts after the block ends",
            },
          ],
        },
        {
          title: "Append [8, 10]",
          body:
            "True → no overlap → a new block starts. `result` becomes [[1,6],[8,10]].",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "intervals",
              label: "intervals",
              rows: [
                { start: 1, end: 3, state: "out" },
                { start: 2, end: 6, state: "out" },
                { start: 8, end: 10, state: "active" },
                { start: 15, end: 18 },
              ],
            },
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 6 },
                { start: 8, end: 10, state: "found" },
              ],
            },
          ],
        },
        {
          title: "Last one: is 15 > 10?",
          body:
            "The final interval [15,18] against the last block [8,10]. Compute `15 > 10`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "intervals",
              label: "intervals",
              rows: [
                { start: 1, end: 3, state: "out" },
                { start: 2, end: 6, state: "out" },
                { start: 8, end: 10, state: "out" },
                { start: 15, end: 18, state: "active" },
              ],
              markers: [10, 15],
            },
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 6 },
                { start: 8, end: 10 },
              ],
            },
            {
              kind: "calc",
              left: "15",
              op: ">",
              right: "10",
              result: "True",
              verdict: "match",
              verdictText: "starts after the block ends",
            },
          ],
        },
        {
          title: "Append [15, 18]",
          body:
            "True again, so the last interval becomes its own block. Every interval has now been visited exactly once.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "intervals",
              label: "intervals",
              rows: [
                { start: 1, end: 3, state: "out" },
                { start: 2, end: 6, state: "out" },
                { start: 8, end: 10, state: "out" },
                { start: 15, end: 18, state: "out" },
              ],
            },
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 6 },
                { start: 8, end: 10 },
                { start: 15, end: 18, state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the blocks",
          body:
            "One sort (O(n log n)) plus one linear sweep - the expected interview solution.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 6, state: "found" },
                { start: 8, end: 10, state: "found" },
                { start: 15, end: 18, state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[1,6],[8,10],[15,18]]",
              sub: "O(n log n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "sorted-starts-ends",
      name: "Sort starts and ends separately",
      tagline: "A merged block ends where the next start jumps past the current end - so sort the starts and the ends independently.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "starts = sorted start of each interval",
        "ends = sorted end of each interval",
        "result = []",
        "j = 0                     # start of the current block",
        "for i in range(len(starts)):",
        "    if i is last or starts[i+1] > ends[i]:",
        "        result.append([starts[j], ends[i]])",
        "        j = i + 1",
        "return result",
      ],
      code: `def merge(intervals):
    starts = sorted(iv[0] for iv in intervals)
    ends = sorted(iv[1] for iv in intervals)
    result = []
    j = 0
    for i in range(len(starts)):
        if i == len(starts) - 1 or starts[i + 1] > ends[i]:
            result.append([starts[j], ends[i]])
            j = i + 1
    return result`,
      steps: [
        {
          title: "Split the intervals",
          body:
            "Merging only depends on where intervals start and where they end. Pull both columns out and sort each one independently.\n\n`starts = [1, 2, 8, 15]`, `ends = [3, 6, 10, 18]` - already sorted in this example.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "starts", values: [1, 2, 8, 15] },
            { kind: "array", label: "ends", values: [3, 6, 10, 18] },
          ],
        },
        {
          title: "i = 0: is 2 > 3?",
          body:
            "A block ends at `i` exactly when the next start is greater than the current end - that is the gap. Compute starts[1] > ends[0].",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [1, 2, 8, 15],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "ends",
              values: [3, 6, 10, 18],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "2 ≤ 3 → still one block",
            },
          ],
        },
        {
          title: "i = 1: is 8 > 6?",
          body:
            "Now compare starts[2] = 8 with ends[1] = 6. This time the next interval starts after the current one ends.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [1, 2, 8, 15],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "ends",
              values: [3, 6, 10, 18],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "8",
              op: ">",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "8 > 6 → a block ends here",
            },
          ],
        },
        {
          title: "Close the block: [1, 6]",
          body:
            "The gap is real, so everything from `j = 0` to `i = 1` forms one block: start starts[0] = 1, end ends[1] = 6.\n\nAppend [1,6] and move `j` to i + 1 = 2, where the next block begins.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [1, 2, 8, 15],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "array",
              label: "ends",
              values: [3, 6, 10, 18],
              states: { 0: "visited", 1: "found" },
            },
            { kind: "intervals", label: "result", rows: [{ start: 1, end: 6, state: "found" }] },
            { kind: "vars", items: [{ name: "j", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 2: is 15 > 10?",
          body: "Compute starts[3] > ends[2].",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [1, 2, 8, 15],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "ends",
              values: [3, 6, 10, 18],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "15",
              op: ">",
              right: "10",
              result: "True",
              verdict: "match",
              verdictText: "15 > 10 → a block ends here",
            },
          ],
        },
        {
          title: "Close the block: [8, 10]",
          body: "Append [starts[2], ends[2]] = [8, 10]; `j` becomes 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [1, 2, 8, 15],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "ends",
              values: [3, 6, 10, 18],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 6 },
                { start: 8, end: 10, state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "j", value: "3" }] },
          ],
        },
        {
          title: "i = 3 is the last index",
          body:
            "There is no starts[4], so the first half of the `or` is true without any comparison: 3 == len(starts) - 1. The final block must be closed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts",
              values: [1, 2, 8, 15],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "ends",
              values: [3, 6, 10, 18],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "i == len(starts) - 1",
              left: "3",
              op: "=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "last index → close the block",
            },
          ],
        },
        {
          title: "Close the final block",
          body: "Append [starts[3], ends[3]] = [15, 18]. `j` moves to 4 and the loop is done.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "intervals",
              label: "result",
              rows: [
                { start: 1, end: 6 },
                { start: 8, end: 10 },
                { start: 15, end: 18, state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "j", value: "4" }] },
          ],
        },
        {
          title: "Return the blocks",
          body:
            "Same asymptotics as the sweep - O(n log n), dominated by the two sorts - but no pairwise merging logic at all.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[1,6],[8,10],[15,18]]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
