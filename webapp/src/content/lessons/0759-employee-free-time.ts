import type { Lesson } from "../../lib/types";

export const employeeFreeTime: Lesson = {
  question: 759,
  statement:
    "Every employee has a sorted list of non-overlapping busy intervals `schedule[i] = [[start, end], ...]`. Return the finite intervals of time when **all** employees are free at once, sorted by start.",
  example: {
    input: "schedule = [[[1,2],[5,6]],[[1,3]],[[4,10]]]",
    output: "[[3,4]]",
    explanation:
      "Between 3 and 4 nobody is busy: employee 1's last interval ends at 3 and employee 2's first begins at 4.",
  },
  tags: ["Array", "Sorting", "Heap"],
  approaches: [
    {
      id: "flatten-sort-merge",
      name: "Flatten + sort + merge",
      tagline: "Pour every interval into one pile, merge the overlaps, and report the holes between the merged blocks.",
      time: "O(N log N)",
      space: "O(N)",
      pseudocode: [
        "intervals = every [start, end] from all employees, sorted by start",
        "merged = []",
        "for start, end in intervals:",
        "    if merged and start <= merged[-1][1]:",
        "        merged[-1][1] = max(merged[-1][1], end)",
        "    else:",
        "        merged.append([start, end])",
        "free = []",
        "for i in 1..len(merged)-1:",
        "    free.append([merged[i-1][1], merged[i][0]])",
        "return free",
      ],
      code: `def employee_free_time(schedule):
    intervals = sorted(iv for emp in schedule for iv in emp)
    merged = []
    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    free = []
    for i in range(1, len(merged)):
        free.append([merged[i - 1][1], merged[i][0]])
    return free`,
      steps: [
        {
          title: "Flatten every employee's intervals",
          body:
            "Each employee's list is sorted on its own, but the three lists are separate. Pour them into one array: employee 0 gives [1,2] and [5,6], employee 1 gives [1,3], employee 2 gives [4,10] - **4 busy blocks** in total.\n\nSorting this pile by start is what lets a single left-to-right pass merge everything.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "all busy intervals",
              values: ["[1,2]", "[5,6]", "[1,3]", "[4,10]"],
              caption: "employee by employee, not yet in time order",
            },
            {
              kind: "vars",
              items: [
                { name: "employees", value: "3" },
                { name: "intervals", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Sort by start",
          body:
            "`sorted` orders the blocks by their start: [1,2], [1,3], [4,10], [5,6]. [4,10] lands before [5,6] even though it ends later - only the start decides the order.\n\nNow any two blocks that overlap are neighbours in the list, so one scan is enough.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: ["[1,2]", "[1,3]", "[4,10]", "[5,6]"],
              states: { 0: "active" },
              pointers: [{ name: "scan", index: 0 }],
            },
          ],
        },
        {
          title: "First block → merged = [[1,2]]",
          body:
            "`merged` is empty, so the guard `merged and ...` is already false: there is nothing to overlap with. The `else` branch appends [1,2].\n\nFrom now on `merged[-1]` is the block we are trying to extend.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "merged", values: ["[1,2]"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "merged[-1][1]", value: "2" }] },
          ],
        },
        {
          title: "Next [1,3]: is 1 ≤ 2?",
          body:
            "The next block starts at 1 and the last merged block ends at 2. Compute the condition `start <= merged[-1][1]` before doing anything: `1 ≤ 2` is **True**, so the blocks touch or overlap.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: ["[1,2]", "[1,3]", "[4,10]", "[5,6]"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "scan", index: 1 }],
            },
            { kind: "array", label: "merged", values: ["[1,2]"], states: { 0: "compare" } },
            {
              kind: "calc",
              label: "start ≤ merged[-1][1]",
              left: "1",
              op: "≤",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "overlap → extend the block",
            },
          ],
        },
        {
          title: "Extend the end to max(2, 3) = 3",
          body:
            "Overlapping blocks must become one. The merged end keeps the larger end: compare `3 > 2` → True, so the block becomes [1,3].\n\n[1,3] is now the busy span from 1 to 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "merged", values: ["[1,3]"], states: { 0: "found" } },
            {
              kind: "calc",
              label: "new end vs old end",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "keep 3 → merged[-1][1] = 3",
            },
          ],
        },
        {
          title: "Next [4,10]: is 4 ≤ 3?",
          body:
            "The merged block now ends at 3; the next block starts at 4. Compute `4 ≤ 3`: **False**. Because the list is sorted, once this test fails the current block can never grow again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: ["[1,2]", "[1,3]", "[4,10]", "[5,6]"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "scan", index: 2 }],
            },
            { kind: "array", label: "merged", values: ["[1,3]"], states: { 0: "compare" } },
            {
              kind: "calc",
              label: "start ≤ merged[-1][1]",
              left: "4",
              op: "≤",
              right: "3",
              result: "False",
              verdict: "too-big",
              verdictText: "4 starts after 3 → no overlap",
            },
          ],
        },
        {
          title: "No overlap → append [4,10]",
          body:
            "Nothing starting at 4 or later can overlap [1,3], so a new merged block begins: merged = [[1,3], [4,10]].\n\nThe empty span between them, [3,4], is exactly the free time we are hunting for.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Holes are the answer",
            text: "Merging turns all busy time into disjoint blocks. Every hole between consecutive blocks is time when nobody is busy - no extra filtering needed.",
          },
          visual: [
            {
              kind: "array",
              label: "merged",
              values: ["[1,3]", "[4,10]"],
              states: { 1: "found" },
              connectors: [{ from: 0, to: 1, label: "gap [3,4]", tone: "amber" }],
            },
          ],
        },
        {
          title: "Next [5,6]: is 5 ≤ 10?",
          body:
            "The last merged block ends at 10, the next block starts at 5. Compute `5 ≤ 10` → **True**: [5,6] begins inside [4,10], so it must merge too.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sorted",
              values: ["[1,2]", "[1,3]", "[4,10]", "[5,6]"],
              states: { 2: "out", 3: "active" },
              pointers: [{ name: "scan", index: 3 }],
            },
            { kind: "array", label: "merged", values: ["[1,3]", "[4,10]"], states: { 1: "compare" } },
            {
              kind: "calc",
              label: "start ≤ merged[-1][1]",
              left: "5",
              op: "≤",
              right: "10",
              result: "True",
              verdict: "match",
              verdictText: "5 is inside [4,10] → overlap",
            },
          ],
        },
        {
          title: "End stays 10: max(10, 6)",
          body:
            "Compare the ends: `6 > 10` is False, so the merged end does not change. [5,6] simply disappears inside [4,10].\n\nAll four intervals are consumed - merged = [[1,3], [4,10]].",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "merged", values: ["[1,3]", "[4,10]"], states: { 1: "found" } },
            {
              kind: "calc",
              label: "new end vs old end",
              left: "6",
              op: ">",
              right: "10",
              result: "False",
              verdict: "too-small",
              verdictText: "keep 10 → merged[-1][1] stays 10",
            },
          ],
        },
        {
          title: "Every hole between blocks is free",
          body:
            "After merging, nothing is busy strictly between one block's end and the next block's start - so each such span is free for everyone.\n\nFor i = 1 the gap runs from merged[0][1] = 3 to merged[1][0] = 4: length `4 − 3 = 1`, the interval [3,4].",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: ["[1,3]", "[4,10]"],
              states: { 0: "visited", 1: "visited" },
              connectors: [{ from: 0, to: 1, label: "[3,4]", tone: "mint" }],
            },
            { kind: "calc", label: "gap length", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "free", value: "[[3,4]]", state: "found" }] },
          ],
        },
        {
          title: "Return [[3,4]]",
          body:
            "Only one hole exists between the merged blocks, so the answer is [[3,4]]. Flattening and sorting cost O(N log N); the merge and gap scan are linear.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "[[3,4]]", sub: "O(N log N) · N = 4 busy intervals" },
          ],
        },
      ],
    },
    {
      id: "sweep-line",
      name: "Sweep line (events)",
      tagline: "Turn every interval into +1 and −1 events, then walk time: whenever the busy count is 0 between events, that span is free.",
      time: "O(N log N)",
      space: "O(N)",
      pseudocode: [
        "events = []",
        "for emp in schedule:",
        "    for start, end in emp:",
        "        events.append((start, +1))",
        "        events.append((end, -1))",
        "events.sort()              # at equal times -1 comes before +1",
        "free, busy, prev = [], 0, None",
        "for time, delta in events:",
        "    if prev is not None and busy == 0 and prev < time:",
        "        free.append([prev, time])",
        "    busy += delta",
        "    prev = time",
        "return free",
      ],
      code: `def employee_free_time(schedule):
    events = []
    for emp in schedule:
        for start, end in emp:
            events.append((start, 1))
            events.append((end, -1))
    events.sort()
    free, busy, prev = [], 0, None
    for time, delta in events:
        if prev is not None and busy == 0 and prev < time:
            free.append([prev, time])
        busy += delta
        prev = time
    return free`,
      steps: [
        {
          title: "Turn every interval into two events",
          body:
            "A sweep line walks time from left to right. Each busy interval contributes a **+1** event at its start and a **−1** event at its end.\n\n4 intervals → 8 events. `busy` counts how many employees are busy right now.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "busy intervals", values: ["[1,2]", "[5,6]", "[1,3]", "[4,10]"] },
            {
              kind: "vars",
              items: [
                { name: "intervals", value: "4" },
                { name: "events", value: "8" },
                { name: "busy", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Sort the 8 events by time",
          body:
            "Ordered events: 1:+1, 1:+1, 2:−1, 3:−1, 4:+1, 5:+1, 6:−1, 10:−1.\n\nAt equal times tuple sort puts −1 before +1: an interval ending at t is released before one starting at t, so touching intervals never create a fake gap.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why −1 first matters",
            text: "An interval ending at t is released before a new one starting at t. Together with the prev < time guard, touching intervals like [1,2] and [2,3] never produce a zero-length gap.",
          },
          visual: [
            {
              kind: "array",
              label: "events (time:delta)",
              values: ["1:+1", "1:+1", "2:−1", "3:−1", "4:+1", "5:+1", "6:−1", "10:−1"],
              pointers: [{ name: "now", index: 0 }],
            },
          ],
        },
        {
          title: "time 1: two starts → busy 2",
          body:
            "The first event has no predecessor, so the gap check is skipped (`prev is None`). Both +1 events at time 1 raise `busy` from 0 to 2.\n\n`prev` becomes 1.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["1:+1", "1:+1", "2:−1", "3:−1", "4:+1", "5:+1", "6:−1", "10:−1"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "now", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "busy", value: "2", state: "active" },
                { name: "prev", value: "1" },
              ],
            },
          ],
        },
        {
          title: "time 2: an end → busy 1",
          body:
            "The −1 at time 2 drops `busy` from 2 to 1. Somebody is still busy, so even if a gap check ran it could not pass. `prev = 2`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["1:+1", "1:+1", "2:−1", "3:−1", "4:+1", "5:+1", "6:−1", "10:−1"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "now", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "busy", value: "1" },
                { name: "prev", value: "2" },
              ],
            },
          ],
        },
        {
          title: "time 3: busy hits 0",
          body:
            "Employee 1 stops at 3, so `busy` becomes 0. Everyone is idle now - but a gap is only recorded when the *next* event arrives, because we need to know where idleness ends.\n\n`prev = 3`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["1:+1", "1:+1", "2:−1", "3:−1", "4:+1", "5:+1", "6:−1", "10:−1"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "now", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "busy", value: "0", state: "found" },
                { name: "prev", value: "3" },
              ],
            },
          ],
        },
        {
          title: "time 4: check before collecting",
          body:
            "Before touching `free`, evaluate the three conditions for event (4, +1): `prev is not None` is True, `busy == 0` is True, and compute `prev < time` → `3 < 4` is True.\n\nAll three hold, so the next step appends the gap.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["1:+1", "1:+1", "2:−1", "3:−1", "4:+1", "5:+1", "6:−1", "10:−1"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "now", index: 4 }],
            },
            {
              kind: "calc",
              label: "prev < time",
              left: "3",
              op: "<",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "a real gap of positive length",
            },
            {
              kind: "vars",
              items: [
                { name: "busy", value: "0", state: "found" },
                { name: "prev", value: "3" },
                { name: "time", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Append [3,4]",
          body:
            "Record the idle span `[prev, time] = [3,4]`. Then apply the +1: `busy` becomes 1 and `prev` becomes 4.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "free", values: ["[3,4]"], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "busy", value: "1", state: "active" },
                { name: "prev", value: "4" },
              ],
            },
          ],
        },
        {
          title: "times 5-6: busy stays ≥ 1",
          body:
            "At 5 another +1 (busy 2), at 6 a −1 (busy 1). Since `busy` never returns to 0, no gap can be recorded. `prev = 6`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["1:+1", "1:+1", "2:−1", "3:−1", "4:+1", "5:+1", "6:−1", "10:−1"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
              pointers: [{ name: "now", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "busy", value: "1" },
                { name: "prev", value: "6" },
              ],
            },
          ],
        },
        {
          title: "time 10: last end → busy 0",
          body:
            "The final −1 drops `busy` to 0 at time 10. There is no next event, so nothing more is appended - the sweep simply ends.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "events",
              values: ["1:+1", "1:+1", "2:−1", "3:−1", "4:+1", "5:+1", "6:−1", "10:−1"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
              pointers: [{ name: "now", index: 7 }],
            },
            {
              kind: "vars",
              items: [
                { name: "busy", value: "0", state: "found" },
                { name: "prev", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Return [[3,4]]",
          body:
            "Every event was processed once and the sort dominates: O(N log N) time, O(N) space for the event list. The sweep itself is linear.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "[[3,4]]", sub: "O(N log N) · sweep line" },
          ],
        },
      ],
    },
    {
      id: "min-heap-merge",
      name: "Min-heap merge",
      tagline: "Merge the employees' already-sorted lists like a k-way merge and record every stretch where the busy block is behind the next start.",
      time: "O(N log k)",
      space: "O(k)",
      pseudocode: [
        "heap = [(first start, employee, 0) for each employee]",
        "heapify(heap)                 # earliest start on top",
        "free, last_end = [], -1       # -1 = nothing busy seen yet",
        "while heap:",
        "    start, eid, i = heappop(heap)",
        "    if last_end >= 0 and last_end < start:",
        "        free.append([last_end, start])",
        "    last_end = max(last_end, schedule[eid][i][1])",
        "    if i + 1 < len(schedule[eid]):",
        "        heappush(heap, (schedule[eid][i+1][0], eid, i + 1))",
        "return free",
      ],
      code: `import heapq

def employee_free_time(schedule):
    heap = [(emp[0][0], eid, 0) for eid, emp in enumerate(schedule)]
    heapq.heapify(heap)
    free, last_end = [], -1
    while heap:
        start, eid, i = heapq.heappop(heap)
        if 0 <= last_end < start:
            free.append([last_end, start])
        last_end = max(last_end, schedule[eid][i][1])
        if i + 1 < len(schedule[eid]):
            heapq.heappush(heap, (schedule[eid][i + 1][0], eid, i + 1))
    return free`,
      steps: [
        {
          title: "Seed the heap with each employee's first interval",
          body:
            "This is a k-way merge of three already-sorted lists. Only the earliest unprocessed interval of each employee can be next, so keep exactly those in a min-heap keyed by start.\n\nInitially: (1, e0), (1, e1), (4, e2).",
          pseudoLine: 1,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why a heap",
            text: "Each pop is O(log k) for k employees, and every interval is pushed and popped once: O(N log k), better than a full sort when k is much smaller than N.",
          },
          visual: [
            {
              kind: "array",
              label: "min-heap",
              values: ["(1, e0)", "(1, e1)", "(4, e2)"],
              pointers: [{ name: "min", index: 0 }],
              caption: "contents shown smallest-first; ties broken by employee id",
            },
            { kind: "vars", items: [{ name: "last_end", value: "−1", state: "muted" }] },
          ],
        },
        {
          title: "Pop (1, e0): check 0 ≤ −1",
          body:
            "`last_end = −1` is a sentinel meaning 'nothing busy seen yet'. The gap test is `0 <= last_end < start`: compute its first half, `0 ≤ −1` → **False**, so no gap is possible before the very first interval.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap after pop",
              values: ["(1, e1)", "(4, e2)"],
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              label: "0 ≤ last_end",
              left: "0",
              op: "≤",
              right: "−1",
              result: "False",
              verdict: "too-big",
              verdictText: "nothing busy before 1 → no gap",
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(1, e0)" },
                { name: "last_end", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "last_end = max(−1, 2) = 2",
          body:
            "After the pop, `last_end` becomes the furthest busy end seen so far. Compare the candidate end 2 with the current −1: `2 > −1` is True, so `last_end = 2`.\n\nEmployee 0 still has [5,6], so push its next start 5. Heap: (1, e1), (4, e2), (5, e0).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "min-heap",
              values: ["(1, e1)", "(4, e2)", "(5, e0)"],
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              label: "new end vs last_end",
              left: "2",
              op: ">",
              right: "−1",
              result: "True",
              verdict: "too-big",
              verdictText: "last_end = 2",
            },
          ],
        },
        {
          title: "Pop (1, e1): is 2 < 1?",
          body:
            "`last_end` is 2, so `0 ≤ 2` holds. Now compute the second half: `2 < 1` → **False** - employee 1's interval starts before the busy block ended, so it overlaps and there is no gap.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap after pop",
              values: ["(4, e2)", "(5, e0)"],
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              label: "last_end < start",
              left: "2",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "2 is not before 1 → still busy",
            },
          ],
        },
        {
          title: "last_end = max(2, 3) = 3",
          body:
            "Employee 1's interval ends at 3, later than the current 2: `3 > 2` is True, so `last_end` becomes 3. Employee 1 has no more intervals - nothing is pushed.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "min-heap",
              values: ["(4, e2)", "(5, e0)"],
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              label: "new end vs last_end",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "last_end = 3",
            },
          ],
        },
        {
          title: "Pop (4, e2): is 3 < 4?",
          body:
            "Both halves now hold: `0 ≤ 3` is True and `3 < 4` is True. Between time 3 and time 4 nobody has an interval - that is free time.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap after pop",
              values: ["(5, e0)"],
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              label: "0 ≤ last_end",
              left: "0",
              op: "≤",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "busy time has been seen",
            },
            {
              kind: "calc",
              label: "last_end < start",
              left: "3",
              op: "<",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "idle span from 3 to 4",
            },
          ],
        },
        {
          title: "Append [3,4]",
          body:
            "The condition passed, so the gap `[last_end, start] = [3,4]` is added to `free`. This is the only stretch between merged busy blocks in the example.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "free", values: ["[3,4]"], states: { 0: "found" } },
          ],
        },
        {
          title: "last_end = max(3, 10) = 10",
          body:
            "Employee 2's interval ends at 10 - the furthest end so far. Compare `10 > 3` → True, so `last_end` becomes 10. Employee 2 has no more intervals, so nothing is pushed.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "min-heap",
              values: ["(5, e0)"],
              pointers: [{ name: "min", index: 0 }],
            },
            {
              kind: "calc",
              label: "new end vs last_end",
              left: "10",
              op: ">",
              right: "3",
              result: "True",
              verdict: "too-big",
              verdictText: "last_end = 10",
            },
          ],
        },
        {
          title: "Pop (5, e0): is 10 < 5?",
          body:
            "`last_end` 10 already reaches past this interval's start 5, so `10 < 5` is False and no gap is appended. The heap is now empty.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "heap after pop", values: [], caption: "empty" },
            {
              kind: "calc",
              label: "last_end < start",
              left: "10",
              op: "<",
              right: "5",
              result: "False",
              verdict: "too-big",
              verdictText: "busy time already covers 5",
            },
          ],
        },
        {
          title: "last_end = max(10, 6) = 10",
          body:
            "Compare the ends: `6 > 10` is False, so `last_end` stays 10. The heap is empty and the loop ends.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "new end vs last_end",
              left: "6",
              op: ">",
              right: "10",
              result: "False",
              verdict: "too-small",
              verdictText: "keep 10",
            },
            { kind: "vars", items: [{ name: "last_end", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Return [[3,4]]",
          body:
            "All intervals were pushed and popped once. With k employees the heap holds at most k intervals, giving O(N log k) time and O(k) space - the best of the three approaches when k is small.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[3,4]]",
              sub: "O(N log k) · k = 3 employees · k-way merge",
            },
          ],
        },
      ],
    },
  ],
};
