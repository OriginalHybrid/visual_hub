import type { Lesson } from "../../lib/types";

const GRID = [
  [1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1],
  [1, 1, 1, 0, 1],
];

export const largestPlusSign: Lesson = {
  question: 764,
  statement:
    "You are given an integer `n` and an array `mines` of `[row, col]` cells of an `n × n` grid that are 0; every other cell is 1. Return the order of the largest axis-aligned plus sign of 1s. A plus sign of order `k` has a center and four arms of length `k − 1`.",
  example: {
    input: "n = 5, mines = [[4, 2]]",
    output: "2",
    explanation: "A plus of order 2 centered at (2,2) fits - all four neighbours are 1. Order 3 would need the cell (4,2), which is a mine.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "expand-every-center",
      name: "Brute force",
      tagline: "For every center, grow the arm one ring at a time until a mine or the border stops it.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "grid = all 1s, mines set to 0",
        "best = 0",
        "for each cell (r, c):",
        "    if grid[r][c] == 0: skip",
        "    arm = 0",
        "    while the 4 cells at distance arm+1 are inside and all 1:",
        "        arm += 1",
        "    best = max(best, arm + 1)",
        "return best",
      ],
      code: `def largest_plus(n, mines):
    grid = [[1] * n for _ in range(n)]
    for r, c in mines:
        grid[r][c] = 0
    best = 0
    for r in range(n):
        for c in range(n):
            if grid[r][c] == 0:
                continue
            arm = 0
            while (arm < r and arm < c and r + arm < n - 1
                   and c + arm < n - 1
                   and grid[r - arm - 1][c] and grid[r + arm + 1][c]
                   and grid[r][c - arm - 1] and grid[r][c + arm + 1]):
                arm += 1
            best = max(best, arm + 1)
    return best`,
      steps: [
        {
          title: "Build the grid from the mines",
          body:
            "Start with every cell 1 and turn each mine into 0. Here `n = 5` with one mine at `(4, 2)`.\n\nA plus sign is a center plus four equal arms; its **order** is `arm + 1`, so arm 0 is already a lone 1 (order 1).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "4,2": "out" }, caption: "0 = mine" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Center (2,2): ring 1 is all ones",
          body:
            "Try the center `(2,2)` with `arm = 0`. The cells at distance 1 are `(1,2)`, `(3,2)`, `(2,1)` and `(2,3)` - read all four: each is 1.\n\nThe while condition holds, so the arm grows: `arm = 1`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "2,2": "active", "1,2": "compare", "3,2": "compare", "2,1": "compare", "2,3": "compare" },
              caption: "ring 1 around (2,2)",
            },
            { kind: "vars", items: [{ name: "arm", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Ring 2 hits the mine",
          body:
            "With `arm = 1`, check distance 2: `(0,2)`, `(4,2)`, `(2,0)`, `(2,4)`.\n\nThree of them are 1 - but `(4,2)` is the mine (0). One zero is enough for the while condition to fail, so `arm` stays 1.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "2,2": "active", "0,2": "compare", "4,2": "out", "2,0": "compare", "2,4": "compare" },
              caption: "ring 2: (4,2) = 0",
            },
            {
              kind: "vars",
              items: [
                { name: "cells checked", value: "4" },
                { name: "zeros", value: "1", state: "found" },
                { name: "arm", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Order 2 at (2,2)",
          body:
            "The loop stopped with `arm = 1`, so the order here is `arm + 1 = 2` and `best` becomes 2.\n\nThe plus is exactly `(2,2)` plus its four neighbours.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "2,2": "found", "1,2": "found", "3,2": "found", "2,1": "found", "2,3": "found" },
              caption: "a plus of order 2",
            },
            { kind: "calc", label: "order = arm + 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Center (2,1): the border stops it",
          body:
            "Every cell is a potential center. At `(2,1)`, ring 1 is all ones, but ring 2 would need `(2,-1)` - outside the grid. The bounds check `arm < c` fails, so `arm` stays 1 and the order is again 2.\n\nNo center can reach order 3: a cross of radius 2 only fits horizontally at column 2, and there the downward arm hits the mine at `(4,2)`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "2,1": "active", "1,1": "compare", "3,1": "compare", "2,0": "compare", "2,2": "compare" },
              caption: "left of (2,0) is outside the grid",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return best = 2",
          body: "All 25 centers were tried and the largest order found was 2.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n³) time · O(n²) space" }],
        },
      ],
    },
    {
      id: "arms-per-direction",
      name: "Arms per direction, then min",
      tagline: "For each center measure how far it can go up, down, left and right separately - the plus is their minimum.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "grid = all 1s, mines set to 0",
        "best = 0",
        "for each cell (r, c):",
        "    if grid[r][c] == 0: skip",
        "    up = down = left = right = 0",
        "    while the cell above is inside and 1: up += 1",
        "    while the cell below is inside and 1: down += 1",
        "    while the cell to the left is inside and 1: left += 1",
        "    while the cell to the right is inside and 1: right += 1",
        "    arm = min(up, down, left, right)",
        "    best = max(best, arm + 1)",
        "return best",
      ],
      code: `def largest_plus(n, mines):
    grid = [[1] * n for _ in range(n)]
    for r, c in mines:
        grid[r][c] = 0
    best = 0
    for r in range(n):
        for c in range(n):
            if grid[r][c] == 0:
                continue
            up = down = left = right = 0
            while r - up - 1 >= 0 and grid[r - up - 1][c]:
                up += 1
            while r + down + 1 < n and grid[r + down + 1][c]:
                down += 1
            while c - left - 1 >= 0 and grid[r][c - left - 1]:
                left += 1
            while c + right + 1 < n and grid[r][c + right + 1]:
                right += 1
            arm = min(up, down, left, right)
            best = max(best, arm + 1)
    return best`,
      steps: [
        {
          title: "Same grid, different question",
          body:
            "The ring-by-ring check couples the four arms. Instead ask each direction separately: how many 1s in a row lie above the center? Below? Left? Right?\n\nThe plus arm is then just the **smallest** of the four - the shortest arm limits the sign.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "4,2": "out" }, caption: "0 = mine" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "(2,2) · count up: 2",
          body:
            "From `(2,2)` walk up while cells are 1: `(1,2)` then `(0,2)`, then the top edge. That is `up = 2`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "2,2": "active", "1,2": "visited", "0,2": "visited" },
              caption: "the upward arm",
            },
            { kind: "vars", items: [{ name: "up", value: "2", state: "active" }] },
          ],
        },
        {
          title: "(2,2) · count down: 1",
          body:
            "Walk down: `(3,2)` is 1, but `(4,2)` is the mine. Stop there: `down = 1`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "2,2": "active", "3,2": "visited", "4,2": "out" },
              caption: "the downward arm stops at the mine",
            },
            { kind: "vars", items: [{ name: "down", value: "1", state: "active" }] },
          ],
        },
        {
          title: "(2,2) · count left: 2",
          body:
            "Walk left: `(2,1)` then `(2,0)`, then the edge. `left = 2`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "2,2": "active", "2,1": "visited", "2,0": "visited" },
              caption: "the leftward arm",
            },
            { kind: "vars", items: [{ name: "left", value: "2", state: "active" }] },
          ],
        },
        {
          title: "(2,2) · count right: 2",
          body:
            "Walk right: `(2,3)` then `(2,4)`, then the edge. `right = 2`.\n\nAll four arms are measured - now they can be compared.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "2,2": "active", "2,3": "visited", "2,4": "visited" },
              caption: "the rightward arm",
            },
            { kind: "vars", items: [{ name: "right", value: "2", state: "active" }] },
          ],
        },
        {
          title: "min(2, 1, 2, 2) = 1 → order 2",
          body:
            "The shortest arm is `down = 1`, so the plus can only have arm 1: `arm = min(2, 1, 2, 2) = 1`.\n\nOrder `arm + 1 = 2`, so `best = 2`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "2,2": "found" }, caption: "center (2,2)" },
            {
              kind: "vars",
              items: [
                { name: "up", value: "2" },
                { name: "down", value: "1" },
                { name: "left", value: "2" },
                { name: "right", value: "2" },
                { name: "arm = min(...)", value: "1", state: "found" },
              ],
            },
            { kind: "calc", label: "order = arm + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "(2,1): min(2, 2, 1, 3) = 1",
          body:
            "Another center to be sure: at `(2,1)` the arms are up 2, down 2, left 1 (the border), right 3. The minimum is again 1, order 2 - no improvement.\n\nEvery center costs four scans of up to n cells, which is why this is O(n³).",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "2,1": "active", "1,1": "visited", "3,1": "visited", "2,0": "visited", "2,2": "visited", "2,3": "visited", "2,4": "visited" },
              caption: "center (2,1): left arm hits the border",
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "2" },
                { name: "down", value: "2" },
                { name: "left", value: "1" },
                { name: "right", value: "3" },
                { name: "arm", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body: "No center has all four arms ≥ 2, so the largest plus has order 2.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n³) time · O(n²) space" }],
        },
      ],
    },
    {
      id: "four-direction-dp",
      name: "Four-direction arm lengths",
      tagline: "Each direction's arm length is a running counter - one pass per direction, min into one table.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "mines = set of (r, c)",
        "dp = n × n zeros",
        "for each row r:",
        "    run = 0",
        "    for c left → right:",
        "        run = 0 if mine else run + 1",
        "        dp[r][c] = run",
        "    run = 0",
        "    for c right → left:",
        "        run = 0 if mine else run + 1",
        "        dp[r][c] = min(dp[r][c], run)",
        "for each col c:",
        "    run = 0",
        "    for r top → bottom:",
        "        run = 0 if mine else run + 1",
        "        dp[r][c] = min(dp[r][c], run)",
        "    run = 0",
        "    for r bottom → top:",
        "        run = 0 if mine else run + 1",
        "        dp[r][c] = min(dp[r][c], run)",
        "return max of dp",
      ],
      code: `def largest_plus(n, mines):
    mines = {tuple(m) for m in mines}
    dp = [[0] * n for _ in range(n)]
    for r in range(n):
        run = 0
        for c in range(n):                  # left -> right
            run = 0 if (r, c) in mines else run + 1
            dp[r][c] = run
        run = 0
        for c in reversed(range(n)):        # right -> left
            run = 0 if (r, c) in mines else run + 1
            dp[r][c] = min(dp[r][c], run)
    for c in range(n):
        run = 0
        for r in range(n):                  # top -> bottom
            run = 0 if (r, c) in mines else run + 1
            dp[r][c] = min(dp[r][c], run)
        run = 0
        for r in reversed(range(n)):        # bottom -> top
            run = 0 if (r, c) in mines else run + 1
            dp[r][c] = min(dp[r][c], run)
    return max(max(row) for row in dp)`,
      steps: [
        {
          title: "One table, filled four times",
          body:
            "The arm scan repeats the same walk for every center. But the arm length at `(r, c)` is just the arm length at its neighbour `+ 1` - unless the cell is a mine, which resets it to 0.\n\nSo start `dp` at zeros and run one pass per direction, keeping the **minimum** seen so far in each cell.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "grid", rows: GRID, states: { "4,2": "out" } },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                [0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0],
                [0, 0, 0, 0, 0],
              ],
              caption: "nothing measured yet",
            },
          ],
        },
        {
          title: "Left pass: count 1s from the left",
          body:
            "For each row walk left → right with `run`: a 1 extends the run, a mine resets it to 0.\n\nRow 4 shows both cases: `run` is 2 at `(4,1)`, the mine at `(4,2)` resets it to 0, and `(4,3)` restarts at 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "dp after left pass",
              rows: [
                [1, 2, 3, 4, 5],
                [1, 2, 3, 4, 5],
                [1, 2, 3, 4, 5],
                [1, 2, 3, 4, 5],
                [1, 2, 0, 1, 2],
              ],
              states: { "4,1": "visited", "4,2": "muted", "4,3": "active", "4,4": "active" },
              caption: "row 4: the mine resets the run",
            },
            { kind: "vars", items: [{ name: "run at (4,3)", value: "0 + 1 = 1" }] },
          ],
        },
        {
          title: "Right pass: min with 1s from the right",
          body:
            "Same walk from the right edge, but now each cell keeps the smaller of what it had and the new run: `dp[r][c] = min(dp[r][c], run)`.\n\nAt `(2,2)` the left run was 3 and the right run is 3 → 3. At `(4,3)` it was 1 and the right run is 2 → 1. The mine cell stays 0.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "dp after right pass",
              rows: [
                [1, 2, 3, 2, 1],
                [1, 2, 3, 2, 1],
                [1, 2, 3, 2, 1],
                [1, 2, 3, 2, 1],
                [1, 1, 0, 1, 1],
              ],
              states: { "2,2": "active", "4,3": "visited", "4,2": "muted" },
              caption: "horizontal arm = min(left, right)",
            },
            { kind: "vars", items: [{ name: "dp[2][2]", value: "min(3, 3) = 3" }, { name: "dp[4][3]", value: "min(1, 2) = 1" }] },
          ],
        },
        {
          title: "Up pass: min with 1s from the top",
          body:
            "Now go column by column, top → bottom. Column 2 is the interesting one: the upward runs are 1, 2, 3, 4 and then 0 at the mine.\n\nAt `(0,2)`: `min(3, 1) = 1`. At `(2,2)`: `min(3, 3) = 3` - still 3, because the mine sits below this center and the upward arm never meets it.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "dp after up pass",
              rows: [
                [1, 1, 1, 1, 1],
                [1, 2, 2, 2, 1],
                [1, 2, 3, 2, 1],
                [1, 2, 3, 2, 1],
                [1, 1, 0, 1, 1],
              ],
              states: { "0,2": "compare", "1,2": "compare", "2,2": "active", "3,2": "compare", "4,2": "muted" },
              caption: "column 2, top to bottom",
            },
            { kind: "vars", items: [{ name: "dp[0][2]", value: "min(3, 1) = 1" }, { name: "dp[2][2]", value: "min(3, 3) = 3" }] },
          ],
        },
        {
          title: "Down pass: min with 1s from the bottom",
          body:
            "Bottom → top, same rule. At `(2,2)` the downward run is only 2 - `(3,2)` is 1 and `(4,2)` is the mine - so `dp[2][2] = min(3, 2) = 2`.\n\nAt `(3,2)` the run is 1: `min(3, 1) = 1`. After this pass every cell holds the full plus arm, and the largest value is the answer.",
          pseudoLine: 20,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "dp after down pass",
              rows: [
                [1, 1, 1, 1, 1],
                [1, 2, 2, 2, 1],
                [1, 2, 2, 2, 1],
                [1, 2, 1, 2, 1],
                [1, 1, 0, 1, 1],
              ],
              states: { "1,2": "compare", "2,2": "found", "3,2": "compare", "4,2": "muted" },
              caption: "min of all four directions",
            },
            { kind: "vars", items: [{ name: "down[2][2]", value: "2" }, { name: "dp[2][2]", value: "min(3, 2) = 2", state: "found" }] },
          ],
        },
        {
          title: "Return max(dp) = 2",
          body:
            "The largest entry is 2, reached at `(1,2)`, `(2,2)` and several other centers. Four linear passes replaced n² repeated scans.",
          pseudoLine: 21,
          codeLine: 22,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n²) space" }],
        },
      ],
    },
  ],
};
