import type { Lesson } from "../../lib/types";

export const waterAndJugProblem: Lesson = {
  question: 365,
  statement:
    "You are given two jugs with capacities `jug1Capacity` and `jug2Capacity` liters and an infinite water supply. In one move you may fill a jug completely, empty a jug completely, or pour from one jug into the other until the source is empty or the destination is full. Return `true` if exactly `targetCapacity` liters can be held in the two jugs together.",
  example: {
    input: "jug1Capacity = 3, jug2Capacity = 5, targetCapacity = 4",
    output: "true",
    explanation:
      "Fill the 5 L jug and pour into the 3 L jug - 2 L stay behind. Empty the 3 L jug, move the 2 L over, refill the 5 L jug, then top up the 3 L jug with 1 L: exactly 4 L remain in the 5 L jug.",
  },
  tags: ["Math", "Breadth-First Search", "Graph"],
  approaches: [
    {
      id: "bfs-states",
      name: "BFS over states",
      tagline: "Treat every (jug1, jug2) amount as a graph node and explore all six moves level by level.",
      time: "O(jug1 · jug2)",
      space: "O(jug1 · jug2)",
      pseudocode: [
        "seen = {(0, 0)}, queue = deque([(0, 0)])",
        "while queue:",
        "    a, b = queue.popleft()",
        "    if a == z or b == z or a + b == z: return True",
        "    pour1, pour2 = min(a, y - b), min(b, x - a)",
        "    for nxt in [(x,b), (a,y), (0,b), (a,0),",
        "                (a-pour1, b+pour1), (a+pour2, b-pour2)]:",
        "        if nxt not in seen:",
        "            seen.add(nxt)",
        "            queue.append(nxt)",
        "return False",
      ],
      code: `from collections import deque
def can_measure_water(x, y, z):
    start = (0, 0)
    seen = {start}
    queue = deque([start])
    while queue:
        a, b = queue.popleft()
        if a == z or b == z or a + b == z:
            return True
        pour1 = min(a, y - b)
        pour2 = min(b, x - a)
        moves = [(x, b), (a, y), (0, b), (a, 0),
                 (a - pour1, b + pour1), (a + pour2, b - pour2)]
        for nxt in moves:
            if nxt not in seen:
                seen.add(nxt)
                queue.append(nxt)
    return False`,
      steps: [
        {
          title: "Both jugs start empty",
          body:
            "A configuration of the two jugs is a pair `(a, b)`: liters in jug1 and jug2. The search starts at `(0, 0)` and treats every pair as a node in a graph.\n\nEach legal move - fill, empty, pour - is an edge to another pair. BFS explores the graph level by level, so the first hit is also the shortest pouring sequence.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "current state (a, b)",
              values: [0, 0],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "hash", label: "queue (front → back)", entries: [{ key: "q[0]", value: "(0, 0)", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "y", value: "5" },
                { name: "z", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Check the start: 0 + 0",
          body:
            "Before expanding a state, test it: is `a == z`, `b == z`, or `a + b == z`? Here `0 + 0 = 0`, nowhere near 4.\n\nThe target may sit in one jug or be split across both, which is exactly why the check looks at three values.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "current state (a, b)",
              values: [0, 0],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", left: "0", op: "+", right: "0", result: "0", verdict: "too-small", verdictText: "0 ≠ target 4" },
          ],
        },
        {
          title: "Expand (0, 0): only fills help",
          body:
            "Apply the six moves to `(0, 0)`: fill jug1 → `(3, 0)`, fill jug2 → `(0, 5)`, empty either jug → `(0, 0)` again, pour → nothing moves because one jug is empty.\n\nOnly the two fills are new, so they enter the queue and the seen set.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "current state (a, b)",
              values: [0, 0],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
              states: { 0: "active", 1: "active" },
              caption: "6 moves tried · 4 lead back to (0, 0)",
            },
            {
              kind: "hash",
              label: "frontier after expanding",
              entries: [
                { key: "q[0]", value: "(3, 0)", state: "new" },
                { key: "q[1]", value: "(0, 5)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Level 1 checks: 3 and 5",
          body:
            "`(3, 0)` gives `3 + 0 = 3`, and `(0, 5)` gives `0 + 5 = 5`. Neither equals 4 - one is too small, the other too big.\n\nFailing the check does not discard a state: it still gets expanded, because a later pour may fix the amount.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "checking (0, 5)",
              values: [0, 5],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "calc", left: "0", op: "+", right: "5", result: "5", verdict: "too-big", verdictText: "5 ≠ target 4" },
          ],
        },
        {
          title: "Level 2: pour creates (3, 2)",
          body:
            "Expand both level-1 states. From `(3, 0)`: fill jug2 → `(3, 5)`, pour jug1 into jug2 → `(0, 3)`. From `(0, 5)`: pour jug2 into jug1 - jug1 has room for 3, so `min(5, 3) = 3` liters move and `(3, 2)` is born.\n\nThat is the first state where a jug holds an amount that is neither 0 nor full - the interesting kind.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "pour jug2 → jug1", left: "min(5, 3)", op: "=", right: "3", result: "3" },
            {
              kind: "hash",
              label: "frontier after expanding",
              entries: [
                { key: "q[0]", value: "(3, 5)" },
                { key: "q[1]", value: "(0, 3)" },
                { key: "q[2]", value: "(3, 2)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Level 2 checks: 8, 3, 5",
          body:
            "The sums are `3 + 5 = 8`, `0 + 3 = 3` and `3 + 2 = 5`. None is 4, so all three states are expanded in turn.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "5", result: "8", verdict: "too-big", verdictText: "8 ≠ target 4" },
            {
              kind: "hash",
              label: "frontier",
              entries: [
                { key: "q[0]", value: "(3, 5)", state: "active" },
                { key: "q[1]", value: "(0, 3)" },
                { key: "q[2]", value: "(3, 2)" },
              ],
            },
          ],
        },
        {
          title: "Level 3: (3, 3) and (0, 2)",
          body:
            "`(3, 5)` is a dead end - both jugs full means every move leads to a state already seen. From `(0, 3)`: fill jug1 → `(3, 3)`. From `(3, 2)`: empty jug1 → `(0, 2)`.\n\nNotice the frontier stays small while the seen set keeps growing - BFS never revisits a state.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "frontier after expanding",
              entries: [
                { key: "q[0]", value: "(3, 3)", state: "new" },
                { key: "q[1]", value: "(0, 2)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "seen so far", value: "8 states" }, { name: "dead ends", value: "(3, 5)" }] },
          ],
        },
        {
          title: "Level 4: pour 2 into jug2",
          body:
            "From `(3, 3)`: jug2 has room for `5 − 3 = 2`, so exactly 2 liters move → `(1, 5)`. From `(0, 2)`: jug1 has room for 3, so all 2 liters move → `(2, 0)`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "pour jug1 → jug2", left: "min(3, 5 − 3)", op: "=", right: "2", result: "2" },
            {
              kind: "hash",
              label: "frontier after expanding",
              entries: [
                { key: "q[0]", value: "(1, 5)", state: "new" },
                { key: "q[1]", value: "(2, 0)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Level 5: (1, 0) and (2, 5)",
          body:
            "From `(1, 5)`: empty jug2 → `(1, 0)`. From `(2, 0)`: fill jug2 → `(2, 5)`.\n\nFive levels deep and still no 4 - but every level brings jug amounts that were impossible before.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "frontier after expanding",
              entries: [
                { key: "q[0]", value: "(1, 0)", state: "new" },
                { key: "q[1]", value: "(2, 5)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Level 6: pour 1 unit → (3, 4)",
          body:
            "From `(1, 0)`: pour 1 → `(0, 1)`. From `(2, 5)`: jug1 has room for `3 − 2 = 1`, so `min(5, 1) = 1` liter moves from jug2 → `(3, 4)`.\n\nJug2 now holds exactly 4 liters.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "pour jug2 → jug1", left: "min(5, 3 − 2)", op: "=", right: "1", result: "1" },
            {
              kind: "hash",
              label: "frontier after expanding",
              entries: [
                { key: "q[0]", value: "(0, 1)" },
                { key: "q[1]", value: "(3, 4)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (3, 4): b == 4",
          body:
            "The state reaches the front of the queue and the check runs: `b == z` is `4 == 4` - true.\n\nBFS guarantees this is the shortest pouring sequence that measures 4 liters.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "current state (a, b)",
              values: [3, 4],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
              states: { 0: "active", 1: "found" },
            },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "b equals target 4" },
          ],
        },
        {
          title: "Return True",
          body:
            "Each reachable state is visited at most once, so the worst case explores all `(x + 1)(y + 1)` pairs - that is the price of BFS.\n\nThe next approaches get the same answer without building the whole graph.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "4 L measured in jug2" }],
        },
      ],
    },
    {
      id: "pour-walk",
      name: "Pour walk",
      tagline: "One deterministic walk: pour jug1 into jug2, refill jug1 when empty, empty jug2 when full - O(1) memory.",
      time: "O(x + y)",
      space: "O(1)",
      pseudocode: [
        "if z > x + y: return False",
        "if z == x + y: return True",
        "a, b = x, 0",
        "while True:",
        "    if a == z or b == z or a + b == z: return True",
        "    amount = min(a, y - b)",
        "    a, b = a - amount, b + amount",
        "    if a == 0: a = x",
        "    if b == y: b = 0",
        "    if a == x and b == 0: return False",
      ],
      code: `def can_measure_water(x, y, z):
    if z > x + y:
        return False
    if z == x + y:
        return True
    a, b = x, 0
    while True:
        if a == z or b == z or a + b == z:
            return True
        amount = min(a, y - b)
        a, b = a - amount, b + amount
        if a == 0:
            a = x
        if b == y:
            b = 0
        if a == x and b == 0:
            return False`,
      steps: [
        {
          title: "Two guards, then walk",
          body:
            "If `z > x + y` the two jugs can never hold that much - return False. If `z == x + y`, filling both jugs measures it instantly - return True.\n\nHere `3 + 5 = 8` and `z = 4` is neither more than 8 nor equal to it, so the walk begins.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "5", result: "8", verdictText: "4 ≤ 8 and 4 ≠ 8 → walk on" },
            {
              kind: "vars",
              items: [
                { name: "x + y", value: "8" },
                { name: "z", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Start: jug1 full, jug2 empty",
          body:
            "From `(0, 0)` the first pour moves nothing and jug1 is refilled anyway, so the walk starts directly at `(3, 0)`.\n\nFrom here on there is no choice: always pour jug1 into jug2, refill jug1 when it runs dry, empty jug2 when it overflows.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "current state (a, b)",
              values: [3, 0],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
              states: { 0: "active", 1: "active" },
            },
          ],
        },
        {
          title: "Check (3, 0): 3 + 0",
          body: "The state test again: `a == z`, `b == z` or `a + b == z`. Here `3 + 0 = 3`, not 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "0", result: "3", verdict: "too-small", verdictText: "3 ≠ target 4" },
            {
              kind: "array",
              label: "current state (a, b)",
              values: [3, 0],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
            },
          ],
        },
        {
          title: "Pour 3: min(3, 5) = 3",
          body:
            "Jug2 is empty and jug1 holds 3, so all 3 liters move: `(0, 3)`. Jug1 is now empty, so it is refilled to `(3, 3)` before the next check.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "amount = min(a, y − b)", left: "min(3, 5)", op: "=", right: "3", result: "3" },
            {
              kind: "array",
              label: "after refill (a, b)",
              values: [3, 3],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
              states: { 0: "active", 1: "active" },
              caption: "(0, 3) + refill jug1 → (3, 3)",
            },
          ],
        },
        {
          title: "Check (3, 3): 3 + 3",
          body: "`3 + 3 = 6` - too much for 4. Keep pouring.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "3", result: "6", verdict: "too-big", verdictText: "6 ≠ target 4" },
            {
              kind: "array",
              label: "current state (a, b)",
              values: [3, 3],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
            },
          ],
        },
        {
          title: "Pour 2: min(3, 2) = 2",
          body:
            "Jug2 has room for `5 − 3 = 2` liters, so 2 move and jug1 keeps 1: `(1, 5)`. Jug2 is full, so it is emptied to `(1, 0)`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "min(3, 5 − 3)", op: "=", right: "2", result: "2" },
            {
              kind: "array",
              label: "after emptying jug2 (a, b)",
              values: [1, 0],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
              states: { 0: "active", 1: "active" },
              caption: "(1, 5) + empty jug2 → (1, 0)",
            },
          ],
        },
        {
          title: "Check (1, 0): 1 + 0",
          body: "`1 + 0 = 1`, still short of 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "0", result: "1", verdict: "too-small", verdictText: "1 ≠ target 4" },
            {
              kind: "array",
              label: "current state (a, b)",
              values: [1, 0],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
            },
          ],
        },
        {
          title: "Pour 1, refill → (3, 1)",
          body:
            "`min(1, 5) = 1` liter moves: `(0, 1)`. Jug1 is empty again, so it is refilled: `(3, 1)`.\n\nThe walk has already cycled jug2 through 0, 3, 5 and 1 - every amount is a multiple of `gcd(3, 5) = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "min(1, 5)", op: "=", right: "1", result: "1" },
            {
              kind: "array",
              label: "after refill (a, b)",
              values: [3, 1],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
              states: { 0: "active", 1: "found" },
            },
          ],
        },
        {
          title: "Check (3, 1): 3 + 1 = 4",
          body:
            "`3 + 1 = 4` equals the target - found, after only three pours.\n\nThe walk returns to `(3, 0)` eventually; if the target had not appeared by then, no reachable amount could ever produce it, and the code would return False on the cycle check.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdict: "match", verdictText: "equals target 4" },
            {
              kind: "array",
              label: "current state (a, b)",
              values: [3, 1],
              indexLabels: ["jug1 · cap 3", "jug2 · cap 5"],
              states: { 0: "active", 1: "found" },
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Only two integers are stored at any time, and the walk repeats after about `2 · max(x, y) / gcd(x, y)` pours - linear in the capacities, constant memory.\n\nThe final approach explains why the target must be a multiple of the gcd in the first place.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "O(x + y) time · O(1) space" }],
        },
      ],
    },
    {
      id: "gcd-math",
      name: "GCD math",
      tagline: "Every measurable amount is a multiple of gcd(x, y) - and by Bézout, every such amount is measurable.",
      time: "O(log min(x, y))",
      space: "O(1)",
      pseudocode: [
        "if z == 0: return True",
        "if z > x + y: return False",
        "a, b = x, y",
        "while b: a, b = b, a % b",
        "return z % a == 0",
      ],
      code: `def can_measure_water(x, y, z):
    if z == 0:
        return True
    if z > x + y:
        return False
    a, b = x, y
    while b:
        a, b = b, a % b
    return z % a == 0`,
      steps: [
        {
          title: "The capacity guard: 4 ≤ 8",
          body:
            "Two quick guards come first: `z == 0` is always measurable (leave the jugs empty), and `z > x + y` is never measurable.\n\nFor `z = 4`: `3 + 5 = 8`, so 4 fits comfortably.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "5", result: "8", verdictText: "4 ≤ 8 → pass the guard" },
            {
              kind: "vars",
              items: [
                { name: "z", value: "4" },
                { name: "x + y", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Euclid: 5 mod 3 = 2",
          body:
            "Now compute `gcd(3, 5)` with Euclid's algorithm: replace `(a, b)` by `(b, a mod b)` until `b` is 0.\n\nFirst round: `5 mod 3 = 2`, so `(a, b)` becomes `(5, 2)`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "5", op: "mod", right: "3", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "5", state: "active" },
                { name: "b", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Euclid: 3 mod 2 = 1",
          body: "Next round: `3 mod 2 = 1`, so `(a, b)` becomes `(2, 1)`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "mod", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2", state: "active" },
                { name: "b", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Euclid: 2 mod 1 = 0 → gcd 1",
          body:
            "`2 mod 1 = 0`, so `(a, b)` becomes `(1, 0)`. The loop stops because `b` is 0, and `a = 1` is the gcd.\n\nA remainder of 0 means the previous divisor divided exactly - the last non-zero remainder is the gcd.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "mod", right: "1", result: "0", verdict: "match", verdictText: "remainder 0 → gcd = 1" },
            {
              kind: "vars",
              items: [
                { name: "a (gcd)", value: "1", state: "found" },
                { name: "b", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Does 1 divide 4? 4 mod 1 = 0",
          body:
            "The final test: `z % gcd == 0`. With `4 mod 1 = 0` the remainder is zero, so 4 is measurable.\n\nWhy: every jug amount is a combination `a·x + b·y`, so it is always a multiple of the gcd (invariant). Bézout's identity says the gcd itself is such a combination, and pouring can realize every multiple of it up to `x + y` (converse).",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "4", op: "mod", right: "1", result: "0", verdict: "match", verdictText: "divisible → measurable" },
            {
              kind: "hash",
              label: "measurable amounts ≤ 8",
              entries: [
                { key: "multiples of 1", value: "0, 1, 2, 3, 4, 5, 6, 7, 8", state: "found" },
                { key: "target", value: "4 ✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "No pouring at all - just a gcd, so two jugs of any size are decided in logarithmic time.\n\nTry it on `x = 4, y = 6`: `gcd = 2`, so only even amounts are measurable - no pouring sequence can ever produce 3.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "4 % gcd(3, 5) == 4 % 1 == 0" }],
        },
      ],
    },
  ],
};
