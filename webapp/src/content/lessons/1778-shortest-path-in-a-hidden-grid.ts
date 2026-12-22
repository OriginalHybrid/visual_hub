import type { Lesson } from "../../lib/types";

export const shortestPathInAHiddenGrid: Lesson = {
  question: 1778,
  statement:
    "There is a robot in a hidden grid, and you are trying to get it from its starting cell to the target cell. The grid has size `m x n` and every cell is either empty or blocked. You can only interact through a `GridMaster` object: `canMove(direction)` tests `'U'`, `'D'`, `'L'`, `'R'`, `move(direction)` moves the robot, and `isTarget()` tells you whether the robot is on the target. Return the minimum number of moves to reach the target, or `-1` if no path exists.",
  example: {
    input: "grid = [[1,2],[-1,0]]",
    output: "2",
    explanation:
      "The robot starts at (1,0) (the -1) and the target is (0,1) (the 2): (1,0) -> (0,0) -> (0,1), so the shortest path is 2 moves.",
  },
  tags: ["Depth-First Search", "Breadth-First Search", "Graph", "Interactive"],
  approaches: [
    {
      id: "dfs-bfs",
      name: "DFS explore + BFS",
      tagline:
        "Walk the hidden grid once with DFS, then run a plain BFS over the map you discovered.",
      time: "O(m * n)",
      space: "O(m * n)",
      pseudocode: [
        "dfs(pos):",
        "    if target is unknown and isTarget(): target = pos",
        "    for each direction d in U, D, L, R:",
        "        if canMove(d):",
        "            nxt = pos + delta(d); record edge pos <-> nxt",
        "            if nxt is new: move(d); dfs(nxt); move(back(d))",
        "dfs(start)                  # explore every reachable cell",
        "if target is unknown: return -1",
        "dist = {start: 0}; queue = [start]",
        "while queue has unprocessed cells:",
        "    relax each neighbour: dist[nxt] = dist[pos] + 1",
        "return dist[target]",
      ],
      code: `def explore(master):
    DIRS = {'U': (-1, 0), 'D': (1, 0), 'L': (0, -1), 'R': (0, 1)}
    BACK = {'U': 'D', 'D': 'U', 'L': 'R', 'R': 'L'}
    adj, target, seen = {}, [None], {(0, 0)}

    def dfs(pos):
        if target[0] is None and master.isTarget():
            target[0] = pos
        for d, (dr, dc) in DIRS.items():
            if not master.canMove(d):
                continue
            nxt = (pos[0] + dr, pos[1] + dc)
            adj.setdefault(pos, set()).add(nxt)
            adj.setdefault(nxt, set()).add(pos)
            if nxt in seen:
                continue
            seen.add(nxt)
            master.move(d)
            dfs(nxt)
            master.move(BACK[d])

    dfs((0, 0))
    return adj, target[0]

def find_shortest_path(master):
    adj, target = explore(master)
    if target is None:
        return -1
    queue, dist = [(0, 0)], {(0, 0): 0}
    for pos in queue:
        for nxt in adj[pos]:
            if nxt not in dist:
                dist[nxt] = dist[pos] + 1
                queue.append(nxt)
    return dist.get(target, -1)`,
      steps: [
        {
          title: "No map - explore first",
          body:
            "The robot cannot see the grid, so the only way to learn it is to walk it: `canMove(d)` asks, `move(d)` walks. Hidden grids have no absolute coordinates, so the code calls the starting cell `(0, 0)` and tracks everything relative to it.\n\n`dfs((0, 0))` will visit every reachable cell, record each open edge in `adj`, and note the first cell where `isTarget()` fires.",
          pseudoLine: 7,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid (robot's frame)",
              rows: [
                ["?", "?"],
                ["S", "?"],
              ],
              states: { "1,0": "active" },
              caption: "S = start (0,0) - cells stay '?' until the robot touches them",
            },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "seen", value: "{(0, 0)}" },
                { name: "target", value: "not found" },
                { name: "adj", value: "no edges yet" },
              ],
            },
          ],
        },
        {
          title: "Check: is this the target?",
          body:
            "Every call starts by asking `master.isTarget()`. At the start it is false, so `target` stays `None` and the robot has nothing to report yet.\n\nThen the loop tries the four directions in the fixed order U, D, L, R.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid (robot's frame)",
              rows: [
                ["?", "?"],
                ["S", "?"],
              ],
              states: { "1,0": "active" },
              caption: "the robot is on the start cell",
            },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "isTarget()", value: "false" },
                { name: "target", value: "None" },
                { name: "next", value: "try U" },
              ],
            },
          ],
        },
        {
          title: "U is open -> record the edge",
          body:
            "`canMove('U')` returns true. The neighbour is `nxt = pos + (-1, 0)`. The edge is stored in both directions, `adj[pos]` gets `nxt` and `adj[nxt]` gets `pos`, so a later BFS can walk it either way.\n\nNo move has happened yet - this step only writes the edge down.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid (robot's frame)",
              rows: [
                ["?", "?"],
                ["S", "?"],
              ],
              states: { "0,0": "compare", "1,0": "active" },
              caption: "the cell above is reachable",
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "(0,0)", value: "{(-1,0)}", state: "new" },
                { key: "(-1,0)", value: "{(0,0)}", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "nxt", value: "(-1, 0)" }],
            },
          ],
        },
        {
          title: "Step in: move('U'), then recurse",
          body:
            "`nxt` has never been seen, so the code marks it seen, physically moves the robot up with `master.move('U')`, and recurses. The DFS now continues from the new cell.\n\nWhen the recursive call returns, the robot will be moved back down, so the whole walk ends where it began.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid (robot's frame)",
              rows: [
                ["?", "?"],
                ["S", "?"],
              ],
              states: { "0,0": "active", "1,0": "visited" },
              caption: "robot moved up, the start is now remembered",
            },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "seen", value: "{(0,0), (-1,0)}" },
                { name: "robot", value: "above the start" },
              ],
            },
          ],
        },
        {
          title: "The back edge is skipped",
          body:
            "At the new cell the loop again tries U, D, L, R. `D` is open - it leads back to the start - but that cell is already in `seen`, so the code records the edge and `continue`s without recursing.\n\nThat `seen` check is what stops the DFS from walking in circles forever.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid (robot's frame)",
              rows: [
                ["?", "?"],
                ["S", "?"],
              ],
              states: { "0,0": "active", "1,0": "visited" },
              caption: "D points back at a cell we already own",
            },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "trying", value: "D" },
                { name: "nxt", value: "(0, 0)" },
                { name: "in seen?", value: "yes -> skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "R reaches a new cell",
          body:
            "`R` from the current cell is open and its neighbour has not been seen. The edge is recorded, the cell is marked seen, and the robot moves right and recurses once more.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid (robot's frame)",
              rows: [
                ["?", "?"],
                ["S", "?"],
              ],
              states: { "0,0": "visited", "0,1": "active", "1,0": "visited" },
              caption: "the robot is now on the far cell",
            },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "seen", value: "3 cells" },
                { name: "adj", value: "2 edges" },
              ],
            },
          ],
        },
        {
          title: "Target found at (-1, 1)",
          body:
            "The new call begins with `isTarget()` - true! So `target[0]` is set to the current position. Exploration does not stop: the DFS still finishes mapping the rest of the component.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid (robot's frame)",
              rows: [
                ["·", "T"],
                ["S", "?"],
              ],
              states: { "0,0": "visited", "0,1": "found", "1,0": "visited" },
              caption: "T marks the cell where isTarget() returned true",
            },
            {
              kind: "vars",
              label: "state",
              items: [{ name: "target", value: "(-1, 1)", state: "found" }],
            },
          ],
        },
        {
          title: "Unwind: walk the robot back",
          body:
            "At the target the remaining directions are dead ends: `D` is blocked and `L` is the already-seen way back. Each call then returns and undoes its move with `master.move(BACK[d])`: left, then down. Back at the start, D and L are out of bounds and R is blocked.\n\nThe picture is fully mapped: 3 open cells, 2 edges, and a known target.",
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "hidden grid (robot's frame)",
              rows: [
                ["·", "T"],
                ["S", "#"],
              ],
              states: { "0,0": "visited", "0,1": "found", "1,0": "active", "1,1": "out" },
              caption: "# = blocked, learned from a failed canMove",
            },
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "open cells", value: "3" },
                { name: "edges", value: "2" },
                { name: "target", value: "(-1, 1)" },
              ],
            },
          ],
        },
        {
          title: "BFS setup",
          body:
            "DFS found the target but not the shortest path - it can wander before arriving. Now that the map is known, a plain BFS from the start finds the minimum number of moves.\n\n`queue` holds cells to process (front to back) and `dist` remembers the first, therefore shortest, distance to each cell.",
          pseudoLine: 9,
          codeLine: 29,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["(0, 0)"],
              states: { 0: "active" },
              caption: "front -> back",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [{ key: "(0,0)", value: "0", state: "new" }],
            },
          ],
        },
        {
          title: "Layer 1: neighbour at distance 1",
          body:
            "The loop takes the start. Its only neighbour is the cell above, which is not in `dist` yet, so `dist[above] = dist[start] + 1 = 1` and it is appended to the queue.",
          pseudoLine: 11,
          codeLine: 33,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["(-1, 0)"],
              states: { 0: "active" },
              caption: "the start was processed, its neighbour is next",
            },
            {
              kind: "calc",
              label: "dist[above] = dist[start] + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,0)", value: "0" },
                { key: "(-1,0)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Layer 2: target at distance 2",
          body:
            "Next the cell above is processed: its neighbours are the start (already known) and the target. The target gets `dist = 1 + 1 = 2`.\n\nNo shorter path exists - the discovered graph is a chain of three cells - so the answer is 2.",
          pseudoLine: 12,
          codeLine: 35,
          visual: [
            {
              kind: "calc",
              label: "dist[target] = dist[above] + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "shortest path length",
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "(0,0)", value: "0" },
                { key: "(-1,0)", value: "1" },
                { key: "(-1,1)", value: "2", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "start -> above -> target",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-bibfs",
      name: "DFS explore + bidirectional BFS",
      tagline:
        "Same map, but search from both ends at once and always grow the smaller frontier.",
      time: "O(m * n)",
      space: "O(m * n)",
      pseudocode: [
        "adj, target = explore(master)      # DFS from approach 1",
        "if target is None: return -1",
        "return bi_bfs(adj, (0, 0), target)",
        "bi_bfs(adj, start, target):",
        "    front, back = {start}, {target}",
        "    df, db = {start: 0}, {target: 0}",
        "    while front and back:",
        "        if len(front) > len(back): swap front/back and df/db",
        "        for pos in front: expand one full layer",
        "            skip nxt if it is already in df",
        "            if nxt in db: candidate = df[pos] + 1 + db[nxt]",
        "        if a candidate was found: return the smallest",
        "        front = the new layer",
        "    return -1",
      ],
      code: `# explore(master) from approach 1 returns (adj, target)
def find_shortest_path(master):
    adj, target = explore(master)
    if target is None:
        return -1
    return bi_bfs(adj, (0, 0), target)

def bi_bfs(adj, start, target):
    front, back = {start}, {target}
    df, db = {start: 0}, {target: 0}
    while front and back:
        if len(front) > len(back):
            front, back = back, front
            df, db = db, df
        best, nxt_front = None, set()
        for pos in front:
            for nxt in adj[pos]:
                if nxt in df:
                    continue
                if nxt in db:
                    cand = df[pos] + 1 + db[nxt]
                    best = cand if best is None else min(best, cand)
                df[nxt] = df[pos] + 1
                nxt_front.add(nxt)
        if best is not None:
            return best
        front = nxt_front
    return -1`,
      steps: [
        {
          title: "Reuse the DFS map",
          body:
            "The expensive part - discovering a grid you cannot see - is already solved: `explore(master)` is the DFS from approach 1, returning the adjacency map and the target cell.\n\nOnly the search that follows changes. If the target was never found we return -1 right away.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "discovered grid",
              rows: [
                ["·", "T"],
                ["S", "#"],
              ],
              states: { "0,0": "visited", "0,1": "found", "1,0": "visited", "1,1": "out" },
              caption: "the map built by DFS",
            },
            {
              kind: "hash",
              label: "adj",
              entries: [
                { key: "(0,0)", value: "{(-1,0)}" },
                { key: "(-1,0)", value: "{(0,0), (-1,1)}" },
                { key: "(-1,1)", value: "{(-1,0)}" },
              ],
            },
          ],
        },
        {
          title: "Two frontiers, two distance maps",
          body:
            "Regular BFS grows one frontier from the start until it touches the target. Bidirectional BFS grows two: `front` from the start with distances `df`, and `back` from the target with distances `db`.\n\nA path is found the moment the two searches touch.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "discovered grid",
              rows: [
                ["·", "T"],
                ["S", "#"],
              ],
              states: { "0,0": "compare", "0,1": "compare", "1,0": "compare" },
            },
            {
              kind: "hash",
              label: "df (from start)",
              entries: [{ key: "(0,0)", value: "0", state: "new" }],
            },
            {
              kind: "hash",
              label: "db (from target)",
              entries: [{ key: "(-1,1)", value: "0", state: "new" }],
            },
          ],
        },
        {
          title: "Always expand the smaller side",
          body:
            "If one frontier has more cells than the other, swap their roles (including the distance maps). Growing the smaller side keeps the searched area roughly balanced - that is where the speed-up comes from.\n\nHere both sides hold one cell, so nothing is swapped.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              label: "frontiers",
              items: [
                { name: "len(front)", value: "1" },
                { name: "len(back)", value: "1" },
                { name: "swap?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Expand one layer from the front",
          body:
            "Take every cell in `front` and look at its neighbours. The start has exactly one: the cell above. One full layer is expanded before anything is returned, so the comparison stays level-by-level.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "discovered grid",
              rows: [
                ["·", "T"],
                ["S", "#"],
              ],
              states: { "0,0": "active", "1,0": "active" },
              caption: "neighbour of the start",
            },
            {
              kind: "hash",
              label: "df",
              entries: [
                { key: "(0,0)", value: "0" },
                { key: "(-1,0)", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Has the other side been here?",
          body:
            "For each neighbour the code first skips anything already in `df`, then checks `db`: is this cell known to the search coming from the target?\n\n`(-1, 0)` is not in `db` yet, so there is no meeting here. It simply joins the next frontier.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "db",
              entries: [{ key: "(-1,1)", value: "0" }],
            },
            {
              kind: "vars",
              label: "check (-1, 0)",
              items: [
                { name: "in df?", value: "no" },
                { name: "in db?", value: "no -> no meet", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Next layer meets the target",
          body:
            "Now `front` is just `(-1, 0)` and the other side is still the target. Its neighbours are the start (already in `df`, skipped) and the target, which is in `db`.\n\nSo a path exists: `df[(-1,0)] + 1 + db[target] = 1 + 1 + 0 = 2`.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "matrix",
              label: "discovered grid",
              rows: [
                ["·", "T"],
                ["S", "#"],
              ],
              states: { "0,0": "visited", "0,1": "found", "1,0": "active" },
              caption: "the two frontiers touch on the target",
            },
            {
              kind: "calc",
              label: "meeting distance",
              left: "df[(-1,0)] + 1",
              op: "+",
              right: "db[target]",
              result: "2",
              verdict: "match",
              verdictText: "1 + 1 + 0 = 2",
            },
          ],
        },
        {
          title: "Return the best candidate",
          body:
            "After the layer is finished, the smallest candidate is returned: 2 moves. Skipping cells already owned by one side guarantees each cell is expanded at most once, so the total work stays O(m * n).",
          pseudoLine: 12,
          codeLine: 26,
          visual: [
            {
              kind: "hash",
              label: "df",
              entries: [
                { key: "(0,0)", value: "0" },
                { key: "(-1,0)", value: "1" },
                { key: "(-1,1)", value: "2", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "meet in the middle: O(m * n) worst case, fewer cells in practice",
            },
          ],
        },
      ],
    },
  ],
};
