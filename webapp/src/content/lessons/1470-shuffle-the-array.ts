import type { Lesson } from "../../lib/types";

export const shuffleTheArray: Lesson = {
  question: 1470,
  statement:
    "Given the array `nums` consisting of `2n` elements in the form `[x1, x2, ..., xn, y1, y2, ..., yn]`, return the array in the form `[x1, y1, x2, y2, ..., xn, yn]`.",
  example: {
    input: "nums = [2, 5, 1, 3, 4, 7], n = 3",
    output: "[2, 3, 5, 4, 1, 7]",
    explanation: "The halves are x = [2, 5, 1] and y = [3, 4, 7]; interleaving them gives [2, 3, 5, 4, 1, 7].",
  },
  tags: ["Array", "Simulation"],
  approaches: [
    {
      id: "build-pairs",
      name: "Build pair by pair",
      tagline: "Copy x_i and y_i next to each other into a fresh list, one index at a time.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "for i in range(n):",
        "    result += [nums[i], nums[i + n]]   # x_i then y_i",
        "return result",
      ],
      code: `def shuffle(nums, n):
    result = []
    for i in range(n):
        result += [nums[i], nums[i + n]]
    return result`,
      steps: [
        {
          title: "One array, two halves",
          body:
            "`nums` is really two blocks glued together: the first `n` values are x1..xn and the last `n` are y1..yn.\n\nWith `n = 3`, x = [2, 5, 1] (indices 0-2) and y = [3, 4, 7] (indices 3-5). The output alternates between the blocks.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 1, 3, 4, 7],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "compare" },
              caption: "indices 0-2: x · indices 3-5: y",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "First pair: 2 and 3",
          body:
            "At `i = 0` the pair is `nums[0] = 2` and `nums[0 + 3] = 3`. The arc connects the two cells being read.\n\n`result += [x, y]` appends both at once - x first, then its y - so `result = [2, 3]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 1, 3, 4, 7],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "i + n", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "x1, y1", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "pair", value: "(2, 3)" },
                { name: "result", value: "[2, 3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second pair: 5 and 4",
          body:
            "`i = 1`: read `nums[1] = 5` and `nums[4] = 4`, then append both. `result` grows to `[2, 3, 5, 4]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 1, 3, 4, 7],
              states: { 0: "visited", 1: "active", 3: "visited", 4: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "i + n", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 4, label: "x2, y2", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "pair", value: "(5, 4)" },
                { name: "result", value: "[2, 3, 5, 4]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Third pair: 1 and 7",
          body:
            "`i = 2`: the last pair is `nums[2] = 1` and `nums[5] = 7`. After appending them `result = [2, 3, 5, 4, 1, 7]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 1, 3, 4, 7],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "visited", 4: "visited", 5: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "i + n", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 5, label: "x3, y3", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "pair", value: "(1, 7)" },
                { name: "result", value: "[2, 3, 5, 4, 1, 7]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3 stops the loop",
          body:
            "`range(3)` only produces 0, 1, 2. When `i` reaches 3 the condition fails and the loop ends.\n\nEvery element was copied exactly once, so `result` now holds all 6 values.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 1, 3, 4, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "array",
              label: "result",
              values: [2, 3, 5, 4, 1, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Return the interleaved array",
          body: "`[2, 3, 5, 4, 1, 7]` is the answer - every x is immediately followed by its y.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: "[2, 3, 5, 4, 1, 7]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "interleave-halves",
      name: "Interleave the halves",
      tagline: "Slice the two halves, zip them into pairs, flatten - the whole shuffle in one expression.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "left, right = nums[:n], nums[n:]",
        "pairs = zip(left, right)      # (x1, y1), (x2, y2), ...",
        "return [x for pair in pairs for x in pair]",
      ],
      code: `def shuffle(nums, n):
    left, right = nums[:n], nums[n:]
    return [x for pair in zip(left, right) for x in pair]`,
      steps: [
        {
          title: "Split at index n",
          body:
            "`nums[:n]` is everything before the cut and `nums[n:]` everything after. With `n = 3` the cut falls between 1 and 3.\n\nNo values change - the two slices are simply the two blocks of the original array.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 1, 3, 4, 7],
              window: { from: 0, to: 2 },
              states: { 3: "compare", 4: "compare", 5: "compare" },
              caption: "left = nums[:3] · right = nums[3:]",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "[2, 5, 1]" },
                { name: "right", value: "[3, 4, 7]" },
              ],
            },
          ],
        },
        {
          title: "zip pairs the halves",
          body:
            "`zip` walks both lists in lockstep: it yields `(2, 3)`, then `(5, 4)`, then `(1, 7)` - one row per pair.\n\nIt stops as soon as the shorter list is exhausted, which is exactly `n` pairs here.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "zip(left, right)",
              rows: [
                [2, 3],
                [5, 4],
                [1, 7],
              ],
              caption: "row k = (left[k], right[k])",
            },
          ],
        },
        {
          title: "Emit pair (2, 3)",
          body:
            "The nested comprehension takes the first pair and writes both values in order: 2 then 3.\n\n`result = [2, 3]`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "zip(left, right)",
              rows: [
                [2, 3],
                [5, 4],
                [1, 7],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "array", label: "result", values: [2, 3] },
          ],
        },
        {
          title: "Emit pair (5, 4)",
          body:
            "Row 0 is done; the next pair is `(5, 4)`, so 5 then 4 are appended. `result = [2, 3, 5, 4]`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "zip(left, right)",
              rows: [
                [2, 3],
                [5, 4],
                [1, 7],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "active", "1,1": "active" },
            },
            { kind: "array", label: "result", values: [2, 3, 5, 4] },
          ],
        },
        {
          title: "Emit pair (1, 7)",
          body:
            "The last pair is `(1, 7)`. After appending 1 then 7, `result = [2, 3, 5, 4, 1, 7]`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "zip(left, right)",
              rows: [
                [2, 3],
                [5, 4],
                [1, 7],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "active",
                "2,1": "active",
              },
            },
            {
              kind: "array",
              label: "result",
              values: [2, 3, 5, 4, 1, 7],
              states: { 4: "active", 5: "active" },
            },
          ],
        },
        {
          title: "Return the flattened pairs",
          body:
            "Both halves had exactly `n` items, so `zip` produced `n` pairs and the comprehension flattened all of them.\n\n`[2, 3, 5, 4, 1, 7]` - same O(n) time and O(n) space as before, with far less code.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "answer", label: "return", value: "[2, 3, 5, 4, 1, 7]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "in-place-cycles",
      name: "In-place cycle permutation",
      tagline: "Follow where each value belongs, marking finished slots by negation - O(1) extra space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "target(i) = 2*i if i < n else 2*(i - n) + 1",
        "for i in range(2n):",
        "    j = i",
        "    while nums[i] >= 0:            # i still unprocessed",
        "        j = target(j)             # follow the cycle",
        "        nums[i], nums[j] = nums[j], ~nums[i]",
        "for i in range(2n):",
        "    nums[i] = ~nums[i]            # undo the marks",
        "return nums",
      ],
      code: `def shuffle(nums, n):
    def target(i):
        return 2 * i if i < n else 2 * (i - n) + 1
    for i in range(len(nums)):
        j = i
        while nums[i] >= 0:
            j = target(j)
            nums[i], nums[j] = nums[j], ~nums[i]
    for i in range(len(nums)):
        nums[i] = ~nums[i]
    return nums`,
      steps: [
        {
          title: "Every index has a destination",
          body:
            "Think of the output as a destination for each input slot: a value at `i` in the first half belongs at `2i`, and a value at `i` in the second half belongs at `2(i - n) + 1`.\n\nFor n = 3 that is 0→0, 1→2, 2→4 and 3→1, 4→3, 5→5. Those destinations form cycles, and a cycle can be rotated in place with no extra list.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 1, 3, 4, 7],
              indexLabels: ["→0", "→2", "→4", "→1", "→3", "→5"],
              caption: "under each cell: where that position's value must end up",
            },
          ],
        },
        {
          title: "i = 0: a fixed point",
          body:
            "`target(0) = 0`, so 2 is already home. The algorithm still marks slot 0 as done by storing `~2 = -3`.\n\nIn Python `~x = -x - 1`. Every input value is non-negative, so a negative cell simply means finished.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 5, 1, 3, 4, 7],
              states: { 0: "found" },
              caption: "-3 is the mark for 2",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "target(0) = 0" },
                { name: "nums[0] after", value: "-3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1: hop to slot 2",
          body:
            "`nums[1] = 5` is positive, so slot 1 is unprocessed. The cycle starts: `j = target(1) = 2`.\n\nThe swap `nums[1], nums[2] = nums[2], ~nums[1]` puts 1 into slot 1 and the marked 5 (-6) into slot 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 1, -6, 3, 4, 7],
              states: { 1: "active", 2: "visited" },
              connectors: [{ from: 1, to: 2, label: "1 → 2", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "target(1) = 2" },
                { name: "carried out", value: "5 → marked -6", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Next hop: slot 4",
          body:
            "Slot 1 now holds 1 - still positive - so the cycle continues. `j` moves from 2 to `target(2) = 4`.\n\nThe swap puts 4 into slot 1 and marks the carried 1 as -2 in slot 4.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 4, -6, 3, -2, 7],
              states: { 1: "active", 4: "visited" },
              connectors: [{ from: 2, to: 4, label: "2 → 4", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "target(2) = 4" },
                { name: "carried out", value: "1 → marked -2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Next hop: slot 3",
          body:
            "Slot 1 holds 4, positive again. `j = target(4) = 3`.\n\nThe swap moves 3 into slot 1 and marks the carried 4 as -5 in slot 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, 3, -6, -5, -2, 7],
              states: { 1: "active", 3: "visited" },
              connectors: [{ from: 4, to: 3, label: "4 → 3", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "target(4) = 3" },
                { name: "carried out", value: "4 → marked -5", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The cycle closes",
          body:
            "`j = target(3) = 1` lands back on the starting slot. Both sides of the swap are now slot 1, so `nums[1] = ~nums[1] = -4`.\n\nSlot 1 is negative, the `while nums[i] >= 0` check fails, and the cycle is done: every value in it sits at its destination.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, -4, -6, -5, -2, 7],
              states: { 1: "found", 2: "visited", 3: "visited", 4: "visited" },
              connectors: [{ from: 3, to: 1, label: "3 → 1", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "target(3) = 1" },
                { name: "nums[1]", value: "-4 → cycle complete", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Marked slots are skipped",
          body:
            "The outer loop still visits `i = 2, 3, 4`, but each `nums[i]` is negative, so the `while` body never runs. Those values are already in their final positions.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, -4, -6, -5, -2, 7],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              caption: "next unprocessed slot is 5",
            },
          ],
        },
        {
          title: "i = 5: another fixed point",
          body:
            "`target(5) = 5`, so slot 5 marks itself: `~7 = -8`. Now every slot is negative and the outer loop is finished.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [-3, -4, -6, -5, -2, -8],
              states: { 5: "visited" },
              caption: "all six slots are marked",
            },
          ],
        },
        {
          title: "Undo every mark",
          body:
            "The second loop flips all signs back: -3→2, -4→3, -6→5, -5→4, -2→1, -8→7.\n\nThe array now holds the shuffled answer, in place.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 3, 5, 4, 1, 7],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Return nums",
          body:
            "Each value was moved once and marked once: `O(n)` swaps with `O(1)` extra memory.\n\nThe trick only works because all values are non-negative - the sign itself is the visited flag.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "[2, 3, 5, 4, 1, 7]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
