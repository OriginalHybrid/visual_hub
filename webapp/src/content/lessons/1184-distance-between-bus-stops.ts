import type { Lesson } from "../../lib/types";

export const distanceBetweenBusStops: Lesson = {
  question: 1184,
  statement:
    "A bus runs on a circular route with `n` stops. `distance[i]` is the length of the road from stop `i` to stop `(i + 1) % n`. Given `start` and `destination`, return the shortest distance between them - you may drive clockwise or the other way around.",
  example: {
    input: "distance = [1, 2, 3, 4], start = 0, destination = 1",
    output: "1",
    explanation: "Clockwise 0 → 1 costs 1; the other way around is 2 + 3 + 4 = 9. min(1, 9) = 1.",
  },
  tags: ["Array", "Prefix Sum"],
  approaches: [
    {
      id: "walk-both-ways",
      name: "Walk both directions",
      tagline: "Follow the circle stop by stop each way and keep the shorter trip.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "clockwise = 0",
        "i = start",
        "while i != destination:",
        "    clockwise += distance[i]",
        "    i = (i + 1) % n",
        "counter = 0",
        "i = destination",
        "while i != start:",
        "    counter += distance[i]",
        "    i = (i + 1) % n",
        "return min(clockwise, counter)",
      ],
      code: `def distance_between_bus_stops(distance, start, destination):
    n = len(distance)
    clockwise = 0
    i = start
    while i != destination:
        clockwise += distance[i]
        i = (i + 1) % n
    counter = 0
    i = destination
    while i != start:
        counter += distance[i]
        i = (i + 1) % n
    return min(clockwise, counter)`,
      steps: [
        {
          title: "Two ways around the circle",
          body:
            "The route is a ring: between any two stops there are exactly two paths - clockwise and the other way around. The literal plan is to drive each path road by road and keep the shorter one.\n\n`distance[i]` is the road leaving stop `i` towards `i + 1` (wrapping at the end). Here the roads are 1, 2, 3, 4, so one full lap is 10.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              pointers: [
                { name: "start", index: 0 },
                { name: "destination", index: 1, tone: "mint" },
              ],
              caption: "cell i = road leaving stop i",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "destination", value: "1" },
                { name: "clockwise", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Clockwise: take road 0 → 1",
          body:
            "`i = 0` is not `destination` yet, so the loop body runs: add `distance[0] = 1` to the clockwise trip, then advance to stop 1.\n\n`0 + 1 = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "the road being added",
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "clockwise", value: "1", state: "found" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1 = destination → stop",
          body:
            "After the move `i = 1`, which equals `destination`. The `while` condition fails, so the clockwise trip is complete at 1.\n\nNow the same walk in the opposite direction.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              states: { 0: "visited" },
              pointers: [
                { name: "i", index: 1 },
                { name: "destination", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i != destination?", value: "1 != 1 → no" },
                { name: "clockwise", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Back at stop 1: add road 1 → 2",
          body:
            "Reset the bookkeeping - `counter = 0` - and put `i` at `destination`, walking forward. On the ring that is exactly the opposite direction from the first walk.\n\nFirst road: `distance[1] = 2`, so `0 + 2 = 2` and `i` moves to 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "counter", value: "2", state: "found" },
                { name: "i", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Add road 2 → 3: counter 5",
          body: "The next road is `distance[2] = 3`: `2 + 3 = 5`, and `i` moves on to 3.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              states: { 0: "muted", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "+", right: "3", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "counter", value: "5", state: "found" },
                { name: "i", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Add road 3 → 0: counter 9",
          body:
            "The last road is `distance[3] = 4`: `5 + 4 = 9`. After it `i` becomes `(3 + 1) % 4 = 0` - back at the start, wrapping through the end of the array.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "5", op: "+", right: "4", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "counter", value: "9", state: "found" },
                { name: "i", value: "(3 + 1) % 4 = 0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 = start → stop",
          body:
            "Now `i = 0` equals `start`, so the second `while` ends too. Both trips are fully measured: clockwise = 1 and counter = 9.\n\nOnly now is it time to choose.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i != start?", value: "0 != 0 → no" },
                { name: "counter", value: "9" },
              ],
            },
          ],
        },
        {
          title: "min(1, 9) → return 1",
          body:
            "Compare the two complete trips: `min(1, 9) = 1`. Return 1 - the clockwise road is far shorter than going all the way around.\n\nIn the worst case this approach touches every road twice, once per direction.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [
                { name: "start", index: 0, tone: "mint" },
                { name: "destination", index: 1 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "clockwise", value: "1" },
                { name: "counter", value: "9" },
                { name: "min(1, 9)", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "1 clockwise vs 9 the other way" },
          ],
        },
      ],
    },
    {
      id: "clockwise-plus-total",
      name: "Clockwise arc + total",
      tagline: "Sum one arc once, subtract it from the ring's total, and the second direction comes for free.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if start > destination:",
        "    start, destination = destination, start",
        "clockwise = sum(distance[start:destination])",
        "total = sum(distance)",
        "counter = total - clockwise",
        "return min(clockwise, counter)",
      ],
      code: `def distance_between_bus_stops(distance, start, destination):
    if start > destination:
        start, destination = destination, start
    clockwise = sum(distance[start:destination])
    total = sum(distance)
    counter = total - clockwise
    return min(clockwise, counter)`,
      steps: [
        {
          title: "Put the two stops in order",
          body:
            "The slice `distance[start:destination]` only walks forward when `start` comes first. So compare before slicing: `0 > 1` is false - nothing to swap.\n\nAfter this line we can trust `start <= destination`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              pointers: [
                { name: "start", index: 0 },
                { name: "destination", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "destination", value: "1" },
                { name: "start > destination?", value: "0 > 1 → no" },
              ],
            },
          ],
        },
        {
          title: "Sum the clockwise arc: 1",
          body:
            "The roads from `start` up to (excluding) `destination` are exactly the clockwise trip: `distance[0:1]` is `[1]`, and its sum is 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
              pointers: [
                { name: "start", index: 0 },
                { name: "destination", index: 1, tone: "mint" },
              ],
              caption: "distance[start:destination]",
            },
            {
              kind: "vars",
              items: [
                { name: "slice", value: "[1]" },
                { name: "clockwise", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Total lap: 1 + 2 + 3 + 4 = 10",
          body:
            "One full lap uses every road exactly once: `1 + 2 + 3 + 4 = 10`.\n\nThis single number is why the second direction never needs walking: the two arcs together make the whole ring.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              caption: "every road once",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "1 + 2 + 3 + 4 = 10", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Other arc = 10 − 1 = 9",
          body:
            "Everything outside the clockwise arc is the other direction: `total - clockwise = 10 - 1 = 9`.\n\nNo second walk - one subtraction replaces the whole counter-clockwise loop.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              states: { 0: "found" },
              window: { from: 1, to: 3 },
              caption: "the complement: roads 1, 2 and 3",
            },
            { kind: "calc", left: "10", op: "−", right: "1", result: "9" },
            {
              kind: "vars",
              items: [{ name: "counter", value: "9", state: "found" }],
            },
          ],
        },
        {
          title: "Compare 1 vs 9 → return 1",
          body:
            "Both directions are fully known before choosing: 1 and 9. `min` keeps 1, so return 1.\n\nOne pass to sum the arc, one pass for the total - O(n) time and O(1) extra space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "distance",
              values: [1, 2, 3, 4],
              indexLabels: ["0→1", "1→2", "2→3", "3→0"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [
                { name: "start", index: 0, tone: "mint" },
                { name: "destination", index: 1 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "clockwise", value: "1" },
                { name: "counter", value: "9" },
                { name: "shorter", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "min(1, 9) · O(n) time, O(1) space" },
          ],
        },
      ],
    },
  ],
};
