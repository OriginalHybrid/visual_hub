import type { Lesson } from "../../lib/types";

export const myCalendarIII: Lesson = {
  question: 732,
  statement:
    "Design a calendar whose `book(start, end)` stores the half-open interval [start, end) and returns the largest number of bookings that overlap at any single instant after this call - the k-booking.",
  example: {
    input:
      'operations = ["MyCalendarThree", "book", "book", "book", "book", "book", "book"], args = [[], [10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]]',
    output: "[null, 1, 1, 2, 3, 3, 3]",
    explanation:
      "After each booking the busiest instant is: 1, 1, 2 (at [10, 20)), then 3 (at [10, 15)) because [5, 15), [10, 20) and [10, 40) all cover it. The last two bookings never push it higher.",
  },
  tags: ["Binary Search", "Design", "Segment Tree", "Ordered Set"],
  approaches: [
    {
      id: "brute-endpoint-count",
      name: "Count at every endpoint",
      tagline: "Coverage only changes at an endpoint, so test each endpoint against every booking.",
      time: "O(n²) per book",
      space: "O(n)",
      pseudocode: [
        "bookings.append(new)",
        "points = sorted(set of every endpoint)",
        "best = 0",
        "for t in points:",
        "    count = 0",
        "    for s, e in bookings:",
        "        if s <= t < e: count += 1",
        "    best = max(best, count)",
        "return best",
      ],
      code: `def book(self, start, end):
    self.bookings.append((start, end))
    points = sorted({p for s, e in self.bookings for p in (s, e)})
    best = 0
    for t in points:
        count = 0
        for s, e in self.bookings:
            if s <= t < e:
                count += 1
        best = max(best, count)
    return best`,
      steps: [
        {
          title: "The busiest region starts at an endpoint",
          body:
            "The k-booking is the maximum number of intervals covering the same instant. Coverage only changes when an interval starts or ends, so it is enough to test every endpoint.\n\nAppend the new booking [5, 15) to the three already stored: [10, 20), [50, 60) and [10, 40).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "bookings",
              values: ["[10, 20)", "[50, 60)", "[10, 40)", "[5, 15)"],
              states: { 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "new booking", value: "[5, 15)" },
                { name: "stored", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Collect and sort the endpoints",
          body:
            "Gather both ends of all four intervals - 10, 20, 50, 60, 40, 5, 15 - and sort them: 5, 10, 15, 20, 40, 50, 60.\n\nBetween two neighbours the coverage is constant, so one test per point covers every region.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "points (sorted)",
              values: [5, 10, 15, 20, 40, 50, 60],
            },
          ],
        },
        {
          title: "t = 5: only the new booking",
          body:
            "For t = 5, test each interval with `s <= t < e`: [10, 20) fails (10 ≤ 5 is false), [50, 60) fails, [10, 40) fails, and [5, 15) passes (5 ≤ 5 < 15).\n\nOne interval covers 5, so `count = 1` and `best = max(0, 1) = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bookings",
              values: ["[10, 20)", "[50, 60)", "[10, 40)", "[5, 15)"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "[10, 20)", value: "10 ≤ 5 ✗" },
                { name: "[50, 60)", value: "50 ≤ 5 ✗" },
                { name: "[10, 40)", value: "10 ≤ 5 ✗" },
                { name: "[5, 15)", value: "5 ≤ 5 < 15 ✓" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "t = 10: three bookings stack",
          body:
            "At t = 10: [10, 20) passes (10 ≤ 10 < 20), [50, 60) fails, [10, 40) passes and [5, 15) passes (5 ≤ 10 < 15).\n\nThree intervals cover 10, so `count = 3` and `best = max(1, 3) = 3`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "bookings",
              values: ["[10, 20)", "[50, 60)", "[10, 40)", "[5, 15)"],
              states: { 0: "found", 1: "muted", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "[10, 20)", value: "10 ≤ 10 < 20 ✓" },
                { name: "[50, 60)", value: "50 ≤ 10 ✗" },
                { name: "[10, 40)", value: "10 ≤ 10 < 40 ✓" },
                { name: "[5, 15)", value: "5 ≤ 10 < 15 ✓" },
                { name: "count", value: "1 + 1 + 1 = 3" },
                { name: "best = max(1, 3)", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "t = 15: the new booking has ended",
          body:
            "At t = 15: [10, 20) passes, [50, 60) fails, [10, 40) passes, and [5, 15) now fails - 15 < 15 is false, because the interval is half-open and its end is excluded.\n\n`count = 2`, and `best = max(3, 2)` stays 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "bookings",
              values: ["[10, 20)", "[50, 60)", "[10, 40)", "[5, 15)"],
              states: { 0: "found", 1: "muted", 2: "found", 3: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "[10, 20)", value: "10 ≤ 15 < 20 ✓" },
                { name: "[10, 40)", value: "10 ≤ 15 < 40 ✓" },
                { name: "[5, 15)", value: "15 < 15 ✗" },
                { name: "count", value: "2" },
                { name: "best (unchanged)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The remaining points 20, 40, 50, 60 only see 1 or 0 intervals, so the maximum over all regions is 3 - the answer after this booking.\n\nTesting every point against every interval costs O(n²) per book: fine for a demo, slow for a real calendar.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [5, 10, 15, 20, 40, 50, 60],
              states: { 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "peak inside [10, 15)" },
          ],
        },
      ],
    },
    {
      id: "sweep-counter",
      name: "Sweep with a counter",
      tagline: "+1 at every start, -1 at every end: the running count during one sorted sweep is the overlap.",
      time: "O(n log n) per book",
      space: "O(n)",
      pseudocode: [
        "events[start] += 1",
        "events[end] -= 1",
        "count = best = 0",
        "for t in sorted(events):",
        "    count += events[t]",
        "    best = max(best, count)",
        "return best",
      ],
      code: `def book(self, start, end):
    self.events[start] = self.events.get(start, 0) + 1
    self.events[end] = self.events.get(end, 0) - 1
    count = best = 0
    for t in sorted(self.events):
        count += self.events[t]
        best = max(best, count)
    return best`,
      steps: [
        {
          title: "+1 at the start of [5, 15)",
          body:
            "A sweep needs only the changes: +1 where a booking starts. The map already holds [10, 20), [50, 60) and [10, 40) from earlier calls; adding the start of [5, 15) gives entries at 5, 10 and 50.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "events (starts added)",
              entries: [
                { key: "5", value: "+1", state: "new" },
                { key: "10", value: "+2" },
                { key: "50", value: "+1" },
              ],
            },
            { kind: "vars", items: [{ name: "new booking", value: "[5, 15)" }] },
          ],
        },
        {
          title: "−1 at its end",
          body:
            "The end 15 contributes −1. Now every boundary of the four bookings is in the map: 5:+1, 10:+2, 15:−1, 20:−1, 50:+1, 60:−1.\n\nRepeated times are merged - 10 carries +2 because two bookings start there.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "events (complete)",
              entries: [
                { key: "5", value: "+1" },
                { key: "10", value: "+2" },
                { key: "15", value: "−1", state: "new" },
                { key: "20", value: "−1" },
                { key: "50", value: "+1" },
                { key: "60", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "Sort the boundaries",
          body:
            "Sweep the keys left to right: 5, 10, 15, 20, 50, 60. A running `count` adds each delta, so it equals the number of bookings covering the region that opens at that time.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "times (sorted)",
              values: [5, 10, 15, 20, 50, 60],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "t = 5: count = 0 + 1 = 1",
          body:
            "Apply the delta at 5: `count = 0 + 1 = 1`, then `best = max(0, 1) = 1`.\n\nThe region [5, 10) is covered by one booking.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "times (sorted)",
              values: [5, 10, 15, 20, 50, 60],
              states: { 0: "active" },
            },
            { kind: "calc", label: "count += events[5]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best = max(0, 1)", value: "1", state: "found" }] },
          ],
        },
        {
          title: "t = 10: count = 1 + 2 = 3",
          body:
            "At 10 two bookings start, delta +2: `count = 1 + 2 = 3` and `best = max(1, 3) = 3`.\n\n[5, 15), [10, 20) and [10, 40) all cover [10, 15) - the first triple.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "times (sorted)",
              values: [5, 10, 15, 20, 50, 60],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", label: "count += events[10]", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "best = max(1, 3)", value: "3", state: "found" }] },
          ],
        },
        {
          title: "t = 15: count = 3 − 1 = 2",
          body:
            "[5, 15) ends at 15: `count = 3 − 1 = 2`, and `best = max(3, 2)` stays 3.\n\nThe rest of the sweep gives 1 at 20, 2 at 50 and 1 at 60 - never above 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "times (sorted)",
              values: [5, 10, 15, 20, 50, 60],
              states: { 1: "visited", 2: "active" },
            },
            { kind: "calc", label: "count += events[15]", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best (unchanged)", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The maximum running count during the sweep is the k-booking: 3.\n\nOne sort plus one pass per booking is O(n log n) - better than rescanning every point against every interval.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [5, 10, 15, 20, 50, 60],
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) per book" },
          ],
        },
      ],
    },
    {
      id: "incremental-sweep",
      name: "Incremental sweep",
      tagline: "Keep the sorted boundaries and their counts between calls - each booking just increments a slice.",
      time: "O(n) per book",
      space: "O(n)",
      pseudocode: [
        "i = bisect_left(points, start)",
        "insert start (with the count before it) if new",
        "j = bisect_left(points, end)",
        "insert end (with the count before it) if new",
        "for k in range(i, j):",
        "    counts[k] += 1",
        "    best = max(best, counts[k])",
        "return best",
      ],
      code: `import bisect

class MyCalendarThree:
    def __init__(self):
        self.points = []   # sorted boundary times
        self.counts = []   # count on [points[k], points[k+1])
        self.best = 0

    def book(self, start, end):
        i = bisect.bisect_left(self.points, start)
        if i == len(self.points) or self.points[i] != start:
            self.points.insert(i, start)
            self.counts.insert(i, self.counts[i - 1] if i else 0)
        j = bisect.bisect_left(self.points, end)
        if j == len(self.points) or self.points[j] != end:
            self.points.insert(j, end)
            self.counts.insert(j, self.counts[j - 1] if j else 0)
        for k in range(i, j):
            self.counts[k] += 1
            self.best = max(self.best, self.counts[k])
        return self.best`,
      steps: [
        {
          title: "Keep the sweep, not just the events",
          body:
            "`points` stays sorted and `counts[k]` is the number of bookings covering the region [points[k], points[k+1]). Every booking is +1 on a contiguous range, so the k-booking is simply the largest value ever stored in `counts`.\n\nState after the first three bookings: best = 2. Now [5, 15) arrives.",
          pseudoLine: 1,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [10, 20, 40, 50, 60],
            },
            {
              kind: "array",
              label: "counts",
              values: [2, 1, 0, 1, 0],
              indexLabels: [10, 20, 40, 50, 60],
              caption: "counts[k] applies to [points[k], points[k+1])",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2" },
                { name: "new booking", value: "[5, 15)" },
              ],
            },
          ],
        },
        {
          title: "Where does 5 fit?",
          body:
            "`bisect_left(points, 5)` compares against the sorted boundaries and returns index 0 - 5 is smaller than every stored point.\n\nAn index alone does not tell us whether the point is new; that needs a comparison with `points[i]`.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [10, 20, 40, 50, 60],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "bisect_left(points, 5)", value: "0" }] },
          ],
        },
        {
          title: "5 is new → insert it",
          body:
            "`points[0] = 10 ≠ 5`, so 5 is inserted at index 0. Its count is inherited from the region just before it - there is none, so the carried value is 0.\n\n`points` becomes [5, 10, 20, 40, 50, 60] and `counts` becomes [0, 2, 1, 0, 1, 0].",
          pseudoLine: 2,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [5, 10, 20, 40, 50, 60],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "counts",
              values: [0, 2, 1, 0, 1, 0],
              states: { 0: "found" },
              indexLabels: [5, 10, 20, 40, 50, 60],
            },
            { kind: "vars", items: [{ name: "counts[i-1] if i else 0", value: "0" }] },
          ],
        },
        {
          title: "Where does 15 fit?",
          body:
            "`bisect_left` on the updated points looks for 15: it passes 5 and 10 and stops at 20, so `j = 2`.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [5, 10, 20, 40, 50, 60],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "vars", items: [{ name: "bisect_left(points, 15)", value: "2" }] },
          ],
        },
        {
          title: "Insert 15 with the count 2",
          body:
            "15 is not in `points`, so insert it at index 2. The region before it is [10, 20), covered by 2 bookings, so the new entry carries 2.\n\n`counts` becomes [0, 2, 2, 1, 0, 1, 0] - still before adding the new booking itself.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "points",
              values: [5, 10, 15, 20, 40, 50, 60],
              states: { 2: "found" },
            },
            {
              kind: "array",
              label: "counts",
              values: [0, 2, 2, 1, 0, 1, 0],
              states: { 2: "found" },
              indexLabels: [5, 10, 15, 20, 40, 50, 60],
            },
            { kind: "vars", items: [{ name: "counts[j-1] = counts[1]", value: "2", state: "active" }] },
          ],
        },
        {
          title: "k = 0: counts[0] = 0 + 1 = 1",
          body:
            "The booking [5, 15) adds 1 to every region from index `i = 0` up to (not including) `j = 2`. Start with k = 0: `counts[0] = 0 + 1 = 1`.\n\n`best = max(2, 1)` stays 2.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [1, 2, 2, 1, 0, 1, 0],
              states: { 0: "active" },
              indexLabels: [5, 10, 15, 20, 40, 50, 60],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best (unchanged)", value: "2" }] },
          ],
        },
        {
          title: "k = 1: counts[1] = 2 + 1 = 3",
          body:
            "Next region: `counts[1] = 2 + 1 = 3`, so [10, 15) is covered three times. `best = max(2, 3) = 3` - a new maximum.\n\nThe loop stops at k = 2, so the region [15, 20) keeps its count 2.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [1, 3, 2, 1, 0, 1, 0],
              states: { 0: "visited", 1: "active" },
              indexLabels: [5, 10, 15, 20, 40, 50, 60],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best = max(2, 3)", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "`book` returns the largest count ever seen, 3.\n\nA dynamic segment tree over the same counts would make each booking O(log n) instead of O(n), at the cost of a lot more code.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "counts (final)",
              values: [1, 3, 2, 1, 0, 1, 0],
              states: { 1: "found" },
              indexLabels: [5, 10, 15, 20, 40, 50, 60],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) per book · O(n) space" },
          ],
        },
      ],
    },
  ],
};
