import type { Lesson } from "../../lib/types";

export const pourWater: Lesson = {
  question: 755,
  statement:
    "You have an elevation map `heights` and pour `volume` units of water, one at a time, at index `k`. Each unit falls at `k`, flows left while the next bar is not higher, and settles at the lowest point it reaches; if the left side has no lower point it tries the right the same way, and otherwise it stays at `k`. Return the final heights.",
  example: {
    input: "heights = [2,1,1,2,1,2,2], volume = 4, k = 3",
    output: "[2,2,2,3,2,2,2]",
    explanation: "The units settle at indexes 2, then 1, then 4; the last one finds no lower neighbour and stays at 3.",
  },
  tags: ["Array", "Simulation"],
  approaches: [
    {
      id: "simulate-drops",
      name: "Simulate every drop",
      tagline: "Walk left, then right, from k for every unit and pour where the lowest bar is.",
      time: "O(volume · n)",
      space: "O(1)",
      pseudocode: [
        "for each unit of water:",
        "    best = k",
        "    for d in (-1, 1):            # left first, then right",
        "        i = k",
        "        while i+d in bounds and heights[i+d] <= heights[i]:",
        "            if heights[i+d] < heights[i]: best = i+d",
        "            i += d",
        "        if best != k: break     # settled on this side",
        "    heights[best] += 1",
        "return heights",
      ],
      code: `def pour_water(heights, volume, k):
    for _ in range(volume):
        best = k
        for d in (-1, 1):
            i = k
            while 0 <= i + d < len(heights) and heights[i + d] <= heights[i]:
                if heights[i + d] < heights[i]:
                    best = i + d
                i += d
            if best != k:
                break
        heights[best] += 1
    return heights`,
      steps: [
        {
          title: "Seven bars, four units, poured at 3",
          body:
            "For each unit the rule is: walk **left** while the next bar is not taller, remembering the lowest bar seen; if the left side has a strictly lower bar, settle there. Only otherwise try the right. If neither side is lower, the unit stays at `k`.\n\nWe simulate `heights = [2,1,1,2,1,2,2]` with `volume = 4` and `k = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 1, 2, 1, 2, 2],
              states: { 3: "active" },
              pointers: [{ name: "k", index: 3 }],
              caption: "water is poured here, one unit at a time",
            },
            { kind: "vars", items: [{ name: "volume", value: "4" }, { name: "k", value: "3" }] },
          ],
        },
        {
          title: "Unit 1: walk left from 3",
          body:
            "Compare each bar with the one we stand on: `heights[2] = 1 ≤ 2` → step to 2, and it is lower, so `best = 2`. `heights[1] = 1 ≤ 1` → step to 1, equal, so `best` stays 2. `heights[0] = 2 > 1` → the path rises, stop.\n\nThe lowest bar on the left is height 1, and `best = 2` is the cell of that level closest to `k`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 1, 2, 1, 2, 2],
              states: { 3: "active", 2: "compare", 1: "visited" },
              pointers: [{ name: "best", index: 2, tone: "mint" }],
              caption: "walked 3 → 2 → 1, then height 2 blocks",
            },
            {
              kind: "vars",
              items: [
                { name: "left lowest", value: "1" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Unit 1 settles at index 2",
          body:
            "`best != k`, so the unit stops on the left - the right side is never even looked at. Raise that bar: `heights[2]: 1 → 2`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 2, 2, 1, 2, 2],
              states: { 2: "found", 3: "active" },
              pointers: [{ name: "best", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "heights[2] raised" },
          ],
        },
        {
          title: "Unit 2: the dip at 1 is lowest",
          body:
            "Walk left again: `heights[2] = 2 ≤ 2` → step to 2, no drop. `heights[1] = 1 < 2` → step to 1, `best = 1`. `heights[0] = 2 > 1` → stop.\n\nThe flat at index 1 is now the lowest point on the left, so the unit settles there.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 2, 2, 1, 2, 2],
              states: { 3: "active", 2: "visited", 1: "compare" },
              pointers: [{ name: "best", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left lowest", value: "1" },
                { name: "best", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Unit 2 settles at index 1",
          body:
            "Raise `heights[1]: 1 → 2`. The left side is now level with `k` at height 2 - from here on nothing on the left is strictly lower.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2, 2, 2, 1, 2, 2],
              states: { 1: "found", 2: "found", 3: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "heights[1] raised" },
          ],
        },
        {
          title: "Unit 3: left flat → try right",
          body:
            "Left walk: `2 ≤ 2`, `2 ≤ 2`, `2 ≤ 2` - no strict drop, so `best` is still 3. Now the right walk runs: `heights[4] = 1 ≤ 2` → step to 4, `best = 4`. `heights[5] = 2 > 1` → stop.\n\nThe right side is only tried because the left found nothing lower.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2, 2, 2, 1, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "best", index: 4, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left lowest", value: "2 = k" },
                { name: "right lowest", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Unit 3 settles at index 4",
          body: "Raise `heights[4]: 1 → 2`. Every bar around `k` now stands at height 2.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2, 2, 2, 2, 2, 2],
              states: { 4: "found", 3: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "heights[4] raised" },
          ],
        },
        {
          title: "Unit 4: nowhere lower",
          body:
            "Left: every bar is 2, no strict drop. Right: every bar is 2, no strict drop. So `best` remains `k = 3`.\n\nWater with no lower place to go stays exactly where it was poured.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2, 2, 2, 2, 2, 2],
              states: { 3: "active" },
              pointers: [{ name: "k = best", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left lowest", value: "2" },
                { name: "right lowest", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Unit 4 stays at k",
          body: "Raise `heights[3]: 2 → 3`. That was the fourth and last unit, so `volume` reaches 0 and the loop ends.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2, 2, 3, 2, 2, 2],
              states: { 3: "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "heights[3] raised" },
            { kind: "vars", items: [{ name: "volume left", value: "0" }] },
          ],
        },
        {
          title: "Return the final heights",
          body:
            "Each unit performed one walk over at most `n` bars, so the total cost is `volume × n` - correct, but the same flat ground is re-walked for every single unit.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2, 2, 3, 2, 2, 2],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[2,2,2,3,2,2,2]", sub: "O(volume · n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "plateau-batching",
      name: "Pour whole plateaus",
      tagline: "One walk finds the lowest flat level - pour every unit that lands there in a single batch.",
      time: "O(volume · n) worst case",
      space: "O(1)",
      pseudocode: [
        "while volume > 0:",
        "    best = k",
        "    for d in (-1, 1):            # left first, then right",
        "        i = k",
        "        while i+d in bounds and heights[i+d] <= heights[i]:",
        "            if heights[i+d] < heights[i]: best = i+d",
        "            i += d",
        "        if best != k: break",
        "    if best == k:               # nowhere lower: pour at k",
        "        heights[k] += 1",
        "        volume -= 1",
        "    else:                       # fill the whole flat level",
        "        level = heights[best]",
        "        d = -1 if best < k else 1",
        "        while volume > 0 and heights[best] == level:",
        "            heights[best] += 1",
        "            volume -= 1",
        "            best += d",
        "return heights",
      ],
      code: `def pour_water(heights, volume, k):
    while volume > 0:
        best = k
        for d in (-1, 1):
            i = k
            while 0 <= i + d < len(heights) and heights[i + d] <= heights[i]:
                if heights[i + d] < heights[i]:
                    best = i + d
                i += d
            if best != k:
                break
        if best == k:
            heights[k] += 1
            volume -= 1
        else:
            level = heights[best]
            d = -1 if best < k else 1
            while volume > 0 and 0 <= best < len(heights) and heights[best] == level:
                heights[best] += 1
                volume -= 1
                best += d
    return heights`,
      steps: [
        {
          title: "A pour only raises one bar",
          body:
            "The walk is identical to the previous approach, but watch what a single pour does: it raises exactly one bar by 1. The next unit then lands on the bar beside it - the same flat level. Re-walking for every unit repeats the same work.\n\nSo: find the flat level once, then pour every unit that lands there in one batch.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 1, 2, 1, 2, 2],
              states: { 3: "active" },
              pointers: [{ name: "k", index: 3 }],
            },
            { kind: "vars", items: [{ name: "volume", value: "4" }] },
          ],
        },
        {
          title: "Walk left: the lowest level is 1",
          body:
            "From `k = 3`: `heights[2] = 1 < 2` → `best = 2`. `heights[1] = 1` equals it → `best` stays. `heights[0] = 2` blocks. The lowest level on the left is **1**, and its run is `[1, 2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 1, 1, 2, 1, 2, 2],
              states: { 3: "active", 2: "compare", 1: "compare" },
              pointers: [{ name: "best", index: 2, tone: "mint" }],
              caption: "level 1 covers indexes 1 and 2",
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "1" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pour the whole level: 2 units",
          body:
            "The first unit raises index 2 to 2 - but the next walk would still find level 1 at index 1. So both units of the run are poured at once: `min(volume, run) = min(4, 2) = 2`.\n\nIndex 2 fills first (closer to `k`), then index 1.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2, 2, 2, 1, 2, 2],
              states: { 1: "found", 2: "found", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "run length", value: "2" },
                { name: "poured", value: "2", state: "new" },
                { name: "volume", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Left is flat → walk right",
          body:
            "Next walk: the left side has no bar below 2, so `best` stays at 3 and the right side runs: `heights[4] = 1 ≤ 2` → step to 4, `best = 4`; `heights[5] = 2 > 1` → stop.\n\nLevel 1 at index 4, and its run is just `[4]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2, 2, 2, 1, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "compare" },
              pointers: [{ name: "best", index: 4, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "level", value: "1" },
                { name: "best", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pour 1 unit at index 4",
          body: "The run has length 1, so one unit raises `heights[4]: 1 → 2`. One unit is left.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2, 2, 2, 2, 2, 2],
              states: { 4: "found", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "poured", value: "1", state: "new" },
                { name: "volume", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Last unit: no lower bar",
          body:
            "Left and right are both entirely at height 2, so the walk ends with `best == k`.\n\nA pour at `k` changes the terrain for both sides, so it is never batched - exactly one unit goes there.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2, 2, 2, 2, 2, 2],
              states: { 3: "active" },
              pointers: [{ name: "k = best", index: 3 }],
            },
            { kind: "vars", items: [{ name: "best", value: "3 = k", state: "new" }] },
          ],
        },
        {
          title: "Pour the last unit at k",
          body: "`heights[3]: 2 → 3`, and `volume` hits 0.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2, 2, 3, 2, 2, 2],
              states: { 3: "found" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "heights[3] raised" },
          ],
        },
        {
          title: "Same answer, fewer walks",
          body:
            "The result matches the unit-by-unit simulation, but a flat run of length `r` now costs one walk instead of `r`. The worst case is still `O(volume · n)` - a staircase with no flats - yet real terrain pours much faster.",
          pseudoLine: 19,
          codeLine: 22,
          visual: [
            {
              kind: "bars",
              label: "heights",
              values: [2, 2, 2, 3, 2, 2, 2],
              states: { 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "[2,2,2,3,2,2,2]", sub: "same result, batched pours" },
          ],
        },
      ],
    },
  ],
};
