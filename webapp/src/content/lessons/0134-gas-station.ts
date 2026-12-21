import type { Lesson } from "../../lib/types";

export const gasStation: Lesson = {
  question: 134,
  statement:
    "There are `n` gas stations on a circular route. Station `i` holds `gas[i]` litres of fuel, and driving from station `i` to station `i + 1` burns `cost[i]` litres. Starting with an empty tank at some station, return the index of the station you can start from to drive around the circuit once, or `-1` if it is impossible. When a solution exists it is unique.",
  example: {
    input: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]",
    output: "3",
    explanation:
      "Starting at station 3 the tank goes 0+4-1=3, 3+5-2=6, 6+1-3=4, 4+2-4=2, 2+3-5=0 - it never drops below zero.",
  },
  tags: ["Array", "Greedy"],
  approaches: [
    {
      id: "try-every-start",
      name: "Try every start",
      tagline: "Simulate the whole circuit from each station and keep the first start that survives.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for start in range(n):",
        "    tank, ok = 0, True",
        "    for step in range(n):",
        "        i = (start + step) % n",
        "        tank += gas[i] - cost[i]",
        "        if tank < 0: ok = False; break",
        "    if ok: return start",
        "return -1",
      ],
      code: `def can_complete_circuit(gas, cost):
    n = len(gas)
    for start in range(n):
        tank, ok = 0, True
        for step in range(n):
            i = (start + step) % n
            tank += gas[i] - cost[i]
            if tank < 0:
                ok = False
                break
        if ok:
            return start
    return -1`,
      steps: [
        {
          title: "Try start = 0",
          body:
            "Every station is a candidate, so the most literal solution tries them all. For `start = 0` we begin with `tank = 0` and assume `ok = True`.\n\n`step` walks n stations forward, wrapping around with `i = (start + step) % n`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "array",
              label: "cost",
              values: [3, 4, 5, 1, 2],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "tank", value: "0" },
                { name: "ok", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Station 0: 0 + 1 - 3 = -2",
          body:
            "At station 0 we gain `gas[0] = 1` and immediately pay `cost[0] = 3` to reach station 1. Tank before: 0. Tank after: `0 + 1 - 3 = -2`.\n\nA negative tank means the car stops between stations - this start is already dead.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "cost",
              values: [3, 4, 5, 1, 2],
              states: { 0: "active" },
            },
            { kind: "calc", label: "tank = tank + gas[i] - cost[i]", left: "0 + 1", op: "−", right: "3", result: "-2" },
            {
              kind: "vars",
              items: [
                { name: "tank before", value: "0" },
                { name: "tank after", value: "-2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Tank < 0 → abandon start 0",
          body:
            "The check `tank < 0` is true, so we set `ok = False` and `break` out of the inner loop. No point simulating the rest - the car is stranded.\n\nThe outer loop then moves to `start = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "start", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ok", value: "False", state: "found" },
                { name: "start", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Starts 1 and 2 die on their first leg",
          body:
            "`start = 1`: `0 + 2 - 4 = -2`. `start = 2`: `0 + 3 - 5 = -2`. Both go negative at the very first station, exactly like start 0.\n\nThree starts eliminated - only 3 and 4 are left to test.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "start", index: 3 }],
            },
            { kind: "calc", label: "start 1", left: "0 + 2", op: "−", right: "4", result: "-2" },
            { kind: "calc", label: "start 2", left: "0 + 3", op: "−", right: "5", result: "-2" },
          ],
        },
        {
          title: "Start 3: 0 + 4 - 1 = 3",
          body:
            "`start = 3` finally has an easy first leg: `gas[3] = 4` minus `cost[3] = 1` leaves `tank = 3`, so the car reaches station 4 comfortably.\n\nThe tank is kept and the drive continues around the circle.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "cost",
              values: [3, 4, 5, 1, 2],
              states: { 3: "active" },
            },
            { kind: "calc", left: "0 + 4", op: "−", right: "1", result: "3", verdict: "match", verdictText: "tank stays positive" },
            {
              kind: "vars",
              items: [
                { name: "tank before", value: "0" },
                { name: "tank after", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Station 4: 3 + 5 - 2 = 6",
          body:
            "Next stop is station 4: `tank = 3 + 5 - 2 = 6`.\n\nThe tank keeps growing - the `tank < 0` check stays quiet.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "cost",
              values: [3, 4, 5, 1, 2],
              states: { 3: "visited", 4: "active" },
            },
            { kind: "calc", left: "3 + 5", op: "−", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "tank before", value: "3" },
                { name: "tank after", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Wrap around: 6 + 1 - 3 = 4, then 4 + 2 - 4 = 2",
          body:
            "`step = 2` gives `i = (3 + 2) % 5 = 0`, so the drive continues at station 0: `6 + 1 - 3 = 4`. Then station 1: `4 + 2 - 4 = 2`.\n\nThe modulo is what makes the route circular - the same arrays are reused after the end.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active", 1: "compare", 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "station 0", left: "6 + 1", op: "−", right: "3", result: "4" },
            { kind: "calc", label: "station 1", left: "4 + 2", op: "−", right: "4", result: "2" },
          ],
        },
        {
          title: "Last leg: 2 + 3 - 5 = 0 → return 3",
          body:
            "The final station is 2: `2 + 3 - 5 = 0`. The tank ends exactly at 0 - never negative - so all n legs succeeded and `ok` stayed true.\n\nReturn `start = 3`. Every other start was already eliminated, which is why the answer is unique.",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "A bad start usually dies in the first few stations, but a crafted input can make n starts each survive ~n stations - that is the O(n²) worst case.",
          },
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2 + 3", op: "−", right: "5", result: "0", verdict: "match", verdictText: "circuit complete" },
            { kind: "answer", label: "return", value: "3", sub: "the tank never went below 0" },
          ],
        },
      ],
    },
    {
      id: "greedy-reset",
      name: "Greedy single pass",
      tagline: "When the tank goes negative, no station since the last start can work - jump the start to i + 1.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "start, tank, total = 0, 0, 0",
        "for i in range(n):",
        "    diff = gas[i] - cost[i]",
        "    tank += diff",
        "    total += diff",
        "    if tank < 0:",
        "        start = i + 1",
        "        tank = 0",
        "return start if total >= 0 else -1",
      ],
      code: `def can_complete_circuit(gas, cost):
    start, tank, total = 0, 0, 0
    for i in range(len(gas)):
        diff = gas[i] - cost[i]
        tank += diff
        total += diff
        if tank < 0:
            start = i + 1
            tank = 0
    return start if total >= 0 else -1`,
      steps: [
        {
          title: "One candidate start and two running sums",
          body:
            "Instead of retrying every start, keep one candidate and two sums: `tank` is the fuel since the candidate start, `total` is the fuel over the whole trip.\n\nIf `tank` ever dips below zero, the candidate is impossible - and so is every station we passed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "tank", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: diff = 1 - 3 = -2",
          body:
            "At station 0 we compute `diff = gas[0] - cost[0] = 1 - 3 = -2`, then add it to both sums: `tank = 0 + (-2) = -2` and `total = 0 + (-2) = -2`.\n\nCompute first - the decision comes next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "diff = gas[i] - cost[i]", left: "1", op: "−", right: "3", result: "-2" },
            {
              kind: "vars",
              items: [
                { name: "tank", value: "0 → -2", state: "found" },
                { name: "total", value: "0 → -2" },
              ],
            },
          ],
        },
        {
          title: "-2 < 0 → reset: start = 1, tank = 0",
          body:
            "`tank = -2` is negative, so the car cannot even leave station 0 from start 0. Set `start = i + 1 = 1` and reset `tank = 0`.\n\nWhy is it safe to skip stations 1 and 2 as well? Between the old start and i the tank was always >= 0 until this point. Any station in between reaches i with even less fuel, so none of them can finish the lap either.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "The key invariant",
            text: "tank is the fuel left when arriving at i + 1 from the candidate start. If that is negative, every start in [start, i] fails, so the next candidate can only be i + 1.",
          },
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "start", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1", state: "active" },
                { name: "tank", value: "0 (reset)" },
                { name: "total", value: "-2" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 - 4 = -2 · i = 2: 3 - 5 = -2",
          body:
            "The same story repeats: `diff = 2 - 4 = -2` makes `tank` negative again, and so does `diff = 3 - 5 = -2` at station 2. `total` keeps the full-trip debt: -2, -4, -6.\n\nEach failure pushes the candidate start one station right.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "i = 1", left: "2", op: "−", right: "4", result: "-2" },
            { kind: "calc", label: "i = 2", left: "3", op: "−", right: "5", result: "-2" },
            {
              kind: "vars",
              items: [
                { name: "tank", value: "-2 after each", state: "found" },
                { name: "total", value: "-2 → -4 → -6" },
              ],
            },
          ],
        },
        {
          title: "Still negative → start = 3, tank = 0",
          body:
            "Both stations drove `tank` below zero, so the candidate jumps to `start = 3` and `tank` resets to 0 once more.\n\nNotice `total = -6` - the trip so far loses fuel overall. The last two stations have to win it back for an answer to exist.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "start", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "3", state: "active" },
                { name: "tank", value: "0 (reset)" },
                { name: "total", value: "-6" },
              ],
            },
          ],
        },
        {
          title: "i = 3: diff = 4 - 1 = 3",
          body:
            "Finally a positive diff: `4 - 1 = 3`. Now `tank = 0 + 3 = 3` and `total = -6 + 3 = -3`.\n\n`tank >= 0`, so the `if` is false and the candidate start stays 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "diff = gas[3] - cost[3]", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "tank", value: "0 → 3", state: "found" },
                { name: "total", value: "-6 → -3" },
              ],
            },
          ],
        },
        {
          title: "i = 4: diff = 5 - 2 = 3",
          body:
            "Last station: `5 - 2 = 3`, so `tank = 3 + 3 = 6` and `total = -3 + 3 = 0`.\n\nThe loop is over and `total = 0 >= 0`: the full trip is feasible, and `start` points at the only place it can begin.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "diff = gas[4] - cost[4]", left: "5", op: "−", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "tank", value: "3 → 6", state: "found" },
                { name: "total", value: "-3 → 0" },
              ],
            },
          ],
        },
        {
          title: "total = 0 ≥ 0 → return start = 3",
          body:
            "The final check `total >= 0` passes, so return `start = 3`. If `total` had been negative the whole circuit would lose fuel and the answer would be -1.\n\nOne pass, two counters - this is the expected interview solution.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "gas",
              values: [1, 2, 3, 4, 5],
              states: { 3: "found" },
              pointers: [{ name: "start", index: 3 }],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "lowest-prefix",
      name: "Minimum prefix sum",
      tagline: "Walk the tank curve once; the best start is right after its lowest point.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prefix, lowest, start = 0, 0, 0",
        "for i in range(n):",
        "    prefix += gas[i] - cost[i]",
        "    if prefix < lowest:",
        "        lowest = prefix",
        "        start = i + 1",
        "return start if prefix >= 0 else -1",
      ],
      code: `def can_complete_circuit(gas, cost):
    prefix, lowest, start = 0, 0, 0
    for i in range(len(gas)):
        prefix += gas[i] - cost[i]
        if prefix < lowest:
            lowest = prefix
            start = i + 1
    return start if prefix >= 0 else -1`,
      steps: [
        {
          title: "The tank curve starts at 0",
          body:
            "Plot the tank level after each station when the trip starts at station 0: `prefix[k]` is the tank after the first k stations. Its increments are the diffs `gas[i] - cost[i]`.\n\nIf the circuit is feasible, starting at the position right after the curve's lowest point never lets the tank go negative.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "diff = gas - cost",
              values: [-2, -2, -2, 3, 3],
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, "·", "·", "·", "·", "·"],
              states: { 0: "active" },
              caption: "prefix[k] = tank after the first k stations",
            },
            {
              kind: "vars",
              items: [
                { name: "lowest", value: "0" },
                { name: "start", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: prefix = 0 + (-2) = -2",
          body:
            "Station 0 loses 2 litres (`1 - 3`), so the curve steps down: `prefix = 0 + (-2) = -2`.\n\nNow compare it with the lowest point seen so far, which is still 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, "·", "·", "·", "·"],
              states: { 1: "active" },
              pointers: [{ name: "prefix", index: 1 }],
            },
            { kind: "calc", label: "prefix += diff", left: "0", op: "+", right: "-2", result: "-2" },
            { kind: "vars", items: [{ name: "lowest", value: "0" }] },
          ],
        },
        {
          title: "-2 < 0 → new lowest, start = 1",
          body:
            "`-2 < 0`, so the lowest point moves: `lowest = -2` and `start = i + 1 = 1`.\n\nMeaning: if a lap is possible at all, beginning at station 1 beats beginning at 0 - the tank at station 1 is 2 higher than at station 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, "·", "·", "·", "·"],
              states: { 1: "found" },
              pointers: [{ name: "lowest", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "lowest", value: "-2", state: "found" },
                { name: "start", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: prefix = -2 + (-2) = -4",
          body:
            "Station 1 also loses 2 litres, so the curve steps down again: `-2 + (-2) = -4`.\n\nCompare: -4 against the current lowest -2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, -4, "·", "·", "·"],
              states: { 1: "found", 2: "active" },
              pointers: [{ name: "prefix", index: 2 }],
            },
            { kind: "calc", label: "prefix += diff", left: "-2", op: "+", right: "-2", result: "-4" },
            { kind: "vars", items: [{ name: "lowest", value: "-2" }] },
          ],
        },
        {
          title: "-4 < -2 → new lowest, start = 2",
          body:
            "`-4 < -2`, so `lowest = -4` and `start = 2`. The best place to begin keeps drifting right as the curve sinks.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, -4, "·", "·", "·"],
              states: { 1: "muted", 2: "found" },
              pointers: [{ name: "lowest", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "lowest", value: "-4", state: "found" },
                { name: "start", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2: prefix = -4 + (-2) = -6",
          body:
            "Station 2 is the last losing one: `-4 + (-2) = -6`. This is the bottom of the curve.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, -4, -6, "·", "·"],
              states: { 2: "muted", 3: "active" },
              pointers: [{ name: "prefix", index: 3 }],
            },
            { kind: "calc", label: "prefix += diff", left: "-4", op: "+", right: "-2", result: "-6" },
            { kind: "vars", items: [{ name: "lowest", value: "-4" }] },
          ],
        },
        {
          title: "-6 < -4 → new lowest, start = 3",
          body:
            "`-6 < -4`, so `lowest = -6` and `start = 3`. From here on the curve can only climb, so this should be the final answer - pending the total check.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, -4, -6, "·", "·"],
              states: { 2: "muted", 3: "found" },
              pointers: [{ name: "lowest", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "lowest", value: "-6", state: "found" },
                { name: "start", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 3 and 4: climb back -3, then 0",
          body:
            "The last two stations each add 3: `-6 + 3 = -3`, then `-3 + 3 = 0`. Neither is below `lowest = -6`, so the `if` never fires - `start` stays 3.\n\nThe curve is complete: its minimum sits at position 3, exactly where a lap begins.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, -4, -6, -3, 0],
              states: { 3: "found", 4: "visited", 5: "visited" },
              pointers: [{ name: "lowest", index: 3 }],
            },
            { kind: "calc", label: "i = 3", left: "-6", op: "+", right: "3", result: "-3" },
            { kind: "calc", label: "i = 4", left: "-3", op: "+", right: "3", result: "0" },
          ],
        },
        {
          title: "prefix = 0 ≥ 0 → return 3",
          body:
            "The final `prefix` equals the total diff: 0. Since `0 >= 0`, the whole circuit is feasible and the answer is `start = 3`.\n\nSame O(n) time as the greedy pass, but the reasoning is geometric: start right after the lowest point of the tank curve.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, -2, -4, -6, -3, 0],
              states: { 3: "found" },
              pointers: [{ name: "start", index: 3 }],
            },
            { kind: "answer", label: "return", value: "3", sub: "argmin of the prefix curve" },
          ],
        },
      ],
    },
  ],
};
