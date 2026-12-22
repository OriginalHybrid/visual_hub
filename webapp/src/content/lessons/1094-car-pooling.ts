import type { Lesson } from "../../lib/types";

export const carPooling: Lesson = {
  question: 1094,
  statement:
    "You are driving a car with `capacity` empty seats east. Each trip is `[numPassengers, start, end]`: that many passengers board at kilometer `start` and leave at kilometer `end`. Return `true` if every trip can be served without ever carrying more than `capacity` passengers, otherwise `false`.",
  example: {
    input: "trips = [[2,1,5],[3,3,7]], capacity = 4",
    output: "false",
    explanation:
      "2 riders board at km 1, then 3 more at km 3 - that is 5 riders in a 4-seat car between km 3 and km 5.",
  },
  tags: ["Array", "Sorting", "Heap (Priority Queue)", "Prefix Sum", "Simulation"],
  approaches: [
    {
      id: "fill-every-km",
      name: "Fill every kilometer",
      tagline: "Paint each trip onto a road timeline, then check every kilometer against capacity.",
      time: "O(n · L)",
      space: "O(L)",
      pseudocode: [
        "last = max end over all trips",
        "road = [0] * (last + 1)",
        "for num, start, end in trips:",
        "    for km in range(start, end):",
        "        road[km] += num",
        "for km in range(last + 1):",
        "    if road[km] > capacity:",
        "        return False",
        "return True",
      ],
      code: `def car_pooling(trips, capacity):
    last = max(end for _, _, end in trips)
    road = [0] * (last + 1)
    for num, start, end in trips:
        for km in range(start, end):
            road[km] += num
    for km in range(last + 1):
        if road[km] > capacity:
            return False
    return True`,
      steps: [
        {
          title: "Lay out the road",
          body:
            "A trip `[num, start, end]` occupies the half-open range `[start, end)` - riders are aboard after `start` and gone at `end`. The farthest drop-off is 7, so the road gets 8 slots, one per kilometer `0..7`, all empty.\n\n`road[km]` will hold how many people are in the car between kilometer `km` and `km + 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "trips",
              rows: [
                [2, 1, 5],
                [3, 3, 7],
              ],
              caption: "each row = [passengers, start, end]",
            },
            {
              kind: "array",
              label: "road",
              values: [0, 0, 0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              caption: "road[km] = riders between km and km+1",
            },
          ],
        },
        {
          title: "Trip 1 boards: +2 on km 1-4",
          body:
            "Take the first trip `[2, 1, 5]`: 2 riders from km 1 to km 5. They sit in slots 1, 2, 3 and 4 - slot 5 is excluded because that is where they leave. Every one of those slots goes from 0 to 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "trips",
              rows: [
                [2, 1, 5],
                [3, 3, 7],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "array",
              label: "road",
              values: [0, 2, 2, 2, 2, 0, 0, 0],
              states: { 1: "active", 2: "active", 3: "active", 4: "active" },
              window: { from: 1, to: 4 },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
          ],
        },
        {
          title: "Trip 2 boards: +3 on km 3-6",
          body:
            "Second trip `[3, 3, 7]`: 3 riders from km 3 to km 7, so slots 3, 4, 5 and 6 each gain 3.\n\nSlots 3 and 4 already held 2 riders - they now hold 5. That overlap is exactly where the car may be too full.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "trips",
              rows: [
                [2, 1, 5],
                [3, 3, 7],
              ],
              states: { "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            {
              kind: "array",
              label: "road",
              values: [0, 2, 2, 5, 5, 3, 3, 0],
              states: { 3: "compare", 4: "compare", 5: "active", 6: "active" },
              window: { from: 3, to: 6 },
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
          ],
        },
        {
          title: "Scan km 1: 2 riders",
          body:
            "Now walk the road and test every slot against `capacity = 4`. At km 1: `road[1] = 2`. Compute the test `2 > 4` before deciding anything - it is False, so this slot fits.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "road",
              values: [0, 2, 2, 5, 5, 3, 3, 0],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "km", index: 1 }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "calc", label: "road[km] > capacity", left: "2", op: ">", right: "4", result: "False" },
          ],
        },
        {
          title: "Scan km 3: 5 riders",
          body:
            "Two slots later both trips overlap: 2 + 3 riders are aboard. Compute `5 > 4` - it is True, one seat too many.\n\nThe car would be overloaded between km 3 and km 5.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "road",
              values: [0, 2, 2, 5, 5, 3, 3, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "compare" },
              pointers: [{ name: "km", index: 3 }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            {
              kind: "calc",
              label: "road[km] > capacity",
              left: "5",
              op: ">",
              right: "4",
              result: "True",
              verdict: "too-big",
              verdictText: "over capacity by 1",
            },
          ],
        },
        {
          title: "Return False",
          body:
            "The test fired, so the function returns `False` immediately - the rest of the road does not matter.\n\nThis approach is correct but wasteful: it touches every kilometer of every trip. `n` trips over a road of length `L` cost `O(n · L)`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "road",
              values: [0, 2, 2, 5, 5, 3, 3, 0],
              states: { 3: "found", 4: "found", 5: "out", 6: "out", 7: "out" },
              pointers: [{ name: "km", index: 3, tone: "mint" }],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
            },
            { kind: "answer", label: "return", value: "False", sub: "5 riders > 4 seats at km 3" },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Min-heap sweep",
      tagline: "Sort trips by pickup, keep drop-offs in a heap, and free seats the moment a trip ends.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort trips by pickup time",
        "on_board, heap = 0, []        # heap of (drop-off, riders)",
        "for num, start, end in trips:",
        "    while heap and heap[0][0] <= start:",
        "        on_board -= heapq.heappop(heap)[1]",
        "    on_board += num",
        "    heapq.heappush(heap, (end, num))",
        "    if on_board > capacity:",
        "        return False",
        "return True",
      ],
      code: `import heapq

def car_pooling(trips, capacity):
    trips.sort(key=lambda t: t[1])
    on_board, heap = 0, []
    for num, start, end in trips:
        while heap and heap[0][0] <= start:
            on_board -= heapq.heappop(heap)[1]
        on_board += num
        heapq.heappush(heap, (end, num))
        if on_board > capacity:
            return False
    return True`,
      steps: [
        {
          title: "Sort by pickup time",
          body:
            "Process trips in the order they start, so a trip that ends before the next pickup is always handled first. Here the list is already sorted: km 1, then km 3.\n\nThe heap will hold `(drop-off, riders)` for everyone currently aboard, with the earliest drop-off on top.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "trips (sorted by start)",
              rows: [
                [2, 1, 5],
                [3, 3, 7],
              ],
              caption: "capacity = 4",
            },
            {
              kind: "hash",
              label: "heap (drop-off → riders)",
              entries: [],
              emptyHint: "nobody aboard yet",
            },
          ],
        },
        {
          title: "First pickup: nobody to drop",
          body:
            "Before boarding at km 1, free seats for everyone whose trip ends at or before this pickup. The heap is empty, so the `while` loop does not run and no seats are freed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "trips",
              rows: [
                [2, 1, 5],
                [3, 3, 7],
              ],
              states: { "0,1": "active" },
            },
            {
              kind: "hash",
              label: "heap (drop-off → riders)",
              entries: [],
              emptyHint: "heap[0] does not exist → skip the while",
            },
            { kind: "vars", items: [{ name: "on_board", value: "0" }] },
          ],
        },
        {
          title: "Board 2: on_board = 2",
          body:
            "`on_board` counts the riders in the car. It starts at 0, and boarding adds 2: `0 + 2 = 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "trips",
              rows: [
                [2, 1, 5],
                [3, 3, 7],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", label: "on_board += num", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "on_board", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Push the drop-off (5, 2)",
          body:
            "Remember when these 2 riders leave: push `(5, 2)` into the heap. The min-heap always exposes the earliest drop-off first - exactly who must leave soonest.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "heap (drop-off → riders)",
              entries: [{ key: "5", value: "2 riders", state: "new" }],
            },
            { kind: "vars", items: [{ name: "on_board", value: "2" }] },
          ],
        },
        {
          title: "Check 2 > 4 → False",
          body:
            "Compute the capacity test: `2 > 4` is False, so the car is fine and the next trip may start.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "heap (drop-off → riders)",
              entries: [{ key: "5", value: "2 riders", state: "active" }],
            },
            { kind: "calc", left: "2", op: ">", right: "4", result: "False" },
          ],
        },
        {
          title: "Second pickup at km 3: drop at 5?",
          body:
            "The next trip starts at km 3. Peek at the heap: the earliest drop-off is 5. Compute `5 <= 3` - it is False, so those 2 riders are still aboard and no seats are freed.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "trips",
              rows: [
                [2, 1, 5],
                [3, 3, 7],
              ],
              states: { "1,1": "active" },
            },
            {
              kind: "hash",
              label: "heap (drop-off → riders)",
              entries: [{ key: "5", value: "2 riders", state: "active" }],
            },
            { kind: "calc", label: "heap[0][0] <= start", left: "5", op: "<=", right: "3", result: "False" },
          ],
        },
        {
          title: "Board 3: on_board = 5",
          body:
            "Now 3 more riders board: `2 + 3 = 5`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "on_board += num",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
            },
            {
              kind: "hash",
              label: "heap (drop-off → riders)",
              entries: [{ key: "5", value: "2 riders" }],
            },
            { kind: "vars", items: [{ name: "on_board", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Push the drop-off (7, 3)",
          body:
            "Their drop-off is km 7, so push `(7, 3)` into the heap. The heap now holds both groups of riders, still ordered by drop-off.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "heap (drop-off → riders)",
              entries: [
                { key: "5", value: "2 riders" },
                { key: "7", value: "3 riders", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "on_board", value: "5" }] },
          ],
        },
        {
          title: "5 > 4 → return False",
          body:
            "The capacity test fires: `5 > 4` is True, one seat too many.\n\nThe heap version never scans the road - it touches each trip once plus heap operations, `O(n log n)` in total.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "4",
              result: "True",
              verdict: "too-big",
              verdictText: "over capacity by 1",
            },
            { kind: "answer", label: "return", value: "False", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "event-sort",
      name: "Sort the events",
      tagline: "Turn every trip into a board event and a leave event, sort by kilometer, and track the running load.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "events = []",
        "for num, start, end in trips:",
        "    events.append((start, num))     # board",
        "    events.append((end, -num))      # leave",
        "events.sort()                      # same km: leave (-) first",
        "on_board = 0",
        "for km, delta in events:",
        "    on_board += delta",
        "    if on_board > capacity:",
        "        return False",
        "return True",
      ],
      code: `def car_pooling(trips, capacity):
    events = []
    for num, start, end in trips:
        events.append((start, num))     # board
        events.append((end, -num))      # leave
    events.sort()                      # same km: leave before board
    on_board = 0
    for _, delta in events:
        on_board += delta
        if on_board > capacity:
            return False
    return True`,
      steps: [
        {
          title: "Two events per trip",
          body:
            "Instead of painting kilometers, record only the moments the load changes: `+num` when riders board at `start`, `-num` when they leave at `end`.\n\nTrip `[2, 1, 5]` becomes `(1, +2)` and `(5, -2)`; trip `[3, 3, 7]` becomes `(3, +3)` and `(7, -3)`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "events (km, change)",
              rows: [
                [1, 2],
                [5, -2],
                [3, 3],
                [7, -3],
              ],
              caption: "one row per event: boarding is +num, leaving is -num",
            },
            { kind: "vars", items: [{ name: "events", value: "4" }, { name: "capacity", value: "4" }] },
          ],
        },
        {
          title: "Sort by kilometer",
          body:
            "Sort all events by kilometer: `(1, +2), (3, +3), (5, -2), (7, -3)`.\n\nAt the same kilometer a negative leave event sorts before a positive board event - seats are freed before new riders enter. That tie-break is exactly why leaving is stored as `-num`.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why -num matters",
            text: "If one trip ends at km 5 and another starts at km 5, the ending riders must be off the car first - otherwise a full-but-legal car would look overloaded.",
          },
          visual: [
            {
              kind: "matrix",
              label: "events (sorted)",
              rows: [
                [1, 2],
                [3, 3],
                [5, -2],
                [7, -3],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
          ],
        },
        {
          title: "km 1: on_board = 0 + 2 = 2",
          body:
            "Walk the sorted events, adding each change to the running load. First event: `+2` at km 1, so `on_board = 0 + 2 = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "events (sorted)",
              rows: [
                [1, 2],
                [3, 3],
                [5, -2],
                [7, -3],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "calc", label: "on_board += delta", left: "0", op: "+", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "on_board", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Check 2 > 4 → False",
          body:
            "Compare with capacity before moving on: `2 > 4` is False, so the car is not full yet.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "4", result: "False" },
            { kind: "vars", items: [{ name: "on_board", value: "2" }, { name: "capacity", value: "4" }] },
          ],
        },
        {
          title: "km 3: on_board = 2 + 3 = 5",
          body: "The next event is `+3` at km 3: `on_board = 2 + 3 = 5`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "events (sorted)",
              rows: [
                [1, 2],
                [3, 3],
                [5, -2],
                [7, -3],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", label: "on_board += delta", left: "2", op: "+", right: "3", result: "5" },
            { kind: "vars", items: [{ name: "on_board", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Check 5 > 4 → True",
          body:
            "Now the test is `5 > 4` - True. Five riders cannot fit in four seats.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "4",
              result: "True",
              verdict: "too-big",
              verdictText: "over capacity by 1",
            },
          ],
        },
        {
          title: "Return False",
          body:
            "The test fired, so return `False`.\n\nEvery trip produced two events and sorting them is the only expensive part: `O(n log n)` time, `O(n)` space - the optimal approach.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "events (sorted)",
              rows: [
                [1, 2],
                [3, 3],
                [5, -2],
                [7, -3],
              ],
              states: { "1,0": "found", "1,1": "found", "2,0": "out", "2,1": "out", "3,0": "out", "3,1": "out" },
            },
            { kind: "answer", label: "return", value: "False", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
