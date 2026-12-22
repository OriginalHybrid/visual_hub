import type { Lesson } from "../../lib/types";

export const freedomTrail: Lesson = {
  question: 514,
  statement:
    "A ring of characters is mounted on a dial with index 0 at 12 o'clock. Spell `key`: rotate the ring one position clockwise or counterclockwise (1 step each), and press the button (1 step) whenever the character at 12 o'clock matches the next needed character. Return the minimum total steps.",
  example: {
    input: 'ring = "godding", key = "gd"',
    output: "4",
    explanation: '"g" is already at 12 o\'clock - press it (1). Rotate 2 steps to the "d" at index 2 and press (3 more): 4 in total.',
  },
  tags: ["String", "Dynamic Programming", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "brute-force-dfs",
      name: "Try every matching position",
      tagline: "At each key character, branch to every ring position that matches and keep the cheapest branch.",
      time: "O(r^k) · r = ring, k = key",
      space: "O(k)",
      pseudocode: [
        "def dfs(ring_i, key_i):",
        "    if key_i == len(key): return 0",
        "    best = inf",
        "    for j in range(len(ring)):",
        "        if ring[j] == key[key_i]:",
        "            dist = min(abs(j - ring_i), len(ring) - abs(j - ring_i))",
        "            best = min(best, dist + 1 + dfs(j, key_i + 1))",
        "    return best",
        "return dfs(0, 0)",
      ],
      code: `def find_rotate_steps(ring, key):
    n = len(ring)
    def dfs(ring_i, key_i):
        if key_i == len(key):
            return 0
        best = float("inf")
        for j in range(n):
            if ring[j] == key[key_i]:
                dist = min(abs(j - ring_i), n - abs(j - ring_i))
                best = min(best, dist + 1 + dfs(j, key_i + 1))
        return best
    return dfs(0, 0)`,
      steps: [
        {
          title: "Start at ring index 0, key index 0",
          body:
            "The ring starts with index 0 at 12 o'clock and nothing is spelled yet. `dfs(ring_i, key_i)` returns the cheapest way to finish the key from that state.\n\nEvery call explores all matching positions - correct, but the same states are recomputed over and over.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 0: "active" },
              pointers: [{ name: "ring_i", index: 0 }],
            },
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["g", "d"],
              states: { 0: "active" },
              pointers: [{ name: "key_i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "ring_i=0, key_i=0", state: "active" }],
            },
          ],
        },
        {
          title: "Scan the ring for 'g': positions 0 and 6",
          body:
            "`key[0]` is 'g', so the loop only branches where `ring[j] == 'g'`. Two positions qualify: 0 and 6.\n\nEach candidate is measured one at a time.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 0: "compare", 6: "compare" },
              pointers: [{ name: "ring_i", index: 0 }],
            },
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["g", "d"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "matching j", entries: [{ key: "j", value: "0, 6" }] },
          ],
        },
        {
          title: "j = 0 - compute the rotation distance",
          body:
            "Clockwise takes `|j - ring_i|` steps, counterclockwise takes `n - |j - ring_i|`. Keep the smaller. For j = 0 from ring_i = 0: min(0, 7).",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 0: "active", 6: "muted" },
              pointers: [{ name: "ring_i", index: 0 }],
            },
            {
              kind: "calc",
              label: "rotation distance",
              left: "|0 - 0| = 0",
              op: "vs",
              right: "7 - 0 = 7",
              result: "0",
            },
          ],
        },
        {
          title: "Branch j = 0: press and descend",
          body:
            "The branch costs `dist + 1 + dfs(0, 1)`: rotations, one press, then the rest of the key. The recursive part is unknown, so descend into it.\n\nNow the key index is 1 and the ring is still at 0.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 0: "visited" },
              pointers: [{ name: "ring_i", index: 0 }],
            },
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["g", "d"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "key_i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "ring_i=0, key_i=1", state: "active" },
                { name: "dfs", args: "ring_i=0, key_i=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "dist", value: "0" },
                { name: "press", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Inside: 'd' at 2 - distance 2",
          body:
            "`key[1]` is 'd', found at ring positions 2 and 3. From ring_i = 0, the distance to 2 is min(2, 5).",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 2: "compare", 3: "compare" },
              pointers: [{ name: "ring_i", index: 0 }],
            },
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["g", "d"],
              states: { 1: "active" },
              pointers: [{ name: "key_i", index: 1 }],
            },
            {
              kind: "calc",
              label: "rotation distance",
              left: "|2 - 0| = 2",
              op: "vs",
              right: "7 - 2 = 5",
              result: "2",
            },
          ],
        },
        {
          title: "d at 2 costs 2 + 1 = 3",
          body:
            "Rotate 2, press once: `dfs(0, 1)` can finish in 3. The other 'd' at 3 costs 3 + 1 = 4, so the minimum for this call is 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 2: "found", 3: "muted" },
            },
            { kind: "calc", label: "d at 2", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "dfs(0, 1)", value: "3", state: "found" }] },
          ],
        },
        {
          title: "First branch total: 1 + 3 = 4",
          body:
            "Back in the outer call: `dist + 1 + dfs(0, 1)` = 0 + 1 + 3. `best` for `dfs(0, 0)` becomes 4.\n\nThe other candidate, j = 6, must now try to beat it.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "branch j = 0", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "j = 6 - distance min(6, 1) = 1",
          body:
            "The second 'g' is at index 6. Clockwise is 6 steps, counterclockwise is 7 - 6 = 1 step, so the shorter way is 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 0: "visited", 6: "active" },
              pointers: [{ name: "ring_i", index: 0 }],
            },
            {
              kind: "calc",
              label: "rotation distance",
              left: "|6 - 0| = 6",
              op: "vs",
              right: "7 - 6 = 1",
              result: "1",
            },
          ],
        },
        {
          title: "Branch j = 6: 2 + 4 = 6",
          body:
            "Rotate 1, press 1, then `dfs(6, 1)`: 'd' is 3 away from 6, so it finishes in 3 + 1 = 4.\n\nTotal 1 + 1 + 4 = 6 - worse than 4.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "dfs(6, 1)", left: "3", op: "+", right: "1", result: "4" },
            { kind: "calc", label: "branch j = 6", left: "2", op: "+", right: "4", result: "6" },
            { kind: "vars", items: [{ name: "best", value: "4" }] },
          ],
        },
        {
          title: "min(4, 6) = 4",
          body:
            "The outer call returns the smaller branch. Every path was tried, so 4 is exact - but the work repeats: the same (ring_i, key_i) states are recomputed many times.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 0: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: "4", sub: "rotate 0 + press, then rotate 2 + press" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP",
      tagline: "dp[i] = cheapest cost with the ring stopped at index i after spelling a prefix of the key.",
      time: "O(k·r²)",
      space: "O(r)",
      pseudocode: [
        "dp = [0 if i == 0 else inf for i in range(n)]",
        "for ch in key:",
        "    ndp = [inf] * n",
        "    for j in range(n):",
        "        if ring[j] != ch: continue",
        "        for k in range(n):",
        "            if dp[k] == inf: continue",
        "            dist = min(abs(j - k), n - abs(j - k))",
        "            ndp[j] = min(ndp[j], dp[k] + dist + 1)",
        "    dp = ndp",
        "return min(dp)",
      ],
      code: `def find_rotate_steps(ring, key):
    n = len(ring)
    inf = float("inf")
    dp = [0 if i == 0 else inf for i in range(n)]
    for ch in key:
        ndp = [inf] * n
        for j in range(n):
            if ring[j] != ch:
                continue
            for k in range(n):
                if dp[k] == inf:
                    continue
                dist = min(abs(j - k), n - abs(j - k))
                ndp[j] = min(ndp[j], dp[k] + dist + 1)
        dp = ndp
    return min(dp)`,
      steps: [
        {
          title: "Base row: dp[0] = 0, rest ∞",
          body:
            "`dp[i]` is the cheapest cost after spelling the key prefix so far with the ring stopped at index i. Before any character only index 0 is reachable, at cost 0.\n\nEvery other stopping point is unreachable, marked ∞.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 0: "active" },
              pointers: [{ name: "ring_i", index: 0 }],
            },
            {
              kind: "array",
              label: "dp (cost per ring index)",
              values: ["0", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "key[0] = 'g' - only j = 0 and 6 can be pressed",
          body:
            "For each key character, only ring positions holding that character are worth considering. For 'g': 0 and 6.\n\nEach candidate j then tries every reachable source k.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 0: "compare", 6: "compare" },
            },
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["g", "d"],
              states: { 0: "active" },
              pointers: [{ name: "key_i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "j candidates", value: "0, 6" }] },
          ],
        },
        {
          title: "j = 0 from k = 0: distance 0, cost 1",
          body:
            "First the distance: min(|0 - 0|, 7 - 0) = 0. Then the candidate: `dp[0] + dist + 1` = 0 + 0 + 1.\n\n`ndp[0]` becomes 1.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "distance", left: "|0 - 0|", op: "vs", right: "7 - 0", result: "0" },
            { kind: "calc", label: "candidate", left: "0", op: "+", right: "0 + 1", result: "1" },
            {
              kind: "array",
              label: "ndp",
              values: ["1", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "j = 6 from k = 0: distance 1, cost 2",
          body:
            "For j = 6: min(|6 - 0| = 6, 7 - 6 = 1) = 1. Candidate: 0 + 1 + 1 = 2.\n\nThis key character is done - `dp` becomes [1, ∞, ∞, ∞, ∞, ∞, 2].",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "distance", left: "|6 - 0|", op: "vs", right: "7 - 6", result: "1" },
            { kind: "calc", label: "candidate", left: "0", op: "+", right: "1 + 1", result: "2" },
            {
              kind: "array",
              label: "dp after 'g'",
              values: ["1", "∞", "∞", "∞", "∞", "∞", "2"],
              states: { 0: "found", 6: "found" },
            },
          ],
        },
        {
          title: "Next key char 'd' - j = 2 and 3",
          body:
            "Now `dp` has two reachable sources: k = 0 (cost 1) and k = 6 (cost 2). For 'd' the matching positions are 2 and 3.\n\nEach j compares both sources.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 2: "compare", 3: "compare" },
            },
            {
              kind: "array",
              label: "dp",
              values: ["1", "∞", "∞", "∞", "∞", "∞", "2"],
              states: { 0: "active", 6: "active" },
            },
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["g", "d"],
              states: { 1: "active" },
              pointers: [{ name: "key_i", index: 1 }],
            },
          ],
        },
        {
          title: "j = 2 from k = 0: distance 2, cost 4",
          body: "min(|2 - 0| = 2, 7 - 2 = 5) = 2, so the candidate is 1 + 2 + 1 = 4.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "distance", left: "|2 - 0|", op: "vs", right: "7 - 2", result: "2" },
            { kind: "calc", label: "candidate", left: "1", op: "+", right: "2 + 1", result: "4" },
          ],
        },
        {
          title: "j = 2 from k = 6: cost 6, keep 4",
          body:
            "min(|2 - 6| = 4, 7 - 4 = 3) = 3, so this source gives 2 + 3 + 1 = 6.\n\n`ndp[2] = min(4, 6) = 4` - the better source wins.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "distance", left: "|2 - 6|", op: "vs", right: "7 - 4", result: "3" },
            { kind: "calc", label: "candidate", left: "2", op: "+", right: "3 + 1", result: "6" },
            {
              kind: "array",
              label: "ndp",
              values: ["∞", "∞", "4", "∞", "∞", "∞", "∞"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "j = 3: best is 1 + 3 + 1 = 5",
          body:
            "From k = 0: min(3, 4) = 3, giving 1 + 3 + 1 = 5. From k = 6: min(3, 4) = 3, giving 2 + 3 + 1 = 6.\n\n`ndp[3] = 5`. Final dp: [∞, ∞, 4, 5, ∞, ∞, ∞].",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "from k = 0", left: "1", op: "+", right: "3 + 1", result: "5" },
            { kind: "calc", label: "from k = 6", left: "2", op: "+", right: "3 + 1", result: "6" },
            {
              kind: "array",
              label: "dp after 'd'",
              values: ["∞", "∞", "4", "5", "∞", "∞", "∞"],
              states: { 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return min(dp) = 4",
          body:
            "After the whole key the answer is the cheapest stopping point: min(4, 5) = 4.\n\nThe DP never branches - each (j, k) pair is evaluated once, O(k·r²) in total.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "vs",
              right: "5",
              result: "min = 4",
              verdict: "match",
              verdictText: "cheapest final stop",
            },
            { kind: "answer", label: "return", value: "4", sub: "press 'g' at 0, rotate 2, press 'd'" },
          ],
        },
      ],
    },
    {
      id: "bfs-states",
      name: "BFS over states",
      tagline: "A state is (ring index, key index). Every rotation and press costs 1, so BFS finds the shortest route.",
      time: "O(r·k)",
      space: "O(r·k)",
      pseudocode: [
        "q = deque([(0, 0, 0)])        # steps, ring index, key index",
        "seen = {(0, 0)}",
        "while q:",
        "    steps, r, k = q.popleft()",
        "    if k == len(key): return steps",
        "    moves = [((r+1) % n, k), ((r-1) % n, k)]",
        "    if ring[r] == key[k]: moves.append((r, k + 1))",
        "    for state in moves:",
        "        if state not in seen:",
        "            seen.add(state)",
        "            q.append((steps + 1, *state))",
      ],
      code: `from collections import deque
def find_rotate_steps(ring, key):
    n, m = len(ring), len(key)
    q = deque([(0, 0, 0)])
    seen = {(0, 0)}
    while q:
        steps, r, k = q.popleft()
        if k == m:
            return steps
        moves = [((r + 1) % n, k), ((r - 1) % n, k)]
        if ring[r] == key[k]:
            moves.append((r, k + 1))
        for state in moves:
            if state not in seen:
                seen.add(state)
                q.append((steps + 1, *state))`,
      steps: [
        {
          title: "Start: state (0, 0) at 0 steps",
          body:
            "A state is `(ring index, key index)`: where the 12 o'clock pointer is and how much of the key is spelled. Every move - rotate either way, or press - costs exactly 1, so BFS gives shortest distances.\n\n`seen` stops a state from being revisited at a higher cost.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 0: "active" },
              pointers: [{ name: "ring_i", index: 0 }],
            },
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["g", "d"],
              states: { 0: "active" },
              pointers: [{ name: "key_i", index: 0 }],
            },
            { kind: "hash", label: "seen (ring, key)", entries: [{ key: "(0, 0)", value: "cost 0" }] },
          ],
        },
        {
          title: "From (0, 0): press is legal",
          body:
            "Pop (0, 0). Rotating gives (1, 0) and (6, 0). Pressing requires `ring[0] == key[0]` - both are 'g' - so (0, 1) is a third neighbour.\n\nAll three enter the queue at cost 1.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 0: "compare" },
              pointers: [{ name: "ring_i", index: 0 }],
            },
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["g", "d"],
              states: { 0: "active" },
              pointers: [{ name: "key_i", index: 0 }],
            },
            {
              kind: "hash",
              label: "enqueued at cost 1",
              entries: [
                { key: "(1, 0)", value: "rotate clockwise" },
                { key: "(6, 0)", value: "rotate counterclockwise" },
                { key: "(0, 1)", value: "press 'g'", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Layer 1 to 2: the frontier spreads",
          body:
            "Expanding every cost-1 state adds its neighbours at cost 2: (2, 0) and (5, 0) by rotating, (1, 1) from (0, 1), and (6, 1) because ring[6] is also 'g' and can be pressed.\n\nBFS always finishes a whole cost layer before the next.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "enqueued at cost 2",
              entries: [
                { key: "(2, 0)", value: "rotate" },
                { key: "(5, 0)", value: "rotate" },
                { key: "(1, 1)", value: "rotate" },
                { key: "(6, 1)", value: "press 'g'" },
              ],
            },
          ],
        },
        {
          title: "Layer 2 to 3: (2, 1) reached",
          body:
            "Cost-3 states include (2, 1): ring at the 'd' at index 2, key waiting for 'd'. From (0, 1) that is 2 rotations: min(|2 - 0|, 7 - 2) = 2, total 1 + 2 = 3.\n\n(3, 1) only appears at cost 4, via other rotations.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 2: "active" },
              pointers: [{ name: "ring_i", index: 2 }],
            },
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["g", "d"],
              states: { 1: "active" },
              pointers: [{ name: "key_i", index: 1 }],
            },
            { kind: "calc", label: "cost to (2, 1)", left: "1", op: "+", right: "2 rotations", result: "3" },
            {
              kind: "hash",
              label: "enqueued at cost 3",
              entries: [
                { key: "(3, 0)", value: "rotate" },
                { key: "(4, 0)", value: "rotate" },
                { key: "(5, 1)", value: "rotate" },
                { key: "(2, 1)", value: "rotate", state: "new" },
              ],
            },
          ],
        },
        {
          title: "At (2, 1): ring[2] = 'd' = key[1], press",
          body:
            "Pop (2, 1). The pointer shows 'd' and the next key character is 'd', so the press edge is legal: (2, 2) is enqueued at cost 4.\n\nThis is the first state where the whole key is spelled.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ring",
              chars: true,
              values: ["g", "o", "d", "d", "i", "n", "g"],
              states: { 2: "found" },
              pointers: [{ name: "ring_i", index: 2 }],
            },
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["g", "d"],
              states: { 1: "found" },
              pointers: [{ name: "key_i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ring[2]", value: "d" },
                { name: "key[1]", value: "d" },
                { name: "press", value: "allowed", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "enqueued at cost 4",
              entries: [{ key: "(2, 2)", value: "press - key complete", state: "new" }],
            },
          ],
        },
        {
          title: "Pop (2, 2): key complete, return 4",
          body:
            "When (2, 2) reaches the front, `k == len(key)` and BFS returns its cost: 4.\n\nBecause BFS pops states in increasing cost, the first completed key is guaranteed optimal - no need to try the rest.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "press 'g' at 0, rotate 2, press 'd'" },
          ],
        },
      ],
    },
  ],
};
