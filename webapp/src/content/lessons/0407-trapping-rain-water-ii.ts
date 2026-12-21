import type { CellState, Lesson } from "../../lib/types";

const exampleMap = [
  [1, 4, 7, 8, 8, 9],
  [2, 2, 3, 2, 1, 9],
  [8, 7, 3, 1, 2, 9],
  [8, 8, 3, 1, 2, 9],
  [8, 8, 8, 8, 8, 9],
];

const borderMuted: Record<string, CellState> = {
  "0,0": "muted", "0,1": "muted", "0,2": "muted", "0,3": "muted", "0,4": "muted", "0,5": "muted",
  "1,0": "muted", "1,5": "muted",
  "2,0": "muted", "2,5": "muted",
  "3,0": "muted", "3,5": "muted",
  "4,0": "muted", "4,1": "muted", "4,2": "muted", "4,3": "muted", "4,4": "muted", "4,5": "muted",
};

export const trappingRainWaterII: Lesson = {
  question: 407,
  statement:
    "Given an `m x n` integer matrix `heightMap` representing the height of each unit cell in a 2D elevation map, return the volume of water it can trap after raining. Water that reaches the edge of the map drains away, so only the interior can hold anything.",
  example: {
    input: "heightMap = [[1,4,7,8,8,9],[2,2,3,2,1,9],[8,7,3,1,2,9],[8,8,3,1,2,9],[8,8,8,8,8,9]]",
    output: "9",
    explanation: "Six inner cells hold water: 1 + 2 + 2 + 1 + 2 + 1 = 9.",
  },
  tags: ["Array", "Breadth-First Search", "Heap (Priority Queue)", "Matrix"],
  approaches: [
    {
      id: "per-cell-escape",
      name: "Per-cell escape search",
      tagline: "For every inner cell, find the lowest possible peak on any path to the border - that peak is its water level.",
      time: "O((mn)² log(mn))",
      space: "O(mn)",
      pseudocode: [
        "total = 0",
        "for each interior cell (i, j):",
        "    heap, seen = [(height[i][j], i, j)], {(i, j)}",
        "    while heap:",
        "        level, r, c = pop smallest",
        "        if (r, c) is on the border:",
        "            total += level - height[i][j]",
        "            break",
        "        for each in-bounds neighbour not seen:",
        "            push (max(level, height[neighbour]), neighbour)",
        "return total",
      ],
      code: `from heapq import heappush, heappop

def trap(heightMap):
    m, n = len(heightMap), len(heightMap[0])
    total = 0
    for i in range(1, m - 1):
        for j in range(1, n - 1):
            heap, seen = [(heightMap[i][j], i, j)], {(i, j)}
            while heap:
                level, r, c = heappop(heap)
                if r in (0, m - 1) or c in (0, n - 1):
                    total += level - heightMap[i][j]
                    break
                for x, y in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                    if 0 <= x < m and 0 <= y < n and (x, y) not in seen:
                        seen.add((x, y))
                        heappush(heap, (max(level, heightMap[x][y]), x, y))
    return total`,
      steps: [
        {
          title: "Only the inside can hold water",
          body:
            "Anything on the outer ring touches the edge of the map, so water there drains away. Only the 3 × 4 interior can trap water - 12 cells to check.\n\nFor each one we ask: what is the lowest possible peak along any path to the border? Water above that peak escapes, so the peak **is** the water level.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "heightMap",
              rows: exampleMap,
              states: {
                ...borderMuted,
                "1,1": "active", "1,2": "active", "1,3": "active", "1,4": "active",
                "2,1": "active", "2,2": "active", "2,3": "active", "2,4": "active",
                "3,1": "active", "3,2": "active", "3,3": "active", "3,4": "active",
              },
              caption: "grey ring = drains off the map · the 12 inner cells are searched",
            },
            { kind: "vars", items: [{ name: "m × n", value: "5 × 6" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "Start the search at (1,4)",
          body:
            "Cell (1,4) has height 1. The bottleneck search starts there: the heap holds `(level, row, col)` and always expands the **smallest** level, so the first border cell popped gives the cheapest escape.\n\nInitial frontier: `(1, 1, 4)`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,4": "active" }, caption: "searching the escape level of the cell at (1,4)" },
            { kind: "stack", label: "heap (level, r, c)", items: [{ value: "1 · (1,4)", state: "active" }], topLabel: "min · next pop" },
          ],
        },
        {
          title: "Pop the lowest level: 1",
          body:
            "Pop `(1, 1, 4)`: the current level is 1. Is it on the border? `r = 1` is not 0 or 4, and `c = 4` is not 0 or 5 - no. So the search keeps expanding from it.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,4": "active" } },
            {
              kind: "vars",
              items: [
                { name: "level", value: "1" },
                { name: "cell", value: "(1, 4)" },
                { name: "on border?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Push the four neighbours",
          body:
            "Each neighbour enters with `max(level, height)` - the peak on the path can only grow:\n\nTop (0,4): max(1, 8) = 8 · Right (1,5): max(1, 9) = 9 · Bottom (2,4): max(1, 2) = 2 · Left (1,3): max(1, 2) = 2.\n\nThe heap now offers a level-2 route first.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,4": "visited", "0,4": "compare", "1,5": "compare", "2,4": "compare", "1,3": "compare" } },
            {
              kind: "vars",
              items: [
                { name: "(0,4)", value: "max(1, 8) = 8" },
                { name: "(1,5)", value: "max(1, 9) = 9" },
                { name: "(2,4)", value: "max(1, 2) = 2" },
                { name: "(1,3)", value: "max(1, 2) = 2", state: "new" },
              ],
            },
            { kind: "stack", label: "heap", items: [{ value: "9 · (1,5)" }, { value: "8 · (0,4)" }, { value: "2 · (2,4)" }, { value: "2 · (1,3)", state: "active" }], topLabel: "min · next pop" },
          ],
        },
        {
          title: "Pop (1,3): push (1,2) at 3",
          body:
            "The smallest entry is `(2, 1, 3)`. Its neighbours enter with the same rule: (0,3) = 8 → max(2, 8) = 8; (1,2) = 3 → max(2, 3) = 3; (2,3) = 1 → max(2, 1) = 2.\n\nThe search level never goes down - it is the highest wall seen so far on the way in.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,4": "visited", "1,3": "active", "0,3": "compare", "1,2": "compare", "2,3": "compare" } },
            {
              kind: "vars",
              items: [
                { name: "(0,3)", value: "max(2, 8) = 8" },
                { name: "(1,2)", value: "max(2, 3) = 3", state: "new" },
                { name: "(2,3)", value: "max(2, 1) = 2" },
              ],
            },
          ],
        },
        {
          title: "The other level-2 cells pop",
          body:
            "The remaining level-2 entries - (2,3), (2,4), (3,3), (3,4) - pop as well. Each pushes its neighbours with `max(2, height)`: (2,2) and (3,2) enter at level 3, and border walls enter at 8 or 9.\n\nNo water has been decided yet: we are still mapping how high the terrain around each cell is.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "heightMap",
              rows: exampleMap,
              states: { ...borderMuted, "1,4": "visited", "1,3": "visited", "2,3": "visited", "2,4": "visited", "3,3": "visited", "3,4": "visited", "2,2": "compare", "3,2": "compare" },
              caption: "five level-2 cells visited · two new level-3 cells pushed",
            },
          ],
        },
        {
          title: "Pop (1,2) at level 3",
          body:
            "The smallest entry is now `(3, 1, 2)`. Not on the border, so it expands: (2,2) is already in the heap, and (1,1) = 2 enters with max(3, 2) = 3.\n\nNotice the level is 3 even though (1,1) is only 2 high - the 3 at (1,2) is the wall the path had to cross.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,2": "active", "1,1": "compare", "2,2": "compare", "3,2": "compare" } },
            { kind: "vars", items: [{ name: "popped", value: "3 · (1,2)" }, { name: "push (1,1)", value: "max(3, 2) = 3", state: "new" }] },
          ],
        },
        {
          title: "(1,1) enters the heap at 3",
          body:
            "Push `(max(3, 2), 1, 1) = (3, 1, 1)`. The heap now holds several level-3 entries, so the next pops all happen at level 3.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,2": "visited", "1,1": "compare" } },
            { kind: "stack", label: "heap", items: [{ value: "9 · walls" }, { value: "8 · walls" }, { value: "3 · (3,2)" }, { value: "3 · (2,2)" }, { value: "3 · (1,1)", state: "active" }], topLabel: "min · next pop" },
          ],
        },
        {
          title: "Pop (1,1): border (1,0) enters at 3",
          body:
            "Pop `(3, 1, 1)`. It is not on the border, so it expands: (0,1) = 4 → max(3, 4) = 4; (2,1) = 7 → 7; (1,0) = 2 → max(3, 2) = 3.\n\nThe border cell (1,0) is pushed like any other neighbour - it is only recognised when it pops.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,1": "active", "0,1": "compare", "2,1": "compare", "1,0": "compare" } },
            { kind: "vars", items: [{ name: "(0,1)", value: "max(3, 4) = 4" }, { name: "(2,1)", value: "max(3, 7) = 7" }, { name: "(1,0)", value: "max(3, 2) = 3", state: "new" }] },
          ],
        },
        {
          title: "Border pops at 3 → water = 2",
          body:
            "Pop `(3, 1, 0)`: `r = 1`, `c = 0` - it **is** on the border. The level 3 is the lowest peak on any escape path from (1,4), so the water above that cell is `3 − 1 = 2`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,0": "active", "1,4": "found" } },
            { kind: "calc", label: "cell (1,4)", left: "level 3", op: "−", right: "height 1", result: "2", verdict: "match", verdictText: "2 units of water" },
            { kind: "vars", items: [{ name: "total", value: "0 + 2 = 2", state: "new" }] },
          ],
        },
        {
          title: "Repeat for all 12 cells → 9",
          body:
            "The outer loops repeat the same search for every interior cell. Six of them trap water - 1 + 2 + 2 + 1 + 2 + 1 - and the rest find an escape level equal to their own height, so they add 0.\n\nCorrect, but each search can touch the whole grid: that is O((mn)² log(mn)).",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "heightMap",
              rows: exampleMap,
              states: { ...borderMuted, "1,3": "found", "1,4": "found", "2,3": "found", "2,4": "found", "3,3": "found", "3,4": "found" },
              caption: "green = cells that trap water",
            },
            { kind: "answer", label: "return", value: "9", sub: "1 + 2 + 2 + 1 + 2 + 1" },
          ],
        },
      ],
    },
    {
      id: "rising-water",
      name: "Rising water flood",
      tagline: "Pour the rain one level at a time: whatever a border flood cannot reach is under water by exactly one more unit.",
      time: "O(H · mn)",
      space: "O(mn)",
      pseudocode: [
        "total = 0",
        "for level in 1..max height:",
        "    flood from every border cell with height < level",
        "    total += dry cells with height < level",
        "return total",
      ],
      code: `def trap(heightMap):
    m, n = len(heightMap), len(heightMap[0])
    total = 0
    for level in range(1, max(map(max, heightMap)) + 1):
        wet = [[False] * n for _ in range(m)]
        stack = [(i, j) for i in range(m) for j in range(n)
                 if (i in (0, m-1) or j in (0, n-1)) and heightMap[i][j] < level]
        for r, c in stack:
            wet[r][c] = True
        while stack:
            r, c = stack.pop()
            for x, y in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                if 0 <= x < m and 0 <= y < n and not wet[x][y] and heightMap[x][y] < level:
                    wet[x][y] = True
                    stack.append((x, y))
        total += sum(1 for i in range(m) for j in range(n)
                     if heightMap[i][j] < level and not wet[i][j])
    return total`,
      steps: [
        {
          title: "Raise the water one unit at a time",
          body:
            "Imagine the rain level rising. At level `L`, water can flow in from outside through any border cell lower than `L`, and it spreads to neighbours lower than `L`.\n\nAny cell lower than `L` that stays **dry** holds one unit of water at this level. Summing over all levels gives the total.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap },
            { kind: "vars", items: [{ name: "level", value: "1" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "Level 2: only (0,0) floods",
          body:
            "Level 1 adds nothing - no cell is lower than 1. At level 2 the only border cell below 2 is (0,0) = 1. The flood starts there and stops immediately: its neighbours are 4 and 2, not lower than 2.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "heightMap",
              rows: exampleMap,
              states: {
                "0,0": "visited",
                "1,4": "active", "2,3": "active", "3,3": "active",
                "0,1": "muted", "0,2": "muted", "0,3": "muted", "0,4": "muted", "0,5": "muted",
                "1,0": "muted", "1,1": "muted", "1,2": "muted", "1,3": "muted", "1,5": "muted",
                "2,0": "muted", "2,1": "muted", "2,2": "muted", "2,4": "muted", "2,5": "muted",
                "3,0": "muted", "3,1": "muted", "3,2": "muted", "3,4": "muted", "3,5": "muted",
                "4,0": "muted", "4,1": "muted", "4,2": "muted", "4,3": "muted", "4,4": "muted", "4,5": "muted",
              },
              caption: "level 2 · wet = drains, green = dry and lower than 2, grey = wall",
            },
          ],
        },
        {
          title: "Count the dry cells: 3",
          body:
            "Three cells are lower than 2 yet dry: (1,4), (2,3), (3,3) - each holds one unit at this level. `total = 0 + 3 = 3`.\n\nThe count happens **before** adding, so the bookkeeping is exact.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "heightMap",
              rows: exampleMap,
              states: { "0,0": "visited", "1,4": "found", "2,3": "found", "3,3": "found" },
              caption: "three trapped cells at level 2",
            },
            { kind: "vars", items: [{ name: "dry below 2", value: "3" }, { name: "total", value: "0 + 3 = 3", state: "new" }] },
          ],
        },
        {
          title: "Level 3: the flood reaches (1,1)",
          body:
            "Now border cells below 3 are (0,0) = 1 and (1,0) = 2. From (1,0) the flood enters (1,1) = 2 and stops - 3, 7 and 4 are all too high.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "heightMap",
              rows: exampleMap,
              states: {
                "0,0": "visited", "1,0": "visited", "1,1": "visited",
                "1,3": "active", "1,4": "active", "2,3": "active", "2,4": "active", "3,3": "active", "3,4": "active",
                "0,1": "muted", "0,2": "muted", "0,3": "muted", "0,4": "muted", "0,5": "muted",
                "1,2": "muted", "1,5": "muted",
                "2,0": "muted", "2,1": "muted", "2,2": "muted", "2,5": "muted",
                "3,0": "muted", "3,1": "muted", "3,2": "muted", "3,5": "muted",
                "4,0": "muted", "4,1": "muted", "4,2": "muted", "4,3": "muted", "4,4": "muted", "4,5": "muted",
              },
              caption: "level 3 · the flood has grown by one cell",
            },
          ],
        },
        {
          title: "Count again: 6 → total 9",
          body:
            "Six cells are below 3 and still dry - the six 1s and 2s inside: (1,3), (1,4), (2,3), (2,4), (3,3), (3,4).\n\n`total = 3 + 6 = 9`.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "heightMap",
              rows: exampleMap,
              states: { "0,0": "visited", "1,0": "visited", "1,1": "visited", "1,3": "found", "1,4": "found", "2,3": "found", "2,4": "found", "3,3": "found", "3,4": "found" },
            },
            { kind: "calc", label: "total", left: "3", op: "+", right: "6", result: "9", verdict: "match", verdictText: "water so far" },
          ],
        },
        {
          title: "Level 4: the basin opens",
          body:
            "At level 4 the flood finally crosses the 3 at (1,2) - the path 1 → 2 → 2 → 3 is all below 4. From there it spreads through the whole inner basin, so every cell below 4 becomes wet.\n\nDry cells below 4: 0. `total` stays 9.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "heightMap",
              rows: exampleMap,
              states: {
                "0,0": "visited", "1,0": "visited", "1,1": "visited", "1,2": "visited", "1,3": "visited", "1,4": "visited",
                "2,2": "visited", "2,3": "visited", "2,4": "visited", "3,2": "visited", "3,3": "visited", "3,4": "visited",
              },
              caption: "level 4 · everything below 4 is connected to the border",
            },
            { kind: "vars", items: [{ name: "dry below 4", value: "0" }, { name: "total", value: "9" }] },
          ],
        },
        {
          title: "Higher levels add nothing → 9",
          body:
            "For every level above 4 the flood only covers cells it already covered, so no dry cell below the level remains. The loop ends at the maximum height 9.\n\nThe answer is 9 - the same volume, computed one level at a time.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,3": "found", "1,4": "found", "2,3": "found", "2,4": "found", "3,3": "found", "3,4": "found" } },
            { kind: "answer", label: "return", value: "9", sub: "3 units at level 2 + 6 units at level 3" },
          ],
        },
      ],
    },
    {
      id: "min-heap-boundary",
      name: "Min-heap boundary BFS",
      tagline: "Always process the lowest boundary cell first: when its neighbour is lower, the boundary level is exactly the water above it.",
      time: "O(mn log(mn))",
      space: "O(mn)",
      pseudocode: [
        "visited = border cells",
        "heap = border cells by height",
        "total = 0",
        "while heap:",
        "    level, r, c = pop smallest",
        "    for each neighbour not visited:",
        "        total += max(0, level - height[neighbour])",
        "        push (max(level, height[neighbour]), neighbour)",
        "return total",
      ],
      code: `from heapq import heappush, heappop

def trap(heightMap):
    m, n = len(heightMap), len(heightMap[0])
    visited = [[False] * n for _ in range(m)]
    heap = []
    for i in range(m):
        for j in range(n):
            if i in (0, m - 1) or j in (0, n - 1):
                visited[i][j] = True
                heappush(heap, (heightMap[i][j], i, j))
    total = 0
    while heap:
        level, r, c = heappop(heap)
        for x, y in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= x < m and 0 <= y < n and not visited[x][y]:
                visited[x][y] = True
                total += max(0, level - heightMap[x][y])
                heappush(heap, (max(level, heightMap[x][y]), x, y))
    return total`,
      steps: [
        {
          title: "Seed the heap with the boundary",
          body:
            "The outer ring is the initial wall - water can always escape there. Put all 18 border cells in a min-heap keyed by height, marked visited.\n\nThe smallest border height is 1 at (0,0), so that pops first.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: borderMuted, caption: "the whole outer ring is the starting boundary" },
            { kind: "stack", label: "boundary min-heap", items: [{ value: "9 · (0,5)" }, { value: "8 · (0,3)" }, { value: "4 · (0,1)" }, { value: "2 · (1,0)" }, { value: "1 · (0,0)", state: "active" }], topLabel: "min · next pop" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pop 1 at (0,0): no way in",
          body:
            "Pop the lowest wall `(1, 0, 0)`. Its in-bounds neighbours (0,1) and (1,0) are boundary cells already in the heap, so nothing new is pushed.\n\nNext pop: level 2 at (1,0).",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "0,0": "active" } },
            { kind: "stack", label: "boundary min-heap", items: [{ value: "9 · (0,5)" }, { value: "8 · (0,3)" }, { value: "4 · (0,1)" }, { value: "2 · (1,0)", state: "active" }], topLabel: "min · next pop" },
          ],
        },
        {
          title: "Pop 2 at (1,0) → (1,1): 2 − 2 = 0",
          body:
            "The wall is level 2 at (1,0). Its unvisited neighbour (1,1) has height 2, so the water above it would be `2 − 2 = 0`.\n\nIt is pushed with `max(2, 2) = 2` - the boundary height never drops.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,0": "active", "1,1": "compare" } },
            { kind: "calc", label: "cell (1,1)", left: "2", op: "−", right: "2", result: "0", verdictText: "no water" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pop 2 at (1,1): walls of 7 and 3",
          body:
            "Now the lowest wall is (1,1) at level 2. Neighbours: (2,1) = 7 → `2 − 7 = −5`, so 0 water, pushed as 7; (1,2) = 3 → `2 − 3 = −1`, so 0 water, pushed as 3.\n\nNegative differences are clamped by `max(0, ...)`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,1": "active", "2,1": "compare", "1,2": "compare" } },
            { kind: "calc", label: "cell (2,1)", left: "2", op: "−", right: "7", result: "−5", verdict: "too-small", verdictText: "below 0 → no water" },
            { kind: "vars", items: [{ name: "total", value: "0" }, { name: "push", value: "7, then 3" }] },
          ],
        },
        {
          title: "Pop 3 at (1,2) → (1,3) fills 1",
          body:
            "The lowest wall is now level 3 at (1,2). Neighbour (2,2) = 3 → 0 water, pushed as 3. Neighbour (1,3) = 2 → `3 − 2 = 1` unit of water, and it is pushed as `max(3, 2) = 3`.\n\n`total` becomes 1.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,2": "active", "2,2": "compare", "1,3": "found" } },
            { kind: "calc", label: "cell (1,3)", left: "3", op: "−", right: "2", result: "1", verdict: "match", verdictText: "1 unit trapped" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Pop 3 at (1,3) → two cells fill 2",
          body:
            "Level 3 at (1,3) opens two neighbours: (2,3) = 1 → `3 − 1 = 2`, total 3; (1,4) = 1 → `3 − 1 = 2`, total 5.\n\nBoth are pushed as level 3: the wall around them is 3, not 1.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,3": "active", "2,3": "found", "1,4": "found" } },
            { kind: "calc", label: "each cell", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Pop 3 at (1,4) → (2,4) fills 1",
          body:
            "Level 3 at (1,4): neighbour (2,4) = 2 → `3 − 2 = 1`, `total = 6`. Its other neighbours were already visited.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "1,4": "active", "2,4": "found" } },
            { kind: "calc", label: "cell (2,4)", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Pop 3 at (2,2) → (3,2) is a wall",
          body:
            "The next level-3 entry is (2,2). Neighbour (3,2) = 3 → `3 − 3 = 0`: no water, and it is pushed as 3.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "2,2": "active", "3,2": "compare" } },
            { kind: "calc", label: "cell (3,2)", left: "3", op: "−", right: "3", result: "0", verdictText: "no water" },
            { kind: "vars", items: [{ name: "total", value: "6" }] },
          ],
        },
        {
          title: "Pop 3 at (2,3) → (3,3) fills 2",
          body: "Level 3 at (2,3): neighbour (3,3) = 1 → `3 − 1 = 2`, `total = 8`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "2,3": "active", "3,3": "found" } },
            { kind: "calc", label: "cell (3,3)", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "total", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Pop 3 at (2,4) → (3,4) fills 1",
          body: "Level 3 at (2,4): neighbour (3,4) = 2 → `3 − 2 = 1`, `total = 9`.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "heightMap", rows: exampleMap, states: { ...borderMuted, "2,4": "active", "3,4": "found" } },
            { kind: "calc", label: "cell (3,4)", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "9", state: "new" }] },
          ],
        },
        {
          title: "The rest are walls → 9",
          body:
            "One last useful pop: (3,2) at level 3 pushes (3,1) = 8 with `3 − 8 < 0` → 0 water. After that every remaining pop is a wall of 4, 7, 8 or 9 whose neighbours are all visited.\n\nEvery cell entered the heap once, each heap operation is O(log(mn)) - this is the optimal approach.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "heightMap",
              rows: exampleMap,
              states: { ...borderMuted, "1,3": "found", "1,4": "found", "2,3": "found", "2,4": "found", "3,3": "found", "3,4": "found" },
            },
            { kind: "answer", label: "return", value: "9", sub: "O(mn log(mn)) time · O(mn) space" },
          ],
        },
      ],
    },
  ],
};
