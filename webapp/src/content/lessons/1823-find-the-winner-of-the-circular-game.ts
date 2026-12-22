import type { Lesson } from "../../lib/types";

export const findTheWinnerOfTheCircularGame: Lesson = {
  question: 1823,
  statement:
    "`n` friends numbered 1 to `n` sit in a circle. Starting at friend 1, count `k` friends (the one you start on counts as 1) and the `k`-th friend leaves the circle. Counting restarts at the next friend, and the last friend remaining wins. Return the winner's number.",
  example: {
    input: "n = 5, k = 2",
    output: "3",
    explanation: "Friends leave in the order 2, 4, 1, 5, so friend 3 wins.",
  },
  tags: ["Math", "Recursion", "Simulation"],
  approaches: [
    {
      id: "simulate-list",
      name: "Simulate the circle",
      tagline: "Keep the players in a list and pop the k-th counted player until one is left.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "players = [1, 2, ..., n]",
        "i = 0                             # counting starts here",
        "while len(players) > 1:",
        "    i = (i + k - 1) % len(players)  # the k-th player from i",
        "    players.pop(i)                 # they leave the circle",
        "return players[0]",
      ],
      code: `def find_the_winner(n, k):
    players = list(range(1, n + 1))
    i = 0
    while len(players) > 1:
        i = (i + k - 1) % len(players)
        players.pop(i)
    return players[0]`,
      steps: [
        {
          title: "Five players in a circle",
          body:
            "`players` holds everyone still in the game and `i` is the seat where counting starts. The circle wraps, so after player 5 comes player 1 again.\n\nCounting `k = 2` players **including** the current one means the loser sits `k - 1 = 1` seat after `i`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "ring",
              label: "circle",
              items: [{ value: "1" }, { value: "2" }, { value: "3" }, { value: "4" }, { value: "5" }],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Count 2 from player 1",
          body:
            "Starting at index 0: player 1 is count 1, player 2 is count 2 - so player 2 is the one who leaves.\n\nThe index of the k-th player is `(i + k - 1) % len(players)`: `(0 + 2 - 1) % 5 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "ring",
              label: "circle",
              items: [
                { value: "1", state: "active" },
                { value: "2", state: "compare" },
                { value: "3" },
                { value: "4" },
                { value: "5" },
              ],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "(0 + 2 − 1)", op: "%", right: "5", result: "1" },
          ],
        },
        {
          title: "Player 2 leaves",
          body:
            "`players.pop(1)` removes player 2. The next player slides into index 1, so counting simply resumes at `i = 1` - now player 3.\n\nThe circle is down to four players.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "ring",
              label: "circle",
              items: [{ value: "1" }, { value: "3", state: "active" }, { value: "4" }, { value: "5" }],
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "out", value: "2", state: "muted" }] },
          ],
        },
        {
          title: "Count 2 from player 3",
          body:
            "From index 1: player 3 is count 1, player 4 is count 2.\n\n`(1 + 2 - 1) % 4 = 2`, so index 2 - player 4 - leaves next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "ring",
              label: "circle",
              items: [
                { value: "1" },
                { value: "3", state: "active" },
                { value: "4", state: "compare" },
                { value: "5" },
              ],
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "(1 + 2 − 1)", op: "%", right: "4", result: "2" },
          ],
        },
        {
          title: "Player 4 leaves",
          body:
            "Pop index 2. The circle becomes `[1, 3, 5]`, and index 2 now holds player 5 - counting resumes there.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "ring",
              label: "circle",
              items: [{ value: "1" }, { value: "3" }, { value: "5", state: "active" }],
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "out", value: "2, 4", state: "muted" }] },
          ],
        },
        {
          title: "Count 2 from player 5",
          body:
            "From index 2: player 5 is count 1 and the circle wraps to player 1 for count 2.\n\n`(2 + 2 - 1) % 3 = 0` - the modulo is what makes the circle close.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "ring",
              label: "circle",
              items: [
                { value: "1", state: "compare" },
                { value: "3" },
                { value: "5", state: "active" },
              ],
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "(2 + 2 − 1)", op: "%", right: "3", result: "0" },
          ],
        },
        {
          title: "Player 1 leaves",
          body:
            "Pop index 0. Two players remain, `[3, 5]`, and counting restarts at index 0 - player 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "ring",
              label: "circle",
              items: [{ value: "3", state: "active" }, { value: "5" }],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "out", value: "2, 4, 1", state: "muted" }] },
          ],
        },
        {
          title: "Count 2 from player 3",
          body:
            "Player 3 is count 1, player 5 is count 2: `(0 + 2 - 1) % 2 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "ring",
              label: "circle",
              items: [
                { value: "3", state: "active" },
                { value: "5", state: "compare" },
              ],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "(0 + 2 − 1)", op: "%", right: "2", result: "1" },
          ],
        },
        {
          title: "Player 5 leaves - 3 wins",
          body:
            "Pop index 1, leaving `[3]`. The loop condition `len(players) > 1` is now false, so `return players[0]` gives **3**.\n\nEach pop scans and shifts the list, so the worst case is `O(n²)` time.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "ring",
              label: "circle",
              items: [{ value: "3", state: "found" }],
              pointers: [{ name: "winner", index: 0, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "the last player standing" },
          ],
        },
      ],
    },
    {
      id: "recursive-josephus",
      name: "Recursive Josephus",
      tagline: "The winner of a circle of size m is the winner of a circle of size m-1, shifted by k.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "survivor(size):                # 0-indexed winner among size players",
        "    if size == 1:",
        "        return 0",
        "    inner = survivor(size - 1)",
        "    return (inner + k) % size",
        "return survivor(n) + 1",
      ],
      code: `def find_the_winner(n, k):
    def survivor(size):
        if size == 1:
            return 0
        inner = survivor(size - 1)
        return (inner + k) % size
    return survivor(n) + 1`,
      steps: [
        {
          title: "One smaller circle, renumbered",
          body:
            "When the k-th player leaves, the game continues with `size - 1` players, renumbered starting from the next player. The winner is the same person, just at a different index.\n\nIf their 0-indexed seat in the smaller circle is `inner`, their seat in the original circle is `(inner + k) % size` - the smaller circle starts `k` seats after the old start.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "survivor(5)", args: "size = 5", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Descend to the base case",
          body:
            "`survivor(5)` cannot answer until `survivor(4)` does, which waits on `survivor(3)`, and so on. Every paused call sits on the stack.\n\nOnly the smallest circle - one player - can answer immediately.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "survivor(1)", args: "size = 1", state: "active" },
                { name: "survivor(2)", args: "size = 2", state: "waiting" },
                { name: "survivor(3)", args: "size = 3", state: "waiting" },
                { name: "survivor(4)", args: "size = 4", state: "waiting" },
                { name: "survivor(5)", args: "size = 5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: one player → seat 0",
          body:
            "With a single player there is nothing left to count: the winner is seat 0. That value is returned to `survivor(2)`, which can now finish.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "survivor(1)", args: "return 0", state: "returning" },
                { name: "survivor(2)", args: "size = 2", state: "waiting" },
                { name: "survivor(3)", args: "size = 3", state: "waiting" },
                { name: "survivor(4)", args: "size = 4", state: "waiting" },
                { name: "survivor(5)", args: "size = 5", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Size 2: (0 + 2) % 2 = 0",
          body:
            "`survivor(2)` receives `inner = 0` and shifts it back into a circle of 2: `(0 + 2) % 2 = 0`.\n\nWith two players and k = 2, the second one leaves and seat 0 wins - correct.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "survivor(2)", args: "return 0", state: "returning" },
                { name: "survivor(3)", args: "size = 3", state: "waiting" },
                { name: "survivor(4)", args: "size = 4", state: "waiting" },
                { name: "survivor(5)", args: "size = 5", state: "waiting" },
              ],
            },
            { kind: "calc", left: "(0 + 2)", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "Size 3: (0 + 2) % 3 = 2",
          body:
            "`survivor(3)` gets `inner = 0` and shifts by k = 2: `(0 + 2) % 3 = 2`. In a circle of three, the winner sits at seat 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "survivor(3)", args: "return 2", state: "returning" },
                { name: "survivor(4)", args: "size = 4", state: "waiting" },
                { name: "survivor(5)", args: "size = 5", state: "waiting" },
              ],
            },
            { kind: "calc", left: "(0 + 2)", op: "%", right: "3", result: "2" },
          ],
        },
        {
          title: "Size 4: (2 + 2) % 4 = 0",
          body:
            "Now `inner = 2` wraps around: `(2 + 2) % 4 = 0`. The modulo is what folds the seat back into the circle.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "survivor(4)", args: "return 0", state: "returning" },
                { name: "survivor(5)", args: "size = 5", state: "waiting" },
              ],
            },
            { kind: "calc", left: "(2 + 2)", op: "%", right: "4", result: "0" },
          ],
        },
        {
          title: "Size 5: (0 + 2) % 5 = 2",
          body:
            "The outermost call finishes: `survivor(5) = (0 + 2) % 5 = 2` - the winner at 0-indexed seat 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "survivor(5)", args: "return 2", state: "returning" }],
            },
            { kind: "calc", left: "(0 + 2)", op: "%", right: "5", result: "2" },
          ],
        },
        {
          title: "Shift to 1-indexing: 3",
          body:
            "Friends are numbered from 1, so add 1: `2 + 1 = 3`.\n\nThe recursion visits each circle size once and keeps one frame per size - `O(n)` time and stack space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "0-indexed seat 2 → friend 3",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) stack" },
          ],
        },
      ],
    },
    {
      id: "iterative-josephus",
      name: "Iterative Josephus",
      tagline: "Grow the circle from size 1 to n, updating one seat number in a loop.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "winner = 0                # 0-indexed seat, circle of size 1",
        "for size in 2..n:",
        "    winner = (winner + k) % size",
        "return winner + 1         # back to 1-indexed",
      ],
      code: `def find_the_winner(n, k):
    winner = 0
    for size in range(2, n + 1):
        winner = (winner + k) % size
    return winner + 1`,
      steps: [
        {
          title: "Roll the recursion into a loop",
          body:
            "Each recursive call only needs the answer of the previous size, so keep it in one variable. `winner` starts as the base case: 0 for a circle of size 1.\n\nThen grow the circle one player at a time, applying `(winner + k) % size`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "winner by circle size (0-indexed)",
              values: ["0", "·", "·", "·", "·"],
              indexLabels: [1, 2, 3, 4, 5],
              caption: "index = circle size",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "size = 2: (0 + 2) % 2 = 0",
          body:
            "Add a second player and shift the known seat: `(0 + 2) % 2 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "winner by circle size (0-indexed)",
              values: ["0", "0", "·", "·", "·"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 1: "active" },
              pointers: [{ name: "size", index: 1 }],
            },
            { kind: "calc", left: "(0 + 2)", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "size = 3: (0 + 2) % 3 = 2",
          body:
            "`(0 + 2) % 3 = 2`. No wrap yet - the seat simply moves two places.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "winner by circle size (0-indexed)",
              values: ["0", "0", "2", "·", "·"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 2: "active" },
              pointers: [{ name: "size", index: 2 }],
            },
            { kind: "calc", left: "(0 + 2)", op: "%", right: "3", result: "2" },
          ],
        },
        {
          title: "size = 4: (2 + 2) % 4 = 0",
          body:
            "`2 + 2 = 4` wraps to 0 - the modulo folds the seat back into the circle.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "winner by circle size (0-indexed)",
              values: ["0", "0", "2", "0", "·"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 3: "active" },
              pointers: [{ name: "size", index: 3 }],
            },
            { kind: "calc", left: "(2 + 2)", op: "%", right: "4", result: "0" },
          ],
        },
        {
          title: "size = 5: (0 + 2) % 5 = 2",
          body:
            "The full circle: `(0 + 2) % 5 = 2`. Every size has now been folded into the next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "winner by circle size (0-indexed)",
              values: ["0", "0", "2", "0", "2"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 4: "active" },
              pointers: [{ name: "size", index: 4 }],
            },
            { kind: "calc", left: "(0 + 2)", op: "%", right: "5", result: "2" },
          ],
        },
        {
          title: "Return 2 + 1 = 3",
          body:
            "Convert the 0-indexed seat to a friend number: `2 + 1 = 3`.\n\nOne pass over n with a single integer of state - the optimal solution.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "winner by circle size (0-indexed)",
              values: ["0", "0", "2", "0", "2"],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 4: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "friend 3 wins",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
