import type { Lesson } from "../../lib/types";

export const integerReplacement: Lesson = {
  question: 397,
  statement:
    "Given a positive integer `n`, you may replace it with `n / 2` when it is even, or with `n + 1` or `n - 1` when it is odd. Return the minimum number of replacements needed to reduce `n` to 1.",
  example: {
    input: "n = 8",
    output: "3",
    explanation: "8 → 4 → 2 → 1. For n = 7 the minimum is 4 (7 → 8 → 4 → 2 → 1).",
  },
  tags: ["Dynamic Programming", "Greedy", "Bit Manipulation", "Breadth-First Search", "Memoization"],
  approaches: [
    {
      id: "bfs",
      name: "BFS over integers",
      tagline: "Every number is a node and every legal move an edge - the first level containing 1 is the shortest path.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "steps = 0",
        "frontier = [n]",
        "while frontier:",
        "    nxt = []",
        "    for x in frontier:",
        "        if x == 1: return steps",
        "        if x % 2 == 0:",
        "            nxt.append(x // 2)",
        "        else:",
        "            nxt.append(x - 1); nxt.append(x + 1)",
        "    frontier = nxt",
        "    steps += 1",
      ],
      code: `def integer_replacement(n):
    steps = 0
    frontier = [n]
    while frontier:
        nxt = []
        for x in frontier:
            if x == 1:
                return steps
            if x % 2 == 0:
                nxt.append(x // 2)
            else:
                nxt.append(x - 1)
                nxt.append(x + 1)
        frontier = nxt
        steps += 1
    return steps`,
      steps: [
        {
          title: "Start the search at 8",
          body:
            "Every integer is a node and every legal replacement is an edge. BFS expands level by level, so the first level that contains `1` is a shortest path - the minimum number of operations.\n\n`frontier` holds the current level, `steps` counts how many levels were already expanded.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "frontier", values: [8], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "0" },
                { name: "goal", value: "1" },
              ],
            },
          ],
        },
        {
          title: "8 & 1 = 0 → even",
          body:
            "Take `x = 8` from the frontier. Before choosing a move, test its parity with the lowest bit: `8 & 1 = 0`.\n\nA zero low bit means even - and an even number has exactly one legal move.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "frontier", values: [8], states: { 0: "active" } },
            { kind: "calc", left: "8", op: "&", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "parity", value: "even", state: "found" }] },
          ],
        },
        {
          title: "Even → queue 8 // 2 = 4",
          body:
            "Halve it: `8 // 2 = 4`. The child goes into `nxt`, the level being built.\n\n`steps` is still 0 - it only grows when the whole level is finished.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nxt (next level)", values: [4], states: { 0: "active" } },
            { kind: "calc", left: "8", op: "//", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "steps", value: "0" }] },
          ],
        },
        {
          title: "Level done: frontier = [4]",
          body:
            "The level had a single node, so `frontier` becomes `[4]` and `steps` becomes 1. No node was 1 - otherwise `x == 1` would have returned immediately.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "array", label: "frontier", values: [4], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "steps", value: "1", state: "found" }] },
          ],
        },
        {
          title: "4 is even → queue 2",
          body:
            "Repeat with `x = 4`: `4 & 1 = 0` → even, so the only child is `4 // 2 = 2`.\n\nParity is computed first, then the halving - the same order as before.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nxt (next level)", values: [2], states: { 0: "active" } },
            { kind: "calc", left: "4", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Level done: frontier = [2]",
          body: "Again the level is exhausted: `frontier = [2]` and `steps = 2`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "array", label: "frontier", values: [2], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "steps", value: "2", state: "found" }] },
          ],
        },
        {
          title: "2 is even → queue 1",
          body: "`2 & 1 = 0` → even → `2 // 2 = 1`. The next level contains the goal.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "nxt (next level)", values: [1], states: { 0: "active" } },
            { kind: "calc", left: "2", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "Level done: frontier = [1], steps = 3",
          body: "The goal is now in the frontier. One more iteration pops it.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "array", label: "frontier", values: [1], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "steps", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Pop 1 → return 3",
          body:
            "When `x = 1` is taken from the frontier, the loop returns `steps = 3`.\n\nBFS guarantees this is minimal: every path with fewer operations lives in an earlier level, and those levels were expanded completely without reaching 1. The path found is 8 → 4 → 2 → 1.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "No visited set",
            text: "The same value can be queued more than once (4 is reached from both 3 and 5). That is why the worst case is O(n) time and space - a visited set would remove the duplicates.",
          },
          visual: [
            { kind: "array", label: "frontier", values: [1], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "3", sub: "8 → 4 → 2 → 1" },
          ],
        },
      ],
    },
    {
      id: "memoized-recursion",
      name: "Memoized recursion",
      tagline: "Top-down: try both choices on odd numbers, but cache every result so no subproblem is solved twice.",
      time: "O(log n)",
      space: "O(log n)",
      pseudocode: [
        "memo = {1: 0}",
        "def f(x):",
        "    if x in memo: return memo[x]",
        "    if x % 2 == 0:",
        "        best = 1 + f(x // 2)",
        "    else:",
        "        best = 1 + min(f(x - 1), f(x + 1))",
        "    memo[x] = best",
        "    return best",
        "return f(n)",
      ],
      code: `def integer_replacement(n):
    memo = {1: 0}
    def f(x):
        if x in memo:
            return memo[x]
        if x % 2 == 0:
            best = 1 + f(x // 2)
        else:
            best = 1 + min(f(x - 1), f(x + 1))
        memo[x] = best
        return best
    return f(n)`,
      steps: [
        {
          title: "Top-level call: f(7)",
          body:
            "`f(x)` returns the minimum operations from `x` to 1. The base case `f(1) = 0` is seeded in the memo.\n\nWe start with `f(7)` - the call stack below shows only this frame.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "f(7)", args: "x = 7", state: "active" }] },
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "0" }] },
          ],
        },
        {
          title: "7 & 1 = 1 → odd",
          body:
            "First the cache check: 7 is not in `memo`. Then the parity test: `7 & 1 = 1` → odd, so this call must explore both neighbours.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "f(7)", args: "x = 7", state: "active" }] },
            { kind: "calc", left: "7", op: "&", right: "1", result: "1" },
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "0" }] },
          ],
        },
        {
          title: "Odd → dive into f(6)",
          body:
            "The odd branch is `1 + min(f(6), f(8))`. Calls run left to right, so `f(6)` starts while `f(7)` waits.\n\nNothing is added yet - the `1 +` happens only after both children return.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(6)", args: "x = 6", state: "active" },
                { name: "f(7)", args: "x = 7", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "0" }] },
          ],
        },
        {
          title: "f(6): 6 & 1 = 0 → even → f(3)",
          body: "6 is not cached. `6 & 1 = 0` → even → only one child: `6 // 2 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(3)", args: "x = 3", state: "active" },
                { name: "f(6)", args: "x = 6", state: "waiting" },
                { name: "f(7)", args: "x = 7", state: "waiting" },
              ],
            },
            { kind: "calc", left: "6", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "6", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "f(3): odd → min(f(2), f(4))",
          body: "`3 & 1 = 1` → odd, and 3 is not cached, so this frame opens two branches: `f(2)` and then `f(4)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(3)", args: "x = 3", state: "active" },
                { name: "f(6)", args: "x = 6", state: "waiting" },
                { name: "f(7)", args: "x = 7", state: "waiting" },
              ],
            },
            { kind: "calc", left: "3", op: "&", right: "1", result: "1" },
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "0" }] },
          ],
        },
        {
          title: "f(2) = 1 + 0 = 1",
          body:
            "`2 & 1 = 0` → even → `f(1)`, and `f(1)` is already in the memo as 0. So `f(2) = 1 + 0 = 1`, stored as `memo[2]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(2)", args: "x = 2", state: "active" },
                { name: "f(3)", args: "x = 3", state: "waiting" },
                { name: "f(6)", args: "x = 6", state: "waiting" },
                { name: "f(7)", args: "x = 7", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "f(4): even → f(2) is cached",
          body:
            "`4 & 1 = 0` → even → `f(2)`, but 2 is already solved: the lookup returns 1 with no recursion at all. `f(4) = 1 + 1 = 2`, stored as `memo[4]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(4)", args: "x = 4", state: "active" },
                { name: "f(3)", args: "x = 3", state: "waiting" },
                { name: "f(6)", args: "x = 6", state: "waiting" },
                { name: "f(7)", args: "x = 7", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1", state: "found" },
                { key: "4", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Back in f(3): min(1, 2) = 1",
          body:
            "Both children returned: `f(2) = 1` and `f(4) = 2`. Compute the minimum first: `min(1, 2) = 1`.\n\nThen `f(3) = 1 + 1 = 2`, stored in the memo.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(3)", args: "x = 3", state: "returning" },
                { name: "f(6)", args: "x = 6", state: "waiting" },
                { name: "f(7)", args: "x = 7", state: "waiting" },
              ],
            },
            { kind: "calc", label: "min(f(2), f(4))", left: "1", op: "min", right: "2", result: "1" },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "4", value: "2" },
                { key: "3", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "f(6) = 1 + 2 = 3",
          body: "`f(6)` gets `f(3) = 2` back and finishes: `1 + 2 = 3`. Cache it and return to `f(7)`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(6)", args: "x = 6", state: "returning" },
                { name: "f(7)", args: "x = 7", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "6", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "f(8): even → f(4) = 2 cached",
          body:
            "Now the other branch of `f(7)`: `f(8)`. `8 & 1 = 0` → even → `f(4)`, already 2. So `f(8) = 1 + 2 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f(8)", args: "x = 8", state: "active" },
                { name: "f(7)", args: "x = 7", state: "waiting" },
              ],
            },
            { kind: "calc", left: "8", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
                { key: "4", value: "2", state: "found" },
                { key: "6", value: "3" },
                { key: "8", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "f(7) = 1 + min(3, 3) = 4",
          body:
            "Back at the top: `min(f(6), f(8)) = min(3, 3) = 3`, then `f(7) = 1 + 3 = 4`.\n\nWithout the memo, `f(2)` and `f(4)` would be recomputed again and again - the cache collapses the exponential tree into a handful of distinct subproblems.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "f(7)", args: "x = 7", state: "returning" }],
            },
            { kind: "calc", label: "min(f(6), f(8))", left: "3", op: "min", right: "3", result: "3" },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            { kind: "answer", label: "return", value: "4", sub: "7 → 8 → 4 → 2 → 1" },
          ],
        },
      ],
    },
    {
      id: "greedy-bits",
      name: "Greedy bit trick",
      tagline: "For odd n, look at the last two bits: aim for the multiple of 4 so two halvings follow.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "ops = 0",
        "while n > 1:",
        "    if n % 2 == 0:",
        "        n //= 2",
        "    elif n == 3 or n % 4 == 1:",
        "        n -= 1",
        "    else:",
        "        n += 1",
        "    ops += 1",
        "return ops",
      ],
      code: `def integer_replacement(n):
    ops = 0
    while n > 1:
        if n % 2 == 0:
            n //= 2
        elif n == 3 or n % 4 == 1:
            n -= 1
        else:
            n += 1
        ops += 1
    return ops`,
      steps: [
        {
          title: "n = 7, ops = 0",
          body:
            "The loop tracks the current value `n` and the operations spent so far, and stops as soon as `n` reaches 1.\n\nThe bits of 7 are `111` - the two rightmost bits drive every decision.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "7 in binary",
              values: [1, 1, 1],
              indexLabels: [4, 2, 1],
              caption: "bit weights 4, 2, 1",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "ops", value: "0" },
              ],
            },
          ],
        },
        {
          title: "7 & 1 = 1 → odd",
          body:
            "Lowest bit first: `7 & 1 = 1` → odd. Even numbers have a forced move (halve); odd numbers force a choice between `n - 1` and `n + 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "7", op: "&", right: "1", result: "1" },
            {
              kind: "array",
              label: "7 in binary",
              values: [1, 1, 1],
              indexLabels: [4, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "low bit", index: 2 }],
            },
          ],
        },
        {
          title: "Last two bits: 7 % 4 = 3",
          body:
            "For odd `n`, the tie-breaker is `n % 4` - the last two bits. `7 % 4 = 3`, so the number ends in `...11`.\n\nAdding 1 turns those two ones into zeros, unlocking two halvings in a row.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "7", op: "%", right: "4", result: "3" },
            {
              kind: "array",
              label: "7 in binary",
              values: [1, 1, 1],
              indexLabels: [4, 2, 1],
              states: { 1: "compare", 2: "compare" },
              caption: "last two bits = 11",
            },
          ],
        },
        {
          title: "Compare the two continuations",
          body:
            "After `+1` the number ends in `00`, so two halvings follow immediately: `8 // 4 = 2`. After `-1` we get 6, then `6 // 2 = 3` - and 3 is odd again, so the halvings are interrupted.\n\nCompare the landing spots: `2 < 3`, so `+1` is never worse. For 7 both routes happen to tie at 4 operations; for 15 the `+1` choice clearly wins (5 vs 6).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "after +1, then ÷2 twice", left: "8", op: "//", right: "4", result: "2" },
            { kind: "calc", label: "after −1, then ÷2", left: "6", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "+1 path", value: "→ 2" },
                { name: "−1 path", value: "→ 3" },
              ],
            },
          ],
        },
        {
          title: "7 + 1 = 8, ops = 1",
          body:
            "The rule picks the increment: `7 + 1 = 8`. In binary, `111` becomes `1000` - a single bit set, so three halvings follow.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why n = 3 is the exception",
            text: "3 % 4 is also 3, but 3 - 1 = 2 → 1 takes 2 steps while 3 + 1 = 4 → 2 → 1 takes 3. That is why the condition checks n == 3 first.",
          },
          visual: [
            { kind: "calc", left: "7", op: "+", right: "1", result: "8" },
            {
              kind: "array",
              label: "8 in binary",
              values: [1, 0, 0, 0],
              indexLabels: [8, 4, 2, 1],
              caption: "one bit set",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8", state: "active" },
                { name: "ops", value: "1" },
              ],
            },
          ],
        },
        {
          title: "8 even → 4, ops = 2",
          body: "`8 & 1 = 0` → even → forced halving: `8 // 2 = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "8", op: "&", right: "1", result: "0" },
            { kind: "calc", left: "8", op: "//", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "ops", value: "2" },
              ],
            },
          ],
        },
        {
          title: "4 → 2 → 1, ops = 4",
          body:
            "Two more forced halvings: `4 // 2 = 2` (`ops = 3`) then `2 // 2 = 1` (`ops = 4`). Now `n > 1` is false and the loop ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1", state: "found" },
                { name: "ops", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return ops = 4",
          body:
            "Answer: 4. Every odd step looked only at the last two bits and chose locally - no search, no memo, O(log n) time and O(1) space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "4", sub: "7 → 8 → 4 → 2 → 1 · O(log n) time" }],
        },
      ],
    },
  ],
};
