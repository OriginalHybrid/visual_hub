import type { Lesson } from "../../lib/types";

export const chalkboardXORGame: Lesson = {
  question: 810,
  statement:
    "Numbers sit on a chalkboard. Alice and Bob take turns erasing exactly one number, Alice first. A player **loses** if their erasure makes the XOR of the remaining numbers 0 - and a player who **starts** their turn with XOR 0 **wins** immediately (the XOR of no numbers is 0). Return `true` if Alice wins with optimal play.",
  example: {
    input: "nums = [1,2,3]",
    output: "true",
    explanation: "1 ⊕ 2 ⊕ 3 = 0: Alice starts her turn with xor 0, which is an immediate win by the rules.",
  },
  tags: ["Array", "Bit Manipulation", "Game Theory", "Brainteaser"],
  approaches: [
    {
      id: "memo-game-search",
      name: "Brute force game search",
      tagline: "Recursively try every erasure, memoising each board so it is solved once.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        "def first_player_wins(state):",
        "    x = XOR of all numbers in state",
        "    if x == 0: return True        # rule: xor 0 at turn start wins",
        "    for each index k in state:",
        "        rest = state without k",
        "        if first_player_wins(rest) is False: return True",
        "    return False",
        "return first_player_wins(sorted nums)",
      ],
      code: `from functools import lru_cache

def xor_game(nums):
    @lru_cache(maxsize=None)
    def first_player_wins(state):
        x = 0
        for v in state:
            x ^= v
        if x == 0:
            return True                # xor 0 at turn start wins
        for k in range(len(state)):
            rest = state[:k] + state[k + 1:]
            if not first_player_wins(rest):
                return True
        return False
    return first_player_wins(tuple(sorted(nums)))`,
      steps: [
        {
          title: "[1,2,3]: compute the xor",
          body:
            "The search starts on the whole board. Before any decision, fold the numbers: `1 ⊕ 2 = 3`, then `3 ⊕ 3 = 0`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              caption: "folded left to right",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "first_player_wins([1,2,3])", args: "Alice to move", state: "active" }],
            },
            { kind: "calc", label: "total xor", left: "1 ⊕ 2", op: "⊕", right: "3", result: "0" },
          ],
        },
        {
          title: "x = 0 → Alice wins now",
          body:
            "The rule: a player who **starts** their turn with xor 0 already wins. Alice moves first and the board xor is 0, so she wins without erasing anything.\n\n`[1,2,3]` → `true`.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "first_player_wins([1,2,3])", args: "xor 0 → return True", state: "returning" }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0", state: "found" },
                { name: "return", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "[1,1,2]: compute the xor",
          body:
            "Now a board with nonzero xor. `1 ⊕ 1 = 0`, then `0 ⊕ 2 = 2` - so the game must actually be played out.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "first_player_wins([1,1,2])", args: "Alice to move", state: "active" }],
            },
            { kind: "calc", label: "total xor", left: "1 ⊕ 1", op: "⊕", right: "2", result: "2" },
          ],
        },
        {
          title: "No instant win → try erasing 2",
          body:
            "`x = 2 ≠ 0`, so Alice must erase. The loop tries each index; erasing the 2 leaves `[1,1]` and the same question for Bob.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "first_player_wins([1,1])", args: "Bob to move", state: "active" },
                { name: "first_player_wins([1,1,2])", args: "Alice · waiting", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "erased", value: "2" },
                { name: "rest", value: "[1, 1]" },
              ],
            },
          ],
        },
        {
          title: "[1,1]: xor is 0 → Bob wins",
          body:
            "Inside the new call: `1 ⊕ 1 = 0`. Bob starts his turn with xor 0, so Bob wins immediately - which means Alice's erase-2 move loses.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "first_player_wins([1,1])", args: "xor 0 → return True", state: "returning" },
                { name: "first_player_wins([1,1,2])", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", label: "[1,1] xor", left: "1", op: "⊕", right: "1", result: "0" },
          ],
        },
        {
          title: "Try erasing 1 instead",
          body:
            "Second option: erase a 1 from `[1,1,2]`, leaving `[1,2]` for Bob. `x = 1 ⊕ 2 = 3 ≠ 0`, so the game continues.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 0: "active", 1: "visited", 2: "visited" },
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "first_player_wins([1,2])", args: "Bob to move", state: "active" },
                { name: "first_player_wins([1,1,2])", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", label: "[1,2] xor", left: "1", op: "⊕", right: "2", result: "3" },
          ],
        },
        {
          title: "[1,2]: Bob erases 1 → [2]",
          body:
            "Bob also has no instant win (`x = 3`). He erases 1, leaving `[2]`: the remaining xor is `3 ⊕ 1 = 2`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2],
              states: { 0: "active", 1: "visited" },
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "first_player_wins([2])", args: "Alice to move", state: "active" },
                { name: "first_player_wins([1,2])", args: "Bob", state: "waiting" },
                { name: "first_player_wins([1,1,2])", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", label: "remaining xor", left: "3", op: "⊕", right: "1", result: "2" },
          ],
        },
        {
          title: "[2]: Alice must erase the last number",
          body:
            "With `x = 2 ≠ 0`, Alice's only move erases 2. The board becomes empty and its xor is 0 - Bob starts his turn with 0 and wins.\n\nThe player who erases the last number always loses.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2],
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack (top first)",
              frames: [
                { name: "first_player_wins(())", args: "xor 0 → Bob wins", state: "returning" },
                { name: "first_player_wins([2])", args: "waiting", state: "waiting" },
              ],
            },
            { kind: "calc", label: "empty board xor", left: "2", op: "⊕", right: "2", result: "0" },
          ],
        },
        {
          title: "Every branch wins for Bob → False",
          body:
            "`[2]` loses for Alice, so `[1,2]` wins for Bob; `[1,1]` also wins for Bob. Both of Alice's moves hand Bob a winning position, so the call returns `False`.\n\nMemoisation solves each distinct board only once.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "first_player_wins([1,1,2])", args: "return False", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "false", sub: "Alice loses on [1,1,2]" },
          ],
        },
      ],
    },
    {
      id: "xor-reasoning",
      name: "XOR reasoning",
      tagline: "One XOR scan plus a parity check settles the whole game: even length or xor 0 means Alice wins.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for v in nums: total ^= v",
        "if total == 0: return True",
        "if len(nums) is even: return True",
        "return False",
      ],
      code: `def xor_game(nums):
    total = 0
    for v in nums:
        total ^= v
    if total == 0:
        return True            # Alice starts with xor 0 → wins
    return len(nums) % 2 == 0`,
      steps: [
        {
          title: "[1,2,3]: fold the xor",
          body:
            "One pass, one accumulator: start at 0 and XOR in each number. `1 ⊕ 2 = 3`, then `3 ⊕ 3 = 0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "calc", label: "total xor", left: "1 ⊕ 2", op: "⊕", right: "3", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "0", state: "found" }] },
          ],
        },
        {
          title: "total = 0 → Alice wins",
          body:
            "The rule is unusual: a player who begins their turn with xor 0 **wins**. Alice begins the game, so a board xor of 0 is an immediate win.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "0", state: "found" },
                { name: "return", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "[1,1,2]: fold again",
          body:
            "`1 ⊕ 1 = 0`, then `0 ⊕ 2 = 2`. The total is 2 ≠ 0, so the instant-win rule does not fire.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", label: "total xor", left: "1 ⊕ 1", op: "⊕", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2", state: "active" },
                { name: "n", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Check the length: 3 is odd",
          body:
            "With nonzero xor, parity decides. Alice erases first, so after her move the board has even length.\n\n`n = 3` is odd - let's see what each of her erasures leaves behind.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "n = 3, total xor = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2" },
                { name: "n", value: "3" },
                { name: "n % 2", value: "1 → odd", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Erase 2 → remaining xor 0",
          body:
            "Concretely: erasing 2 leaves `[1,1]`, and the new xor is `total ⊕ 2 = 2 ⊕ 2 = 0`. Bob starts his turn with 0 and wins instantly - that move is suicide.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 1, 2],
              states: { 0: "visited", 1: "visited", 2: "out" },
            },
            { kind: "calc", label: "xor after erasing 2", left: "2", op: "⊕", right: "2", result: "0" },
            {
              kind: "vars",
              items: [{ name: "Bob starts at xor 0", value: "Bob wins", state: "active" }],
            },
          ],
        },
        {
          title: "Erase 1 → remaining xor 3",
          body:
            "Erasing a 1 leaves `[1,2]` with xor `2 ⊕ 1 = 3` ≠ 0. Bob is about to move on an **even-length** board with nonzero xor - the winning situation.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", label: "xor after erasing 1", left: "2", op: "⊕", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "n % 2", value: "0 → even", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Why even + nonzero wins",
          body:
            "Claim: the mover can always keep the xor nonzero. If every erasure made it 0, every number would equal the current xor `T`; but the xor of an even count of `T`'s is 0, contradicting `T ≠ 0`.\n\nSo a safe move always exists, and it hands the opponent an odd-length, nonzero-xor board.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "who wins",
              entries: [
                { key: "xor = 0", value: "mover wins at once" },
                { key: "n even, xor ≠ 0", value: "mover wins", state: "found" },
                { key: "n odd, xor ≠ 0", value: "mover loses" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "xor of an even count of T", value: "0", state: "active" }],
            },
          ],
        },
        {
          title: "Odd length keeps coming back",
          body:
            "From `[1,2]`, Bob erases one number, Alice erases the last, and Bob starts the empty board with xor 0 - Bob wins. Alice is the one who always faces odd length, so she is the one who erases last.\n\nTherefore `[1,1,2]` is a loss for Alice.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2],
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "Bob at n = 2", value: "wins", state: "found" },
                { name: "Alice at n = 1", value: "erases last → loses", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return false",
          body:
            "Neither shortcut applies: the total xor is 2, not 0, and the length is odd. The function returns `False`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "2" },
                { name: "n", value: "3" },
                { name: "return", value: "False", state: "active" },
              ],
            },
            { kind: "answer", label: "return", value: "false", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
