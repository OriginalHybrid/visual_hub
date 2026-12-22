import type { Lesson } from "../../lib/types";

export const escapeTheGhosts: Lesson = {
  question: 789,
  statement:
    "You start at `(0, 0)` on an infinite grid and want to reach `target`. Ghosts start at the given points; every turn you and all ghosts may move one cell in any direction or stay still. Return `true` if you can reach the target before any ghost can reach you, no matter how the ghosts move - arriving at the same moment does not count as an escape.",
  example: {
    input: "ghosts = [[1,0],[0,3]], target = [0,1]",
    output: "true",
    explanation: "You need |0 - 0| + |1 - 0| = 1 turn, and both ghosts need 2 turns, so neither can arrive first.",
  },
  tags: ["Array", "Math", "Greedy"],
  approaches: [
    {
      id: "collect-distances",
      name: "Collect the distances",
      tagline: "Work out how many turns you and each ghost need, then compare with the closest ghost.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "tx, ty = target",
        "you = |tx| + |ty|",
        "ghost_times = []",
        "for gx, gy in ghosts:",
        "    ghost_times.append(|gx − tx| + |gy − ty|)",
        "closest = min(ghost_times)",
        "return closest > you",
      ],
      code: `def can_escape(ghosts, target):
    tx, ty = target
    you = abs(tx) + abs(ty)
    ghost_times = []
    for gx, gy in ghosts:
        ghost_times.append(abs(gx - tx) + abs(gy - ty))
    closest = min(ghost_times)
    return closest > you`,
      steps: [
        {
          title: "An open grid is a race",
          body:
            "There are no walls and no obstacles, so the fewest moves between two squares is the Manhattan distance `|Δx| + |Δy|`.\n\nYou start at `(0, 0)`; the target `(0, 1)`, ghost 1 `(1, 0)` and ghost 2 `(0, 3)` are marked on the board. Everyone walks at the same speed, so arrival times decide everything.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "the board",
              rows: [
                ["g2", "·", "·", "·"],
                ["·", "·", "·", "·"],
                ["T", "·", "·", "·"],
                ["you", "g1", "·", "·"],
              ],
              states: { "0,0": "compare", "2,0": "found", "3,0": "active", "3,1": "compare" },
              caption: "columns are x = 0..3 and the top row is y = 3 (y grows upward)",
            },
          ],
        },
        {
          title: "Your turns: 0 + 1 = 1",
          body:
            "From `(0, 0)` to `(0, 1)`: the x gap is `|0 − 0| = 0`, the y gap is `|1 − 0| = 1`.\n\nAdd them: `0 + 1 = 1` turn.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "your distance", left: "|0 − 0|", op: "+", right: "|1 − 0|", result: "1" },
          ],
        },
        {
          title: "Ghost 1: 1 + 1 = 2",
          body:
            "Ghost 1 is at `(1, 0)`, so measure from there to the target: `|1 − 0| = 1` across and `|0 − 1| = 1` up.\n\n`1 + 1 = 2` turns - one more than you. The value is appended to `ghost_times`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "ghost (1, 0)", left: "|1 − 0|", op: "+", right: "|0 − 1|", result: "2", verdict: "too-big", verdictText: "2 turns > your 1" },
            { kind: "array", label: "ghost_times", values: [2], indexLabels: ["g1"] },
          ],
        },
        {
          title: "Ghost 2: 0 + 2 = 2",
          body:
            "Ghost 2 at `(0, 3)`: `|0 − 0| = 0` across and `|3 − 1| = 2` down.\n\n`0 + 2 = 2` turns as well - the list is now `[2, 2]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "ghost (0, 3)", left: "|0 − 0|", op: "+", right: "|3 − 1|", result: "2", verdict: "too-big", verdictText: "2 turns > your 1" },
            { kind: "array", label: "ghost_times", values: [2, 2], indexLabels: ["g1", "g2"], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Closest ghost: min(2, 2) = 2",
          body:
            "Take the smallest arrival time: `min(2, 2) = 2`.\n\nOnly the closest ghost matters - if it cannot catch you, the ghosts behind it certainly cannot either.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              label: "computed",
              items: [
                { name: "ghost_times", value: "[2, 2]" },
                { name: "closest", value: "2", state: "active" },
                { name: "you", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 < 2 → escape",
          body:
            "Now compare the two computed numbers: `1 < 2` is True. You stand on the target after 1 turn, the fastest ghost only after 2.\n\nReturn True - no ghost strategy can beat that.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "the decision", left: "you = 1", op: "<", right: "closest = 2", result: "True", verdict: "match", verdictText: "you arrive first" },
            { kind: "answer", label: "return", value: "true", sub: "1 turn vs 2 turns" },
          ],
        },
      ],
    },
    {
      id: "ghost-by-ghost",
      name: "Race ghost by ghost",
      tagline: "No list: compare against each ghost as you meet it and stop at the first one that can arrive in time.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "you = |target[0]| + |target[1]|",
        "for gx, gy in ghosts:",
        "    ghost = |gx − target[0]| + |gy − target[1]|",
        "    if ghost <= you: return False",
        "return True",
      ],
      code: `def can_escape(ghosts, target):
    you = abs(target[0]) + abs(target[1])
    for gx, gy in ghosts:
        ghost = abs(gx - target[0]) + abs(gy - target[1])
        if ghost <= you:
            return False
    return True`,
      steps: [
        {
          title: "Your head start: 1",
          body:
            "No list this time - keep only your own distance and test ghosts as they come.\n\n`|0 − 0| + |1 − 0| = 1` turn for you.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "you", left: "|0 − 0|", op: "+", right: "|1 − 0|", result: "1" },
            { kind: "vars", items: [{ name: "you", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Ghost 1: 1 + 1 = 2",
          body:
            "First ghost at `(1, 0)`: `|1 − 0| + |0 − 1| = 1 + 1 = 2` turns to the target.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "ghost (1, 0)", left: "|1 − 0|", op: "+", right: "|0 − 1|", result: "2" },
          ],
        },
        {
          title: "2 <= 1? No → next ghost",
          body:
            "The `if` asks whether the ghost can be there no later than you. Compute it: `2 <= 1` is False, so this ghost is harmless and the loop moves on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2", op: "<=", right: "1", result: "False", verdict: "too-big", verdictText: "ghost needs more turns than you" },
          ],
        },
        {
          title: "Ghost 2: 0 + 2 = 2",
          body:
            "Second ghost at `(0, 3)`: `|0 − 0| + |3 − 1| = 0 + 2 = 2` turns.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "ghost (0, 3)", left: "|0 − 0|", op: "+", right: "|3 − 1|", result: "2" },
          ],
        },
        {
          title: "2 <= 1? No → loop ends",
          body:
            "Again `2 <= 1` is False - no ghost is fast enough.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "A tie is not an escape",
            text: "With ghosts = [[2,0]] and target = [1,0], both you and the ghost need 1 turn: 1 <= 1 is True, so the answer is False. The ghost arrives at the same moment, and that does not count.",
          },
          visual: [
            { kind: "calc", left: "2", op: "<=", right: "1", result: "False", verdict: "too-big", verdictText: "still safe" },
          ],
        },
        {
          title: "No ghost arrived first → True",
          body:
            "The loop finishes without ever returning False, so the final `return True` runs.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "every ghost needs 2 turns, you need 1" },
          ],
        },
      ],
    },
    {
      id: "manhattan-race",
      name: "Manhattan race",
      tagline: "One expression: every ghost must be strictly farther from the target than you are.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "tx, ty = target",
        "you = |tx| + |ty|",
        "for gx, gy in ghosts:",
        "    keep only while |gx − tx| + |gy − ty| > you",
        "return True iff every ghost was kept",
      ],
      code: `def can_escape(ghosts, target):
    tx, ty = target
    you = abs(tx) + abs(ty)
    return all(abs(gx - tx) + abs(gy - ty) > you for gx, gy in ghosts)`,
      steps: [
        {
          title: "One expression, no bookkeeping",
          body:
            "`all(...)` already means “every ghost must satisfy this”, so the whole solution collapses to: your distance, and for each ghost the condition `ghost > you`.\n\nSame board: you `(0, 0)`, target `(0, 1)`, ghosts `(1, 0)` and `(0, 3)`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "the board",
              rows: [
                ["g2", "·", "·", "·"],
                ["·", "·", "·", "·"],
                ["T", "·", "·", "·"],
                ["you", "g1", "·", "·"],
              ],
              states: { "0,0": "compare", "2,0": "found", "3,0": "active", "3,1": "compare" },
              caption: "columns are x = 0..3, top row is y = 3",
            },
          ],
        },
        {
          title: "Your distance: 1",
          body:
            "`|0 − 0| + |1 − 0| = 0 + 1 = 1`. This is the only number every ghost is compared against.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "you", left: "|0 − 0|", op: "+", right: "|1 − 0|", result: "1" },
          ],
        },
        {
          title: "Ghost 1: 1 + 1 = 2",
          body:
            "The generator yields the first pair `(1, 0)`: `|1 − 0| + |0 − 1| = 1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "ghost (1, 0)", left: "|1 − 0|", op: "+", right: "|0 − 1|", result: "2" },
          ],
        },
        {
          title: "Ghost 2: 0 + 2 = 2",
          body:
            "Second pair `(0, 3)`: `|0 − 0| + |3 − 1| = 0 + 2 = 2`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "ghost (0, 3)", left: "|0 − 0|", op: "+", right: "|3 − 1|", result: "2" },
          ],
        },
        {
          title: "Both 2 > 1 → all() is True",
          body:
            "Each ghost produced True, so `all(...)` is True: every ghost needs strictly more turns than you do.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              label: "generator results",
              items: [
                { name: "g1: 2 > 1", value: "True" },
                { name: "g2: 2 > 1", value: "True" },
                { name: "all(...)", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "A tie would break it",
          body:
            "If a ghost were exactly as close as you, its comparison would fail and `all(...)` would be False.\n\nThat is why the code uses `>` and not `>=`: arriving together is not escaping.",
          pseudoLine: 4,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "The tie case",
            text: "ghosts = [[2,0]], target = [1,0]: you need 1 turn, the ghost also needs 1. 1 > 1 is False, so the answer is False.",
          },
          visual: [
            { kind: "calc", left: "1", op: ">", right: "1", result: "False", verdict: "too-small", verdictText: "ghost is as fast as you → caught" },
          ],
        },
        {
          title: "Return True",
          body:
            "`all(...)` returns True, so the function returns True - the same answer as the explicit loop, in one line.",
          pseudoLine: 5,
          codeLine: 4,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "every ghost strictly farther from the target than you" },
          ],
        },
      ],
    },
  ],
};
