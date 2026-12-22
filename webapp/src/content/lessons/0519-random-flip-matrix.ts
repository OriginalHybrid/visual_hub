import type { Lesson } from "../../lib/types";

export const randomFlipMatrix: Lesson = {
  question: 519,
  statement:
    "You are given an `m x n` binary matrix in which every cell starts as 0. Implement `flip()`: choose a 0-cell uniformly at random, change it to 1, and return its `[row, col]`. Every 0-cell must be equally likely to be chosen, and the number of random calls should be minimized. `reset()` sets every cell back to 0.",
  example: {
    input:
      '["Solution", "flip", "flip", "flip", "reset", "flip"]\n[[2, 3], [], [], [], [], []]',
    output: "[null, [0, 2], [1, 1], [1, 2], null, [0, 2]]",
    explanation:
      "One possible random run on a 2x3 grid: three flips hit three different cells, reset() clears them all, and the final flip can hit [0, 2] again.",
  },
  tags: ["Hash Table", "Math", "Reservoir Sampling", "Randomized"],
  approaches: [
    {
      id: "scan-all-zeros",
      name: "Scan all zeros",
      tagline: "Rebuild the list of free cells on every flip and pick one with random.choice.",
      time: "O(mn) per flip",
      space: "O(mn)",
      pseudocode: [
        "__init__(m, n):",
        "    grid = m x n filled with 0",
        "flip():",
        "    zeros = all (r, c) with grid[r][c] == 0",
        "    r, c = random choice from zeros",
        "    grid[r][c] = 1",
        "    return [r, c]",
        "reset():",
        "    grid = m x n filled with 0",
      ],
      code: `import random

class Solution:
    def __init__(self, m, n):
        self.m, self.n = m, n
        self.grid = [[0] * n for _ in range(m)]

    def flip(self):
        zeros = [(r, c) for r in range(self.m)
                        for c in range(self.n) if self.grid[r][c] == 0]
        r, c = random.choice(zeros)
        self.grid[r][c] = 1
        return [r, c]

    def reset(self):
        self.grid = [[0] * self.n for _ in range(self.m)]`,
      steps: [
        {
          title: "A 2x3 grid of zeros",
          body:
            "The whole problem is a tiny matrix game: `m = 2` rows and `n = 3` columns, so there are 6 cells, all 0 at the start.\n\n`flip()` must hand back one of the remaining 0-cells - uniformly - and turn it into 1. `reset()` undoes everything.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
              ],
              caption: "6 cells, all free",
            },
            {
              kind: "vars",
              items: [
                { name: "m", value: "2" },
                { name: "n", value: "3" },
                { name: "zeros", value: "6" },
              ],
            },
          ],
        },
        {
          title: "flip(): collect every zero",
          body:
            "The literal approach: walk the grid and write down every cell that is still 0. On the first call that is all six: `(0,0), (0,1), (0,2), (1,0), (1,1), (1,2)`.\n\nThe list is thrown away and rebuilt on every single flip.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "0,2": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "1,2": "visited",
              },
              caption: "every cell is still 0",
            },
            {
              kind: "array",
              label: "zeros",
              values: ["(0,0)", "(0,1)", "(0,2)", "(1,0)", "(1,1)", "(1,2)"],
            },
          ],
        },
        {
          title: "Pick one uniformly: index 2",
          body:
            "`random.choice(zeros)` gives each of the 6 entries probability 1/6 - exactly the uniformity the problem demands. Suppose it lands on index 2 → `(0, 2)`.\n\nNothing is written yet: the cell is only marked as the chosen one.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,2": "active" },
              caption: "chosen: (0, 2)",
            },
            {
              kind: "array",
              label: "zeros",
              values: ["(0,0)", "(0,1)", "(0,2)", "(1,0)", "(1,1)", "(1,2)"],
              states: { 2: "found" },
              pointers: [{ name: "choice", index: 2 }],
            },
          ],
        },
        {
          title: "Set it to 1, return [0, 2]",
          body:
            "`grid[0][2] = 1` flips the cell, and then `[0, 2]` is returned to the caller. One 0 became 1, so five remain.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [0, 0, 0],
              ],
              states: { "0,2": "found" },
              caption: "grid[0][2] = 1",
            },
            {
              kind: "vars",
              items: [{ name: "returned", value: "[0, 2]", state: "found" }],
            },
          ],
        },
        {
          title: "Second flip: five zeros left",
          body:
            "The scan runs again, now skipping `(0,2)`: five candidates. Each flip redoes O(mn) work just to learn which cells are still free.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [0, 0, 0],
              ],
              states: { "0,2": "found" },
            },
            {
              kind: "array",
              label: "zeros",
              values: ["(0,0)", "(0,1)", "(1,0)", "(1,1)", "(1,2)"],
            },
          ],
        },
        {
          title: "Third flip: four zeros, pick (1, 2)",
          body:
            "After two flips the list holds 4 cells; `random.choice` lands on index 3 → `(1, 2)`, which becomes 1.\n\nEvery flip paid for a full grid scan - that is the weakness.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [0, 0, 1],
              ],
              states: { "0,2": "found", "1,1": "found", "1,2": "active" },
            },
            {
              kind: "array",
              label: "zeros",
              values: ["(0,0)", "(0,1)", "(1,0)", "(1,2)"],
              states: { 3: "found" },
              pointers: [{ name: "choice", index: 3 }],
            },
          ],
        },
        {
          title: "reset(): paint everything back to 0",
          body:
            "A brand-new grid of zeros replaces the old one - O(mn) again, but now the matrix is pristine and the next flip is uniform over all 6 cells.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
              ],
              caption: "all 6 cells free again",
            },
          ],
        },
        {
          title: "Next flip could be [0, 2] again",
          body:
            "With the grid reset, every cell is a candidate again - the same run can repeat, which is exactly what the example shows.\n\nCorrect and uniform, but slow: every flip costs a full scan.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
              ],
            },
            {
              kind: "answer",
              label: "output",
              value: "[null, [0, 2], [1, 1], [1, 2], null, [0, 2]]",
              sub: "O(mn) per flip",
            },
          ],
        },
      ],
    },
    {
      id: "random-with-rejection",
      name: "Random draw + rejection",
      tagline: "Draw a linear id and redraw while it was already used - O(1) while the grid is sparse.",
      time: "O(1) expected while sparse, O(mn) near the end",
      space: "O(number of flips)",
      pseudocode: [
        "__init__(m, n):",
        "    total = m * n",
        "    used = empty set",
        "flip():",
        "    i = randrange(total)",
        "    while i in used:",
        "        i = randrange(total)",
        "    used.add(i)",
        "    return divmod(i, n)",
        "reset():",
        "    used = empty set",
      ],
      code: `import random

class Solution:
    def __init__(self, m, n):
        self.m, self.n = m, n
        self.total = m * n
        self.used = set()

    def flip(self):
        i = random.randrange(self.total)
        while i in self.used:
            i = random.randrange(self.total)
        self.used.add(i)
        return divmod(i, self.n)

    def reset(self):
        self.used = set()`,
      steps: [
        {
          title: "Remember only what was flipped",
          body:
            "Instead of storing the grid, store just the ids of cells already flipped: `id = row * n + col`, so 0..5. `total = 6`.\n\nA set answers `i in used` in O(1) - nothing is scanned.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
              ],
              caption: "id = row * 3 + col",
            },
            { kind: "hash", label: "used", entries: [], emptyHint: "nothing flipped yet" },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "Draw i = randrange(6) → 2",
          body:
            "Each flip draws a linear id from the full range 0..5. This draw came up 2, which corresponds to `(0, 2)`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
              ],
              states: { "0,2": "active" },
            },
            { kind: "hash", label: "used", entries: [], emptyHint: "empty set" },
            { kind: "vars", items: [{ name: "i = randrange(6)", value: "2" }] },
          ],
        },
        {
          title: "Is 2 already used?",
          body:
            "Check the set **before** doing anything: `2 in used` is false, because `used` is empty. The while loop is skipped.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "used", entries: [], emptyHint: "no entries" },
            {
              kind: "vars",
              items: [{ name: "2 in used", value: "false", state: "muted" }],
            },
          ],
        },
        {
          title: "Accept: used.add(2)",
          body:
            "The id is reserved: `used = {2}`. From now on any redraw of 2 is rejected.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "used", entries: [{ key: "2", value: "taken", state: "new" }] },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [0, 0, 0],
              ],
              states: { "0,2": "found" },
            },
          ],
        },
        {
          title: "Return divmod(2, 3) = (0, 2)",
          body:
            "The id becomes a cell: row = `2 // 3 = 0`, col = `2 % 3 = 2`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "2", op: "//", right: "3", result: "0" },
            { kind: "calc", left: "2", op: "%", right: "3", result: "2" },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [0, 0, 0],
              ],
              states: { "0,2": "found" },
              caption: "returned [0, 2]",
            },
          ],
        },
        {
          title: "Second draw: 2 again",
          body:
            "`randrange(6)` is uniform, so it can repeat - and this time it returns 2, which was just used.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "used", entries: [{ key: "2", value: "taken" }] },
            {
              kind: "vars",
              items: [
                { name: "i = randrange(6)", value: "2" },
                { name: "2 in used", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Used → redraw: randrange(6) → 4",
          body:
            "The while condition was true, so line 12 draws again - this time 4. Lucky, but the retry was wasted work.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "used", entries: [{ key: "2", value: "taken" }] },
            {
              kind: "vars",
              items: [
                { name: "first draw", value: "2", state: "muted" },
                { name: "redraw", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Accept 4 → (1, 1)",
          body:
            "4 is free: `used = {2, 4}` and `divmod(4, 3) = (1, 1)`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "2", value: "taken" },
                { key: "4", value: "taken", state: "new" },
              ],
            },
            { kind: "calc", left: "4", op: "//", right: "3", result: "1" },
            { kind: "calc", left: "4", op: "%", right: "3", result: "1" },
          ],
        },
        {
          title: "The fuller the grid, the more retries",
          body:
            "After 3 flips, 3 cells are free: each draw succeeds with probability 3/6, so ~2 draws per flip on average. With 5 flipped, success is 1/6 → ~6 draws.\n\nNear the end this is as slow as scanning.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "free cells", value: "3" },
                { name: "success chance", value: "3/6" },
                { name: "expected draws", value: "2" },
                { name: "when 1 is free", value: "6 draws" },
              ],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [0, 0, 1],
              ],
              states: { "0,2": "found", "1,1": "found", "1,2": "found" },
              caption: "3 free cells left",
            },
          ],
        },
        {
          title: "reset(): empty the set",
          body: "`used = set()` - all 6 ids are free again, no grid to repaint.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "used", entries: [], emptyHint: "empty again" },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
              ],
            },
          ],
        },
        {
          title: "Correct, uniform, but not O(1) worst case",
          body:
            "Rejection sampling is unbiased - every free cell has the same chance - and cheap while most cells are free.\n\nBut the expected work grows as the grid fills, so this does not meet the O(1) goal.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null, [0, 2], [1, 1], [1, 2], null, [0, 2]]",
              sub: "O(1) expected while sparse",
            },
          ],
        },
      ],
    },
    {
      id: "swap-map",
      name: "Shrinking pool + swap map",
      tagline:
        "Treat the cells as a pool that shrinks; a dict records only the slots whose value was swapped, so each flip is one random call.",
      time: "O(1) per flip",
      space: "O(min(flips, mn))",
      pseudocode: [
        "__init__(m, n):",
        "    n = n; total = m * n",
        "    swapped = empty dict",
        "flip():",
        "    total -= 1",
        "    target = randint(0, total)",
        "    actual = swapped.get(target, target)",
        "    swapped[target] = swapped.get(total, total)",
        "    return divmod(actual, n)",
        "reset():",
        "    total = m * n",
        "    swapped = empty dict",
      ],
      code: `import random

class Solution:
    def __init__(self, m, n):
        self.m, self.n = m, n
        self.total = m * n
        self.swapped = {}

    def flip(self):
        self.total -= 1
        target = random.randint(0, self.total)
        actual = self.swapped.get(target, target)
        self.swapped[target] = self.swapped.get(self.total, self.total)
        return divmod(actual, self.n)

    def reset(self):
        self.total = self.m * self.n
        self.swapped = {}`,
      steps: [
        {
          title: "Six cells, one shrinking pool",
          body:
            "Picture the cells as a row of ids `0..5`. `total` says how many are still available - they always occupy the prefix `0..total-1`. The dict `swapped` records only slots whose value moved.\n\nNothing is flipped yet: `total = 6`, `swapped = {}`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "imagined row of ids",
              values: [0, 1, 2, 3, 4, 5],
              window: { from: 0, to: 5 },
              caption: "the pool is the highlighted prefix",
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
              ],
            },
            { kind: "hash", label: "swapped", entries: [], emptyHint: "no remaps yet" },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "flip(): total 6 → 5",
          body:
            "One cell will be handed out, so the pool shrinks by one: `total = 5`. The last slot of the current pool is index 5 - the one about to be swapped away.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "imagined row of ids",
              values: [0, 1, 2, 3, 4, 5],
              window: { from: 0, to: 5 },
              states: { 5: "compare" },
              pointers: [{ name: "last slot", index: 5, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "Draw target = randint(0, 5) → 2",
          body:
            "Draw uniformly inside the current pool - all 6 slots are still in play on this first call. Suppose the draw is 2.\n\nSlot 2 is the one that will disappear from the pool; slot 5 is the last slot.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "imagined row of ids",
              values: [0, 1, 2, 3, 4, 5],
              window: { from: 0, to: 5 },
              states: { 2: "active", 5: "compare" },
              pointers: [
                { name: "target", index: 2 },
                { name: "last", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 5, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "2" },
                { name: "draw range", value: "0..5" },
              ],
            },
          ],
        },
        {
          title: "Look it up: swapped.get(2, 2) = 2",
          body:
            "The dict is empty, so the lookup misses and the default is used: slot 2 really holds id 2. `actual` is computed **before** anything changes.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "swapped", entries: [], emptyHint: "no remaps yet" },
            {
              kind: "array",
              label: "imagined row of ids",
              values: [0, 1, 2, 3, 4, 5],
              window: { from: 0, to: 5 },
              states: { 2: "active", 5: "compare" },
              pointers: [{ name: "target", index: 2 }],
            },
            { kind: "vars", items: [{ name: "actual", value: "2" }] },
          ],
        },
        {
          title: "Fill the hole: swapped[2] = 5",
          body:
            "The last slot holds `swapped.get(5, 5) = 5` (never remapped), so write `swapped[2] = 5`: slot 2 now stands for id 5, and slot 5 leaves the pool.\n\nOnly this one dict entry is stored - not all six ids.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "imagined row of ids",
              values: [0, 1, 5, 3, 4, 2],
              window: { from: 0, to: 4 },
              states: { 2: "found", 5: "out" },
              caption: "imagined: slot 2 now holds 5",
            },
            {
              kind: "hash",
              label: "swapped",
              entries: [{ key: "2", value: "5", state: "new" }],
            },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
          ],
        },
        {
          title: "Return divmod(2, 3) = (0, 2)",
          body:
            "The drawn slot resolved to id 2, so the cell is row = `2 // 3 = 0`, col = `2 % 3 = 2`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "2", op: "//", right: "3", result: "0" },
            { kind: "calc", left: "2", op: "%", right: "3", result: "2" },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [0, 0, 0],
              ],
              states: { "0,2": "found" },
              caption: "returned [0, 2]",
            },
          ],
        },
        {
          title: "flip 2: draw 4, swap with itself",
          body:
            "`total` drops 5 → 4, and `randint(0, 4)` returns 4 - the last slot. The lookup and the write both give 4, a no-op swap, and `divmod(4, 3) = (1, 1)` is returned.\n\nThe dict now holds `{2: 5, 4: 4}`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "imagined row of ids",
              values: [0, 1, 5, 3, 4, 2],
              window: { from: 0, to: 3 },
              states: { 4: "active" },
              caption: "pool is now 0..3",
            },
            {
              kind: "hash",
              label: "swapped",
              entries: [
                { key: "2", value: "5" },
                { key: "4", value: "4", state: "new" },
              ],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [0, 1, 0],
              ],
              states: { "0,2": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4" },
                { name: "target", value: "4" },
                { name: "actual", value: "4" },
              ],
            },
          ],
        },
        {
          title: "flip 3: total 4 → 3, draw 2",
          body:
            "`total = 3`, and `randint(0, 3)` returns 2 again. This is the interesting case: slot 2 was remapped earlier.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "imagined row of ids",
              values: [0, 1, 5, 3, 4, 2],
              window: { from: 0, to: 3 },
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "target", index: 2 },
                { name: "last", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3" },
                { name: "target", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Lookup 2 → 5, not 2",
          body:
            "`swapped.get(2, 2)` finds the entry from flip 1: slot 2 now represents id 5. So `actual = 5` - the drawn slot maps straight to the cell that was swapped in.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "swapped",
              entries: [
                { key: "2", value: "5", state: "found" },
                { key: "4", value: "4" },
              ],
            },
            {
              kind: "array",
              label: "imagined row of ids",
              values: [0, 1, 5, 3, 4, 2],
              window: { from: 0, to: 3 },
              states: { 2: "found", 3: "compare" },
            },
            { kind: "vars", items: [{ name: "actual", value: "5", state: "found" }] },
          ],
        },
        {
          title: "swapped[2] = swapped.get(3, 3) = 3",
          body:
            "The last slot of the pool is 3, whose value is 3. Overwrite: `swapped[2] = 3`. Slot 2 now stands for 3, and slot 3 leaves the pool.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "imagined row of ids",
              values: [0, 1, 3, 5, 4, 2],
              window: { from: 0, to: 2 },
              states: { 2: "found", 3: "out" },
              caption: "pool is now 0..2",
            },
            {
              kind: "hash",
              label: "swapped",
              entries: [
                { key: "2", value: "3", state: "new" },
                { key: "4", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return divmod(5, 3) = (1, 2)",
          body: "The id is 5: row = `5 // 3 = 1`, col = `5 % 3 = 2`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "5", op: "//", right: "3", result: "1" },
            { kind: "calc", left: "5", op: "%", right: "3", result: "2" },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 1],
                [0, 1, 1],
              ],
              states: { "0,2": "found", "1,1": "found", "1,2": "found" },
              caption: "returned [1, 2]",
            },
          ],
        },
        {
          title: "reset(): pool back to 6",
          body:
            "`total = 2 * 3 = 6` and the dict is emptied - the matrix is all zeros again and the next flip behaves exactly like flip 1 (draw 2, empty dict → `[0, 2]`).\n\nEvery flip did O(1) work with at most one random call.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "imagined row of ids",
              values: [0, 1, 2, 3, 4, 5],
              window: { from: 0, to: 5 },
            },
            { kind: "hash", label: "swapped", entries: [], emptyHint: "cleared" },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 0, 0],
                [0, 0, 0],
              ],
            },
            {
              kind: "answer",
              label: "output",
              value: "[null, [0, 2], [1, 1], [1, 2], null, [0, 2]]",
              sub: "O(1) per flip · O(min(flips, mn)) space",
            },
          ],
        },
      ],
    },
  ],
};
