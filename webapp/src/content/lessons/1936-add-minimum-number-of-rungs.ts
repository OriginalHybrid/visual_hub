import type { Lesson } from "../../lib/types";

export const addMinimumNumberOfRungs: Lesson = {
  question: 1936,
  statement:
    "You start on the floor at height 0 of a ladder whose rungs are at the strictly increasing heights `rungs`. You can only climb to a rung at most `dist` higher than your current height, but you may add rungs at any height. Return the minimum number of rungs to add so you can reach the top rung.",
  example: {
    input: "rungs = [1, 3, 5, 10], dist = 2",
    output: "2",
    explanation: "Add rungs at 7 and 9: 5 → 7 → 9 → 10, every jump is at most 2.",
  },
  tags: ["Array", "Greedy", "Math"],
  approaches: [
    {
      id: "simulate-climb",
      name: "Simulate the climb",
      tagline: "Walk up the ladder; whenever the next rung is too far, insert one rung and shrink the gap.",
      time: "O(n + added)",
      space: "O(1)",
      pseudocode: [
        "added, prev = 0, 0",
        "for curr in rungs:",
        "    gap = curr - prev",
        "    while gap > dist:",
        "        added += 1",
        "        gap -= dist",
        "    prev = curr",
        "return added",
      ],
      code: `def add_rungs(rungs, dist):
    added, prev = 0, 0
    for curr in rungs:
        gap = curr - prev
        while gap > dist:
            added += 1
            gap -= dist
        prev = curr
    return added`,
      steps: [
        {
          title: "Start on the floor",
          body:
            "`prev` is the last height we can stand on - the floor at 0. `added` counts the rungs we insert, starting at 0.\n\nFor every rung we measure `gap = curr - prev`: the distance that must be covered with jumps of at most `dist = 2`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "bars", label: "rungs", values: [1, 3, 5, 10], caption: "floor at 0 · dist = 2" },
            {
              kind: "vars",
              items: [
                { name: "added", value: "0" },
                { name: "prev", value: "0" },
                { name: "dist", value: "2" },
              ],
            },
          ],
        },
        {
          title: "First gap: 1 − 0 = 1",
          body:
            "The first rung is at height 1, so the gap from the floor is just 1. Compute it before deciding anything.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 0: "compare" },
              pointers: [{ name: "curr", index: 0 }],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "1 ≤ 2 → climb; next gaps also fit",
          body:
            "The while condition `gap > dist` is false, so no rung is needed: `prev` becomes 1.\n\nThe next gaps are `3 − 1 = 2` and `5 − 3 = 2` - also at most 2 - so the same happens twice more and `prev` lands on 5 without a single insertion.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "prev", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "3 − 1", value: "2 ≤ 2" },
                { name: "5 − 3", value: "2 ≤ 2" },
                { name: "prev", value: "5", state: "new" },
                { name: "added", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Last gap: 10 − 5 = 5",
          body:
            "Now the jump from 5 to the last rung at 10 is 5 - much more than one jump of 2. This is the gap we must repair.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "curr", index: 3 }],
            },
            { kind: "calc", left: "10", op: "−", right: "5", result: "5" },
          ],
        },
        {
          title: "5 > 2 → enter the while",
          body:
            "Comparing the gap with `dist`: 5 is greater than 2, so we cannot reach 10 directly. The loop body will insert rungs until the remaining gap fits.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "gap", value: "5" },
                { name: "dist", value: "2" },
                { name: "gap > dist", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Insert one rung: added = 1",
          body:
            "One rung is added, so `added` goes from 0 to 1. Concretely it sits at `5 + 2 = 7` - the furthest we can jump.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "added", value: "1", state: "new" },
                { name: "rung at", value: "5 + 2 = 7" },
              ],
            },
          ],
        },
        {
          title: "Remaining gap: 5 − 2 = 3",
          body:
            "After standing on the new rung at 7, the distance to 10 shrinks by `dist`: `gap = 3`.\n\nStill 3 > 2, so the loop must run again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 2: "visited", 3: "compare" },
              pointers: [{ name: "curr", index: 3 }],
              caption: "we now stand at 7, three below the last rung",
            },
            { kind: "calc", left: "5", op: "−", right: "2", result: "3", verdict: "too-big", verdictText: "3 > 2 · loop again" },
          ],
        },
        {
          title: "Insert another: added = 2",
          body:
            "The second rung goes at `7 + 2 = 9`, and the counter reaches 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "added", value: "2", state: "new" },
                { name: "rung at", value: "7 + 2 = 9" },
              ],
            },
          ],
        },
        {
          title: "Remaining gap: 3 − 2 = 1 → stop",
          body:
            "`gap` becomes 1, which is at most 2, so the while loop ends - from 9 the last rung at 10 is one short jump away.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "2", result: "1", verdict: "too-small", verdictText: "1 ≤ 2 · exit while" },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "1" },
                { name: "added", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return added = 2",
          body:
            "Climb onto the last rung (`prev = 10`) and return `added`.\n\nThe path is 0 → 1 → 3 → 5 → 7 → 9 → 10: two inserted rungs, every jump at most 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "prev", index: 3 }],
            },
            { kind: "answer", label: "return", value: "2", sub: "rungs added at 7 and 9" },
          ],
        },
      ],
    },
    {
      id: "ceil-per-gap",
      name: "Ceiling per gap",
      tagline: "Instead of looping, compute how many jumps a gap needs: ceil(gap / dist), minus the final one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "added = 0",
        "prev = 0",
        "for curr in rungs:",
        "    gap = curr - prev",
        "    added += ceil(gap / dist) - 1",
        "    prev = curr",
        "return added",
      ],
      code: `import math
def add_rungs(rungs, dist):
    added = 0
    prev = 0
    for curr in rungs:
        gap = curr - prev
        added += math.ceil(gap / dist) - 1
        prev = curr
    return added`,
      steps: [
        {
          title: "Same walk, no while loop",
          body:
            "`prev = 0` and `added = 0` again - but this time each gap is repaired with one arithmetic expression instead of repeated insertions.\n\nA gap of `g` needs `ceil(g / dist)` jumps, and the jumps we already have are between existing rungs - so we insert `ceil(g / dist) - 1` rungs.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "bars", label: "rungs", values: [1, 3, 5, 10], caption: "floor at 0 · dist = 2" },
            {
              kind: "vars",
              items: [
                { name: "added", value: "0" },
                { name: "prev", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First gap: 1 − 0 = 1",
          body: "Identify the gap that has to be crossed before the loop body can use it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 0: "compare" },
              pointers: [{ name: "curr", index: 0 }],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "ceil(1 / 2) − 1 = 0",
          body:
            "Half a jump rounds up to 1 jump; subtracting the jump we already make lands on 0 inserted rungs.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "ceil(1 / 2)",
              op: "−",
              right: "1",
              result: "0",
              verdictText: "1 jump is enough",
            },
          ],
        },
        {
          title: "Gaps 2 and 2 → 0 rungs each",
          body:
            "Exactly 2 needs exactly 1 jump, so `ceil(2 / 2) − 1 = 0`. Same for the next gap. After these, `prev = 5` and nothing has been added.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "prev", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "3 − 1", value: "2 → ceil(2 / 2) − 1 = 0" },
                { name: "5 − 3", value: "2 → ceil(2 / 2) − 1 = 0" },
                { name: "added", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Last gap: 10 − 5 = 5",
          body: "The interesting gap again - compute it first.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 2: "visited", 3: "compare" },
              pointers: [{ name: "curr", index: 3 }],
            },
            { kind: "calc", left: "10", op: "−", right: "5", result: "5" },
          ],
        },
        {
          title: "5 / 2 = 2.5 rounds up to 3",
          body:
            "`math.ceil(5 / 2)` is 3: three jumps of at most 2 cover 5 (2 + 2 + 1). Two of those jumps end on inserted rungs, one ends on the real rung at 10.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "/",
              right: "2",
              result: "2.5",
              verdictText: "ceil → 3 jumps",
            },
          ],
        },
        {
          title: "3 jumps − 1 = 2 rungs",
          body:
            "Subtract the jump that reaches the existing rung: `3 − 1 = 2` rungs must be added at heights 7 and 9.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "added", value: "0 + 2 = 2", state: "new" }] },
          ],
        },
        {
          title: "Return added = 2",
          body:
            "No rungs remain, so the answer is `added = 2`. Each gap is now handled in constant time - O(n) for the whole ladder.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "prev", index: 3 }],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "integer-gap-ceiling",
      name: "Integer gap ceiling",
      tagline: "ceil(g / d) − 1 simplifies to (g − 1) // d - pure integer math, no floats.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "added = 0",
        "prev = 0",
        "for curr in rungs:",
        "    gap = curr - prev",
        "    added += (gap - 1) // dist",
        "    prev = curr",
        "return added",
      ],
      code: `def add_rungs(rungs, dist):
    added = 0
    prev = 0
    for curr in rungs:
        gap = curr - prev
        added += (gap - 1) // dist
        prev = curr
    return added`,
      steps: [
        {
          title: "The same walk, one formula",
          body:
            "`prev = 0`, `added = 0`, and the gaps are measured exactly as before.\n\nThe change is the repair line: `(gap - 1) // dist` is an integer version of `ceil(gap / dist) - 1` that never produces a float.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "bars", label: "rungs", values: [1, 3, 5, 10], caption: "floor at 0 · dist = 2" },
            {
              kind: "vars",
              items: [
                { name: "added", value: "0" },
                { name: "prev", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First gap: 1 − 0 = 1",
          body: "Measure the distance from the floor to the first rung.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 0: "compare" },
              pointers: [{ name: "curr", index: 0 }],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "(1 − 1) // 2 = 0",
          body:
            "Subtract 1 to account for the jump that already exists, then floor-divide by `dist`: `0 // 2 = 0`.\n\nWhy it equals the ceil formula: among `g`, `g − 1`, ..., exactly `(g − 1) // d` full blocks of `d` fit before the last jump.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "(gap − 1) // dist = (1 − 1) // 2",
              left: "0",
              op: "//",
              right: "2",
              result: "0",
            },
          ],
        },
        {
          title: "Gaps 2 and 2 → 0 each",
          body:
            "`(2 − 1) // 2 = 0` twice. All three short gaps are free, so `prev` reaches 5 with `added` still 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "prev", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "3 − 1", value: "2 → (2 − 1) // 2 = 0" },
                { name: "5 − 3", value: "2 → (2 − 1) // 2 = 0" },
                { name: "added", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Last gap: 10 − 5 = 5",
          body: "The big jump again: 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 2: "visited", 3: "compare" },
              pointers: [{ name: "curr", index: 3 }],
            },
            { kind: "calc", left: "10", op: "−", right: "5", result: "5" },
          ],
        },
        {
          title: "(5 − 1) // 2 = 2",
          body:
            "`4 // 2 = 2` rungs, placed at 7 and 9.\n\nThis is the minimum: with one rung there are only two jumps of at most 2, covering at most 4 < 5. The quotient counts exactly the rungs needed.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "No floating point",
            text: "math.ceil(gap / dist) divides as a float first. For huge heights that can round badly; (gap - 1) // dist stays exact integer arithmetic.",
          },
          visual: [
            {
              kind: "calc",
              label: "(gap − 1) // dist",
              left: "4",
              op: "//",
              right: "2",
              result: "2",
            },
            { kind: "vars", items: [{ name: "added", value: "0 + 2 = 2", state: "new" }] },
          ],
        },
        {
          title: "prev = 10",
          body: "Climb onto the final rung - no more gaps remain.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "rungs",
              values: [1, 3, 5, 10],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "prev", index: 3 }],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "The answer is 2. One linear pass, constant extra space, and only integer arithmetic.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
