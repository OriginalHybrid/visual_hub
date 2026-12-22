import type { Lesson } from "../../lib/types";

export const myCalendarII: Lesson = {
  question: 731,
  statement:
    "Design a calendar where `book(start, end)` stores the half-open interval [start, end) - but no instant may ever be covered by three bookings. Return true and store the booking if the calendar stays at most double-booked; otherwise return false and store nothing.",
  example: {
    input:
      'operations = ["MyCalendarTwo", "book", "book", "book", "book", "book", "book"], args = [[], [10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]]',
    output: "[null, true, true, true, false, true, true]",
    explanation:
      "The fourth booking [5, 15) lands on the region [10, 20) that is already double-booked, so it is rejected. Every other booking keeps the calendar at most double-booked.",
  },
  tags: ["Array", "Binary Search", "Design", "Segment Tree", "Ordered Set"],
  approaches: [
    {
      id: "pairwise-triple-check",
      name: "Check every pair",
      tagline: "Keep all bookings and rebuild every double-booked region from scratch for each new one.",
      time: "O(n²) per book",
      space: "O(n)",
      pseudocode: [
        "for each pair (a, b) of booked intervals:",
        "    lo, hi = max(a.start, b.start), min(a.end, b.end)",
        "    if lo < hi and new overlaps [lo, hi):",
        "        return False",
        "calendar.append(new)",
        "return True",
      ],
      code: `def book(self, start, end):
    for i in range(len(self.calendar)):
        for j in range(i + 1, len(self.calendar)):
            a, b = self.calendar[i], self.calendar[j]
            lo, hi = max(a[0], b[0]), min(a[1], b[1])
            if lo < hi and start < hi and end > lo:
                return False
    self.calendar.append((start, end))
    return True`,
      steps: [
        {
          title: "No instant may be booked three times",
          body:
            "A booking [start, end) is legal while every instant stays covered by at most two bookings. Keep every accepted interval in `calendar`; for a new one, look for a region that two old bookings already share - if the new booking touches that region, it would become the third layer.\n\nState before this call: `[10, 20)`, `[50, 60)` and `[10, 40)` are booked, and `[5, 15)` arrives. That leaves 3 old pairs to examine.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "calendar",
              values: ["[10, 20)", "[50, 60)", "[10, 40)"],
            },
            {
              kind: "vars",
              items: [
                { name: "new booking", value: "[5, 15)" },
                { name: "pairs to check", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pair 1: [10, 20) and [50, 60)",
          body:
            "Take `i = 0, j = 1`. The region they share starts at the later start and ends at the earlier end: `lo = max(10, 50)` and `hi = min(20, 60)`.\n\nCompute both numbers first - the verdict comes in the next step.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "calendar",
              values: ["[10, 20)", "[50, 60)", "[10, 40)"],
              states: { 0: "active", 1: "compare", 2: "muted" },
              connectors: [{ from: 0, to: 1, label: "shared region?", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "lo = max(10, 50)", value: "50" },
                { name: "hi = min(20, 60)", value: "20" },
              ],
            },
          ],
        },
        {
          title: "50 < 20 is false → no shared region",
          body:
            "`lo < hi` asks whether the shared region is non-empty: `50 < 20` is false. [10, 20) ends before [50, 60) begins, so this pair is disjoint and no triple can hide here.\n\nSkip the pair - the new interval is never even compared.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "calendar",
              values: ["[10, 20)", "[50, 60)", "[10, 40)"],
              states: { 0: "visited", 1: "out", 2: "muted" },
            },
            {
              kind: "calc",
              left: "50",
              op: "<",
              right: "20",
              result: "False",
              verdictText: "empty region → skip this pair",
            },
          ],
        },
        {
          title: "Pair 2: [10, 20) and [10, 40)",
          body:
            "Next pair: `i = 0, j = 2`. Now `lo = max(10, 10) = 10` and `hi = min(20, 40) = 20`.\n\nThe candidate shared region is [10, 20) - both numbers are on screen before we test it.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "calendar",
              values: ["[10, 20)", "[50, 60)", "[10, 40)"],
              states: { 0: "active", 1: "muted", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "shared region?", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "lo = max(10, 10)", value: "10" },
                { name: "hi = min(20, 40)", value: "20" },
              ],
            },
          ],
        },
        {
          title: "10 < 20 is true → test the new booking",
          body:
            "The shared region is non-empty: `10 < 20` is true. Now check the new booking [5, 15) against it - it must start before 20 and end after 10 to touch the region.\n\n`5 < 20` is true and `15 > 10` is true: all conditions hold, so [5, 15) would cover part of [10, 20).",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "calendar",
              values: ["[10, 20)", "[50, 60)", "[10, 40)"],
              states: { 0: "active", 1: "out", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "shared [10, 20)", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "10",
              op: "<",
              right: "20",
              result: "True",
              verdictText: "shared region [10, 20) is non-empty",
            },
            {
              kind: "vars",
              items: [
                { name: "start < hi", value: "5 < 20 ✓" },
                { name: "end > lo", value: "15 > 10 ✓" },
              ],
            },
          ],
        },
        {
          title: "Triple overlap → return False",
          body:
            "Three bookings would cover [10, 20): the two old ones and [5, 15). Reject the new booking and return `False`.\n\nNothing is appended - the calendar is unchanged, and the third pair is never examined thanks to the early return.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "calendar",
              values: ["[10, 20)", "[50, 60)", "[10, 40)"],
              states: { 0: "found", 1: "out", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "double-booked", tone: "mint" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "False",
              sub: "[5, 15) would be the third layer",
            },
          ],
        },
      ],
    },
    {
      id: "sweep-counter",
      name: "Sweep with a counter",
      tagline: "Turn every interval into +1 at its start and -1 at its end, then sweep the timeline once.",
      time: "O(n log n) per book",
      space: "O(n)",
      pseudocode: [
        "events = {}",
        "for s, e in calendar + [new]:",
        "    events[s] += 1",
        "    events[e] -= 1",
        "count = best = 0",
        "for t in sorted(events):",
        "    count += events[t]",
        "    best = max(best, count)",
        "if best >= 3:",
        "    return False",
        "calendar.append(new)",
        "return True",
      ],
      code: `def book(self, start, end):
    events = {}
    for s, e in self.calendar + [(start, end)]:
        events[s] = events.get(s, 0) + 1
        events[e] = events.get(e, 0) - 1
    count = best = 0
    for t in sorted(events):
        count += events[t]
        best = max(best, count)
    if best >= 3:
        return False
    self.calendar.append((start, end))
    return True`,
      steps: [
        {
          title: "Each booking is two events",
          body:
            "A booking [s, e) adds 1 to the coverage at `s` and removes it at `e`. Store the net change per time in a map: every interval contributes `+1` at its start.\n\nAfter the starts of [10, 20), [50, 60), [10, 40) and the new [5, 15), the map holds three entries.",
          pseudoLine: 3,
          codeLine: 4,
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
            {
              kind: "vars",
              items: [
                { name: "new booking", value: "[5, 15)" },
                { name: "bookings", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Every end removes one layer",
          body:
            "The ends contribute `-1` each: 20, 60 and 15. The map now holds the complete event list - the coverage changes only at these six times.\n\nRepeated times are already merged: 10 carries `+2` because two bookings start there.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "events (complete)",
              entries: [
                { key: "5", value: "+1" },
                { key: "10", value: "+2" },
                { key: "15", value: "−1", state: "new" },
                { key: "20", value: "−1", state: "new" },
                { key: "50", value: "+1" },
                { key: "60", value: "−1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort the boundary times",
          body:
            "Sorting the keys gives the timeline left to right: 5, 10, 15, 20, 50, 60. One sweep with a running counter is enough to find the busiest instant.\n\nBecause the deltas at equal times are summed in the map, a start and an end at the same time cancel automatically.",
          pseudoLine: 6,
          codeLine: 7,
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
            "Start the sweep. At t = 5 the delta is +1: `count = 0 + 1 = 1`, and `best = max(0, 1) = 1`.\n\nOne booking covers the region that starts here.",
          pseudoLine: 7,
          codeLine: 8,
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
            "At t = 10 two more bookings begin (delta +2), so `count = 1 + 2 = 3` and `best = max(1, 3) = 3`.\n\nThree bookings - [5, 15), [10, 20) and [10, 40) - cover the region starting at 10.",
          pseudoLine: 7,
          codeLine: 8,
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
            "At t = 15 the booking [5, 15) ends: `count = 3 − 1 = 2`, and `best = max(3, 2)` stays 3.\n\nThe rest of the sweep (20 → 1, 50 → 2, 60 → 1) never climbs above 3, so the maximum is settled.",
          pseudoLine: 7,
          codeLine: 8,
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
          title: "best = 3 ≥ 3 → reject",
          body:
            "Compare the maximum coverage with the limit: `3 ≥ 3` is true, so some instant would be booked three times. The booking is refused.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdictText: "a triple booking exists",
            },
          ],
        },
        {
          title: "Return False",
          body:
            "`book` returns `False` and `calendar` keeps its three intervals. The whole check cost one sort plus one sweep - O(n log n) per booking.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "calendar (unchanged)",
              values: ["[10, 20)", "[50, 60)", "[10, 40)"],
            },
            { kind: "answer", label: "return", value: "False", sub: "triple booking would occur" },
          ],
        },
      ],
    },
    {
      id: "two-interval-lists",
      name: "Two interval lists",
      tagline: "Remember the double-booked regions once, then every new booking is a single scan of two short lists.",
      time: "O(n) per book",
      space: "O(n)",
      pseudocode: [
        "for lo, hi in overlaps:",
        "    if start < hi and end > lo:",
        "        return False",
        "for lo, hi in calendar:",
        "    if start < hi and end > lo:",
        "        overlaps.append((max(start, lo), min(end, hi)))",
        "calendar.append(new)",
        "return True",
      ],
      code: `def book(self, start, end):
    for lo, hi in self.overlaps:
        if start < hi and end > lo:
            return False
    for lo, hi in self.calendar:
        if start < hi and end > lo:
            self.overlaps.append((max(start, lo), min(end, hi)))
    self.calendar.append((start, end))
    return True`,
      steps: [
        {
          title: "Two lists, one invariant",
          body:
            "Keep `calendar` with every accepted interval and `overlaps` with every region already covered twice. The invariant: a new booking is legal exactly when it misses every region in `overlaps`.\n\nState: [10, 20) and [50, 60) are booked, nothing is double-booked yet, and [10, 40) arrives.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "calendar",
              values: ["[10, 20)", "[50, 60)"],
            },
            {
              kind: "hash",
              label: "overlaps",
              entries: [],
              emptyHint: "no region is booked twice yet",
            },
            { kind: "vars", items: [{ name: "new booking", value: "[10, 40)" }] },
          ],
        },
        {
          title: "The overlap list is empty",
          body:
            "The first loop only rejects; with `overlaps = []` its body never runs, so [10, 40) cannot conflict with a double-booking that does not exist.\n\nMove on to the second loop, which builds new overlap regions.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "overlaps",
              entries: [],
              emptyHint: "loop body skipped",
            },
            {
              kind: "vars",
              items: [
                { name: "start < hi and end > lo", value: "never tested" },
                { name: "conflict", value: "none" },
              ],
            },
          ],
        },
        {
          title: "Scan the calendar: [10, 20) vs [10, 40)",
          body:
            "For each accepted booking, check two conditions: does the new one start before the old one ends, and end after it starts?\n\n`10 < 20` is true and `40 > 10` is true - the two intervals really overlap.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "calendar",
              values: ["[10, 20)", "[50, 60)"],
              states: { 0: "active", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "start < hi", value: "10 < 20 ✓" },
                { name: "end > lo", value: "40 > 10 ✓" },
              ],
            },
          ],
        },
        {
          title: "Record the shared region",
          body:
            "Their intersection runs from `max(10, 10) = 10` to `min(40, 20) = 20`, so [10, 20) becomes the first region booked twice.\n\nAppend it to `overlaps`: any later booking that touches it is rejected immediately.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "calendar",
              values: ["[10, 20)", "[50, 60)"],
              states: { 0: "visited", 1: "muted" },
            },
            {
              kind: "hash",
              label: "overlaps",
              entries: [{ key: "[10, 20)", value: "booked twice", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "max(10, 10)", value: "10" },
                { name: "min(40, 20)", value: "20" },
              ],
            },
          ],
        },
        {
          title: "Next: [50, 60) vs [10, 40)",
          body:
            "Now the old booking [50, 60): `10 < 60` is true, but `40 > 50` is false - the new interval ends before this one starts.\n\nThe second condition fails, so there is no overlap and nothing is appended.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "calendar",
              values: ["[10, 20)", "[50, 60)"],
              states: { 0: "visited", 1: "compare" },
            },
            { kind: "calc", left: "40", op: ">", right: "50", result: "False", verdictText: "disjoint → skip" },
            {
              kind: "vars",
              items: [{ name: "start < hi", value: "10 < 60 ✓" }],
            },
          ],
        },
        {
          title: "Accept the booking",
          body:
            "No conflicts were found, so [10, 40) is appended to `calendar` and `book` returns `True`.\n\n`overlaps` stays [[10, 20)] - the only double-booked region so far.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "calendar",
              values: ["[10, 20)", "[50, 60)", "[10, 40)"],
              states: { 2: "found" },
            },
            {
              kind: "hash",
              label: "overlaps",
              entries: [{ key: "[10, 20)", value: "booked twice" }],
            },
            { kind: "vars", items: [{ name: "returned", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Next call: [5, 15) arrives",
          body:
            "Now `book(5, 15)`. The first loop runs over `overlaps = [[10, 20)]`: `5 < 20` is true and `15 > 10` is true.\n\nBoth conditions hold - the new booking would cover part of a region that is already booked twice.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "calendar",
              values: ["[10, 20)", "[50, 60)", "[10, 40)"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            {
              kind: "hash",
              label: "overlaps",
              entries: [{ key: "[10, 20)", value: "booked twice", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "start < hi", value: "5 < 20 ✓" },
                { name: "end > lo", value: "15 > 10 ✓" },
              ],
            },
          ],
        },
        {
          title: "Triple → return False",
          body:
            "The early return fires: `book` returns `False` without touching either list.\n\nChecking `overlaps` first is what makes this fast - a conflict is caught before any new intersections are computed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "overlaps",
              entries: [{ key: "[10, 20)", value: "conflict!", state: "found" }],
            },
            { kind: "answer", label: "return", value: "False", sub: "[5, 15) rejected in O(n)" },
          ],
        },
      ],
    },
  ],
};
