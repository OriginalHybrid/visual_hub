import type { Lesson } from "../../lib/types";

export const minimumCostToMoveChips: Lesson = {
  question: 1217,
  statement:
    "You have `n` chips, where chip `i` sits at `position[i]`. Moving a chip by 2 units (left or right) costs 0; moving it by 1 unit costs 1. Return the minimum cost to move every chip to the same position.",
  example: {
    input: "position = [2, 2, 2, 3, 3]",
    output: "2",
    explanation:
      "Move both chips from 3 to 2: each one-step move costs 1, so the total is 2. Gathering everything at 3 instead would cost 3.",
  },
  tags: ["Array", "Math", "Greedy"],
  approaches: [
    {
      id: "try-every-target",
      name: "Try every target position",
      tagline: "For each possible meeting point, pay 1 for every chip standing an odd distance away.",
      time: "O(n · m), m = position range",
      space: "O(1)",
      pseudocode: [
        "best = n",
        "for target in min(position)..max(position):",
        "    cost = 0",
        "    for p in position:",
        "        if (p - target) % 2 != 0:",
        "            cost += 1",
        "    best = min(best, cost)",
        "return best",
      ],
      code: `def min_cost_to_move_chips(position):
    best = len(position)
    for target in range(min(position), max(position) + 1):
        cost = 0
        for p in position:
            if (p - target) % 2 != 0:
                cost += 1
        best = min(best, cost)
    return best`,
      steps: [
        {
          title: "Any position could be the meeting point",
          body:
            "A chip can move 2 units for free, so the only thing that matters about `p - target` is whether it is **even** (free) or **odd** (costs 1 per chip).\n\nWe simply try every target between the smallest and largest position and keep the cheapest. Here that is just 2 and 3; `best` starts at `n = 5`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [2, 2, 2, 3, 3],
              states: { 0: "active" },
              caption: "the same chip can be moved any number of times",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "2" },
                { name: "best", value: "5" },
              ],
            },
          ],
        },
        {
          title: "target = 2: distance 0 is free",
          body:
            "First chip: `p = 2`, `target = 2`, so the distance is `2 - 2 = 0`. Then `0 % 2 = 0` - even - so the chip costs nothing. This happens for all three chips sitting at 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [2, 2, 2, 3, 3],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "p", index: 0 }],
            },
            {
              kind: "calc",
              left: "(2 − 2)",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → free",
            },
          ],
        },
        {
          title: "target = 2: chips at 3 pay 1 each",
          body:
            "Now `p = 3`: the distance is `3 - 2 = 1`, and `1 % 2 = 1` - odd - so each such chip costs 1. There are two of them, so `cost` becomes 2.\n\nOdd distances can only be shortened one unit at a time, each move costing exactly 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [2, 2, 2, 3, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "active" },
              pointers: [{ name: "p", index: 3 }],
            },
            { kind: "calc", left: "(3 − 2)", op: "%", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "1 + 1 = 2", state: "active" },
                { name: "best", value: "5" },
              ],
            },
          ],
        },
        {
          title: "target = 2 total: 0+0+0+1+1 = 2",
          body:
            "Summing over all chips: `0 + 0 + 0 + 1 + 1 = 2`. That beats `best = 5`, so `best` drops to 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "target = 2",
              left: "cost",
              op: "=",
              right: "0 + 0 + 0 + 1 + 1",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "2" },
                { name: "cost", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "target = 3 costs 3 → best stays 2",
          body:
            "The other candidate: the three chips at 2 are now an odd distance (1) away, while the two chips at 3 are free. `1 + 1 + 1 + 0 + 0 = 3`.\n\n`min(2, 3) = 2`, so `best` does not change.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [2, 2, 2, 3, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "visited", 4: "visited" },
            },
            {
              kind: "calc",
              label: "target = 3",
              left: "cost",
              op: "=",
              right: "1 + 1 + 1 + 0 + 0",
              result: "3",
            },
            {
              kind: "vars",
              items: [
                { name: "cost", value: "3" },
                { name: "best", value: "min(2, 3) = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Every target has been tried and none beat 2, so return 2: move the two chips at 3 one step left onto 2.\n\nTrying all targets is correct but wasteful - the next approach notices that only the parity of the target matters.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [2, 2, 2, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out" },
              caption: "gather on 2: the two chips at 3 move one step",
            },
            { kind: "answer", label: "return", value: "2", sub: "target = 2 · two chips pay 1 each" },
          ],
        },
      ],
    },
    {
      id: "count-parities",
      name: "Count evens vs odds",
      tagline: "Same-parity chips gather for free, so the answer is just min(even chips, odd chips).",
      time: "O(n)",
      space: "O(1)",
      pseudocode: ["even = count of even positions", "odd = n - even", "return min(even, odd)"],
      code: `def min_cost_to_move_chips(position):
    even = sum(1 for p in position if p % 2 == 0)
    odd = len(position) - even
    return min(even, odd)`,
      steps: [
        {
          title: "Same parity → free moves",
          body:
            "A 2-unit move costs 0, so a chip can walk to **any** position of its own parity for free. Evens gather on evens, odds gather on odds - zero cost.\n\nThe only paid moves are the ones that cross from one parity to the other, and each crossing costs exactly 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [2, 2, 2, 3, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "muted", 4: "muted" },
              caption: "evens can meet at 2 for free · odds can meet at 3 for free",
            },
            { kind: "vars", items: [{ name: "free moves", value: "any ±2 step" }] },
          ],
        },
        {
          title: "Count evens: 2, 2, 2 → 3",
          body:
            "Scan the array once and count the even positions: three chips sit on 2. Call that `even = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [2, 2, 2, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "even", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Count odds: 5 − 3 = 2",
          body:
            "No second scan needed - the odd chips are simply the rest: `odd = n - even = 5 - 3 = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "position",
              values: [2, 2, 2, 3, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found", 4: "found" },
            },
            { kind: "calc", left: "n − even", op: "=", right: "5 − 3", result: "2" },
            { kind: "vars", items: [{ name: "odd", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Meeting parity decides the bill",
          body:
            "Pick an even meeting point: every odd chip must cross parities once → cost = `odd = 2`. Pick an odd meeting point: every even chip must cross → cost = `even = 3`.\n\nSo the best target costs `min(even, odd) = min(3, 2) = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              label: "cost by target parity",
              items: [
                { name: "meet on even", value: "odd chips pay = 2", state: "found" },
                { name: "meet on odd", value: "even chips pay = 3" },
              ],
            },
            { kind: "calc", left: "best", op: "=", right: "min(3, 2)", result: "2" },
          ],
        },
        {
          title: "Return 2",
          body:
            "One pass over the array, two counters, and the answer falls out: `min(3, 2) = 2`.\n\nThe two chips at 3 each take one paid step to join the three chips at 2.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Cross-check on a longer array",
            text:
              "position = [1, 100, 1, 1, 1, 100, 1, 1, 100, 1]: the three 100s are even and the seven 1s are odd, so min(3, 7) = 3. Gather on an odd spot: only the three even chips pay one each → 3.",
          },
          visual: [
            {
              kind: "array",
              label: "position",
              values: [2, 2, 2, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out" },
            },
            { kind: "answer", label: "return", value: "2", sub: "min(even, odd) · O(n) time" },
          ],
        },
      ],
    },
  ],
};
