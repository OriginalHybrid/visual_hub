import type { Lesson } from "../../lib/types";

export const putBoxesIntoTheWarehouseII: Lesson = {
  question: 1580,
  statement:
    "You are given two arrays of positive integers, `boxes` and `warehouse`: the heights of unit-width boxes and of the `n` rooms in a warehouse. Boxes may be pushed in from either side (left or right), at most one per room, and a box is stopped by any room shorter than itself. Return the maximum number of boxes you can store.",
  example: {
    input: "boxes = [1,2,2,3,4], warehouse = [3,4,1,2]",
    output: "4",
    explanation: "All four rooms can hold a box; the height-4 box is stopped at both entrances.",
  },
  tags: ["Array", "Greedy", "Sorting"],
  approaches: [
    {
      id: "capacity-profile",
      name: "Capacity profile + sort",
      tagline: "Work out the tallest box each room can receive from either side, then match sorted boxes to sorted rooms.",
      time: "O(n log n + m log m)",
      space: "O(n + m)",
      pseudocode: [
        "left[i]  = min(warehouse[0..i])      # running min from the left",
        "right[i] = min(warehouse[i..n-1])    # running min from the right",
        "cap[i]   = max(left[i], right[i])    # best entrance for each room",
        "sort cap and boxes ascending",
        "j = 0                               # boxes matched so far",
        "for c in cap:",
        "    if j < len(boxes) and boxes[j] <= c:",
        "        j += 1",
        "return j",
      ],
      code: `def max_boxes(boxes, warehouse):
    n = len(warehouse)
    left, right = [0] * n, [0] * n
    low = float("inf")
    for i in range(n):
        low = min(low, warehouse[i])
        left[i] = low
    low = float("inf")
    for i in range(n - 1, -1, -1):
        low = min(low, warehouse[i])
        right[i] = low
    caps = sorted(max(left[i], right[i]) for i in range(n))
    boxes = sorted(boxes)
    j = 0
    for c in caps:
        if j < len(boxes) and boxes[j] <= c:
            j += 1
    return j`,
      steps: [
        {
          title: "Left reach: running minimum",
          body:
            "A box entering from the left must pass every room in front of it, so the tallest box that can reach room `i` from the left is `min(warehouse[0..i])`.\n\nStart the running minimum at infinity. Room 0 is height 3, so `left[0] = min(∞, 3) = 3`.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "left reach",
              values: [3, "?", "?", "?"],
              states: { 0: "found" },
              caption: "tallest box that can reach each room from the left",
            },
            { kind: "calc", left: "∞", op: "min", right: "3", result: "3" },
          ],
        },
        {
          title: "Room 1: still 3",
          body:
            "Room 1 is height 4. The box still has to pass room 0, so the limit becomes `min(3, 4) = 3` - a taller room behind a short one changes nothing.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "left reach",
              values: [3, 3, "?", "?"],
              states: { 0: "muted", 1: "found" },
            },
            { kind: "calc", left: "3", op: "min", right: "4", result: "3" },
          ],
        },
        {
          title: "Room 2 drops the ceiling",
          body:
            "Room 2 is only height 1. Now `min(3, 1) = 1`: no box taller than 1 can reach room 2 from the left, no matter how tall the rooms after it are.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "left reach",
              values: [3, 3, 1, "?"],
              states: { 0: "muted", 1: "muted", 2: "found" },
            },
            { kind: "calc", left: "3", op: "min", right: "1", result: "1" },
          ],
        },
        {
          title: "Room 3: left reach done",
          body:
            "`min(1, 2) = 1`, so the left reach array is `[3, 3, 1, 1]`. Room 3 is tall, but the height-1 room in front of it caps everything after it.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "left reach",
              values: [3, 3, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", left: "1", op: "min", right: "2", result: "1" },
          ],
        },
        {
          title: "Mirror the scan from the right",
          body:
            "The same idea from the other entrance: `right[i]` is the minimum of `warehouse[i..n-1]`. Room 3 on its own gives 2; then room 2 is height 1, so `min(2, 1) = 1`.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 2: "active", 3: "visited" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "right reach",
              values: ["?", "?", 1, 2],
              states: { 2: "found", 3: "muted" },
            },
            { kind: "calc", left: "2", op: "min", right: "1", result: "1" },
          ],
        },
        {
          title: "Right reach: [1, 1, 1, 2]",
          body:
            "Continuing inward, rooms 1 and 0 are both taller than the running minimum of 1: `min(1, 4) = 1` and `min(1, 3) = 1`. From here on the right entrance is limited by room 2.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 0, tone: "mint" }],
            },
            {
              kind: "array",
              label: "right reach",
              values: [1, 1, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", left: "1", op: "min", right: "4", result: "1" },
          ],
        },
        {
          title: "Best entrance for each room",
          body:
            "A box may come from either side, so room `i` can accept any box up to `max(left[i], right[i])`. Room 3 is the interesting one: only 1 from the left, but 2 from the right, so it offers 2.\n\nThe capacity profile is `[3, 3, 1, 2]`.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "capacity profile",
              rows: [
                ["room", 0, 1, 2, 3],
                ["left", 3, 3, 1, 1],
                ["right", 1, 1, 1, 2],
                ["cap", 3, 3, 1, 2],
              ],
              states: {
                "2,3": "compare",
                "3,0": "found",
                "3,1": "found",
                "3,2": "found",
                "3,3": "found",
              },
              caption: "cap = max(left, right) for every room",
            },
          ],
        },
        {
          title: "Sort capacities and boxes",
          body:
            "Now it is a plain matching problem: sorted capacities `[1, 2, 3, 3]` against sorted boxes `[1, 2, 2, 3, 4]`.\n\nThe smallest box should take the smallest room that can hold it - that keeps the big rooms free for the big boxes.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "cap sorted",
              values: [1, 2, 3, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "array",
              label: "boxes sorted",
              values: [1, 2, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "muted" },
            },
          ],
        },
        {
          title: "Match 1 into 1",
          body:
            "Walk both lists with one pointer each: capacity 1 is at least box 1, so the box is stored and both pointers advance.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "cap sorted",
              values: [1, 2, 3, 3],
              states: { 0: "compare" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "array",
              label: "boxes sorted",
              values: [1, 2, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "≥", right: "1", result: "True", verdict: "match", verdictText: "store the box" },
          ],
        },
        {
          title: "Keep matching while it fits",
          body:
            "2 fits 2, 2 fits 3 and 3 fits 3 - three more boxes stored, so `j` reaches 4.\n\nEach match consumes exactly one room and one box, which is why the walk after sorting is linear.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "cap sorted",
              values: [1, 2, 3, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "boxes sorted",
              values: [1, 2, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "j", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Box 4 has no room left",
          body:
            "Every capacity is used, so the height-4 box cannot be placed. `j = 4` boxes stored - that is the answer.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "boxes sorted",
              values: [1, 2, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "return", value: "4", sub: "four boxes into four rooms" },
          ],
        },
      ],
    },
    {
      id: "largest-box-first",
      name: "Largest box first, two ends",
      tagline: "Sort boxes descending and decide each box at the two entrances - no extra arrays needed.",
      time: "O(n log n + m log m)",
      space: "O(1)",
      pseudocode: [
        "sort boxes descending",
        "left, right = 0, n - 1",
        "for h in boxes:",
        "    if h <= warehouse[left]: left += 1",
        "    elif h <= warehouse[right]: right -= 1",
        "    if left > right: break",
        "return left + (n - 1 - right)",
      ],
      code: `def max_boxes(boxes, warehouse):
    boxes.sort(reverse=True)
    left, right = 0, len(warehouse) - 1
    for h in boxes:
        if h <= warehouse[left]:
            left += 1
        elif h <= warehouse[right]:
            right -= 1
        if left > right:
            break
    return left + (len(warehouse) - 1 - right)`,
      steps: [
        {
          title: "Sort boxes, biggest first",
          body:
            "Place the hardest boxes first: sort descending to get `[4, 3, 2, 2, 1]`. A big box needs a big opening, so it should get first pick.\n\nWe will keep one pointer at each entrance and consume rooms from the outside in.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "boxes sorted descending",
              values: [4, 3, 2, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "next box", index: 0 }],
            },
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
            },
          ],
        },
        {
          title: "Box 4 vs the left end",
          body:
            "A box can enter only if the first room is at least as tall as itself. Room 0 is height 3, and `3 ≥ 4` is false - the box is stopped before room 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 0: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "boxes sorted descending",
              values: [4, 3, 2, 2, 1],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "4",
              result: "False",
              verdict: "too-big",
              verdictText: "room 0 is shorter than the box",
            },
          ],
        },
        {
          title: "Box 4 vs the right end",
          body:
            "Try the other side: room 3 is height 2, and `2 ≥ 4` is false as well. Neither entrance can take the tallest box, so it stays outside for good.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "boxes sorted descending",
              values: [4, 3, 2, 2, 1],
              states: { 0: "out" },
            },
            {
              kind: "calc",
              left: "2",
              op: "≥",
              right: "4",
              result: "False",
              verdict: "too-big",
              verdictText: "neither end can take 4",
            },
          ],
        },
        {
          title: "Box 3 fits the left",
          body:
            "Next box is 3. Room 0 is height 3 and `3 ≥ 3` is true, so store the box there and advance `left` to 1.\n\nAny later box that passes room 0 knows it is at most 3, because room 0 already accepted a box of height 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 0: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "boxes sorted descending",
              values: [4, 3, 2, 2, 1],
              states: { 0: "out", 1: "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "store at room 0",
            },
          ],
        },
        {
          title: "Box 2 fits room 1",
          body:
            "Room 1 is height 4: `4 ≥ 2`, so the box is stored and `left` moves on to 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "boxes sorted descending",
              values: [4, 3, 2, 2, 1],
              states: { 0: "out", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              left: "4",
              op: "≥",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "store at room 1",
            },
          ],
        },
        {
          title: "Box 2: the left is blocked",
          body:
            "Room 2 is only height 1, and `1 ≥ 2` is false. The left path is closed for this box - but the right end is still free.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "boxes sorted descending",
              values: [4, 3, 2, 2, 1],
              states: { 0: "out", 1: "found", 2: "found", 3: "active" },
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "room 2 is too short",
            },
          ],
        },
        {
          title: "Box 2 fits from the right",
          body:
            "Room 3 is height 2 and `2 ≥ 2` is true. Store the box there and move `right` to 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 0: "found", 1: "found", 3: "found" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "boxes sorted descending",
              values: [4, 3, 2, 2, 1],
              states: { 0: "out", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "≥",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "store at room 3",
            },
          ],
        },
        {
          title: "Box 1 fills the last room",
          body:
            "Room 2 is height 1 and `1 ≥ 1` is true, so the box goes in and `left` becomes 3. Now `left > right`: every room is occupied, so the loop stops.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "bars",
              label: "warehouse",
              values: [3, 4, 1, 2],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "boxes sorted descending",
              values: [4, 3, 2, 2, 1],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "store at room 2 - warehouse full",
            },
          ],
        },
        {
          title: "Count the stored boxes",
          body:
            "Rooms filled from the left: `left = 3`. Rooms filled from the right: `n - 1 - right = 3 - 2 = 1`. Total `3 + 1 = 4`.\n\nSorting dominates the runtime; the scan itself is linear and uses constant extra space.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "boxes stored",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "match",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n log n + m log m) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
