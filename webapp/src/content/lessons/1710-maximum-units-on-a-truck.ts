import type { Lesson } from "../../lib/types";

export const maximumUnitsOnATruck: Lesson = {
  question: 1710,
  statement:
    "You are given `boxTypes`, where `boxTypes[i] = [numberOfBoxes, numberOfUnitsPerBox]`, and a truck that can carry at most `truckSize` boxes. Load boxes so the truck carries the maximum total units, and return that maximum.",
  example: {
    input: "boxTypes = [[1,3],[2,2],[3,1]], truckSize = 4",
    output: "8",
    explanation:
      "Take 1 box of 3 units, 2 boxes of 2 units and 1 box of 1 unit: 3 + 4 + 1 = 8. The truck is full with 4 boxes.",
  },
  tags: ["Array", "Greedy", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every possible number of boxes from every type and keep the best total.",
      time: "Exponential - every combination",
      space: "O(n) call stack",
      pseudocode: [
        "def best(i, space):",
        "    if i == len(box_types) or space == 0:",
        "        return 0",
        "    boxes, units = box_types[i]",
        "    top = 0",
        "    for take in range(min(boxes, space) + 1):",
        "        top = max(top, take * units + best(i + 1, space - take))",
        "    return top",
        "return best(0, truck_size)",
      ],
      code: `def maximum_units(box_types, truck_size):
    def best(i, space):
        if i == len(box_types) or space == 0:
            return 0
        boxes, units = box_types[i]
        top = 0
        for take in range(min(boxes, space) + 1):
            top = max(top, take * units + best(i + 1, space - take))
        return top
    return best(0, truck_size)`,
      steps: [
        {
          title: "Start: best(0, 4)",
          body:
            "`best(i, space)` asks: using box types from index `i` onward, with `space` boxes still free on the truck, what is the most units we can load?\n\nWe start with every type available and the whole truck free: `best(0, 4)`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best(0, 4)", args: "i=0, space=4", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "truck_size", value: "4" },
                { name: "types", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Type 0: take 0 or 1 box",
          body:
            "At `i = 0` there is 1 box worth 3 units, and 4 spaces are free. We may take any count from 0 to `min(boxes, space) = min(1, 4) = 1`.\n\nThe loop tries both choices - no shortcut, just a full search of the possibilities.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best(0, 4)", args: "choosing at type 0", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "space", value: "4" },
                { name: "boxes", value: "1" },
                { name: "units", value: "3" },
                { name: "choices", value: "take 0..1" },
              ],
            },
          ],
        },
        {
          title: "Take 1 box: 1 × 3 = 3",
          body:
            "First branch: take the single box. It adds `1 × 3 = 3` units, and the recursive call continues with type 1 and 3 spaces left.\n\nThe parent frame pauses while `best(1, 3)` works.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "active",
                "1,1": "active",
              },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(1, 3)", args: "i=1, space=3", state: "active" },
                { name: "best(0, 4)", args: "take = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside best(1, 3): try all counts",
          body:
            "Type 1 has 2 boxes of 2 units and 3 spaces are free, so `take` can be 0, 1 or 2.\n\nThe search explores each one; we follow the most promising branch first: take both boxes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "active",
                "1,1": "active",
              },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(1, 3)", args: "choosing at type 1", state: "active" },
                { name: "best(0, 4)", args: "take = 1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "space", value: "3" },
                { name: "boxes", value: "2" },
                { name: "units", value: "2" },
                { name: "choices", value: "take 0..2" },
              ],
            },
          ],
        },
        {
          title: "Take 2: 2 × 2 = 4",
          body:
            "Taking both boxes adds `2 × 2 = 4` units and leaves 1 space for the last type.\n\nDeeper call: `best(2, 1)`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "active",
                "2,1": "active",
              },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(2, 1)", args: "i=2, space=1", state: "active" },
                { name: "best(1, 3)", args: "take = 2", state: "waiting" },
                { name: "best(0, 4)", args: "take = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Type 2: only 1 space left",
          body:
            "Type 2 has 3 boxes of 1 unit, but only 1 space remains, so `take` can be 0 or 1.\n\n`min(3, 1) = 1` caps the choice.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "active",
                "2,1": "active",
              },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(2, 1)", args: "choosing at type 2", state: "active" },
                { name: "best(1, 3)", args: "take = 2", state: "waiting" },
                { name: "best(0, 4)", args: "take = 1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "space", value: "1" },
                { name: "boxes", value: "3" },
                { name: "units", value: "1" },
                { name: "choices", value: "take 0..1" },
              ],
            },
          ],
        },
        {
          title: "Take 1: 1 × 1 = 1, then base case",
          body:
            "Take the single box: `1 × 1 = 1`. The next call `best(3, 0)` has no types left, so it returns 0 immediately.\n\n`best(2, 1)` therefore returns `1 + 0 = 1` - taking 0 boxes would give 0, so 1 wins.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
              },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(3, 0)", args: "i=3, space=0 → 0", state: "returning" },
                { name: "best(2, 1)", args: "take = 1", state: "waiting" },
                { name: "best(1, 3)", args: "take = 2", state: "waiting" },
                { name: "best(0, 4)", args: "take = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind one level: 4 + 1 = 5",
          body:
            "Back in `best(1, 3)`, the branch `take = 2` is worth `4 + 1 = 5`. The other choices give `2 + 2 = 4` and `0 + 3 = 3`, so 5 is the best here.\n\nReturn 5 to the root.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "best(1, 3)", args: "take = 2 → 5", state: "returning" },
                { name: "best(0, 4)", args: "take = 1", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "take = 1 gave", value: "2 + 2 = 4", state: "muted" },
                { name: "take = 0 gave", value: "0 + 3 = 3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Root: 3 + 5 = 8",
          body:
            "The first branch of the root is `3 + 5 = 8`.\n\nThe other branch is still open: skip type 0 entirely and call `best(1, 4)`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "5", result: "8" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best(0, 4)", args: "take = 1 → 8", state: "returning" }],
            },
            {
              kind: "vars",
              items: [{ name: "best so far", value: "8", state: "found" }],
            },
          ],
        },
        {
          title: "Other branch is smaller: 6 < 8",
          body:
            "With 4 spaces and no type-0 boxes: 2 boxes × 2 units + 2 boxes × 1 unit = `4 + 2 = 6`.\n\n`max(8, 6) = 8`, so the answer is 8. The search was exact, but it walked a whole tree of calls - the next approach avoids that.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "6", result: "6", verdict: "too-small", verdictText: "6 < 8 · keep 8" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "best(0, 4)", args: "→ 8", state: "done" }],
            },
            { kind: "answer", label: "return", value: "8", sub: "the maximum over every combination" },
          ],
        },
      ],
    },
    {
      id: "sort-greedy",
      name: "Sort + greedy",
      tagline: "Load the boxes with the most units per box first - one pass after sorting.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "sort box_types by units per box, descending",
        "result = 0",
        "for boxes, units in box_types:",
        "    if truck_size > boxes:        # whole type fits",
        "        truck_size -= boxes",
        "        result += boxes * units",
        "    else:                         # truck fills inside this type",
        "        result += truck_size * units",
        "        break",
        "return result",
      ],
      code: `def maximum_units(box_types, truck_size):
    box_types.sort(key=lambda t: t[1], reverse=True)
    result = 0
    for boxes, units in box_types:
        if truck_size > boxes:
            truck_size -= boxes
            result += boxes * units
        else:
            result += truck_size * units
            break
    return result`,
      steps: [
        {
          title: "Most units per box first",
          body:
            "Every box of a type is worth the same `units` - so when space is scarce, spend it on the type with the most units per box.\n\nSort the types by units descending. This example is already in that order, but the sort is what makes the greedy choice safe.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes (sorted)",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: { "0,1": "active", "1,1": "active", "2,1": "active" },
              caption: "column 0 = boxes, column 1 = units per box · already descending here",
            },
            {
              kind: "vars",
              items: [
                { name: "truck_size", value: "4" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Type 0: 4 > 1 → whole type fits",
          body:
            "`truck_size = 4` and this type has 1 box, so the truck holds all of them: `4 > 1`.\n\nThe `if` branch means: load every box of this type and keep going.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes (sorted)",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            {
              kind: "vars",
              items: [
                { name: "truck_size", value: "4" },
                { name: "boxes", value: "1" },
                { name: "units", value: "3" },
                { name: "fits?", value: "yes (4 > 1)" },
              ],
            },
          ],
        },
        {
          title: "Load it: 1 × 3 = 3, truck 3",
          body:
            "Taking all 1 box adds `1 × 3 = 3` units and shrinks the free space by 1: `4 - 1 = 3`.\n\n`result = 3` so far.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes (sorted)",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: { "0,0": "found", "0,1": "found" },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "3", state: "new" },
                { name: "truck_size", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Type 1: 3 > 2 → fits again",
          body:
            "2 boxes of 2 units with 3 spaces free: `3 > 2`, so both boxes fit.\n\nLoad the whole type.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes (sorted)",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "active", "1,1": "active" },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            {
              kind: "vars",
              items: [
                { name: "truck_size", value: "3" },
                { name: "boxes", value: "2" },
                { name: "units", value: "2" },
                { name: "fits?", value: "yes (3 > 2)" },
              ],
            },
          ],
        },
        {
          title: "Load both: 2 × 2 = 4 → 7",
          body:
            "`2 × 2 = 4` more units, and the space drops to `3 - 2 = 1`.\n\n`result = 3 + 4 = 7`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes (sorted)",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
              },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "7", state: "new" },
                { name: "truck_size", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Type 2: 1 > 3? No",
          body:
            "3 boxes of 1 unit but only 1 space: `1 > 3` is false.\n\nThe `else` branch applies - the truck fills up inside this type, so take exactly the remaining `truck_size` boxes and stop.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes (sorted)",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "active",
                "2,1": "active",
              },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            {
              kind: "vars",
              items: [
                { name: "truck_size", value: "1" },
                { name: "boxes", value: "3" },
                { name: "units", value: "1" },
                { name: "fits?", value: "no (1 ≤ 3)" },
              ],
            },
          ],
        },
        {
          title: "Take the last 1 box: 1 × 1 = 1",
          body:
            "Only 1 space remains, so load `truck_size × units = 1 × 1 = 1` unit.\n\n`result = 7 + 1 = 8` and the truck is full.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes (sorted)",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
              },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "8", state: "new" },
                { name: "truck_size", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Break, then return 8",
          body:
            "The `break` leaves the loop - nothing else can fit - and the function returns `result = 8`.\n\nSorting once and filling the truck is `O(n log n)`. The greedy choice is optimal: swapping any loaded box for an unloaded one with fewer units could only lower the total.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "8", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "counting-buckets",
      name: "Counting buckets",
      tagline: "Skip the sort: count boxes per unit value, then sweep values from high to low.",
      time: "O(n + U)",
      space: "O(U)",
      pseudocode: [
        "top = highest units per box",
        "buckets = [0] * (top + 1)",
        "for boxes, units in box_types:",
        "    buckets[units] += boxes",
        "result = 0",
        "for units from top down to 1:",
        "    take = min(buckets[units], truck_size)",
        "    result += take * units",
        "    truck_size -= take",
        "    if truck_size == 0: break",
        "return result",
      ],
      code: `def maximum_units(box_types, truck_size):
    top = max(units for _, units in box_types)
    buckets = [0] * (top + 1)
    for boxes, units in box_types:
        buckets[units] += boxes
    result = 0
    for units in range(top, 0, -1):
        take = min(buckets[units], truck_size)
        result += take * units
        truck_size -= take
        if truck_size == 0:
            break
    return result`,
      steps: [
        {
          title: "Find the highest unit value",
          body:
            "Instead of sorting, we can count: `buckets[u]` will hold how many boxes are worth `u` units each.\n\nFirst find the largest unit value so we know how big the bucket array must be: `top = 3`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: { "0,1": "active", "1,1": "active", "2,1": "active" },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            {
              kind: "vars",
              items: [
                { name: "top", value: "3", state: "new" },
                { name: "truck_size", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Bucket every box by units",
          body:
            "One pass over the types: `buckets[units] += boxes`.\n\n1 box at 3 units, 2 boxes at 2 units, 3 boxes at 1 unit. Index 0 stays empty because units start at 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "boxTypes",
              rows: [
                [1, 3],
                [2, 2],
                [3, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "visited", "1,1": "visited", "2,0": "visited", "2,1": "visited" },
              caption: "column 0 = boxes, column 1 = units per box",
            },
            {
              kind: "hash",
              label: "buckets · units → boxes",
              entries: [
                { key: "3", value: "1 box", state: "new" },
                { key: "2", value: "2 boxes", state: "new" },
                { key: "1", value: "3 boxes", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Scan units from 3 down to 1",
          body:
            "The outer loop walks unit values from high to low - the same best-first order as the sorted greedy, without sorting.\n\nStart at `units = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "buckets · units → boxes",
              entries: [
                { key: "3", value: "1 box", state: "active" },
                { key: "2", value: "2 boxes", state: "muted" },
                { key: "1", value: "3 boxes", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "units", value: "3" },
                { name: "truck_size", value: "4" },
                { name: "result", value: "0" },
              ],
            },
          ],
        },
        {
          title: "units = 3: take min(1, 4) = 1",
          body:
            "There is 1 box worth 3 units and room for 4 boxes: `take = min(1, 4) = 1`.\n\nTake as many as possible of this value.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "buckets · units → boxes",
              entries: [
                { key: "3", value: "1 box", state: "active" },
                { key: "2", value: "2 boxes", state: "muted" },
                { key: "1", value: "3 boxes", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "buckets[3]", value: "1" },
                { name: "truck_size", value: "4" },
                { name: "take", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "1 × 3 = 3 → result 3, truck 3",
          body:
            "Add `take × units = 1 × 3 = 3` units and free the space: `4 - 1 = 3`.\n\nNo break yet - the truck is not full.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "buckets · units → boxes",
              entries: [
                { key: "3", value: "1 box", state: "found" },
                { key: "2", value: "2 boxes", state: "muted" },
                { key: "1", value: "3 boxes", state: "muted" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "3", state: "new" },
                { name: "truck_size", value: "3" },
              ],
            },
          ],
        },
        {
          title: "units = 2: take min(2, 3) = 2",
          body:
            "Next bucket down: 2 boxes worth 2 units, 3 spaces free → `take = min(2, 3) = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "buckets · units → boxes",
              entries: [
                { key: "3", value: "1 box", state: "found" },
                { key: "2", value: "2 boxes", state: "active" },
                { key: "1", value: "3 boxes", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "buckets[2]", value: "2" },
                { name: "truck_size", value: "3" },
                { name: "take", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2 × 2 = 4 → result 7, truck 1",
          body:
            "`2 × 2 = 4` more units, and the space drops to `3 - 2 = 1`.\n\n`result = 3 + 4 = 7`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "buckets · units → boxes",
              entries: [
                { key: "3", value: "1 box", state: "found" },
                { key: "2", value: "2 boxes", state: "found" },
                { key: "1", value: "3 boxes", state: "muted" },
              ],
            },
            { kind: "calc", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "7", state: "new" },
                { name: "truck_size", value: "1" },
              ],
            },
          ],
        },
        {
          title: "units = 1: take min(3, 1) = 1",
          body:
            "Last bucket: 3 boxes worth 1 unit, but only 1 space → `take = min(3, 1) = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "buckets · units → boxes",
              entries: [
                { key: "3", value: "1 box", state: "found" },
                { key: "2", value: "2 boxes", state: "found" },
                { key: "1", value: "3 boxes", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "buckets[1]", value: "3" },
                { name: "truck_size", value: "1" },
                { name: "take", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "1 × 1 = 1 → result 8, truck full",
          body:
            "`1 × 1 = 1` unit. `result = 7 + 1 = 8` and `truck_size = 0` - the truck is full.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "buckets · units → boxes",
              entries: [
                { key: "3", value: "1 box", state: "found" },
                { key: "2", value: "2 boxes", state: "found" },
                { key: "1", value: "3 boxes", state: "found" },
              ],
            },
            { kind: "calc", left: "1", op: "×", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "8", state: "found" },
                { name: "truck_size", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 8",
          body:
            "`truck_size == 0` stops the scan, and the answer is 8.\n\nNo sort and no per-box loop: `O(n + U)` time, where U is the largest unit value, and `O(U)` extra space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "8", sub: "O(n + U) time · O(U) space" },
          ],
        },
      ],
    },
  ],
};
