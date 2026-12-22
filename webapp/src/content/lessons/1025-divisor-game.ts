import type { Lesson } from "../../lib/types";

export const divisorGame: Lesson = {
  question: 1025,
  statement:
    "Alice and Bob play a game with a number on the chalkboard, starting at `n`. On each turn the player picks a proper divisor `x` of the current number (`0 < x < n` and `n % x == 0`) and replaces the number with `n - x`. A player with no legal move loses. Alice moves first and both play optimally - return `true` if Alice wins.",
  example: {
    input: "n = 2",
    output: "true",
    explanation: "Alice picks x = 1, leaving n = 1. Bob has no proper divisor to pick, so Bob loses.",
  },
  tags: ["Math", "Dynamic Programming", "Game Theory"],
  approaches: [
    {
      id: "game-tree-recursion",
      name: "Game-tree recursion",
      tagline: "Try every legal move and win if any of them leaves the opponent in a losing position.",
      time: "O(2ⁿ) worst case",
      space: "O(n)",
      pseudocode: [
        "def win(m):",
        "    for x in 1..m-1:",
        "        if m % x == 0:",
        "            if not win(m - x):",
        "                return True",
        "    return False",
        "return win(n)",
      ],
      code: `def divisor_game(n):
    def win(m):
        for x in range(1, m):
            if m % x == 0:
                if not win(m - x):
                    return True
        return False
    return win(n)`,
      steps: [
        {
          title: "Alice starts: win(2)",
          body:
            "`win(m)` answers: can the player to move win from m? Alice moves first, so the whole game is `win(2)`.\n\nSince `range(1, 2)` is just [1], the only candidate move is x = 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "win", args: "m = 2", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "x candidates", value: "1 only" },
              ],
            },
          ],
        },
        {
          title: "x = 1 divides 2",
          body:
            "First condition: `2 % 1 == 0`. It holds, so x = 1 is a legal move and the game continues with `2 - 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "win", args: "m = 2", state: "active" }] },
            { kind: "calc", left: "2", op: "%", right: "1", result: "0", verdict: "match", verdictText: "x = 1 is a proper divisor" },
          ],
        },
        {
          title: "After the move: win(1)",
          body:
            "The move leaves `m - x = 1`. Recurse into `win(1)`: from 1 there is no x with `0 < x < 1`, so the loop body never runs.\n\nThe outer call pauses on the stack while the inner one decides.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win", args: "m = 1", state: "active" },
                { name: "win", args: "m = 2", state: "waiting" },
              ],
            },
            { kind: "calc", label: "m - x", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "range(1, 1)", value: "empty" }] },
          ],
        },
        {
          title: "win(1) = False: no move, no win",
          body:
            "With an empty loop, `win(1)` falls through to `return False`. The player facing 1 cannot move - exactly the base case that ends the game.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win", args: "m = 1", state: "returning" },
                { name: "win", args: "m = 2", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "win(1)", value: "False", state: "found" }] },
          ],
        },
        {
          title: "not False is True → return True",
          body:
            "Back in `win(2)`: the inner test is `not win(1) = not False = True`, so `return True` fires and Alice wins.\n\nWithout memoization this explores the entire game tree - exponential in the worst case.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "win", args: "m = 2", state: "active" },
                { name: "win", args: "m = 1", state: "done" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "win(1)", value: "False" },
                { name: "not win(1)", value: "True", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "Alice wins" },
          ],
        },
      ],
    },
    {
      id: "bottom-up-table",
      name: "Bottom-up win table",
      tagline: "Fill win[m] for m = 2..n: m wins if some divisor move lands on a losing number.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "win = [False] * (n + 1)",
        "for m in 2..n:",
        "    for x in 1..m-1:",
        "        if m % x == 0 and not win[m - x]:",
        "            win[m] = True",
        "            break",
        "return win[n]",
      ],
      code: `def divisor_game(n):
    win = [False] * (n + 1)
    for m in range(2, n + 1):
        for x in range(1, m):
            if m % x == 0 and not win[m - x]:
                win[m] = True
                break
    return win[n]`,
      steps: [
        {
          title: "The table, base cases filled",
          body:
            "`win[m]` says whether the player to move from m wins. `win[1]` stays False: 1 has no proper divisor, so there is no move at all. (`win[0]` is never used - x < m keeps `m - x` at least 1.)\n\nNow fill m = 2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "win",
              values: ["False", "False", "False"],
              states: { 0: "muted", 1: "found" },
              caption: "index m = the number on the board",
            },
          ],
        },
        {
          title: "m = 2, x = 1: 2 % 1 = 0",
          body: "Only x = 1 is in `range(1, 2)`. First half of the `and`: `2 % 1 == 0` - a divisor.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "win",
              values: ["False", "False", "False"],
              states: { 1: "found", 2: "active" },
              pointers: [{ name: "m", index: 2 }],
            },
            { kind: "calc", left: "2", op: "%", right: "1", result: "0", verdict: "match", verdictText: "1 divides 2" },
          ],
        },
        {
          title: "win[1] = False → not win[1] = True",
          body:
            "Second half: `win[m - x] = win[1] = False`. Therefore `not win[1]` is True and the whole `and` condition holds.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "win",
              values: ["False", "False", "False"],
              states: { 1: "compare", 2: "active" },
              pointers: [{ name: "m - x", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "win[m - x]", value: "False" },
                { name: "not win[m - x]", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "win[2] = True, break",
          body: "Record it: `win[2] = True`. The `break` stops scanning x - one winning move is enough.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "win",
              values: ["False", "False", "True"],
              states: { 2: "found" },
            },
            { kind: "vars", items: [{ name: "m", value: "2" }, { name: "win[2]", value: "True", state: "new" }] },
          ],
        },
        {
          title: "Return win[2] = True",
          body:
            "`win[n] = win[2]` is True, so Alice wins. For larger n the table alternates perfectly - win = [F, F, T, F, T, ...] - odd numbers lose, which is the insight the next approach proves.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "win",
              values: ["False", "False", "True"],
              states: { 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "parity",
      name: "Parity insight",
      tagline: "Even numbers always win and odd numbers always lose - so the answer is one modulo.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "even n: play x = 1 and leave an odd number",
        "odd n: every divisor is odd, so any move leaves an even number",
        "the game ends at 1 (odd) → even wins, odd loses",
        "return n % 2 == 0",
      ],
      code: `def divisor_game(n):
    return n % 2 == 0`,
      steps: [
        {
          title: "The parity seesaw",
          body:
            "From an even n, x = 1 is always a proper divisor, and it leaves n - 1 odd. From an odd n, every divisor x is odd, so n - x is even - an odd player must hand back an even number.\n\nThe game ends at 1 (odd, no move), so the player who keeps receiving even numbers wins: even → win, odd → lose.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "out", 1: "found", 2: "out", 3: "found", 4: "out", 5: "found" },
              caption: "odd = losing for the mover · even = winning",
            },
          ],
        },
        {
          title: "Odd n hands back an even one",
          body:
            "Say n = 3. Its only proper divisor is 1, and `3 - 1 = 2` is even. Every divisor of an odd number is odd, so an odd n can never leave an odd number behind.\n\nThe opponent then faces an even number and can always reply with x = 1. That is why odd is the losing side.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n",
              values: [1, 2, 3, 4, 5, 6],
              states: { 1: "found", 2: "active", 3: "found" },
              pointers: [{ name: "n", index: 2 }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdictText: "odd − odd = even, handed to the opponent" },
          ],
        },
        {
          title: "n = 2: compute 2 % 2",
          body: "The whole parity claim collapses into one expression: `n % 2`. For n = 2: `2 % 2 = 0`.",
          pseudoLine: 4,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n",
              values: [1, 2, 3, 4, 5, 6],
              states: { 1: "active" },
              pointers: [{ name: "n", index: 1 }],
            },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "0 == 0 → True",
          body:
            "The remainder 0 compares equal to 0, so the function returns True.\n\nNo game tree, no table - just one modulo, O(1).",
          pseudoLine: 4,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "even → Alice wins" },
            { kind: "answer", label: "return", value: "true", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
