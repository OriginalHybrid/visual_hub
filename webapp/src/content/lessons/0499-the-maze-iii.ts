import type { Lesson } from "../../lib/types";

export const theMazeIII: Lesson = {
  question: 499,
  statement:
    "There is a ball in a maze with empty spaces `0` and walls `1`. The ball can roll up, down, left or right, but it keeps rolling until it hits a wall or falls into the hole. Once it stops you may choose the next direction. Given the `maze`, the ball's start `ball` and the `hole`, return the shortest instruction string (`u`, `d`, `l`, `r`) that drops the ball into the hole. If several strings are shortest, return the lexicographically smallest. Return `\"impossible\"` if the ball cannot reach the hole.",
  example: {
    input: "maze = [[0,0,0,0,0],[1,1,0,0,1],[0,0,0,0,0],[0,1,0,0,1],[0,1,0,0,0]], ball = [4,3], hole = [0,1]",
    output: '"lul"',
    explanation:
      'Both "lul" (left → up → left) and "ul" (up → left) travel 6 cells, but "lul" is lexicographically smaller because \'l\' < \'u\'.',
  },
  tags: ["Graph", "Shortest Path", "Heap (Priority Queue)", "Matrix"],
  approaches: [
    {
      id: "brute-force-dfs",
      name: "Brute force DFS",
      tagline: "Try every direction sequence, roll it out, and keep the best (distance, path) that reaches the hole.",
      time: "O(4^w)",
      space: "O(w)",
      pseudocode: [
        "best = None",
        "def roll(node, move):            # slide until a wall or the hole",
        "    step while the next cell is open",
        "    stop early if the hole is reached",
        "    return end, steps",
        "def dfs(node, dist, path, seen):",
        "    if node is the hole:",
        "        best = min(best, (dist, path))",
        "        return",
        "    for move in 'u', 'l', 'r', 'd':",
        "        end, steps = roll(node, move)",
        "        if steps > 0 and end not in seen:",
        "            dfs(end, dist + steps, path + move, seen + {end})",
        "dfs(ball, 0, '', {ball})",
        "return best[1] or \"impossible\"",
      ],
      code: `def find_shortest_way(maze, ball, hole):
    dirs = {'u': (-1, 0), 'l': (0, -1), 'r': (0, 1), 'd': (1, 0)}
    hole, best = tuple(hole), None

    def roll(node, move):
        (dr, dc), (r, c), steps = dirs[move], node, 0
        while 0 <= r+dr < len(maze) and 0 <= c+dc < len(maze[0]) and maze[r+dr][c+dc] == 0:
            r, c, steps = r+dr, c+dc, steps+1
            if (r, c) == hole:
                break
        return (r, c), steps

    def dfs(node, dist, path, seen):
        nonlocal best
        if node == hole:
            if best is None or (dist, path) < best:
                best = (dist, path)
            return
        for move in dirs:
            nxt, steps = roll(node, move)
            if steps and nxt not in seen:
                dfs(nxt, dist + steps, path + move, seen | {nxt})

    dfs(tuple(ball), 0, '', {tuple(ball)})
    return best[1] if best else "impossible"`,
      steps: [
        {
          title: "Start DFS at the ball",
          body:
            "`best` is still `None`: no route to the hole has been completed yet. The search starts at (4,3) with distance 0 and an empty instruction string.\n\n`seen` keeps the stop positions on the current path, so the search never rolls back onto itself.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: {
                "4,3": "active",
                "0,1": "found",
                "1,0": "muted",
                "1,1": "muted",
                "1,4": "muted",
                "3,1": "muted",
                "3,4": "muted",
                "4,1": "muted",
              },
              caption: "0 = open, 1 = wall · ball (4,3), hole (0,1)",
            },
            {
              kind: "vars",
              items: [
                { name: "dist", value: "0" },
                { name: "path", value: '""' },
                { name: "best", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Roll up: 4 cells to (0,3)",
          body:
            "Directions are tried in the order `u`, `l`, `r`, `d`. First move `'u'`: the ball slides up column 3 through (3,3), (2,3), (1,3) and stops at (0,3) at the top edge - 4 cells.\n\nNew distance: `0 + 4 = 4`.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "distance after rolling", left: "0", op: "+", right: "4", result: "4" },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: {
                "4,3": "active",
                "3,3": "visited",
                "2,3": "visited",
                "1,3": "visited",
                "0,3": "compare",
                "0,1": "found",
              },
            },
          ],
        },
        {
          title: "From (0,3), roll left into the hole",
          body:
            "Inside (0,3): `'u'` gives 0 steps (top edge) and is skipped. Next `'l'`: the ball slides through (0,2) and falls into the hole at (0,1) after 2 cells - rolling stops the moment the hole is reached.\n\nTotal distance: `4 + 2 = 6`.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "distance to the hole", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "0,3": "active", "0,2": "visited", "0,1": "found" },
            },
          ],
        },
        {
          title: 'First complete path: best = (6, "ul")',
          body:
            '`node` is the hole, so this branch is done. Compare `(6, "ul")` with `best`: it is `None`, so the pair is stored.\n\nEvery later path must now be shorter, or tie at 6 with a smaller string.',
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "dist", value: "6" },
                { name: "path", value: '"ul"' },
                { name: "best", value: '(6, "ul")', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Back at the ball: roll left",
          body:
            "Once the whole `'u'` branch is exhausted, the loop returns to the ball and tries `'l'`: 1 cell to (4,2), where the wall at (4,1) stops it.\n\nDistance `0 + 1 = 1`. Small, but `best` only compares complete `(distance, path)` pairs at the hole.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "distance after rolling", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "4,3": "active", "4,2": "compare", "0,1": "found" },
            },
          ],
        },
        {
          title: "From (4,2) roll up: 4 cells",
          body:
            "Column 2 is open all the way up, so the ball reaches (0,2) after 4 cells. New distance: `1 + 4 = 5`.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "distance after rolling", left: "1", op: "+", right: "4", result: "5" },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: {
                "4,2": "active",
                "3,2": "visited",
                "2,2": "visited",
                "1,2": "visited",
                "0,2": "compare",
                "0,1": "found",
              },
            },
          ],
        },
        {
          title: "From (0,2) roll left: 1 cell",
          body:
            "The hole is directly left of (0,2): 1 cell, distance `5 + 1 = 6`. Exactly a tie with `best`.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "distance to the hole", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "0,2": "active", "0,1": "found" },
            },
          ],
        },
        {
          title: "Tie at 6: compare the strings",
          body:
            'Equal distances fall through to the strings: `"lul" < "ul"` is True because `\'l\' < \'u\'`. So `best` is replaced.\n\nThis is why the brute force keeps the whole pair - keeping only the distance would leave the first path found.',
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: '"lul"',
              op: "<",
              right: '"ul"',
              result: "True",
              verdict: "match",
              verdictText: "equal distance, smaller string wins",
            },
            {
              kind: "vars",
              items: [
                { name: "best before", value: '(6, "ul")' },
                { name: "best after", value: '(6, "lul")', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best[1]",
          body:
            'The remaining branches only produce longer paths or equal ones with bigger strings, so `best` stays `(6, "lul")` and `best[1]` is returned.\n\nWorst case the search tries an exponential number of roll sequences - each stop can branch four ways.',
          pseudoLine: 15,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "winning route",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: {
                "4,3": "active",
                "4,2": "visited",
                "3,2": "visited",
                "2,2": "visited",
                "1,2": "visited",
                "0,2": "visited",
                "0,1": "found",
              },
            },
            { kind: "answer", label: "return", value: '"lul"', sub: "6 cells · l → u → l" },
          ],
        },
      ],
    },
    {
      id: "dijkstra-distance-only",
      name: "Dijkstra (distance only)",
      tagline: "A heap ordered by rolling distance finds the shortest way out - but equal distances are decided by insertion order, not by the string.",
      time: "O(max(r, c) · w log w)",
      space: "O(w²)",
      pseudocode: [
        "dist, path = {ball: 0}, {ball: ''}",
        "heap = [(0, ball)]",
        "while heap:",
        "    d, node = pop the smallest distance",
        "    if d > dist[node]: continue        # stale entry",
        "    if node is the hole: return path[node]",
        "    for move in 'u', 'l', 'r', 'd':",
        "        end, steps = roll(node, move)",
        "        cand = d + steps",
        "        if steps > 0 and cand < dist.get(end, inf):",
        "            dist[end] = cand",
        "            path[end] = path[node] + move",
        "            push (cand, end)",
        "return \"impossible\"",
      ],
      code: `import heapq

def find_shortest_way(maze, ball, hole):
    ball, hole = tuple(ball), tuple(hole)
    dirs = {'u': (-1, 0), 'l': (0, -1), 'r': (0, 1), 'd': (1, 0)}
    dist, path = {ball: 0}, {ball: ''}
    heap = [(0, ball)]
    while heap:
        d, node = heapq.heappop(heap)
        if d > dist[node]:
            continue
        if node == hole:
            return path[node]
        for move, (dr, dc) in dirs.items():
            r, c, steps = node[0], node[1], 0
            while 0 <= r+dr < len(maze) and 0 <= c+dc < len(maze[0]) and maze[r+dr][c+dc] == 0:
                r, c, steps = r+dr, c+dc, steps+1
                if (r, c) == hole:
                    break
            cand = d + steps
            if steps and cand < dist.get((r, c), float('inf')):
                dist[(r, c)] = cand
                path[(r, c)] = path[node] + move
                heapq.heappush(heap, (cand, (r, c)))
    return "impossible"`,
      steps: [
        {
          title: "dist, path and the heap",
          body:
            "Dijkstra keeps the best distance and string for every **stop position**, and a heap of `(distance, position)` entries so the closest stop is expanded first.\n\nAt the start only the ball is known: distance 0, empty string.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "4,3": "active", "0,1": "found" },
              caption: "ball (4,3), hole (0,1)",
            },
            { kind: "hash", label: "dist", entries: [{ key: "(4,3)", value: "0" }] },
            { kind: "array", label: "heap", values: ["(0, (4,3))"] },
            { kind: "vars", items: [{ name: "path[(4,3)]", value: '""' }] },
          ],
        },
        {
          title: "Pop the closest stop: (4,3)",
          body:
            "The smallest heap entry is `(0, (4,3))`. It is not stale (`0 == dist[(4,3)]`), and it is not the hole, so the ball expands from here.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "4,3": "active", "0,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "0" },
                { name: "node", value: "(4,3)" },
                { name: "heap after pop", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Roll four ways and relax",
          body:
            "From (4,3): up stops at (0,3) after 4 cells, left at (4,2) after 1, right at (4,4) after 1, down moves 0 cells and is skipped.\n\nCandidates are `d + steps` = 4, 1, 1 - all smaller than ∞, so all three stops get a distance, a string and a heap entry.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              label: "roll up",
              left: "0",
              op: "+",
              right: "4",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < ∞ → relax",
            },
            {
              kind: "vars",
              items: [
                { name: "roll left", value: "0 + 1 = 1 < ∞ → relax" },
                { name: "roll right", value: "0 + 1 = 1 < ∞ → relax" },
                { name: "roll down", value: "0 steps → skip", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,3)", value: "4 · 'u'" },
                { key: "(4,2)", value: "1 · 'l'" },
                { key: "(4,4)", value: "1 · 'r'" },
              ],
            },
            { kind: "array", label: "heap", values: ["(1, (4,2))", "(1, (4,4))", "(4, (0,3))"] },
          ],
        },
        {
          title: "Pop (4,2) at 1: roll up",
          body:
            "Rolling up column 2 gives 4 cells to (0,2): `1 + 4 = 5 < ∞`, so it is stored with path `'lu'`.\n\nRolling right reaches (4,4) after 2 cells: `1 + 2 = 3`, but (4,4) already has 1 - no update.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "roll up", left: "1", op: "+", right: "4", result: "5" },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "4,2": "active", "0,2": "compare", "4,4": "muted", "0,1": "found" },
            },
            { kind: "hash", label: "dist", entries: [{ key: "(0,2)", value: "5 · 'lu'", state: "new" }] },
            { kind: "array", label: "heap", values: ["(1, (4,4))", "(4, (0,3))", "(5, (0,2))"] },
          ],
        },
        {
          title: "Pop (4,4) at 1: roll left is worse",
          body:
            "From (4,4) the left roll travels 2 cells back to (4,2). Candidate: `1 + 2 = 3`. Compare with the stored 1: `3 < 1` is False, so nothing changes.\n\nThe strict check keeps `dist` minimal.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "3 is not < 1 → ignore",
            },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "4,4": "active", "4,2": "muted", "0,1": "found" },
            },
          ],
        },
        {
          title: "Pop (0,3) at 4: left reaches the hole",
          body:
            "Rolling left from (0,3) passes (0,2) and falls into the hole after 2 cells: `4 + 2 = 6 < ∞`, so the hole is stored with path `'ul'`.\n\nRight stores (0,4) at `4 + 1 = 5` with path `'ur'`; down returns to (4,3) at 8, worse than 0.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "roll left", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "0,3": "active", "0,2": "visited", "0,1": "found" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,1)", value: "6 · 'ul'", state: "new" },
                { key: "(0,4)", value: "5 · 'ur'", state: "new" },
              ],
            },
            { kind: "array", label: "heap", values: ["(5, (0,2))", "(5, (0,4))", "(6, (0,1))"] },
          ],
        },
        {
          title: "Pop (0,2) at 5: a tie is rejected",
          body:
            "The left roll reaches the hole in 1 cell: candidate `5 + 1 = 6`. The stored distance is already 6, and the code uses **strict** `<`: `6 < 6` is False, so the string `'lul'` is never written.\n\nBoth ways have distance 6, but this one is lexicographically smaller - and it is lost.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "<",
              right: "6",
              result: "False",
              verdict: "match",
              verdictText: "equal, not smaller → keep 'ul'",
            },
            { kind: "hash", label: "dist", entries: [{ key: "(0,1)", value: "6 · 'ul'", state: "found" }] },
            { kind: "vars", items: [{ name: "dropped", value: '"lul"', state: "muted" }] },
          ],
        },
        {
          title: 'Pop the hole → return "ul"',
          body:
            'The remaining entries expand without improving anything, then `(6, (0,1))` is popped. `node == hole`, so the function returns `path[(0,1)] = "ul"`.\n\nDistance is optimal, but the tie-break is wrong: the real answer is `"lul"`. The next approach fixes exactly this.',
          pseudoLine: 6,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: '"ul"', sub: "shortest distance 6 · not the smallest string" }],
        },
      ],
    },
    {
      id: "dijkstra-with-path",
      name: "Dijkstra with the path in the key",
      tagline: "Push (distance, path, position) into the heap - equal distances are then broken lexicographically for free.",
      time: "O(max(r, c) · w log w)",
      space: "O(w²)",
      pseudocode: [
        "heap = [(0, '', ball)]",
        "visited = set()",
        "while heap:",
        "    dist, path, node = pop smallest (distance, path)",
        "    if node in visited: continue",
        "    if node is the hole: return path",
        "    visited.add(node)",
        "    for move in 'u', 'l', 'r', 'd':",
        "        end, steps = roll(node, move)",
        "        if steps > 0:",
        "            push (dist + steps, path + move, end)",
        "return \"impossible\"",
      ],
      code: `import heapq

def find_shortest_way(maze, ball, hole):
    ball, hole = tuple(ball), tuple(hole)
    dirs = {'u': (-1, 0), 'l': (0, -1), 'r': (0, 1), 'd': (1, 0)}
    heap = [(0, '', ball)]
    visited = set()
    while heap:
        dist, path, node = heapq.heappop(heap)
        if node in visited:
            continue
        if node == hole:
            return path
        visited.add(node)
        for move, (dr, dc) in dirs.items():
            r, c, steps = node[0], node[1], 0
            while 0 <= r+dr < len(maze) and 0 <= c+dc < len(maze[0]) and maze[r+dr][c+dc] == 0:
                r, c, steps = r+dr, c+dc, steps+1
                if (r, c) == hole:
                    break
            if steps:
                heapq.heappush(heap, (dist + steps, path + move, (r, c)))
    return "impossible"`,
      steps: [
        {
          title: "Put the path inside the heap key",
          body:
            "Same Dijkstra on rolled stops, but each heap entry is the triple `(distance, path, position)`. Python compares tuples left to right, so equal distances are decided by the **string**.\n\n`visited` marks stops that are already final.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "4,3": "active", "0,1": "found" },
              caption: "ball (4,3), hole (0,1)",
            },
            { kind: "array", label: "heap", values: ["(0, '', (4,3))"] },
            { kind: "hash", label: "visited", entries: [], emptyHint: "empty - nothing popped yet" },
          ],
        },
        {
          title: "Pop (0, '', (4,3)) and roll",
          body:
            "The ball expands: up 4 cells to (0,3), left 1 to (4,2), right 1 to (4,4), down 0 (skipped).\n\nEach push carries its own string: `(1, 'l', (4,2))`, `(1, 'r', (4,4))`, `(4, 'u', (0,3))`.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            { kind: "calc", label: "roll left", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "roll up", value: "0 + 4 = 4 → push" },
                { name: "roll right", value: "0 + 1 = 1 → push" },
                { name: "roll down", value: "0 steps → skip", state: "muted" },
              ],
            },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "4,3": "active", "4,2": "compare", "4,4": "compare", "0,3": "compare", "0,1": "found" },
            },
            { kind: "array", label: "heap", values: ["(1, 'l', (4,2))", "(1, 'r', (4,4))", "(4, 'u', (0,3))"] },
          ],
        },
        {
          title: "Pop (1, 'l', (4,2)): roll up",
          body:
            "Up column 2: 4 cells to (0,2) → `1 + 4 = 5`, push `(5, 'lu', (0,2))`.\n\nRight: 2 cells to (4,4) → `1 + 2 = 3`, push `(3, 'lr', (4,4))` even though (4,4) is already in the heap at 1 - it will be skipped later.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            { kind: "calc", label: "roll up", left: "1", op: "+", right: "4", result: "5" },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "4,2": "active", "0,2": "compare", "4,3": "visited", "0,1": "found" },
            },
            {
              kind: "array",
              label: "heap",
              values: ["(1, 'r', (4,4))", "(3, 'lr', (4,4))", "(4, 'u', (0,3))", "(5, 'lu', (0,2))"],
            },
          ],
        },
        {
          title: "Pop (1, 'r', (4,4)): roll left",
          body:
            "Left from (4,4) travels 2 cells to (4,2): `1 + 2 = 3`, push `(3, 'rl', (4,2))`. Another duplicate - the heap does not check whether the stop is already final.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            { kind: "calc", label: "roll left", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "4,4": "active", "4,2": "visited", "4,3": "visited", "0,1": "found" },
            },
            {
              kind: "array",
              label: "heap",
              values: ["(3, 'lr', (4,4))", "(3, 'rl', (4,2))", "(4, 'u', (0,3))", "(5, 'lu', (0,2))"],
            },
          ],
        },
        {
          title: "Stale entries are skipped",
          body:
            "Pop `(3, 'lr', (4,4))`: (4,4) is in `visited` → continue. Then `(3, 'rl', (4,2))`: (4,2) is visited too.\n\nThe `visited` check is what makes these lazy pushes safe.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "(4,3)", value: "✓" },
                { key: "(4,2)", value: "✓" },
                { key: "(4,4)", value: "✓" },
              ],
            },
            { kind: "array", label: "heap", values: ["(4, 'u', (0,3))", "(5, 'lu', (0,2))"] },
            { kind: "vars", items: [{ name: "popped", value: "(3, 'lr', (4,4)) → skip", state: "muted" }] },
          ],
        },
        {
          title: "Pop (4, 'u', (0,3)): left reaches the hole",
          body:
            "Left passes (0,2) and falls into the hole after 2 cells: `4 + 2 = 6`, push `(6, 'ul', (0,1))`.\n\nRight stores `(5, 'ur', (0,4))`; down reaches (4,3) with 8 - a stale entry.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            { kind: "calc", label: "roll left", left: "4", op: "+", right: "2", result: "6" },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "0,3": "active", "0,2": "visited", "0,1": "found" },
            },
            {
              kind: "array",
              label: "heap",
              values: ["(5, 'lu', (0,2))", "(5, 'ur', (0,4))", "(6, 'ul', (0,1))", "(8, 'ud', (4,3))"],
            },
          ],
        },
        {
          title: "Pop (5, 'lu', (0,2)): the smaller tie",
          body:
            "Left is the hole in 1 cell: `5 + 1 = 6`, push `(6, 'lul', (0,1))`. The heap now holds **two** distance-6 entries for the hole.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            { kind: "calc", label: "roll left", left: "5", op: "+", right: "1", result: "6" },
            {
              kind: "matrix",
              label: "maze",
              rows: [
                [0, 0, 0, 0, 0],
                [1, 1, 0, 0, 1],
                [0, 0, 0, 0, 0],
                [0, 1, 0, 0, 1],
                [0, 1, 0, 0, 0],
              ],
              states: { "0,2": "active", "0,1": "found", "4,2": "visited" },
            },
            {
              kind: "array",
              label: "heap",
              values: [
                "(5, 'ur', (0,4))",
                "(6, 'lul', (0,1))",
                "(6, 'ul', (0,1))",
                "(7, 'lur', (0,4))",
                "(8, 'ud', (4,3))",
                "(9, 'lud', (4,2))",
              ],
            },
          ],
        },
        {
          title: "Tie at 6 → 'lul' pops first",
          body:
            "At equal distance the tuples compare their strings: `'lul' < 'ul'` because `'l' < 'u'`. So `(6, 'lul', (0,1))` is popped first, `node == hole`, and the function returns `'lul'`.\n\nPutting the path in the key is all the tie-breaking needed.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "'lul'",
              op: "<",
              right: "'ul'",
              result: "True",
              verdict: "match",
              verdictText: "same distance → smaller string first",
            },
            { kind: "answer", label: "return", value: '"lul"', sub: "6 cells · O(max(r, c) · w log w)" },
          ],
        },
      ],
    },
  ],
};
