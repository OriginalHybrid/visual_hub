import type { Lesson } from "../../lib/types";

export const minimumNumberOfRefuelingStops: Lesson = {
  question: 871,
  statement:
    "A car starts at position 0 with `startFuel` litres of fuel and must reach `target`. Along the way are stations, where `stations[i] = [position, fuel]` is the fuel available at that position. You may refuel any amount at a station you reach. Return the minimum number of refueling stops needed to reach the target, or `-1` if it is impossible.",
  example: {
    input: "target = 100, startFuel = 10, stations = [[10,60],[20,30],[30,30],[60,40]]",
    output: "2",
    explanation: "Refuel 60 at position 10 (fuel 0 → 60), then 40 at position 60 (fuel 10 → 50); the last 40 miles are covered with 10 to spare.",
  },
  tags: ["Array", "Dynamic Programming", "Greedy", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "try-every-choice",
      name: "Recurse on every choice",
      tagline: "At each reachable station either stop or drive past - explore both and keep the cheapest.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "def dfs(i, fuel, pos):",
        "    if pos + fuel >= target: return 0",
        "    if i == len(stations): return infinity",
        "    gap = stations[i][0] - pos",
        "    if fuel < gap: return infinity",
        "    skip = dfs(i+1, fuel-gap, stations[i][0])",
        "    take = 1 + dfs(i+1, fuel-gap+stations[i][1], stations[i][0])",
        "    return min(skip, take)",
        "return dfs(0, startFuel, 0), or -1 if it is infinity",
      ],
      code: `def min_refuel_stops(target, startFuel, stations):
    def dfs(i, fuel, pos):
        if pos + fuel >= target:
            return 0
        if i == len(stations):
            return float("inf")
        gap = stations[i][0] - pos
        if fuel < gap:
            return float("inf")
        skip = dfs(i + 1, fuel - gap, stations[i][0])
        take = 1 + dfs(i + 1, fuel - gap + stations[i][1], stations[i][0])
        return min(skip, take)

    ans = dfs(0, startFuel, 0)
    return -1 if ans == float("inf") else ans`,
      steps: [
        {
          title: "Car at 0 with 10 fuel",
          body:
            "The state of a subproblem is `(i, fuel, pos)`: sitting at station `i`, at position `pos`, with `fuel` litres. If `pos + fuel >= target` we are done - return 0 stops.\n\nAt the start `0 + 10 = 10 < 100`, so we have to drive.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "stations",
              rows: [
                ["#", "position", "fuel"],
                [0, 10, 60],
                [1, 20, 30],
                [2, 30, 30],
                [3, 60, 40],
              ],
              caption: "target = 100",
            },
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [{ name: "dfs(i=0)", args: "fuel=10, pos=0", state: "active" }],
            },
            {
              kind: "calc",
              label: "can we finish?",
              left: "10",
              op: "<",
              right: "100",
              result: "True",
              verdict: "too-small",
              verdictText: "not at the target yet",
            },
          ],
        },
        {
          title: "Gap to station 0 is 10",
          body:
            "Distance to the first station: `10 − 0 = 10`. We have exactly 10 fuel, so `fuel >= gap` holds and both choices are open - stop here, or drive past.\n\nCompute the gap before deciding anything.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "gap", left: "10", op: "−", right: "0", result: "10" },
            { kind: "calc", label: "fuel vs gap", left: "10", op: "≥", right: "10", result: "True", verdict: "match", verdictText: "both branches possible" },
            {
              kind: "frames",
              frames: [{ name: "dfs(i=0)", args: "fuel=10, pos=0", state: "active" }],
            },
          ],
        },
        {
          title: "Skipping station 0 is a dead end",
          body:
            "Branch one: never refuel at 10. We reach station 20 with `fuel = 10 − 10 = 0`.\n\nThe next gap is `20 − 10 = 10`, but 0 fuel cannot cover it - this branch returns infinity.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "stations",
              rows: [
                ["#", "position", "fuel"],
                [0, 10, 60],
                [1, 20, 30],
                [2, 30, 30],
                [3, 60, 40],
              ],
              states: { "1,1": "visited", "2,1": "active" },
            },
            { kind: "calc", label: "fuel after driving 10", left: "0", op: "−", right: "10", result: "−10", verdict: "too-small", verdictText: "cannot reach station 20" },
            {
              kind: "frames",
              frames: [
                { name: "dfs(i=1)", args: "fuel=0, pos=10", state: "returning" },
                { name: "dfs(i=0)", args: "fuel=10, pos=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Taking station 0: fuel 60",
          body:
            "Branch two: stop at 10 and take the 60 litres. Fuel after the gap was 0, so `0 + 60 = 60`, and one stop is used.\n\nNow `pos + fuel = 70 < 100`, so the search continues to station 20.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "fuel with the refuel", left: "0", op: "+", right: "60", result: "60", verdict: "match", verdictText: "1 stop used" },
            {
              kind: "frames",
              frames: [
                { name: "dfs(i=1)", args: "fuel=60, pos=10", state: "active" },
                { name: "dfs(i=0)", args: "fuel=10, pos=0", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "stations",
              rows: [
                ["#", "position", "fuel"],
                [0, 10, 60],
                [1, 20, 30],
                [2, 30, 30],
                [3, 60, 40],
              ],
              states: { "1,1": "found" },
            },
          ],
        },
        {
          title: "Drive on to position 60",
          body:
            "Skipping 20 and 30: at station 20 `50` fuel remains, at 30 it is `40`. The gap 30 → 60 costs 30, leaving `40 − 30 = 10` at position 60.\n\nSo the call `dfs(4, 10, 60)` is reached - same fuel as before, just further along.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "fuel at 60", left: "40", op: "−", right: "30", result: "10" },
            {
              kind: "matrix",
              label: "stations",
              rows: [
                ["#", "position", "fuel"],
                [0, 10, 60],
                [1, 20, 30],
                [2, 30, 30],
                [3, 60, 40],
              ],
              states: { "1,1": "found", "2,1": "visited", "3,1": "visited", "4,1": "active" },
            },
            {
              kind: "frames",
              frames: [
                { name: "dfs(i=4)", args: "fuel=10, pos=60", state: "active" },
                { name: "dfs(i=3)", args: "fuel=40, pos=30", state: "waiting" },
                { name: "dfs(i=2)", args: "fuel=50, pos=20", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At 60: refuel 40 → reach",
          body:
            "Position 60 is 40 miles from the target and we only have 10 fuel - skipping this station cannot finish. Take it: `10 + 40 = 50`.\n\nNow `50 >= 100 − 60 = 40`, so the inner call returns 0 and this take costs exactly 1 stop.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "fuel with the refuel", left: "10", op: "+", right: "40", result: "50", verdict: "match", verdictText: "50 ≥ 40 → target reachable" },
            {
              kind: "frames",
              frames: [
                { name: "dfs(i=4)", args: "fuel=50, pos=60", state: "returning" },
                { name: "dfs(i=3)", args: "fuel=10, pos=60", state: "active" },
                { name: "dfs(i=2)", args: "fuel=40, pos=30", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 1 + 1 = 2 stops",
          body:
            "The take at 60 returns 1, the take at 10 returns `1 + 1 = 2`, and the skip at 10 returned infinity. The minimum over all explored combinations is 2.\n\nThe recursion is exhaustive but explores both choices at every station - up to `2ⁿ` leaves.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "winning path", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "take at 10 + take at 60" },
            {
              kind: "frames",
              frames: [
                { name: "dfs(i=3)", args: "returns 1", state: "done" },
                { name: "dfs(i=2)", args: "returns 1", state: "done" },
                { name: "dfs(i=1)", args: "returns 1", state: "done" },
                { name: "dfs(i=0)", args: "returns 2", state: "done" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The top-level call returns 2 - two refuels are enough. Nothing was pruned, so this is the true minimum, found by pure search.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "refuel at position 10 and at position 60" }],
        },
      ],
    },
    {
      id: "dp-farthest",
      name: "DP by number of stops",
      tagline: "dp[k] = the farthest distance reachable with k refuels; each station extends every state that can reach it.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [startFuel] + [0] * n",
        "for i, (pos, fuel) in enumerate(stations):",
        "    for k from i down to 0:",
        "        if dp[k] >= pos:",
        "            dp[k+1] = max(dp[k+1], dp[k] + fuel)",
        "return smallest k with dp[k] >= target, else -1",
      ],
      code: `def min_refuel_stops(target, startFuel, stations):
    n = len(stations)
    dp = [startFuel] + [0] * n
    for i, (pos, fuel) in enumerate(stations):
        for k in range(i, -1, -1):
            if dp[k] >= pos:
                dp[k + 1] = max(dp[k + 1], dp[k] + fuel)
    for k, dist in enumerate(dp):
        if dist >= target:
            return k
    return -1`,
      steps: [
        {
          title: "dp[k] = farthest distance with k stops",
          body:
            "Flip the question: instead of tracking fuel, track **distance**. `dp[k]` is the furthest position reachable using `k` refuels - `dp[0] = startFuel`, everything else starts at 0.\n\nEach station can extend every reachable state by one stop, so the table fills station by station.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp (# refuels → distance)",
              values: [10, 0, 0, 0, 0],
              indexLabels: ["k=0", "k=1", "k=2", "k=3", "k=4"],
              states: { 0: "active" },
            },
            {
              kind: "matrix",
              label: "stations",
              rows: [
                ["#", "position", "fuel"],
                [0, 10, 60],
                [1, 20, 30],
                [2, 30, 30],
                [3, 60, 40],
              ],
              caption: "target = 100",
            },
          ],
        },
        {
          title: "Station 10: dp[0] can reach it",
          body:
            "At station 0 (`pos = 10`), check the cheapest state: `dp[0] = 10 >= 10` - yes, the car gets there with 0 stops.\n\nOnly reachable states may be extended.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [10, 0, 0, 0, 0],
              indexLabels: ["k=0", "k=1", "k=2", "k=3", "k=4"],
              states: { 0: "active" },
            },
            { kind: "calc", label: "reach check", left: "10", op: "≥", right: "10", result: "True", verdict: "match", verdictText: "station 10 is reachable" },
          ],
        },
        {
          title: "dp[1] = 10 + 60 = 70",
          body:
            "Spending one stop at this station turns a distance of 10 into `10 + 60 = 70`. Store the best: `dp[1] = max(0, 70) = 70`.\n\nMeaning: with 1 refuel the car can be 70 miles from the start.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [10, 70, 0, 0, 0],
              indexLabels: ["k=0", "k=1", "k=2", "k=3", "k=4"],
              states: { 0: "active", 1: "found" },
            },
            { kind: "calc", label: "new distance", left: "10", op: "+", right: "60", result: "70", verdict: "match", verdictText: "dp[1] = max(0, 70)" },
          ],
        },
        {
          title: "Station 20: dp[2] = 70 + 30 = 100",
          body:
            "Station at 20: `dp[1] = 70 >= 20`, so the 1-stop state can reach it. One more stop gives `70 + 30 = 100`, so `dp[2] = 100`.\n\nWith 2 refuels the car can already cover the whole target.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [10, 70, 100, 0, 0],
              indexLabels: ["k=0", "k=1", "k=2", "k=3", "k=4"],
              states: { 1: "active", 2: "found" },
            },
            { kind: "calc", label: "reach check", left: "70", op: "≥", right: "20", result: "True", verdict: "match", verdictText: "dp[1] reaches station 20" },
            { kind: "calc", label: "new distance", left: "70", op: "+", right: "30", result: "100", verdict: "match", verdictText: "dp[2] = max(0, 100)" },
          ],
        },
        {
          title: "Station 20: dp[0] cannot reach it",
          body:
            "Same station, cheaper state: `dp[0] = 10 < 20`. The 0-stop car runs out before the station, so this `k` is skipped - no update, no error.\n\nThe loop `k` runs **downwards** so the station is never used twice in one update chain.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [10, 70, 100, 0, 0],
              indexLabels: ["k=0", "k=1", "k=2", "k=3", "k=4"],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            { kind: "calc", label: "reach check", left: "10", op: "≥", right: "20", result: "False", verdict: "too-small", verdictText: "skip this k" },
          ],
        },
        {
          title: "Station 30: dp[3] = 100 + 30 = 130",
          body:
            "Station at 30: `dp[2] = 100 >= 30`, so one more stop gives `100 + 30 = 130` → `dp[3] = 130`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [10, 70, 100, 130, 0],
              indexLabels: ["k=0", "k=1", "k=2", "k=3", "k=4"],
              states: { 2: "active", 3: "found" },
            },
            { kind: "calc", label: "reach check", left: "100", op: "≥", right: "30", result: "True", verdict: "match", verdictText: "dp[2] reaches station 30" },
            { kind: "calc", label: "new distance", left: "100", op: "+", right: "30", result: "130", verdict: "match", verdictText: "dp[3] = max(0, 130)" },
          ],
        },
        {
          title: "Station 30: dp[1] gives no improvement",
          body:
            "`dp[1] = 70 >= 30` too, but `70 + 30 = 100`, and `dp[2]` already holds 100. `max(100, 100)` keeps the old value - the table only ever grows.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [10, 70, 100, 130, 0],
              indexLabels: ["k=0", "k=1", "k=2", "k=3", "k=4"],
              states: { 1: "active", 2: "compare" },
            },
            { kind: "calc", label: "candidate", left: "70", op: "+", right: "30", result: "100", verdict: "match", verdictText: "max(100, 100) → unchanged" },
          ],
        },
        {
          title: "Station 60: dp[4] = 130 + 40 = 170",
          body:
            "Station at 60: `dp[3] = 130 >= 60` → `dp[4] = 130 + 40 = 170`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [10, 70, 100, 130, 170],
              indexLabels: ["k=0", "k=1", "k=2", "k=3", "k=4"],
              states: { 3: "active", 4: "found" },
            },
            { kind: "calc", label: "new distance", left: "130", op: "+", right: "40", result: "170", verdict: "match", verdictText: "dp[4] = max(0, 170)" },
          ],
        },
        {
          title: "Station 60: dp[3] = max(130, 140)",
          body:
            "`dp[2] = 100 >= 60` → candidate `100 + 40 = 140`, which beats the stored 130. `dp[3]` becomes 140.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [10, 70, 100, 140, 170],
              indexLabels: ["k=0", "k=1", "k=2", "k=3", "k=4"],
              states: { 2: "active", 3: "found" },
            },
            { kind: "calc", label: "new distance", left: "100", op: "+", right: "40", result: "140", verdict: "match", verdictText: "dp[3] = max(130, 140)" },
          ],
        },
        {
          title: "Station 60: dp[2] = max(100, 110)",
          body:
            "`dp[1] = 70 >= 60` → `70 + 40 = 110` beats 100, so `dp[2]` becomes 110. (`dp[0] = 10` cannot reach 60 and is skipped.)",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [10, 70, 110, 140, 170],
              indexLabels: ["k=0", "k=1", "k=2", "k=3", "k=4"],
              states: { 1: "active", 2: "found" },
            },
            { kind: "calc", label: "new distance", left: "70", op: "+", right: "40", result: "110", verdict: "match", verdictText: "dp[2] = max(100, 110)" },
          ],
        },
        {
          title: "First k that reaches 100 is 2",
          body:
            "Scan the finished table: `dp[0] = 10`, `dp[1] = 70`, `dp[2] = 110` - the first value at least 100 is at `k = 2`.\n\n`dp[3] = 140` and `dp[4] = 170` are larger but use more stops, so they do not matter.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: [10, 70, 110, 140, 170],
              indexLabels: ["k=0", "k=1", "k=2", "k=3", "k=4"],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "out", 4: "out" },
              pointers: [{ name: "answer", index: 2 }],
            },
            { kind: "answer", label: "return", value: "2", sub: "smallest k with dp[k] ≥ 100" },
          ],
        },
      ],
    },
    {
      id: "max-heap-greedy",
      name: "Greedy with a max-heap",
      tagline: "Drive on credit: pass stations without deciding, and when fuel runs out retroactively take the biggest tank you passed.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "heap = []; stops = 0; reach = startFuel; prev = 0",
        "for pos, fuel in stations + [(target, 0)]:",
        "    reach -= pos - prev",
        "    while reach < 0 and heap:",
        "        reach += -heappop(heap)",
        "        stops += 1",
        "    if reach < 0: return -1",
        "    heappush(heap, -fuel)",
        "    prev = pos",
        "return stops",
      ],
      code: `import heapq

def min_refuel_stops(target, startFuel, stations):
    heap = []
    stops = 0
    reach = startFuel
    prev = 0
    for pos, fuel in stations + [(target, 0)]:
        reach -= pos - prev
        while reach < 0 and heap:
            reach += -heapq.heappop(heap)
            stops += 1
        if reach < 0:
            return -1
        heapq.heappush(heap, -fuel)
        prev = pos
    return stops`,
      steps: [
        {
          title: "Drive first, decide later",
          body:
            "The greedy never commits early. Drive as if you will not refuel, and remember every station's fuel in a max-heap. Only when fuel would go negative do you retroactively \"stop\" at the best station already passed.\n\n`reach` is fuel in the tank and `prev` is the last position accounted for.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "stations",
              rows: [
                ["#", "position", "fuel"],
                [0, 10, 60],
                [1, 20, 30],
                [2, 30, 30],
                [3, 60, 40],
              ],
              caption: "target = 100",
            },
            { kind: "stack", label: "max-heap (top = biggest tank)", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "10" },
                { name: "stops", value: "0" },
                { name: "prev", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Position 10: reach 10 − 10 = 0",
          body:
            "Distance since `prev`: `10 − 0 = 10`. Subtract it from the tank: `reach = 0`.\n\nNot negative, so no refuel is needed. Push this station's 60 for later - we may still come back to it.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "fuel spent", left: "10", op: "−", right: "10", result: "0", verdict: "match", verdictText: "still non-negative" },
            { kind: "stack", label: "max-heap (top = biggest tank)", items: [{ value: "60", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "0" },
                { name: "stops", value: "0" },
                { name: "prev", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Position 20: −10 → take the 60",
          body:
            "Drive 10 more: `0 − 10 = −10`. We would be stranded - but station 10 was passed, so pretend we refueled there: pop the biggest tank, `−10 + 60 = 50`, and count one stop.\n\nThen push this station's 30. The 60 is gone from the heap.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "fuel spent", left: "0", op: "−", right: "10", result: "−10", verdict: "too-small", verdictText: "empty tank" },
            { kind: "calc", label: "borrow the best tank", left: "−10", op: "+", right: "60", result: "50", verdict: "match", verdictText: "stops = 1" },
            { kind: "stack", label: "max-heap after", items: [{ value: "30", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "50" },
                { name: "stops", value: "1", state: "found" },
                { name: "prev", value: "20" },
              ],
            },
          ],
        },
        {
          title: "Position 30: reach = 50 − 10 = 40",
          body:
            "Another 10 miles: `reach = 40`. No shortage, so nothing is popped. Push the 30 from this station.\n\nTwo 30s now sit in the heap - they are interchangeable, which is exactly why the heap only stores fuel amounts, not station identities.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "fuel spent", left: "50", op: "−", right: "10", result: "40", verdict: "match", verdictText: "still non-negative" },
            { kind: "stack", label: "max-heap (top = biggest tank)", items: [{ value: "30" }, { value: "30", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "40" },
                { name: "stops", value: "1" },
                { name: "prev", value: "30" },
              ],
            },
          ],
        },
        {
          title: "Position 60: reach = 40 − 30 = 10",
          body:
            "The long leg 30 → 60 costs 30: `40 − 30 = 10`. Still non-negative, so drive on and push the 40.\n\nHeap now: 40 (new), 30, 30.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "fuel spent", left: "40", op: "−", right: "30", result: "10", verdict: "match", verdictText: "still non-negative" },
            { kind: "stack", label: "max-heap (top = biggest tank)", items: [{ value: "40", state: "active" }, { value: "30" }, { value: "30" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "10" },
                { name: "stops", value: "1" },
                { name: "prev", value: "60" },
              ],
            },
          ],
        },
        {
          title: "Target 100: −30 → take the 40",
          body:
            "The last leg is 40 miles but only 10 fuel is left: `10 − 40 = −30`. Pop the largest tank passed - the 40 from position 60: `−30 + 40 = 10`, stops = 2.\n\nStill non-negative, so the target is reached.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "fuel spent", left: "10", op: "−", right: "40", result: "−30", verdict: "too-small", verdictText: "empty tank again" },
            { kind: "calc", label: "borrow the best tank", left: "−30", op: "+", right: "40", result: "10", verdict: "match", verdictText: "stops = 2" },
            { kind: "stack", label: "max-heap after", items: [{ value: "30" }, { value: "30" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "reach", value: "10", state: "found" },
                { name: "stops", value: "2", state: "found" },
                { name: "prev", value: "60" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The sentinel station `(target, 0)` ends the loop and `stops = 2` is returned. Each station enters and leaves the heap at most once, so the whole drive is `O(n log n)`.\n\nIf the heap had run dry while `reach < 0`, the answer would have been -1.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n log n) · one heap, one pass" }],
        },
      ],
    },
  ],
};
