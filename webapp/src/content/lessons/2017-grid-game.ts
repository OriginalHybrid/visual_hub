import type { Lesson } from "../../lib/types";

export const gridGame: Lesson = {
  question: 2017,
  statement:
    "You are given a `2 x n` grid of points. Two robots start at `(0, 0)`. Robot 1 moves right or down to `(1, n-1)`, collecting every point on its path - those cells become empty. Robot 2 then repeats the trip. Robot 1 maximizes its own score and Robot 2 maximizes its own. Return the points Robot 2 can collect when both play optimally.",
  example: {
    input: "grid = [[2,5,4],[1,5,1]]",
    output: "4",
    explanation:
      "Robot 1 drops at column 1: it takes 2 + 5 on top and 5 + 1 on the bottom. Robot 2 is left with top cell 4 or bottom cell 1, so it takes 4.",
  },
  tags: ["Array", "Prefix Sum", "Matrix"],
  approaches: [
    {
      id: "try-every-turn",
      name: "Try every turn",
      tagline: "Robot 1's path is just a drop column - simulate all of them and measure what is left.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "top, bottom = grid rows",
        "best = infinity",
        "for turn in 0..n-1:",
        "    top_left = sum(top[turn+1:])",
        "    bottom_left = sum(bottom[:turn])",
        "    best = min(best, max(top_left, bottom_left))",
        "return best",
      ],
      code: `def grid_game(grid):
    top, bottom = grid[0], grid[1]
    n = len(top)
    best = float("inf")
    for turn in range(n):
        top_left = 0
        for c in range(turn + 1, n):
            top_left += top[c]
        bottom_left = 0
        for c in range(turn):
            bottom_left += bottom[c]
        best = min(best, max(top_left, bottom_left))
    return best`,
      steps: [
        {
          title: "A path is a turn column",
          body:
            "Robot 1 only moves right or down, so its whole path is decided by one number: the column `turn` where it drops from the top row to the bottom row. It takes `top[0..turn]` and `bottom[turn..n-1]`.\n\nAfter it leaves, robot 2 can only use top cells right of the drop or bottom cells left of it. So for each `turn` we just measure those two leftovers and keep the smallest worst case.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: { "0,0": "active", "1,0": "active" },
              caption: "both robots start at (0, 0)",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "turn = 0: top leftovers",
          body:
            "If robot 1 drops immediately at column 0, it removes `top[0]` and all of the bottom row. What remains on top is `top[1:] = 5 + 4`.\n\nAdd exactly those cells: 5 + 4 = 9.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "compare",
                "0,2": "compare",
                "1,0": "out",
                "1,1": "out",
                "1,2": "out",
              },
              caption: "robot 1 took top[0] and the whole bottom row",
            },
            { kind: "calc", left: "5", op: "+", right: "4", result: "9" },
          ],
        },
        {
          title: "turn = 0: bottom leftovers",
          body:
            "The bottom cells left of the drop are `bottom[:0]` - an empty range. Its sum is 0.\n\nSo robot 2 would be choosing between 9 on top and 0 on the bottom.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "compare",
                "0,2": "compare",
                "1,0": "out",
                "1,1": "out",
                "1,2": "out",
              },
              caption: "nothing remains on the bottom-left",
            },
            {
              kind: "vars",
              items: [{ name: "bottom_left", value: "0", state: "muted" }],
            },
          ],
        },
        {
          title: "turn = 0: robot 2 gets 9",
          body:
            "Robot 2 picks the richer side: `max(9, 0) = 9`. Robot 2's score for this turn is therefore 9, and `best` becomes `min(∞, 9) = 9`.\n\nRobot 1 will try to make that number smaller.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "compare",
                "0,2": "compare",
                "1,0": "out",
                "1,1": "out",
                "1,2": "out",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "top_left", value: "9" },
                { name: "bottom_left", value: "0" },
                { name: "robot2", value: "max(9, 0) = 9", state: "active" },
                { name: "best", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "turn = 1: top leftovers",
          body:
            "Now robot 1 drops at column 1, so it removes `top[0]` and `top[1]`. Only `top[2] = 4` is left on top.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "compare",
                "1,0": "muted",
                "1,1": "out",
                "1,2": "out",
              },
              caption: "top[2] is the only top cell still reachable",
            },
            {
              kind: "vars",
              items: [{ name: "top_left", value: "4", state: "active" }],
            },
          ],
        },
        {
          title: "turn = 1: bottom leftovers",
          body:
            "Bottom cells left of column 1 are just `bottom[0] = 1`.\n\nSo the two leftovers are 4 and 1 - much tighter than 9 and 0.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "out",
                "1,2": "out",
              },
              caption: "bottom[0] = 1 remains on the bottom-left",
            },
            {
              kind: "vars",
              items: [
                { name: "top_left", value: "4" },
                { name: "bottom_left", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "turn = 1: best improves to 4",
          body:
            "Robot 2 again takes the larger side: `max(4, 1) = 4`. Then `best = min(9, 4) = 4`.\n\nThis is the split robot 1 likes: whichever side robot 2 chooses, it can get at most 4.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "out",
                "1,2": "out",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "robot2", value: "max(4, 1) = 4", state: "active" },
                { name: "best", value: "min(9, 4) = 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "turn = 2: the last split",
          body:
            "Drop at column 2: top leftovers are 0, bottom leftovers are `1 + 5 = 6`. Robot 2 would take `max(0, 6) = 6`.\n\nThat is worse than 4, so `best` stays 4.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "out",
              },
              caption: "only bottom[0] and bottom[1] remain",
            },
            {
              kind: "vars",
              items: [
                { name: "top_left", value: "0" },
                { name: "bottom_left", value: "6" },
                { name: "robot2", value: "max(0, 6) = 6", state: "active" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the best worst case",
          body:
            "Every possible drop column was measured. Robot 1 picks the one with the smallest payoff for robot 2, so the answer is 4.\n\nThe work is O(n²) because each turn re-sums long slices - the next approaches remove that repetition.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
              },
            },
            { kind: "answer", label: "return", value: "4", sub: "min over turns of robot 2's best side" },
          ],
        },
      ],
    },
    {
      id: "prefix-suffix-arrays",
      name: "Prefix + suffix arrays",
      tagline: "Precompute every leftover sum once, then each turn is a single max and min.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "top, bottom = grid rows",
        "suffix_top[i] = sum(top[i:])        # fill right to left",
        "prefix_bottom[i] = sum(bottom[:i])  # fill left to right",
        "best = infinity",
        "for turn in 0..n-1:",
        "    robot2 = max(suffix_top[turn+1], prefix_bottom[turn])",
        "    best = min(best, robot2)",
        "return best",
      ],
      code: `def grid_game(grid):
    top, bottom = grid[0], grid[1]
    n = len(top)
    suffix_top = [0] * (n + 1)
    prefix_bottom = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix_top[i] = suffix_top[i + 1] + top[i]
    for i in range(n):
        prefix_bottom[i + 1] = prefix_bottom[i] + bottom[i]
    best = float("inf")
    for turn in range(n):
        best = min(best, max(suffix_top[turn + 1], prefix_bottom[turn]))
    return best`,
      steps: [
        {
          title: "Two arrays of zeros",
          body:
            "`suffix_top[i]` will hold the sum of `top[i:]`, and `prefix_bottom[i]` the sum of `bottom[:i]`. Both have `n + 1` entries so the empty range is representable.\n\n`prefix_bottom[0]` and `suffix_top[n]` stay 0 forever - that is exactly the \"nothing left\" case.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
              caption: "top row feeds suffix_top",
            },
            { kind: "array", label: "suffix_top", values: [0, 0, 0, 0], caption: "n + 1 slots; index n is the empty suffix" },
            { kind: "array", label: "prefix_bottom", values: [0, 0, 0, 0], caption: "n + 1 slots; index 0 is the empty prefix" },
          ],
        },
        {
          title: "Fill the suffix sums from the right",
          body:
            "Walk `i` from 2 down to 0: `suffix_top[i] = suffix_top[i+1] + top[i]`.\n\n`i = 2`: 0 + 4 = 4. Then `i = 1`: 4 + 5 = 9. Finally `i = 0`: 9 + 2 = 11. Now `suffix_top[i]` is the whole top row from `i` onward in O(1).",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "top",
              values: [2, 5, 4],
              states: { 0: "muted", 1: "active", 2: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "suffix_top",
              values: [11, 9, 4, 0],
              states: { 0: "muted", 1: "active", 2: "visited", 3: "visited" },
              caption: "final values - i = 1 is being filled",
            },
            { kind: "calc", left: "4", op: "+", right: "5", result: "9" },
          ],
        },
        {
          title: "Fill the prefix sums from the left",
          body:
            "Now `i` runs 0, 1, 2: `prefix_bottom[i+1] = prefix_bottom[i] + bottom[i]`.\n\n0 + 1 = 1, then 1 + 5 = 6, then 6 + 1 = 7. So `prefix_bottom[i]` is the bottom row before column `i`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "bottom",
              values: [1, 5, 1],
              states: { 0: "visited", 1: "active", 2: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "prefix_bottom",
              values: [0, 1, 6, 7],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "visited" },
              caption: "final: sum of bottom[:i] at every index",
            },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6" },
          ],
        },
        {
          title: "turn = 0: max(9, 0) = 9",
          body:
            "Turn at column 0: `suffix_top[1] = 9` and `prefix_bottom[0] = 0`. Robot 2 takes the larger: 9.\n\n`best = min(∞, 9) = 9`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "compare",
                "0,2": "compare",
                "1,0": "out",
                "1,1": "out",
                "1,2": "out",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "suffix_top[1]", value: "9" },
                { name: "prefix_bottom[0]", value: "0" },
                { name: "best", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "turn = 1: max(4, 1) = 4",
          body:
            "Turn at column 1: `suffix_top[2] = 4` and `prefix_bottom[1] = 1`. Robot 2 takes 4.\n\n`best = min(9, 4) = 4` - the answer just improved.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "out",
                "1,2": "out",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "suffix_top[2]", value: "4" },
                { name: "prefix_bottom[1]", value: "1" },
                { name: "best", value: "min(9, 4) = 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "turn = 2: max(0, 6) = 6",
          body:
            "Turn at column 2: `suffix_top[3] = 0` and `prefix_bottom[2] = 6`. Robot 2 takes 6.\n\n`min(4, 6)` is still 4, so the best split does not change.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "out",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "suffix_top[3]", value: "0" },
                { name: "prefix_bottom[2]", value: "6" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "Every leftover pair was a single lookup, so the whole scan is O(n) - plus O(n) memory for the two arrays.\n\nThe next approach keeps the same speed but throws the arrays away.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
              },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "running-sums",
      name: "Running sums",
      tagline: "Keep the bottom prefix in one scalar and shrink the top suffix as you sweep.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left = 0",
        "right = sum(top)",
        "best = infinity",
        "for a, b in zip(top, bottom):",
        "    right -= a",
        "    best = min(best, max(left, right))",
        "    left += b",
        "return best",
      ],
      code: `def grid_game(grid):
    top, bottom = grid[0], grid[1]
    left = 0
    right = sum(top)
    best = float("inf")
    for a, b in zip(top, bottom):
        right -= a
        best = min(best, max(left, right))
        left += b
    return best`,
      steps: [
        {
          title: "One sweep, two running sums",
          body:
            "Sweep the columns once. Before column `i`, `left` is the bottom prefix (cells robot 2 could take on the left) and `right` is the top suffix (cells it could take on the right).\n\nStart with `left = 0` and `right = 2 + 5 + 4 = 11`. Robot 2 will always get `max(left, right)`, so robot 1 wants to minimize that max.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "1,0": "muted", "1,1": "muted", "1,2": "muted" },
              caption: "right starts as the whole top row",
            },
            { kind: "calc", label: "right = sum(top)", left: "2", op: "+", right: "5 + 4", result: "11" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "11" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "i = 0: robot 1 takes 2",
          body:
            "Robot 1 moves onto `top[0] = 2`, so that cell leaves the top suffix: `right = 11 - 2 = 9`.\n\nCompute it before deciding anything: the two sides are now `left = 0` and `right = 9`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "active",
                "0,1": "compare",
                "0,2": "compare",
                "1,0": "visited",
                "1,1": "muted",
                "1,2": "muted",
              },
              caption: "a = top[0] = 2 is removed from right",
            },
            { kind: "calc", left: "11", op: "−", right: "2", result: "9" },
          ],
        },
        {
          title: "i = 0: max(0, 9) = 9",
          body:
            "Robot 2 picks the better side: `max(0, 9) = 9`. Then `best = min(∞, 9) = 9`.\n\nThis is the worst case for robot 1, so it will keep looking.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "compare",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "out",
                "1,2": "out",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "9" },
                { name: "robot2", value: "max(0, 9) = 9", state: "active" },
                { name: "best", value: "9", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 0: bottom cell joins left",
          body:
            "After measuring, `bottom[0] = 1` moves behind the turn: `left = 0 + 1 = 1`.\n\nThat is the cell robot 2 could collect on the bottom if the turn were later.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "compare",
                "0,2": "compare",
                "1,0": "active",
                "1,1": "out",
                "1,2": "out",
              },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 1: robot 1 takes 5",
          body:
            "Move the turn one column right. `right = 9 - 5 = 4`, and `left` is still 1 from the previous step.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "active",
                "0,2": "compare",
                "1,0": "visited",
                "1,1": "muted",
                "1,2": "muted",
              },
            },
            { kind: "calc", left: "9", op: "−", right: "5", result: "4" },
          ],
        },
        {
          title: "i = 1: max(1, 4) = 4",
          body:
            "Now `max(1, 4) = 4`, so `best = min(9, 4) = 4`.\n\nRobot 2 would take the top cell 4, and robot 1 cannot do better than this split.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "compare",
                "1,0": "compare",
                "1,1": "out",
                "1,2": "out",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "4" },
                { name: "robot2", value: "max(1, 4) = 4", state: "active" },
                { name: "best", value: "min(9, 4) = 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: left becomes 6",
          body: "`left = 1 + 5 = 6` - both bottom cells are now behind the turn.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "compare",
                "1,0": "visited",
                "1,1": "active",
                "1,2": "out",
              },
            },
            { kind: "calc", left: "1", op: "+", right: "5", result: "6" },
          ],
        },
        {
          title: "i = 2: robot 1 takes 4",
          body: "Last column: `right = 4 - 4 = 0`. The top suffix is now empty.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "active",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "muted",
              },
            },
            { kind: "calc", left: "4", op: "−", right: "4", result: "0" },
          ],
        },
        {
          title: "i = 2: max(6, 0) = 6",
          body:
            "`max(6, 0) = 6`, and `min(4, 6)` keeps `best = 4`.\n\nThe last split is worse for robot 1, so it is discarded.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "0,2": "out",
                "1,0": "compare",
                "1,1": "compare",
                "1,2": "out",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "6" },
                { name: "right", value: "0" },
                { name: "robot2", value: "max(6, 0) = 6", state: "active" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The loop ends after the last column (`left` would become 7, but nothing reads it again). Return `best = 4`.\n\nOne pass, two scalars: O(n) time and O(1) extra space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 5, 4],
                [1, 5, 1],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
              },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
