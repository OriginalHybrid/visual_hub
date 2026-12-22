import type { Lesson } from "../../lib/types";

export const numberOfRectanglesThatCanFormTheLargestSquare: Lesson = {
  question: 1725,
  statement:
    "Given `rectangles`, where `rectangles[i] = [li, wi]`, rectangle i can be cut into a square with side `min(li, wi)`. Return how many rectangles can form a square with the largest possible side.",
  example: {
    input: "rectangles = [[5,8],[3,9],[5,12],[16,5]]",
    output: "3",
    explanation:
      "The square sides are 5, 3, 5 and 5. The largest is 5, and three rectangles can form it.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "two-passes",
      name: "Two passes",
      tagline: "Compute every square side, take the maximum, then count how many match it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "sides = [min(l, w) for each rectangle]",
        "max_len = max(sides)",
        "count = 0",
        "for side in sides:",
        "    if side == max_len:",
        "        count += 1",
        "return count",
      ],
      code: `def count_good_rectangles(rectangles):
    sides = [min(l, w) for l, w in rectangles]
    max_len = max(sides)
    count = 0
    for side in sides:
        if side == max_len:
            count += 1
    return count`,
      steps: [
        {
          title: "Square side = shorter edge",
          body:
            "A square cut from a rectangle is limited by the shorter edge, so `[5, 8]` can hold a square of side `min(5, 8) = 5`.\n\nThe first pass does exactly this for every rectangle and stores the results in `sides`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [5, 8],
                [3, 9],
                [5, 12],
                [16, 5],
              ],
              states: { "0,0": "active", "0,1": "compare" },
              caption: "each row is [length, width]",
            },
            { kind: "vars", items: [{ name: "min(5, 8)", value: "5" }] },
          ],
        },
        {
          title: "All sides: 5, 3, 5, 5",
          body:
            "Continuing down the list: `min(3, 9) = 3`, `min(5, 12) = 5` and `min(16, 5) = 5`.\n\nSo `sides = [5, 3, 5, 5]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [5, 8],
                [3, 9],
                [5, 12],
                [16, 5],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "3,0": "visited",
                "3,1": "visited",
              },
            },
            { kind: "array", label: "sides", values: [5, 3, 5, 5] },
          ],
        },
        {
          title: "Largest side is 5",
          body:
            "`max(sides) = 5`. Only rectangles whose side equals 5 can form the largest square - the rectangle with side 3 is too short.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sides",
              values: [5, 3, 5, 5],
              states: { 0: "active", 1: "muted", 2: "active", 3: "active" },
            },
            { kind: "vars", items: [{ name: "max_len", value: "5", state: "found" }] },
          ],
        },
        {
          title: "5 == 5 → count = 1",
          body:
            "The second pass starts with `count = 0` and compares every side with `max_len`. The first one is `5 == 5` → true, so `count` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sides",
              values: [5, 3, 5, 5],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "5 == 5", value: "true" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Skip 3, tally two more",
          body:
            "`3 == 5` is false, so nothing happens for that one. The remaining sides are both 5: `count = 1 + 1 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sides",
              values: [5, 3, 5, 5],
              states: { 0: "found", 1: "out", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "3 == 5", value: "false" },
                { name: "count", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Three rectangles can form the largest square, so the answer is 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "three rectangles with side 5",
            },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass",
      tagline: "Keep the largest side and how often it occurred while walking the list once.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "max_len = count = 0",
        "for l, w in rectangles:",
        "    side = min(l, w)",
        "    if side > max_len:",
        "        max_len, count = side, 1",
        "    elif side == max_len:",
        "        count += 1",
        "return count",
      ],
      code: `def count_good_rectangles(rectangles):
    max_len = count = 0
    for l, w in rectangles:
        side = min(l, w)
        if side > max_len:
            max_len, count = side, 1
        elif side == max_len:
            count += 1
    return count`,
      steps: [
        {
          title: "Track max and count live",
          body:
            "One pass instead of two: keep `max_len` and `count` while walking the rectangles once. Both start at 0.\n\nFor each rectangle: compute its side, then compare it with the current maximum.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [5, 8],
                [3, 9],
                [5, 12],
                [16, 5],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "max_len", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "[5,8] → side = 5",
          body:
            "`min(5, 8) = 5`. Compute the side first - the comparison comes next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [5, 8],
                [3, 9],
                [5, 12],
                [16, 5],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "array",
              label: "sides",
              values: ["5", "?", "?", "?"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "side", value: "5" },
                { name: "max_len", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "5 > 0 → new record",
          body:
            "`5 > max_len (0)`, so this rectangle sets a new record: `max_len = 5` and `count = 1`. The count restarts because the old records are now too small.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [5, 8],
                [3, 9],
                [5, 12],
                [16, 5],
              ],
              states: { "0,0": "found", "0,1": "found" },
            },
            {
              kind: "array",
              label: "sides",
              values: ["5", "?", "?", "?"],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "max_len", value: "5", state: "found" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "[3,9] → side 3 is skipped",
          body:
            "`min(3, 9) = 3`. It is not greater than 5, and it is not equal to 5 either, so neither branch runs - nothing changes.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [5, 8],
                [3, 9],
                [5, 12],
                [16, 5],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
            {
              kind: "array",
              label: "sides",
              values: ["5", "3", "?", "?"],
              states: { 0: "visited", 1: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "side", value: "3" },
                { name: "max_len", value: "5" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "[5,12] → side 5 ties",
          body:
            "`min(5, 12) = 5`. Not greater than `max_len`, but equal to it - so the `elif` branch runs and `count` becomes 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [5, 8],
                [3, 9],
                [5, 12],
                [16, 5],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "found",
                "2,1": "found",
              },
            },
            {
              kind: "array",
              label: "sides",
              values: ["5", "3", "5", "?"],
              states: { 0: "visited", 1: "out", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "max_len", value: "5" },
                { name: "count", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "[16,5] → another tie",
          body:
            "`min(16, 5) = 5`, equal again: `count = 3`.\n\nThe loop is done - the answer is the final count.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "rectangles",
              rows: [
                [5, 8],
                [3, 9],
                [5, 12],
                [16, 5],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "visited",
                "2,1": "visited",
                "3,0": "found",
                "3,1": "found",
              },
            },
            {
              kind: "array",
              label: "sides",
              values: [5, 3, 5, 5],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "max_len", value: "5" },
                { name: "count", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The final count is the number of rectangles that form the largest square: 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "3",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
