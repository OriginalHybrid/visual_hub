import type { Lesson } from "../../lib/types";

export const corporateFlightBookings: Lesson = {
  question: 1109,
  statement:
    "There are `n` flights numbered 1 to n. Each booking `[first, last, seats]` reserves `seats` seats on every flight from `first` to `last` inclusive. Return an array of length `n` where the i-th entry is the total seats reserved on flight i+1.",
  example: {
    input: "bookings = [[1,2,10],[2,3,20],[2,5,25]], n = 5",
    output: "[10,55,45,25,25]",
    explanation:
      "Flight 1 gets 10. Flight 2 gets 10 + 20 + 25 = 55. Flights 3, 4 and 5 get 20 + 25 = 45, 25 and 25.",
  },
  tags: ["Array", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Add flight by flight",
      tagline: "Touch every flight of every booking - the literal translation of the problem.",
      time: "O(n · m)",
      space: "O(n)",
      pseudocode: [
        "seats = [0] * n",
        "for first, last, k in bookings:",
        "    for f in range(first, last + 1):",
        "        seats[f - 1] += k",
        "return seats",
      ],
      code: `def corp_flight_bookings(bookings, n):
    seats = [0] * n
    for first, last, k in bookings:
        for f in range(first, last + 1):
            seats[f - 1] += k
    return seats`,
      steps: [
        {
          title: "Flights become array cells",
          body:
            "`seats[f - 1]` holds the total for flight `f`, so 5 flights need 5 cells, all starting at 0.\n\nEach booking `[first, last, k]` will add `k` seats to every flight in `first..last` - the rows below are exactly that input.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [0, 0, 0, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5"],
            },
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              caption: "each row: first flight, last flight, seats",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Booking [1,2,10]: flights 1-2",
          body:
            "The inner loop walks `f` from 1 to 2. Start with flight 1: `seats[0] = 0`, and `0 + 10 = 10`.\n\nThe two highlighted cells are the whole range this booking touches.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [0, 0, 0, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "f", index: 0 }],
            },
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10" },
          ],
        },
        {
          title: "After booking 1: [10,10,0,0,0]",
          body:
            "Both flights received their seats: `0 + 10 = 10` on flight 1 and `0 + 10 = 10` on flight 2.\n\nThe next booking now starts its own inner loop.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [10, 10, 0, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5"],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited" },
            },
          ],
        },
        {
          title: "Booking [2,3,20]: flights 2-3",
          body:
            "Second row: `first = 2`, `last = 3`. Flight 2 already holds 10 seats, so its addition is `10 + 20 = 30`.\n\nFlight 3 will get `0 + 20 = 20` in the same inner loop.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [10, 10, 0, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5"],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "f", index: 1 }],
            },
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "active",
                "1,1": "active",
                "1,2": "active",
              },
            },
            { kind: "calc", left: "10", op: "+", right: "20", result: "30" },
          ],
        },
        {
          title: "After booking 2: [10,30,20,0,0]",
          body:
            "Flight 2: `10 + 20 = 30`. Flight 3: `0 + 20 = 20`.\n\nOnly the range of the current booking ever changes - every other cell keeps its value.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [10, 30, 20, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5"],
              states: { 1: "visited", 2: "visited" },
            },
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
              },
            },
          ],
        },
        {
          title: "Booking [2,5,25]: flights 2-5",
          body:
            "The last row covers four flights. Its first addition is on flight 2: `30 + 25 = 55`.\n\nThe same +25 then lands on flights 3, 4 and 5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [10, 30, 20, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5"],
              states: { 1: "active", 2: "compare", 3: "compare", 4: "compare" },
              pointers: [{ name: "f", index: 1 }],
            },
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            { kind: "calc", left: "30", op: "+", right: "25", result: "55" },
          ],
        },
        {
          title: "After booking 3: [10,55,45,25,25]",
          body:
            "Flight 2: `30 + 25 = 55`. Flight 3: `20 + 25 = 45`. Flights 4 and 5: `0 + 25 = 25` each.\n\nThat was 2 + 2 + 4 = 8 additions here - but a booking can cover all n flights, so the worst case is n × m.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [10, 55, 45, 25, 25],
              indexLabels: ["f1", "f2", "f3", "f4", "f5"],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              states: {
                "2,0": "visited",
                "2,1": "visited",
                "2,2": "visited",
              },
            },
          ],
        },
        {
          title: "Return seats",
          body:
            "Every booking has been applied, so `seats` is the answer: `[10, 55, 45, 25, 25]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [10, 55, 45, 25, 25],
              indexLabels: ["f1", "f2", "f3", "f4", "f5"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[10, 55, 45, 25, 25]",
              sub: "O(n · m) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "event-sweep",
      name: "Boundary events + sweep",
      tagline: "Turn each range into a start event and an end event, then sweep the flights once.",
      time: "O(m + n)",
      space: "O(m)",
      pseudocode: [
        "delta = {}",
        "for first, last, k in bookings:",
        "    delta[first] = delta.get(first, 0) + k",
        "    delta[last + 1] = delta.get(last + 1, 0) - k",
        "seats = []",
        "running = 0",
        "for f in range(1, n + 1):",
        "    running += delta.get(f, 0)",
        "    seats.append(running)",
        "return seats",
      ],
      code: `def corp_flight_bookings(bookings, n):
    delta = {}
    for first, last, k in bookings:
        delta[first] = delta.get(first, 0) + k
        delta[last + 1] = delta.get(last + 1, 0) - k
    seats = []
    running = 0
    for f in range(1, n + 1):
        running += delta.get(f, 0)
        seats.append(running)
    return seats`,
      steps: [
        {
          title: "A range is two events",
          body:
            "Adding `k` to flights `first..last` is the same as `+k` when the range starts and `−k` right after it ends. Store those boundary events in a map instead of touching every flight.\n\nRow `[1, 2, 10]` becomes `+10` at flight 1 and `−10` at flight 3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              caption: "each row: first flight, last flight, seats",
            },
            { kind: "hash", label: "delta", entries: [], emptyHint: "no events yet" },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Booking [1,2,10]: +10 at 1",
          body:
            "`delta.get(1, 0)` is 0 because flight 1 has no event yet, so `0 + 10 = 10`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10" },
            { kind: "hash", label: "delta", entries: [{ key: "1", value: "+10", state: "new" }] },
          ],
        },
        {
          title: "Booking [1,2,10]: −10 at 3",
          body:
            "The range ends at flight 2, so the subtraction goes one past it: `last + 1 = 3`. `0 − 10 = −10`.\n\nFrom flight 3 on, this −10 cancels the +10 from flight 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "−", right: "10", result: "−10" },
            {
              kind: "hash",
              label: "delta",
              entries: [
                { key: "1", value: "+10" },
                { key: "3", value: "−10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Booking [2,3,20]: +20 at 2",
          body: "`delta.get(2, 0) = 0`, so `0 + 20 = 20`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "20", result: "20" },
            {
              kind: "hash",
              label: "delta",
              entries: [
                { key: "1", value: "+10" },
                { key: "2", value: "+20", state: "new" },
                { key: "3", value: "−10" },
              ],
            },
          ],
        },
        {
          title: "Booking [2,3,20]: −20 at 4",
          body: "This range ends at 3, so the −20 event sits on flight 4: `0 − 20 = −20`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "−", right: "20", result: "−20" },
            {
              kind: "hash",
              label: "delta",
              entries: [
                { key: "1", value: "+10" },
                { key: "2", value: "+20" },
                { key: "3", value: "−10" },
                { key: "4", value: "−20", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Booking [2,5,25]: +25 at 2",
          body:
            "Flight 2 already has +20, so `delta.get(2, 0)` is 20 this time: `20 + 25 = 45`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              states: {
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            { kind: "calc", left: "20", op: "+", right: "25", result: "45" },
            {
              kind: "hash",
              label: "delta",
              entries: [
                { key: "1", value: "+10" },
                { key: "2", value: "+45", state: "found" },
                { key: "3", value: "−10" },
                { key: "4", value: "−20" },
              ],
            },
          ],
        },
        {
          title: "Booking [2,5,25]: −25 at 6",
          body:
            "The last range ends at flight 5, so the −25 goes to flight 6 - one past the last flight. The sweep never reads it, but the rule stays uniform: `0 − 25 = −25`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "−", right: "25", result: "−25" },
            {
              kind: "hash",
              label: "delta",
              entries: [
                { key: "1", value: "+10" },
                { key: "2", value: "+45" },
                { key: "3", value: "−10" },
                { key: "4", value: "−20" },
                { key: "6", value: "−25", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sweep flight 1: 0 + 10 = 10",
          body:
            "Now replay the events in flight order with a running total. At flight 1 the map holds +10: `running = 0 + 10 = 10` seats.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "delta",
              entries: [
                { key: "1", value: "+10", state: "active" },
                { key: "2", value: "+45" },
                { key: "3", value: "−10" },
                { key: "4", value: "−20" },
                { key: "6", value: "−25" },
              ],
            },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10" },
            {
              kind: "array",
              label: "seats",
              values: [10],
              indexLabels: ["f1"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Flight 2: 10 + 45 = 55",
          body:
            "Flight 2's event is +45 - the +20 and +25 merged in the map. `running = 10 + 45 = 55`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "delta",
              entries: [
                { key: "1", value: "+10" },
                { key: "2", value: "+45", state: "active" },
                { key: "3", value: "−10" },
                { key: "4", value: "−20" },
                { key: "6", value: "−25" },
              ],
            },
            { kind: "calc", left: "10", op: "+", right: "45", result: "55" },
            {
              kind: "array",
              label: "seats",
              values: [10, 55],
              indexLabels: ["f1", "f2"],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "Flight 3: 55 − 10 = 45",
          body: "The first booking's range ends here: −10 arrives. `running = 55 − 10 = 45`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "delta",
              entries: [
                { key: "1", value: "+10" },
                { key: "2", value: "+45" },
                { key: "3", value: "−10", state: "active" },
                { key: "4", value: "−20" },
                { key: "6", value: "−25" },
              ],
            },
            { kind: "calc", left: "55", op: "−", right: "10", result: "45" },
            {
              kind: "array",
              label: "seats",
              values: [10, 55, 45],
              indexLabels: ["f1", "f2", "f3"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "Flight 4: 45 − 20 = 25",
          body: "The second booking ends: `45 − 20 = 25`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "delta",
              entries: [
                { key: "1", value: "+10" },
                { key: "2", value: "+45" },
                { key: "3", value: "−10" },
                { key: "4", value: "−20", state: "active" },
                { key: "6", value: "−25" },
              ],
            },
            { kind: "calc", left: "45", op: "−", right: "20", result: "25" },
            {
              kind: "array",
              label: "seats",
              values: [10, 55, 45, 25],
              indexLabels: ["f1", "f2", "f3", "f4"],
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "Flight 5: 25 + 0 = 25 → return",
          body:
            "There is no entry for flight 5, so `delta.get(5, 0) = 0` and `running = 25 + 0 = 25`. The seats list is complete - return it.\n\nEach booking wrote 2 events and each flight was swept once: the map earns its keep when ranges are long.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "delta",
              entries: [
                { key: "1", value: "+10" },
                { key: "2", value: "+45" },
                { key: "3", value: "−10" },
                { key: "4", value: "−20" },
                { key: "6", value: "−25", state: "muted" },
              ],
            },
            { kind: "calc", left: "25", op: "+", right: "0", result: "25" },
            {
              kind: "array",
              label: "seats",
              values: [10, 55, 45, 25, 25],
              indexLabels: ["f1", "f2", "f3", "f4", "f5"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[10, 55, 45, 25, 25]",
              sub: "O(m + n) time · O(m) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "difference-array",
      name: "Difference array",
      tagline: "One +k and one −k per booking, then a single prefix pass - the classic difference array.",
      time: "O(m + n)",
      space: "O(n)",
      pseudocode: [
        "diff = [0] * (n + 1)",
        "for first, last, k in bookings:",
        "    diff[first - 1] += k",
        "    diff[last] -= k",
        "for i in 1..n-1:",
        "    diff[i] += diff[i - 1]",
        "return diff[:n]",
      ],
      code: `def corp_flight_bookings(bookings, n):
    diff = [0] * (n + 1)
    for first, last, k in bookings:
        diff[first - 1] += k
        diff[last] -= k
    for i in range(1, n):
        diff[i] += diff[i - 1]
    return diff[:n]`,
      steps: [
        {
          title: "A ledger of changes, not totals",
          body:
            "`diff[i]` records how much the seat count changes when flight `i + 1` begins. It is a ledger of deltas - the real totals only appear after a prefix pass.\n\nA booking `[first, last, k]` writes just two cells: `+k` at index `first − 1` and `−k` at index `last`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [0, 0, 0, 0, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5", "end"],
              caption: "diff[i] = change applied from flight i+1 onward",
            },
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              caption: "each row: first flight, last flight, seats",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Booking [1,2,10]: diff[0] += 10",
          body:
            "`first − 1 = 0`: the first flight is index 0. `0 + 10 = 10`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [0, 0, 0, 0, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5", "end"],
              states: { 0: "active" },
              pointers: [{ name: "first−1", index: 0 }],
            },
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10" },
          ],
        },
        {
          title: "Booking [1,2,10]: diff[2] −= 10",
          body:
            "`last = 2`: the seats stop after flight 2, so index 2 gets the opposite update. `0 − 10 = −10`.\n\nA +10 followed by a −10 is exactly a range of length 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [10, 0, 0, 0, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5", "end"],
              states: { 0: "visited", 2: "active" },
              pointers: [{ name: "last", index: 2 }],
            },
            { kind: "calc", left: "0", op: "−", right: "10", result: "−10" },
          ],
        },
        {
          title: "Booking [2,3,20]: diff[1] += 20",
          body: "`first − 1 = 1`. `0 + 20 = 20`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [10, 0, -10, 0, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5", "end"],
              states: { 1: "active", 2: "visited" },
              pointers: [{ name: "first−1", index: 1 }],
            },
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "1,0": "active", "1,1": "active", "1,2": "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "20", result: "20" },
          ],
        },
        {
          title: "Booking [2,3,20]: diff[3] −= 20",
          body: "`last = 3`, so the range closes at index 3: `0 − 20 = −20`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [10, 20, -10, 0, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5", "end"],
              states: { 1: "visited", 3: "active" },
              pointers: [{ name: "last", index: 3 }],
            },
            { kind: "calc", left: "0", op: "−", right: "20", result: "−20" },
          ],
        },
        {
          title: "Booking [2,5,25]: diff[1] += 25",
          body:
            "`first − 1 = 1` again, and this cell already holds 20: `20 + 25 = 45`.\n\nThe two bookings starting at flight 2 are merged into one event.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [10, 20, -10, -20, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5", "end"],
              states: { 1: "active", 3: "visited" },
              pointers: [{ name: "first−1", index: 1 }],
            },
            {
              kind: "matrix",
              label: "bookings",
              rows: [
                [1, 2, 10],
                [2, 3, 20],
                [2, 5, 25],
              ],
              states: {
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            { kind: "calc", left: "20", op: "+", right: "25", result: "45" },
          ],
        },
        {
          title: "Booking [2,5,25]: diff[5] −= 25",
          body: "`last = 5`, so index 5 (the `end` slot) gets `0 − 25 = −25`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [10, 45, -10, -20, 0, 0],
              indexLabels: ["f1", "f2", "f3", "f4", "f5", "end"],
              states: { 1: "visited", 5: "active" },
              pointers: [{ name: "last", index: 5 }],
            },
            { kind: "calc", left: "0", op: "−", right: "25", result: "−25" },
          ],
        },
        {
          title: "Prefix i = 1: 45 + 10 = 55",
          body:
            "The ledger is complete: `[10, 45, −10, −20, 0, −25]`. Now turn it into totals - each cell absorbs everything to its left.\n\n`diff[1] = diff[1] + diff[0] = 45 + 10 = 55`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [10, 45, -10, -20, 0, -25],
              indexLabels: ["f1", "f2", "f3", "f4", "f5", "end"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "45", op: "+", right: "10", result: "55" },
          ],
        },
        {
          title: "Prefix i = 2: −10 + 55 = 45",
          body:
            "The −10 from booking 1 now cancels part of the running total: `−10 + 55 = 45`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [10, 55, -10, -20, 0, -25],
              indexLabels: ["f1", "f2", "f3", "f4", "f5", "end"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "-10", op: "+", right: "55", result: "45" },
          ],
        },
        {
          title: "Prefix i = 3: −20 + 45 = 25",
          body: "`−20 + 45 = 25` - booking 2's range has ended.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [10, 55, 45, -20, 0, -25],
              indexLabels: ["f1", "f2", "f3", "f4", "f5", "end"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "-20", op: "+", right: "45", result: "25" },
          ],
        },
        {
          title: "Prefix i = 4: 0 + 25 = 25",
          body:
            "`0 + 25 = 25` - there is no event at flight 5, so the total simply carries over.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [10, 55, 45, 25, 0, -25],
              indexLabels: ["f1", "f2", "f3", "f4", "f5", "end"],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "0", op: "+", right: "25", result: "25" },
          ],
        },
        {
          title: "Slice off the end slot",
          body:
            "The prefix pass produced `[10, 55, 45, 25, 25, −25]`. The last cell is the event after flight 5 - it is not a flight, so `diff[:n]` drops it.\n\nThe answer is `[10, 55, 45, 25, 25]`: one pass over bookings, one over flights.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "diff (after prefix)",
              values: [10, 55, 45, 25, 25, -25],
              indexLabels: ["f1", "f2", "f3", "f4", "f5", "end"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[10, 55, 45, 25, 25]",
              sub: "diff[:5] · O(m + n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
