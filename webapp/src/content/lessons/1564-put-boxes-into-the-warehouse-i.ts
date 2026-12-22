import type { Lesson } from "../../lib/types";

export const putBoxesIntoTheWarehouseI: Lesson = {
  question: 1564,
  statement:
    "You are given the heights of unit-width `boxes` and of `n` rooms in a `warehouse`, where room 0 is at the entrance. Boxes may be pushed in any order, but only from the left: a box stops before the first room shorter than itself and blocks every box behind it. Return the maximum number of boxes that can be stored.",
  example: {
    input: "boxes = [4,3,4,1], warehouse = [5,3,3,4,1]",
    output: "3",
    explanation:
      "Push the height-1 box into room 4, the height-3 box into room 3, and one height-4 box into room 0. The fourth box has nowhere left to go.",
  },
  tags: ["Array", "Greedy", "Sorting"],
  approaches: [
    {
      id: "push-simulation",
      name: "Push simulation",
      tagline:
        "Literally push the boxes in, smallest first: each one slides right until a wall or a box blocks it.",
      time: "O(m·n)",
      space: "O(n)",
      pseudocode: [
        "rooms = empty occupancy for n rooms",
        "count = 0",
        "for h in sorted(boxes):            # smallest box first",
        "    pos = 0",
        "    while pos < n and rooms[pos] is empty and warehouse[pos] >= h:",
        "        pos += 1",
        "    if pos > 0:",
        "        rooms[pos - 1] = h",
        "        count += 1",
        "return count",
      ],
      code: `def max_boxes(boxes, warehouse):
    n = len(warehouse)
    rooms = [0] * n                  # 0 = empty
    count = 0
    for h in sorted(boxes):          # smallest box first
        pos = 0
        while pos < n and rooms[pos] == 0 and warehouse[pos] >= h:
            pos += 1
        if pos > 0:
            rooms[pos - 1] = h
            count += 1
    return count`,
      steps: [
        {
          title: "Smallest box first",
          body:
            "We choose the push order. Push the smallest box first: it fits under the most rooms, so it can travel all the way to the far end. Bigger boxes come later and settle in the rooms closer to the entrance.\n\nNothing is stored yet - `count = 0` and every room is empty.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "warehouse (room heights)",
              values: [5, 3, 3, 4, 1],
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "active" },
              pointers: [{ name: "h", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Box 1 slides to room 4",
          body:
            "The while loop moves `pos` right while the next room is empty and at least as tall as the box. Every room is ≥ 1 and empty, so `pos` runs off the end: `pos = 5`.\n\nThe box stops in the last room it entered - room 4.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "warehouse (room heights)",
              values: [5, 3, 3, 4, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "lands", index: 4 }],
              caption: "pos reached 5, so the box stops in room 4",
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "active" },
              pointers: [{ name: "h", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "1" },
                { name: "pos", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Room 4 is filled",
          body:
            "`rooms[4] = 1` and `count` becomes 1. Room 4 now shows as occupied - every later box will be stopped before it.\n\nThe smallest box went deepest, exactly as planned: order is the only thing we control.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "warehouse (room heights)",
              values: [5, 3, 3, 4, 1],
              states: { 4: "found" },
              caption: "room 4 holds the height-1 box",
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "h", index: 1 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Box 3 stops before room 4",
          body:
            "Next box is 3. Rooms 0-3 are all at least 3 tall, so it passes them, but room 4 is occupied. `pos` stops at 4, one past the last room the box could enter.\n\nSo the box lands in room 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "warehouse (room heights)",
              values: [5, 3, 3, 4, 1],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "found" },
              pointers: [{ name: "lands", index: 3 }],
              caption: "room 4 is occupied and blocks the way",
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "h", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "3" },
                { name: "pos", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Place 3 in room 3",
          body: "Room 3 takes the box and `count` becomes 2. Two rooms are occupied now: 3 and 4.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "warehouse (room heights)",
              values: [5, 3, 3, 4, 1],
              states: { 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "h", index: 2 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Box 4: room 1 is too short",
          body:
            "Box 4 enters room 0 (height 5 ≥ 4) but room 1 is only 3 tall. `pos` stops at 1, so the box lands in room 0.\n\nThis is the first box that cannot reach the far end - a shorter room in the middle is a hard wall.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "warehouse (room heights)",
              values: [5, 3, 3, 4, 1],
              states: { 0: "active", 1: "compare", 3: "found", 4: "found" },
              pointers: [{ name: "lands", index: 0 }],
            },
            {
              kind: "calc",
              label: "box vs room 1",
              left: "4",
              op: ">",
              right: "3",
              result: "true",
              verdict: "too-big",
              verdictText: "box 4 cannot pass room 1",
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "4" },
                { name: "pos", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Place 4 in room 0",
          body: "Room 0 is 5 tall, so it takes the box: `count = 3`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "warehouse (room heights)",
              values: [5, 3, 3, 4, 1],
              states: { 0: "found", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "h", index: 3 }],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "The last box is blocked",
          body:
            "The last box is 4. Room 0 is occupied, so `pos` stays 0 and the `if pos > 0` test fails - nothing is placed.\n\nEvery remaining box is at least this tall, so none of them could get in either. The answer is final.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "warehouse (room heights)",
              values: [5, 3, 3, 4, 1],
              states: { 0: "found", 3: "found", 4: "found" },
              caption: "the entrance room is blocked",
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 3: "out" },
              pointers: [{ name: "h", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0" },
                { name: "placed", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Answer: 3 boxes",
          body:
            "Three boxes fit: heights 1, 3 and 4. Each box scans the rooms once, so the cost is O(m·n) for m boxes and n rooms - correct, but slow when both are large.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "warehouse",
              values: [5, 3, 3, 4, 1],
              states: { 0: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "boxes of height 1, 3 and 4 placed",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-min-fill",
      name: "Prefix minimum + fill from the right",
      tagline:
        "Cap every room by the lowest room before it, then match the smallest boxes to the tightest rooms first.",
      time: "O(m log m + n)",
      space: "O(1)",
      pseudocode: [
        "for i in 1 .. n-1:",
        "    warehouse[i] = min(warehouse[i], warehouse[i-1])",
        "boxes.sort()",
        "count = 0",
        "for room in reversed(warehouse):      # tightest room first",
        "    if count < len(boxes) and boxes[count] <= room:",
        "        count += 1",
        "return count",
      ],
      code: `def max_boxes(boxes, warehouse):
    for i in range(1, len(warehouse)):
        warehouse[i] = min(warehouse[i], warehouse[i - 1])
    boxes.sort()
    count = 0
    for room in reversed(warehouse):
        if count < len(boxes) and boxes[count] <= room:
            count += 1
    return count`,
      steps: [
        {
          title: "A room is only as usable as its path",
          body:
            "A box must pass every room before the one it parks in, so room i can never hold more than `min(warehouse[0..i])`. Room 3 is 4 tall, but a box taller than the 3-tall room 1 can never reach it.\n\nThe prefix pass rewrites each room with that true capacity.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "room heights",
              values: [5, 3, 3, 4, 1],
              states: { 1: "active", 3: "compare" },
              caption: "room 3 (height 4) sits behind room 1 (height 3)",
            },
            {
              kind: "calc",
              label: "capacity of room 3",
              left: "4",
              op: "min",
              right: "3",
              result: "3",
            },
          ],
        },
        {
          title: "Capped warehouse, sorted boxes",
          body:
            "After the pass the capacities only shrink from left to right: [5, 3, 3, 3, 1]. Sort the boxes ascending too, and start the scan at the rightmost (tightest) room with the smallest box.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "warehouse (capped)",
              values: [5, 3, 3, 3, 1],
              states: { 3: "active" },
              pointers: [{ name: "room", index: 4 }],
              caption: "room 3 dropped from 4 to 3",
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              pointers: [{ name: "b", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Room 4 (cap 1) vs box 1",
          body:
            "Start with the tightest room - room 4, capacity 1 - and the smallest box, 1. The test is `count < 4 and 1 <= 1`: both parts hold.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "warehouse (capped)",
              values: [5, 3, 3, 3, 1],
              states: { 4: "active" },
              pointers: [{ name: "room", index: 4 }],
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "active" },
              pointers: [{ name: "b", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "1",
              result: "true",
              verdict: "match",
              verdictText: "fits room 4",
            },
          ],
        },
        {
          title: "Place box 1 in room 4",
          body: "`count` becomes 1 and `b` moves to the next box. Room 4 is used up.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "warehouse (capped)",
              values: [5, 3, 3, 3, 1],
              states: { 4: "found" },
              pointers: [{ name: "room", index: 4 }],
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "found" },
              pointers: [{ name: "b", index: 1 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Room 3 (cap 3) vs box 3",
          body: "One room left, and the next box is 3. The test `3 <= 3` holds - the room can take it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "warehouse (capped)",
              values: [5, 3, 3, 3, 1],
              states: { 3: "active", 4: "found" },
              pointers: [{ name: "room", index: 3 }],
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "b", index: 1 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "3",
              result: "true",
              verdict: "match",
              verdictText: "fits room 3",
            },
          ],
        },
        {
          title: "Place box 3 in room 3",
          body: "`count` becomes 2. Two boxes are matched.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "warehouse (capped)",
              values: [5, 3, 3, 3, 1],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "room", index: 3 }],
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "b", index: 2 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Room 2 (cap 3): 4 ≤ 3 is false",
          body:
            "The next box is 4 but room 2's capacity is only 3. The test fails, so the room is skipped: the box stays in hand and we move one room left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "warehouse (capped)",
              values: [5, 3, 3, 3, 1],
              states: { 2: "out", 3: "found", 4: "found" },
              pointers: [{ name: "room", index: 2 }],
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "b", index: 2 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "3",
              result: "false",
              verdict: "too-big",
              verdictText: "box 4 does not fit",
            },
          ],
        },
        {
          title: "Room 1 (cap 3): still false",
          body:
            "The same comparison one room left: `4 <= 3` fails again. Room 1 is skipped as well, and the box is still waiting.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "warehouse (capped)",
              values: [5, 3, 3, 3, 1],
              states: { 1: "out", 2: "out", 3: "found", 4: "found" },
              pointers: [{ name: "room", index: 1 }],
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "b", index: 2 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "3",
              result: "false",
              verdict: "too-big",
              verdictText: "box 4 does not fit",
            },
          ],
        },
        {
          title: "Room 0 (cap 5) vs box 4",
          body:
            "Room 0 is the roomiest at 5: `4 <= 5` holds at last. Rooms 2 and 1 both rejected this box - now it finally fits.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "warehouse (capped)",
              values: [5, 3, 3, 3, 1],
              states: { 0: "active", 1: "out", 2: "out", 3: "found", 4: "found" },
              pointers: [{ name: "room", index: 0 }],
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "b", index: 2 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "5",
              result: "true",
              verdict: "match",
              verdictText: "fits room 0",
            },
          ],
        },
        {
          title: "Place box 4 in room 0",
          body: "`count` becomes 3 and `b` moves past the last placed box.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "warehouse (capped)",
              values: [5, 3, 3, 3, 1],
              states: { 0: "found", 1: "out", 2: "out", 3: "found", 4: "found" },
              pointers: [{ name: "room", index: 0 }],
            },
            {
              kind: "array",
              label: "boxes (sorted)",
              values: [1, 3, 4, 4],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "b", index: 3 }],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every room has been scanned. Three boxes were matched - the fourth box has no room left. Sorting dominates the cost: O(m log m + n) time and O(1) extra space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "boxes",
              values: [1, 3, 4, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
              caption: "three boxes matched, one left over",
            },
            { kind: "answer", label: "return", value: "3", sub: "count after the right-to-left scan" },
          ],
        },
      ],
    },
    {
      id: "sort-desc-fill",
      name: "Sort descending, fill left to right",
      tagline:
        "Place the biggest box in the first room it fits. The descending order guarantees the next room is reachable too.",
      time: "O(m log m + n)",
      space: "O(1)",
      pseudocode: [
        "boxes.sort(reverse=True)          # biggest box first",
        "count = 0                        # rooms filled from the left",
        "for h in boxes:",
        "    if count < n and h <= warehouse[count]:",
        "        count += 1",
        "return count",
      ],
      code: `def max_boxes(boxes, warehouse):
    boxes.sort(reverse=True)
    count = 0
    for h in boxes:
        if count < len(warehouse) and h <= warehouse[count]:
            count += 1
    return count`,
      steps: [
        {
          title: "Biggest box first",
          body:
            "No prefix pass needed here. Sort the boxes descending and treat `count` as the next room to fill: the box we are holding would sit exactly in room `count`.\n\nA box placed in room k is shorter than every box already in rooms 0..k-1, so it automatically fits under all of them - the order does the bookkeeping.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "warehouse",
              values: [5, 3, 3, 4, 1],
              pointers: [{ name: "room", index: 0 }],
            },
            {
              kind: "array",
              label: "boxes (descending)",
              values: [4, 4, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "h", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Box 4 vs room 0: 4 ≤ 5",
          body: "The biggest box is 4 and room 0 is 5 tall. The condition `4 <= 5` is true, so this box can be placed here.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "warehouse",
              values: [5, 3, 3, 4, 1],
              states: { 0: "active" },
              pointers: [{ name: "room", index: 0 }],
            },
            {
              kind: "array",
              label: "boxes (descending)",
              values: [4, 4, 3, 1],
              states: { 0: "active" },
              pointers: [{ name: "h", index: 0 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "5",
              result: "true",
              verdict: "match",
              verdictText: "fits room 0",
            },
          ],
        },
        {
          title: "Place box 4 in room 0",
          body: "`count` becomes 1, so the next box is compared with room 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "warehouse",
              values: [5, 3, 3, 4, 1],
              states: { 0: "found" },
              pointers: [{ name: "room", index: 1 }],
            },
            {
              kind: "array",
              label: "boxes (descending)",
              values: [4, 4, 3, 1],
              states: { 0: "found" },
              pointers: [{ name: "h", index: 1 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Room 1 (3) rejects box 4",
          body:
            "Room 1 is only 3 tall: `4 <= 3` is false. This box can never pass room 1 to reach anything deeper, so it is dropped and the next box takes its place.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "warehouse",
              values: [5, 3, 3, 4, 1],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "room", index: 1 }],
            },
            {
              kind: "array",
              label: "boxes (descending)",
              values: [4, 4, 3, 1],
              states: { 0: "found", 1: "out" },
              pointers: [{ name: "h", index: 2 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "3",
              result: "false",
              verdict: "too-big",
              verdictText: "box 4 is dropped",
            },
          ],
        },
        {
          title: "Box 3 vs room 1: 3 ≤ 3",
          body: "The next box is 3 - exactly the height of room 1. The condition is true.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "warehouse",
              values: [5, 3, 3, 4, 1],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "room", index: 1 }],
            },
            {
              kind: "array",
              label: "boxes (descending)",
              values: [4, 4, 3, 1],
              states: { 0: "found", 1: "out", 2: "active" },
              pointers: [{ name: "h", index: 2 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "3",
              result: "true",
              verdict: "match",
              verdictText: "fits room 1",
            },
          ],
        },
        {
          title: "Place box 3 in room 1",
          body: "`count` becomes 2; room 2 is next in line.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "warehouse",
              values: [5, 3, 3, 4, 1],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "room", index: 2 }],
            },
            {
              kind: "array",
              label: "boxes (descending)",
              values: [4, 4, 3, 1],
              states: { 0: "found", 1: "out", 2: "found" },
              pointers: [{ name: "h", index: 3 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Box 1 vs room 2: 1 ≤ 3",
          body: "The last box is 1 and room 2 is 3 tall. True - it fits.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "warehouse",
              values: [5, 3, 3, 4, 1],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "room", index: 2 }],
            },
            {
              kind: "array",
              label: "boxes (descending)",
              values: [4, 4, 3, 1],
              states: { 0: "found", 1: "out", 2: "found", 3: "active" },
              pointers: [{ name: "h", index: 3 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "3",
              result: "true",
              verdict: "match",
              verdictText: "fits room 2",
            },
          ],
        },
        {
          title: "Place box 1 in room 2",
          body: "`count` becomes 3. No boxes remain.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "warehouse",
              values: [5, 3, 3, 4, 1],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "room", index: 3 }],
            },
            {
              kind: "array",
              label: "boxes (descending)",
              values: [4, 4, 3, 1],
              states: { 0: "found", 1: "out", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "All boxes are consumed. Three were placed - the dropped box 4 was the only casualty. Sorting dominates: O(m log m + n) time, O(1) extra space, and one pass fewer than the prefix approach.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "warehouse",
              values: [5, 3, 3, 4, 1],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "rooms 0, 1 and 2 filled",
            },
          ],
        },
      ],
    },
  ],
};
