import type { Lesson } from "../../lib/types";

export const maximumProfitOfOperatingACentennialWheel: Lesson = {
  question: 1599,
  statement:
    "You operate a Centennial Wheel with four gondolas, and only the bottom gondola can board. Before the i-th rotation `customers[i]` people arrive; the rotation boards up to 4 waiting people, costs `runningCost`, and every boarded person pays `boardingCost`. Boarding is always greedy - fill the wheel if you can. Return the smallest number of rotations at which the maximum profit is first reached, or -1 if no rotation is profitable.",
  example: {
    input: "customers = [8, 3], boardingCost = 5, runningCost = 6",
    output: "3",
    explanation:
      "Rotation 1: 8 arrive, 4 board → 4×5 − 6 = 14. Rotation 2: 3 more arrive (7 waiting), 4 board → 28 total. Rotation 3: the last 3 board → 37 total, the peak, so the answer is 3.",
  },
  tags: ["Array", "Simulation", "Greedy"],
  approaches: [
    {
      id: "queue-simulation",
      name: "Waiting-line simulation",
      tagline: "Keep the waiting customers in a queue and rotate the wheel one turn at a time.",
      time: "O(n + rotations)",
      space: "O(n)",
      pseudocode: [
        "line = deque()              # waiting groups, front boards first",
        "profit, best = 0, 0",
        "best_run, run, i = -1, 0, 0",
        "while i < len(customers) or line:",
        "    if i < len(customers):",
        "        line.append(customers[i]); i += 1",
        "    boarded = 0",
        "    while line and boarded < 4:",
        "        take = min(line[0], 4 - boarded)",
        "        line[0] -= take; boarded += take",
        "        if line[0] == 0: line.popleft()",
        "    profit += boarded * boardingCost - runningCost",
        "    run += 1",
        "    if profit > best:",
        "        best, best_run = profit, run",
        "return best_run",
      ],
      code: `from collections import deque
def min_operations_max_profit(customers, boardingCost, runningCost):
    line = deque()               # waiting groups, front boards first
    profit = best = 0
    best_run, run, i = -1, 0, 0
    while i < len(customers) or line:
        if i < len(customers):
            line.append(customers[i])
            i += 1
        boarded = 0
        while line and boarded < 4:
            take = min(line[0], 4 - boarded)
            line[0] -= take
            boarded += take
            if line[0] == 0:
                line.popleft()
        profit += boarded * boardingCost - runningCost
        run += 1
        if profit > best:
            best, best_run = profit, run
    return best_run`,
      steps: [
        {
          title: "One queue, one record book",
          body:
            "The literal model: waiting customers stand in a FIFO queue. Each rotation, the newly arrived group joins the back and the wheel boards up to 4 people from the front.\n\n`profit` is the running total, `best` its maximum so far, and `best_run` the rotation where that maximum first happened - still -1 because nothing has run yet.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [8, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "groups still to arrive",
            },
            { kind: "array", label: "line (front → back)", values: [], caption: "nobody is waiting yet" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "0" },
                { name: "profit", value: "0" },
                { name: "best", value: "0" },
                { name: "best_run", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Rotation 1: 8 arrive",
          body:
            "`i = 0 < 2`, so `customers[0] = 8` joins the back of the line and `i` advances to 1.\n\nThe queue only holds data - nobody has boarded yet.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [8, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "reading customers[0] · i becomes 1",
            },
            { kind: "array", label: "line (front → back)", values: [8], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "Board 4 from the front",
          body:
            "The inner loop boards while seats remain: `take = min(line[0], 4 - boarded) = min(8, 4) = 4`.\n\nThe front group keeps `8 - 4 = 4` people. It is not empty, so it stays at the front.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "line (front → back)",
              values: [4],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
              caption: "the 8-group became a 4-group",
            },
            {
              kind: "vars",
              items: [
                { name: "take", value: "min(8, 4) = 4" },
                { name: "boarded", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Profit 14 → new best",
          body:
            "The rotation earned `4 × 5 = 20` from boarding and cost 6: `profit = 0 + 20 - 6 = 14`.\n\n`run` has just become 1, and `14 > best = 0`, so the record improves: `best = 14`, `best_run = 1`.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "array", label: "line", values: [4], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "calc",
              left: "0 + 4 × 5",
              op: "−",
              right: "6",
              result: "14",
              verdict: "match",
              verdictText: "14 > best 0 → best_run = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "profit", value: "14" },
                { name: "best", value: "14" },
                { name: "best_run", value: "1" },
                { name: "run", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Rotation 2: 3 more arrive",
          body:
            "`i = 1 < 2`, so 3 joins the back: `line = [4, 3]`. The leftover 4 is still at the front and boards first - that is what FIFO means.\n\n`i` becomes 2, the end of the arrival list.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [8, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              caption: "reading customers[1] · i becomes 2",
            },
            {
              kind: "array",
              label: "line (front → back)",
              values: [4, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Board 4 from the front",
          body:
            "`take = min(4, 4) = 4`: the front group empties, so `popleft()` removes it and only `[3]` remains.\n\nOnly when the front is gone does the next group become the front.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "line (front → back)",
              values: [3],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
              caption: "the 4-group was fully boarded and popped",
            },
            {
              kind: "vars",
              items: [
                { name: "take", value: "min(4, 4) = 4" },
                { name: "boarded", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Profit 28 → new best",
          body:
            "`profit = 14 + 4 × 5 - 6 = 28`, which beats 14, so `run` increments to 2 and `best_run` becomes 2.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "array", label: "line", values: [3], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "calc",
              left: "14 + 4 × 5",
              op: "−",
              right: "6",
              result: "28",
              verdict: "match",
              verdictText: "28 > best 14 → best_run = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "profit", value: "28" },
                { name: "best", value: "28" },
                { name: "best_run", value: "2" },
                { name: "run", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Rotation 3: board the last 3",
          body:
            "`i = 2 = len(customers)`, so no group joins - but `line = [3]` keeps the loop alive. `take = min(3, 4) = 3`, the group empties and is popped.\n\nThe line is empty now; nothing is waiting.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [8, 3],
              states: { 0: "visited", 1: "visited" },
              caption: "i = 2: no arrivals left",
            },
            {
              kind: "array",
              label: "line (front → back)",
              values: [3],
              states: { 0: "out" },
              caption: "popped - the line is empty after this",
            },
            {
              kind: "vars",
              items: [
                { name: "take", value: "min(3, 4) = 3" },
                { name: "boarded", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Profit 37 → new best",
          body:
            "`profit = 28 + 3 × 5 - 6 = 37`, the highest total yet, so `best_run = 3`.\n\nAfter this rotation both the arrivals and the line are exhausted - the while loop ends.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "28 + 3 × 5",
              op: "−",
              right: "6",
              result: "37",
              verdict: "match",
              verdictText: "37 > best 28 → best_run = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "profit", value: "37" },
                { name: "best", value: "37" },
                { name: "best_run", value: "3" },
                { name: "run", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The peak profit 37 was first reached on rotation 3, so return 3.\n\nThis version stores every waiting group. Next we collapse the whole queue into a single counter.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "max profit 37 at rotation 3" },
          ],
        },
      ],
    },
    {
      id: "greedy-counter",
      name: "Greedy counter",
      tagline: "One integer replaces the whole queue: board min(waiting, 4) every rotation.",
      time: "O(n + rotations)",
      space: "O(1)",
      pseudocode: [
        "max_run = -1",
        "i = max_prof = prof = waiting = 0",
        "run = 1",
        "while i < len(customers) or waiting > 0:",
        "    if i < len(customers):",
        "        waiting += customers[i]; i += 1",
        "    boarding = min(waiting, 4)      # greedy",
        "    waiting -= boarding",
        "    prof += boarding * boardingCost - runningCost",
        "    if prof > max_prof:",
        "        max_prof = prof; max_run = run",
        "    run += 1",
        "return max_run",
      ],
      code: `def min_operations_max_profit(customers, boardingCost, runningCost):
    max_run = -1
    i = max_prof = prof = waiting = 0
    run = 1
    while i < len(customers) or waiting > 0:
        if i < len(customers):
            waiting += customers[i]
            i += 1
        boarding = min(waiting, 4)      # greedy: fill the wheel
        waiting -= boarding
        prof += boarding * boardingCost - runningCost
        if prof > max_prof:
            max_prof = prof
            max_run = run
        run += 1
    return max_run`,
      steps: [
        {
          title: "Replace the queue with one number",
          body:
            "Waiting groups are interchangeable - the wheel only cares about **how many** people wait. So `waiting` replaces the whole queue, and the greedy move is `boarding = min(waiting, 4)`.\n\n`run` counts rotations from 1, `prof` is the running profit, and `max_prof` / `max_run` remember the best rotation so far.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [8, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "1" },
                { name: "waiting", value: "0" },
                { name: "prof", value: "0" },
                { name: "max_prof", value: "0" },
                { name: "max_run", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Rotation 1: 8 arrive",
          body: "`i = 0 < 2`, so `waiting = 0 + 8 = 8` and `i` becomes 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [8, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "i becomes 1 after the add",
            },
            { kind: "calc", left: "0", op: "+", right: "8", result: "8" },
            { kind: "vars", items: [{ name: "waiting", value: "8" }] },
          ],
        },
        {
          title: "Board 4",
          body:
            "The wheel is greedy: `boarding = min(waiting, 4) = min(8, 4) = 4`, then `waiting = 8 - 4 = 4`.\n\nFour people ride; four keep waiting.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "boarding", value: "min(8, 4) = 4" },
                { name: "waiting", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Profit 14 → max_run 1",
          body:
            "`prof = 0 + 4 × 5 - 6 = 14`, which beats `max_prof = 0`, so `max_run = 1`. Then `run` becomes 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "0 + 4 × 5",
              op: "−",
              right: "6",
              result: "14",
              verdict: "match",
              verdictText: "14 > max_prof 0 → max_run = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "prof", value: "14" },
                { name: "max_prof", value: "14" },
                { name: "max_run", value: "1" },
                { name: "run", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Rotation 2: 3 arrive",
          body:
            "`waiting = 4 + 3 = 7` and `i = 2`. Leftover riders and new arrivals are one pool now - no queue needed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [8, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "4", op: "+", right: "3", result: "7" },
            { kind: "vars", items: [{ name: "waiting", value: "7" }] },
          ],
        },
        {
          title: "Board 4 again",
          body:
            "`boarding = min(7, 4) = 4`, so `waiting = 7 - 4 = 3`.\n\nThe wheel is full every time while at least 4 people wait - that is the greedy choice, and it can never hurt: a rider left behind now would just be served later at the same price.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "boarding", value: "min(7, 4) = 4" },
                { name: "waiting", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Profit 28 → max_run 2",
          body: "`prof = 14 + 4 × 5 - 6 = 28 > 14`, so `max_run = 2` and `run` becomes 3.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "14 + 4 × 5",
              op: "−",
              right: "6",
              result: "28",
              verdict: "match",
              verdictText: "28 > max_prof 14 → max_run = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "prof", value: "28" },
                { name: "max_prof", value: "28" },
                { name: "max_run", value: "2" },
                { name: "run", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Rotation 3: board the last 3",
          body:
            "`i = 2 = len(customers)`, but `waiting = 3 > 0`, so the loop runs once more: `boarding = min(3, 4) = 3` and `waiting = 0`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [8, 3],
              states: { 0: "visited", 1: "visited" },
              caption: "i = 2: nothing left to arrive",
            },
            {
              kind: "vars",
              items: [
                { name: "boarding", value: "min(3, 4) = 3" },
                { name: "waiting", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Profit 37 → max_run 3",
          body:
            "`prof = 28 + 3 × 5 - 6 = 37 > 28`, so `max_run = 3`.\n\nWith `waiting = 0` and no arrivals left, the loop ends.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "28 + 3 × 5",
              op: "−",
              right: "6",
              result: "37",
              verdict: "match",
              verdictText: "37 > max_prof 28 → max_run = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "prof", value: "37" },
                { name: "max_prof", value: "37" },
                { name: "max_run", value: "3" },
                { name: "run", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Same answer as the queue version, but memory is O(1) - one counter instead of a whole line.\n\nWhat is still wasteful? Once nobody else can arrive, the loop keeps doing identical work rotation after rotation.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(1) space" }],
        },
      ],
    },
    {
      id: "fast-forward",
      name: "Fast-forward full rotations",
      tagline: "Once no one else can arrive, every full wheel has the same profit delta - skip them all at once.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "waiting = i = run = 0",
        "prof = best = 0; best_run = -1",
        "while i < len(customers) or waiting > 0:",
        "    if i < len(customers):",
        "        waiting += customers[i]; i += 1",
        "    elif waiting >= 4:",
        "        delta = 4 * boardingCost - runningCost",
        "        if delta <= 0: break",
        "        full = waiting // 4",
        "        prof += full * delta",
        "        run += full",
        "        waiting %= 4",
        "        if prof > best: best, best_run = prof, run",
        "        continue",
        "    boarded = min(waiting, 4)",
        "    waiting -= boarded",
        "    prof += boarded * boardingCost - runningCost",
        "    run += 1",
        "    if prof > best: best, best_run = prof, run",
        "return best_run",
      ],
      code: `def min_operations_max_profit(customers, boardingCost, runningCost):
    waiting = i = run = 0
    prof = best = 0
    best_run = -1
    while i < len(customers) or waiting > 0:
        if i < len(customers):
            waiting += customers[i]
            i += 1
        elif waiting >= 4:              # no arrivals left → bulk rides
            delta = 4 * boardingCost - runningCost
            if delta <= 0:
                break                  # profit can only shrink from here
            full = waiting // 4
            prof += full * delta
            run += full
            waiting %= 4
            if prof > best:
                best, best_run = prof, run
            continue
        boarded = min(waiting, 4)
        waiting -= boarded
        prof += boarded * boardingCost - runningCost
        run += 1
        if prof > best:
            best, best_run = prof, run
    return best_run`,
      steps: [
        {
          title: "Same simulation, smarter tail",
          body:
            "This is the counter version plus one observation: **once every customer has arrived**, each full rotation boards exactly 4 people, so each one changes profit by the same `delta = 4 × boardingCost - runningCost`.\n\nIf that delta is positive we can add it many times in one step; if it is not, no later rotation can ever beat the best.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [10, 9, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "the official second example",
            },
            {
              kind: "vars",
              items: [
                { name: "waiting", value: "0" },
                { name: "run", value: "0" },
                { name: "prof", value: "0" },
                { name: "best", value: "0" },
                { name: "best_run", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Rotation 1: 10 arrive",
          body: "`waiting = 0 + 10 = 10` and `i` becomes 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [10, 9, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "10", result: "10" },
            { kind: "vars", items: [{ name: "waiting", value: "10" }] },
          ],
        },
        {
          title: "Rotation 1: board 4 → profit 20",
          body:
            "`boarded = min(10, 4) = 4`, so `waiting = 6`. Profit: `0 + 4 × 6 - 4 = 20`, a new best at rotation 1 - `run` becomes 1.",
          pseudoLine: 17,
          codeLine: 22,
          visual: [
            {
              kind: "calc",
              left: "0 + 4 × 6",
              op: "−",
              right: "4",
              result: "20",
              verdict: "match",
              verdictText: "20 > best 0 → best_run = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "boarded", value: "min(10, 4) = 4" },
                { name: "waiting", value: "6" },
                { name: "run", value: "1" },
                { name: "prof", value: "20" },
                { name: "best", value: "20" },
                { name: "best_run", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Rotation 2: 9 arrive",
          body: "`waiting = 6 + 9 = 15` and `i` becomes 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [10, 9, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "6", op: "+", right: "9", result: "15" },
            { kind: "vars", items: [{ name: "waiting", value: "15" }] },
          ],
        },
        {
          title: "Rotation 2: board 4 → profit 40",
          body:
            "`boarded = min(15, 4) = 4`, so `waiting = 11`. Profit: `20 + 4 × 6 - 4 = 40` - best at rotation 2.",
          pseudoLine: 17,
          codeLine: 22,
          visual: [
            {
              kind: "calc",
              left: "20 + 4 × 6",
              op: "−",
              right: "4",
              result: "40",
              verdict: "match",
              verdictText: "40 > best 20 → best_run = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "boarded", value: "4" },
                { name: "waiting", value: "11" },
                { name: "run", value: "2" },
                { name: "prof", value: "40" },
                { name: "best", value: "40" },
                { name: "best_run", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Rotation 3: 6 arrive",
          body: "`waiting = 11 + 6 = 17` and `i` becomes 3 = `len(customers)` - this was the last arrival.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "customers",
              values: [10, 9, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "11", op: "+", right: "6", result: "17" },
            { kind: "vars", items: [{ name: "waiting", value: "17" }] },
          ],
        },
        {
          title: "Rotation 3: board 4 → profit 60",
          body:
            "`boarded = min(17, 4) = 4`, so `waiting = 13`. Profit: `40 + 4 × 6 - 4 = 60` - best at rotation 3.\n\nFrom now on every rotation boards a full wheel of 4.",
          pseudoLine: 17,
          codeLine: 22,
          visual: [
            {
              kind: "calc",
              left: "40 + 4 × 6",
              op: "−",
              right: "4",
              result: "60",
              verdict: "match",
              verdictText: "60 > best 40 → best_run = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "boarded", value: "4" },
                { name: "waiting", value: "13" },
                { name: "run", value: "3" },
                { name: "prof", value: "60" },
                { name: "best", value: "60" },
                { name: "best_run", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Tail math: delta = 20",
          body:
            "No arrivals remain and `waiting = 13 ≥ 4`, so the bulk branch runs. Compute the per-rotation delta first: `delta = 4 × 6 - 4 = 20`.\n\nSince `delta > 0`, profit grows with every full rotation, so the best is after the last full one - we may skip them together instead of one by one.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why the break is safe",
            text:
              "If delta were ≤ 0, profit could never rise again - the code breaks and the recorded best stays final. Here delta is positive, so riding on is strictly better.",
          },
          visual: [
            {
              kind: "calc",
              left: "4 × 6",
              op: "−",
              right: "4",
              result: "20",
              verdict: "match",
              verdictText: "delta > 0 → keep riding",
            },
            { kind: "vars", items: [{ name: "waiting", value: "13" }, { name: "delta", value: "20" }] },
          ],
        },
        {
          title: "Skip 3 full rotations",
          body:
            "`full = 13 // 4 = 3` complete rotations, each worth 20: `prof = 60 + 3 × 20 = 120`, `run = 3 + 3 = 6`, and `waiting = 13 % 4 = 1`.\n\n120 beats 60, so `best_run = 6`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "3 × 20", op: "+", right: "60", result: "120" },
            {
              kind: "vars",
              items: [
                { name: "full", value: "13 // 4 = 3" },
                { name: "waiting", value: "13 % 4 = 1" },
                { name: "run", value: "6" },
                { name: "prof", value: "120" },
                { name: "best", value: "120" },
                { name: "best_run", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Final partial rotation: board 1",
          body:
            "`waiting = 1` is left, so `boarded = min(1, 4) = 1` and `waiting = 0`. Profit: `120 + 1 × 6 - 4 = 122` at rotation 7.\n\n122 > 120, so the final best is rotation 7.",
          pseudoLine: 17,
          codeLine: 22,
          visual: [
            {
              kind: "calc",
              left: "120 + 1 × 6",
              op: "−",
              right: "4",
              result: "122",
              verdict: "match",
              verdictText: "122 > best 120 → best_run = 7",
            },
            {
              kind: "vars",
              items: [
                { name: "boarded", value: "1" },
                { name: "waiting", value: "0" },
                { name: "run", value: "7" },
                { name: "prof", value: "122" },
                { name: "best", value: "122" },
                { name: "best_run", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Return 7",
          body:
            "The maximum profit 122 is first reached at rotation 7 - the official answer for this example.\n\nThe loop still touches each arrival once, so time is O(n); the bulk branch simply skips thousands of identical iterations.",
          pseudoLine: 20,
          codeLine: 26,
          visual: [{ kind: "answer", label: "return", value: "7", sub: "max profit 122 at rotation 7" }],
        },
      ],
    },
  ],
};
