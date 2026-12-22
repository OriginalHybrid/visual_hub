import type { Lesson } from "../../lib/types";

export const catAndMouse: Lesson = {
  question: 913,
  statement:
    "Two players, a mouse and a cat, play on an undirected graph. The mouse starts at node `1`, the cat at node `2`, and node `0` is the hole. The mouse moves first, then they alternate, and the cat may not enter the hole. The mouse wins by reaching the hole, the cat wins by landing on the mouse, and both play optimally. Return `1` if the mouse wins, `2` if the cat wins, or `0` for a draw.",
  example: {
    input: "graph = [[2,5],[3],[0,4,5],[1,4,5],[2,3],[0,2,3]]",
    output: "0",
    explanation:
      "With perfect play neither side can force a win: the cat can never corner the mouse and the mouse can never reach the hole, so the game goes on forever - a draw.",
  },
  tags: ["Graph", "Game Theory", "Memoization", "Topological Sort", "Depth-First Search"],
  approaches: [
    {
      id: "dfs-memo",
      name: "DFS + memo",
      tagline: "Play the game recursively, remember solved states, and call a repeated state a draw.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "solve(m, c, turn):",
        "    if m == 0: return MOUSE          # reached the hole",
        "    if m == c: return CAT            # caught",
        "    if (m,c,turn) in memo: return memo[(m,c,turn)]",
        "    if (m,c,turn) in path: return DRAW    # cycle",
        "    path.add((m,c,turn))",
        "    if turn == MOUSE:",
        "        res = [solve(nm, c, CAT) for nm in graph[m]]",
        "        best = MOUSE if MOUSE in res else DRAW if DRAW in res else CAT",
        "    else:",
        "        res = [solve(m, nc, MOUSE) for nc in graph[c] if nc != 0]",
        "        best = CAT if CAT in res else DRAW if DRAW in res else MOUSE",
        "    path.remove(...); memo[...] = best",
        "    return best",
        "return solve(1, 2, MOUSE)",
      ],
      code: `def cat_mouse_game(graph):
    DRAW, MOUSE, CAT = 0, 1, 2
    memo, path = {}, set()
    def solve(m, c, turn):
        if m == 0: return MOUSE
        if m == c: return CAT
        key = (m, c, turn)
        if key in memo: return memo[key]
        if key in path: return DRAW      # cycle: nobody can force a win
        path.add(key)
        if turn == MOUSE:
            res = [solve(nm, c, CAT) for nm in graph[m]]
            best = MOUSE if MOUSE in res else DRAW if DRAW in res else CAT
        else:
            res = [solve(m, nc, MOUSE) for nc in graph[c] if nc != 0]
            best = CAT if CAT in res else DRAW if DRAW in res else MOUSE
        path.discard(key)
        memo[key] = best
        return best
    return solve(1, 2, MOUSE)`,
      steps: [
        {
          title: "solve(1, 2, MOUSE): no base case",
          body:
            "A state is `(mouse, cat, turn)` - where both pieces stand and whose move it is. The recursion first checks the endings: mouse at node 0 (`m == 0`), or both on the same node (`m == c`).\n\nHere `m = 1`, `c = 2`, so neither ending holds. The state is not in `memo` and not on the current `path`, so we add it to the path and explore.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "→ 2, 5", state: "muted" },
                { key: "1", value: "→ 3", state: "active" },
                { key: "2", value: "→ 0, 4, 5", state: "active" },
                { key: "3", value: "→ 1, 4, 5" },
                { key: "4", value: "→ 2, 3" },
                { key: "5", value: "→ 0, 2, 3" },
              ],
            },
            { kind: "vars", items: [{ name: "path", value: "{(1, 2, MOUSE)}" }, { name: "turn", value: "MOUSE" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "solve(1, 2, MOUSE)", state: "active" }] },
          ],
        },
        {
          title: "Mouse to move: 1 → 3",
          body:
            "It is the mouse's turn. Its only neighbour is node 3, so the list of results is just `[solve(3, 2, CAT)]`.\n\nThe call is pushed on the stack and the current frame waits for its value.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "1", value: "→ 3", state: "active" },
                { key: "3", value: "→ 1, 4, 5", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(3, 2, CAT)", state: "active" },
                { name: "solve(1, 2, MOUSE)", args: "waiting for [solve(3,2,CAT)]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Cat to move from 2: try 4",
          body:
            "Now the cat moves. Its neighbours are `0, 4, 5`, but node 0 is the hole - the cat may never enter it - so only 4 and 5 are legal.\n\nTry 4 first: `solve(3, 4, MOUSE)`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "2", value: "→ 0, 4, 5", state: "active" },
                { key: "0", value: "hole - skipped", state: "muted" },
                { key: "4", value: "→ 2, 3", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(3, 4, MOUSE)", state: "active" },
                { name: "solve(3, 2, CAT)", args: "checking move 4", state: "waiting" },
                { name: "solve(1, 2, MOUSE)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Mouse at 3: try 1",
          body:
            "The mouse at 3 can go to `1, 4, 5`. The first candidate is 1: `solve(1, 4, CAT)`.\n\nNothing is decided yet - the recursion just keeps descending.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "3", value: "→ 1, 4, 5", state: "active" },
                { key: "1", value: "→ 3", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 4, CAT)", state: "active" },
                { name: "solve(3, 4, MOUSE)", args: "checking move 1", state: "waiting" },
                { name: "solve(3, 2, CAT)", state: "waiting" },
                { name: "solve(1, 2, MOUSE)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Cycle: (1, 2, MOUSE) is already on the path",
          body:
            "The cat at 4 can move to 2 or 3. Trying 2 leads to `solve(1, 2, MOUSE)` - the exact state at the bottom of the stack!\n\nCompute the membership test first: `(1, 2, MOUSE) in path` is true, so this branch returns `DRAW` instead of recursing forever. A state that repeats on its own path means the game can loop.",
          pseudoLine: 5,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why a cycle is a draw",
            text: "If play returns to a state already on the stack, neither player was forced to leave it - so nobody can force a win along that loop.",
          },
          visual: [
            { kind: "calc", left: "(1,2,MOUSE)", op: "in", right: "path", result: "True", verdict: "match", verdictText: "seen on this path → return DRAW" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 2, MOUSE)", args: "cycle → DRAW", state: "returning" },
                { name: "solve(1, 4, CAT)", args: "tried cat move 2", state: "active" },
                { name: "solve(3, 4, MOUSE)", state: "waiting" },
                { name: "solve(3, 2, CAT)", state: "waiting" },
                { name: "solve(1, 2, MOUSE)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Cat's next move 3 → CAT, so [DRAW, CAT] → CAT",
          body:
            "Back in `(1, 4, CAT)`, the second cat move is 3: `solve(1, 3, MOUSE)` → mouse 1 must go to 3 → `solve(3, 3, CAT)` → `m == c`, the cat caught the mouse → `CAT`.\n\nSo the results are `[DRAW, CAT]`. The rule for the cat is: any CAT result wins, so `best = CAT`.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            { kind: "vars", items: [{ name: "res", value: "[DRAW, CAT]" }, { name: "best", value: "CAT", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve(1, 4, CAT)", args: "cat wins via move 3", state: "returning" },
                { name: "solve(3, 4, MOUSE)", state: "active" },
                { name: "solve(3, 2, CAT)", state: "waiting" },
                { name: "solve(1, 2, MOUSE)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: [CAT, CAT, MOUSE] → MOUSE",
          body:
            "Back in `(3, 4, MOUSE)`, the mouse tried moves `1, 4, 5`. Move 1 gave CAT, move 4 gave CAT (cat sits on the mouse), and move 5 gave MOUSE.\n\nFor the mouse one MOUSE result is enough: `best = MOUSE`. One winning move beats any number of losing ones.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "vars", items: [{ name: "res", value: "[CAT, CAT, MOUSE]" }, { name: "best", value: "MOUSE", state: "found" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "solve(3, 4, MOUSE)", args: "mouse wins via move 5", state: "returning" }, { name: "solve(3, 2, CAT)", state: "active" }, { name: "solve(1, 2, MOUSE)", state: "waiting" }] },
          ],
        },
        {
          title: "Root: only [DRAW] → answer 0",
          body:
            "Unwinding further: `(3, 2, CAT)` saw `[MOUSE, DRAW]` - no CAT win, but a DRAW exists - so it is a DRAW. The root `(1, 2, MOUSE)` has one child, `[DRAW]`, so it is a DRAW too.\n\nReturn `0`. The memo saved 19 states in total, each solved once.",
          pseudoLine: 14,
          codeLine: 19,
          note: {
            kind: "warn",
            title: "Recursion depth",
            text: "A path can visit every state before repeating: up to 2n² frames, which is 5000 at n = 50 - beyond Python's default recursion limit. The bottom-up approaches avoid the stack entirely.",
          },
          visual: [
            { kind: "vars", items: [{ name: "root res", value: "[DRAW]" }, { name: "memo size", value: "19" }] },
            { kind: "answer", label: "return", value: "0", sub: "DRAW · the game can loop forever" },
          ],
        },
      ],
    },
    {
      id: "fixpoint",
      name: "Fixpoint sweeps",
      tagline: "Start from the states whose winner is obvious, then re-scan every state until nothing changes.",
      time: "O(n⁵) worst case",
      space: "O(n²)",
      pseudocode: [
        "seed: (0, c, CAT) = MOUSE for every c != 0     # mouse in the hole",
        "seed: (i, i, turn) = CAT for every i != 0       # cat on the mouse",
        "repeat until nothing changes:",
        "    for every undecided state (m, c, turn):",
        "        moves = legal moves of the player to move",
        "        results = known winner of each move (DRAW if unknown)",
        "        if some move is won by turn: state = turn",
        "        elif every move is won by the rival: state = rival",
        "return winner of (1, 2, MOUSE), else DRAW",
      ],
      code: `def cat_mouse_game(graph):
    DRAW, MOUSE, CAT = 0, 1, 2
    win = {(0, c, CAT): MOUSE for c in range(1, len(graph))}
    win.update({(i, i, t): CAT for i in range(1, len(graph)) for t in (MOUSE, CAT)})
    changed = True
    while changed:
        changed = False
        for m in range(len(graph)):
            for c in range(len(graph)):
                for turn in (MOUSE, CAT):
                    if (m, c, turn) in win:
                        continue
                    if turn == MOUSE:
                        moves = [(nm, c, CAT) for nm in graph[m]]
                    else:
                        moves = [(m, nc, MOUSE) for nc in graph[c] if nc != 0]
                    results = [win.get(s, DRAW) for s in moves]
                    rival = CAT if turn == MOUSE else MOUSE
                    if turn in results or (moves and all(r == rival for r in results)):
                        win[m, c, turn] = turn if turn in results else rival
                        changed = True
    return win.get((1, 2, MOUSE), DRAW)`,
      steps: [
        {
          title: "The state space: 6 × 6 × 2 = 72 states",
          body:
            "Write a state as `(mouse, cat, turn)`. With 6 nodes that is 6 mouse positions × 6 cat positions × 2 turns = **72** states.\n\nA state is *decided* once we know who wins it: `M` for mouse, `C` for cat. Undecided states are draws unless a later sweep decides them. Unlike the recursion, there is no call stack here - just the same local rules applied over and over until nothing changes: easier to trust, but slower.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "→ 2, 5 (hole)" },
                { key: "1", value: "→ 3 (mouse starts)" },
                { key: "2", value: "→ 0, 4, 5 (cat starts)" },
                { key: "3", value: "→ 1, 4, 5" },
                { key: "4", value: "→ 2, 3" },
                { key: "5", value: "→ 0, 2, 3" },
              ],
            },
            { kind: "vars", items: [{ name: "states", value: "72" }, { name: "start", value: "(1, 2, MOUSE)" }] },
          ],
        },
        {
          title: "Seed the endings: 15 states",
          body:
            "Two kinds of states need no search. If the mouse is already in the hole it has won - 5 states `(0, c, CAT)` for `c = 1..5`. If cat and mouse share a node the cat has won - 5 nodes × 2 turns = 10 states.\n\n5 + 10 = **15** seeded states. Each sweep fills in states whose moves are now all known.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "mouse to move · seeded",
              rows: [
                [".", ".", ".", ".", ".", "."],
                [".", "C", ".", ".", ".", "."],
                [".", ".", "C", ".", ".", "."],
                [".", ".", ".", "C", ".", "."],
                [".", ".", ".", ".", "C", "."],
                [".", ".", ".", ".", ".", "C"],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found", "4,4": "found", "5,5": "found" },
              caption: "row = mouse position, column = cat position · C = cat wins",
            },
            {
              kind: "matrix",
              label: "cat to move · seeded",
              rows: [
                [".", "M", "M", "M", "M", "M"],
                [".", "C", ".", ".", ".", "."],
                [".", ".", "C", ".", ".", "."],
                [".", ".", ".", "C", ".", "."],
                [".", ".", ".", ".", "C", "."],
                [".", ".", ".", ".", ".", "C"],
              ],
              states: { "0,1": "found", "0,2": "found", "0,3": "found", "0,4": "found", "0,5": "found", "1,1": "found", "2,2": "found", "3,3": "found", "4,4": "found", "5,5": "found" },
              caption: "row 0 = mouse already in the hole → M",
            },
          ],
        },
        {
          title: "Sweep 1: (1,3,MOUSE) has only [CAT]",
          body:
            "Scan states in order. For `(1, 3, MOUSE)` the legal moves are `graph[1] = [3]`, so the only result is the seeded `(3, 3, CAT)` = CAT.\n\nCompute the two tests: no move is won by the mouse, but **every** move is won by the rival → decide `CAT`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "mouse to move",
              rows: [
                [".", ".", ".", ".", ".", "."],
                [".", "C", ".", ".", ".", "."],
                [".", ".", "C", ".", ".", "."],
                [".", ".", ".", "C", ".", "."],
                [".", ".", ".", ".", "C", "."],
                [".", ".", ".", ".", ".", "C"],
              ],
              states: { "1,3": "active", "3,3": "compare" },
            },
            { kind: "hash", label: "results", entries: [{ key: "move → (3,3,CAT)", value: "CAT" }] },
            { kind: "vars", items: [{ name: "some move wins?", value: "no", state: "muted" }, { name: "all moves lose?", value: "yes → CAT", state: "found" }] },
          ],
        },
        {
          title: "Sweep 1: (1,3,CAT) can win now",
          body:
            "For `(1, 3, CAT)` the cat moves to `1, 4, 5`. The seeded `(1, 1, MOUSE)` is a CAT win, so the cat has a move that wins immediately.\n\nOne winning move is enough: `(1, 3, CAT) = CAT`, even though the other two moves are still unknown.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "cat to move",
              rows: [
                [".", "M", "M", "M", "M", "M"],
                [".", "C", ".", ".", ".", "."],
                [".", ".", "C", ".", ".", "."],
                [".", ".", ".", "C", ".", "."],
                [".", ".", ".", ".", "C", "."],
                [".", ".", ".", ".", ".", "C"],
              ],
              states: { "1,3": "active", "1,1": "compare" },
            },
            { kind: "hash", label: "results", entries: [{ key: "move → (1,1,MOUSE)", value: "CAT", state: "found" }, { key: "move → (1,4,MOUSE)", value: "unknown" }, { key: "move → (1,5,MOUSE)", value: "unknown" }] },
          ],
        },
        {
          title: "Sweep 2: (1,4,MOUSE) now loses",
          body:
            "In sweep 1 the cat-turn state `(3, 4, CAT)` was decided as CAT. Now the mouse at `(1, 4, MOUSE)` has only move 3, whose result is CAT.\n\nNo winning move, every move loses → `(1, 4, MOUSE) = CAT`. States feed each other one sweep at a time.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "mouse to move",
              rows: [
                [".", ".", ".", ".", ".", "."],
                [".", "C", ".", ".", ".", "."],
                [".", ".", "C", ".", ".", "."],
                [".", ".", ".", "C", ".", "."],
                [".", ".", ".", ".", "C", "."],
                [".", ".", ".", ".", ".", "C"],
              ],
              states: { "1,4": "active", "3,4": "compare" },
            },
            { kind: "calc", left: "results[0]", op: "=", right: "CAT", result: "CAT", verdict: "too-big", verdictText: "the only move loses → CAT" },
          ],
        },
        {
          title: "Each sweep decides fewer states",
          body:
            "Sweep by sweep the number of newly decided states is `25, 13, 10, 3, 1` - and then a sweep decides **0**, so the loop stops.\n\nNo state can ever be un-decided, so stopping when a sweep changes nothing is safe: the result is the complete set of forced wins.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "newly decided per sweep",
              entries: [
                { key: "sweep 1", value: "25", state: "muted" },
                { key: "sweep 2", value: "13", state: "muted" },
                { key: "sweep 3", value: "10", state: "muted" },
                { key: "sweep 4", value: "3", state: "muted" },
                { key: "sweep 5", value: "1", state: "muted" },
                { key: "sweep 6", value: "0 → stop", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "decided", value: "15 + 52 = 67" }, { name: "left", value: "72 - 67 = 5" }] },
          ],
        },
        {
          title: "Start state never decided → DRAW (0)",
          body:
            "The 5 states nobody could decide are the true draws - neither player can force a win from them - and `(1, 2, MOUSE)` is one of them.\n\nReturn `win.get((1, 2, MOUSE), DRAW)` = `0`. The full grid below is the final result of the sweeps.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "mouse to move · final",
              rows: [
                ["C", "M", "C", "M", "M", "C"],
                ["C", "C", ".", "C", "C", "C"],
                ["C", "M", "C", "M", "M", "M"],
                ["C", "M", "C", "C", "M", "."],
                ["C", "M", ".", "M", "C", "C"],
                ["C", "M", "M", "M", "M", "C"],
              ],
              states: { "1,2": "active" },
              caption: "the start state (row 1, column 2) is still '.' → draw",
            },
            { kind: "answer", label: "return", value: "0", sub: "DRAW · no forced win for either player" },
          ],
        },
      ],
    },
    {
      id: "retrograde-bfs",
      name: "Retrograde BFS with degrees",
      tagline: "Propagate decided states backwards, and only re-open a state when its last unknown move is resolved.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "winner = {}; queue = []",
        "degree[state] = number of legal moves from state",
        "seed: (0, c, CAT) = MOUSE for c != 0      # mouse in the hole",
        "seed: (i, i, turn) = CAT for i != 0        # cat on the mouse",
        "push every seeded state onto queue",
        "while queue not empty:",
        "    (m, c, turn) = queue.popleft()",
        "    for every predecessor p of (m, c, turn):",
        "        if p already decided: skip",
        "        if p's player can move to a win: decide p for that player",
        "        else: degree[p] -= 1",
        "            if degree[p] == 0: decide p for the winner",
        "return winner of (1, 2, MOUSE), else DRAW",
      ],
      code: `from collections import deque
def cat_mouse_game(graph):
    DRAW, MOUSE, CAT = 0, 1, 2
    n = len(graph)
    winner, q = {}, deque()
    for i in range(1, n):
        winner[0, i, CAT] = MOUSE              # mouse already in the hole
        winner[i, i, MOUSE] = winner[i, i, CAT] = CAT
    q.extend(winner)                          # start from all decided states
    holes = set(graph[0])
    degree = {}
    for m in range(n):
        for c in range(n):
            degree[m, c, MOUSE] = len(graph[m])
            degree[m, c, CAT] = len(graph[c]) - (c in holes)
    while q:
        m, c, turn = q.popleft()
        w = winner[m, c, turn]
        if turn == CAT:                       # mouse moved last
            preds = [(nm, c, MOUSE) for nm in graph[m]]
        else:                                 # cat moved last
            preds = [(m, nc, CAT) for nc in graph[c] if nc != 0]
        for p in preds:
            if p in winner:
                continue
            if p[2] == w:                     # p can move to a winning state
                winner[p] = w
                q.append(p)
            else:
                degree[p] -= 1                # one more move is known to lose
                if degree[p] == 0:            # every move loses
                    winner[p] = w
                    q.append(p)
    return winner.get((1, 2, MOUSE), DRAW)`,
      steps: [
        {
          title: "72 states, each with a move count",
          body:
            "The fixpoint re-scans everything; this version decides each state at most once. `degree[state]` counts how many moves are still unknown - a state is decided for the opponent exactly when that count hits 0.\n\nFor `(1, 2, MOUSE)` the mouse at 1 has one neighbour, so its degree is 1.",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "0", value: "→ 2, 5 (hole)" },
                { key: "1", value: "→ 3" },
                { key: "2", value: "→ 0, 4, 5" },
                { key: "3", value: "→ 1, 4, 5" },
                { key: "4", value: "→ 2, 3" },
                { key: "5", value: "→ 0, 2, 3" },
              ],
            },
            { kind: "vars", items: [{ name: "degree[1,2,MOUSE]", value: "len(graph[1]) = 1", state: "active" }, { name: "states", value: "72" }] },
          ],
        },
        {
          title: "The cat's degree skips the hole",
          body:
            "When the cat is at node 2 its neighbours are `0, 4, 5` - but moving into the hole is illegal, so only 2 moves count.\n\nCompute it: `len(graph[2]) - 1 = 3 - 1 = 2`. Node 0 is the only node whose neighbours matter here, so `holes = {2, 5}` makes the subtraction for cat positions 2 and 5.",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "degree[1,2,CAT]", left: "3", op: "−", right: "1", result: "2", verdict: "match", verdictText: "the cat cannot move to 0" },
            { kind: "vars", items: [{ name: "holes", value: "{2, 5} = graph[0]" }, { name: "degree[1,2,MOUSE]", value: "1" }] },
          ],
        },
        {
          title: "Seed the 15 ending states",
          body:
            "Same seeds as before: 5 mouse-in-hole states and 10 caught states. Every seeded state goes into the queue - it is already decided and can decide its predecessors.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mouse to move · seeded",
              rows: [
                [".", ".", ".", ".", ".", "."],
                [".", "C", ".", ".", ".", "."],
                [".", ".", "C", ".", ".", "."],
                [".", ".", ".", "C", ".", "."],
                [".", ".", ".", ".", "C", "."],
                [".", ".", ".", ".", ".", "C"],
              ],
              states: { "1,1": "found", "2,2": "found", "3,3": "found", "4,4": "found", "5,5": "found" },
              caption: "row = mouse position, column = cat position",
            },
            {
              kind: "matrix",
              label: "cat to move · seeded",
              rows: [
                [".", "M", "M", "M", "M", "M"],
                [".", "C", ".", ".", ".", "."],
                [".", ".", "C", ".", ".", "."],
                [".", ".", ".", "C", ".", "."],
                [".", ".", ".", ".", "C", "."],
                [".", ".", ".", ".", ".", "C"],
              ],
              states: { "0,1": "found", "0,2": "found", "0,3": "found", "0,4": "found", "0,5": "found", "1,1": "found", "2,2": "found", "3,3": "found", "4,4": "found", "5,5": "found" },
            },
          ],
        },
        {
          title: "Pop (0,1,CAT) → two parents win",
          body:
            "The queue starts with the seeds. Pop `(0, 1, CAT)`, decided MOUSE. Its predecessors are states that can move **into** it: the mouse was at 2 or 5 and moved to 0, so `(2, 1, MOUSE)` and `(5, 1, MOUSE)`.\n\nFor each parent check `p[2] == w`: both have the mouse to move and the winner is MOUSE - the mover reaches a win - so both are decided MOUSE immediately.",
          pseudoLine: 10,
          codeLine: 27,
          visual: [
            {
              kind: "matrix",
              label: "mouse to move",
              rows: [
                [".", ".", ".", ".", ".", "."],
                [".", "C", ".", ".", ".", "."],
                [".", "M", "C", ".", ".", "."],
                [".", ".", ".", "C", ".", "."],
                [".", ".", ".", ".", "C", "."],
                [".", "M", ".", ".", ".", "C"],
              ],
              states: { "2,1": "found", "5,1": "found" },
              caption: "new M at (2,1) and (5,1) - both can step to the hole",
            },
            { kind: "array", label: "queue (front left)", values: ["(1,1,MOUSE)", "(1,1,CAT)", "(0,2,CAT)", "(2,2,MOUSE)", "…", "(2,1,MOUSE)", "(5,1,MOUSE)"], states: { 5: "found", 6: "found" }, caption: "the two newly decided states are appended at the back" },
          ],
        },
        {
          title: "Pop (1,1,CAT): degree 3 → 2, still undecided",
          body:
            "`(1, 1, CAT)` is a seed won by CAT. Its predecessor `(3, 1, MOUSE)` can move to it (mouse 3 → 1). The parent's turn is MOUSE, not the winner CAT, so this move is a **loss** for the parent: decrement its degree.\n\n`3 - 1 = 2`: two moves are still unknown, so nothing is decided yet.",
          pseudoLine: 11,
          codeLine: 30,
          visual: [
            {
              kind: "matrix",
              label: "mouse to move",
              rows: [
                [".", ".", ".", ".", ".", "."],
                [".", "C", ".", ".", ".", "."],
                [".", "M", "C", ".", ".", "."],
                [".", "?", ".", "C", ".", "."],
                [".", ".", ".", ".", "C", "."],
                [".", "M", ".", ".", ".", "C"],
              ],
              states: { "3,1": "active", "1,1": "compare" },
              caption: "? = (3,1,MOUSE), degree went from 3 to 2",
            },
            { kind: "calc", label: "degree[(3,1,MOUSE)]", left: "3", op: "−", right: "1", result: "2", verdict: "too-big", verdictText: "still 2 moves left → undecided" },
          ],
        },
        {
          title: "Pop (3,3,CAT): degree 1 → 0 → CAT",
          body:
            "`(3, 3, CAT)` is won by CAT (the cat sits on the mouse). Its predecessor `(1, 3, MOUSE)` can only move to 3. Turn MOUSE ≠ CAT, so decrement: `1 - 1 = 0`.\n\nZero unknown moves left means **every** move loses → `(1, 3, MOUSE)` is decided CAT.",
          pseudoLine: 12,
          codeLine: 31,
          visual: [
            {
              kind: "matrix",
              label: "mouse to move",
              rows: [
                [".", ".", ".", ".", ".", "."],
                [".", "C", ".", "C", ".", "."],
                [".", "M", "C", ".", ".", "."],
                [".", "?", ".", "C", ".", "."],
                [".", ".", ".", ".", "C", "."],
                [".", "M", ".", ".", ".", "C"],
              ],
              states: { "1,3": "found", "3,3": "compare" },
            },
            { kind: "calc", label: "degree[(1,3,MOUSE)]", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "no moves left → CAT wins" },
          ],
        },
        {
          title: "Pop (2,2,MOUSE) → two CAT parents",
          body:
            "`(2, 2, MOUSE)` is won by CAT. Predecessors are cat-turn states that moved the cat to 2: `(2, 4, CAT)` and `(2, 5, CAT)` (cat 4 → 2, cat 5 → 2).\n\nBoth parents have the cat to move, matching the winner CAT, so both are decided CAT at once - no degree counting needed.",
          pseudoLine: 10,
          codeLine: 27,
          visual: [
            {
              kind: "matrix",
              label: "cat to move",
              rows: [
                [".", "M", "M", "M", "M", "M"],
                [".", "C", ".", ".", ".", "."],
                [".", ".", "C", ".", "C", "C"],
                [".", ".", ".", "C", ".", "."],
                [".", ".", ".", ".", "C", "."],
                [".", ".", ".", ".", ".", "C"],
              ],
              states: { "2,4": "found", "2,5": "found", "2,2": "active" },
            },
            { kind: "vars", items: [{ name: "popped", value: "(2, 2, MOUSE) = CAT" }, { name: "parents", value: "(2,4,CAT), (2,5,CAT)" }] },
          ],
        },
        {
          title: "17 states stay undecided → DRAW (0)",
          body:
            "The queue drains after propagating 40 states; together with the 15 seeds that is 55 decided states. The other 17 are never decided - nobody can force a win there - so they count as draws.\n\n`(1, 2, MOUSE)` is undecided, so `winner.get((1, 2, MOUSE), DRAW)` returns `0`. Each state enters the queue once and each move is decremented once: O(n³).",
          pseudoLine: 13,
          codeLine: 34,
          visual: [
            {
              kind: "matrix",
              label: "mouse to move · final",
              rows: [
                [".", "M", "C", "M", "M", "C"],
                [".", "C", ".", "C", "C", "C"],
                [".", "M", "C", "M", "M", "M"],
                [".", "M", "C", "C", "M", "."],
                [".", "M", ".", "M", "C", "C"],
                [".", "M", "M", "M", "M", "C"],
              ],
              states: { "1,2": "active" },
              caption: "start state (row 1, column 2) is still '.' → draw",
            },
            { kind: "answer", label: "return", value: "0", sub: "DRAW · O(n³) time, O(n²) space" },
          ],
        },
      ],
    },
  ],
};
