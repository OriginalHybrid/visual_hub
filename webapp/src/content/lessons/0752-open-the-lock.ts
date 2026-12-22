import type { Lesson } from "../../lib/types";

export const openTheLock: Lesson = {
  question: 752,
  statement:
    "A lock has four wheels showing `0`-`9`, starting at `0000`. One move turns a single wheel one slot up or down, wrapping `9 ↔ 0`. You may never enter a combination listed in `deadends`. Return the minimum number of moves to reach `target`, or `-1` if it is unreachable.",
  example: {
    input: 'deadends = ["0201","0101","0102","1212","2002"], target = "0202"',
    output: "6",
    explanation: "0000 → 9000 → 9100 → 9200 → 9201 → 9202 → 0202 avoids every deadend in 6 moves.",
  },
  tags: ["Breadth-First Search", "Array", "Hash Table", "String"],
  approaches: [
    {
      id: "dfs-all-paths",
      name: "DFS over every path",
      tagline: "Walk every deadend-free path from 0000 and keep the shortest depth that ever reaches the target.",
      time: "exponential (all simple paths)",
      space: "O(d) call stack",
      pseudocode: [
        "dead = set(deadends)",
        "best = ∞",
        "def dfs(state, depth, path):",
        "    if state == target:",
        "        best = min(best, depth); return",
        "    for i in 0..3, d in (-1, 1):",
        "        nb = turn(state, i, d)",
        "        if nb not in dead and nb not in path and depth + 1 < best:",
        "            dfs(nb, depth + 1, path | {nb})",
        'dfs("0000", 0, {"0000"})',
        "return best if best < ∞ else -1",
      ],
      code: `def open_lock(deadends, target):
    dead = set(deadends)
    best = float("inf")
    def dfs(state, depth, path):
        nonlocal best
        if state == target:
            best = min(best, depth)
            return
        for i in range(4):
            for d in (-1, 1):
                digit = (int(state[i]) + d) % 10
                nb = state[:i] + str(digit) + state[i + 1:]
                if nb not in dead and nb not in path and depth + 1 < best:
                    dfs(nb, depth + 1, path | {nb})
    dfs("0000", 0, {"0000"})
    return best if best < float("inf") else -1`,
      steps: [
        {
          title: "Five forbidden combinations",
          body:
            "The deadends become a hash set so a single membership test rules out a move. Five states are off-limits: `0201`, `0101`, `0102`, `1212`, `2002`.\n\nEverything else in the 10 000 possible combinations is fair game.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "dead",
              entries: [
                { key: "0201", value: "blocked" },
                { key: "0101", value: "blocked" },
                { key: "0102", value: "blocked" },
                { key: "1212", value: "blocked" },
                { key: "2002", value: "blocked" },
              ],
            },
            { kind: "vars", items: [{ name: "target", value: "0202" }, { name: "states", value: "10 000" }] },
          ],
        },
        {
          title: "best = ∞, then dfs(0000, 0)",
          body:
            "`best` starts at infinity - no path has reached the target yet. The depth-first search is called with the starting state, depth 0, and a path set holding only `0000`.\n\n`path` is what stops the walk from going in circles: a state already on the current path is never re-entered.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "vars", items: [{ name: "best", value: "∞" }, { name: "path", value: "{0000}" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: 'dfs("0000")', args: "depth 0", state: "active" }],
            },
          ],
        },
        {
          title: "Turn wheel 0 down: (0 − 1) % 10",
          body:
            "Inside `dfs`, each wheel is tried in both directions. Compute the new digit first: `0 - 1 = -1`, and `-1 mod 10 = 9` (Python's `%` is never negative).\n\nSo the first neighbour is `9000` - the digit is computed before we decide anything about it.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "state 0000",
              chars: true,
              values: ["0", "0", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "wheel", index: 0 }],
              caption: "index = wheel",
            },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "calc", left: "−1", op: "mod", right: "10", result: "9" },
            {
              kind: "array",
              label: "neighbour",
              chars: true,
              values: ["9", "0", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "9000 passes the gate",
          body:
            "Three checks before recursing: `9000` is not in `dead`, it is not in `path`, and `depth + 1 = 1` is smaller than `best = ∞`. All true.\n\nOnly then does the call happen.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "checks for 9000",
              entries: [
                { key: "in dead?", value: "no", state: "found" },
                { key: "in path?", value: "no", state: "found" },
                { key: "1 < best?", value: "1 < ∞ yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Recurse: 9000 → 8000 → 7000",
          body:
            "`dfs(9000, 1)` starts its own loop and the first neighbour it tries is `8000` (wheel 0 down again), then `7000` from there. The stack grows while the earlier calls wait.\n\nNothing steers DFS toward the target - it simply follows the first branch to the bottom.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "frames",
              label: "call stack (top = running)",
              frames: [
                { name: 'dfs("7000")', args: "depth 3", state: "active" },
                { name: 'dfs("8000")', args: "depth 2", state: "waiting" },
                { name: 'dfs("9000")', args: "depth 1", state: "waiting" },
                { name: 'dfs("0000")', args: "depth 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Shortest route hits 0202 at depth 6",
          body:
            "Eventually some branch follows `0000 → 9000 → 9100 → 9200 → 9201 → 9202 → 0202`. When `state == target`, the depth is 6 and `best = min(∞, 6) = 6`.\n\n`return` ends that call - but the outer loops keep running and exploring other branches.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "path",
              values: ["0000", "9000", "9100", "9200", "9201", "9202", "0202"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "found" },
            },
            { kind: "calc", label: "best", left: "best", op: "→", right: "min(best, 6)", result: "6" },
            {
              kind: "frames",
              label: "call stack at that moment",
              frames: [
                { name: 'dfs("0202")', args: "depth 6 · target", state: "returning" },
                { name: 'dfs("9202")', args: "depth 5", state: "waiting" },
                { name: 'dfs("9201")', args: "depth 4", state: "waiting" },
                { name: 'dfs("9200")', args: "depth 3", state: "waiting" },
                { name: 'dfs("9100")', args: "depth 2", state: "waiting" },
                { name: 'dfs("9000")', args: "depth 1", state: "waiting" },
                { name: 'dfs("0000")', args: "depth 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Longer paths can't beat 6",
          body:
            "Other branches may reach the target at depth 8 or more. Compute the update: `min(6, 8) = 6`, unchanged. Worse, the guard `depth + 1 < best` now prunes any branch whose next state would sit at depth 6 or deeper - it cannot beat the 6 already found.\n\nThat pruning is the only reason this finishes at all.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "a deeper arrival", left: "best", op: "→", right: "min(best, 8)", result: "6", verdictText: "no improvement" },
            { kind: "calc", label: "prune check at depth 8", left: "8 + 1", op: "≥", right: "6", result: "True", verdict: "too-big", verdictText: "depth + 1 < best fails → prune" },
          ],
        },
        {
          title: "Exhausted → return 6",
          body:
            "When every branch has been explored, `best = 6` is returned. Correct - but the number of simple paths is astronomical, and the path can grow to thousands of states, so a real run would also raise Python's recursion limit.\n\nPruning and the small 10 000-state graph are the only things keeping this approach alive.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "shortest path found by exhaustive DFS" }],
        },
      ],
    },
    {
      id: "bfs-levels",
      name: "BFS level by level",
      tagline: "Expand all states at distance d before any at d+1 - the first time the target appears, its depth is the answer.",
      time: "O(10⁴ · 8)",
      space: "O(10⁴)",
      pseudocode: [
        "dead = set(deadends)",
        'queue, seen, depth = ["0000"], {"0000"}, 0',
        "while queue:",
        "    next_queue = []",
        "    for state in queue:",
        "        if state == target: return depth",
        "        if state in dead: continue",
        "        for i in 0..3, d in (-1, 1):",
        "            nb = turn(state, i, d)",
        "            if nb not in seen:",
        "                seen.add(nb); next_queue.append(nb)",
        "    queue = next_queue",
        "    depth += 1",
        "return -1",
      ],
      code: `def open_lock(deadends, target):
    dead = set(deadends)
    queue, seen = ["0000"], {"0000"}
    depth = 0
    while queue:
        next_queue = []
        for state in queue:
            if state == target:
                return depth
            if state in dead:
                continue
            for i in range(4):
                for d in (-1, 1):
                    digit = (int(state[i]) + d) % 10
                    nb = state[:i] + str(digit) + state[i + 1:]
                    if nb not in seen:
                        seen.add(nb)
                        next_queue.append(nb)
        queue = next_queue
        depth += 1
    return -1`,
      steps: [
        {
          title: "Same dead set",
          body:
            "`dead` holds the five forbidden combinations - `0201`, `0101`, `0102`, `1212`, `2002` - so they can be rejected with one hash lookup each.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "dead",
              entries: [
                { key: "0201", value: "blocked" },
                { key: "0101", value: "blocked" },
                { key: "0102", value: "blocked" },
                { key: "1212", value: "blocked" },
                { key: "2002", value: "blocked" },
              ],
            },
          ],
        },
        {
          title: "Queue = [0000], seen = {0000}",
          body:
            "BFS starts from `0000` at depth 0. `seen` prevents a state from ever entering the queue twice - unlike DFS, this memory is shared by the whole search, not per path.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "queue", values: ["0000"], states: { 0: "active" } },
            { kind: "hash", label: "seen", entries: [{ key: "0000", value: "✓" }] },
            { kind: "vars", items: [{ name: "depth", value: "0" }] },
          ],
        },
        {
          title: "Pop 0000: is it 0202?",
          body:
            "The first check when a state leaves the queue: compare it with the target. `0000` and `0202` differ, so this is not the answer - keep going.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "0000", op: "==", right: "0202", result: "False", verdictText: "not the target" },
            {
              kind: "array",
              label: "state",
              chars: true,
              values: ["0", "0", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "0000 is not a deadend",
          body:
            "The second check: is the state in `dead`? A lookup says no, so its neighbours are worth generating. A dead state would be skipped with `continue` and never expanded.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "dead lookup",
              entries: [{ key: "0000", value: "not in dead → expand", state: "found" }],
            },
          ],
        },
        {
          title: "Turn wheel 0 down: 0 → 9",
          body:
            "For each wheel and direction, compute the new digit first: `(0 - 1) % 10 = 9`, giving neighbour `9000`.\n\nOnly after the string is built do we ask whether it was seen before.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "state 0000",
              chars: true,
              values: ["0", "0", "0", "0"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "wheel", index: 0 }],
            },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "calc", left: "−1", op: "mod", right: "10", result: "9" },
            { kind: "array", label: "neighbour", chars: true, values: ["9", "0", "0", "0"], indexLabels: [0, 1, 2, 3], states: { 0: "found" } },
          ],
        },
        {
          title: "9000 is new → enqueue",
          body:
            "`9000` is not in `seen`, so add it and append it to `next_queue`. If it were already seen, the append would be skipped - that is the whole deduplication.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "0000", value: "✓" }, { key: "9000", value: "✓", state: "new" }] },
            { kind: "array", label: "next_queue", values: ["9000"], states: { 0: "found" } },
          ],
        },
        {
          title: "All 8 neighbours of 0000 queued",
          body:
            "Repeating for every wheel and both directions gives 8 distinct neighbours, none dead and none seen. The level is finished: `queue = next_queue` and `depth` becomes 1.\n\nEvery state in this queue is exactly one move from the start.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "queue for depth 1",
              values: ["9000", "1000", "0900", "0100", "0090", "0010", "0009", "0001"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
            },
            { kind: "vars", items: [{ name: "depth", value: "1", state: "new" }, { name: "seen size", value: "9" }] },
          ],
        },
        {
          title: "Follow one shortest chain",
          body:
            "BFS expands whole levels, so the shortest path can be read off afterwards: `0000 → 9000 → 9100 → 9200 → 9201 → 9202`, at depths 0 to 5. Each step computes the next neighbour, e.g. wheel 1 of `9000`: `(0 + 1) % 10 = 1 → 9100`.\n\nAll of these states are free - none is a deadend.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "one shortest chain",
              values: ["0000", "9000", "9100", "9200", "9201", "9202"],
              indexLabels: ["d0", "d1", "d2", "d3", "d4", "d5"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
            },
            { kind: "calc", label: "wheel 1 of 9000", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "9202 at depth 5: turn wheel 0",
          body:
            "`9202` leaves the queue at depth 5. Turning wheel 0 up: `9 + 1 = 10`, and `10 mod 10 = 0`, giving `0202`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "9202",
              chars: true,
              values: ["9", "2", "0", "2"],
              indexLabels: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "wheel", index: 0 }],
            },
            { kind: "calc", left: "9", op: "+", right: "1", result: "10" },
            { kind: "calc", left: "10", op: "mod", right: "10", result: "0" },
            { kind: "array", label: "neighbour", chars: true, values: ["0", "2", "0", "2"], indexLabels: [0, 1, 2, 3], states: { 0: "found" } },
          ],
        },
        {
          title: "0202 is free and new → enqueue",
          body:
            "`0202` is not in `dead` (the deadends are `0201` and `0102`, one digit away) and not in `seen`. It joins `next_queue` at depth 6.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "checks for 0202",
              entries: [
                { key: "in dead?", value: "no", state: "found" },
                { key: "in seen?", value: "no", state: "found" },
                { key: "depth", value: "6", state: "new" },
              ],
            },
            { kind: "array", label: "next_queue", values: ["0202"] },
          ],
        },
        {
          title: "Pop 0202 → target → return 6",
          body:
            "When `0202` reaches the front, `state == target` is finally true and the stored depth is returned: **6**.\n\nWhy is it minimal? BFS finishes every depth-5 state before any depth-6 state, so no shorter path to `0202` can exist.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why BFS is the right tool",
            text: "The first time a state is dequeued, its depth is the shortest distance from 0000 - and every vertex is enqueued at most once.",
          },
          visual: [
            { kind: "array", label: "0202", chars: true, values: ["0", "2", "0", "2"], indexLabels: [0, 1, 2, 3], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "6", sub: "shortest distance from 0000 to 0202" },
          ],
        },
      ],
    },
    {
      id: "bidirectional-bfs",
      name: "Bidirectional BFS",
      tagline: "Grow one frontier from 0000 and another from the target, always expanding the smaller - stop when they touch.",
      time: "O(8^(d/2)) frontier work in practice",
      space: "O(10⁴)",
      pseudocode: [
        "dead = set(deadends)",
        'if "0000" in dead or target in dead: return -1',
        'dist_f, dist_b = {"0000": 0}, {target: 0}',
        'front, back = {"0000"}, {target}',
        "while front and back:",
        "    if len(front) > len(back): swap sides (and their dist maps)",
        "    nxt = set()",
        "    for state in front:",
        "        for nb in neighbors(state):",
        "            if nb in dead or nb in dist_f: continue",
        "            if nb in dist_b: return dist_f[state] + 1 + dist_b[nb]",
        "            dist_f[nb] = dist_f[state] + 1",
        "            nxt.add(nb)",
        "    front = nxt",
        "return -1",
      ],
      code: `def open_lock(deadends, target):
    dead = set(deadends)
    if "0000" in dead or target in dead:
        return -1
    dist_f, dist_b = {"0000": 0}, {target: 0}
    front, back = {"0000"}, {target}
    while front and back:
        if len(front) > len(back):
            front, back = back, front
            dist_f, dist_b = dist_b, dist_f
        nxt = set()
        for state in front:
            for nb in neighbors(state):
                if nb in dead or nb in dist_f:
                    continue
                if nb in dist_b:
                    return dist_f[state] + 1 + dist_b[nb]
                dist_f[nb] = dist_f[state] + 1
                nxt.add(nb)
        front = nxt
    return -1`,
      steps: [
        {
          title: "Two frontiers, one from each end",
          body:
            "Instead of one wave from `0000`, keep a frontier at each end: `front = {0000}` and `back = {0202}`, each with a distance map. A path exists as soon as an expansion from one side touches a state the other side has already seen.\n\nExpanding the **smaller** frontier keeps both searches shallow.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "frontiers",
              entries: [
                { key: "0000", value: "front · dist 0", state: "active" },
                { key: "0202", value: "back · dist 0", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "front size", value: "1" }, { name: "back size", value: "1" }] },
          ],
        },
        {
          title: "Expand 0000: compute 9000 first",
          body:
            "Sizes are equal (1 vs 1), so expand the front. Turning wheel 0 down: `(0 - 1) % 10 = 9` → `9000`; the other seven neighbours are computed the same way and added to `nxt`.\n\nAfter this level the front holds 8 states.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "calc", left: "−1", op: "mod", right: "10", result: "9" },
            {
              kind: "array",
              label: "front after expanding 0000",
              values: ["9000", "1000", "0900", "0100", "0090", "0010", "0009", "0001"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "front size", value: "8" }, { name: "back size", value: "1" }] },
          ],
        },
        {
          title: "8 > 1 → swap sides",
          body:
            "The next level should expand the smaller side, so swap: `front = {0202}` (1 state) and `back` becomes the 8 states around `0000`. The distance maps swap along with them.\n\nThis is the only bookkeeping trick: after the swap, `front` is always the cheaper side.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "sizes", left: "8", op: ">", right: "1", result: "True", verdictText: "swap front and back" },
            {
              kind: "hash",
              label: "after swap",
              entries: [
                { key: "0202", value: "front · dist 0", state: "active" },
                { key: "9000", value: "back · dist 1" },
                { key: "1000", value: "back · dist 1" },
              ],
            },
          ],
        },
        {
          title: "Expand 0202: wheel 1 down gives 0102",
          body:
            "Wheel 1 of `0202` shows 2: `(2 - 1) % 10 = 1`, so the neighbour is `0102`. But `0102` is a deadend - the check rejects it before it is ever added.\n\nCompute the neighbour, then filter it.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "0202",
              chars: true,
              values: ["0", "2", "0", "2"],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "wheel", index: 1 }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "hash",
              label: "0102",
              entries: [{ key: "in dead?", value: "yes → skip", state: "muted" }],
            },
          ],
        },
        {
          title: "The other 6 neighbours enqueue",
          body:
            "Of `0202`'s 8 neighbours, two are dead (`0102` and `0201`). The remaining six - `0302`, `1202`, `0203`, `0212`, `0292`, `9202` - join `nxt` at distance 1 from the target.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "front after expanding 0202",
              values: ["0302", "1202", "0203", "0212", "0292", "9202"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "hash", label: "dist map", entries: [{ key: "0302..9202", value: "all dist 1", state: "new" }] },
          ],
        },
        {
          title: "Keep expanding the smaller side",
          body:
            "The frontiers alternate: the 6-state side becomes 28, the 8-state side becomes 31, then 28 expands to 84. The huge depth-6 level that plain BFS builds is never created - each side only reaches about three moves out.\n\nEvery level, the sizes are compared before choosing which side to expand.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "frontier sizes, in expansion order",
              values: [1, 1, 6, 8, 28, 31],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              caption: "states in the frontier expanded at each round",
            },
            { kind: "vars", items: [{ name: "each side reaches", value: "depth ≤ 3" }, { name: "plain BFS reaches", value: "depth 6" }] },
          ],
        },
        {
          title: "The frontiers meet: 0190 ↔ 0290",
          body:
            "Expanding the 31-state side, state `0190` - two moves from `0000` - has neighbour `0290`, which the target side already reached in three moves.\n\nThe path is `2` moves + the joining edge + `3` moves: `2 + 1 + 3 = 6`. Return it immediately - both searches are breadth-first, so this is the shortest meeting.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "meeting edge",
              values: ["0000", "0100", "0190", "0290", "0291", "0292", "0202"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found", 4: "visited", 5: "visited", 6: "visited" },
              caption: "green = the two states that touch",
            },
            { kind: "calc", left: "2", op: "+ 1 +", right: "3", result: "6", verdict: "match", verdictText: "front touched back" },
            { kind: "answer", label: "return", value: "6", sub: "two shallow searches instead of one depth-6 search" },
          ],
        },
      ],
    },
  ],
};
