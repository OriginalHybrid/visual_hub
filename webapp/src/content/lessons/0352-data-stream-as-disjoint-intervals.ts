import type { Lesson } from "../../lib/types";

export const dataStreamAsDisjointIntervals: Lesson = {
  question: 352,
  statement:
    "Numbers arrive one at a time and you must summarize everything seen so far as disjoint intervals. Implement `SummaryRanges`: `addNum(value)` records a number, and `getIntervals()` returns the intervals sorted by start, where every seen number lies in exactly one interval and no interval contains an unseen number.",
  example: {
    input: "addNum 1, 3, 7, 2, 6 - getIntervals() after each",
    output: "[[1,1]] → [[1,1],[3,3]] → [[1,1],[3,3],[7,7]] → [[1,3],[7,7]] → [[1,3],[6,7]]",
    explanation: "2 bridges [1,1] and [3,3] into [1,3]; 6 extends [7,7] down to [6,7].",
  },
  tags: ["Binary Search", "Design", "Ordered Set", "Data Stream"],
  approaches: [
    {
      id: "collect-sort-merge",
      name: "Collect + merge on demand",
      tagline: "Keep every number in a set and rebuild the intervals by sorting whenever they are asked for.",
      time: "addNum O(1) · getIntervals O(n log n)",
      space: "O(n)",
      pseudocode: [
        "seen = set()",
        "addNum(val):",
        "    seen.add(val)",
        "getIntervals():",
        "    result = []",
        "    for x in sorted(seen):",
        "        if result and x == result[-1][1] + 1:",
        "            result[-1][1] = x          # extend the last interval",
        "        else:",
        "            result.append([x, x])      # start a new interval",
        "    return result",
      ],
      code: `class SummaryRanges:
    def __init__(self):
        self.seen = set()

    def addNum(self, value):
        self.seen.add(value)

    def getIntervals(self):
        result = []
        for x in sorted(self.seen):
            if result and x == result[-1][1] + 1:
                result[-1][1] = x
            else:
                result.append([x, x])
        return result`,
      steps: [
        {
          title: "addNum(1) - just record it",
          body:
            "`addNum` does almost nothing: 1 goes into a set. All the work happens later inside `getIntervals`.\n\nWhen asked, we sort the set - here just `[1]` - and a lone value opens its own interval `[1,1]`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "added", state: "new" }] },
            { kind: "array", label: "sorted(seen)", values: [1], states: { 0: "active" } },
            { kind: "list", label: "getIntervals()", nodes: ["[1,1]"], states: { 0: "found" } },
          ],
        },
        {
          title: "addNum(3) - does 3 touch [1,1]?",
          body:
            "Sorted, the numbers are `[1, 3]`. Walk left to right: 1 opens `[1,1]`, then for 3 we ask the only question that matters - is it exactly one more than the last interval's end?\n\n`1 + 1 = 2`, and `2 < 3`, so there is a gap: 3 starts a fresh interval `[3,3]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "added" },
                { key: "3", value: "added", state: "new" },
              ],
            },
            { kind: "array", label: "sorted(seen)", values: [1, 3], states: { 0: "visited", 1: "active" } },
            {
              kind: "calc",
              label: "last end + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < 3 → new interval",
            },
            { kind: "list", label: "getIntervals()", nodes: ["[1,1]", "[3,3]"], states: { 0: "visited", 1: "found" } },
          ],
        },
        {
          title: "addNum(7) - another gap",
          body:
            "Now `[1, 3, 7]`. The running interval is `[3,3]`, and `3 + 1 = 4 < 7`, so 7 cannot join it either.\n\nResult: `[[1,1],[3,3],[7,7]]` - three islands so far.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "added" },
                { key: "3", value: "added" },
                { key: "7", value: "added", state: "new" },
              ],
            },
            { kind: "array", label: "sorted(seen)", values: [1, 3, 7], states: { 0: "muted", 1: "visited", 2: "active" } },
            {
              kind: "calc",
              label: "last end + 1",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < 7 → new interval",
            },
            {
              kind: "list",
              label: "getIntervals()",
              nodes: ["[1,1]", "[3,3]", "[7,7]"],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
          ],
        },
        {
          title: "addNum(2) - 2 bridges [1,1]",
          body:
            "Sorted: `[1, 2, 3, 7]`. After 1 opens `[1,1]`, x = 2 passes the check `1 + 1 = 2` - equal! - so instead of a new interval we overwrite the last end: `[1,2]`.\n\nThe numbers 3 and 7 have not been scanned yet, so the result is only partially built.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted(seen)",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "active", 2: "muted", 3: "muted" },
            },
            {
              kind: "calc",
              label: "last end + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "equals 2 → extend to [1,2]",
            },
            { kind: "list", label: "result so far", nodes: ["[1,2]"], states: { 0: "found" } },
          ],
        },
        {
          title: "x = 3 extends again",
          body:
            "The last interval now ends at 2, and `2 + 1 = 3` equals the next sorted value - so it extends once more to `[1,3]`.\n\nOne pass of the sorted list keeps folding neighbours together.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted(seen)",
              values: [1, 2, 3, 7],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "muted" },
            },
            {
              kind: "calc",
              label: "last end + 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "equals 3 → extend to [1,3]",
            },
            { kind: "list", label: "result so far", nodes: ["[1,3]"], states: { 0: "found" } },
          ],
        },
        {
          title: "x = 7 opens a new interval",
          body:
            "The next value is 7 and the last end is 3: `3 + 1 = 4 ≠ 7`. The `else` branch appends `[7,7]`.\n\nFinal answer for this query: `[[1,3],[7,7]]`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "sorted(seen)",
              values: [1, 2, 3, 7],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "active" },
            },
            {
              kind: "calc",
              label: "last end + 1",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-small",
              verdictText: "4 ≠ 7 → append [7,7]",
            },
            {
              kind: "list",
              label: "getIntervals()",
              nodes: ["[1,3]", "[7,7]"],
              states: { 0: "visited", 1: "found" },
            },
          ],
        },
        {
          title: "addNum(6) - merges into the right island",
          body:
            "Sorted: `[1, 2, 3, 6, 7]`. The first run collapses to `[1,3]`; then 6 sees `3 + 1 = 4 < 6` and opens `[6,6]`; then 7 equals `6 + 1` and extends it to `[6,7]`.\n\nNotice both islands survive - nothing bridges them.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "sorted(seen)",
              values: [1, 2, 3, 6, 7],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "calc",
              label: "last end + 1",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < 6 → new interval [6,6]",
            },
            {
              kind: "list",
              label: "getIntervals()",
              nodes: ["[1,3]", "[6,7]"],
              states: { 0: "visited", 1: "found" },
            },
          ],
        },
        {
          title: "The cost of rebuilding",
          body:
            "Every `getIntervals` call throws away the previous answer and re-sorts the whole set. With n numbers that is O(n log n) per query - fine for a demo, wasteful for a real stream.\n\nThe final state is `[[1,3],[6,7]]`.",
          pseudoLine: 11,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "Repeated work",
            text: "addNum is O(1), but nothing is remembered between queries: each one re-merges all n numbers from scratch.",
          },
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "added" },
                { key: "2", value: "added" },
                { key: "3", value: "added" },
                { key: "6", value: "added" },
                { key: "7", value: "added" },
              ],
            },
            { kind: "answer", label: "getIntervals()", value: "[[1,3],[6,7]]", sub: "re-sorted from the set every time" },
          ],
        },
      ],
    },
    {
      id: "sorted-interval-list",
      name: "Sorted interval list",
      tagline: "Keep the intervals sorted and merge only the neighbours a binary search points at.",
      time: "addNum O(n) · getIntervals O(1)",
      space: "O(n)",
      pseudocode: [
        "intervals = []                    # kept sorted by start",
        "addNum(value):",
        "    i = upper_bound(value)        # first start > value",
        "    start = end = value",
        "    if i > 0 and intervals[i-1].end + 1 >= value:",
        "        i -= 1                    # touch the interval on the left",
        "    while i < len(intervals) and end + 1 >= intervals[i].start:",
        "        start = min(start, intervals[i].start)",
        "        end = max(end, intervals[i].end)",
        "        remove intervals[i]",
        "    insert [start, end] at i",
        "getIntervals():",
        "    return intervals",
      ],
      code: `class SummaryRanges:
    def __init__(self):
        self.intervals = []                # sorted [start, end]

    def addNum(self, value):
        lo, hi = 0, len(self.intervals)     # upper bound: first start > value
        while lo < hi:
            mid = (lo + hi) // 2
            if self.intervals[mid][0] <= value:
                lo = mid + 1
            else:
                hi = mid
        i = lo
        start = end = value
        if i > 0 and self.intervals[i - 1][1] + 1 >= value:
            i -= 1
        while i < len(self.intervals) and end + 1 >= self.intervals[i][0]:
            start = min(start, self.intervals[i][0])
            end = max(end, self.intervals[i][1])
            del self.intervals[i]
        self.intervals.insert(i, [start, end])

    def getIntervals(self):
        return self.intervals`,
      steps: [
        {
          title: "Three numbers, three intervals",
          body:
            "`addNum` keeps one sorted list. 1 lands in the empty list as `[1,1]`. 3 is binary-searched to position 1, its left neighbour ends at 1 and `1 + 1 ≥ 3` is false, so it stays separate. 7 is appended the same way.\n\nAfter adding 1, 3, 7: `[[1,1],[3,3],[7,7]]`. Splicing into a list is the O(n) part.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "list",
              label: "intervals",
              nodes: ["[1,1]", "[3,3]", "[7,7]"],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            { kind: "vars", items: [{ name: "next addNum", value: "2", state: "active" }] },
          ],
        },
        {
          title: "add 2 - binary search finds i = 1",
          body:
            "The list is sorted by start, so a binary search locates where 2 belongs: the first interval whose start is greater than 2 is `[3,3]` at index 1.\n\nOnly two neighbours can possibly touch 2: `[1,1]` on the left and `[3,3]` on the right.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            {
              kind: "list",
              label: "intervals",
              nodes: ["[1,1]", "[3,3]", "[7,7]"],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "upper bound probe",
              left: "1",
              op: "≤",
              right: "2",
              result: "True",
              verdictText: "start 1 is not past 2 → keep searching right",
            },
          ],
        },
        {
          title: "Left neighbour: 1 + 1 ≥ 2?",
          body:
            "`[1,1]` ends at 1. If its end + 1 reaches 2, then 2 touches it or falls inside it, and the merge window must begin one position earlier.\n\n`1 + 1 = 2 ≥ 2` is true, so `i` steps back from 1 to 0.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "intervals",
              nodes: ["[1,1]", "[3,3]", "[7,7]"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "≥",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "touches → i steps back",
            },
          ],
        },
        {
          title: "Absorb [1,1] → block [1,2]",
          body:
            "The while check `end + 1 ≥ intervals[i].start` is `2 + 1 ≥ 1` - true - so `[1,1]` is folded into the block being built: `start = min(2, 1) = 1`, and the interval is deleted from the list.\n\nThe block now lives in the variables, not in the list.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "list",
              label: "intervals",
              nodes: ["[1,1]", "[3,3]", "[7,7]"],
              states: { 0: "out", 1: "compare", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1", state: "active" },
                { name: "end", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Check the next one: 3 ≤ 2 + 1?",
          body:
            "Now the block ends at 2 and the next interval starts at 3. Exactly adjacent? `2 + 1 = 3 ≥ 3` - yes.\n\nOne more interval will be swallowed.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "list",
              label: "intervals",
              nodes: ["[1,1]", "[3,3]", "[7,7]"],
              states: { 0: "out", 1: "active", 2: "muted" },
            },
            {
              kind: "calc",
              left: "2 + 1",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "adjacent → merge",
            },
          ],
        },
        {
          title: "Absorb [3,3] → block [1,3]",
          body:
            "`end = max(2, 3) = 3`, and `[3,3]` is deleted too. The block is `[1,3]` and the list holds only `[7,7]`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "list",
              label: "intervals",
              nodes: ["[1,1]", "[3,3]", "[7,7]"],
              states: { 0: "out", 1: "out", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1", state: "active" },
                { name: "end", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "7 ≤ 4? No → insert [1,3]",
          body:
            "The next start is 7 and `3 + 1 = 4 < 7`, so the loop stops. The merged block is spliced in at index 0.\n\n`getIntervals()` now returns `[[1,3],[7,7]]`.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "list",
              label: "intervals",
              nodes: ["[1,3]", "[7,7]"],
              states: { 0: "found", 1: "visited" },
            },
            {
              kind: "calc",
              left: "3 + 1",
              op: "≥",
              right: "7",
              result: "False",
              verdict: "too-small",
              verdictText: "gap → stop merging",
            },
          ],
        },
        {
          title: "add 6 - no left neighbour",
          body:
            "Upper bound for 6: the first start greater than 6 is 7, so `i = 1`. The left neighbour is `[1,3]` and `3 + 1 = 4 ≥ 6` is false, so `i` stays put.\n\nThe right neighbour `[7,7]` is the only candidate.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "list",
              label: "intervals",
              nodes: ["[1,3]", "[7,7]"],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "3 + 1",
              op: "≥",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "no touch on the left",
            },
          ],
        },
        {
          title: "But 7 ≤ 6 + 1 → merge [6,7]",
          body:
            "The while check with the new block: `6 + 1 = 7 ≥ 7` - true. `[7,7]` is folded in, leaving `start = 6`, `end = 7`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "list",
              label: "intervals",
              nodes: ["[1,3]", "[7,7]"],
              states: { 0: "muted", 1: "out" },
            },
            {
              kind: "calc",
              left: "6 + 1",
              op: "≥",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "adjacent → merge",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "6", state: "active" },
                { name: "end", value: "7", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Insert [6,7]",
          body:
            "Splice the block back at index 1: the list becomes `[[1,3],[6,7]]`.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "list",
              label: "intervals",
              nodes: ["[1,3]", "[6,7]"],
              states: { 0: "visited", 1: "found" },
            },
          ],
        },
        {
          title: "getIntervals() is just the list",
          body:
            "No rebuilding is needed: `getIntervals` returns the maintained list as-is, `[[1,3],[6,7]]`.\n\nEach `addNum` costs O(log n) for the search plus O(n) for the list splice - the reason to reach for an ordered map instead.",
          pseudoLine: 13,
          codeLine: 24,
          note: {
            kind: "tip",
            title: "Why this is the expected interview answer",
            text: "Only the neighbours found by binary search can ever merge, so one search plus a short merge loop replaces sorting everything.",
          },
          visual: [
            { kind: "answer", label: "getIntervals()", value: "[[1,3],[6,7]]", sub: "O(n) per addNum · O(1) per query" },
          ],
        },
      ],
    },
    {
      id: "balanced-interval-map",
      name: "Balanced interval map",
      tagline: "Store start → end in an ordered map so finding the neighbours is O(log n) instead of a scan.",
      time: "addNum O(log n) · getIntervals O(n)",
      space: "O(n)",
      pseudocode: [
        "starts = SortedDict()            # start -> end, ordered by start",
        "addNum(value):",
        "    i = starts.bisect_left(value)     # first start >= value",
        "    if i > 0 and starts[i-1].end + 1 >= value:",
        "        i -= 1",
        "    start = end = value",
        "    while i < len(starts) and starts[i].start <= end + 1:",
        "        start = min(start, starts[i].start)",
        "        end = max(end, starts[i].end)",
        "        starts.pop(i)",
        "    starts[start] = end",
        "getIntervals():",
        "    return [[s, e] for s, e in starts.items()]",
      ],
      code: `from sortedcontainers import SortedDict

class SummaryRanges:
    def __init__(self):
        self.starts = SortedDict()               # start -> end

    def addNum(self, value):
        i = self.starts.bisect_left(value)        # first start >= value
        if i > 0 and self.starts.peekitem(i - 1)[1] + 1 >= value:
            i -= 1
        start = end = value
        while i < len(self.starts) and self.starts.peekitem(i)[0] <= end + 1:
            s, e = self.starts.popitem(i)
            start, end = min(start, s), max(end, e)
        self.starts[start] = end

    def getIntervals(self):
        return [[s, e] for s, e in self.starts.items()]`,
      steps: [
        {
          title: "Add 1, 3, 7 - three keys",
          body:
            "The map is keyed by interval start, ordered by that key, so the neighbours of any value are found in O(log n). Adding 1, 3 and 7 stores `{1:1, 3:3, 7:7}` - each key insert is logarithmic.\n\n`SortedDict` comes from the `sortedcontainers` package: the Python stand-in for Java's `TreeMap`.",
          pseudoLine: 11,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "The map is the data structure",
            text: "Keys stay sorted automatically, so there is no list to scan and no re-sorting - the tree does both jobs.",
          },
          visual: [
            {
              kind: "hash",
              label: "starts",
              entries: [
                { key: "1", value: "1" },
                { key: "3", value: "3" },
                { key: "7", value: "7", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "next addNum", value: "2", state: "active" }] },
          ],
        },
        {
          title: "add 2 - bisect_left → i = 1",
          body:
            "`bisect_left(2)` finds the first key `≥ 2`: that is 3, at index 1.\n\nSo index 1 is where 2 would be inserted, and key 1 at index 0 is the only possible left neighbour.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "starts",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "3", value: "3" },
                { key: "7", value: "7" },
              ],
            },
            {
              kind: "calc",
              label: "bisect probe",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdictText: "key 1 is before 2 → i = 1",
            },
          ],
        },
        {
          title: "Key 1 ends at 1: 1 + 1 ≥ 2",
          body:
            "Check the key just left of i: it maps 1 → 1. `1 + 1 = 2 ≥ 2`, so 2 touches that interval and `i` steps back to 0.\n\nExactly the same neighbour check as the list version - only the lookup was faster.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "starts",
              entries: [
                { key: "1", value: "1", state: "found" },
                { key: "3", value: "3", state: "active" },
                { key: "7", value: "7" },
              ],
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "≥",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "touches → i = 0",
            },
          ],
        },
        {
          title: "Merge key 1: start = 1, end = 2",
          body:
            "The while check is `starts[i] ≤ end + 1`, i.e. `1 ≤ 3` - true. The entry `1 → 1` is popped and folded in: `start = 1`, `end = 2`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "starts",
              entries: [
                { key: "1", value: "1", state: "muted" },
                { key: "3", value: "3", state: "active" },
                { key: "7", value: "7" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1", state: "active" },
                { name: "end", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Merge key 3: end = max(2, 3)",
          body:
            "Next key 3 starts at 3 and the block ends at 2: `3 ≤ 2 + 1` - true, adjacent again. Pop `3 → 3` and update `end = max(2, 3) = 3`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "starts",
              entries: [
                { key: "3", value: "3", state: "muted" },
                { key: "7", value: "7", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "2 + 1",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "adjacent → merge",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1", state: "active" },
                { name: "end", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "7 ≤ 4? No → store 1 → 3",
          body:
            "The next key is 7 and `3 + 1 = 4 < 7`, so the loop stops. The block is stored as `starts[1] = 3`, giving `{1:3, 7:7}`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "3 + 1",
              op: "≥",
              right: "7",
              result: "False",
              verdict: "too-small",
              verdictText: "gap → stop merging",
            },
            {
              kind: "hash",
              label: "starts",
              entries: [
                { key: "1", value: "3", state: "new" },
                { key: "7", value: "7" },
              ],
            },
          ],
        },
        {
          title: "add 6 - left key does not reach",
          body:
            "`bisect_left(6)` → index 1 (key 7). The left key is 1 → 3 and `3 + 1 = 4 ≥ 6` is false, so `i` stays at 1.\n\nBut the right key 7 starts at `6 + 1` - so it will merge.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "starts",
              entries: [
                { key: "1", value: "3", state: "active" },
                { key: "7", value: "7", state: "active" },
              ],
            },
            {
              kind: "calc",
              left: "3 + 1",
              op: "≥",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "no touch on the left",
            },
          ],
        },
        {
          title: "Merge key 7 → block [6,7]",
          body:
            "`7 ≤ 6 + 1` is true, so `7 → 7` is popped and `start = min(6, 7) = 6`, `end = max(6, 7) = 7`.\n\nStoring it back gives `{1:3, 6:7}`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "6 + 1",
              op: "≥",
              right: "7",
              result: "True",
              verdict: "match",
              verdictText: "adjacent → merge",
            },
            {
              kind: "hash",
              label: "starts",
              entries: [
                { key: "1", value: "3" },
                { key: "6", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "getIntervals() from the map",
          body:
            "Iterating the ordered map yields the intervals already sorted: `[[1,3],[6,7]]`.\n\nEach addNum now costs O(log n) for the neighbour lookup and the key updates - the best of the three.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "starts",
              entries: [
                { key: "1", value: "3" },
                { key: "6", value: "7" },
              ],
            },
            { kind: "answer", label: "getIntervals()", value: "[[1,3],[6,7]]", sub: "O(log n) per addNum" },
          ],
        },
      ],
    },
  ],
};
