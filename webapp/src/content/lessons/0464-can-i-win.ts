import type { Lesson } from "../../lib/types";

export const canIWin: Lesson = {
  question: 464,
  statement:
    "Two players take turns picking an unused integer from `1` to `maxChoosableInteger`. The running total starts at 0, and the player who makes it reach or exceed `desiredTotal` wins. Both play optimally - return `true` if the first player can force a win.",
  example: {
    input: "maxChoosableInteger = 10, desiredTotal = 11",
    output: "false",
    explanation: "Whatever x the first player picks, the second player answers with 11 − x and reaches the target first.",
  },
  tags: ["Math", "Dynamic Programming", "Bitmask", "Game Theory", "Memoization"],
  approaches: [
    {
      id: "plain-minimax",
      name: "Plain minimax",
      tagline: "Try every pick recursively: a move wins if it reaches the target or leaves the opponent losing.",
      time: "O(n!)",
      space: "O(n)",
      pseudocode: [
        "if sum(1..max) < desired: return False",
        "def can_win(remaining, used):",
        "    for x in 1..max not in used:",
        "        if x >= remaining: return True",
        "        if not can_win(remaining - x, used + {x}): return True",
        "    return False",
        "return can_win(desired, {})",
      ],
      code: `def can_i_win(max_choosable, desired_total):
    if sum(range(1, max_choosable + 1)) < desired_total:
        return False
    def can_win(remaining, used):
        for x in range(1, max_choosable + 1):
            if x in used:
                continue
            if x >= remaining or not can_win(remaining - x, used | {x}):
                return True
        return False
    return can_win(desired_total, set())`,
      steps: [
        {
          title: "First, the impossible case",
          body:
            "If even taking every number cannot reach `desiredTotal`, nobody can win and the answer is False.\n\nHere `1 + 2 + ... + 10 = 55`, far above 11, so the guard passes and the game is on.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "max", value: "10" },
                { name: "desired", value: "11" },
                { name: "sum 1..10", value: "55" },
                { name: "guard", value: "55 ≥ 11 → continue" },
              ],
            },
          ],
        },
        {
          title: "Try the branch x = 10",
          body:
            "Take one representative first pick: 10. The loop first asks whether this single number already reaches the target: is `10 ≥ 11`? No - so it is not an instant win and the search has to recurse. (Every other x is tried the same way.)",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "choices",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 9: "active" },
              caption: "x = 10",
            },
            {
              kind: "calc",
              left: "10",
              op: "≥",
              right: "11",
              result: "false",
              verdict: "too-small",
              verdictText: "10 < 11 - not an instant win",
            },
          ],
        },
        {
          title: "Remaining target: 11 − 10 = 1",
          body:
            "After picking 10 the running total is 10, so the next player needs only 1 more. Recurse with `remaining = 11 - 10 = 1` and `used = {10}`.\n\nThe new call sits on top of the call stack; the old one waits for its result.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "11", op: "−", right: "10", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "remaining=1 · used={10}", state: "active" },
                { name: "can_win", args: "remaining=11 · used={}", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The opponent takes 1: 1 ≥ 1",
          body:
            "Inside the new call, try `x = 1` (the only unused number): `1 ≥ remaining = 1` - the comparison happens before any recursion. That means the player to move wins immediately, so this call returns True.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "choices",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "active", 9: "visited" },
              caption: "1 is still free, 10 is used",
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "1",
              result: "true",
              verdict: "match",
              verdictText: "reaches the target",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "remaining=1 · used={10}", state: "returning" },
                { name: "can_win", args: "remaining=11 · used={}", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "So x = 10 is a losing move",
          body:
            "Back in the top call the recursive result was True (the opponent wins), so `not True` is False - this branch does not return. The same story repeats for every first pick x: after x the opponent needs exactly `11 − x`, that number is unused, and the opponent takes it first.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "first picks x → opponent takes 11 − x",
              entries: [
                { key: "1", value: "10" },
                { key: "2", value: "9" },
                { key: "3", value: "8" },
                { key: "4", value: "7" },
                { key: "5", value: "6" },
                { key: "6", value: "5" },
                { key: "7", value: "4" },
                { key: "8", value: "3" },
                { key: "9", value: "2" },
                { key: "10", value: "1" },
              ],
            },
          ],
        },
        {
          title: "No winning move → False",
          body:
            "The loop over all ten numbers finds no move that wins or leaves the opponent losing, so `can_win(11, {})` returns False. Both players play optimally and the second player wins.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "can_win", args: "remaining=11 · used={}", state: "done" }],
            },
            { kind: "answer", label: "return", value: "false", sub: "the second player always reaches 11 first" },
          ],
        },
      ],
    },
    {
      id: "memo-used-set",
      name: "Memo on the used set",
      tagline: "Same search, but cache each (remaining, used) subgame - different orders of picking reach the same state.",
      time: "O(2^n · n)",
      space: "O(2^n · n)",
      pseudocode: [
        "if sum(1..max) < desired: return False",
        "@lru_cache            # key = (remaining, used tuple)",
        "def can_win(remaining, used):",
        "    for x in 1..max not in used:",
        "        if x >= remaining: return True",
        "        if not can_win(remaining - x, sorted(used + (x,))): return True",
        "    return False",
        "return can_win(desired, ())",
      ],
      code: `from functools import lru_cache
def can_i_win(max_choosable, desired_total):
    if sum(range(1, max_choosable + 1)) < desired_total:
        return False
    @lru_cache(maxsize=None)
    def can_win(remaining, used):
        for x in range(1, max_choosable + 1):
            if x in used:
                continue
            if x >= remaining or not can_win(remaining - x, tuple(sorted(used + (x,)))):
                return True
        return False
    return can_win(desired_total, ())`,
      steps: [
        {
          title: "Same guard, same game",
          body:
            "The recursion is identical to the plain version; the only new idea is the `@lru_cache` on `can_win`. The guard `55 ≥ 11` still passes, so we proceed.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "max", value: "10" },
                { name: "desired", value: "11" },
                { name: "sum 1..10", value: "55" },
              ],
            },
          ],
        },
        {
          title: "Cache key: (remaining, used)",
          body:
            "`lru_cache` remembers the result for every distinct argument list. `used` must therefore be hashable - a tuple - and the code keeps it sorted with `tuple(sorted(...))` so the set `{1, 2}` from different orders always becomes the same key `(1, 2)`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing cached yet" },
            { kind: "vars", items: [{ name: "key for the first call", value: "(11, ())" }] },
          ],
        },
        {
          title: "First picks 1 → call (10, (1,))",
          body:
            "First move `x = 1`: `1 ≥ 11` is false, so recurse with `remaining = 11 − 1 = 10` and `used = (1,)`. The computed key `(10, (1,))` is not in the cache yet.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "11", op: "−", right: "1", result: "10" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "remaining=10 · used=(1,)", state: "active" },
                { name: "can_win", args: "remaining=11 · used=()", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "miss: (10, (1,))" },
          ],
        },
        {
          title: "Opponent picks 2 → new key (8, (1, 2))",
          body:
            "Inside, the opponent tries the first free number, `x = 2`: `2 ≥ 10` is false, so `remaining = 10 − 2 = 8` and `used = sorted((1,) + (2,)) = (1, 2)`.\n\nThis key has never been solved - the cache reports a miss.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "10", op: "−", right: "2", result: "8" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "remaining=8 · used=(1, 2)", state: "active" },
                { name: "can_win", args: "remaining=10 · used=(1,)", state: "waiting" },
                { name: "can_win", args: "remaining=11 · used=()", state: "waiting" },
              ],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "miss: (8, (1, 2))" },
          ],
        },
        {
          title: "Solve (8, (1, 2)) once",
          body:
            "From this subgame the mover can take 8: `8 ≥ 8` reaches the target immediately. So `can_win(8, (1, 2))` returns True, and the cache now stores that value under the key.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: "≥",
              right: "8",
              result: "true",
              verdict: "match",
              verdictText: "reaches the target",
            },
            { kind: "hash", label: "memo", entries: [{ key: "(8, (1, 2))", value: "True", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "remaining=8 · used=(1, 2)", state: "returning" },
                { name: "can_win", args: "remaining=10 · used=(1,)", state: "waiting" },
                { name: "can_win", args: "remaining=11 · used=()", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Another order reaches the same key",
          body:
            "Go back and let the first player start with 2: `11 − 2 = 9`, key `(9, (2,))`. The opponent then takes 1: `9 − 1 = 8`, and `used = sorted((2,) + (1,)) = (1, 2)` - the exact same key as before.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "11", op: "−", right: "2", result: "9" },
            { kind: "calc", left: "9", op: "−", right: "1", result: "8" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "remaining=8 · used=(1, 2)", state: "active" },
                { name: "can_win", args: "remaining=9 · used=(2,)", state: "waiting" },
                { name: "can_win", args: "remaining=11 · used=()", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Cache hit - instant answer",
          body:
            "The second call with `(8, (1, 2))` does no exploration at all: `lru_cache` returns the stored True immediately. Repeating work across different orders is exactly what this memo removes.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "(8, (1, 2))", value: "True", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "(8, (1, 2)) → cached", state: "done" },
                { name: "can_win", args: "remaining=9 · used=(2,)", state: "waiting" },
                { name: "can_win", args: "remaining=11 · used=()", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "All first moves lose → False",
          body:
            "Every first pick leads to a position where the opponent wins, so the outer call returns False. The memo solved each position once instead of once per order.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "false", sub: "memoized · O(2^n · n) time" },
          ],
        },
      ],
    },
    {
      id: "memo-bitmask",
      name: "Memo on a bitmask",
      tagline: "Encode the used numbers as bits of one integer: the mask alone identifies the state, so a single integer is the whole key.",
      time: "O(2^n · n)",
      space: "O(2^n)",
      pseudocode: [
        "if sum(1..max) < desired: return False",
        "memo = {}                  # mask -> result",
        "def can_win(remaining, mask):",
        "    if mask in memo: return memo[mask]",
        "    for x in 1..max:",
        "        bit = 1 << (x - 1)",
        "        if mask & bit: skip",
        "        if x >= remaining or not can_win(remaining - x, mask | bit):",
        "            memo[mask] = True; return True",
        "    memo[mask] = False",
        "    return False",
        "return can_win(desired, 0)",
      ],
      code: `def can_i_win(max_choosable, desired_total):
    if sum(range(1, max_choosable + 1)) < desired_total:
        return False
    memo = {}
    def can_win(remaining, used_mask):
        if used_mask in memo:
            return memo[used_mask]
        for x in range(1, max_choosable + 1):
            bit = 1 << (x - 1)
            if used_mask & bit:
                continue
            if x >= remaining or not can_win(remaining - x, used_mask | bit):
                memo[used_mask] = True
                return True
        memo[used_mask] = False
        return False
    return can_win(desired_total, 0)`,
      steps: [
        {
          title: "One bit per number",
          body:
            "Instead of a tuple of used numbers, keep a single integer `mask`: bit `x − 1` is 1 when number x is used. With 10 numbers the mask is 10 bits wide, and `mask = 0` means nothing is used.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              caption: "under each number: its bit index (x − 1)",
            },
            { kind: "vars", items: [{ name: "mask", value: "0 (0b0000000000)" }] },
          ],
        },
        {
          title: "The mask alone is a complete key",
          body:
            "`remaining` is not stored in the memo because it is implied: `remaining = 11 − sum(numbers in mask)`. Two calls with the same mask always agree on everything, so `memo[mask]` suffices - one integer per state instead of a whole tuple.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "memo", entries: [], emptyHint: "keyed by mask only" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0" },
                { name: "remaining", value: "11 − 0 = 11" },
              ],
            },
          ],
        },
        {
          title: "First picks 1: bit 0",
          body:
            "For `x = 1` the bit is `1 << (1 − 1) = 1`, i.e. `0b0000000001`. The bit position encodes the number - number 10, for instance, sits on bit 9 with value 512.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "<<", right: "0", result: "1" },
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 0: "active" },
              caption: "number 1 → bit 0",
            },
          ],
        },
        {
          title: "Recurse: remaining 10, mask 1",
          body:
            "`mask = 0 | 1 = 1` and `remaining = 11 − 1 = 10`. Since `1 ≥ 11` was false, the search descends into `can_win(10, 1)` - now it is the second player's turn.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "11", op: "−", right: "1", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "1 (0b0000000001)" },
                { name: "remaining", value: "10" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "remaining=10 · mask=1", state: "active" },
                { name: "can_win", args: "remaining=11 · mask=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Opponent picks 2: mask 3",
          body:
            "`x = 2` is free (`1 & 2 = 0`), so `bit = 1 << 1 = 2` and `mask = 1 | 2 = 3`. The target drops by 2: `remaining = 10 − 2 = 8`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "|", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "3 (0b0000000011)" },
                { name: "remaining", value: "8" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "remaining=8 · mask=3", state: "active" },
                { name: "can_win", args: "remaining=10 · mask=1", state: "waiting" },
                { name: "can_win", args: "remaining=11 · mask=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Mover takes 8 → memo[3] = True",
          body:
            "From `(8, 3)` the player to move can take 8: `8 ≥ 8` reaches the target. So `can_win(8, 3)` is True, and the memo stores `memo[3] = True` - a later visit will not replay this subtree.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "8",
              op: "≥",
              right: "8",
              result: "true",
              verdict: "match",
              verdictText: "reaches the target",
            },
            { kind: "hash", label: "memo", entries: [{ key: "3", value: "True", state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "remaining=8 · mask=3", state: "returning" },
                { name: "can_win", args: "remaining=10 · mask=1", state: "waiting" },
                { name: "can_win", args: "remaining=11 · mask=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Another order hits mask 3",
          body:
            "Later the first player starts with 2: `mask = 2`, `remaining = 9`. The opponent then takes 1: `mask = 2 | 1 = 3`, `remaining = 9 − 1 = 8` - the exact same key. `memo[3]` already holds True, so the call returns instantly.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: "|", right: "1", result: "3" },
            { kind: "hash", label: "memo", entries: [{ key: "3", value: "True", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "can_win", args: "(8, 3) → cached", state: "done" },
                { name: "can_win", args: "remaining=9 · mask=2", state: "waiting" },
                { name: "can_win", args: "remaining=11 · mask=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "No first move wins → False",
          body:
            "Every first pick hands the opponent a winning reply, so the loop ends and `memo[0] = False`; `can_win(11, 0)` returns False. Each of the 2^10 masks is solved at most once.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "memo", entries: [{ key: "0", value: "False", state: "found" }] },
            { kind: "answer", label: "return", value: "false", sub: "O(2^n · n) time · O(2^n) space" },
          ],
        },
      ],
    },
  ],
};
