import type { Lesson } from "../../lib/types";

const GRID = [
  [1, 0],
  [0, 1],
];

export const makingALargeIsland: Lesson = {
  question: 827,
  statement:
    "You are given an `n × n` binary grid. You may change at most one `0` to `1`. Return the size of the largest island after this operation - an island is a maximal group of `1`s connected 4-directionally (up, down, left, right).",
  example: {
    input: "grid = [[1,0],[0,1]]",
    output: "3",
    explanation: "Flipping either 0 joins all three 1s into one island of size 3.",
  },
  tags: ["Array", "Matrix", "Depth-First Search", "Breadth-First Search", "Union Find"],
  approaches: [
    {
      id: "try-every-flip",
      name: "Try every flip",
      tagline: "Flip each 0 in turn, flood the island it creates, keep the biggest.",
      time: "O((m·n)²)",
      space: "O(m·n)",
      pseudocode: [
        "flood(r, c):",
        "    if outside grid or grid[r][c] == 0 or seen: return 0",
        "    mark (r, c) seen",
        "    return 1 + flood of the 4 neighbours",
        "best = 0",
        "for each cell (r, c):",
        "    if grid[r][c] == 0:",
        "        grid[r][c] = 1                  # try the flip",
        "        best = max(best, flood(r, c))   # measure it",
        "        grid[r][c] = 0                  # undo",
        "return best or rows * cols            # all-ones grid",
      ],
      code: `def largest_island(grid):
    rows, cols = len(grid), len(grid[0])

    def flood(r, c, seen):
        if not (0 <= r < rows and 0 <= c < cols):
            return 0
        if grid[r][c] == 0 or (r, c) in seen:
            return 0
        seen.add((r, c))
        return 1 + sum(flood(r + dr, c + dc, seen)
                       for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)))

    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 0:
                grid[r][c] = 1
                best = max(best, flood(r, c, set()))
                grid[r][c] = 0
    return best or rows * cols`,
      steps: [
        {
          title: "First 0 found at (0,1)",
          body:
            "The most literal idea: every 0 is a candidate flip, so try them all and measure the island each flip creates.\n\nCells are scanned in reading order. `(0,0)` is already 1, so `(0,1)` is the first 0 - and `best` is still 0.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,1": "active" },
              caption: "reading order: (0,0), (0,1), (1,0), (1,1)",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Flip it: grid[0][1] = 1",
          body:
            "Set the cell to 1, just for this trial. The only island that can change is the one containing `(0,1)`, so the flood starts exactly there.\n\nThe grid to measure is now `[[1,1],[0,1]]`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid (flipped)",
              rows: [
                [1, 1],
                [0, 1],
              ],
              states: { "0,1": "active" },
              caption: "the trial flip is the active cell",
            },
          ],
        },
        {
          title: "flood(0,1): guards pass, count 1",
          body:
            "Inside `flood`, `(0,1)` is in bounds, its value is 1 and it is not yet seen - both guards pass. Mark it seen and start the count at 1.\n\nThen the four neighbours are tried in the order down, up, right, left.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid (flipped)",
              rows: [
                [1, 1],
                [0, 1],
              ],
              states: { "0,1": "visited" },
            },
            { kind: "vars", items: [{ name: "island size", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Two neighbours are land → 1 + 1 + 1",
          body:
            "Down is `(1,1) = 1`: count it. Up and right are outside the grid: 0. Left is `(0,0) = 1`: count it.\n\nEach counted neighbour adds 1 to the return value: `1 (start) + 1 + 1 = 3`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid (flipped)",
              rows: [
                [1, 1],
                [0, 1],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,1": "visited" },
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "island size after the flip",
            },
          ],
        },
        {
          title: "best = max(0, 3) = 3",
          body:
            "The trial island (3) beats the previous best (0), so `best` becomes 3.\n\nThen the flip is undone - the grid must be pristine for the next trial.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
            {
              kind: "calc",
              left: "max(0, 3)",
              op: "=",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "new best",
            },
          ],
        },
        {
          title: "Try (1,0): the flood is 3 again",
          body:
            "Undo `(0,1)` and flip `(1,0)` instead: `[[1,0],[1,1]]`. Flooding from `(1,0)` reaches `(0,0)` and `(1,1)` as well, so this trial is also `1 + 1 + 1 = 3`.\n\nThe whole flood had to run again - that is the cost of this approach.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid (second trial)",
              rows: [
                [1, 0],
                [1, 1],
              ],
              states: { "1,0": "visited", "0,0": "visited", "1,1": "visited" },
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "same size as before",
            },
          ],
        },
        {
          title: "No improvement: best stays 3",
          body:
            "`max(3, 3) = 3` - the second trial ties the first, so nothing changes. Every 0 costs a full flood, even when it merges nothing new.",
          pseudoLine: 9,
          codeLine: 18,
          note: {
            kind: "warn",
            title: "The cost",
            text: "With k zeros and m·n cells, this is k floods of up to m·n cells - quadratic in the grid size. The next approach labels each island once instead.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "trial", value: "3" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "No zeros are left, so the loop ends and `best or rows * cols` returns 3. The fallback only matters for an all-ones grid, where no flip is possible and `best` stays 0.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "found", "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O((m·n)²) time" },
          ],
        },
      ],
    },
    {
      id: "island-labeling",
      name: "Label islands once",
      tagline: "Flood each island a single time, store its area, then let every 0 just add up its neighbours' labels.",
      time: "O(m·n)",
      space: "O(m·n)",
      pseudocode: [
        "area, nxt = {}, 2",
        "for each cell (r, c):",
        "    if grid[r][c] == 1:",
        "        area[nxt] = label(r, c, nxt)     # flood, returns the size",
        "        nxt += 1",
        "best = max(area.values(), default=0)",
        "for each cell (r, c):",
        "    if grid[r][c] == 0:",
        "        near = {distinct island labels around (r, c)}",
        "        merged = 1 + sum(area[i] for i in near)",
        "        best = max(best, merged)",
        "return best",
      ],
      code: `def largest_island(grid):
    rows, cols = len(grid), len(grid[0])
    dirs = ((1, 0), (-1, 0), (0, 1), (0, -1))
    area, nxt = {}, 2

    def label(r, c, island):
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != 1:
            return 0
        grid[r][c] = island
        return 1 + sum(label(r + dr, c + dc, island) for dr, dc in dirs)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1:
                area[nxt] = label(r, c, nxt)
                nxt += 1

    best = max(area.values(), default=0)
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 0:
                near = {grid[r + dr][c + dc] for dr, dc in dirs
                        if 0 <= r + dr < rows and 0 <= c + dc < cols
                        and grid[r + dr][c + dc] > 1}
                best = max(best, 1 + sum(area[i] for i in near))
    return best`,
      steps: [
        {
          title: "(0,0) is land → label it",
          body:
            "Re-flooding for every 0 repeats the same work. Instead flood **once per island**: give each island an id and remember its size. A 0 then only needs the ids of its neighbours.\n\nLabels start at 2 so that 0 = water and 1 = unlabeled land stay distinguishable. The scan reaches `(0,0)` first: value 1, so it gets labelled.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: GRID,
              states: { "0,0": "active" },
              caption: "0 = water · 1 = unlabeled land · 2+ = island id",
            },
            { kind: "vars", items: [{ name: "nxt", value: "2" }] },
            { kind: "hash", label: "area", entries: [], emptyHint: "no islands sized yet" },
          ],
        },
        {
          title: "label(0,0,2) → area 1",
          body:
            "The helper writes id 2 into `(0,0)`, then recurses on the four neighbours: `(1,0)` and `(0,1)` are water, the other two are outside - each returns 0.\n\nThe call returns `1 + 0 = 1`, stored as `area[2] = 1`.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 0],
                [0, 1],
              ],
              states: { "0,0": "visited" },
            },
            { kind: "hash", label: "area", entries: [{ key: "2", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "nxt", value: "3" }] },
          ],
        },
        {
          title: "Next land at (1,1) → island 3",
          body:
            "The scan now skips `(0,0)` (it is 2, not 1) and finds `(1,1)`. Same story: its neighbours are water or outside, so `area[3] = 1` and `nxt` becomes 4.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 0],
                [0, 3],
              ],
              states: { "1,1": "visited" },
            },
            {
              kind: "hash",
              label: "area",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: "4" }] },
          ],
        },
        {
          title: "Baseline: best = max(1, 1) = 1",
          body:
            "Before flipping anything, the answer can be an existing island: take the largest area. Here both islands are size 1, so `best = 1`.\n\nOn an all-water grid `area` is empty and `default=0` keeps `max` from failing.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "vars", items: [{ name: "best", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Try (0,1): collect neighbour labels",
          body:
            "The second loop visits zeros. For `(0,1)` look at the four neighbours: left `(0,0)` is island 2, down `(1,1)` is island 3, up and right are outside the grid.\n\nThey go into a **set**, so an island touching the 0 twice would still be counted once: `near = {2, 3}`.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 0],
                [0, 3],
              ],
              states: { "0,1": "active", "0,0": "compare", "1,1": "compare" },
              caption: "the 0 under test, and the islands around it",
            },
            {
              kind: "hash",
              label: "near",
              entries: [
                { key: "2", value: "from (0,0)" },
                { key: "3", value: "from (1,1)" },
              ],
            },
          ],
        },
        {
          title: "Sum the sizes: 1 + 1 + 1 = 3",
          body:
            "The flipped cell itself is 1, plus the area of each **distinct** neighbour island: `1 + area[2] + area[3] = 1 + 1 + 1 = 3`.\n\nCompute the sum first - the comparison comes next.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [
            {
              kind: "hash",
              label: "area",
              entries: [
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "1", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "merged = 1 + area[2] + area[3]",
              left: "1 + 1",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "merged island size",
            },
          ],
        },
        {
          title: "best = max(1, 3) = 3",
          body: "The merged island beats the baseline, so `best` becomes 3.",
          pseudoLine: 11,
          codeLine: 25,
          visual: [
            {
              kind: "calc",
              left: "max(1, 3)",
              op: "=",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Try (1,0): same neighbours, no change",
          body:
            "The other 0 touches exactly the same islands, so `near = {2, 3}` and the merged size is again `1 + 1 + 1 = 3`. `max(3, 3)` stays 3.\n\nEvery 0 is now evaluated with at most four label lookups - no flood was repeated.",
          pseudoLine: 11,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [2, 0],
                [0, 3],
              ],
              states: { "1,0": "active", "0,0": "compare", "1,1": "compare" },
            },
            {
              kind: "hash",
              label: "near",
              entries: [
                { key: "2", value: "from (0,0)" },
                { key: "3", value: "from (1,1)" },
              ],
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-small",
              verdictText: "ties best 3 - no change",
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Each island was flooded once and each 0 summed at most four areas, so the whole grid is processed in O(m·n) work.\n\nThe answer is 3.",
          pseudoLine: 12,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "area (final)",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m·n) time · O(m·n) space" },
          ],
        },
      ],
    },
  ],
};
