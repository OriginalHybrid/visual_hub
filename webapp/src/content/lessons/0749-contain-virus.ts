import type { Lesson } from "../../lib/types";

export const containVirus: Lesson = {
  question: 749,
  statement:
    "An `m × n` grid holds a virus: `1` is infected, `0` is healthy. Each day you quarantine the infected region that threatens the most healthy cells by building walls around it, and every other region spreads to its neighbouring healthy cells. Return the total number of walls built before the virus is fully contained.",
  example: {
    input:
      "grid = [[0,1,0,0,0,0,0,1],[0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0]]",
    output: "10",
    explanation:
      "Day 1: the 2-cell region threatens 5 cells vs 4 for the tall one, so it is quarantined (5 walls) while the other spreads. Day 2: the remaining region is walled in for 5 more.",
  },
  tags: ["Array", "Depth-First Search", "Breadth-First Search", "Matrix", "Simulation"],
  approaches: [
    {
      id: "day-by-day",
      name: "Day-by-day simulation",
      tagline: "Literally replay the rules: find regions, measure their threats, quarantine the worst, spread the rest.",
      time: "O(days · m · n)",
      space: "O(m · n)",
      pseudocode: [
        "walls = 0",
        "while there are infected cells:",
        "    find every infected region (DFS)",
        "    for each region:",
        "        threat = set of healthy cells next to it",
        "        edges = number of walls around it",
        "    quarantine the region with the largest threat",
        "    walls += its edges",
        "    spread every other region into its threat cells",
        "return walls",
      ],
      code: `def contain_virus(grid):
    m, n = len(grid), len(grid[0])
    walls = 0
    while True:
        regions, seen = [], set()
        for r in range(m):
            for c in range(n):
                if grid[r][c] == 1 and (r, c) not in seen:
                    region, stack = [], [(r, c)]
                    seen.add((r, c))
                    while stack:
                        x, y = stack.pop()
                        region.append((x, y))
                        for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                            if (0 <= nx < m and 0 <= ny < n
                                    and grid[nx][ny] == 1 and (nx, ny) not in seen):
                                seen.add((nx, ny))
                                stack.append((nx, ny))
                    regions.append(region)
        if not regions:
            return walls
        threat, edges = [], []
        for region in regions:
            near = [(x+dx, y+dy) for x, y in region for dx, dy in ((1,0),(-1,0),(0,1),(0,-1))
                    if 0 <= x+dx < m and 0 <= y+dy < n and grid[x+dx][y+dy] == 0]
            threat.append(list(set(near)))
            edges.append(len(near))
        k = max(range(len(regions)), key=lambda i: len(threat[i]))
        walls += edges[k]
        for r, c in regions[k]:
            grid[r][c] = -1
        for i in range(len(regions)):
            if i != k:
                for r, c in threat[i]:
                    grid[r][c] = 1`,
      steps: [
        {
          title: "Three phases, every day",
          body:
            "`1` marks infected cells and `0` healthy ones. One day of the simulation has three phases: find every infected region, measure how many healthy cells each one threatens, then quarantine the worst region and let the others spread.\n\nThe loop repeats until no infected cell remains. This is the official 4 × 8 example - two separate regions on day 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              caption: "1 = infected · 0 = healthy",
            },
          ],
        },
        {
          title: "Flood fill region A",
          body:
            "Scanning row by row, the first unvisited infected cell is `(0, 1)`. A DFS collects its whole region: `(0, 1)` and `(1, 1)` - 2 cells.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,1": "active", "1,1": "active" },
              caption: "region A: 2 cells",
            },
          ],
        },
        {
          title: "Region A threatens 5 cells",
          body:
            "For each region the code lists every healthy neighbour of every cell: `(0,0), (0,2)` from the top cell and `(1,0), (1,2), (2,1)` from the bottom one - 5 distinct cells.\n\nThose are exactly the cells the region would infect tomorrow.",
          pseudoLine: 5,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: {
                "0,1": "active",
                "1,1": "active",
                "0,0": "compare",
                "0,2": "compare",
                "1,0": "compare",
                "1,2": "compare",
                "2,1": "compare",
              },
              caption: "threatened cells are outlined",
            },
            { kind: "vars", items: [{ name: "threat(A)", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Region A needs 5 walls",
          body:
            "The same neighbours counted as **edges** give the perimeter: 2 edges from `(0, 1)` plus 3 from `(1, 1)` = 5 walls.\n\nHere every threatened cell touches the region once, so edges = cells. They can differ when one healthy cell borders the region twice.",
          pseudoLine: 6,
          codeLine: 27,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: {
                "0,1": "active",
                "1,1": "active",
                "0,0": "compare",
                "0,2": "compare",
                "1,0": "compare",
                "1,2": "compare",
                "2,1": "compare",
              },
              caption: "5 borders around A",
            },
            { kind: "calc", label: "walls around A", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "Region B: 3 cells, 4 threatened",
          body:
            "The scan continues and floods the column-7 region: `(0,7), (1,7), (2,7)`. Its healthy neighbours are `(0,6), (1,6), (2,6), (3,7)` - 4 cells and 4 wall edges.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: {
                "0,7": "active",
                "1,7": "active",
                "2,7": "active",
                "0,6": "compare",
                "1,6": "compare",
                "2,6": "compare",
                "3,7": "compare",
              },
              caption: "region B: 3 cells · 4 threatened",
            },
            {
              kind: "vars",
              items: [
                { name: "threat(B)", value: "4", state: "found" },
                { name: "edges(B)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "5 beats 4: quarantine A",
          body:
            "Now the numbers decide. Region A threatens 5 cells, region B only 4, so `max` picks A - even though A is the *smaller* region.",
          pseudoLine: 7,
          codeLine: 28,
          note: {
            kind: "tip",
            title: "Size is not threat",
            text: "A compact region can border more healthy cells than a long thin one. The rule ranks by threatened cells, never by cell count.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,1": "found", "1,1": "found", "0,7": "active", "1,7": "active", "2,7": "active" },
              caption: "A is quarantined, B keeps spreading",
            },
            {
              kind: "calc",
              label: "threat(A) vs threat(B)",
              left: "5",
              op: ">",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "quarantine A",
            },
          ],
        },
        {
          title: "Seal A: walls = 5",
          body:
            "A's perimeter is added to the answer (`walls = 5`) and its cells are marked `-1`: walled off forever, they will never be scanned again.",
          pseudoLine: 8,
          codeLine: 29,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, 0, 1],
                [0, -1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,1": "out", "1,1": "out" },
              caption: "-1 = sealed behind a wall",
            },
            { kind: "vars", items: [{ name: "walls", value: "5", state: "found" }] },
          ],
        },
        {
          title: "B spreads into 4 cells",
          body:
            "Every region that was not quarantined infects its threatened cells: `(0,6), (1,6), (2,6), (3,7)` become 1. The walls around A stay put.",
          pseudoLine: 9,
          codeLine: 35,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, 1, 1],
                [0, -1, 0, 0, 0, 0, 1, 1],
                [0, 0, 0, 0, 0, 0, 1, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
              ],
              states: {
                "0,6": "active",
                "1,6": "active",
                "2,6": "active",
                "3,7": "active",
                "0,7": "visited",
                "1,7": "visited",
                "2,7": "visited",
              },
              caption: "day 1 is over",
            },
          ],
        },
        {
          title: "Day 2: measure the last region",
          body:
            "The spread cells merged with B into one 7-cell region. It threatens `(0,5), (1,5), (2,5), (3,6)` - 4 cells - but `(3,6)` borders it twice, so the perimeter is 5 edges.",
          pseudoLine: 5,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, 1, 1],
                [0, -1, 0, 0, 0, 0, 1, 1],
                [0, 0, 0, 0, 0, 0, 1, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
              ],
              states: {
                "0,6": "active",
                "0,7": "active",
                "1,6": "active",
                "1,7": "active",
                "2,6": "active",
                "2,7": "active",
                "3,7": "active",
                "0,5": "compare",
                "1,5": "compare",
                "2,5": "compare",
                "3,6": "compare",
              },
              caption: "one region left: 7 cells · 4 threatened · 5 edges",
            },
            {
              kind: "vars",
              items: [
                { name: "threat", value: "4" },
                { name: "edges", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Seal it: walls = 10",
          body:
            "It is the only region, so it is quarantined too: `walls = 5 + 5 = 10` and its cells become `-1`.",
          pseudoLine: 8,
          codeLine: 29,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, -1, -1],
                [0, -1, 0, 0, 0, 0, -1, -1],
                [0, 0, 0, 0, 0, 0, -1, -1],
                [0, 0, 0, 0, 0, 0, 0, -1],
              ],
              states: {
                "0,6": "out",
                "0,7": "out",
                "1,6": "out",
                "1,7": "out",
                "2,6": "out",
                "2,7": "out",
                "3,7": "out",
              },
            },
            { kind: "calc", label: "total walls", left: "5", op: "+", right: "5", result: "10", verdict: "match" },
          ],
        },
        {
          title: "Day 3: nothing left → return 10",
          body:
            "No infected cell remains, `regions` is empty and the function returns `walls`.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, -1, -1],
                [0, -1, 0, 0, 0, 0, -1, -1],
                [0, 0, 0, 0, 0, 0, -1, -1],
                [0, 0, 0, 0, 0, 0, 0, -1],
              ],
              caption: "no 1s left - every region is sealed",
            },
            { kind: "answer", label: "return", value: "10", sub: "5 walls around each region" },
          ],
        },
      ],
    },
    {
      id: "frontier-dfs",
      name: "Frontier sets in the flood fill",
      tagline: "Collect cells, threatened cells and wall edges during one DFS - no second scan of the grid.",
      time: "O(days · m · n)",
      space: "O(m · n)",
      pseudocode: [
        "walls = 0",
        "while True:",
        "    regions = []                    # each region: (cells, threat, edges)",
        "    for every unvisited infected cell:",
        "        flood fill from it",
        "        for every healthy neighbour:",
        "            threat.add(cell); edges += 1",
        "    if no regions: return walls",
        "    k = the region with the largest threat",
        "    walls += edges[k]",
        "    seal region k with -1",
        "    spread every other region into its threat cells",
      ],
      code: `def contain_virus(grid):
    m, n = len(grid), len(grid[0])
    walls = 0
    while True:
        seen, regions = set(), []
        for r in range(m):
            for c in range(n):
                if grid[r][c] == 1 and (r, c) not in seen:
                    cells, threat, edges = set(), set(), 0
                    stack = [(r, c)]
                    seen.add((r, c))
                    while stack:
                        x, y = stack.pop()
                        cells.add((x, y))
                        for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                            if not (0 <= nx < m and 0 <= ny < n):
                                continue
                            if grid[nx][ny] == 1 and (nx, ny) not in seen:
                                seen.add((nx, ny))
                                stack.append((nx, ny))
                            elif grid[nx][ny] == 0:
                                threat.add((nx, ny))
                                edges += 1
                    regions.append((cells, threat, edges))
        if not regions:
            return walls
        k = max(range(len(regions)), key=lambda i: len(regions[i][1]))
        walls += regions[k][2]
        for r, c in regions[k][0]:
            grid[r][c] = -1
        for i, (_, threat, _) in enumerate(regions):
            if i != k:
                for r, c in threat:
                    grid[r][c] = 1`,
      steps: [
        {
          title: "Record three things per region",
          body:
            "The flood fill no longer just collects cells: for each region it builds `cells` (a set), `threat` (the set of healthy cells next to it) and `edges` (how many wall segments surround it).\n\nPacking them into one tuple means the day logic never has to re-scan the grid to measure a region.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "cells", value: "infected cells" },
                { name: "threat", value: "healthy neighbours" },
                { name: "edges", value: "wall count" },
              ],
            },
          ],
        },
        {
          title: "Flood A: 5 edges, 5 threatened",
          body:
            "Start at `(0, 1)`. Each healthy neighbour is added to `threat` and increments `edges`: 2 edges from the first cell and 3 from `(1, 1)`.\n\n`threat` is a set, so a cell touched twice would still be stored once - here the 5 edges also hit 5 distinct cells.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: {
                "0,1": "active",
                "1,1": "active",
                "0,0": "compare",
                "0,2": "compare",
                "1,0": "compare",
                "1,2": "compare",
                "2,1": "compare",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "threat", value: "5", state: "found" },
                { name: "edges", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Region B: 3 cells, threat 4",
          body:
            "The row-major scan moves on and floods the column-7 region: 3 cells. Its neighbours `(0,6), (1,6), (2,6), (3,7)` give 4 entries in `threat` and 4 edges.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: {
                "0,7": "active",
                "1,7": "active",
                "2,7": "active",
                "0,6": "compare",
                "1,6": "compare",
                "2,6": "compare",
                "3,7": "compare",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "threat", value: "4" },
                { name: "edges", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Compare threats: 5 vs 4",
          body:
            "Both regions are measured, so now they can be compared: A threatens 5 cells, B only 4. `max` picks A.",
          pseudoLine: 9,
          codeLine: 27,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,1": "found", "1,1": "found", "0,7": "active", "1,7": "active", "2,7": "active" },
              caption: "A (2 cells) threatens more than B (3 cells)",
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "quarantine A",
            },
          ],
        },
        {
          title: "Seal A: walls = 5",
          body:
            "A's edges are added to `walls` and its cells become `-1`. Future scans simply skip them because they are no longer 1.",
          pseudoLine: 10,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, 0, 1],
                [0, -1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,1": "out", "1,1": "out" },
            },
            { kind: "vars", items: [{ name: "walls", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Spread B into 4 cells",
          body:
            "Every remaining region writes 1 into each cell of its `threat` set: `(0,6), (1,6), (2,6), (3,7)`.",
          pseudoLine: 12,
          codeLine: 34,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, 1, 1],
                [0, -1, 0, 0, 0, 0, 1, 1],
                [0, 0, 0, 0, 0, 0, 1, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
              ],
              states: { "0,6": "active", "1,6": "active", "2,6": "active", "3,7": "active" },
            },
          ],
        },
        {
          title: "Day 2: threat 4, edges 5",
          body:
            "The merged region has 7 cells. Its threatened cells are `(0,5), (1,5), (2,5), (3,6)` - 4 entries - but `(3,6)` touches the region twice, so `edges` reaches 5.\n\nThis is exactly why the two numbers are tracked separately.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, 1, 1],
                [0, -1, 0, 0, 0, 0, 1, 1],
                [0, 0, 0, 0, 0, 0, 1, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
              ],
              states: {
                "0,6": "active",
                "0,7": "active",
                "1,6": "active",
                "1,7": "active",
                "2,6": "active",
                "2,7": "active",
                "3,7": "active",
                "0,5": "compare",
                "1,5": "compare",
                "2,5": "compare",
                "3,6": "compare",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "threat", value: "4" },
                { name: "edges", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Seal it: walls = 10",
          body: "The only region is quarantined: `walls = 5 + 5 = 10`.",
          pseudoLine: 10,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, -1, -1],
                [0, -1, 0, 0, 0, 0, -1, -1],
                [0, 0, 0, 0, 0, 0, -1, -1],
                [0, 0, 0, 0, 0, 0, 0, -1],
              ],
              states: {
                "0,6": "out",
                "0,7": "out",
                "1,6": "out",
                "1,7": "out",
                "2,6": "out",
                "2,7": "out",
                "3,7": "out",
              },
            },
            { kind: "calc", label: "total walls", left: "5", op: "+", right: "5", result: "10", verdict: "match" },
          ],
        },
        {
          title: "Return 10",
          body: "The next day finds no region, so the loop ends and `walls = 10` is returned.",
          pseudoLine: 8,
          codeLine: 26,
          visual: [
            { kind: "answer", label: "return", value: "10", sub: "one DFS per region per day" },
          ],
        },
      ],
    },
    {
      id: "largest-threat-first",
      name: "Quarantine the biggest threat first",
      tagline: "Rank regions by threat size, seal the first, spread the rest - and only ever walk the infected cells.",
      time: "O(days · (k log k + f))",
      space: "O(k + f)",
      pseudocode: [
        "infected = set of all 1 cells",
        "walls = 0",
        "while infected:",
        "    collect regions from infected   # each: (cells, threat, edges)",
        "    sort regions by threat size, largest first",
        "    seal regions[0]: walls += edges, infected -= cells",
        "    for every other region:",
        "        spread into threat cells and add them to infected",
        "return walls",
      ],
      code: `def contain_virus(grid):
    m, n = len(grid), len(grid[0])
    infected = {(r, c) for r in range(m) for c in range(n) if grid[r][c] == 1}
    walls = 0
    while infected:
        seen, regions = set(), []
        for start in sorted(infected):
            if start in seen:
                continue
            cells, threat, edges = set(), set(), 0
            stack = [start]
            seen.add(start)
            while stack:
                x, y = stack.pop()
                cells.add((x, y))
                for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                    if not (0 <= nx < m and 0 <= ny < n):
                        continue
                    if grid[nx][ny] == 1 and (nx, ny) not in seen:
                        seen.add((nx, ny))
                        stack.append((nx, ny))
                    elif grid[nx][ny] == 0:
                        threat.add((nx, ny))
                        edges += 1
            regions.append((cells, threat, edges))
        regions.sort(key=lambda reg: len(reg[1]), reverse=True)
        cells, _, edges = regions[0]
        walls += edges
        for r, c in cells:
            grid[r][c] = -1
        infected -= cells
        for _, threat, _ in regions[1:]:
            for r, c in threat:
                grid[r][c] = 1
            infected |= threat
    return walls`,
      steps: [
        {
          title: "Track the infected cells",
          body:
            "Instead of scanning all `m · n` cells every day, keep the infected cells in a set and only walk those. Sealing removes cells from it; spreading adds them.\n\nHere `infected` starts with 5 cells.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: {
                "0,1": "active",
                "1,1": "active",
                "0,7": "active",
                "1,7": "active",
                "2,7": "active",
              },
            },
            { kind: "vars", items: [{ name: "infected", value: "5 cells" }] },
          ],
        },
        {
          title: "Day 1: threat sizes 5 and 4",
          body:
            "Flooding from `infected` finds the same two regions. This time we read their threat counts as plain numbers: A → 5, B → 4.",
          pseudoLine: 4,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,1": "active", "1,1": "active", "0,7": "visited", "1,7": "visited", "2,7": "visited" },
            },
            {
              kind: "hash",
              label: "regions (threat size)",
              entries: [
                { key: "A", value: "5", state: "active" },
                { key: "B", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Sort: A first",
          body:
            "`regions.sort(key=threat size, reverse=True)` orders them `[A(5), B(4)]`, so the largest threat is simply `regions[0]`.\n\nOn a tie the region discovered earlier stays first - the same tie-break as `max`.",
          pseudoLine: 5,
          codeLine: 26,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,1": "active", "1,1": "active", "0,7": "visited", "1,7": "visited", "2,7": "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "regions[0]", value: "A · threat 5", state: "found" },
                { name: "regions[1]", value: "B · threat 4" },
              ],
            },
          ],
        },
        {
          title: "Seal A: walls = 5",
          body:
            "`edges = 5` is added to `walls`, the cells are marked `-1`, and `infected` drops from 5 to 3 cells.",
          pseudoLine: 6,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, 0, 1],
                [0, -1, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
                [0, 0, 0, 0, 0, 0, 0, 0],
              ],
              states: { "0,1": "out", "1,1": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "walls", value: "5", state: "found" },
                { name: "infected", value: "3 cells" },
              ],
            },
          ],
        },
        {
          title: "Spread B: infected grows to 7",
          body:
            "The remaining regions spread: their threatened cells become 1 and join `infected` - `3 + 4 = 7` cells.",
          pseudoLine: 8,
          codeLine: 34,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, 1, 1],
                [0, -1, 0, 0, 0, 0, 1, 1],
                [0, 0, 0, 0, 0, 0, 1, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
              ],
              states: { "0,6": "active", "1,6": "active", "2,6": "active", "3,7": "active" },
            },
            { kind: "vars", items: [{ name: "infected", value: "7 cells" }] },
          ],
        },
        {
          title: "Day 2: measure the merged region",
          body:
            "One region of 7 cells: 4 threatened cells and 5 edges (cell `(3,6)` touches it twice).",
          pseudoLine: 4,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, 1, 1],
                [0, -1, 0, 0, 0, 0, 1, 1],
                [0, 0, 0, 0, 0, 0, 1, 1],
                [0, 0, 0, 0, 0, 0, 0, 1],
              ],
              states: {
                "0,6": "active",
                "0,7": "active",
                "1,6": "active",
                "1,7": "active",
                "2,6": "active",
                "2,7": "active",
                "3,7": "active",
                "0,5": "compare",
                "1,5": "compare",
                "2,5": "compare",
                "3,6": "compare",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "threat", value: "4" },
                { name: "edges", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Seal it: walls = 10",
          body: "Only one region remains, so it is `regions[0]`: `walls = 5 + 5 = 10`.",
          pseudoLine: 6,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [0, -1, 0, 0, 0, 0, -1, -1],
                [0, -1, 0, 0, 0, 0, -1, -1],
                [0, 0, 0, 0, 0, 0, -1, -1],
                [0, 0, 0, 0, 0, 0, 0, -1],
              ],
              caption: "the second region is sealed as well",
            },
            { kind: "calc", label: "total walls", left: "5", op: "+", right: "5", result: "10", verdict: "match" },
          ],
        },
        {
          title: "Return 10",
          body:
            "`infected` is empty, the while loop ends and `walls = 10` is returned.\n\nEach day costs only the infected cells (plus sorting them), not the whole grid.",
          pseudoLine: 9,
          codeLine: 36,
          visual: [
            { kind: "answer", label: "return", value: "10", sub: "days are bounded, so this is the reference O((mn)^(4/3))" },
          ],
        },
      ],
    },
  ],
};
