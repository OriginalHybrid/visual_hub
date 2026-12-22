import type { Lesson } from "../../lib/types";

export const reachANumber: Lesson = {
  question: 754,
  statement:
    "You start at position 0 on an infinite number line. On the i-th move you walk exactly `i` steps - left or right - and then `i` grows by 1. Given `target` (it may be negative), return the minimum number of moves needed to land exactly on it.",
  example: {
    input: "target = 2",
    output: "3",
    explanation: "1 - 2 + 3 = 2. Two moves only reach -3, -1, 1 or 3, so three moves are needed.",
  },
  tags: ["Math", "Breadth-First Search"],
  approaches: [
    {
      id: "bfs",
      name: "BFS over positions",
      tagline: "Explore every position reachable in 1, 2, 3... moves until the target shows up.",
      time: "O(2^moves)",
      space: "O(2^moves)",
      pseudocode: [
        "target = abs(target)",
        "frontier, moves = {0}, 0",
        "while target not in frontier:",
        "    moves += 1",
        "    nxt = {p + moves for p in frontier}",
        "    nxt |= {p - moves for p in frontier}",
        "    frontier = nxt",
        "return moves",
      ],
      code: `def reach_number(target):
    target = abs(target)
    frontier = {0}
    moves = 0
    while target not in frontier:
        moves += 1
        nxt = {p + moves for p in frontier}
        nxt |= {p - moves for p in frontier}
        frontier = nxt
    return moves`,
      steps: [
        {
          title: "Start: only position 0",
          body:
            "BFS explores by move count: `frontier` holds every position reachable with exactly `moves` moves. Because we expand level by level, the first level containing the target is automatically the minimum.\n\nThe number line is symmetric, so `abs(target)` loses nothing - but positions themselves can be negative, so the frontier keeps every value.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "frontier (moves = 0)", values: [0], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "target", value: "2" }, { name: "moves", value: "0" }] },
          ],
        },
        {
          title: "moves = 1 · expand 0 ± 1",
          body:
            "From `0` the first move is 1 step either way: `0 + 1 = 1` and `0 - 1 = -1`. The new frontier is `{-1, 1}`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "array", label: "frontier (moves = 1)", values: [-1, 1], states: { 0: "active", 1: "active" } },
            { kind: "vars", items: [{ name: "moves", value: "1" }] },
          ],
        },
        {
          title: "moves = 2 · expand by ±2",
          body:
            "Each position branches into `p + 2` and `p - 2`: `1 + 2 = 3`, `1 - 2 = -1`, `-1 + 2 = 1`, `-1 - 2 = -3`. The frontier becomes `{-3, -1, 1, 3}`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", left: "−1", op: "−", right: "2", result: "−3" },
            {
              kind: "array",
              label: "frontier (moves = 2)",
              values: [-3, -1, 1, 3],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            { kind: "vars", items: [{ name: "moves", value: "2" }] },
          ],
        },
        {
          title: "Is 2 in {-3, -1, 1, 3}? No",
          body:
            "The target is not in the frontier yet. Notice it sits exactly between `1` and `3` - one more move is needed to hit it.\n\nThe while condition `target not in frontier` is checked before each expansion, so the search simply continues.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "frontier (moves = 2)",
              values: [-3, -1, 1, 3],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "2 in frontier?", value: "no", state: "muted" }, { name: "moves", value: "2" }] },
          ],
        },
        {
          title: "moves = 3 · −1 + 3 = 2 → hit",
          body:
            "Expanding by ±3 reaches `2` from `-1`: `-1 + 3 = 2`. The full frontier is `{-6, -4, -2, 0, 2, 4, 6}`, and it contains the target.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "−1", op: "+", right: "3", result: "2", verdict: "match", verdictText: "target reached" },
            {
              kind: "array",
              label: "frontier (moves = 3)",
              values: [-6, -4, -2, 0, 2, 4, 6],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found", 5: "muted", 6: "muted" },
            },
            { kind: "vars", items: [{ name: "moves", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The target appeared at level 3, so 3 is minimal: `0 → 1 → -1 → 2` using moves `+1, -2, +3`.\n\nBFS is correct but exponential - the frontier doubles every move. The next approach reasons about the sum instead of enumerating positions.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "witness path",
              values: [0, 1, -1, 2],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "found" },
              indexLabels: ["start", "+1", "-2", "+3"],
            },
            { kind: "answer", label: "return", value: "3", sub: "1 − 2 + 3 = 2" },
          ],
        },
      ],
    },
    {
      id: "simulate-parity",
      name: "Add steps, fix parity",
      tagline: "Keep adding 1+2+3... until the total passes the target, then repair the parity.",
      time: "O(√target)",
      space: "O(1)",
      pseudocode: [
        "target = abs(target); moves, total = 0, 0",
        "while total < target:",
        "    moves += 1",
        "    total += moves",
        "while (total - target) % 2 != 0:      # excess must be even",
        "    moves += 1",
        "    total += moves",
        "return moves",
      ],
      code: `def reach_number(target):
    target = abs(target)
    moves, total = 0, 0
    while total < target:
        moves += 1
        total += moves
    while (total - target) % 2 != 0:
        moves += 1
        total += moves
    return moves`,
      steps: [
        {
          title: "All moves to the right: sum 1+2+3...",
          body:
            "If every move goes right, after `m` moves we stand at `S_m = 1 + 2 + ... + m`. Flipping one move from right to left lowers the position by twice that move - an **even** amount.\n\nSo a position `p` is reachable in `m` moves exactly when `p ≤ S_m` and `S_m - p` is even. Start by growing `S_m` until it passes the target.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "target", value: "2" }, { name: "moves", value: "0" }, { name: "total", value: "0" }] },
            { kind: "hash", label: "flip changes sum by", entries: [{ key: "2 × step", value: "always even" }] },
          ],
        },
        {
          title: "Add 1 · total = 1 < 2",
          body: "First step: `0 + 1 = 1`, still below the target, so keep adding.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "too-small", verdictText: "1 < target 2" },
            { kind: "vars", items: [{ name: "moves", value: "1" }, { name: "total", value: "1" }] },
          ],
        },
        {
          title: "Add 2 · total = 3 ≥ 2",
          body:
            "`1 + 2 = 3` passes the target. The excess is `3 - 2 = 1`, so simply flipping a sign would change the sum by `2 × step` - always even - and could never remove exactly 1.\n\nWe stop adding here and check the excess.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "2", result: "3", verdict: "too-big", verdictText: "3 > target 2" },
            { kind: "vars", items: [{ name: "moves", value: "2" }, { name: "total", value: "3" }] },
          ],
        },
        {
          title: "Excess 3 − 2 = 1 is odd",
          body:
            "A flip of step `s` replaces `+s` by `-s`, changing the total by `2s` - even. An odd excess therefore cannot be fixed at this length; one more move is required.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "2", result: "1", verdictText: "odd → add another step" },
            { kind: "vars", items: [{ name: "(total − target) % 2", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Add 3 · total = 6, excess 4 even",
          body:
            "`3 + 3 = 6`, and `6 - 2 = 4` is even - now the excess can be removed by flipping. Flipping step 2 removes `2 × 2 = 4`: `1 - 2 + 3 = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            { kind: "calc", left: "6", op: "−", right: "2", result: "4", verdict: "match", verdictText: "even → fixable" },
          ],
        },
        {
          title: "Flip step 2 to check the witness",
          body:
            "Sum with all moves right: `1 + 2 + 3 = 6`. Flip step 2: `1 - 2 + 3 = 2` - exactly the target. The parity test said even excess is fixable, and here is the concrete sign choice.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "signed moves", values: [1, -2, 3], indexLabels: ["step 1", "step 2", "step 3"], states: { 1: "compare" } },
            { kind: "calc", left: "1 − 2", op: "+", right: "3", result: "2", verdict: "match", verdictText: "= target" },
          ],
        },
        {
          title: "Return 3",
          body:
            "The loop stopped at `moves = 3`. Growing the total costs `O(√target)` additions, with no search at all.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(√target) time · O(1) space" }],
        },
      ],
    },
    {
      id: "closed-form",
      name: "Closed form + parity",
      tagline: "Solve k(k+1)/2 ≥ target with the quadratic formula, then adjust by at most 2.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "target = abs(target)",
        "k = ceil((sqrt(1 + 8 * target) - 1) / 2)    # smallest k with k(k+1)/2 >= target",
        "total = k * (k + 1) // 2",
        "if (total - target) % 2 == 0:",
        "    return k",
        "return k + 1 if k % 2 == 0 else k + 2",
      ],
      code: `import math

def reach_number(target):
    target = abs(target)
    k = math.ceil((math.sqrt(1 + 8 * target) - 1) / 2)
    total = k * (k + 1) // 2
    if (total - target) % 2 == 0:
        return k
    return k + 1 if k % 2 == 0 else k + 2`,
      steps: [
        {
          title: "Skip the loop: solve the quadratic",
          body:
            "The smallest `k` with `k(k+1)/2 ≥ target` is the positive root of `k² + k - 2·target = 0`, rounded up: `k = ceil((√(1 + 8·target) - 1) / 2)`.\n\nThe parity rule stays the same: if `S_k - target` is even, `k` moves suffice.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "target", value: "2" }, { name: "need", value: "k(k+1)/2 ≥ 2" }] },
          ],
        },
        {
          title: "k = 1 · S₁ = 1 is too small",
          body: "Check the smallest candidate: `1·2/2 = 1 < 2`, so one move cannot reach the target.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
            { kind: "calc", left: "2", op: "÷", right: "2", result: "1", verdict: "too-small", verdictText: "S₁ = 1 < 2" },
          ],
        },
        {
          title: "k = 2 · S₂ = 3 ≥ 2",
          body: "Next candidate: `2·3/2 = 3 ≥ 2`. So `k = 2` is the first length whose sum passes the target.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2 × 3", op: "÷", right: "2", result: "3", verdict: "too-big", verdictText: "S₂ = 3 ≥ 2" },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "total", value: "3" }] },
          ],
        },
        {
          title: "Formula check: ⌈(√17 − 1)/2⌉ = 2",
          body:
            "Same answer without trying candidates: `1 + 8·2 = 17`, `√17 ≈ 4.123`, `(4.123 - 1)/2 ≈ 1.561`, and the ceiling is `2`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1 + 8×2", op: "=", right: "√17", result: "4.123" },
            { kind: "calc", left: "4.123 − 1", op: "÷", right: "2", result: "1.561", verdictText: "ceil → k = 2" },
          ],
        },
        {
          title: "Excess 1 is odd → go one step further",
          body:
            "`total - target = 3 - 2 = 1` is odd, so 2 moves cannot work. Adding the next step flips parity only if that step is odd: `k = 2` is even, so `k + 1 = 3` is odd and one extra move is enough.\n\nIf `k` had been odd, `k + 1` would be even and we would need `k + 2`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "2", result: "1", verdictText: "odd → k + 1" },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "k % 2", value: "0" }, { name: "return", value: "k + 1 = 3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Constant time and constant space: the quadratic gives the length, and parity corrects it by at most two moves.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(1) time · O(1) space" }],
        },
      ],
    },
  ],
};
