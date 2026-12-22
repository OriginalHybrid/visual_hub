import type { Lesson } from "../../lib/types";

export const raceCar: Lesson = {
  question: 818,
  statement:
    "Your car starts at position 0 with speed +1 on an infinite number line. Each instruction is either Accelerate (`position += speed`, then `speed *= 2`) or Reverse (`speed = -1` if `speed > 0`, else `speed = 1`). Return the minimum number of instructions needed to reach position `target`.",
  example: {
    input: "target = 3",
    output: "2",
    explanation: '"AA": 0 → 1 with speed 2, then 1 → 3 with speed 4.',
  },
  tags: ["Dynamic Programming", "Breadth-First Search"],
  approaches: [
    {
      id: "bfs-states",
      name: "BFS over (position, speed)",
      tagline: "Treat every (position, speed) pair as a graph node and let BFS find the shortest instruction path.",
      time: "O(target²) states",
      space: "O(target²)",
      pseudocode: [
        "queue = [(0, 1, 0)]      # position, speed, moves",
        "seen = {(0, 1)}",
        "while queue:",
        "    pos, speed, moves = pop front",
        "    if pos == target: return moves",
        "    accelerate = (pos + speed, speed * 2)",
        "    reverse = (pos, -1 if speed > 0 else 1)",
        "    for nxt in (accelerate, reverse):",
        "        if nxt in seen or nxt out of bounds: skip",
        "        seen.add(nxt); push (nxt, moves + 1)",
        "return -1",
      ],
      code: `from collections import deque

def racecar(target):
    queue = deque([(0, 1, 0)])        # position, speed, moves
    seen = {(0, 1)}
    while queue:
        pos, speed, moves = queue.popleft()
        if pos == target:
            return moves
        accelerate = (pos + speed, speed * 2)
        reverse = (pos, -1 if speed > 0 else 1)
        for nxt in (accelerate, reverse):
            if nxt in seen or not 0 <= nxt[0] <= 2 * target:
                continue
            seen.add(nxt)
            queue.append((nxt[0], nxt[1], moves + 1))
    return -1`,
      steps: [
        {
          title: "Start at position 0, speed +1",
          body:
            "Every state is a pair `(position, speed)`. From `(0, 1)` there are exactly two moves: **accelerate** - shift by the speed, then double it - or **reverse** - keep the position and flip the speed to ±1.\n\nBFS explores states in order of moves used, so the first time the target is popped, its move count is minimal. Positions are capped at `2·target = 6`: overshooting further can never help.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6],
              pointers: [{ name: "pos", index: 0 }],
              caption: "positions 0 … 2·target",
            },
            {
              kind: "vars",
              items: [
                { name: "position", value: "0" },
                { name: "speed", value: "+1" },
                { name: "moves", value: "0" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: ["(0, 1)"],
              states: { 0: "active" },
              caption: "front → back · (position, speed)",
            },
          ],
        },
        {
          title: "Pop (0, 1): is 0 the target?",
          body:
            "Take the front state: `pos = 0`, `speed = 1`, `moves = 0`. Compute the comparison first: `0 == 3` is False, so this state is not the answer - expand it instead.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6],
              pointers: [{ name: "pos", index: 0 }],
            },
            { kind: "calc", left: "0", op: "==", right: "3", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "position", value: "0" },
                { name: "speed", value: "1" },
                { name: "moves", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Accelerate: 0 + 1 = 1, speed 2",
          body:
            "The first child applies **A**: the position moves by the current speed (`0 + 1 = 1`) and the speed doubles (`1 × 2 = 2`), giving `(1, 2)` after 1 move.\n\nIt is in bounds and unseen, so it goes onto the queue.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "new position", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "position", value: "1" },
                { name: "speed", value: "2" },
                { name: "moves", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: ["(1, 2)"],
              states: { 0: "found" },
              caption: "pushed (position, speed)",
            },
          ],
        },
        {
          title: "Reverse: speed 1 → -1",
          body:
            "The second child applies **R**: the position stays 0, and because `speed > 0` the new speed is -1, giving `(0, -1)` after 1 move. It is also pushed.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "0",
              result: "True",
              verdictText: "speed was positive → new speed -1",
            },
            {
              kind: "vars",
              items: [
                { name: "position", value: "0" },
                { name: "speed", value: "-1" },
                { name: "moves", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: ["(1, 2)", "(0, -1)"],
              states: { 0: "active", 1: "found" },
              caption: "front → back",
            },
          ],
        },
        {
          title: "Pop (1, 2): is 1 the target?",
          body:
            "The next state out of the queue is `pos = 1`, `speed = 2`, `moves = 1`. Compute `1 == 3` - False again, keep expanding.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6],
              states: { 0: "visited" },
              pointers: [{ name: "pos", index: 1 }],
            },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "position", value: "1" },
                { name: "speed", value: "2" },
                { name: "moves", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Accelerate: 1 + 2 = 3, speed 4",
          body:
            "Apply **A**: `1 + 2 = 3` and the speed becomes 4, so `(3, 4)` joins the queue after 2 moves. Position 3 happens to be the target - but BFS only discovers that when the state is popped.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "new position", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "position", value: "3" },
                { name: "speed", value: "4" },
                { name: "moves", value: "2" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: ["(0, -1)", "(3, 4)"],
              states: { 0: "active", 1: "found" },
              caption: "front → back",
            },
          ],
        },
        {
          title: "Reverse from (1, 2): speed -1",
          body:
            "Apply **R**: the position stays 1 and the speed flips from +2 to -1. Push `(1, -1)` after 2 moves.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "0",
              result: "True",
              verdictText: "speed was positive → new speed -1",
            },
            {
              kind: "vars",
              items: [
                { name: "position", value: "1" },
                { name: "speed", value: "-1" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: ["(0, -1)", "(3, 4)", "(1, -1)"],
              caption: "front → back",
            },
          ],
        },
        {
          title: "Pop (0, -1): both children die",
          body:
            "Pop `(0, -1)` after 1 move. Compute its children:\n\n- **A**: `0 + (-1) = -1` - outside `[0, 6]`, skipped.\n- **R**: speed becomes +1 at position 0 - the state `(0, 1)` was already seen, skipped.\n\nNothing is pushed, and BFS moves on.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "-1",
              result: "-1",
              verdict: "too-small",
              verdictText: "position < 0 → skip",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "(0, 1)", value: "already seen", state: "found" },
                { key: "(0, -1)", value: "popped", state: "active" },
                { key: "(1, 2)", value: "queued" },
                { key: "(3, 4)", value: "queued" },
                { key: "(1, -1)", value: "queued" },
              ],
            },
            {
              kind: "array",
              label: "queue",
              values: ["(3, 4)", "(1, -1)"],
              states: { 0: "active" },
              caption: "front → back",
            },
          ],
        },
        {
          title: "Pop (3, 4): 3 == 3 → match",
          body:
            "Finally pop `(3, 4)` after 2 moves. Compute `3 == 3` - True. The car is sitting exactly on the target.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "number line",
              values: [0, 1, 2, 3, 4, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "pos", index: 3 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "on the target",
            },
            {
              kind: "vars",
              items: [
                { name: "position", value: "3" },
                { name: "speed", value: "4" },
                { name: "moves", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "BFS guarantees this is the fewest moves, so return `moves = 2`. The winning instructions were **A A**: 0 → 1 (speed 2) → 3 (speed 4).\n\nBFS is simple and exact, but the state space grows with `target²`, which is why the DP approach below exists.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: '"AA": 0 → 1 → 3' },
          ],
        },
      ],
    },
    {
      id: "dp-bit-length",
      name: "DP over distances",
      tagline: "dp[d] = fewest instructions to reach d, built from the bit length of d and smaller entries.",
      time: "O(target · log target)",
      space: "O(target)",
      pseudocode: [
        "dp = [0] * (target + 1)",
        "for i in 1..target:",
        "    k = i.bit_length()          # 2^(k-1) <= i < 2^k",
        "    if i == 2**k - 1:",
        "        dp[i] = k              # drive straight: A^k",
        "        continue",
        "    dp[i] = k + 1 + dp[2**k - 1 - i]      # overshoot, then come back",
        "    for j in 0..k-2:",
        "        dp[i] = min(dp[i], k + j + 1 + dp[i - 2**(k-1) + 2**j])",
        "return dp[target]",
      ],
      code: `def racecar(target):
    dp = [0] * (target + 1)
    for i in range(1, target + 1):
        k = i.bit_length()                # 2^(k-1) <= i < 2^k
        if i == 2**k - 1:                  # exact: A^k
            dp[i] = k
            continue
        dp[i] = k + 1 + dp[2**k - 1 - i]   # overshoot, then come back
        for j in range(k - 1):             # undershoot, turn, turn again
            dp[i] = min(dp[i], k + j + 1 + dp[i - 2**(k-1) + 2**j])
    return dp[target]`,
      steps: [
        {
          title: "dp[d] = fewest moves to reach d",
          body:
            "The reference solution fills a table for every distance from 0 to `target`. `dp[d]` is the answer for distance `d`, and each entry is built from smaller entries.\n\nStart with `target = 3`: `dp = [0, 0, 0, 0]` and `i = 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 0, 0, 0],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]", "dp[3]"],
              caption: "dp[d] = fewest instructions to reach d",
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "3" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: k = bit length = 1",
          body:
            "`k = i.bit_length()` is the number of bits of `i`. For `i = 1` that is 1, meaning `2^(k-1) = 1 ≤ 1 < 2 = 2^k`.\n\nIn driving terms: `k` accelerations in a row travel `2^k - 1` units.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "k", value: "1", state: "new" },
                { name: "2^k − 1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Check 2^k − 1: 1 == 1?",
          body:
            "Compute `2^1 - 1 = 1` and compare it with `i = 1`. They are equal - the distance is exactly reachable with `k` accelerations in a row.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "2^1 − 1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "exact",
            },
          ],
        },
        {
          title: "Exact → dp[1] = 1",
          body:
            "`dp[1] = k = 1`, then `continue` jumps to the next `i`. The table is now `[0, 1, 0, 0]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 0, 0],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]", "dp[3]"],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "2", state: "active" }] },
          ],
        },
        {
          title: "i = 2: k = 2",
          body:
            "`2` is binary `10`, so `bit_length` is 2: `2 ≤ 2 < 4`. Two accelerations in a row would travel `2^2 - 1 = 3` units - an overshoot.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "k", value: "2", state: "new" },
                { name: "2^k − 1", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Check 2^k − 1: 3 ≠ 2",
          body:
            "Compute `2^2 - 1 = 3` and compare with 2 - not equal. So `dp[2]` needs the overshoot-and-return construction instead of a straight run.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "2^2 − 1",
              op: "==",
              right: "2",
              result: "False",
            },
          ],
        },
        {
          title: "Overshoot: 3, reverse, come back 1",
          body:
            "The shortest plan that crosses 2: accelerate `k = 2` times to position 3, **R** to face back, then solve the remaining distance `3 - 2 = 1`.\n\nSo `dp[2] = k + 1 + dp[3 - 2] = 2 + 1 + 1 = 4`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "dp[2] = k + 1 + dp[2^k − 1 − i]",
              left: "k + 1 + dp[1]",
              op: "=",
              right: "2 + 1 + 1",
              result: "4",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 4, 0],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]", "dp[3]"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "Try j = 0: undershoot variant",
          body:
            "The loop tries another shape: `k-1` accelerations, **R**, `j` accelerations forward, **R**, then solve the rest.\n\nFor `j = 0`: `k + j + 1 + dp[i - 2^(k-1) + 2^j] = 2 + 0 + 1 + dp[1] = 4`. `min(4, 4)` keeps 4.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "j = 0 candidate",
              left: "2 + 0 + 1 + dp[1]",
              op: "=",
              right: "4",
              result: "min(4, 4) = 4",
            },
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 4, 0],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]", "dp[3]"],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "i = 3: k = 2",
          body:
            "Move to `i = 3` (binary `11`): `k = 2`, so `2 ≤ 3 < 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "k", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Check 2^k − 1: 3 == 3?",
          body:
            "Compute `2^2 - 1 = 3` and compare with `i = 3` - equal. Three is exactly reachable: `1 + 2 = 3` with `AA`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "2^2 − 1",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "exact",
            },
          ],
        },
        {
          title: "Exact → dp[3] = 2",
          body:
            "`dp[3] = k = 2`. The table reads `[0, 1, 4, 2]`: reaching 2 takes 4 moves (`A A R A`), reaching 3 takes only 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 1, 4, 2],
              indexLabels: ["dp[0]", "dp[1]", "dp[2]", "dp[3]"],
              states: { 3: "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "loop done" }] },
          ],
        },
        {
          title: "Return dp[target] = 2",
          body:
            "Every distance up to `target` is filled in, so `return dp[target]` is 2.\n\nEach `i` does O(k) work with k ≈ log i - the whole table is O(target · log target) time and O(target) space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "dp[3] = 2 · O(target log target)",
            },
          ],
        },
      ],
    },
  ],
};
