import type { Lesson } from "../../lib/types";

export const theNumberOfTheSmallestUnoccupiedChair: Lesson = {
  question: 1942,
  statement:
    "There are `n` friends and `n` chairs numbered from 0. Friend `i` arrives at `times[i][0]` and leaves at `times[i][1]`. On arrival, each friend sits in the smallest-numbered unoccupied chair. Return the chair number that friend `targetFriend` sits in.",
  example: {
    input: "times = [[1,4],[2,3],[4,6]], targetFriend = 1",
    output: "1",
    explanation:
      "Friend 1 arrives at t = 2. Chair 0 is still taken by friend 0 (who leaves at 4), so friend 1 sits in chair 1.",
  },
  tags: ["Array", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force simulation",
      tagline: "Sorted arrivals, a set of taken chairs, and a linear scan for the smallest free one.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "order = friends sorted by arrival",
        "used, leaving, chair_of = set(), [], {}",
        "for i in order:",
        "    arrive, leave = times[i]",
        "    drop from leaving every (end, chair) with end <= arrive",
        "    chair = 0",
        "    while chair in used:",
        "        chair += 1",
        "    used.add(chair)",
        "    leaving.append((leave, chair))",
        "    chair_of[i] = chair",
        "return chair_of[target_friend]",
      ],
      code: `def smallest_chair(times, target_friend):
    order = sorted(range(len(times)), key=lambda i: times[i][0])
    used, leaving, chair_of = set(), [], {}
    for i in order:
        arrive, leave = times[i]
        still = []
        for end, chair in leaving:
            if end <= arrive:
                used.remove(chair)
            else:
                still.append((end, chair))
        leaving = still
        chair = 0
        while chair in used:
            chair += 1
        used.add(chair)
        leaving.append((leave, chair))
        chair_of[i] = chair
    return chair_of[target_friend]`,
      steps: [
        {
          title: "Sort friends by arrival",
          body:
            "Chairs are handed out in arrival order, so first sort the friends by `times[i][0]`: friend 0 at t = 1, friend 1 at t = 2, friend 2 at t = 4.\n\n`order = [0, 1, 2]` - the friend indexes, not the times.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [1, 4],
                [2, 3],
                [4, 6],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found" },
              caption: "row i = friend i: [arrive, leave] - the arrival column decides the order",
            },
            { kind: "vars", items: [{ name: "order", value: "[0, 1, 2]" }] },
          ],
        },
        {
          title: "t = 1: friend 0 arrives",
          body:
            "Friend 0 arrives at 1 and will leave at 4. Nobody has left yet, so `leaving` is empty and no chair needs to be freed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [1, 4],
                [2, 3],
                [4, 6],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "processing friend 0",
            },
            { kind: "hash", label: "occupied chairs", entries: [], emptyHint: "every chair is free" },
            { kind: "vars", items: [{ name: "arrive", value: "1" }, { name: "leave", value: "4" }] },
          ],
        },
        {
          title: "Chair 0 is free → seat friend 0",
          body:
            "The scan starts at chair 0: `0 in used` is false, so 0 is the smallest free chair.\n\nMark it used and remember that it becomes free at t = 4.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "occupied chair → leaves at",
              entries: [{ key: "0", value: "4", state: "new" }],
            },
            { kind: "vars", items: [{ name: "chair", value: "0" }, { name: "chair_of[0]", value: "0" }] },
          ],
        },
        {
          title: "t = 2: friend 1 arrives",
          body:
            "Friend 1 arrives at 2 and leaves at 3. Before seating them, free every chair whose occupant has already left.\n\nChair 0's occupant leaves at 4, and `4 <= 2` is false - chair 0 stays taken.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [1, 4],
                [2, 3],
                [4, 6],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
              caption: "processing friend 1",
            },
            { kind: "hash", label: "occupied chair → leaves at", entries: [{ key: "0", value: "4" }] },
            {
              kind: "calc",
              label: "leave vs arrive",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "too-big",
              verdictText: "4 > 2 → chair 0 is still taken",
            },
          ],
        },
        {
          title: "Scan: 0 taken, 1 free",
          body:
            "`while chair in used` stops at the first gap: chair 0 is taken, chair 1 is not. That is the smallest unoccupied chair.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "occupied chair → leaves at", entries: [{ key: "0", value: "4", state: "active" }] },
            { kind: "vars", items: [{ name: "chair", value: "1" }, { name: "1 in used?", value: "no" }] },
          ],
        },
        {
          title: "Seat friend 1 in chair 1",
          body: "Chair 1 becomes used until t = 3, and `chair_of[1] = 1`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "occupied chair → leaves at",
              entries: [
                { key: "0", value: "4" },
                { key: "1", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "chair_of[0]", value: "0" }, { name: "chair_of[1]", value: "1" }] },
          ],
        },
        {
          title: "t = 4: friend 2 arrives - free both chairs",
          body:
            "Friend 1 left at 3 and friend 0 leaves at 4. Both `3 <= 4` and `4 <= 4` hold, so chairs 1 and 0 are removed from `used`.\n\nBoth chairs are free again.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [1, 4],
                [2, 3],
                [4, 6],
              ],
              states: { "2,0": "active", "2,1": "active" },
              caption: "processing friend 2",
            },
            { kind: "hash", label: "occupied chairs", entries: [], emptyHint: "chairs 0 and 1 were freed" },
            { kind: "vars", items: [{ name: "freed", value: "1 (left at 3), 0 (leaves at 4)" }] },
          ],
        },
        {
          title: "Smallest free chair is 0 → friend 2 gets it",
          body:
            "The scan starts from 0 again, and 0 is free, so friend 2 reuses chair 0 (until t = 6).\n\nThis is why the answer for friend 1 stays 1 - a later friend can take an earlier chair.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "occupied chair → leaves at", entries: [{ key: "0", value: "6", state: "new" }] },
            { kind: "vars", items: [{ name: "chair_of[2]", value: "0" }] },
          ],
        },
        {
          title: "Return chair_of[1]",
          body:
            "The simulation is complete. Friend 1 was recorded in chair 1, so return `chair_of[target_friend] = 1`.\n\nEach arrival scans chairs linearly, which is O(n) per friend - O(n²) overall.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "chair_of[targetFriend = 1]" }],
        },
      ],
    },
    {
      id: "event-sweep-heap",
      name: "Event sweep + free-chair heap",
      tagline: "Turn each friend into an arrival and a departure event, then keep free chairs in a min-heap.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "events = []",
        "for i, (start, end) in enumerate(times):",
        "    events.append((start, ARRIVE, i))",
        "    events.append((end, LEAVE, i))",
        "sort events by (time, LEAVE before ARRIVE)",
        "chair_of, free, seated = {}, [], 0",
        "for time, kind, i in events:",
        "    if kind == LEAVE:",
        "        push chair_of[i] onto free",
        "        seated -= 1",
        "        continue",
        "    chair = pop free if free else seated",
        "    chair_of[i] = chair",
        "    seated += 1",
        "return chair_of[target_friend]",
      ],
      code: `import heapq

def smallest_chair(times, target_friend):
    events = []
    for i, (start, end) in enumerate(times):
        events.append((start, 1, i))
        events.append((end, 0, i))
    events.sort()
    chair_of, free, seated = {}, [], 0
    for time, kind, i in events:
        if kind == 0:
            heapq.heappush(free, chair_of[i])
            seated -= 1
            continue
        chair = heapq.heappop(free) if free else seated
        chair_of[i] = chair
        seated += 1
    return chair_of[target_friend]`,
      steps: [
        {
          title: "Two events per friend",
          body:
            "Instead of simulating friends, simulate **events**: one arrival and one departure per friend, 2n = 6 events.\n\nEach event carries `(time, kind, friend)`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [1, 4],
                [2, 3],
                [4, 6],
              ],
              caption: "friend 0 → events at 1 and 4 · friend 1 → 2 and 3 · friend 2 → 4 and 6",
            },
            { kind: "vars", items: [{ name: "events", value: "6" }] },
          ],
        },
        {
          title: "Sort all events by time",
          body:
            "Sorting puts everything in chronological order. At the same timestamp a **leave** event sorts before an **arrive** event, because kind 0 < kind 1.\n\nSo at t = 4, friend 0 gives up chair 0 before friend 2 asks for one.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "events (time, kind, friend)",
              rows: [
                [1, "arrive", 0],
                [2, "arrive", 1],
                [3, "leave", 1],
                [4, "leave", 0],
                [4, "arrive", 2],
                [6, "leave", 2],
              ],
              caption: "sorted: departures come before arrivals at the same time",
            },
          ],
        },
        {
          title: "t = 1: friend 0 arrives",
          body:
            "The free-chair heap is empty, so no chair can be reused. The smallest brand-new chair is `seated = 0`.\n\nFriend 0 takes chair 0 and the seated count becomes 1.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "chair_of",
              entries: [{ key: "0", value: "0", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "free", value: "[]" },
                { name: "seated", value: "0 → 1" },
                { name: "chair", value: "0" },
              ],
            },
          ],
        },
        {
          title: "t = 2: friend 1 arrives",
          body:
            "Still no departures, so `free` is empty again. With one friend seated, the next new chair is 1.\n\nFriend 1 takes chair 1 and the seated count becomes 2.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "chair_of",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "free", value: "[]" },
                { name: "seated", value: "1 → 2" },
                { name: "chair", value: "1" },
              ],
            },
          ],
        },
        {
          title: "t = 3: friend 1 leaves",
          body:
            "A departure returns a chair: push chair 1 into the free heap and decrease `seated` to 1.\n\n`free` is a min-heap, so the smallest chair is always at its top.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "free (min-heap)", values: [1], states: { 0: "found" }, caption: "chair 1 is available again" },
            {
              kind: "hash",
              label: "chair_of",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "seated", value: "1" }] },
          ],
        },
        {
          title: "t = 4: friend 0 leaves",
          body:
            "Push chair 0 as well. Now the heap holds both chairs and the smallest, 0, sits on top.\n\n`seated` drops to 0.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "free (min-heap)",
              values: [0, 1],
              states: { 0: "active", 1: "found" },
              caption: "0 is the minimum - it will be popped first",
            },
            { kind: "vars", items: [{ name: "seated", value: "0" }] },
          ],
        },
        {
          title: "t = 4: friend 2 arrives → pop 0",
          body:
            "The heap is not empty, so pop its minimum: chair 0. Friend 2 takes it and `seated` becomes 1 again.\n\nWithout the heap we would have scanned chairs one by one.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "array", label: "free (min-heap)", values: [1], states: { 0: "found" }, caption: "after popping 0" },
            {
              kind: "hash",
              label: "chair_of",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "0", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "chair", value: "0" }] },
          ],
        },
        {
          title: "t = 6: friend 2 leaves",
          body: "The last event pushes chair 0 back, leaving the heap as `[0, 1]` and `seated = 0`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "free (min-heap)", values: [0, 1], states: { 0: "active", 1: "found" } },
            { kind: "vars", items: [{ name: "seated", value: "0" }] },
          ],
        },
        {
          title: "Return chair_of[1]",
          body:
            "The sweep recorded friend 1 in chair 1. Return `chair_of[target_friend] = 1`.\n\nEvery event costs O(log n) for a heap push or pop, and there are 2n events.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "chair_of[targetFriend = 1]" }],
        },
      ],
    },
    {
      id: "two-heaps",
      name: "Two heaps",
      tagline: "A heap of free chairs plus a heap of occupied ones keyed by leave time - the expected interview solution.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "order = friends sorted by arrival",
        "free = min-heap [0 .. n-1]",
        "occupied = []          # (leave time, chair)",
        "for i in order:",
        "    arrive, leave = times[i]",
        "    while occupied and occupied[0].leave <= arrive:",
        "        move popped chair to free",
        "    chair = pop free",
        "    push (leave, chair) onto occupied",
        "    if i == target_friend: return chair",
        "return -1",
      ],
      code: `import heapq

def smallest_chair(times, target_friend):
    order = sorted(range(len(times)), key=lambda i: times[i][0])
    free = list(range(len(times)))
    occupied = []
    for i in order:
        arrive, leave = times[i]
        while occupied and occupied[0][0] <= arrive:
            _, chair = heapq.heappop(occupied)
            heapq.heappush(free, chair)
        chair = heapq.heappop(free)
        heapq.heappush(occupied, (leave, chair))
        if i == target_friend:
            return chair
    return -1`,
      steps: [
        {
          title: "Sort friends by arrival",
          body:
            "Process friends in the order they arrive. Arrival times are distinct, so the order is unique: `[0, 1, 2]`.\n\nNo event list is needed - only the arrival order.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [1, 4],
                [2, 3],
                [4, 6],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found" },
              caption: "row i = friend i: [arrive, leave]",
            },
            { kind: "vars", items: [{ name: "order", value: "[0, 1, 2]" }] },
          ],
        },
        {
          title: "Every chair starts free",
          body:
            "`free` is a min-heap holding every unoccupied chair: `[0, 1, 2]`. `occupied` is a min-heap of `(leave time, chair)` pairs - earliest departure on top.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "free (min-heap)",
              values: [0, 1, 2],
              states: { 0: "active" },
              caption: "smallest chair at index 0",
            },
            { kind: "hash", label: "occupied (leave, chair)", entries: [], emptyHint: "nobody is seated yet" },
          ],
        },
        {
          title: "Friend 0 arrives at t = 1",
          body:
            "Friend 0 arrives at 1, leaves at 4. First free any chair whose occupant left by t = 1: `occupied` is empty, so the while loop does nothing.\n\nThe free heap is still `[0, 1, 2]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [1, 4],
                [2, 3],
                [4, 6],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "processing friend 0",
            },
            { kind: "array", label: "free (min-heap)", values: [0, 1, 2], states: { 0: "active" } },
            { kind: "hash", label: "occupied (leave, chair)", entries: [], emptyHint: "nothing to free" },
            { kind: "vars", items: [{ name: "arrive", value: "1" }, { name: "leave", value: "4" }] },
          ],
        },
        {
          title: "Take chair 0",
          body:
            "Pop the smallest free chair: 0. Push `(4, 0)` onto `occupied`, so chair 0 comes back at t = 4.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "free (min-heap)", values: [1, 2], states: { 0: "active" }, caption: "chair 1 is now the smallest" },
            { kind: "hash", label: "occupied (leave, chair)", entries: [{ key: "(4, 0)", value: "friend 0", state: "new" }] },
            { kind: "vars", items: [{ name: "chair", value: "0" }] },
          ],
        },
        {
          title: "Friend 1 arrives at t = 2",
          body:
            "Check the earliest departure on top of `occupied`: `(4, 0)`. Is 4 <= 2? No - chair 0 is still busy, so nothing moves to `free`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "times",
              rows: [
                [1, 4],
                [2, 3],
                [4, 6],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
              caption: "processing friend 1",
            },
            { kind: "hash", label: "occupied (leave, chair)", entries: [{ key: "(4, 0)", value: "friend 0", state: "active" }] },
            {
              kind: "calc",
              label: "leave vs arrive",
              left: "4",
              op: "−",
              right: "2",
              result: "2",
              verdict: "too-big",
              verdictText: "4 > 2 → chair 0 is still occupied",
            },
          ],
        },
        {
          title: "Take chair 1",
          body: "The smallest free chair is now 1 - pop it.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "free (min-heap)", values: [2], states: { 0: "active" } },
            { kind: "hash", label: "occupied (leave, chair)", entries: [{ key: "(4, 0)", value: "friend 0" }] },
            { kind: "vars", items: [{ name: "chair", value: "1" }] },
          ],
        },
        {
          title: "Occupy chair 1 until t = 3",
          body:
            "Push `(3, 1)` onto `occupied`. The heap reorders so the earliest departure is on top: `(3, 1)` before `(4, 0)`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "occupied (leave, chair)",
              entries: [
                { key: "(3, 1)", value: "friend 1", state: "new" },
                { key: "(4, 0)", value: "friend 0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Friend 1 is the target → return 1",
          body:
            "`i == target_friend`, so return immediately with `chair = 1`. We never even look at friend 2 - that early exit is why this version is fast.\n\nSorting is O(n log n); each friend causes at most one heap push and one pop per heap.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "targetFriend sat in chair 1" }],
        },
      ],
    },
  ],
};
