import type { Lesson } from "../../lib/types";

export const gameOfNim: Lesson = {
  question: 1908,
  statement:
    "Two players take turns removing stones from piles: on each turn you remove any positive number of stones from exactly one pile, and whoever takes the last stone wins. Alice moves first. Given the starting `piles`, return `true` if Alice can force a win.",
  example: {
    input: "piles = [1, 2, 4]",
    output: "true",
    explanation:
      "The nim-sum is 1 ^ 2 ^ 4 = 7 ≠ 0, so the first player wins - Alice shrinks the 4-pile to 3 and leaves [1, 2, 3] with nim-sum 0.",
  },
  tags: ["Math", "Bit Manipulation", "Game Theory"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force game tree",
      tagline: "A position is winning if some move leaves the opponent losing - recurse over every move.",
      time: "Exponential in the stones",
      space: "O(total stones) recursion depth",
      pseudocode: [
        "win(state):                    # can the player to move force a win?",
        "    for each pile i, each take in 1..stones:",
        "        nxt = state with pile i reduced by take",
        "        if win(nxt) is False: return True",
        "    return False",
      ],
      code: `def can_win(state):
    for i, stones in enumerate(state):
        for take in range(1, stones + 1):
            nxt = list(state)
            nxt[i] = stones - take
            if not can_win(tuple(nxt)):
                return True
    return False

def nim_game(piles):
    return can_win(tuple(piles))`,
      steps: [
        {
          title: "Alice moves first",
          body:
            "`win(state)` answers one question: can the player whose turn it is force a win? Right now that player is Alice, facing [1, 2, 4].\n\nA position is winning if **at least one** move hands the opponent a losing position - so the recursion tries every move.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [1, 2, 4],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "can_win", args: "(1, 2, 4)", state: "active" }],
            },
          ],
        },
        {
          title: "Count the legal moves",
          body:
            "From [1, 2, 4] Alice can take 1 stone from pile 1, 1 or 2 from pile 2, or 1-4 from pile 3: 1 + 2 + 4 = 7 moves in total.\n\nEach move creates a new state that the recursion has to judge.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [1, 2, 4],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "calc",
              label: "moves = sum of the piles",
              left: "1 + 2",
              op: "+",
              right: "4",
              result: "7",
            },
          ],
        },
        {
          title: "First move: pile 1 → [0, 2, 4]",
          body:
            "The first child is [0, 2, 4] - the 1-pile is empty now. It is the opponent's turn, so we recurse: can **they** win from there?\n\nIf yes, this move is bad for Alice and the loop moves on.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "child state",
              values: [0, 2, 4],
              states: { 0: "out", 1: "compare", 2: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "(0, 2, 4)", state: "active" },
                { name: "can_win", args: "(1, 2, 4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The opponent can win it",
          body:
            "From [0, 2, 4] the opponent can remove 2 stones from the 4-pile, leaving [0, 2, 2]. Two equal piles are hopeless for the player to move: whatever you take from one pile, they take the same from the other - so they always take the last stone.\n\nSo win([0, 2, 4]) is True: the opponent wins, and Alice's first move loses.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "opponent's reply",
              values: [0, 2, 2],
              states: { 1: "found", 2: "found" },
              caption: "equal piles: mirror every move",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "(0, 2, 4)", state: "returning" },
                { name: "can_win", args: "(1, 2, 4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Other moves are no better",
          body:
            "The next children are [1, 1, 4] and [1, 0, 4]. Both are winning for the opponent too, so the recursion returns True for each of them and Alice's loop keeps going.\n\nBrute force pays for this: every branch is explored even when the same position shows up again elsewhere.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [1, 2, 4],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "can_win", args: "(1, 2, 4)", state: "active" }],
            },
          ],
        },
        {
          title: "Try 4 → 3: [1, 2, 3]",
          body:
            "Finally take 1 stone from the 4-pile: [1, 2, 3]. The recursion comes back False - every legal reply from [1, 2, 3] lets the opponent win, so the player to move loses.\n\nThe search had to check all of those replies - that is why the frame is marked done.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "child state",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "(1, 2, 3)", state: "done" },
                { name: "can_win", args: "(1, 2, 4)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Losing reply → return True",
          body:
            "Because win([1, 2, 3]) is False, Alice's move 4 → 3 leaves the opponent in a losing position - so Alice wins: return True immediately.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [1, 2, 4],
              states: { 2: "found" },
              caption: "the 4-pile is the one Alice shrinks, to 3",
            },
            { kind: "answer", label: "return", value: "true", sub: "Alice can force a win" },
          ],
        },
      ],
    },
    {
      id: "memoized-search",
      name: "Memoized search",
      tagline: "Same game tree, but every state is solved once and cached - repeats become dictionary hits.",
      time: "O(distinct states)",
      space: "O(distinct states)",
      pseudocode: [
        "win(state):",
        "    if state in memo: return memo[state]",
        "    for each move to nxt:",
        "        if win(nxt) is False:",
        "            memo[state] = True; return True",
        "    memo[state] = False",
        "    return False",
      ],
      code: `def can_win(state, memo):
    if state in memo:
        return memo[state]
    for i, stones in enumerate(state):
        for take in range(1, stones + 1):
            nxt = list(state)
            nxt[i] = stones - take
            if not can_win(tuple(sorted(nxt)), memo):
                memo[state] = True
                return True
    memo[state] = False
    return False

def nim_game(piles):
    return can_win(tuple(sorted(piles)), {})`,
      steps: [
        {
          title: "Cache every verdict",
          body:
            "The recurrence is unchanged - but now `memo` remembers the answer for every state. Sorted tuples make [1, 2, 3] and [3, 1, 2] the same key: piles are interchangeable, so their order must not matter.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "can_win", args: "(1, 2, 4)", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no states solved yet" },
          ],
        },
        {
          title: "First child [0, 2, 4]: miss",
          body:
            "The cache has no entry for [0, 2, 4], so the subtree must be searched. This miss is the only reason the search runs at all.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "(0, 2, 4)", state: "active" },
                { name: "can_win", args: "(1, 2, 4)", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no entry for (0, 2, 4)" },
          ],
        },
        {
          title: "Solved → store True",
          body:
            "The search proves the mover wins (they can leave [0, 2, 2], a mirror position), so the verdict is stored: memo[(0, 2, 4)] = True.\n\nThe next time this state appears anywhere, it costs one dictionary lookup.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: "(0, 2, 4)", value: "True", state: "new" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "can_win", args: "(1, 2, 4)", state: "active" }],
            },
          ],
        },
        {
          title: "Two more entries",
          body:
            "[1, 1, 4] and [1, 0, 4] are also wins for the mover, so they join the table too. Alice still has no losing reply, and the loop moves on to the 4-pile.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [1, 2, 4],
              states: { 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 2, 4)", value: "True" },
                { key: "(1, 1, 4)", value: "True", state: "new" },
                { key: "(1, 0, 4)", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Into [1, 2, 3]",
          body:
            "Now the child [1, 2, 3] is explored. It is losing, so the search must check every move - and a full search is exactly where repeated states show up.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "(1, 2, 3)", state: "active" },
                { name: "can_win", args: "(1, 2, 4)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Same state, second time: hit",
          body:
            "Inside [1, 2, 3] the state [0, 2, 2] is reached from [0, 2, 3] and later from [1, 2, 2]. The first visit solved it the slow way (it is losing - mirror), the second returns memo[(0, 2, 2)] instantly instead of re-searching the whole subtree.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "(0, 2, 2)", value: "False", state: "found" },
                { key: "(0, 2, 4)", value: "True" },
                { key: "(1, 1, 4)", value: "True" },
                { key: "(1, 0, 4)", value: "True" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "(0, 2, 2)", state: "done" },
                { name: "can_win", args: "(1, 2, 2)", state: "active" },
                { name: "can_win", args: "(1, 2, 3)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "[1, 2, 3] exhausted → Alice wins",
          body:
            "No move from [1, 2, 3] wins, so memo[(1, 2, 3)] = False and the top-level call returns True. The tree is still exponential in the worst case, but no state is ever solved twice.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [1, 2, 4],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "memoized game search" },
          ],
        },
      ],
    },
    {
      id: "xor-nim-sum",
      name: "XOR (nim-sum)",
      tagline: "XOR every pile: the first player wins exactly when the result is non-zero.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "nim = 0",
        "for each pile:",
        "    nim = nim XOR pile",
        "return nim != 0",
      ],
      code: `def nim_game(piles):
    nim = 0
    for stones in piles:
        nim ^= stones
    return nim != 0`,
      steps: [
        {
          title: "XOR the piles, starting at 0",
          body:
            "XOR combines numbers bit by bit: a bit survives only if it is set in an **odd** number of the inputs. `nim = 0` is the identity - nothing folded in yet.\n\nEach pile is an independent game, and XOR is how independent games combine.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "piles", values: [1, 2, 4] },
            { kind: "vars", items: [{ name: "nim", value: "0" }] },
          ],
        },
        {
          title: "Fold in 1: 0 ^ 1 = 1",
          body: "The first pile is 1, so the running value becomes 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [1, 2, 4],
              states: { 0: "visited" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "calc", left: "0", op: "^", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "nim", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Fold in 2: 1 ^ 2 = 3",
          body:
            "1 is 01 in binary and 2 is 10 - they share no set bit, so XOR simply adds them: 3 (11).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [1, 2, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", left: "1", op: "^", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "nim", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Fold in 4: 3 ^ 4 = 7",
          body:
            "3 is 011 and 4 is 100 - again no overlap, so the result is 7 (111). The piles are now all folded in.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [1, 2, 4],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", left: "3", op: "^", right: "4", result: "7" },
            { kind: "vars", items: [{ name: "nim", value: "7", state: "active" }] },
          ],
        },
        {
          title: "7 ≠ 0 → Alice can win",
          body:
            "A non-zero nim-sum means the mover can win: find a pile with pile ^ 7 smaller than the pile. 1 ^ 7 = 6 and 2 ^ 7 = 5 are both bigger, but 4 ^ 7 = 3 < 4 - shrink the 4-pile to 3.\n\nThat leaves [1, 2, 3] whose nim-sum is 1 ^ 2 ^ 3 = 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "piles in binary",
              rows: [
                [0, 0, 1],
                [0, 1, 0],
                [1, 0, 0],
                [1, 1, 1],
              ],
              states: { "3,0": "found", "3,1": "found", "3,2": "found" },
              caption: "columns are the 4, 2, 1 bits · last row = XOR of the piles above",
            },
            {
              kind: "calc",
              label: "pick a pile to shrink",
              left: "4",
              op: "^",
              right: "7",
              result: "3",
              verdict: "too-small",
              verdictText: "3 < 4 → reduce the 4-pile to 3",
            },
          ],
        },
        {
          title: "Return true",
          body:
            "Why does Alice win? From nim-sum 0 every move makes it non-zero, and from non-zero the mover can always restore 0. Alice starts at 7 ≠ 0, so she can keep handing 0 back, and the last stone lands in her hand.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "Alice leaves",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "1 ^ 2 ^ 3 = 0",
            },
            { kind: "answer", label: "return", value: "true", sub: "nim-sum 7 ≠ 0" },
          ],
        },
      ],
    },
  ],
};
