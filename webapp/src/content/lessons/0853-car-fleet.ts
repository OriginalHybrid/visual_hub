import type { Lesson } from "../../lib/types";

export const carFleet: Lesson = {
  question: 853,
  statement:
    "There are `n` cars on a one-lane road all heading to the same destination, `target` miles away. Car `i` starts at `position[i]` with `speed[i]` mph. A car can never pass another: a faster car that catches a slower one slows down and they move together as a **fleet**. Return the number of fleets that arrive at the destination.",
  example: {
    input: "target = 12, position = [10, 8, 0, 5, 3], speed = [2, 4, 1, 1, 3]",
    output: "3",
    explanation:
      "The cars at 10 and 8 both arrive at time 1 (one fleet), the cars at 5 and 3 merge and arrive at time 7, and the car at 0 arrives at time 12.",
  },
  tags: ["Array", "Stack", "Sorting", "Monotonic Stack"],
  approaches: [
    {
      id: "compare-all-ahead",
      name: "Compare with every car ahead",
      tagline: "A car starts a new fleet only if it arrives later than every car in front of it.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "cars = sort by position, front first",
        "times = [(target - p) / s for each car]",
        "fleets = 0",
        "for i, t in enumerate(times):",
        "    if i == 0 or t > max(times[:i]):",
        "        fleets += 1",
        "return fleets",
      ],
      code: `def car_fleet(target, position, speed):
    cars = sorted(zip(position, speed), reverse=True)
    times = [(target - p) / s for p, s in cars]
    fleets = 0
    for i, t in enumerate(times):
        if i == 0 or t > max(times[:i]):
            fleets += 1
    return fleets`,
      steps: [
        {
          title: "Sort the cars, front first",
          body:
            "Everything starts with order: sort the cars by starting position, closest to the target first. Then the cars ahead of any car are simply the earlier indexes.\n\nThe small labels show each car's speed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "position (front first)",
              values: [10, 8, 5, 3, 0],
              indexLabels: ["s=2", "s=4", "s=1", "s=1", "s=3"],
              caption: "index 0 is closest to the target",
            },
            { kind: "vars", items: [{ name: "target", value: "12" }] },
          ],
        },
        {
          title: "Arrival times: t = (target − p) / s",
          body:
            "A car alone reaches the target at `t = (target - p) / s`: `(12−10)/2 = 1`, `(12−8)/4 = 1`, `(12−5)/1 = 7`, `(12−3)/3 = 3`, `(12−0)/1 = 12`.\n\nSmaller time means a faster car. A car can never do better than the fleet in front of it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arrival time",
              values: [1, 1, 7, 3, 12],
              indexLabels: [10, 8, 5, 3, 0],
              caption: "index label = starting position",
            },
            {
              kind: "calc",
              label: "(target − p) / s · car at 10",
              left: "(12 − 10)",
              op: "/",
              right: "2",
              result: "1",
            },
          ],
        },
        {
          title: "Car at 10: nothing ahead → fleet 1",
          body:
            "The first car has no one in front of it, so it always starts its own fleet (arrival time 1).\n\n`fleets = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: "1" },
                { name: "max ahead", value: "none" },
                { name: "fleets", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Car at 8: compare 1 > 1",
          body:
            "This car would also arrive at time 1. The only car ahead arrives at 1, so compute `t > max(times ahead)`: `1 > 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: ">", right: "max ahead = 1", result: "False" },
          ],
        },
        {
          title: "False → it joins that fleet",
          body:
            "It cannot arrive later than the car ahead - it catches it - so it is part of the same fleet. No new fleet is counted: `fleets` stays 1.\n\nBoth cars reach the target together at time 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "fleets", value: "1" }] },
          ],
        },
        {
          title: "Car at 5: compare 7 > 1",
          body: "Its arrival time is 7. The slowest car ahead arrives at 1, so compute `7 > 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "7", op: ">", right: "max ahead = 1", result: "True" },
          ],
        },
        {
          title: "True → new fleet, count = 2",
          body:
            "This car arrives later than every car ahead, so nobody blocks it - it starts a new fleet. `fleets = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "muted", 1: "muted", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "fleets", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Car at 3: compare 3 > 7",
          body: "Arrival time 3. The slowest car ahead is the fleet at 7, so compute `3 > 7`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "muted", 1: "muted", 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "3", op: ">", right: "max ahead = 7", result: "False" },
          ],
        },
        {
          title: "False → joins, count stays 2",
          body:
            "It is faster than the fleet ahead, so it catches it and then moves at its speed - same fleet. `fleets` is unchanged.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "muted", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "fleets", value: "2" }] },
          ],
        },
        {
          title: "Car at 0: compare 12 > 7",
          body:
            "The last car is slow: arrival time 12. The slowest ahead is 7, so compute `12 > 7`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "active", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "12", op: ">", right: "max ahead = 7", result: "True" },
          ],
        },
        {
          title: "True → new fleet, count = 3",
          body: "Nobody ahead can catch this car, so it forms the last fleet. `fleets = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "found", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "fleets", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Return 3 fleets",
          body:
            "The fleets arrive at times 1, 7 and 12: three groups. Return 3.\n\nFor each car we looked at every car ahead - O(n²) - the slow baseline before sorting smarter.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arrival time",
              values: [1, 1, 7, 3, 12],
              indexLabels: [10, 8, 5, 3, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "fleets: 1 · 7 · 12",
            },
            { kind: "answer", label: "return", value: "3", sub: "fleets: 1, 7, 12" },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Sort + stack of fleet times",
      tagline: "Keep one arrival time per fleet; a car that arrives no later than the top merges into it.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "stack = []                    # arrival time of each fleet",
        "for p, s in cars sorted front to back:",
        "    t = (target - p) / s",
        "    if not stack or t > stack[-1]:",
        "        stack.append(t)",
        "return len(stack)",
      ],
      code: `def car_fleet(target, position, speed):
    stack = []
    for p, s in sorted(zip(position, speed), reverse=True):
        t = (target - p) / s
        if not stack or t > stack[-1]:
            stack.append(t)
    return len(stack)`,
      steps: [
        {
          title: "A stack of fleet times",
          body:
            "Process the cars from the target backwards. The stack stores one arrival time per fleet, with the fleet closest to the target at the bottom.\n\nWhy a stack? Each car only ever interacts with the fleet directly ahead - the most recent one - which is exactly `stack[-1]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "position (front first)",
              values: [10, 8, 5, 3, 0],
              indexLabels: ["s=2", "s=4", "s=1", "s=1", "s=3"],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top = fleet ahead" },
          ],
        },
        {
          title: "Car at 10: t = (12 − 10) / 2 = 1",
          body: "Compute its arrival time first: 2 miles at 2 mph → `1` hour.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "(12 − 10)", op: "/", right: "2", result: "1" },
            { kind: "stack", label: "stack", items: [], topLabel: "top = fleet ahead" },
          ],
        },
        {
          title: "Empty stack → push 1",
          body:
            "`not stack` is True: there is no fleet ahead, so this car is a fleet of its own. Push its arrival time.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Car at 8: t = (12 − 8) / 4 = 1",
          body: "Compute: 4 miles at 4 mph → `1` hour. Same time as the car at 10.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "(12 − 8)", op: "/", right: "4", result: "1" },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "Compare 1 > 1 → False → joins",
          body:
            "A car starts a new fleet only if it arrives **after** the fleet ahead. `1 > 1` is False, so the car at 8 catches the fleet ahead and merges - nothing is pushed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "1", op: ">", right: "1", result: "False" },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top = fleet ahead" },
          ],
        },
        {
          title: "Car at 5: t = (12 − 5) / 1 = 7",
          body: "7 miles at 1 mph → `7` hours. Slow.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "(12 − 5)", op: "/", right: "1", result: "7" },
            { kind: "stack", label: "stack", items: [{ value: "1" }], topLabel: "top" },
          ],
        },
        {
          title: "Compare 7 > 1 → True → push 7",
          body:
            "It arrives later than the fleet ahead, so it can never catch it - a new fleet starts here. Push 7, now the top of the stack.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "muted", 1: "muted", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "7", op: ">", right: "1", result: "True" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "7", state: "active" }],
              topLabel: "top = fleet ahead",
            },
          ],
        },
        {
          title: "Car at 3: t = (12 − 3) / 3 = 3",
          body: "9 miles at 3 mph → `3` hours. Faster than the fleet ahead (7).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "muted", 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "(12 − 3)", op: "/", right: "3", result: "3" },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "7" }], topLabel: "top" },
          ],
        },
        {
          title: "Compare 3 > 7 → False → joins",
          body:
            "`3 > 7` is False, so this car catches the fleet ahead and merges into it. The stack is unchanged.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 2: "found", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "3", op: ">", right: "7", result: "False" },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "7", state: "active" }], topLabel: "top = fleet ahead" },
          ],
        },
        {
          title: "Car at 0: t = (12 − 0) / 1 = 12",
          body: "12 miles at 1 mph → `12` hours - the slowest car of all.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "active", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "(12 − 0)", op: "/", right: "1", result: "12" },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "7" }], topLabel: "top" },
          ],
        },
        {
          title: "Compare 12 > 7 → True → push 12",
          body: "Slower than every fleet ahead, so it starts a third fleet. Push 12.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [10, 8, 5, 3, 0],
              states: { 0: "found", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "12", op: ">", right: "7", result: "True" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "1" }, { value: "7" }, { value: "12", state: "active" }],
              topLabel: "top = fleet ahead",
            },
          ],
        },
        {
          title: "Return len(stack) = 3",
          body:
            "One stack entry per fleet: arrival times 1, 7 and 12 → 3 fleets.\n\nOnly the top is ever read, and each car is pushed at most once after an O(n log n) sort - O(n log n) time, O(n) space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "1", state: "found" }, { value: "7", state: "found" }, { value: "12", state: "found" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "one entry per fleet" },
          ],
        },
      ],
    },
    {
      id: "running-leader",
      name: "Sort + running fleet time",
      tagline: "Only the top of the stack is ever needed - replace the stack with one variable.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "times = arrival times, front to back",
        "fleets, curr = 0, 0      # curr = time of the fleet just ahead",
        "for t in times:",
        "    if t > curr:",
        "        fleets += 1",
        "        curr = t",
        "return fleets",
      ],
      code: `def car_fleet(target, position, speed):
    times = [(target - p) / s for p, s in sorted(zip(position, speed), reverse=True)]
    fleets, curr = 0, 0
    for t in times:
        if t > curr:
            fleets += 1
            curr = t
    return fleets`,
      steps: [
        {
          title: "Times front to back, no stack",
          body:
            "The stack only ever answered one question: *what is the arrival time of the fleet directly ahead?* That is a single number, so keep it in `curr` and count fleets in `fleets`.\n\nTimes, front first: `[1, 1, 7, 3, 12]`. Initially no fleet ahead, so `curr = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arrival time",
              values: [1, 1, 7, 3, 12],
              indexLabels: [10, 8, 5, 3, 0],
              caption: "index label = starting position",
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "0" },
                { name: "fleets", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Car at 10: compare 1 > 0",
          body:
            "The first car has nothing ahead; `curr = 0` stands for *empty road*. Compute `t > curr`: `1 > 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrival time",
              values: [1, 1, 7, 3, 12],
              indexLabels: [10, 8, 5, 3, 0],
              states: { 0: "compare" },
              pointers: [{ name: "t", index: 0 }],
            },
            { kind: "calc", left: "1", op: ">", right: "curr = 0", result: "True" },
          ],
        },
        {
          title: "True → fleets = 1, curr = 1",
          body:
            "A new fleet: count it and remember its arrival time as the new `curr`. Every car behind now compares against 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arrival time",
              values: [1, 1, 7, 3, 12],
              indexLabels: [10, 8, 5, 3, 0],
              states: { 0: "found" },
              pointers: [{ name: "t", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1", state: "new" },
                { name: "fleets", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Car at 8: compare 1 > 1",
          body: "Its arrival time is also 1. Compute `1 > 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrival time",
              values: [1, 1, 7, 3, 12],
              indexLabels: [10, 8, 5, 3, 0],
              states: { 1: "compare" },
              pointers: [{ name: "t", index: 1 }],
            },
            { kind: "calc", left: "1", op: ">", right: "curr = 1", result: "False" },
          ],
        },
        {
          title: "False → joins, nothing changes",
          body:
            "It arrives no later than the fleet ahead, so it merges into it. `curr` and `fleets` stay exactly as they were.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrival time",
              values: [1, 1, 7, 3, 12],
              indexLabels: [10, 8, 5, 3, 0],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "t", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "1" },
                { name: "fleets", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Car at 5: compare 7 > 1",
          body: "Compute `7 > 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrival time",
              values: [1, 1, 7, 3, 12],
              indexLabels: [10, 8, 5, 3, 0],
              states: { 2: "compare" },
              pointers: [{ name: "t", index: 2 }],
            },
            { kind: "calc", left: "7", op: ">", right: "curr = 1", result: "True" },
          ],
        },
        {
          title: "True → fleets = 2, curr = 7",
          body: "A second fleet. `curr` becomes 7, the time every car behind must now beat.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arrival time",
              values: [1, 1, 7, 3, 12],
              indexLabels: [10, 8, 5, 3, 0],
              states: { 2: "found" },
              pointers: [{ name: "t", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "7", state: "new" },
                { name: "fleets", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Car at 3: compare 3 > 7",
          body: "Compute `3 > 7` - it is faster than the fleet ahead.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrival time",
              values: [1, 1, 7, 3, 12],
              indexLabels: [10, 8, 5, 3, 0],
              states: { 3: "compare" },
              pointers: [{ name: "t", index: 3 }],
            },
            { kind: "calc", left: "3", op: ">", right: "curr = 7", result: "False" },
          ],
        },
        {
          title: "Car at 0: compare 12 > 7",
          body:
            "The 3 joins the fleet at 7 (False). The last car computes `12 > 7` - the slow car at the back cannot be caught.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arrival time",
              values: [1, 1, 7, 3, 12],
              indexLabels: [10, 8, 5, 3, 0],
              states: { 3: "found", 4: "compare" },
              pointers: [{ name: "t", index: 4 }],
            },
            { kind: "calc", left: "12", op: ">", right: "curr = 7", result: "True" },
          ],
        },
        {
          title: "True → fleets = 3, curr = 12",
          body: "The last fleet. `curr = 12`, and no car remains behind it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arrival time",
              values: [1, 1, 7, 3, 12],
              indexLabels: [10, 8, 5, 3, 0],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "t", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "12", state: "new" },
                { name: "fleets", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return fleets = 3",
          body:
            "Three fleets: arrival times 1, 7 and 12. Return 3.\n\nThe sort dominates: O(n log n) time, O(n) space for the times list, O(1) extra.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "curr", value: "12" },
                { name: "fleets", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time after sorting" },
          ],
        },
      ],
    },
  ],
};
