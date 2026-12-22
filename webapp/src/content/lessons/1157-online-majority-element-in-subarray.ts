import type { Lesson } from "../../lib/types";

export const onlineMajorityElement: Lesson = {
  question: 1157,
  statement:
    "You are given an integer array `arr`. Implement the class `MajorityChecker`: `MajorityChecker(arr)` preprocesses the array, and `query(left, right, threshold)` returns a value that appears at least `threshold` times in `arr[left..right]` (inclusive), or `-1` if none exists. Each query guarantees `2 * threshold > right - left + 1`, so at most one value can qualify.",
  example: {
    input:
      "arr = [1, 1, 2, 2, 1, 1]; query(0, 5, 4), query(0, 3, 3), query(2, 3, 2)",
    output: "[1, -1, 2]",
    explanation:
      "In arr[0..5], 1 appears 4 times (≥ 4). In arr[0..3], both 1 and 2 appear only 2 times (< 3). In arr[2..3], 2 appears twice (≥ 2).",
  },
  tags: ["Array", "Binary Search", "Design"],
  approaches: [
    {
      id: "count-every-query",
      name: "Count every query",
      tagline: "Slice the range, count it, hand back the first value that reaches the threshold.",
      time: "O(n) per query",
      space: "O(n)",
      pseudocode: [
        "__init__: keep arr as is",
        "query(left, right, threshold):",
        "    counts = Counter(arr[left..right])",
        "    for value, times in counts:",
        "        if times >= threshold:",
        "            return value",
        "    return -1",
      ],
      code: `class MajorityChecker:
    def __init__(self, arr):
        self.arr = arr

    def query(self, left, right, threshold):
        counts = Counter(self.arr[left:right + 1])
        for value, times in counts.items():
            if times >= threshold:
                return value
        return -1`,
      steps: [
        {
          title: "Construction: just store the array",
          body:
            "The simplest version does no preprocessing at all - it keeps a reference to `arr` and does all the work at query time.\n\nThe example array has n = 6 elements.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 1, 1],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "Query(0, 5, 4): count the slice",
          body:
            "Every query first cuts out `arr[left..right + 1]` and counts it with `Counter`.\n\nHere the slice is the whole array: `1` appears 4 times and `2` appears twice.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr[0..5]",
              values: [1, 1, 2, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              window: { from: 0, to: 5 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "4", state: "active" },
                { key: "2", value: "2" },
              ],
            },
          ],
        },
        {
          title: "4 ≥ 4 → return 1",
          body:
            "Walk the counts and compare each against `threshold = 4`. The first entry, value `1` with 4 occurrences, passes.\n\nSo the query returns 1 immediately - value `2` is never even examined.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "4", state: "found" },
                { key: "2", value: "2", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "≥",
              right: "4",
              result: "true",
              verdict: "match",
              verdictText: "return 1",
            },
          ],
        },
        {
          title: "Query(0, 3, 3): count again",
          body:
            "The next query re-slices `arr[0..3]` = `[1, 1, 2, 2]` and recounts from scratch.\n\nBoth `1` and `2` appear exactly twice.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr[0..3]",
              values: [1, 1, 2, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "muted", 5: "muted" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "2 ≥ 3 is false for both → -1",
          body:
            "The largest count is 2, and `threshold = 3`. Neither value qualifies, so the loop falls through to `return -1`.\n\nThis is the cost of the naive version: every query pays a full O(length) count even when the answer is -1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "muted" },
                { key: "2", value: "2", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "≥",
              right: "3",
              result: "false",
              verdict: "too-small",
              verdictText: "no value reaches 3 → -1",
            },
          ],
        },
        {
          title: "Query(2, 3, 2): count [2, 2]",
          body:
            "Third query: `arr[2..3]` contains only `2`s.\n\nCounts: `2` → 2.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr[2..3]",
              values: [1, 1, 2, 2, 1, 1],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "visited", 4: "muted", 5: "muted" },
              window: { from: 2, to: 3 },
            },
            { kind: "hash", label: "counts", entries: [{ key: "2", value: "2", state: "active" }] },
          ],
        },
        {
          title: "2 ≥ 2 → return 2",
          body:
            "The only entry passes the threshold, so the query returns 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "2", value: "2", state: "found" }] },
            {
              kind: "calc",
              left: "2",
              op: "≥",
              right: "2",
              result: "true",
              verdict: "match",
              verdictText: "return 2",
            },
          ],
        },
        {
          title: "All queries answered",
          body:
            "The three queries returned 1, -1 and 2.\n\nPreprocessing is O(1), each query O(length) - fine for one query, wasteful when many queries hit overlapping ranges.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: "[1, -1, 2]", sub: "one O(n) count per query" },
          ],
        },
      ],
    },
    {
      id: "positions-binary-search",
      name: "Positions + binary search",
      tagline: "Store where each value occurs, then count a range with two bisections instead of a scan.",
      time: "O(n) build · O(k log n) per query",
      space: "O(n)",
      pseudocode: [
        "pos[x] = sorted indexes where arr[i] == x",
        "query(left, right, threshold):",
        "    for value, indexes in pos:",
        "        times = bisect_right(indexes, right) - bisect_left(indexes, left)",
        "        if times >= threshold:",
        "            return value",
        "    return -1",
      ],
      code: `class MajorityChecker:
    def __init__(self, arr):
        self.pos = defaultdict(list)
        for i, x in enumerate(arr):
            self.pos[x].append(i)

    def query(self, left, right, threshold):
        for value, indexes in self.pos.items():
            times = bisect_right(indexes, right) - bisect_left(indexes, left)
            if times >= threshold:
                return value
        return -1`,
      steps: [
        {
          title: "Group indexes by value",
          body:
            "One pass over `arr` appends each index to the list of its value. The lists come out sorted automatically because `i` only grows.\n\nNow \"how many times does x appear in [left, right]?\" becomes a question about one sorted list.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 1, 1],
            },
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "1", value: "[0, 1, 4, 5]", state: "new" },
                { key: "2", value: "[2, 3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Query(0, 5, 4), value 1: two bisections",
          body:
            "`bisect_left(indexes, left)` skips positions before the range, `bisect_right(indexes, right)` skips positions after it - the difference is the number of occurrences inside.\n\nFor value 1: left cut = 0, right cut = 4, so `times = 4 − 0 = 4`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 1, 1],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "found", 5: "found" },
              window: { from: 0, to: 5 },
            },
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "1", value: "[0, 1, 4, 5]", state: "found" },
                { key: "2", value: "[2, 3]", state: "muted" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "0",
              result: "4",
              verdictText: "bisect_right − bisect_left",
            },
          ],
        },
        {
          title: "4 ≥ 4 → return 1",
          body:
            "The count matches the threshold, so value 1 is returned without ever touching the other values.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "≥",
              right: "4",
              result: "true",
              verdict: "match",
              verdictText: "return 1",
            },
          ],
        },
        {
          title: "Query(0, 3, 3): count each value",
          body:
            "Now no value passes on the first try, so both are counted.\n\n`1`: bisect_right([0,1,4,5], 3) − bisect_left([0,1,4,5], 0) = 2 − 0 = 2. `2`: bisect_right([2,3], 3) − bisect_left([2,3], 0) = 2 − 0 = 2.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "muted", 5: "muted" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "1", value: "[0, 1, 4, 5]", state: "active" },
                { key: "2", value: "[2, 3]", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "times(1)", value: "2" },
                { name: "times(2)", value: "2" },
                { name: "threshold", value: "3" },
              ],
            },
          ],
        },
        {
          title: "No value reaches 3 → -1",
          body:
            "Both counts are 2, below `threshold = 3`. The loop ends and the query returns -1.\n\nOnly k = 2 distinct values were probed, each with O(log n) work.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "≥",
              right: "3",
              result: "false",
              verdict: "too-small",
              verdictText: "for 1 and for 2 → -1",
            },
          ],
        },
        {
          title: "Query(2, 3, 2): count each value",
          body:
            "`1`: bisect_right([0,1,4,5], 3) − bisect_left([0,1,4,5], 2) = 2 − 2 = 0. `2`: bisect_right([2,3], 3) − bisect_left([2,3], 2) = 2 − 0 = 2.\n\nThe window only contains `2`s, so only `2` has a non-zero count.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 1, 1],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found", 4: "muted", 5: "muted" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "times(1)", value: "0" },
                { name: "times(2)", value: "2" },
                { name: "threshold", value: "2" },
              ],
            },
          ],
        },
        {
          title: "2 ≥ 2 → return 2",
          body:
            "Value `2` reaches the threshold and is returned.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "pos", entries: [{ key: "2", value: "[2, 3]", state: "found" }] },
            {
              kind: "calc",
              left: "2",
              op: "≥",
              right: "2",
              result: "true",
              verdict: "match",
              verdictText: "return 2",
            },
          ],
        },
        {
          title: "All queries answered",
          body:
            "Results: 1, -1, 2.\n\nCounting is now O(log n) per value instead of O(length) - but every distinct value still has to be checked. The next approach narrows that down to a single candidate.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "[1, -1, 2]", sub: "k values × O(log n) per query" },
          ],
        },
      ],
    },
    {
      id: "boyer-moore-positions",
      name: "Boyer-Moore + positions",
      tagline: "One vote scan finds the only possible majority, then binary search confirms it.",
      time: "O(n) build · O(len + log n) per query",
      space: "O(n)",
      pseudocode: [
        "pos[x] = sorted indexes where arr[i] == x",
        "query(left, right, threshold):",
        "    candidate, votes = None, 0",
        "    for i in left..right:",
        "        if votes == 0:",
        "            candidate, votes = arr[i], 1",
        "        elif arr[i] == candidate:",
        "            votes += 1",
        "        else:",
        "            votes -= 1",
        "    times = count of candidate in arr[left..right]",
        "    return candidate if times >= threshold else -1",
      ],
      code: `class MajorityChecker:
    def __init__(self, arr):
        self.arr = arr
        self.pos = defaultdict(list)
        for i, x in enumerate(arr):
            self.pos[x].append(i)

    def query(self, left, right, threshold):
        candidate, votes = None, 0
        for i in range(left, right + 1):
            if votes == 0:
                candidate, votes = self.arr[i], 1
            elif self.arr[i] == candidate:
                votes += 1
            else:
                votes -= 1
        indexes = self.pos[candidate]
        times = bisect_right(indexes, right) - bisect_left(indexes, left)
        return candidate if times >= threshold else -1`,
      steps: [
        {
          title: "Preprocess: positions of every value",
          body:
            "The same index lists as before - they will verify the candidate at the end.\n\nBoyer-Moore voting will find a candidate in one scan; positions will then tell us whether it truly occurs often enough.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 1, 1],
            },
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "1", value: "[0, 1, 4, 5]", state: "new" },
                { key: "2", value: "[2, 3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: votes = 0 → take 1",
          body:
            "The scan keeps a `candidate` and a `votes` balance. When `votes` hits 0 there is no candidate, so the current element takes over.\n\nAt `i = 0`, `votes` is 0: `candidate = 1`, `votes = 1`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "bars", label: "votes", values: [1], states: { 0: "active" }, caption: "votes after each index" },
            { kind: "vars", items: [{ name: "votes before", value: "0" }, { name: "candidate", value: "1", state: "new" }, { name: "votes", value: "1" }] },
          ],
        },
        {
          title: "i = 1: match → votes 1 + 1 = 2",
          body:
            "`arr[1] = 1` equals the candidate, so the vote balance grows.\n\n`votes = 1 + 1 = 2` - two more `1`s than non-`1`s so far.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "bars", label: "votes", values: [1, 2], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 2, 3: mismatch twice → votes fall to 0",
          body:
            "Both `2`s differ from the candidate, and each mismatch cancels one vote: `2 − 1 = 1`, then `1 − 1 = 0`.\n\nA zero balance means every `1` seen so far has been cancelled by something else.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "bars", label: "votes", values: [1, 2, 1, 0], states: { 2: "visited", 3: "active" } },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "votes = 0 → next element takes over" },
          ],
        },
        {
          title: "i = 4, 5: reset, then votes reach 2",
          body:
            "At `i = 4`, `votes` is 0, so `candidate = 1` and `votes = 1`. The last element matches: `1 + 1 = 2`.\n\nFinal candidate: 1 - but voting only *suggests* it. It must be verified.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 1, 2, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "out", 4: "active", 5: "visited" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "bars", label: "votes", values: [1, 2, 1, 0, 1, 2], states: { 4: "visited", 5: "active" } },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "candidate = 1, votes = 2" },
          ],
        },
        {
          title: "Verify 1: times = 4 in [0..5]",
          body:
            "Count the candidate with positions: `bisect_right([0,1,4,5], 5) − bisect_left([0,1,4,5], 0) = 4 − 0 = 4`.\n\nA candidate can be wrong, so this check is mandatory - it is the answer only if the count reaches the threshold.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "1", value: "[0, 1, 4, 5]", state: "found" },
                { key: "2", value: "[2, 3]", state: "muted" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "0", result: "4", verdictText: "occurrences of 1 in [0..5]" },
          ],
        },
        {
          title: "4 ≥ 4 → return 1",
          body:
            "The count reaches the threshold, so the candidate is confirmed as the majority element.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "≥",
              right: "4",
              result: "true",
              verdict: "match",
              verdictText: "return 1",
            },
          ],
        },
        {
          title: "Query(0, 3, 3): candidate 1, times = 2",
          body:
            "On `[1, 1, 2, 2]` the votes go 1 → 2 → 1 → 0, leaving `candidate = 1` with an empty balance.\n\nCount: `bisect_right([0,1,4,5], 3) − bisect_left([0,1,4,5], 0) = 2 − 0 = 2`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr[0..3]",
              values: [1, 1, 2, 2, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "muted", 5: "muted" },
              window: { from: 0, to: 3 },
            },
            { kind: "bars", label: "votes", values: [1, 2, 1, 0], caption: "candidate 1 · votes end at 0" },
            { kind: "vars", items: [{ name: "times(1)", value: "2" }] },
          ],
        },
        {
          title: "2 < 3 → -1 despite the candidate",
          body:
            "The voting scan produced a candidate, but it appears only twice while `threshold = 3`. The check rejects it and the query returns -1.\n\nThis is exactly why Boyer-Moore alone is not enough.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "≥",
              right: "3",
              result: "false",
              verdict: "too-small",
              verdictText: "reject candidate → -1",
            },
          ],
        },
        {
          title: "Query(2, 3, 2): candidate 2, times = 2",
          body:
            "On `[2, 2]` the scan sets `candidate = 2`, `votes = 2`.\n\nCount of 2 in `[2..3]`: `bisect_right([2,3], 3) − bisect_left([2,3], 2) = 2 − 0 = 2`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "arr[2..3]",
              values: [1, 1, 2, 2, 1, 1],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "visited", 4: "muted", 5: "muted" },
              window: { from: 2, to: 3 },
            },
            { kind: "bars", label: "votes", values: [1, 2], caption: "candidate 2" },
            { kind: "vars", items: [{ name: "times(2)", value: "2" }] },
          ],
        },
        {
          title: "2 ≥ 2 → return 2",
          body:
            "The count reaches the threshold, so the query returns 2.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "≥",
              right: "2",
              result: "true",
              verdict: "match",
              verdictText: "return 2",
            },
          ],
        },
        {
          title: "All queries answered",
          body:
            "Results: 1, -1, 2.\n\nEach query is one O(length) vote scan plus one O(log n) verification - no need to test every distinct value.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "[1, -1, 2]", sub: "vote scan + binary-search verification" },
          ],
        },
      ],
    },
  ],
};
