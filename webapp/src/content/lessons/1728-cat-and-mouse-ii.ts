import type { Lesson } from "../../lib/types";

export const catAndMouseII: Lesson = {
  question: 1728,
  statement:
    "Two players share a `grid`: the mouse at `M` wants the food `F`, and the cat at `C` wants to catch it. The mouse moves first, and on a turn a player may stay or slide 1 to its jump distance in a straight line, without crossing `#`. The mouse wins by reaching `F`, the cat wins by landing on the mouse or on `F`, and an endless game is a draw - so return `true` only if the mouse can force a win.",
  example: {
    input:
      'grid = ["####F", "#C...", "M...."], catJump = 1, mouseJump = 2',
    output: "true",
    explanation:
      "The mouse must jump to (2,2) first: every cat reply from there loses, and the mouse reaches F two jumps later.",
  },
  tags: ["Dynamic Programming", "BFS", "Graph Theory", "Game Theory", "Memoization"],
  approaches: [
    {
      id: "brute-force-search",
      name: "Brute-force game search",
      tagline: "Try every line of play: the mouse needs one winning line, the cat must lose them all.",
      time: "Exponential (branching^states)",
      space: "O(cells²) recursion depth",
      pseudocode: [
        "read the grid, build each player's moves",
        "def dfs(m, c, turn):",
        "    if m == food: return True",
        "    if c == food or c == m: return False",
        "    if (m, c, turn) is on the path: return False   # loop = draw",
        "    if turn == MOUSE:",
        "        return any win over the mouse's moves",
        "    return all wins over the cat's moves",
        "return dfs(mouse, cat, MOUSE)",
      ],
      code: `def can_mouse_win(grid, catJump, mouseJump):
    food, mouse, cat = find_symbols(grid)
    mm, cm = all_moves(grid, mouseJump), all_moves(grid, catJump)
    path = set()

    def dfs(m, c, turn):
        if m == food:
            return True
        if c == food or c == m:
            return False
        if (m, c, turn) in path:          # a loop: draw, not a win
            return False
        path.add((m, c, turn))
        if turn == MOUSE:
            win = any(dfs(nm, c, CAT) for nm in mm[m])
        else:
            win = all(dfs(m, nc, MOUSE) for nc in cm[c])
        path.remove((m, c, turn))
        return win

    return dfs(mouse, cat, MOUSE)`,
      steps: [
        {
          title: "A board, two players, one food",
          body:
            "Every cell is a position: the mouse starts at `(2,0)`, the cat at `(1,1)`, and the food `F` sits at `(0,4)`. On a turn a player may stay or slide 1 to its jump distance in a straight line - walls stop the slide.\n\nThe mouse moves first. `dfs` answers exactly one question: can the mouse force a win from here?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                ["M", ".", ".", ".", "."],
              ],
              states: { "2,0": "active", "0,4": "found" },
              caption: "accent = mouse start · mint = food · the cat is the C",
            },
            {
              kind: "vars",
              items: [
                { name: "catJump", value: "1" },
                { name: "mouseJump", value: "2" },
                { name: "turn", value: "MOUSE" },
              ],
            },
          ],
        },
        {
          title: "The mouse has three moves",
          body:
            "From `(2,0)` with `mouseJump = 2` the mouse can stay, step right once, or jump two right: `(2,0)`, `(2,1)`, `(2,2)`. Up is a wall and left is the edge, so nothing else is legal.\n\n`any(...)` tries these in order and stops at the first one that wins.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                ["M", ".", ".", ".", "."],
              ],
              states: { "2,0": "active", "2,1": "active", "2,2": "active" },
              caption: "the three candidate cells for the mouse",
            },
            {
              kind: "vars",
              items: [
                { name: "turn", value: "MOUSE" },
                { name: "tried", value: "0 of 3" },
              ],
            },
          ],
        },
        {
          title: "Stay branch: the cat says no",
          body:
            "First the mouse stays at `(2,0)`, so it is the cat's turn. The cat has three replies: `(1,1)`, `(1,2)`, `(2,1)`.\n\nAt a cat turn the mouse needs **every** reply to be a win. It is not: `(1,2)` is a cat win, so `all(...)` fails and the branch returns `False`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                ["M", ".", ".", ".", "."],
              ],
              states: { "2,0": "out", "1,2": "active" },
              caption: "grey = the branch dies · accent = one cat reply that wins",
            },
            {
              kind: "vars",
              items: [
                { name: "branch", value: "stay (2,0)" },
                { name: "result", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(2,1) branch: the cat pounces",
          body:
            "The mouse tries the next move and steps onto `(2,1)`. Now the cat moves from `(1,1)` - and it can move right onto the mouse.\n\nThe very first check of `dfs` is `c == m`: the cat landed on the mouse, so this branch returns `False` at once.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                [".", "M", ".", ".", "."],
              ],
              states: { "2,1": "out", "1,1": "active" },
              caption: "the cat can step from (1,1) onto the mouse at (2,1)",
            },
            {
              kind: "vars",
              items: [
                { name: "branch", value: "(2,1)" },
                { name: "result", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "(2,2) branch wins",
          body:
            "Third try: the mouse jumps two right to `(2,2)`. From there the cat's three replies - `(2,1)`, `(1,1)`, `(1,2)` - are all mouse wins.\n\nSo `all(...)` is `True` for this subtree and the mouse's `any(...)` returns `True`: a winning move was found.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                [".", ".", "M", ".", "."],
              ],
              states: { "2,2": "found", "2,1": "active", "1,1": "active", "1,2": "active" },
              caption: "mint = the winning mouse move · accent = every cat reply loses",
            },
            {
              kind: "vars",
              items: [
                { name: "branch", value: "(2,2)" },
                { name: "result", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Following the win to F",
          body:
            "The search still has to walk the winning line. Against the cat's most stubborn defence: cat `(2,1)`, mouse `(2,4)`, cat `(2,2)` - and then the mouse jumps up two cells onto the food at `(0,4)`.\n\n`m == food` is the first check of the next call, so the line ends in `True`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "M"],
                ["#", ".", ".", ".", "."],
                [".", ".", "C", ".", "."],
              ],
              states: { "0,4": "found", "2,2": "active" },
              caption: "five plies: mouse (2,2) → cat (2,1) → mouse (2,4) → cat (2,2) → mouse (0,4)",
            },
            {
              kind: "vars",
              items: [
                { name: "plies", value: "5" },
                { name: "result", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: true",
          body:
            "The first winning move is `(2,2)`, and the search returns `True`.\n\nThe price is hidden in the tree: with no memory, the same position is explored again for every move order that reaches it - and that count explodes on bigger boards.",
          pseudoLine: 9,
          codeLine: 21,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "Every (mouse, cat, turn) position can be reached by many move orders, and each is re-searched from scratch. On this 3×5 board it already burns millions of calls without finishing - that is what the next approach fixes.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "M"],
                ["#", ".", ".", ".", "."],
                [".", ".", "C", ".", "."],
              ],
              states: { "0,4": "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "the mouse can force a win" },
          ],
        },
      ],
    },
    {
      id: "memoized-minimax",
      name: "Memoized minimax",
      tagline: "Same game tree, but cache every (mouse, cat, turn, plies left) - it is a DAG, not a tree.",
      time: "O(cells⁴ · moves)",
      space: "O(cells⁴)",
      pseudocode: [
        "limit = 2 * cells * cells          # a longer play must repeat a state",
        "dfs(m, c, turn, left) with memo:",
        "    if m == food: return True",
        "    if c == food or c == m: return False",
        "    if left == 0: return False     # loop = draw, not a win",
        "    if turn == MOUSE:",
        "        for each mouse move: if a child wins, return True",
        "        return False",
        "    for each cat move: if a child loses, return False",
        "    return True",
        "return dfs(mouse, cat, MOUSE, limit)",
      ],
      code: `from functools import lru_cache

def can_mouse_win(grid, catJump, mouseJump):
    food, mouse, cat = find_symbols(grid)
    mm, cm = all_moves(grid, mouseJump), all_moves(grid, catJump)
    limit = 2 * len(mm) * len(mm)      # 2 * cells^2 plies

    @lru_cache(maxsize=None)
    def dfs(m, c, turn, left):
        if m == food:
            return True
        if c == food or c == m:
            return False
        if left == 0:                 # a loop: draw, not a win
            return False
        if turn == MOUSE:
            for nm in mm[m]:
                if dfs(nm, c, CAT, left - 1):
                    return True
            return False
        for nc in cm[c]:
            if not dfs(m, nc, MOUSE, left - 1):
                return False
        return True

    return dfs(mouse, cat, MOUSE, limit)`,
      steps: [
        {
          title: "Bound the game, then cache",
          body:
            "A position is `(mouse cell, cat cell, turn)`: `10 × 10 × 2 = 200` of them here (only free cells matter). A play longer than that must repeat a position, and a repeat can loop forever - a draw, which is not a mouse win.\n\nSo `2 × 10² = 200` plies is a safe horizon, and every `(m, c, turn, plies left)` subproblem can be remembered.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                ["M", ".", ".", ".", "."],
              ],
              states: { "2,0": "active", "1,1": "active", "0,4": "found" },
              caption: "10 free cells → 10 · 10 · 2 = 200 positions",
            },
            {
              kind: "calc",
              label: "horizon = 2 · positions",
              left: "2",
              op: "×",
              right: "10 × 10",
              result: "200",
              verdictText: "plies is enough",
            },
          ],
        },
        {
          title: "Mouse turn: try staying",
          body:
            "`dfs` starts with `left = 200`. The mouse tries its moves in order - staying at `(2,0)` first - and after that ply the cat answers with `left = 199`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                ["M", ".", ".", ".", "."],
              ],
              states: { "2,0": "active" },
              caption: "stay is the first branch",
            },
            {
              kind: "vars",
              items: [
                { name: "turn", value: "MOUSE" },
                { name: "left after move", value: "199" },
              ],
            },
          ],
        },
        {
          title: "Cat turn: one bad reply kills it",
          body:
            "The cat answers at `left = 199` by moving to `(1,2)`. That position - mouse `(2,0)`, cat `(1,2)`, mouse to move, `left = 198` - is a cat win. At a cat turn the mouse needs all replies to win, so the cat loop hits a losing child and returns `False`.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", ".", "C", ".", "."],
                ["M", ".", ".", ".", "."],
              ],
              states: { "2,0": "out", "1,2": "active" },
              caption: "one cat reply that wins is enough to refute the branch",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "198" },
                { name: "branch", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Next move: the cat pounces",
          body:
            "Backtrack and try `(2,1)`: the cat is one step away and lands on the mouse. `c == m` ends the branch immediately, no matter how many plies are left.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                [".", "M", ".", ".", "."],
              ],
              states: { "2,1": "out", "1,1": "active" },
              caption: "the cat steps onto the mouse",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "199" },
                { name: "result", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The winning move gets cached",
          body:
            "The mouse jumps to `(2,2)`. Every cat reply from there is a mouse win, so the mouse loop returns `True` at its first winning move - and `@lru_cache` keeps the answers for the whole subtree, including `((2,2),(1,1),CAT)` at `left = 199`.\n\nAny later visit to those positions is instant.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                [".", ".", "M", ".", "."],
              ],
              states: { "2,2": "found", "2,1": "active", "1,1": "active", "1,2": "active" },
              caption: "every cat reply loses, so the subtree is stored as True",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(2,2) (1,1) CAT 199", value: "True", state: "new" },
                { key: "(2,2) (1,1) MOUSE 198", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "A real cache hit",
          body:
            "Three plies in, the same subproblem appears twice: mouse `(2,1)`, cat `(1,1)`, cat to move, `left = 197` - once by jump-then-wait, once by wait-then-jump.\n\nThe second visit finds the key already cached and returns the stored `False` (the cat can pounce from `(1,1)`) without searching a single child. That is why `left` belongs in the key: a position with 197 plies left is a different subproblem than the same position with 100.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "dfs", args: "m=(2,1) c=(1,1) CAT left=197", state: "active" },
                { name: "dfs", args: "m=(2,1) c=(1,1) MOUSE left=198", state: "waiting" },
                { name: "dfs", args: "m=(2,1) c=(1,1) CAT left=199", state: "waiting" },
                { name: "dfs", args: "m=(2,0) c=(1,1) MOUSE left=200", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                [".", "M", ".", ".", "."],
              ],
              states: { "2,1": "active", "1,1": "active" },
              caption: "both move orders end at this position",
            },
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(2,1) (1,1) CAT 197", value: "False", state: "found" }],
            },
          ],
        },
        {
          title: "The line ends on F",
          body:
            "The cached win is followed to the end: cat `(2,1)`, mouse `(2,4)`, cat `(2,2)`, and the mouse jumps onto the food at `(0,4)` with `left = 195`.\n\n`m == food` returns `True` before any other check - and it is cached on the way back up.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "M"],
                ["#", ".", ".", ".", "."],
                [".", ".", "C", ".", "."],
              ],
              states: { "0,4": "found", "2,2": "active" },
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "200-ply budget · O(cells⁴) cached states",
            },
          ],
        },
      ],
    },
    {
      id: "retrograde-bfs",
      name: "Retrograde BFS",
      tagline: "Solve the game backwards from the terminal positions; every state is settled exactly once.",
      time: "O((m·n)² · (m + n))",
      space: "O((m·n)²)",
      pseudocode: [
        "build moves; winner = {}; left = {}; queue = deque()",
        "for every free cell p (p != food):",
        "    seed (food, p, CAT) -> MOUSE        # mouse already on F",
        "    seed (p, food, MOUSE) -> CAT        # cat already on F",
        "    seed (p, p, MOUSE) and (p, p, CAT) -> CAT",
        "while queue:",
        "    pop (m, c, turn) with winner w",
        "    for every predecessor p:",
        "        if p settled: skip",
        "        if player to move at p is w: settle p as w",
        "        else: left[p] -= 1; if left[p] == 0: settle p as w",
        "return winner[mouse, cat, MOUSE] == MOUSE",
      ],
      code: `from collections import defaultdict, deque

MOUSE, CAT = 1, 2

def can_mouse_win(grid, catJump, mouseJump):
    graph, food, mouse, cat = build_graph(grid, catJump, mouseJump)
    winner = defaultdict(int)              # MOUSE, CAT, or 0 = unresolved (draw)
    left = {(m, c, t): len(graph[m if t == MOUSE else c][t])
            for m in graph for c in graph for t in (MOUSE, CAT)}
    queue = deque()
    for p in graph:
        if p != food:                      # positions that are already decided
            for state, w in [((food, p, CAT), MOUSE), ((p, food, MOUSE), CAT),
                             ((p, p, MOUSE), CAT), ((p, p, CAT), CAT)]:
                winner[state] = w
                queue.append((state, w))
    while queue:
        (m, c, turn), w = queue.popleft()
        prevs = [(nm, c, MOUSE) for nm in graph[m][MOUSE]] if turn == CAT \\
                else [(m, nc, CAT) for nc in graph[c][CAT]]
        for prev in prevs:
            if winner[prev]:
                continue
            if prev[2] == w:               # the player to move can pick this win
                winner[prev] = w
            else:
                left[prev] -= 1
                if left[prev]:
                    continue
                winner[prev] = w
            queue.append((prev, w))
    return winner[mouse, cat, MOUSE] == MOUSE`,
      steps: [
        {
          title: "Solve it backwards",
          body:
            "Treat the game as a graph: a node is `(mouse cell, cat cell, whose turn)` - 200 nodes on this board - and an edge is one legal move.\n\nThe question 'can the mouse force a win?' is answered by working **backwards** from nodes whose outcome is already known, instead of guessing moves forward.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                ["M", ".", ".", ".", "."],
              ],
              states: { "2,0": "active", "1,1": "active", "0,4": "found" },
              caption: "each state = (mouse cell, cat cell, turn)",
            },
            {
              kind: "vars",
              items: [
                { name: "states", value: "200" },
                { name: "queue", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Seed the terminals",
          body:
            "Three kinds of positions are decided from the start: the mouse standing on `F` (mouse wins), the cat standing on `F` or on the mouse (cat wins).\n\nFor every free cell `p` these seeds are pushed into the queue - 9 cells × 4 seeds = 36 entries. For example `((0,4),(1,1),CAT)` - mouse on the food, cat to move - is a mouse win.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "M"],
                ["#", "C", ".", ".", "."],
                [".", ".", ".", ".", "."],
              ],
              states: { "0,4": "found" },
              caption: "mouse on the food: already a win",
            },
            {
              kind: "vars",
              items: [
                { name: "(F, p, CAT)", value: "MOUSE", state: "found" },
                { name: "(p, F, MOUSE)", value: "CAT", state: "muted" },
                { name: "(p, p, turn)", value: "CAT", state: "muted" },
                { name: "seeds", value: "36" },
              ],
            },
          ],
        },
        {
          title: "Walk backwards: who can move here?",
          body:
            "Pop `((0,4),(1,1),CAT)` - a mouse win. Which positions can move *into* it? The mouse cells that reach `(0,4)`: `(0,4)`, `(1,4)`, `(2,4)`, always with the cat at `(1,1)` and the mouse to move.\n\nAt those positions the player to move *is* the winner, so they are settled as mouse wins immediately: the mouse simply chooses that move.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                [".", ".", ".", ".", "M"],
              ],
              states: { "0,4": "found", "2,4": "active" },
              caption: "the mouse at (2,4) can jump straight onto F",
            },
            {
              kind: "vars",
              items: [
                { name: "predecessor", value: "(2,4) (1,1) MOUSE" },
                { name: "settled as", value: "MOUSE", state: "found" },
              ],
            },
          ],
        },
        {
          title: "When every move loses: count down",
          body:
            "Now the other case. With the mouse at `(2,2)` and the cat at `(1,1)`, the cat has three moves: `(2,1)`, `(1,1)`, `(1,2)`. One by one they are proved to be mouse wins, so the counter for `((2,2),(1,1),CAT)` goes `3 → 2 → 1 → 0`.\n\nWhen the last move is exhausted the position is settled too: if every cat move loses, the cat loses.",
          pseudoLine: 11,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                [".", ".", "M", ".", "."],
              ],
              states: { "2,2": "active", "2,1": "found", "1,2": "found" },
              caption: "every cat move lands in a mouse win → the counter hits 0",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "winner", value: "MOUSE", state: "found" },
              ],
            },
          ],
        },
        {
          title: "A cat win is settled too",
          body:
            "Not every position is a mouse win. From `((2,1),(1,1),CAT)` the cat can jump onto the mouse at `(2,1)`, and `((2,1),(2,1),MOUSE)` was seeded as a cat win.\n\nThe cat is the player to move and the cat is the winner, so the position is settled as `CAT` directly.",
          pseudoLine: 10,
          codeLine: 24,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                [".", "M", ".", ".", "."],
              ],
              states: { "1,1": "active", "2,1": "out" },
              caption: "the cat's jump lands on the mouse",
            },
            {
              kind: "vars",
              items: [{ name: "winner", value: "CAT", state: "muted" }],
            },
          ],
        },
        {
          title: "The start resolves",
          body:
            "Keep popping. When `((2,2),(1,1),CAT)` is finally popped as a mouse win, the start `((2,0),(1,1),MOUSE)` is coloured too - the mouse can move to `(2,2)` and hand the cat a lost position.\n\nThis is the same conclusion the DFS reached, but each position is settled only once.",
          pseudoLine: 10,
          codeLine: 25,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", "C", ".", ".", "."],
                ["M", ".", ".", ".", "."],
              ],
              states: { "2,0": "found", "2,2": "active" },
              caption: "the mouse's move to (2,2) is now known to win",
            },
            {
              kind: "vars",
              items: [{ name: "start", value: "MOUSE", state: "found" }],
            },
          ],
        },
        {
          title: "Leftovers are draws",
          body:
            "The queue empties after 198 settled positions. Anything still uncoloured is a draw - both players can circle forever - and a draw is not a mouse win, so it is never marked.\n\nThe answer simply reads the start: `winner[(2,0),(1,1),MOUSE] == MOUSE`.",
          pseudoLine: 12,
          codeLine: 32,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["#", "#", "#", "#", "F"],
                ["#", ".", ".", ".", "."],
                [".", ".", "C", ".", "."],
              ],
              states: { "0,4": "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "O((m·n)² · (m + n)) time · O((m·n)²) space",
            },
          ],
        },
      ],
    },
  ],
};
