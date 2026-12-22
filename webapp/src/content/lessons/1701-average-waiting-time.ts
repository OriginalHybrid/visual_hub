import type { Lesson } from "../../lib/types";

export const averageWaitingTime: Lesson = {
  question: 1701,
  statement:
    "A restaurant has a single chef. `customers[i] = [arrival[i], time[i]]` means customer i arrives at `arrival[i]` and their order takes `time[i]` minutes to cook. The chef serves customers in arrival order, starting each order as soon as they are free. Return the average time a customer waits, measured from arrival until their order is finished.",
  example: {
    input: "customers = [[1,2],[2,5],[4,3]]",
    output: "5.00000",
    explanation: "Waiting times are 2, 6 and 7, so (2 + 6 + 7) / 3 = 5.",
  },
  tags: ["Array", "Simulation"],
  approaches: [
    {
      id: "replay",
      name: "Replay for each customer",
      tagline: "For every customer, rebuild the whole schedule from the start and read off their finish time.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for k in range(n):",
        "    finish = 0",
        "    for j in range(k + 1):",
        "        finish = max(finish, arrival[j]) + cook[j]",
        "    total += finish - arrival[k]",
        "return total / n",
      ],
      code: `def average_waiting_time(customers):
    n = len(customers)
    total = 0
    for k in range(n):
        finish = 0
        for j in range(k + 1):
            arrive, cook = customers[j]
            finish = max(finish, arrive) + cook
        total += finish - customers[k][0]
    return total / n`,
      steps: [
        {
          title: "k = 0: replay from the start",
          body:
            "For customer `k` we rebuild the timeline from scratch: the chef starts free at minute 0 and serves customers `0..k` in order.\n\nOnly customer 0 exists in this replay, so its row is highlighted.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "each row is [arrival, cook]",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "finish", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Finish = max(0, 1) + 2 = 3",
          body:
            "The chef can start no earlier than the arrival: `max(chef_free, arrival) = max(0, 1) = 1`. Cooking takes 2 minutes, so the order is finished at minute 3.\n\nThe `max` is the whole story of waiting - it is non-zero exactly when the chef is still busy.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "each row is [arrival, cook]",
            },
            {
              kind: "calc",
              label: "start = max(chef free, arrival), then cook",
              left: "max(0, 1)",
              op: "+",
              right: "2",
              result: "3",
            },
            { kind: "vars", items: [{ name: "finish", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Wait = 3 − 1 = 2",
          body:
            "Customer 0 arrived at 1 and was served at 3, so they waited `3 - 1 = 2` minutes. Add it to `total`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "0,0": "visited", "0,1": "visited" },
              caption: "each row is [arrival, cook]",
            },
            {
              kind: "calc",
              label: "wait = finish − arrival",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "total", value: "2", state: "active" }] },
          ],
        },
        {
          title: "k = 1: replay customers 0..1",
          body:
            "`finish` resets to 0 and the inner loop now runs twice. This repeated work is exactly why the brute force is O(n²).",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "0,0": "compare", "0,1": "compare", "1,0": "active", "1,1": "active" },
              caption: "row 0 is replayed, row 1 is the new customer",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "finish", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Customer 0 finishes at 3 again",
          body:
            "The replay reproduces the same numbers for customer 0: `max(0, 1) + 2 = 3`.\n\nNothing was reused from the previous replay - that is the waste.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "each row is [arrival, cook]",
            },
            {
              kind: "calc",
              label: "start = max(chef free, arrival), then cook",
              left: "max(0, 1)",
              op: "+",
              right: "2",
              result: "3",
            },
          ],
        },
        {
          title: "Customer 1: max(3, 2) + 5 = 8",
          body:
            "Customer 1 arrives at 2, but the chef is busy until 3. Cooking starts at `max(3, 2) = 3` and ends at 8.\n\nThe arrival 2 is simply ignored - the chef was not free yet.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
              caption: "each row is [arrival, cook]",
            },
            {
              kind: "calc",
              label: "start = max(chef free, arrival), then cook",
              left: "max(3, 2)",
              op: "+",
              right: "5",
              result: "8",
            },
            { kind: "vars", items: [{ name: "finish", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Wait = 8 − 2 = 6",
          body:
            "They arrived at 2 and finished at 8: 6 minutes of waiting even though cooking took only 5. `total` becomes `2 + 6 = 8`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "1,0": "visited", "1,1": "visited" },
              caption: "each row is [arrival, cook]",
            },
            {
              kind: "calc",
              label: "wait = finish − arrival",
              left: "8",
              op: "−",
              right: "2",
              result: "6",
            },
            { kind: "vars", items: [{ name: "total", value: "8", state: "active" }] },
          ],
        },
        {
          title: "k = 2: customer 2 is done at 11",
          body:
            "Replaying customers 0 and 1 gives finish 8 again. Customer 2 arrived at 4 and cooks 3 minutes, so `max(8, 4) + 3 = 11`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "active",
                "2,1": "active",
              },
              caption: "each row is [arrival, cook]",
            },
            {
              kind: "calc",
              label: "start = max(chef free, arrival), then cook",
              left: "max(8, 4)",
              op: "+",
              right: "3",
              result: "11",
            },
          ],
        },
        {
          title: "Wait = 11 − 4 = 7",
          body: "Customer 2 waited 7 minutes. `total` is now `2 + 6 + 7 = 15`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "wait = finish − arrival",
              left: "11",
              op: "−",
              right: "4",
              result: "7",
            },
            { kind: "vars", items: [{ name: "total", value: "15", state: "active" }] },
          ],
        },
        {
          title: "Average = 15 / 3 = 5",
          body:
            "Return `total / n = 15 / 3 = 5`.\n\nFor n customers the schedule is replayed `1 + 2 + ... + n` times - O(n²). The next approach computes each finish time once.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "5.00000", sub: "15 / 3" }],
        },
      ],
    },
    {
      id: "finish-list",
      name: "Finish times in a list",
      tagline: "Walk the customers once, store when the chef becomes free after each order, then convert finishes into waits.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "finish = []",
        "clock = 0",
        "for arrive, cook in customers:",
        "    clock = max(clock, arrive) + cook",
        "    finish.append(clock)",
        "waits = sum(finish[k] - arrival[k] for k in range(n))",
        "return waits / n",
      ],
      code: `def average_waiting_time(customers):
    finish = []
    clock = 0
    for arrive, cook in customers:
        clock = max(clock, arrive) + cook
        finish.append(clock)
    total = 0
    for k in range(len(customers)):
        total += finish[k] - customers[k][0]
    return total / len(customers)`,
      steps: [
        {
          title: "Store finish times once",
          body:
            "Instead of replaying, walk the customers a single time and remember when the chef becomes free after each order. `clock` is that moment; the `finish` list collects the results.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "clock", value: "0" },
                { name: "finish", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Customer 0: max(0, 1) + 2 = 3",
          body: "The chef is free at 0 and the customer arrives at 1, so cooking starts at 1 and ends at 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "each row is [arrival, cook]",
            },
            {
              kind: "calc",
              left: "max(0, 1)",
              op: "+",
              right: "2",
              result: "3",
            },
            { kind: "vars", items: [{ name: "clock", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Append 3 to finish",
          body: "`finish = [3]`. The clock keeps the chef's availability for the next customer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "0,0": "visited", "0,1": "visited" },
              caption: "each row is [arrival, cook]",
            },
            { kind: "vars", items: [{ name: "finish", value: "[3]", state: "new" }] },
          ],
        },
        {
          title: "Customer 1: max(3, 2) + 5 = 8",
          body:
            "Customer 1 arrives at 2 while the chef is busy until 3, so cooking starts at 3 and ends at 8.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
              caption: "each row is [arrival, cook]",
            },
            {
              kind: "calc",
              left: "max(3, 2)",
              op: "+",
              right: "5",
              result: "8",
            },
            { kind: "vars", items: [{ name: "clock", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Append 8",
          body: "`finish = [3, 8]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "1,0": "visited", "1,1": "visited" },
              caption: "each row is [arrival, cook]",
            },
            { kind: "vars", items: [{ name: "finish", value: "[3, 8]", state: "new" }] },
          ],
        },
        {
          title: "Customer 2: max(8, 4) + 3 = 11",
          body: "Arrives at 4, waits until 8, cooks 3 minutes - done at 11.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "active",
                "2,1": "active",
              },
              caption: "each row is [arrival, cook]",
            },
            {
              kind: "calc",
              left: "max(8, 4)",
              op: "+",
              right: "3",
              result: "11",
            },
            { kind: "vars", items: [{ name: "clock", value: "11", state: "active" }] },
          ],
        },
        {
          title: "Append 11",
          body: "`finish = [3, 8, 11]` - one pass, no replays.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "2,0": "visited", "2,1": "visited" },
              caption: "each row is [arrival, cook]",
            },
            { kind: "vars", items: [{ name: "finish", value: "[3, 8, 11]", state: "new" }] },
          ],
        },
        {
          title: "Turn finishes into waits",
          body:
            "For each customer `wait = finish - arrival`: `3 - 1 = 2`, `8 - 2 = 6`, `11 - 4 = 7`. The sum is 15.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "waiting time",
              entries: [
                { key: "customer 0", value: "3 − 1 = 2", state: "found" },
                { key: "customer 1", value: "8 − 2 = 6", state: "found" },
                { key: "customer 2", value: "11 − 4 = 7", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "15", state: "active" }] },
          ],
        },
        {
          title: "Average = 15 / 3 = 5",
          body:
            "Return 5.0. Every customer is touched twice - once to finish, once to wait - so this is O(n) time, but the finish list costs O(n) space.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "5.00000", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "running-clock",
      name: "One running clock",
      tagline: "Keep only the chef's next free minute and a running total - no list needed.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "clock = total = 0",
        "for arrive, cook in customers:",
        "    clock = max(clock, arrive) + cook",
        "    total += clock - arrive",
        "return total / n",
      ],
      code: `def average_waiting_time(customers):
    clock = 0
    total = 0
    for arrive, cook in customers:
        clock = max(clock, arrive) + cook
        total += clock - arrive
    return total / len(customers)`,
      steps: [
        {
          title: "Chef free at 0, total 0",
          body:
            "Same simulation, but the finish list disappears: `clock` carries the chef's availability and `total` accumulates waiting on the fly.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "clock", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Customer 0: max(0, 1) + 2 = 3",
          body: "The first order starts at 1 and ends at 3.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "each row is [arrival, cook]",
            },
            { kind: "calc", left: "max(0, 1)", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "clock", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Add 3 − 1 = 2",
          body: "Customer 0 waited 2 minutes. `total = 2`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "wait = clock − arrive",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
            },
            { kind: "vars", items: [{ name: "total", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Customer 1: max(3, 2) + 5 = 8",
          body: "Arrives at 2, chef busy until 3, cooks 5 - done at 8.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
              caption: "each row is [arrival, cook]",
            },
            { kind: "calc", left: "max(3, 2)", op: "+", right: "5", result: "8" },
            { kind: "vars", items: [{ name: "clock", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Add 8 − 2 = 6",
          body: "`total = 2 + 6 = 8`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "wait = clock − arrive",
              left: "8",
              op: "−",
              right: "2",
              result: "6",
            },
            { kind: "vars", items: [{ name: "total", value: "8", state: "active" }] },
          ],
        },
        {
          title: "Customer 2: max(8, 4) + 3 = 11",
          body: "Arrives at 4, waits until 8, cooks 3 - done at 11.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "customers",
              rows: [
                [1, 2],
                [2, 5],
                [4, 3],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "active",
                "2,1": "active",
              },
              caption: "each row is [arrival, cook]",
            },
            { kind: "calc", left: "max(8, 4)", op: "+", right: "3", result: "11" },
            { kind: "vars", items: [{ name: "clock", value: "11", state: "active" }] },
          ],
        },
        {
          title: "Add 11 − 4 = 7",
          body: "`total = 8 + 7 = 15`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "wait = clock − arrive",
              left: "11",
              op: "−",
              right: "4",
              result: "7",
            },
            { kind: "vars", items: [{ name: "total", value: "15", state: "active" }] },
          ],
        },
        {
          title: "Return 15 / 3 = 5",
          body:
            "O(n) time and O(1) extra space - the optimal solution. One clock and one total carry the whole simulation.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "5.00000", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
