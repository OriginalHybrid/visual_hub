import type { Lesson } from "../../lib/types";

export const robotReturnToOrigin: Lesson = {
  question: 657,
  statement:
    "There is a robot starting at the origin `(0, 0)` on a 2D plane. Given a string `moves` where each character is `'U'` (up), `'D'` (down), `'L'` (left) or `'R'` (right), return `true` if the robot ends up back at the origin after performing all the moves, and `false` otherwise.",
  example: {
    input: 'moves = "UD"',
    output: "true",
    explanation:
      "'U' moves the robot to (0, 1) and 'D' brings it back to (0, 0). For \"LL\" it would end at (-2, 0), which is false.",
  },
  tags: ["String", "Simulation", "Counting"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate the walk",
      tagline: "Track the coordinates and apply every move literally, one at a time.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "x, y = 0, 0",
        "for move in moves:",
        "    if move == 'U':",
        "        y += 1",
        "    elif move == 'D':",
        "        y -= 1",
        "    elif move == 'L':",
        "        x -= 1",
        "    else:",
        "        x += 1",
        "return x == 0 and y == 0",
      ],
      code: `def judge_circle(moves):
    x, y = 0, 0
    for move in moves:
        if move == 'U':
            y += 1
        elif move == 'D':
            y -= 1
        elif move == 'L':
            x -= 1
        else:  # 'R'
            x += 1
    return x == 0 and y == 0`,
      steps: [
        {
          title: "Start at the origin",
          body:
            "The robot begins at `(0, 0)`. Two separate counters describe where it is: `x` for left/right and `y` for up/down.\n\nEvery character of `moves` is processed once, in order, so we follow the string from left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "moves",
              chars: true,
              values: ["U", "D"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 'U' matches the first branch",
          body:
            "The current character is `'U'`. It is not `'D'` or `'L'`, but it matches the very first test, so only the vertical coordinate will change.\n\n`x` stays untouched - an up move cannot change the horizontal position.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "moves",
              chars: true,
              values: ["U", "D"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "move", value: "'U'", state: "active" },
                { name: "x", value: "0" },
                { name: "y", value: "0" },
              ],
            },
          ],
        },
        {
          title: "y = 0 + 1 = 1",
          body:
            "Apply the move: `y = 0 + 1 = 1`. The robot now stands at `(0, 1)`.\n\nThat is not the origin, but the string is not finished either - so the walk continues.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "moves",
              chars: true,
              values: ["U", "D"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "y += 1", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 'D' matches the second branch",
          body:
            "Next character: `'D'`. The first test (`'U'`) fails and the second one succeeds, so this is a vertical move again.\n\nThe current height is `y = 1` - one step above the origin.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "moves",
              chars: true,
              values: ["U", "D"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "move", value: "'D'", state: "active" },
                { name: "x", value: "0" },
                { name: "y", value: "1" },
              ],
            },
          ],
        },
        {
          title: "y = 1 − 1 = 0",
          body:
            "Apply it: `y = 1 - 1 = 0`. The robot is back at `(0, 0)`.\n\nThe string is exhausted, so the loop ends here with `x = 0` and `y = 0`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "moves",
              chars: true,
              values: ["U", "D"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "calc", label: "y -= 1", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Check both coordinates → True",
          body:
            "The final test uses the values we just computed: `x == 0` is True and `y == 0` is True.\n\nBoth must hold, and they do - the robot returned to the origin, so `return True`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "moves",
              chars: true,
              values: ["U", "D"],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "calc",
              label: "x check",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "x is 0",
            },
            {
              kind: "calc",
              label: "y check",
              left: "0",
              op: "==",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "y is 0",
            },
            { kind: "answer", label: "return", value: "True", sub: "the robot is back at (0, 0)" },
          ],
        },
      ],
    },
    {
      id: "count-moves",
      name: "Count the moves",
      tagline: "The robot returns exactly when ups equal downs and lefts equal rights - so just tally them.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = Counter(moves)",
        "lefts, rights = count['L'], count['R']",
        "ups, downs = count['U'], count['D']",
        "return lefts == rights and ups == downs",
      ],
      code: `from collections import Counter
def judge_circle(moves):
    count = Counter(moves)
    lefts, rights = count['L'], count['R']
    ups, downs = count['U'], count['D']
    return lefts == rights and ups == downs`,
      steps: [
        {
          title: "Tally the moves",
          body:
            "A `'U'` and a `'D'` cancel each other out, and an `'L'` and an `'R'` cancel each other out - the order never matters. So the robot returns exactly when the counts pair up.\n\n`Counter(\"UD\")` builds the whole tally in one pass.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "moves",
              chars: true,
              values: ["U", "D"],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "U", value: "1", state: "new" },
                { key: "D", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Look up L and R",
          body:
            "`count['L']` and `count['R']`: neither character appears in `\"UD\"`, so the Counter returns the default 0 for both.\n\nStore them: `lefts = 0`, `rights = 0`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "U", value: "1" },
                { key: "D", value: "1" },
                { key: "L", value: "0", state: "new" },
                { key: "R", value: "0", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "lefts", value: "0" },
                { name: "rights", value: "0" },
              ],
            },
          ],
        },
        {
          title: "0 == 0 → horizontal balance",
          body:
            "Compare the two horizontal counts: `0 == 0` is True. Every left move was undone by a right move - here there simply were none.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "U", value: "1" },
                { key: "D", value: "1" },
                { key: "L", value: "0", state: "found" },
                { key: "R", value: "0", state: "found" },
              ],
            },
            { kind: "calc", left: "0", op: "==", right: "0", result: "True", verdict: "match", verdictText: "lefts == rights" },
          ],
        },
        {
          title: "Look up U and D",
          body: "Now the vertical pair: `count['U'] = 1` and `count['D'] = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "U", value: "1", state: "found" },
                { key: "D", value: "1", state: "found" },
                { key: "L", value: "0" },
                { key: "R", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ups", value: "1" },
                { name: "downs", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 == 1 → vertical balance",
          body:
            "`1 == 1` is True as well - the single up move is cancelled by the single down move.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "U", value: "1", state: "found" },
                { key: "D", value: "1", state: "found" },
                { key: "L", value: "0" },
                { key: "R", value: "0" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "ups == downs" },
          ],
        },
        {
          title: "Both checks pass → True",
          body:
            "`True and True` is `True`, so the robot returned to the origin.\n\nShort-circuit note: for `\"LL\"` the first check `2 == 0` is already False, so the function returns False without even looking at U/D.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lefts == rights", value: "True", state: "found" },
                { name: "ups == downs", value: "True", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "balanced horizontally and vertically" },
          ],
        },
      ],
    },
  ],
};
