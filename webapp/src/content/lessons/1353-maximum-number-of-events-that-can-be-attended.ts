import type { Lesson } from "../../lib/types";

export const maximumNumberOfEventsThatCanBeAttended: Lesson = {
  question: 1353,
  statement:
    "You are given `events`, where `events[i] = [startDay, endDay]`. You can attend event `i` on any single day `d` with `startDay <= d <= endDay`, but at most one event per day. Return the maximum number of events you can attend.",
  example: {
    input: "events = [[1,2],[2,3],[3,4],[1,2]]",
    output: "4",
    explanation:
      "Attend [1,2] on day 1, the other [1,2] on day 2, [2,3] on day 3 and [3,4] on day 4 - every event gets a day.",
  },
  tags: ["Array", "Greedy", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "earliest-deadline-scan",
      name: "Earliest deadline + day scan",
      tagline: "Sort by end day, then give each event the first free day inside its window.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "events.sort(key=end day)",
        "used = set()",
        "for start, end in events:",
        "    day = start",
        "    while day in used:",
        "        day += 1",
        "    if day <= end:",
        "        used.add(day)",
        "return len(used)",
      ],
      code: `def max_events(events):
    events.sort(key=lambda e: e[1])
    used = set()
    for start, end in events:
        day = start
        while day in used:
            day += 1
        if day <= end:
            used.add(day)
    return len(used)`,
      steps: [
        {
          title: "Earliest deadline first",
          body:
            "Attending an event is really a choice of **which day** to spend on it. The safe policy: handle events by their end day, because the event that expires first is the one that cannot wait.\n\nSorting gives `[1,2], [1,2], [2,3], [3,4]`. If two events could be swapped in an optimal schedule, swapping them into deadline order never attends fewer events - so this greedy order is optimal.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "events (sorted by end day)",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
            },
            { kind: "hash", label: "used", entries: [], emptyHint: "no day is taken yet" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "days taken", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Event [1,2]: day = 1",
          body:
            "Take the first event. Its window is days 1 to 2, so the earliest day it could use is `day = start = 1`.\n\nThe calendar below has one cell per day - nothing is taken yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 4],
              pointers: [{ name: "day", index: 0 }],
            },
            { kind: "hash", label: "used", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "event", value: "[1,2]" }, { name: "day", value: "1" }] },
          ],
        },
        {
          title: "Day 1 is free",
          body:
            "The `while` loop asks: is day 1 already in `used`? It is not, so the loop body never runs and `day` stays at 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "day", index: 0 }],
            },
            { kind: "hash", label: "used", entries: [], emptyHint: "1 is not taken" },
            {
              kind: "vars",
              items: [
                { name: "day", value: "1" },
                { name: "in used?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "1 ≤ 2 → take day 1",
          body:
            "Day 1 is inside the window [1, 2], so the `if` passes and we mark it taken. One event attended.\n\nFrom now on day 1 is burned - any event that could only use day 1 would be lost.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 4],
              states: { 0: "found" },
              pointers: [{ name: "day", index: 0 }],
            },
            { kind: "hash", label: "used", entries: [{ key: "1", value: "taken", state: "new" }] },
            { kind: "vars", items: [{ name: "days taken", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Second [1,2]: day 1 is taken",
          body:
            "The next event also starts at day 1. Now the `while` loop finds day 1 in `used`, so it bumps `day` to 2 - the first free day.\n\nDay 2 is still inside [1, 2], so this event survives.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 4],
              states: { 0: "out" },
              pointers: [{ name: "day", index: 1 }],
            },
            { kind: "hash", label: "used", entries: [{ key: "1", value: "taken" }] },
            {
              kind: "vars",
              items: [
                { name: "event", value: "[1,2]" },
                { name: "day", value: "1 → 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Take day 2",
          body: "`2 ≤ 2`, so day 2 is marked taken as well. Two overlapping events, two different days.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "day", index: 1 }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "1", value: "taken" },
                { key: "2", value: "taken", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "days taken", value: "2", state: "found" }] },
          ],
        },
        {
          title: "[2,3]: day 2 taken → 3",
          body:
            "This event could use days 2 or 3. Day 2 is already taken, so the scan moves on to day 3 - the earliest free day.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "day", index: 2 }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "1", value: "taken" },
                { key: "2", value: "taken" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "event", value: "[2,3]" },
                { name: "day", value: "2 → 3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Take day 3",
          body: "3 is within [2, 3], so day 3 joins the taken set.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "day", index: 2 }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "1", value: "taken" },
                { key: "2", value: "taken" },
                { key: "3", value: "taken", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "days taken", value: "3", state: "found" }] },
          ],
        },
        {
          title: "[3,4]: day 3 taken → 4",
          body:
            "The last event can use days 3 or 4. Day 3 is gone, day 4 is free - one more scan step and it lands there.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [{ name: "day", index: 3 }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "1", value: "taken" },
                { key: "2", value: "taken" },
                { key: "3", value: "taken" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "event", value: "[3,4]" },
                { name: "day", value: "3 → 4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Take day 4",
          body: "4 is within [3, 4]: every event found a day.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 4],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
              pointers: [{ name: "day", index: 3 }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "1", value: "taken" },
                { key: "2", value: "taken" },
                { key: "3", value: "taken" },
                { key: "4", value: "taken", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "days taken", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4 attended days",
          body:
            "`len(used) = 4` - all four events attended, which is the best possible here.\n\nThe weakness is the scan `while day in used`: with many overlapping events each event can walk over a long run of taken days, which is O(n²).",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Why this is the easy version",
            text: "n = 100,000 events that all overlap would make the inner scan walk millions of taken days. The next approaches replace the scan with a heap.",
          },
          visual: [
            {
              kind: "array",
              label: "days",
              values: [1, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "day-sweep-heap",
      name: "Day sweep with a min-heap",
      tagline: "Walk the calendar day by day; each day, attend the open event that ends soonest.",
      time: "O(D + n log n)",
      space: "O(n)",
      pseudocode: [
        "events.sort()                        # by start day",
        "heap, count, i, day = [], 0, 0, 1",
        "last = max(end for _, end in events)",
        "while day <= last:",
        "    while i < len(events) and events[i][0] == day:",
        "        heappush(heap, events[i][1]); i += 1",
        "    while heap and heap[0] < day:      # drop expired events",
        "        heappop(heap)",
        "    if heap:",
        "        heappop(heap)                 # attend the soonest-ending one",
        "        count += 1",
        "    day += 1",
        "return count",
      ],
      code: `import heapq
def max_events(events):
    events.sort()
    heap, count, i, day = [], 0, 0, 1
    last = max(end for _, end in events)
    while day <= last:
        while i < len(events) and events[i][0] == day:
            heapq.heappush(heap, events[i][1])
            i += 1
        while heap and heap[0] < day:
            heapq.heappop(heap)
        if heap:
            heapq.heappop(heap)
            count += 1
        day += 1
    return count`,
      steps: [
        {
          title: "Sort by start day",
          body:
            "A different lens: instead of assigning events to days one by one, walk the calendar day by day and ask “which event should today serve?”.\n\nSort by start day so that on day `d` every event beginning at `d` is lined up at index `i`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "events (sorted by start day)",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "1" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Start on day 1 with an empty heap",
          body:
            "The heap holds the **end days** of events that have started but are not attended yet - so its top is always the event that expires soonest.\n\nWe stop after the last end day (4), because no event can be attended later than that.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "heap", value: "[]" },
                { name: "day", value: "1" },
                { name: "last", value: "4" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Day 1: push both [1,2] events",
          body:
            "Both events start today, so their end days enter the heap: `[2, 2]`. Nothing is attended yet - we only collect what is available.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "min-heap of end days",
              values: [2, 2],
              pointers: [{ name: "min", index: 0 }],
              caption: "drawn sorted - the algorithm only ever reads index 0",
            },
          ],
        },
        {
          title: "Expiry check: 2 < 1?",
          body:
            "Before attending anything, drop events that already ended: while the smallest end day is **less than today**, that event is dead and leaves the heap.\n\n`2 < 1` is false - nothing expires on day 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "min-heap of end days",
              values: [2, 2],
              states: { 0: "compare" },
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "nothing expired",
            },
          ],
        },
        {
          title: "Day 1: attend, pop 2",
          body:
            "Pop the soonest-ending event and count it. Popping **is** attending: the event is gone and day 1 is spent.\n\nPicking any other event would waste the one ending at 2.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "min-heap of end days",
              values: [2],
              states: { 0: "found" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Day 2: push [2,3]",
          body:
            "Day 2 begins. The event [2,3] starts now, so its end day 3 joins the heap: `[2, 3]`.\n\nThe leftover [1,2] is still inside - it ends **today**, so it can still be attended.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "min-heap of end days",
              values: [2, 3],
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "day", value: "2" }] },
          ],
        },
        {
          title: "Day 2: pop 2 → count 2",
          body:
            "The expiry check is `2 < 2` - false, the event ending today is still alive. Pop the minimum (2) and count it.\n\nThe heap now holds only the event ending at 3, so tomorrow it will be the urgent one.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "min-heap of end days",
              values: [3],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Day 3: push [3,4]",
          body: "The last event starts on day 3, so end day 4 joins the heap: `[3, 4]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              caption: "i = 4 - every event has been pushed",
            },
            {
              kind: "array",
              label: "min-heap of end days",
              values: [3, 4],
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "day", value: "3" }] },
          ],
        },
        {
          title: "Day 3: pop 3 → count 3",
          body: "Nothing expired (`3 < 3` false). Pop 3 and count it - the event ending at 4 waits one more day.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "min-heap of end days",
              values: [4],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Day 4: pop 4 → count 4",
          body:
            "No event starts on day 4 (`i` is past the end), but the heap still holds end day 4. Pop it: count 4.\n\nThe heap is now empty and every event was attended.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Day 5 > last day → stop",
          body:
            "`day = 5` is past the last end day, so the outer loop ends: no event can still be attended.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "4",
              result: "True",
              verdictText: "no days left → exit loop",
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "5" },
                { name: "last", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "Each day costs O(log n) for the heap, and the sweep runs once per day up to the last end day - O(D + n log n) with `D = last`. When `D` is huge (a single event `[1, 10⁹]`), ticking through every day is hopeless. That is exactly what the next approach fixes.",
          pseudoLine: 13,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "The heap invariant",
            text: "The heap only ever contains events that are still attendable, and its minimum is the one with the earliest deadline - the correct choice every single day.",
          },
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(D + n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "heap-jump",
      name: "Heap + jump to the next event",
      tagline: "Same heap, but skip empty days: if nothing is waiting, jump straight to the next start day.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "events.sort()                        # by start day",
        "heap, count, i, day = [], 0, 0, 0",
        "while i < len(events) or heap:",
        "    if not heap:",
        "        day = max(day, events[i][0])   # jump to the next event start",
        "    while i < len(events) and events[i][0] <= day:",
        "        heappush(heap, events[i][1]); i += 1",
        "    while heap and heap[0] < day:      # drop expired events",
        "        heappop(heap)",
        "    if heap:",
        "        heappop(heap)",
        "        count += 1",
        "    day += 1",
        "return count",
      ],
      code: `import heapq
def max_events(events):
    events.sort()
    heap, count, i, day = [], 0, 0, 0
    while i < len(events) or heap:
        if not heap:
            day = max(day, events[i][0])
        while i < len(events) and events[i][0] <= day:
            heapq.heappush(heap, events[i][1])
            i += 1
        while heap and heap[0] < day:
            heapq.heappop(heap)
        if heap:
            heapq.heappop(heap)
            count += 1
        day += 1
    return count`,
      steps: [
        {
          title: "Sort by start day, day starts at 0",
          body:
            "Same greedy idea, but the calendar is not walked - it is jumped. `day` starts at 0, because the first jump chooses where we really begin.\n\nSort by start day so events are pushed in the order they become available.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "events (sorted by start day)",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Heap empty → jump to day 1",
          body:
            "The heap is empty, so no event is waiting and day 0 has nothing to offer. Jump straight to the next event's start: `day = max(0, 1) = 1`.\n\nThis jump is the whole optimization - idle days cost nothing.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "0 → 1", state: "new" },
                { name: "next start", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Push every event with start ≤ 1",
          body:
            "Note the condition: `start <= day`, not `start == day`. After a jump several start days may lie behind us, and none may be missed. Both [1,2] events push end day 2: heap `[2, 2]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "min-heap of end days",
              values: [2, 2],
              pointers: [{ name: "min", index: 0 }],
              caption: "drawn sorted - only index 0 is read",
            },
          ],
        },
        {
          title: "Expiry check: 2 < 1?",
          body:
            "Drop anything that already ended: `2 < 1` is false, so both events are still alive on day 1.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "min-heap of end days",
              values: [2, 2],
              states: { 0: "compare" },
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "1",
              result: "False",
              verdictText: "nothing expired",
            },
          ],
        },
        {
          title: "Day 1: attend, pop 2",
          body:
            "Pop the earliest deadline and count it. Day 1 is spent, one event attended.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "min-heap of end days",
              values: [2],
              states: { 0: "found" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Day 2: push [2,3]",
          body:
            "`day` becomes 2. The heap is not empty, so there is no jump - we just push everything that has started by day 2: end day 3 joins, heap `[2, 3]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "min-heap of end days",
              values: [2, 3],
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "day", value: "2" }] },
          ],
        },
        {
          title: "Day 2: pop 2 → count 2",
          body:
            "Nothing expired (`2 < 2` false), and the event ending at 2 is the most urgent - pop it. Leaving it for tomorrow would lose it.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "min-heap of end days",
              values: [3],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Day 3: push [3,4]",
          body: "The last event starts on day 3, so end day 4 joins: heap `[3, 4]`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              caption: "i = 4 - every event has been pushed",
            },
            {
              kind: "array",
              label: "min-heap of end days",
              values: [3, 4],
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "day", value: "3" }] },
          ],
        },
        {
          title: "Day 3: pop 3 → count 3",
          body: "Pop 3 and count it - the event ending at 4 gets its last chance tomorrow.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "min-heap of end days",
              values: [4],
              states: { 0: "active" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Day 4: pop 4 → count 4",
          body:
            "`i` is past the end, so nothing is pushed - but the heap still holds end day 4. Pop it: count 4.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Day 5: nothing left → stop",
          body:
            "All events are pushed and the heap is empty, so the while condition `i < len(events) or heap` is false and we stop.\n\nIn a sparse input like `[[1,2],[100,101]]` the jump would carry `day` from 3 straight to 100 - the loop never ticks through the 97 empty days.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "4 = len(events)" },
                { name: "heap", value: "[]" },
                { name: "day", value: "5" },
                { name: "loop test", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every event is pushed once and popped at most once - O(n log n) - and each jump skips a whole range of days in O(1). No dependence on how large the day numbers are.",
          pseudoLine: 14,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why the jump is safe",
            text: "With an empty heap there is nothing to attend on any day before the next event starts, so skipping those days changes nothing except the wasted iterations.",
          },
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["[1,2]", "[1,2]", "[2,3]", "[3,4]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
