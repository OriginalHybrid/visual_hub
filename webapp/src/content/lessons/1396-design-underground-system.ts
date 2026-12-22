import type { Lesson } from "../../lib/types";

export const designUndergroundSystem: Lesson = {
  question: 1396,
  statement:
    "Design a system that tracks customers riding an underground railway. `checkIn(id, station, t)` records that customer `id` entered `station` at time `t`; `checkOut(id, station, t)` closes their trip at time `t`; `getAverageTime(start, end)` returns the average duration of all completed trips from `start` to `end`. Only trips that have already checked out count toward an average.",
  example: {
    input:
      'checkIn(45,"Leyton",3); checkIn(32,"Paradise",8); checkIn(27,"Leyton",10); checkOut(45,"Waterloo",15); checkOut(27,"Waterloo",20); checkOut(32,"Cambridge",22); getAverageTime("Paradise","Cambridge"); getAverageTime("Leyton","Waterloo"); checkIn(10,"Leyton",24); getAverageTime("Leyton","Waterloo"); checkOut(10,"Waterloo",38); getAverageTime("Leyton","Waterloo")',
    output: "[14.0, 11.0, 11.0, 12.0]",
    explanation:
      "Paradise → Cambridge has one trip: 22 - 8 = 14. Leyton → Waterloo averages 11 after two trips (12 and 10), stays 11 while rider 10 is still riding, then becomes 12 after the third trip (14).",
  },
  tags: ["Hash Table", "String", "Design"],
  approaches: [
    {
      id: "flat-scan",
      name: "Flat list of trips",
      tagline: "Record every finished trip in one list and rescan it on each query.",
      time: "O(1) checkIn/checkOut · O(T) getAverageTime",
      space: "O(T)",
      pseudocode: [
        "live = {}                     # id -> (station, time)",
        "trips = []                    # every completed trip",
        "checkIn(id, station, t):",
        "    live[id] = (station, t)",
        "checkOut(id, station, t):",
        "    start, t0 = live.pop(id)",
        "    trips.append((start, station, t - t0))",
        "getAverageTime(start, end):",
        "    total, count = 0, 0",
        "    for s, e, d in trips:",
        "        if s == start and e == end:",
        "            total += d",
        "            count += 1",
        "    return total / count",
      ],
      code: `class UndergroundSystem:
    def __init__(self):
        self.live = {}                 # id -> (station, time)
        self.trips = []                # (start, end, duration)

    def checkIn(self, id, stationName, t):
        self.live[id] = (stationName, t)

    def checkOut(self, id, stationName, t):
        start, t0 = self.live.pop(id)
        self.trips.append((start, stationName, t - t0))

    def getAverageTime(self, startStation, endStation):
        total, count = 0, 0
        for s, e, d in self.trips:
            if s == startStation and e == endStation:
                total += d
                count += 1
        return total / count`,
      steps: [
        {
          title: "Two tables, no grouping",
          body:
            "`checkIn` only has to remember where each customer is right now; `checkOut` closes that record and appends one finished trip to a list. Nothing is aggregated yet - `getAverageTime` will do all the work on demand.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "live", entries: [], emptyHint: "no one is riding" },
            { kind: "array", label: "trips", values: [], caption: "no completed trips yet" },
          ],
        },
        {
          title: "Three riders check in",
          body:
            "`checkIn(45,\"Leyton\",3)`, `checkIn(32,\"Paradise\",8)` and `checkIn(27,\"Leyton\",10)` each write one row: `id → (station, time)`.\n\nThree customers are now live. The id is the key, so a rider can only ever have one open record.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "live",
              entries: [
                { key: "45", value: "Leyton · t=3" },
                { key: "32", value: "Paradise · t=8" },
                { key: "27", value: "Leyton · t=10", state: "new" },
              ],
            },
          ],
        },
        {
          title: "checkOut(45): 15 − 3 = 12",
          body:
            "Rider 45 checks out at Waterloo at time 15. Pop the open record: `start = Leyton`, `t0 = 3`. The trip lasted `15 - 3 = 12` seconds, so `(Leyton, Waterloo, 12)` joins the list.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "live",
              entries: [
                { key: "32", value: "Paradise · t=8" },
                { key: "27", value: "Leyton · t=10" },
              ],
            },
            { kind: "calc", label: "duration", left: "15", op: "−", right: "3", result: "12" },
            { kind: "array", label: "trips", values: ["Leyton→Waterloo · 12s"], states: { 0: "found" } },
          ],
        },
        {
          title: "checkOut(27): 20 − 10 = 10",
          body:
            "The second rider also started at Leyton but finishes later. `20 - 10 = 10` seconds, and another `Leyton→Waterloo` tuple is appended - the list keeps duplicates, it does not merge them.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "live",
              entries: [{ key: "32", value: "Paradise · t=8" }],
            },
            { kind: "calc", label: "duration", left: "20", op: "−", right: "10", result: "10" },
            {
              kind: "array",
              label: "trips",
              values: ["Leyton→Waterloo · 12s", "Leyton→Waterloo · 10s"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "checkOut(32): 22 − 8 = 14",
          body:
            "The last rider leaves at Cambridge. `22 - 8 = 14` seconds and the third tuple is appended. `live` is empty again - every trip so far is complete and sitting in one flat list.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "live", entries: [], emptyHint: "no one is riding" },
            { kind: "calc", label: "duration", left: "22", op: "−", right: "8", result: "14" },
            {
              kind: "array",
              label: "trips",
              values: ["Leyton→Waterloo · 12s", "Leyton→Waterloo · 10s", "Paradise→Cambridge · 14s"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "Average Paradise→Cambridge: scan",
          body:
            "`getAverageTime` walks the whole list and keeps only trips whose start **and** end match. Here just one tuple qualifies, so `total = 14` and `count = 1`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "trips",
              values: ["Leyton→Waterloo · 12s", "Leyton→Waterloo · 10s", "Paradise→Cambridge · 14s"],
              states: { 0: "muted", 1: "muted", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "14" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "14 / 1 = 14.0",
          body:
            "Divide the accumulated total by the number of matching trips: `14 / 1 = 14.0`.\n\nThe division is the only place the list is actually summarized - the data is still just three tuples.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "14", op: "/", right: "1", result: "14.0" },
            { kind: "vars", items: [{ name: "returned", value: "14.0" }] },
          ],
        },
        {
          title: "Average Leyton→Waterloo: two matches",
          body:
            "This time two tuples match. Add them as the scan finds them: `12 + 10 = 22`, with `count = 2`.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "trips",
              values: ["Leyton→Waterloo · 12s", "Leyton→Waterloo · 10s", "Paradise→Cambridge · 14s"],
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "22" },
                { name: "count", value: "2" },
              ],
            },
          ],
        },
        {
          title: "22 / 2 = 11.0",
          body:
            "`22 / 2 = 11.0`. If the same query is repeated while rider 10 is still riding, it returns 11.0 again - an open trip is invisible to the list.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "22", op: "/", right: "2", result: "11.0" },
            { kind: "vars", items: [{ name: "returned", value: "11.0" }] },
          ],
        },
        {
          title: "Rider 10 finishes: 38 − 24 = 14",
          body:
            "`checkIn(10,\"Leyton\",24)` then `checkOut(10,\"Waterloo\",38)` adds a fourth tuple: `38 - 24 = 14`.\n\nEvery query rescans the list from scratch, and the list only grows - that is the weakness this design has to fix.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "live", entries: [], emptyHint: "no one is riding" },
            { kind: "calc", label: "duration", left: "38", op: "−", right: "24", result: "14" },
            {
              kind: "array",
              label: "trips",
              values: [
                "Leyton→Waterloo · 12s",
                "Leyton→Waterloo · 10s",
                "Paradise→Cambridge · 14s",
                "Leyton→Waterloo · 14s",
              ],
              states: { 3: "found" },
            },
          ],
        },
        {
          title: "Final average: 36 / 3 = 12.0",
          body:
            "Three Leyton→Waterloo trips now match: `12 + 10 + 14 = 36`, so `36 / 3 = 12.0`.\n\nAll four queries returned exactly the expected values - the design is correct, but each `getAverageTime` is linear in the number of trips.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "trips",
              values: [
                "Leyton→Waterloo · 12s",
                "Leyton→Waterloo · 10s",
                "Paradise→Cambridge · 14s",
                "Leyton→Waterloo · 14s",
              ],
              states: { 0: "found", 1: "found", 2: "muted", 3: "found" },
            },
            { kind: "calc", left: "36", op: "/", right: "3", result: "12.0" },
            {
              kind: "answer",
              label: "returned",
              value: "[14.0, 11.0, 11.0, 12.0]",
              sub: "the four getAverageTime calls",
            },
          ],
        },
      ],
    },
    {
      id: "group-by-route",
      name: "Group trips by route",
      tagline: "Bucket durations under their (start, end) pair so a query only touches its own route.",
      time: "O(1) checkIn/checkOut · O(k) getAverageTime",
      space: "O(T)",
      pseudocode: [
        "live = {}                    # id -> (station, time)",
        "routes = {}                  # (start, end) -> [durations]",
        "checkIn(id, station, t):",
        "    live[id] = (station, t)",
        "checkOut(id, station, t):",
        "    start, t0 = live.pop(id)",
        "    routes[(start, station)].append(t - t0)",
        "getAverageTime(start, end):",
        "    times = routes[(start, end)]",
        "    return sum(times) / len(times)",
      ],
      code: `class UndergroundSystem:
    def __init__(self):
        self.live = {}                   # id -> (station, time)
        self.routes = {}                 # (start, end) -> [durations]

    def checkIn(self, id, stationName, t):
        self.live[id] = (stationName, t)

    def checkOut(self, id, stationName, t):
        start, t0 = self.live.pop(id)
        self.routes.setdefault((start, stationName), []).append(t - t0)

    def getAverageTime(self, startStation, endStation):
        times = self.routes[(startStation, endStation)]
        return sum(times) / len(times)`,
      steps: [
        {
          title: "One bucket per route",
          body:
            "The flat list forced every query to filter unrelated trips. Instead, key a dictionary by the route itself: `(start, end) → list of durations`.\n\nA query now only ever looks at its own bucket - no filtering needed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "live", entries: [], emptyHint: "no one is riding" },
            { kind: "hash", label: "routes", entries: [], emptyHint: "no route recorded" },
          ],
        },
        {
          title: "Same three check-ins",
          body:
            "`checkIn` is unchanged: it stores `id → (station, time)` in `live`. Riders 45, 32 and 27 are riding, and `routes` is still empty - nothing has finished.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "live",
              entries: [
                { key: "45", value: "Leyton · t=3" },
                { key: "32", value: "Paradise · t=8" },
                { key: "27", value: "Leyton · t=10", state: "new" },
              ],
            },
            { kind: "hash", label: "routes", entries: [], emptyHint: "no route recorded" },
          ],
        },
        {
          title: "checkOut(45): open the route",
          body:
            "Pop rider 45: `Leyton` at `t0 = 3`. Compute `15 - 3 = 12` and append it to the bucket for `(Leyton, Waterloo)`.\n\nThe bucket did not exist yet, so `setdefault` creates an empty list first.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "live",
              entries: [
                { key: "32", value: "Paradise · t=8" },
                { key: "27", value: "Leyton · t=10" },
              ],
            },
            { kind: "calc", label: "duration", left: "15", op: "−", right: "3", result: "12" },
            {
              kind: "hash",
              label: "routes",
              entries: [{ key: "Leyton → Waterloo", value: "[12]", state: "new" }],
            },
          ],
        },
        {
          title: "checkOut(27): same bucket",
          body:
            "Rider 27 also traveled Leyton → Waterloo: `20 - 10 = 10` is appended to the **same** bucket, which becomes `[12, 10]`.\n\nThe two trips are now stored together, which is exactly what a query for this route needs.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "live",
              entries: [{ key: "32", value: "Paradise · t=8" }],
            },
            { kind: "calc", label: "duration", left: "20", op: "−", right: "10", result: "10" },
            {
              kind: "hash",
              label: "routes",
              entries: [{ key: "Leyton → Waterloo", value: "[12, 10]", state: "active" }],
            },
          ],
        },
        {
          title: "checkOut(32): a new bucket",
          body:
            "The Paradise → Cambridge trip lasts `22 - 8 = 14` and gets its own bucket. Now `routes` has one list per route.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "live", entries: [], emptyHint: "no one is riding" },
            { kind: "calc", label: "duration", left: "22", op: "−", right: "8", result: "14" },
            {
              kind: "hash",
              label: "routes",
              entries: [
                { key: "Leyton → Waterloo", value: "[12, 10]" },
                { key: "Paradise → Cambridge", value: "[14]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Average Paradise→Cambridge: 14 / 1",
          body:
            "The lookup `routes[(start, end)]` is one dictionary access - the only bucket touched is `[14]`.\n\n`sum([14]) / len([14]) = 14 / 1 = 14.0`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "routes",
              entries: [
                { key: "Leyton → Waterloo", value: "[12, 10]", state: "muted" },
                { key: "Paradise → Cambridge", value: "[14]", state: "found" },
              ],
            },
            { kind: "calc", left: "14", op: "/", right: "1", result: "14.0" },
          ],
        },
        {
          title: "Average Leyton→Waterloo: 22 / 2",
          body:
            "Only the Leyton → Waterloo bucket is read: `[12, 10]`. `sum` gives 22 and `len` gives 2, so `22 / 2 = 11.0`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "routes",
              entries: [
                { key: "Leyton → Waterloo", value: "[12, 10]", state: "found" },
                { key: "Paradise → Cambridge", value: "[14]", state: "muted" },
              ],
            },
            { kind: "calc", left: "22", op: "/", right: "2", result: "11.0" },
          ],
        },
        {
          title: "checkIn(10): query still 11.0",
          body:
            "Rider 10 checks in at Leyton at time 24. `checkIn` touches only `live`, so the next `getAverageTime(Leyton, Waterloo)` still sums `[12, 10]` and returns 11.0.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "live",
              entries: [{ key: "10", value: "Leyton · t=24", state: "new" }],
            },
            { kind: "vars", items: [{ name: "returned", value: "11.0" }] },
          ],
        },
        {
          title: "checkOut(10): bucket grows to [12, 10, 14]",
          body:
            "`38 - 24 = 14` is appended to the same bucket. The average is only recomputed when it is asked for - the bucket is now `[12, 10, 14]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "duration", left: "38", op: "−", right: "24", result: "14" },
            {
              kind: "hash",
              label: "routes",
              entries: [
                { key: "Leyton → Waterloo", value: "[12, 10, 14]", state: "active" },
                { key: "Paradise → Cambridge", value: "[14]" },
              ],
            },
          ],
        },
        {
          title: "Final average: 36 / 3 = 12.0",
          body:
            "`sum([12, 10, 14]) = 36` and `len = 3`, so `36 / 3 = 12.0`. Every query now costs only the size of its own route's list.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "36", op: "/", right: "3", result: "12.0" },
            {
              kind: "answer",
              label: "returned",
              value: "[14.0, 11.0, 11.0, 12.0]",
              sub: "queries now cost O(trips on that route)",
            },
          ],
        },
      ],
    },
    {
      id: "running-totals",
      name: "Running totals",
      tagline: "Keep [total time, trip count] per route and update both at checkOut - every operation becomes O(1).",
      time: "O(1) for every operation",
      space: "O(rides + routes)",
      pseudocode: [
        "live = {}                    # id -> (station, time)",
        "stats = {}                   # (start, end) -> [total, count]",
        "checkIn(id, station, t):",
        "    live[id] = (station, t)",
        "checkOut(id, station, t):",
        "    start, t0 = live.pop(id)",
        "    stats[(start, station)][0] += t - t0",
        "    stats[(start, station)][1] += 1",
        "getAverageTime(start, end):",
        "    total, count = stats[(start, end)]",
        "    return total / count",
      ],
      code: `class UndergroundSystem:
    def __init__(self):
        self.live = {}                   # id -> (station, time)
        self.stats = {}                  # (start, end) -> [total, count]

    def checkIn(self, id, stationName, t):
        self.live[id] = (stationName, t)

    def checkOut(self, id, stationName, t):
        start, t0 = self.live.pop(id)
        route = self.stats.setdefault((start, stationName), [0, 0])
        route[0] += t - t0
        route[1] += 1

    def getAverageTime(self, startStation, endStation):
        total, count = self.stats[(startStation, endStation)]
        return total / count`,
      steps: [
        {
          title: "Precompute the sum, not the list",
          body:
            "The grouped version still summed a list on every query. But the average only needs two numbers per route: the **running total** of durations and the **number of trips**.\n\nUpdate them once at checkout, and a query is a single division.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "live", entries: [], emptyHint: "no one is riding" },
            { kind: "hash", label: "stats", entries: [], emptyHint: "no route recorded" },
          ],
        },
        {
          title: "Three riders check in",
          body:
            "`checkIn` is identical to before: `live[id] = (station, t)`. Riders 45, 32 and 27 are riding and `stats` is untouched.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "live",
              entries: [
                { key: "45", value: "Leyton · t=3" },
                { key: "32", value: "Paradise · t=8" },
                { key: "27", value: "Leyton · t=10", state: "new" },
              ],
            },
            { kind: "hash", label: "stats", entries: [], emptyHint: "no route recorded" },
          ],
        },
        {
          title: "checkOut(45): 12 goes into the total",
          body:
            "Pop rider 45 and compute `15 - 3 = 12`. The route `(Leyton, Waterloo)` has no entry, so `setdefault` creates `[0, 0]`, then the duration is added and the count bumped: `[12, 1]`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "live",
              entries: [
                { key: "32", value: "Paradise · t=8" },
                { key: "27", value: "Leyton · t=10" },
              ],
            },
            { kind: "calc", label: "duration", left: "15", op: "−", right: "3", result: "12" },
            {
              kind: "hash",
              label: "stats",
              entries: [{ key: "Leyton → Waterloo", value: "total 12 · 1 trip", state: "new" }],
            },
          ],
        },
        {
          title: "checkOut(27): total 22, count 2",
          body:
            "`20 - 10 = 10`. The same route is updated in place: `12 + 10 = 22` and the count becomes 2.\n\nLook Ma, no list - just two counters that already hold everything needed for the average.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "live",
              entries: [{ key: "32", value: "Paradise · t=8" }],
            },
            { kind: "calc", label: "duration", left: "20", op: "−", right: "10", result: "10" },
            {
              kind: "hash",
              label: "stats",
              entries: [{ key: "Leyton → Waterloo", value: "total 22 · 2 trips", state: "active" }],
            },
          ],
        },
        {
          title: "checkOut(32): a second route",
          body:
            "`22 - 8 = 14` creates `Paradise → Cambridge: [14, 1]`. Riders are all checked out, so `live` is empty again.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "live", entries: [], emptyHint: "no one is riding" },
            { kind: "calc", label: "duration", left: "22", op: "−", right: "8", result: "14" },
            {
              kind: "hash",
              label: "stats",
              entries: [
                { key: "Leyton → Waterloo", value: "total 22 · 2 trips" },
                { key: "Paradise → Cambridge", value: "total 14 · 1 trip", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Paradise→Cambridge: 14 / 1",
          body:
            "The query reads the tuple `[14, 1]` and divides: `14 / 1 = 14.0`. One dictionary lookup, one division - no scan over any list.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "stats",
              entries: [
                { key: "Leyton → Waterloo", value: "total 22 · 2 trips", state: "muted" },
                { key: "Paradise → Cambridge", value: "total 14 · 1 trip", state: "found" },
              ],
            },
            { kind: "calc", left: "14", op: "/", right: "1", result: "14.0" },
          ],
        },
        {
          title: "Leyton→Waterloo: 22 / 2",
          body:
            "`[22, 2]` gives `22 / 2 = 11.0`. The sum was already computed at checkout - the query is pure arithmetic.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "stats",
              entries: [
                { key: "Leyton → Waterloo", value: "total 22 · 2 trips", state: "found" },
                { key: "Paradise → Cambridge", value: "total 14 · 1 trip", state: "muted" },
              ],
            },
            { kind: "calc", left: "22", op: "/", right: "2", result: "11.0" },
          ],
        },
        {
          title: "checkIn(10) changes nothing",
          body:
            "Rider 10 checks in at Leyton at time 24. `live` grows by one row, but `stats` is not touched - the next query still returns `22 / 2 = 11.0`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "live",
              entries: [{ key: "10", value: "Leyton · t=24", state: "new" }],
            },
            { kind: "vars", items: [{ name: "returned", value: "11.0" }] },
          ],
        },
        {
          title: "checkOut(10): total 36, count 3",
          body:
            "`38 - 24 = 14` is added to the route: `22 + 14 = 36` and the count becomes 3. No matter how many trips a route has, this is two additions.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "duration", left: "38", op: "−", right: "24", result: "14" },
            {
              kind: "hash",
              label: "stats",
              entries: [
                { key: "Leyton → Waterloo", value: "total 36 · 3 trips", state: "active" },
                { key: "Paradise → Cambridge", value: "total 14 · 1 trip" },
              ],
            },
          ],
        },
        {
          title: "Final average: 36 / 3 = 12.0",
          body:
            "`36 / 3 = 12.0`. Every operation - check in, check out, average - is now constant time on average, which is the expected interview answer.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "36", op: "/", right: "3", result: "12.0" },
            {
              kind: "answer",
              label: "returned",
              value: "[14.0, 11.0, 11.0, 12.0]",
              sub: "O(1) per operation · O(rides + routes) space",
            },
          ],
        },
      ],
    },
  ],
};
