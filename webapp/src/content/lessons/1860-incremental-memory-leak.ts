import type { Lesson } from "../../lib/types";

export const incrementalMemoryLeak: Lesson = {
  question: 1860,
  statement:
    "A faulty program runs for seconds `1, 2, 3, ...`: at second `i` it takes `i` bits from the memory stick with more free memory (the first stick on a tie), and it crashes when neither stick can hold `i` bits. Given `memory1` and `memory2`, return `[crashTime, memory1, memory2]` - the second it crashed and the memory left on each stick.",
  example: {
    input: "memory1 = 8, memory2 = 11",
    output: "[6, 0, 4]",
    explanation:
      "Seconds 1 and 2 come from the second stick (11 → 10 → 8). Then the sticks alternate: 3 and 5 bits from the first, 4 from the second. At second 6 nothing fits, leaving [0, 4].",
  },
  tags: ["Simulation", "Math"],
  approaches: [
    {
      id: "simulate-seconds",
      name: "Simulate every second",
      tagline: "One loop, one subtraction per second, stop when the fuller stick cannot pay.",
      time: "O(√(memory1 + memory2))",
      space: "O(1)",
      pseudocode: [
        "t = 1",
        "while max(memory1, memory2) >= t:",
        "    if memory1 >= memory2:          # serve the fuller stick",
        "        memory1 -= t",
        "    else:",
        "        memory2 -= t",
        "    t += 1",
        "return [t, memory1, memory2]",
      ],
      code: `def mem_leak(memory1, memory2):
    t = 1
    while max(memory1, memory2) >= t:
        if memory1 >= memory2:
            memory1 -= t
        else:
            memory2 -= t
        t += 1
    return [t, memory1, memory2]`,
      steps: [
        {
          title: "Two sticks, one ticking clock",
          body:
            "Each second asks one question: can the fuller stick still pay `t` bits? If yes, take them; if no, crash.\n\nStart with `t = 1` and the sticks holding 8 and 11 bits.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "available memory (bits)",
              values: [8, 11],
              pointers: [
                { name: "memory1", index: 0 },
                { name: "memory2", index: 1 },
              ],
              caption: "the taller bar is the stick that gets served",
            },
            { kind: "vars", items: [{ name: "t", value: "1" }] },
          ],
        },
        {
          title: "Second 1: 11 > 8 → stick 2",
          body:
            "The second stick holds more, so it pays for this second: `11 - 1 = 10`.\n\nThe bar drops by exactly `t` bits.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "available memory (bits)",
              values: [8, 10],
              states: { 1: "active" },
              pointers: [
                { name: "memory1", index: 0 },
                { name: "memory2", index: 1 },
              ],
            },
            { kind: "calc", left: "11", op: "−", right: "1", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "t", value: "1" },
                { name: "served", value: "memory2" },
              ],
            },
          ],
        },
        {
          title: "Second 2: 10 > 8 → stick 2 again",
          body:
            "Still the second stick: `10 - 2 = 8`. Both sticks now hold 8 bits - the lead is gone.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "available memory (bits)",
              values: [8, 8],
              states: { 1: "active" },
              pointers: [
                { name: "memory1", index: 0 },
                { name: "memory2", index: 1 },
              ],
            },
            { kind: "calc", left: "10", op: "−", right: "2", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "t", value: "2" },
                { name: "served", value: "memory2" },
              ],
            },
          ],
        },
        {
          title: "Second 3: tie at 8 → stick 1",
          body:
            "Equal memory has a fixed rule: the **first** stick is served. `8 - 3 = 5`, so the first stick falls behind while the second stays at 8.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "available memory (bits)",
              values: [5, 8],
              states: { 0: "active" },
              pointers: [
                { name: "memory1", index: 0 },
                { name: "memory2", index: 1 },
              ],
            },
            { kind: "calc", left: "8", op: "−", right: "3", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "t", value: "3" },
                { name: "served", value: "memory1 (tie)" },
              ],
            },
          ],
        },
        {
          title: "Second 4: 8 > 5 → stick 2",
          body: "The second stick is fuller again: `8 - 4 = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "available memory (bits)",
              values: [5, 4],
              states: { 1: "active" },
              pointers: [
                { name: "memory1", index: 0 },
                { name: "memory2", index: 1 },
              ],
            },
            { kind: "calc", left: "8", op: "−", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "t", value: "4" }] },
          ],
        },
        {
          title: "Second 5: 5 > 4 → stick 1",
          body: "The first stick pays this time: `5 - 5 = 0`. It is empty.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "available memory (bits)",
              values: [0, 4],
              states: { 0: "out" },
              pointers: [
                { name: "memory1", index: 0 },
                { name: "memory2", index: 1 },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "5", result: "0" },
            { kind: "vars", items: [{ name: "t", value: "5" }] },
          ],
        },
        {
          title: "Second 6: nothing fits",
          body:
            "`max(0, 4) = 4`, and `4 < 6`, so the loop condition fails: no stick can pay 6 bits. That is the crash.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "available memory (bits)",
              values: [0, 4],
              states: { 0: "out" },
              pointers: [
                { name: "memory1", index: 0 },
                { name: "memory2", index: 1 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: "6" },
                { name: "max", value: "4" },
                { name: "fits?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return [6, 0, 4]",
          body:
            "The crash time is 6 and the sticks keep 0 and 4 bits. The loop is short: every second eats `t` bits, so it ends after about √(2·total) seconds.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why simulation is enough",
            text: "memory1 and memory2 are at most 2³¹ − 1, so the crash time is under ~93,000 - a few thousand iterations of simple arithmetic.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[6, 0, 4]",
              sub: "crashTime, memory1, memory2",
            },
          ],
        },
      ],
    },
    {
      id: "triangular-skip",
      name: "Skip runs with triangular numbers",
      tagline: "Jump whole stretches of seconds with closed-form sums instead of simulating them.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "count(a, d, budget) = most terms of a, a+d, ... within budget",
        "put the larger stick first, remember if swapped",
        "n = count(1, 1, memory1 - memory2)      # leading run",
        "memory1 -= n * (n + 1) / 2",
        "if memory1 == memory2: forget the swap",
        "l = count(n + 1, 2, memory1)            # stick 1: n+1, n+3, ...",
        "r = count(n + 2, 2, memory2)            # stick 2: n+2, n+4, ...",
        "memory1 -= l * (n + l)",
        "memory2 -= r * (n + 1 + r)",
        "return [n + l + r + 1, memory1, memory2]",
      ],
      code: `from math import isqrt

def mem_leak(memory1, memory2):
    def count(a, d, budget):
        k = (isqrt((2*a - d)**2 + 8*d*budget) - (2*a - d)) // (2*d)
        while k * (2*a + (k - 1) * d) // 2 > budget:
            k -= 1
        return k

    swapped = memory1 < memory2
    if swapped:
        memory1, memory2 = memory2, memory1
    n = count(1, 1, memory1 - memory2)
    memory1 -= n * (n + 1) // 2
    if memory1 == memory2:
        swapped = False
    l = count(n + 1, 2, memory1)
    r = count(n + 2, 2, memory2)
    memory1 -= l * (n + l)
    memory2 -= r * (n + 1 + r)
    if swapped:
        memory1, memory2 = memory2, memory1
    return [n + l + r + 1, memory1, memory2]`,
      steps: [
        {
          title: "Put the bigger stick first",
          body:
            "`8 < 11`, so swap the sticks and remember it: `memory1 = 11`, `memory2 = 8`, `swapped = True`.\n\nFrom here on the first stick is never smaller, which makes the bookkeeping easier.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "memory1", value: "8 → 11" },
                { name: "memory2", value: "11 → 8" },
                { name: "swapped", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "How long can stick 1 run alone?",
          body:
            "While the first stick leads, it pays every second: 1, 2, 3, ... The gap is `11 - 8 = 3`, and `1 + 2 = 3` fits while `1 + 2 + 3 = 6` does not.\n\nSo `n = 2` seconds are absorbed before the sticks can meet.",
          pseudoLine: 3,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Closed form",
            text: "The largest n with n(n+1)/2 ≤ gap comes from the quadratic formula with an integer square root; a while loop trims it by one if the root overshoots.",
          },
          visual: [
            { kind: "calc", label: "gap", left: "11", op: "−", right: "8", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2", state: "active" },
                { name: "1 + 2", value: "3 ≤ 3" },
                { name: "1 + 2 + 3", value: "6 > 3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Absorb the run: 11 − 3 = 8",
          body:
            "Subtract the total the leading stick spent: `11 - (1 + 2) = 8`. The two sticks are now equal.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "11", op: "−", right: "3", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "memory1", value: "8" },
                { name: "memory2", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Equal sticks → drop the swap flag",
          body:
            "When the sticks are equal, the next second goes to the **first** stick by the tie rule - in the swapped naming that is the stick we already call `memory1`. So the swap no longer matters: `swapped = False`.\n\nThis keeps the final labels correct.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "memory1", value: "8" },
                { name: "memory2", value: "8" },
                { name: "swapped", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Stick 1 takes 3, 5, 7, ...",
          body:
            "After the run the turns alternate, so stick 1 gets every other second: `n + 1 = 3`, then `5`, then `7`. With 8 bits it can pay `3 + 5 = 8` exactly, but not 7 more.\n\nSo `l = 2` turns, leaving 0 bits.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "seconds offered to stick 1",
              values: [3, 5, 7],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "l", value: "2", state: "active" },
                { name: "left", value: "8 − 8 = 0" },
              ],
            },
          ],
        },
        {
          title: "Stick 2 takes 4, 6, 8, ...",
          body:
            "Stick 2 gets the seconds in between: `n + 2 = 4`, then `6`, then `8`. With 8 bits only 4 fits, since `4 + 6 = 10 > 8`.\n\nSo `r = 1` turn, leaving 4 bits.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "seconds offered to stick 2",
              values: [4, 6, 8],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "1", state: "active" },
                { name: "left", value: "8 − 4 = 4" },
              ],
            },
          ],
        },
        {
          title: "Crash time = n + l + r + 1",
          body:
            "Each counted turn is one successful second, and the next second crashes: `2 + 2 + 1 + 1 = 6`.\n\nThe leftovers are `8 - 2·(2 + 2) = 0` and `8 - 1·(2 + 1 + 1) = 4`. No loop over seconds at all.",
          pseudoLine: 10,
          codeLine: 23,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "l", value: "2" },
                { name: "r", value: "1" },
                { name: "crash", value: "2 + 2 + 1 + 1 = 6", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[6, 0, 4]",
              sub: "constant time, constant space",
            },
          ],
        },
      ],
    },
  ],
};
