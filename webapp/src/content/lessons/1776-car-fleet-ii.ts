import type { Lesson } from "../../lib/types";

export const carFleetII: Lesson = {
  question: 1776,
  statement:
    "There are `n` cars driving in the same direction on a one-lane road. `cars[i] = [position_i, speed_i]` gives each car's position and speed, sorted by increasing position. Cars are points: a faster car eventually touches the car ahead, and the two become a fleet moving at the slower speed. Return `answer[i]`, the time when car `i` collides with the next car - or `-1` if it never does.",
  example: {
    input: "cars = [[1,2],[2,1],[4,3],[7,2]]",
    output: "[1.00000,-1.00000,3.00000,-1.00000]",
    explanation:
      "Car 0 (at 1, speed 2) closes the 1-unit gap to car 1 (at 2, speed 1) in 1 s. Car 2 (at 4, speed 3) closes 3 units to car 3 (at 7, speed 2) in 3 s. Car 1 (speed 1) can never catch car 2 (speed 3), and nothing is ahead of car 3, so both are -1.",
  },
  tags: ["Array", "Stack", "Monotonic Stack", "Math"],
  approaches: [
    {
      id: "lookahead-scan",
      name: "Look ahead and scan",
      tagline: "For each car, walk forward until a car is slow enough to hit and does not crash first.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "ans = [-1.0] * n",
        "for i from n-1 down to 0:",
        "    p, s = position and speed of car i",
        "    for j from i+1 to n-1:",
        "        if speed of j >= s: continue          # j is faster - never caught",
        "        t = (position of j - p) / (s - speed of j)",
        "        if ans[j] != -1 and ans[j] <= t: continue   # j crashes first",
        "        ans[i] = t",
        "        break",
        "return ans",
      ],
      code: `def get_collision_times(cars):
    n = len(cars)
    ans = [-1.0] * n
    for i in range(n - 1, -1, -1):
        p, s = cars[i]
        for j in range(i + 1, n):
            pj, sj = cars[j]
            if sj >= s:
                continue
            t = (pj - p) / (s - sj)
            if ans[j] != -1 and ans[j] <= t:
                continue
            ans[i] = t
            break
    return ans`,
      steps: [
        {
          title: "Start from the front car",
          body:
            "A car can only ever touch cars ahead of it, so process from right to left and let the answers to the right already be final.\n\n`ans` starts as all -1. The frontmost car is index 3.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              pointers: [{ name: "i", index: 3 }],
              indexLabels: [0, 1, 2, 3],
              caption: "each cell is [position, speed]",
            },
            { kind: "array", label: "ans", values: [-1, -1, -1, -1] },
          ],
        },
        {
          title: "i = 3: no car ahead",
          body:
            "The inner loop over `j` has an empty range, so nothing happens and `ans[3]` stays -1.\n\nThere is simply nothing in front of the last car to collide with.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "array", label: "ans", values: [-1, -1, -1, -1], states: { 3: "muted" } },
          ],
        },
        {
          title: "i = 2: car 3 is slower → t",
          body:
            "Car 2 (at 4, speed 3) can catch car 3 (at 7, speed 2) because 3 > 2. The gap is `7 - 4 = 3` and it shrinks by `3 - 2 = 1` per second.\n\n`t = 3 / 1 = 3` seconds.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "catch up", tone: "amber" }],
            },
            { kind: "calc", label: "t = gap ÷ closing speed", left: "3", op: "÷", right: "1", result: "3" },
          ],
        },
        {
          title: "ans[3] = −1 → accept t = 3",
          body:
            "`ans[3]` is -1: car 3 never crashes into anything, so it cannot disappear before car 2 reaches it. The collision time is final: `ans[2] = 3`.\n\n`break` ends the inner loop and we move on to car 1.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 2: "found", 3: "found" },
            },
            { kind: "array", label: "ans", values: [-1, -1, 3, -1], states: { 2: "found" } },
          ],
        },
        {
          title: "i = 1: everyone ahead is faster",
          body:
            "Car 1 has speed 1. Car 2 has speed 3 and car 3 has speed 2 - both at least 1, so car 1 can never catch either of them.\n\nBoth are skipped by the speed check and `ans[1]` stays -1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 1: "active", 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j = 2", value: "3 ≥ 1 → skip" },
                { name: "j = 3", value: "2 ≥ 1 → skip" },
                { name: "ans[1]", value: "−1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 0: car 1 is slower → t",
          body:
            "Car 0 (at 1, speed 2) versus car 1 (at 2, speed 1): the gap is 1 and it closes at `2 - 1 = 1` per second.\n\n`t = 1 / 1 = 1` second.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "catch up", tone: "amber" }],
            },
            { kind: "calc", label: "t = gap ÷ closing speed", left: "1", op: "÷", right: "1", result: "1" },
          ],
        },
        {
          title: "ans[1] = −1 → accept",
          body:
            "Car 1 never crashes, so nothing can absorb it before t = 1: `ans[0] = 1`.\n\nIf `ans[1]` had been smaller than 1 - say car 1 crashed at 0.5 s - this car would merge into a fleet first, and we would skip it and keep looking one car further. That is the second `continue`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "array", label: "ans", values: [1, -1, 3, -1], states: { 0: "found" } },
          ],
        },
        {
          title: "Return [1, −1, 3, −1]",
          body:
            "Every car scans all cars ahead of it, so this is O(n²) time and O(n) space.\n\nThe next approaches make the look-ahead fast by remembering only the candidates that still matter.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1, −1, 3, −1]",
              sub: "lookahead scan · O(n²)",
            },
          ],
        },
      ],
    },
    {
      id: "heap-simulation",
      name: "Collision events with a heap",
      tagline: "Keep the alive cars in a linked list and pop the earliest collision from a min-heap.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "prev, nxt = neighbours of each car in the alive list",
        "heap = []                  # (collision time, rear car, front car)",
        "for each adjacent pair (h, j): push(h, j)",
        "push(h, j): if h and j are alive and speed of h > speed of j:",
        "    heappush(heap, ((pos_j - pos_h) / (speed_h - speed_j), h, j))",
        "while heap:",
        "    t, i, j = heappop(heap)",
        "    if ans[i] is set or nxt[i] != j: continue    # stale event",
        "    ans[i] = t",
        "    remove i: nxt[prev[i]] = j; prev[j] = prev[i]",
        "    push(prev[i], j)         # the car behind may now hit j",
        "return ans",
      ],
      code: `import heapq

def get_collision_times(cars):
    n = len(cars)
    ans, heap = [-1.0] * n, []
    prev, nxt = list(range(-1, n - 1)), list(range(1, n + 1))
    def push(h, j):
        if h >= 0 and j < n and cars[h][1] > cars[j][1]:
            heapq.heappush(heap, ((cars[j][0] - cars[h][0]) / (cars[h][1] - cars[j][1]), h, j))
    for i in range(n - 1):
        push(i, i + 1)
    while heap:
        t, i, j = heapq.heappop(heap)
        if ans[i] != -1 or nxt[i] != j:
            continue
        ans[i] = t
        h = prev[i]
        if h >= 0:
            nxt[h], prev[j] = j, h
            push(h, j)
    return ans`,
      steps: [
        {
          title: "Cars in a linked list",
          body:
            "`prev` and `nxt` point at the nearest alive car behind and ahead of each car - at the start that is just the array order.\n\nA min-heap stores candidate collisions as `(time, rear car, front car)`, earliest first.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "[−1, 0, 1, 2]" },
                { name: "nxt", value: "[1, 2, 3, 4]" },
              ],
            },
          ],
        },
        {
          title: "Push the initial events",
          body:
            "Only adjacent pairs where the rear car is faster can ever collide. Pair (0,1): `2 > 1` → `t = (2-1)/(2-1) = 1`. Pair (1,2): `1 < 3` → no event. Pair (2,3): `3 > 2` → `t = (7-4)/(3-2) = 3`.\n\nSo the heap holds (1, 0, 1) and (3, 2, 3).",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "vars",
              label: "heap (min first)",
              items: [
                { name: "event", value: "(t=1, 0 → 1)" },
                { name: "event", value: "(t=3, 2 → 3)" },
              ],
            },
          ],
        },
        {
          title: "Pop the earliest: (1, 0, 1)",
          body:
            "The smallest time is 1. First recompute it: gap 1, closing speed `2 - 1 = 1`, so `t = 1`.\n\nThe event is still valid - `ans[0]` is unset and `nxt[0]` is still 1 - so car 0 collides after exactly 1 second: `ans[0] = 1`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "÷", right: "1", result: "1" },
            { kind: "array", label: "ans", values: [1, -1, -1, -1], states: { 0: "found" } },
          ],
        },
        {
          title: "Remove car 0",
          body:
            "`h = prev[0] = -1`: nothing is behind car 0, so there is nothing to relink and no new event to push.\n\nOnly the `if h >= 0` branch does that work.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "h = prev[0]", value: "−1" },
                { name: "relink", value: "none", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pop (3, 2, 3)",
          body:
            "Next earliest is time 3: gap `7 - 4 = 3`, closing speed `3 - 2 = 1` → `t = 3`. The event is still valid, so `ans[2] = 3`.\n\nCar 2 is now out of the alive list.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 1: "muted", 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "÷", right: "1", result: "3" },
            { kind: "array", label: "ans", values: [1, -1, 3, -1], states: { 2: "found" } },
          ],
        },
        {
          title: "Relink: car 1 now faces car 3",
          body:
            "`h = prev[2] = 1`, so removing car 2 sets `nxt[1] = 3` and `prev[3] = 1`.\n\nThe new pair (1, 3) is pushed only if `speed of 1 > speed of 3` - it is not (`1 < 2`), so the heap stays empty.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 1: "active", 2: "out", 3: "active" },
              connectors: [{ from: 1, to: 3, label: "new neighbours", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nxt[1]", value: "3" },
                { name: "prev[3]", value: "1" },
                { name: "push(1, 3)", value: "no event: 1 ≤ 2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Heap empty → return",
          body:
            "Each car enters the event set once and leaves once, and every heap operation is O(log n): O(n log n) time, O(n) space.\n\nStale events - a pair that is no longer adjacent because one car already merged - are simply skipped by the check on line 14.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1, −1, 3, −1]",
              sub: "heap simulation · O(n log n)",
            },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "One right-to-left pass: drop every car that is faster than you or crashes before you reach it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "ans = [-1.0] * n",
        "stack = []",
        "for i from n-1 down to 0:",
        "    while stack is not empty:",
        "        j = stack[-1]                  # nearest candidate ahead",
        "        if speed of j >= speed of i:",
        "            stack.pop(); continue      # j is faster - i never catches it",
        "        t = (pos_j - pos_i) / (speed_i - speed_j)",
        "        if ans[j] != -1 and ans[j] <= t:",
        "            stack.pop(); continue      # j crashes before i reaches it",
        "        ans[i] = t",
        "        break",
        "    stack.append(i)",
        "return ans",
      ],
      code: `def get_collision_times(cars):
    ans = [-1.0] * len(cars)
    stack = []
    for i in range(len(cars) - 1, -1, -1):
        p, s = cars[i]
        while stack:
            j = stack[-1]
            pj, sj = cars[j]
            if sj >= s:
                stack.pop()
                continue
            t = (pj - p) / (s - sj)
            if ans[j] != -1 and ans[j] <= t:
                stack.pop()
                continue
            ans[i] = t
            break
        stack.append(i)
    return ans`,
      steps: [
        {
          title: "Scan from the front car back",
          body:
            "The stack holds the cars ahead that are still worth comparing against - the survivors. We process cars from right to left, so everything on the stack has a larger index.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              pointers: [{ name: "i", index: 3 }],
              indexLabels: [0, 1, 2, 3],
            },
            { kind: "stack", label: "stack (car indices)", items: [], topLabel: "top" },
            { kind: "array", label: "ans", values: [-1, -1, -1, -1] },
          ],
        },
        {
          title: "i = 3: stack empty → push",
          body:
            "The while loop is skipped because the stack is empty. Nothing is ahead of the front car, so `ans[3]` stays -1, and car 3 is pushed as the first candidate.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "stack", label: "stack (car indices)", items: [{ value: "3", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 2: car 3 is slower → t",
          body:
            "Top of stack is car 3, speed 2 < 3, so car 2 can catch it. `t = (7 - 4) / (3 - 2) = 3 / 1 = 3`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 3, label: "3 > 2", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "÷", right: "1", result: "3" },
            { kind: "stack", label: "stack (car indices)", items: [{ value: "3", state: "compare" }], topLabel: "top" },
          ],
        },
        {
          title: "ans[3] = −1 → accept t = 3",
          body:
            "Car 3 has no crash time of its own, so t = 3 is final for car 2: `ans[2] = 3` and we `break`.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 2: "found", 3: "found" },
            },
            { kind: "array", label: "ans", values: [-1, -1, 3, -1], states: { 2: "found" } },
            {
              kind: "stack",
              label: "stack (car indices)",
              items: [{ value: "3" }, { value: "2", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "i = 1: both ahead are faster → pop",
          body:
            "Car 1 has speed 1. Car 2 (speed 3) is popped because 3 >= 1, then car 3 (speed 2) because 2 >= 1.\n\nThe stack is empty: no car ahead can ever be caught, so `ans[1] = -1`. Car 1 is pushed.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 1: "active", 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "pop car 2", left: "3", op: "≥", right: "1", result: "True" },
            { kind: "calc", label: "pop car 3", left: "2", op: "≥", right: "1", result: "True" },
            { kind: "stack", label: "stack (car indices)", items: [{ value: "1", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 0: car 1 is slower → t",
          body:
            "Top of stack is car 1, speed 1 < 2, so a catch is possible: `t = (2 - 1) / (2 - 1) = 1`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "2 > 1", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "÷", right: "1", result: "1" },
            { kind: "stack", label: "stack (car indices)", items: [{ value: "1", state: "compare" }], topLabel: "top" },
          ],
        },
        {
          title: "ans[1] = −1 → accept t = 1",
          body:
            "Car 1 never crashes, so t = 1 is final: `ans[0] = 1`, then car 0 is pushed.\n\nIf `ans[1]` had been smaller than 1, car 1 would have merged into a fleet first and been popped - for example with `[[3,4],[5,4],[6,3],[9,1]]`, car 0 computes t = 3 against car 2, but car 2 crashes at 1.5, so it is popped and car 3 gives t = 2.",
          pseudoLine: 11,
          codeLine: 16,
          note: {
            kind: "tip",
            title: "Why popping is safe",
            text: "Once a car crashes before you could reach it, you will meet its fleet instead - and that fleet is slower, so a later comparison handles it. The stack never needs it again.",
          },
          visual: [
            {
              kind: "array",
              label: "cars",
              values: ["[1, 2]", "[2, 1]", "[4, 3]", "[7, 2]"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "array", label: "ans", values: [1, -1, 3, -1], states: { 0: "found" } },
            {
              kind: "stack",
              label: "stack (car indices)",
              items: [{ value: "1" }, { value: "0", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Return [1, −1, 3, −1]",
          body:
            "Each car is pushed once and popped at most once, so the whole scan is O(n) time with O(n) space.\n\nThat is optimal - every car must be looked at least once.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[1, −1, 3, −1]",
              sub: "monotonic stack · O(n)",
            },
          ],
        },
      ],
    },
  ],
};
