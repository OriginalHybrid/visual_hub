import type { Lesson } from "../../lib/types";

export const meetingRoomsII: Lesson = {
  question: 253,
  statement:
    "Given an array of meeting time intervals `intervals` where `intervals[i] = [start, end]`, return the minimum number of conference rooms required so that no two meetings in the same room overlap. A meeting ending at time `t` frees its room for a meeting that starts at `t`.",
  example: {
    input: "intervals = [[0, 30], [5, 10], [15, 20]]",
    output: "2",
    explanation:
      "[0, 30] overlaps both other meetings, while [5, 10] and [15, 20] do not overlap each other - so 2 rooms are both necessary and enough.",
  },
  tags: ["Array", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "brute-overlap-count",
      name: "Brute force overlap count",
      tagline: "At every start time, count how many meetings are running - the busiest moment is the room count.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "counts = []",
        "for s, e in intervals:",
        "    active = 0",
        "    for s2, e2 in intervals:",
        "        if s2 <= s < e2:",
        "            active += 1",
        "    counts.append(active)",
        "return max(counts)",
      ],
      code: `def min_meeting_rooms(intervals):
    counts = []
    for s, e in intervals:
        active = 0
        for s2, e2 in intervals:
            if s2 <= s < e2:
                active += 1
        counts.append(active)
    return max(counts)`,
      steps: [
        {
          title: "Rooms = the busiest moment",
          body:
            "At any instant, every meeting that has started but not ended needs its own room. So the answer is **the maximum number of meetings running at the same time** - and that maximum can only first appear at a start time.\n\nThe brute force visits each meeting's start `s` and counts every meeting `[s2, e2]` with `s2 ≤ s < e2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "intervals", values: ["[0, 30]", "[5, 10]", "[15, 20]"] },
            { kind: "vars", items: [{ name: "n", value: "3" }, { name: "counts", value: "[]" }] },
          ],
        },
        {
          title: "t = 0: only A is running",
          body:
            "Take meeting A = `[0, 30]` and test every meeting against the instant `t = 0`: a meeting is running when `s2 ≤ 0 < e2`.\n\nA passes (`0 ≤ 0 < 30`); B fails (`5 ≤ 0` is false) and C fails (`15 ≤ 0` is false) - they have not started yet. So `active = 1`, and `counts` becomes `[1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "t", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: "0" },
                { name: "A [0,30]", value: "0 ≤ 0 < 30 ✓" },
                { name: "B [5,10]", value: "5 ≤ 0 ✗" },
                { name: "C [15,20]", value: "15 ≤ 0 ✗" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "one overlap → active = 1" },
          ],
        },
        {
          title: "t = 5: A is still running",
          body:
            "Move to meeting B = `[5, 10]` and use its start, `t = 5`. Check A first: `0 ≤ 5 < 30` is true - A has been running since time 0.\n\nSo `active` grows from 0 to 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "compare", 1: "active", 2: "muted" },
              pointers: [{ name: "t", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: "5" },
                { name: "A [0,30]", value: "0 ≤ 5 < 30 ✓" },
                { name: "B [5,10]", value: "checking now" },
                { name: "C [15,20]", value: "15 ≤ 5 ✗" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "A overlaps t = 5" },
          ],
        },
        {
          title: "B starts at 5 too → active = 2",
          body:
            "Now check B itself: `5 ≤ 5 < 10` is true - a meeting counts from its own start time. Add it: `active = 1 + 1 = 2`.\n\nC still has not started, so the count at `t = 5` is 2, and `counts` becomes `[1, 2]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "compare", 1: "active", 2: "muted" },
              pointers: [{ name: "t", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: "5" },
                { name: "A [0,30]", value: "0 ≤ 5 < 30 ✓" },
                { name: "B [5,10]", value: "5 ≤ 5 < 10 ✓" },
                { name: "C [15,20]", value: "15 ≤ 5 ✗" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "two meetings overlap at t = 5" },
          ],
        },
        {
          title: "t = 15: B is gone, C starts",
          body:
            "Last meeting C = `[15, 20]`, so `t = 15`. A still runs (`0 ≤ 15 < 30`), B does not (`15 < 10` is false - it ended at 10), C does (`15 ≤ 15 < 20`).\n\nTwo increments: 0 → 1 for A, then 1 → 2 for C. `counts` becomes `[1, 2, 2]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "compare", 1: "out", 2: "active" },
              pointers: [{ name: "t", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: "15" },
                { name: "A [0,30]", value: "0 ≤ 15 < 30 ✓" },
                { name: "B [5,10]", value: "15 < 10 ✗ ended" },
                { name: "C [15,20]", value: "15 ≤ 15 < 20 ✓" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "same peak, not higher" },
          ],
        },
        {
          title: "Return max(counts) = 2",
          body:
            "The counts are `[1, 2, 2]`; the maximum is 2. Between 5 and 10 two meetings overlap, and no moment ever needs more - so 2 rooms are enough.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Every start time rescans every meeting: n starts × n meetings = O(n²) checks. Fine for a demo, slow for a calendar.",
          },
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [1, 2, 2],
              states: { 0: "muted", 1: "found", 2: "found" },
              indexLabels: ["t=0", "t=5", "t=15"],
            },
            { kind: "answer", label: "return", value: "2", sub: "max overlap at t = 5" },
          ],
        },
      ],
    },
    {
      id: "sort-start-end",
      name: "Sort starts and ends",
      tagline: "Merge two sorted timelines: a start before the earliest end needs a room, an end before it frees one.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "starts = sorted start times",
        "ends = sorted end times",
        "s = e = 0; rooms = 0; best = 0",
        "while s < len(starts):",
        "    if starts[s] < ends[e]:",
        "        rooms += 1",
        "        best = max(best, rooms)",
        "        s += 1",
        "    else:",
        "        rooms -= 1",
        "        e += 1",
        "return best",
      ],
      code: `def min_meeting_rooms(intervals):
    starts = sorted(s for s, e in intervals)
    ends = sorted(e for s, e in intervals)
    s = e = 0
    rooms = best = 0
    while s < len(starts):
        if starts[s] < ends[e]:
            rooms += 1
            best = max(best, rooms)
            s += 1
        else:
            rooms -= 1
            e += 1
    return best`,
      steps: [
        {
          title: "Split into two timelines",
          body:
            "Every meeting contributes one start and one end. Sort the two lists separately: `starts = [0, 5, 15]` and `ends = [10, 20, 30]`.\n\nThe schedule is now a merge of two sorted streams - the next event is always the smaller of `starts[s]` and `ends[e]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "starts (sorted)",
              values: [0, 5, 15],
              pointers: [{ name: "s", index: 0 }],
            },
            {
              kind: "array",
              label: "ends (sorted)",
              values: [10, 20, 30],
              pointers: [{ name: "e", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "rooms", value: "0" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "Compare 0 < 10",
          body:
            "First event: the smallest start, 0, against the smallest end, 10. `0 < 10` - a meeting starts before any running meeting has ended.\n\nSo this meeting cannot reuse a room; it needs a new one.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts (sorted)",
              values: [0, 5, 15],
              states: { 0: "active" },
              pointers: [{ name: "s", index: 0 }],
            },
            {
              kind: "array",
              label: "ends (sorted)",
              values: [10, 20, 30],
              states: { 0: "compare" },
              pointers: [{ name: "e", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "<", right: "10", result: "True", verdictText: "start comes first → need a room" },
          ],
        },
        {
          title: "Acquire: rooms = 1",
          body:
            "Increment the room counter: `rooms = 0 + 1 = 1`, then `best = max(0, 1) = 1`, and advance `s` to the next start.\n\nOne room is now in use.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "starts (sorted)",
              values: [0, 5, 15],
              states: { 0: "visited" },
              pointers: [{ name: "s", index: 1 }],
            },
            {
              kind: "array",
              label: "ends (sorted)",
              values: [10, 20, 30],
              pointers: [{ name: "e", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "rooms in use" },
            { kind: "vars", items: [{ name: "rooms", value: "1" }, { name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Compare 5 < 10",
          body:
            "Next event: start 5 against the earliest end 10. `5 < 10` again - the second meeting also begins before any room frees.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts (sorted)",
              values: [0, 5, 15],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "s", index: 1 }],
            },
            {
              kind: "array",
              label: "ends (sorted)",
              values: [10, 20, 30],
              states: { 0: "compare" },
              pointers: [{ name: "e", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "<", right: "10", result: "True", verdictText: "still no room free" },
          ],
        },
        {
          title: "Acquire again: rooms = 2",
          body:
            "`rooms = 1 + 1 = 2` and `best = max(1, 2) = 2`, then `s` moves to 2.\n\nBetween 5 and 10 two meetings run at once - this is the peak.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "starts (sorted)",
              values: [0, 5, 15],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "s", index: 2 }],
            },
            {
              kind: "array",
              label: "ends (sorted)",
              values: [10, 20, 30],
              pointers: [{ name: "e", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "both meetings running" },
            { kind: "vars", items: [{ name: "rooms", value: "2" }, { name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Compare 15 < 10",
          body:
            "Next start is 15, but the earliest end is still 10: `15 < 10` is false. For the first time an end comes before a start - the meeting that began at 0 is over, so its room is free.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts (sorted)",
              values: [0, 5, 15],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "s", index: 2 }],
            },
            {
              kind: "array",
              label: "ends (sorted)",
              values: [10, 20, 30],
              states: { 0: "compare" },
              pointers: [{ name: "e", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "15", op: "<", right: "10", result: "False", verdictText: "an end comes first → free a room" },
          ],
        },
        {
          title: "Release: rooms = 1",
          body:
            "The else-branch runs: `rooms = 2 - 1 = 1` and `e` moves to the next end, 20.\n\nNote that `s` did not move - start 15 has not been processed yet, we only matched it with the freed room.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "starts (sorted)",
              values: [0, 5, 15],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "s", index: 2 }],
            },
            {
              kind: "array",
              label: "ends (sorted)",
              values: [10, 20, 30],
              states: { 0: "out" },
              pointers: [{ name: "e", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "one room released" },
            { kind: "vars", items: [{ name: "rooms", value: "1" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "Compare 15 < 20",
          body:
            "Now `starts[s] = 15` against `ends[e] = 20`: `15 < 20` is true. The next meeting starts before the next end, so a room is needed again.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "starts (sorted)",
              values: [0, 5, 15],
              states: { 2: "active" },
              pointers: [{ name: "s", index: 2 }],
            },
            {
              kind: "array",
              label: "ends (sorted)",
              values: [10, 20, 30],
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "e", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "15", op: "<", right: "20", result: "True", verdictText: "need a room again" },
          ],
        },
        {
          title: "Acquire: rooms = 2, best stays 2",
          body:
            "`rooms = 1 + 1 = 2` and `best = max(2, 2) = 2`. Then `s` becomes 3 and the while loop ends (`s < 3` fails).\n\nNo moment ever needed a third room.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "starts (sorted)",
              values: [0, 5, 15],
              states: { 2: "visited" },
              pointers: [{ name: "s", index: 2 }],
            },
            {
              kind: "array",
              label: "ends (sorted)",
              values: [10, 20, 30],
              states: { 0: "out" },
              pointers: [{ name: "e", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "second room in use" },
            { kind: "vars", items: [{ name: "rooms", value: "2" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Every start was matched against the ends in order, and `best` never dropped below the true peak. Both lists are sorted once - O(n log n) time, O(n) space for the two arrays.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "starts (final)",
              values: [0, 5, 15],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "ends (final)",
              values: [10, 20, 30],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "min-heap-end-times",
      name: "Min-heap of end times",
      tagline: "Keep one end time per busy room in a heap: reuse the room with the earliest end, otherwise open a new one.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort intervals by start time",
        "heap = [end of the first meeting]",
        "for start, end in the remaining meetings:",
        "    if heap[0] <= start:",
        "        heappop(heap)        # that room is free - reuse it",
        "    heappush(heap, end)      # occupy a room until end",
        "return len(heap)",
      ],
      code: `import heapq
def min_meeting_rooms(intervals):
    intervals.sort(key=lambda x: x[0])
    heap = [intervals[0][1]]
    for start, end in intervals[1:]:
        if heap[0] <= start:
            heapq.heappop(heap)
        heapq.heappush(heap, end)
    return len(heap)`,
      steps: [
        {
          title: "One end time per room",
          body:
            "The heap is the set of rooms in use: each entry is the time its meeting ends, so `heap[0]` is always the **soonest** room to free.\n\nSort the meetings by start and push the first end (30) - one room is busy until 30.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted by start)",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "min-heap of end times",
              values: [30],
              pointers: [{ name: "min", index: 0 }],
              caption: "drawn sorted - the algorithm only ever reads index 0",
            },
            { kind: "vars", items: [{ name: "rooms in use", value: "1" }] },
          ],
        },
        {
          title: "Compare earliest end 30 ≤ 5",
          body:
            "Next meeting [5, 10] starts at 5. Look at the soonest end, 30: `30 ≤ 5` is false - no room frees before this meeting begins.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted by start)",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "min-heap of end times",
              values: [30],
              states: { 0: "compare" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "calc", left: "30", op: "≤", right: "5", result: "False", verdictText: "30 > 5 → no room is free" },
          ],
        },
        {
          title: "Push 10: two rooms",
          body:
            "No room could be reused, so this meeting opens a new one: push its end 10. The heap is `[10, 30]` - one entry per busy room, now 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted by start)",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "min-heap of end times",
              values: [10, 30],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "rooms in use", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Compare 10 ≤ 15",
          body:
            "Meeting [15, 20] starts at 15. The soonest end is now 10: `10 ≤ 15` is true - the room used by [5, 10] is already free by 15.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted by start)",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "min-heap of end times",
              values: [10, 30],
              states: { 0: "compare", 1: "visited" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "calc", left: "10", op: "≤", right: "15", result: "True", verdictText: "10 ≤ 15 → a room is free" },
          ],
        },
        {
          title: "Pop 10: reuse that room",
          body:
            "Remove the free room's end from the heap: `heappop` returns 10 and the heap becomes `[30]`. We are not adding a room - we recycle this one.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted by start)",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "visited", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "min-heap of end times",
              values: [30],
              states: { 0: "visited" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "freed room ends at", value: "10", state: "active" }] },
          ],
        },
        {
          title: "Push 20: still two rooms",
          body:
            "The reused room is now booked until 20: push 20 and the heap is `[20, 30]`. Its length - 2 - never dropped, because [0, 30] still occupies the other room.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "intervals (sorted by start)",
              values: ["[0, 30]", "[5, 10]", "[15, 20]"],
              states: { 0: "visited", 1: "out", 2: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "min-heap of end times",
              values: [20, 30],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "rooms in use", value: "2" }] },
          ],
        },
        {
          title: "Return len(heap) = 2",
          body:
            "The heap length is exactly the number of rooms that were ever in use simultaneously - the answer, 2.\n\nSorting is O(n log n); each meeting does at most one pop and one push, each O(log n). This is the usual interview answer.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "min-heap (final)",
              values: [20, 30],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
