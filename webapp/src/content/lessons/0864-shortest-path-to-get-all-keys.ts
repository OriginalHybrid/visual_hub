import type { Lesson } from "../../lib/types";

/** Canonical LeetCode grid: 3 rows x 5 columns. */
const grid: string[][] = [
  ["@", ".", "a", ".", "."],
  ["#", "#", "#", ".", "#"],
  ["b", ".", "A", ".", "B"],
];

export const shortestPathToGetAllKeys: Lesson = {
  question: 864,
  statement:
    "You are given an `m × n` grid where `'@'` is the start, `'.'` is floor, `'#'` is a wall, lowercase letters are keys and uppercase letters are locks. Return the minimum number of moves needed to collect every key, or `-1` if it is impossible. A lock can only be entered after its matching key has been collected.",
  example: {
    input: 'grid = ["@.a..","###.#","b.A.B"]',
    output: "8",
    explanation: "Walk right to a (2 moves), then down through A to b (6 more): 8 total.",
  },
  tags: ["Array", "Breadth-First Search", "Matrix", "Bit Manipulation"],
  approaches: [
    {
      id: "try-every-key-order",
      name: "Try every key order",
      tagline: "Guess the order in which keys are collected, BFS each leg, and keep the shortest total.",
      time: "O(k! · k · m·n)",
      space: "O(m·n)",
      pseudocode: [
        "keys = positions of every key",
        "best = infinity",
        "for order in every permutation of keys:",
        "    pos, mask, total = start, 0, 0",
        "    for dst in order:",
        "        d = BFS(pos, dst, mask)   # walls block; locks need their key",
        "        if d is None: break      # this order cannot finish",
        "        total += d",
        "        pos = dst",
        "        mask |= bit of the key at dst",
        "    else:                       # the inner loop did not break",
        "        best = min(best, total)",
        "return best if best < infinity else -1",
      ],
      code: `from itertools import permutations
from collections import deque

def shortest_path_all_keys(grid):
    rows, cols = len(grid), len(grid[0])
    keys = [(r, c) for r in range(rows) for c in range(cols) if grid[r][c].islower()]
    start = next((r, c) for r in range(rows) for c in range(cols) if grid[r][c] == '@')

    def bfs(src, dst, mask):
        queue, seen = deque([(src, 0)]), {src}
        while queue:
            (r, c), d = queue.popleft()
            if (r, c) == dst:
                return d
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if not (0 <= nr < rows and 0 <= nc < cols) or (nr, nc) in seen:
                    continue
                ch = grid[nr][nc]
                if ch == '#' or (ch.isupper() and not mask & (1 << (ord(ch) - ord('A')))):
                    continue
                seen.add((nr, nc))
                queue.append(((nr, nc), d + 1))
        return None

    best = float('inf')
    for order in permutations(keys):
        pos, mask, total = start, 0, 0
        for dst in order:
            d = bfs(pos, dst, mask)
            if d is None:
                break
            total += d
            pos = dst
            mask |= 1 << (ord(grid[dst[0]][dst[1]]) - ord('a'))
        else:
            best = min(best, total)
    return best if best < float('inf') else -1`,
      steps: [
        {
          title: "Two keys → two orders",
          body:
            "Collect the special cells first: `a` at (0,2) and `b` at (2,0). With k keys there are k! orders to try - here just (a, b) and (b, a).\n\nFor each order we BFS leg by leg: start → first key, then first key → second key, and so on. Locks are checked against the mask collected so far.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,0": "active", "0,2": "compare", "2,0": "compare" } },
            {
              kind: "vars",
              items: [
                { name: "keys", value: "a(0,2), b(2,0)" },
                { name: "orders", value: "2! = 2" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Order (a, b) · leg 1: @ → a",
          body:
            "BFS from (0,0) with mask 0. The only way out of the start is right along the top row: (0,0) → (0,1) → (0,2).\n\nSo `d = 2` moves. No lock lies on this path, so mask 0 is enough.",
          pseudoLine: 6,
          codeLine: 30,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "active", "1,0": "muted", "1,1": "muted", "1,2": "muted", "1,4": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "from", value: "@ (0,0)" },
                { name: "to", value: "a (0,2)" },
                { name: "mask", value: "0" },
                { name: "d", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pick up a → mask becomes 1",
          body:
            "Reaching a key adds it to the mask: `mask |= 1 << (ord('a') - ord('a'))`, so `0 | 1 = 1`.\n\nFrom now on A is open (bit 0 is set) while B is still closed (bit 1 is not).",
          pseudoLine: 10,
          codeLine: 35,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,0": "visited", "0,1": "visited", "0,2": "found", "2,2": "compare" } },
            {
              kind: "hash",
              label: "mask bits",
              entries: [
                { key: "a", value: "bit 0 = 1", state: "found" },
                { key: "b", value: "bit 1 = 2" },
              ],
            },
            { kind: "vars", items: [{ name: "mask", value: "01", state: "active" }] },
          ],
        },
        {
          title: "Leg 2: a → b with mask 1",
          body:
            "BFS from (0,2) to (2,0): right to (0,3), down to (1,3), down to (2,3), then left through A at (2,2) - allowed because bit 0 is in the mask - to (2,1) and finally b.\n\nThat is `d = 6` moves, so this order totals `2 + 6 = 8`.",
          pseudoLine: 8,
          codeLine: 33,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,2": "found", "0,3": "visited", "1,3": "visited", "2,3": "visited", "2,2": "found", "2,1": "visited", "2,0": "active" },
            },
            { kind: "calc", label: "total for order (a, b)", left: "2", op: "+", right: "6", result: "8", verdict: "match", verdictText: "first complete order" },
          ],
        },
        {
          title: "best = 8",
          body:
            "The inner loop finished without breaking, so `best = min(∞, 8) = 8`. Any later order must beat 8 to matter.",
          pseudoLine: 12,
          codeLine: 37,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "2,0": "found", "0,2": "found" } },
            { kind: "vars", items: [{ name: "best", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Order (b, a): b is unreachable first",
          body:
            "BFS from the start to b with mask 0 reaches the right column, but (2,2) is A - a lock - and `mask & 1 = 0`, so it is skipped. B at (2,4) is locked too.\n\n`d = None`, the loop breaks, and this order contributes nothing.",
          pseudoLine: 7,
          codeLine: 32,
          note: {
            kind: "tip",
            title: "Why the order matters",
            text: "The only entrance to b is through A, so b can never be the first key. Trying orders is exactly how brute force discovers that.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "0,4": "visited", "1,3": "visited", "2,3": "visited", "2,2": "out", "2,4": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "b" },
                { name: "mask", value: "0" },
                { name: "A needs", value: "bit 0" },
                { name: "d", value: "None", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 8",
          body:
            "Every order was tried and `best = 8`, so the answer is 8. Correct - but with 6 keys there are 720 orders, each doing up to k BFS runs.",
          pseudoLine: 13,
          codeLine: 38,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "2,0": "found", "0,2": "found" } },
            { kind: "answer", label: "return", value: "8", sub: "2 moves to a + 6 moves to b" },
          ],
        },
      ],
    },
    {
      id: "bfs-cell-keymask",
      name: "BFS over (cell, keymask)",
      tagline: "Put the mask inside the BFS state: one search over (cell, mask) pairs finds the shortest path automatically.",
      time: "O(2^k · m·n)",
      space: "O(2^k · m·n)",
      pseudocode: [
        "full = (1 << number of keys) - 1",
        "queue = [(start, mask 0, dist 0)];  seen = {(start, 0)}",
        "while queue not empty:",
        "    (cell, mask, d) = pop front",
        "    if mask == full: return d",
        "    for each neighbour of cell:",
        "        skip if off the board or a wall",
        "        nxt = mask",
        "        if neighbour is a key: nxt |= 1 << its bit",
        "        if neighbour is a lock and its bit is not in mask: skip",
        "        if (neighbour, nxt) not seen:",
        "            mark seen and push (neighbour, nxt, d + 1)",
        "return -1",
      ],
      code: `from collections import deque

def shortest_path_all_keys(grid):
    rows, cols = len(grid), len(grid[0])
    full = (1 << sum(ch.islower() for row in grid for ch in row)) - 1
    start = next((r, c) for r in range(rows) for c in range(cols) if grid[r][c] == '@')
    queue = deque([(start[0], start[1], 0, 0)])
    seen = {(start[0], start[1], 0)}
    while queue:
        r, c, mask, d = queue.popleft()
        if mask == full:
            return d
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if not (0 <= nr < rows and 0 <= nc < cols):
                continue
            ch = grid[nr][nc]
            if ch == '#':
                continue
            nxt = mask
            if ch.islower():
                nxt |= 1 << (ord(ch) - ord('a'))
            elif ch.isupper() and not mask & (1 << (ord(ch) - ord('A'))):
                continue
            if (nr, nc, nxt) not in seen:
                seen.add((nr, nc, nxt))
                queue.append((nr, nc, nxt, d + 1))
    return -1`,
      steps: [
        {
          title: "State = (cell, mask)",
          body:
            "The brute force restarted BFS for every key order. Instead, make the mask part of the state and run **one** BFS over (cell, mask) pairs.\n\nTwo keys → `full = (1 << 2) - 1 = 3` (binary 11). Start (0,0) enters with mask 0 at distance 0.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,0": "active" } },
            {
              kind: "hash",
              label: "key bits",
              entries: [
                { key: "a", value: "bit 0 = 1" },
                { key: "b", value: "bit 1 = 2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "full", value: "11 (3)" },
                { name: "mask", value: "00" },
                { name: "d", value: "0" },
              ],
            },
            { kind: "array", label: "queue (front left)", values: ["(0,0) m0 d0"] },
          ],
        },
        {
          title: "Pop (0,0): mask 0 ≠ 3",
          body:
            "Pop the front: (0,0), mask 0, d = 0. The exit test `mask == full` is `0 == 3` → false, so keep expanding.\n\nDown is (1,0), a wall: skipped before any mask work. Right is (0,1), floor: `nxt = mask = 0`, unseen, so push (0,1,0,1).",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,0": "visited", "0,1": "active", "1,0": "muted" } },
            {
              kind: "vars",
              items: [
                { name: "pop", value: "(0,0) m0 d0" },
                { name: "mask == full", value: "0 == 3 → false", state: "muted" },
              ],
            },
            { kind: "array", label: "queue (front left)", values: ["(0,1) m0 d1"] },
          ],
        },
        {
          title: "Key a: mask 0 | 1 = 1",
          body:
            "Pop (0,1) at distance 1. Right is (0,2) = 'a', a key - compute the new mask **before** pushing: `nxt = 0 | (1 << 0) = 1`.\n\nSo (0,2,1,2) enters the queue. The same cell with a different mask is a different state.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,0": "visited", "0,1": "visited", "0,2": "active" } },
            {
              kind: "hash",
              label: "mask update",
              entries: [
                { key: "mask", value: "00" },
                { key: "'a'", value: "bit 0 = 01", state: "found" },
                { key: "nxt", value: "00 | 01 = 01", state: "new" },
              ],
            },
            { kind: "array", label: "queue (front left)", values: ["(0,2) m1 d2"] },
          ],
        },
        {
          title: "Floor keeps the mask: still 1",
          body:
            "Pop (0,2), mask 1, d = 2. It is a '.', so `nxt = mask = 1` - floor never changes the mask.\n\nDown (1,2) is a wall; right (0,3) is pushed as (0,3,1,3).",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,2": "found", "0,3": "active", "1,2": "muted" } },
            { kind: "vars", items: [{ name: "mask", value: "1" }, { name: "nxt", value: "1" }] },
            { kind: "array", label: "queue (front left)", values: ["(0,3) m1 d3"] },
          ],
        },
        {
          title: "Two open neighbours at distance 4",
          body:
            "Pop (0,3), d = 3. Down (1,3) and right (0,4) are both floor, so both are pushed with mask 1 at distance 4.\n\nLeft (0,2) is already in `seen` - each (cell, mask) pair is enqueued at most once.",
          pseudoLine: 12,
          codeLine: 27,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,3": "visited", "1,3": "compare", "0,4": "compare", "0,2": "found" } },
            { kind: "array", label: "queue (front left)", values: ["(1,3) m1 d4", "(0,4) m1 d4"] },
          ],
        },
        {
          title: "Down the corridor: (2,3)",
          body:
            "Pop (1,3), d = 4. Down (2,3) is new floor → push (2,3,1,5). Up is the seen (0,3); left and right are walls.",
          pseudoLine: 12,
          codeLine: 27,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "1,3": "visited", "2,3": "active", "1,2": "muted", "1,4": "muted" } },
            { kind: "array", label: "queue (front left)", values: ["(0,4) m1 d4", "(2,3) m1 d5"] },
          ],
        },
        {
          title: "(0,4) is a dead end",
          body:
            "Pop (0,4), d = 4: right is off the board, down (1,4) is '#', left (0,3) is seen. Nothing is pushed - a dead end costs time but adds no state.",
          pseudoLine: 11,
          codeLine: 25,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "0,4": "visited", "1,4": "muted" } },
            { kind: "array", label: "queue (front left)", values: ["(2,3) m1 d5"] },
          ],
        },
        {
          title: "Lock check: A opens, B does not",
          body:
            "Pop (2,3), mask 1, d = 5. Left (2,2) is 'A': `mask & (1 << 0) = 1` → open, push (2,2,1,6).\n\nRight (2,4) is 'B': `mask & (1 << 1) = 0` → blocked, skip. Same kind of cell, different bit - the mask decides.",
          pseudoLine: 10,
          codeLine: 23,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "2,3": "visited", "2,2": "compare", "2,4": "out" } },
            {
              kind: "hash",
              label: "lock checks (mask 01)",
              entries: [
                { key: "A needs", value: "01 → 01 & 01 = open", state: "found" },
                { key: "B needs", value: "10 → 01 & 10 = blocked", state: "muted" },
              ],
            },
            { kind: "array", label: "queue (front left)", values: ["(2,2) m1 d6"] },
          ],
        },
        {
          title: "Through A: (2,1) at distance 7",
          body:
            "Pop (2,2) - the lock cell itself - d = 6. Its only new neighbour is (2,1), floor, so push (2,1,1,7).\n\nThe mask is unchanged: walking through a lock does not consume the key.",
          pseudoLine: 12,
          codeLine: 27,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "2,2": "visited", "2,1": "active" } },
            { kind: "array", label: "queue (front left)", values: ["(2,1) m1 d7"] },
          ],
        },
        {
          title: "Key b: mask 1 | 2 = 3",
          body:
            "Pop (2,1), d = 7. Left (2,0) is 'b': `nxt = 1 | (1 << 1) = 1 | 2 = 3`.\n\nThe mask now equals `full`. (2,0,3,8) is pushed.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            { kind: "matrix", label: "grid", rows: grid, states: { "2,1": "visited", "2,0": "active" } },
            {
              kind: "hash",
              label: "mask update",
              entries: [
                { key: "mask", value: "01" },
                { key: "'b'", value: "bit 1 = 10", state: "found" },
                { key: "nxt", value: "01 | 10 = 11", state: "new" },
              ],
            },
            { kind: "array", label: "queue (front left)", values: ["(2,0) m3 d8"] },
          ],
        },
        {
          title: "mask 3 == full → return 8",
          body:
            "Pop (2,0) with mask 3 = full and d = 8. The exit test passes, and BFS pops in nondecreasing distance order, so 8 is the shortest possible.\n\nEach (cell, mask) pair is processed once - at most 2^k · m·n states instead of k! orders.",
          pseudoLine: 5,
          codeLine: 12,
          note: {
            kind: "tip",
            title: "Why BFS is enough",
            text: "Every move costs exactly 1, so a plain queue visits states in distance order - no heap needed, unlike weighted variants of this problem.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: grid,
              states: { "0,1": "visited", "0,2": "found", "0,3": "visited", "1,3": "visited", "2,3": "visited", "2,2": "found", "2,1": "visited", "2,0": "found" },
            },
            { kind: "answer", label: "return", value: "8", sub: "O(2^k · m·n) time and space" },
          ],
        },
      ],
    },
  ],
};
