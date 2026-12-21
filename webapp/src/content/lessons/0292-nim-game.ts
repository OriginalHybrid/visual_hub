import type { Lesson } from "../../lib/types";

export const nimGame: Lesson = {
  question: 292,
  statement:
    "You and a friend take turns removing 1, 2 or 3 stones from a pile. Whoever takes the last stone wins, and you move first. Given `n` stones, return `true` if you can force a win when both players play optimally.",
  example: {
    input: "n = 4",
    output: "false",
    explanation: "Whatever you take (1, 2 or 3), your friend takes the rest and wins.",
  },
  tags: ["Math", "Dynamic Programming", "Game Theory"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute force recursion",
      tagline: "Try every take, ask the same question for the opponent, and win if any reply loses.",
      time: "O(3^n)",
      space: "O(n)",
      pseudocode: [
        "def can_win(n):",
        "    if n == 0: return False        # no stones left = you lost",
        "    for take in 1..3:",
        "        if take <= n and not can_win(n - take):",
        "            return True           # opponent loses after this take",
        "    return False                  # every take gives the opponent a win",
      ],
      code: `def can_win(n):
    if n == 0:
        return False
    for take in (1, 2, 3):
        if take <= n and not can_win(n - take):
            return True
    return False`,
      steps: [
        {
          title: "Ask: can the mover win with 4?",
          body:
            "`can_win(n)` answers one question: can the player **about to move** force a win with `n` stones? Two cases are immediate - with 0 stones you have already lost, and with 1-3 stones you take them all and win.\n\n`n = 4` is neither, so the function has to search every possible take.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "can_win(4)", args: "n = 4", state: "active" }] },
            { kind: "vars", items: [{ name: "stones", value: "4" }, { name: "to move", value: "you" }] },
          ],
        },
        {
          title: "Try take 1 → ask about 3",
          body:
            "The loop tries the smallest take first: remove 1 stone. That leaves `4 - 1 = 3` stones for the opponent, so the question becomes `can_win(3)`.\n\nNothing is decided yet - the frame for 4 stays on the stack, waiting for the answer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "after take 1", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win(3)", args: "n = 3", state: "active" },
                { name: "can_win(4)", args: "n = 4 · waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Drill down: 3 → 2 → 1 → 0",
          body:
            "The first branch always picks `take = 1`, so the calls nest: `can_win(3)` asks `can_win(2)`, which asks `can_win(1)`, which asks `can_win(0)`.\n\nEach frame sits on the stack waiting for the one above it to return.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "deepest call", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "can_win(0)", args: "n = 0", state: "active" },
                { name: "can_win(1)", args: "n = 1", state: "waiting" },
                { name: "can_win(2)", args: "n = 2", state: "waiting" },
                { name: "can_win(3)", args: "n = 3", state: "waiting" },
                { name: "can_win(4)", args: "n = 4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: can_win(0) = False",
          body:
            "`n == 0` stops the recursion: there is nothing to take, so the player to move has already lost. The top frame returns `False` and pops.\n\nEvery waiting frame now unwinds with this value.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "can_win(0)", args: "n = 0 → return False", state: "returning" },
                { name: "can_win(1)", args: "n = 1", state: "waiting" },
                { name: "can_win(2)", args: "n = 2", state: "waiting" },
                { name: "can_win(3)", args: "n = 3", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "can_win(0)", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Unwind: can_win(1) takes the last stone",
          body:
            "Back in `can_win(1)`: the take was 1, leaving 0, and the child returned `False` - the opponent loses from there. `not False` is `True`, so taking the last stone wins.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "take 1 leaves 0",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "can_win(0) = False → this take wins",
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "can_win(1)", args: "return True", state: "returning" },
                { name: "can_win(2)", args: "n = 2", state: "waiting" },
                { name: "can_win(3)", args: "n = 3", state: "waiting" },
                { name: "can_win(4)", args: "n = 4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "can_win(2): take 2 leaves 0 → win",
          body:
            "`can_win(2)` first tries `take = 1`, but `can_win(1)` is `True` - that hands the opponent a win. Next it tries `take = 2`, leaving 0: the opponent loses, so `can_win(2)` is `True`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdict: "match", verdictText: "opponent gets 0 → win" },
            {
              kind: "vars",
              items: [
                { name: "take 1", value: "can_win(1) = True · skip", state: "muted" },
                { name: "can_win(2)", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "can_win(3): take 3 leaves 0 → win",
          body:
            "One level up: `take = 1` and `take = 2` both leave the opponent a winning position (`can_win(2)` and `can_win(1)` are `True`). Only `take = 3` leaves 0, and that wins.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "3", result: "0", verdict: "match", verdictText: "opponent gets 0 → win" },
            {
              kind: "vars",
              items: [
                { name: "can_win(2)", value: "True · skip", state: "muted" },
                { name: "can_win(1)", value: "True · skip", state: "muted" },
                { name: "can_win(3)", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Back at 4: every take loses",
          body:
            "`can_win(4)` now has all three answers: `can_win(3)`, `can_win(2)` and `can_win(1)` are all `True`. Every take hands the opponent a winning pile, the loop ends, and the function returns `False`.\n\nThat is the example: 4 stones is a lost position for whoever moves.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "after your take, opponent has",
              values: [3, 2, 1],
              states: { 0: "found", 1: "found", 2: "found" },
              indexLabels: ["take 1", "take 2", "take 3"],
              caption: "all three positions are winning for the opponent",
            },
            { kind: "answer", label: "return", value: "False", sub: "n = 4 · you cannot force a win" },
          ],
        },
      ],
    },
    {
      id: "memo-recursion",
      name: "Memoized recursion",
      tagline: "The same search, but every n is solved once and cached - the tree collapses into a line.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def can_win(n, memo):",
        "    if n == 0: return False",
        "    if n in memo: return memo[n]",
        "    win = False",
        "    for take in 1..3:",
        "        if take <= n and not can_win(n - take, memo):",
        "            win = True; break",
        "    memo[n] = win",
        "    return win",
      ],
      code: `def can_win(n, memo):
    if n == 0:
        return False
    if n in memo:
        return memo[n]
    win = False
    for take in (1, 2, 3):
        if take <= n and not can_win(n - take, memo):
            win = True
            break
    memo[n] = win
    return win`,
      steps: [
        {
          title: "Start at 4 with an empty memo",
          body:
            "The recursion re-solves the same subproblems over and over. A dictionary fixes that: before computing `can_win(n)`, look it up; after computing, store it.\n\n`memo` starts empty and every entry will be filled exactly once. We call `can_win(4, {})`.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "can_win(4, memo)", args: "n = 4", state: "active" }] },
            { kind: "hash", label: "memo", entries: [], emptyHint: "empty - nothing solved yet" },
          ],
        },
        {
          title: "Drill down to the first real question",
          body:
            "Like before, the first branch is `take = 1` at every level, so the calls nest 4 → 3 → 2 → 1. Inside `can_win(1)` the take leaves 0, the base case.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "deepest call", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "can_win(1, memo)", args: "n = 1", state: "active" },
                { name: "can_win(2, memo)", args: "n = 2", state: "waiting" },
                { name: "can_win(3, memo)", args: "n = 3", state: "waiting" },
                { name: "can_win(4, memo)", args: "n = 4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: can_win(0) returns False",
          body:
            "`n == 0` means no stones to take - the player to move loses. This answer is never cached (the base case is checked first), it is simply returned.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "can_win(0, memo)", args: "n = 0 → return False", state: "returning" },
                { name: "can_win(1, memo)", args: "n = 1", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "can_win(0)", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "can_win(1): win → memo[1] = True",
          body:
            "Taking 1 leaves 0, and `can_win(0)` is `False`, so `not False` is `True`: the take wins. Before returning, the result is stored - `memo[1] = True`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "can_win(0) = False → win" },
            { kind: "hash", label: "memo", entries: [{ key: "1", value: "True", state: "new" }] },
          ],
        },
        {
          title: "can_win(2): the cache vetoes take 1",
          body:
            "`take = 1` leaves 1, and `can_win(1)` is already in the memo: it is `True`, so that branch is skipped instantly. `take = 2` leaves 0, the opponent loses, and `memo[2] = True` is stored.\n\nWithout the cache this whole subtree would be searched again.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "2", result: "0", verdict: "match", verdictText: "opponent gets 0 → win" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "True · vetoes take 1", state: "found" },
                { key: "2", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "can_win(3): two cache hits, take 3 wins",
          body:
            "For `take = 1` and `take = 2`, the child positions 2 and 1 are both in the memo and both `True` - skipped. `take = 3` leaves 0, so `can_win(3)` is `True` and gets cached too.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "3", result: "0", verdict: "match", verdictText: "opponent gets 0 → win" },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "True", state: "found" },
                { key: "2", value: "True", state: "found" },
                { key: "3", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "can_win(4): every take is vetoed",
          body:
            "The three takes lead to 3, 2 and 1 - all cached as `True`. No branch wins, so `win` stays `False` and `memo[4] = False` is stored.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: "1", value: "True", state: "found" },
                { key: "2", value: "True", state: "found" },
                { key: "3", value: "True", state: "found" },
                { key: "4", value: "False", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "win", value: "False", state: "found" }] },
          ],
        },
        {
          title: "Return False",
          body:
            "Each `n` from 1 to 4 was computed once and reused - O(n) work instead of exponential. The answer for 4 is still `False`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "can_win(4, memo)", args: "return False", state: "done" }] },
            { kind: "answer", label: "return", value: "False", sub: "memo = {1: True, 2: True, 3: True, 4: False}" },
          ],
        },
      ],
    },
    {
      id: "modulo-4",
      name: "Modulo 4 (optimal)",
      tagline: "A position is lost exactly when the pile is a multiple of 4 - one remainder decides everything.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "def can_win(n):",
        "    remainder = n % 4        # stones left after full blocks of 4",
        "    return remainder != 0    # 0 → the opponent can always mirror",
      ],
      code: `def can_win(n):
    remainder = n % 4
    return remainder != 0`,
      steps: [
        {
          title: "Tabulate the first positions",
          body:
            "Hand-compute the game for n = 0..7. 0 loses; 1-3 win by taking everything; 4 loses because every take leaves 1-3, all wins for the opponent; 5, 6 and 7 win by leaving 4.\n\nThe losing positions are exactly 0 and 4 - multiples of 4.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "n",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "out", 4: "out" },
              indexLabels: ["lose", "win", "win", "win", "lose", "win", "win", "win"],
              caption: "dashed cells are losing for the player to move",
            },
          ],
        },
        {
          title: "Why 4 is the magic block",
          body:
            "Suppose it is your turn with a multiple of 4 on the table. Whatever you take (1-3), the opponent takes `4 - take` - and the pile is a multiple of 4 again. Repeat until you face 0 stones: you lose.\n\nIf the pile is **not** a multiple of 4, you take the remainder first and hand over a multiple instead.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "a round of the mirror",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "match",
              verdictText: "3 + 1, 2 + 2, 1 + 3 - every take has a reply",
            },
          ],
        },
        {
          title: "n = 5: 5 % 4 = 1 → take 1",
          body:
            "A non-zero remainder is your first move. `5 % 4 = 1`, so take 1 stone: `5 - 1 = 4` left for the opponent - a losing pile, as we just saw.\n\nThat is why every non-multiple wins.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "remainder", left: "5", op: "mod", right: "4", result: "1" },
            {
              kind: "calc",
              label: "after taking it",
              left: "5",
              op: "−",
              right: "1",
              result: "4",
              verdict: "match",
              verdictText: "opponent faces a multiple of 4",
            },
          ],
        },
        {
          title: "n = 4: compute 4 % 4",
          body:
            "Now the example. `4 % 4 = 0`: a whole number of blocks of 4, with nothing left over.\n\nCompute it first - the decision comes next.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "remainder", left: "4", op: "mod", right: "4", result: "0" },
            {
              kind: "array",
              label: "n",
              values: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 4: "active" },
              indexLabels: ["lose", "win", "win", "win", "lose", "win", "win", "win"],
            },
          ],
        },
        {
          title: "Compare: 0 != 0 is False",
          body:
            "The return value is `remainder != 0`. With `remainder = 0` that is `False`: this position is losing, no matter how cleverly you play.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "remainder", value: "0" },
                { name: "remainder != 0", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return False",
          body:
            "One modulo replaces the whole search: O(1) time, O(1) space. For n = 4 the answer is `False`; for n = 5 it would be `True`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [{ kind: "answer", label: "return", value: "False", sub: "4 % 4 = 0 · O(1) time · O(1) space" }],
        },
      ],
    },
  ],
};
