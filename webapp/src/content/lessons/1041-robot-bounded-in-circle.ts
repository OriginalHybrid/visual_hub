import type { Lesson } from "../../lib/types";

export const robotBoundedInCircle: Lesson = {
  question: 1041,
  statement:
    "A robot starts at `(0, 0)` facing north and repeats `instructions` forever: `G` walks 1 unit forward, `L` turns 90° left, `R` turns 90° right. Return `true` if the robot is bounded - it stays inside some circle of finite radius - and `false` if it wanders off to infinity.",
  example: {
    input: 'instructions = "GGLLGG"',
    output: "true",
    explanation:
      "One run ends back at (0, 0), now facing south - so every later run retraces the same loop and the robot can never escape.",
  },
  tags: ["Math", "String", "Simulation"],
  approaches: [
    {
      id: "four-runs",
      name: "Simulate four runs",
      tagline: "Run the string four times. After four runs the heading is north again, so a bounded robot must be exactly at the origin.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "start at (0, 0) facing north, d = 0",
        "repeat 4 times:",
        "    for each instruction:",
        "        G: step one unit in direction d",
        "        L: d = (d - 1) % 4",
        "        R: d = (d + 1) % 4",
        "return x == 0 and y == 0",
      ],
      code: `def is_robot_bounded(instructions):
    dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]   # N, E, S, W
    x = y = d = 0
    for _ in range(4):
        for ch in instructions:
            if ch == 'G':
                x += dirs[d][0]
                y += dirs[d][1]
            elif ch == 'L':
                d = (d - 1) % 4
            else:
                d = (d + 1) % 4
    return x == 0 and y == 0`,
      steps: [
        {
          title: "Four runs are enough",
          body:
            "Each full run rotates the heading by a multiple of 90°, so after 4 runs the robot faces north again.\n\nIf it is bounded it must be back at `(0, 0)` by then - and if it is not, its heading never changed and it marches off in one direction forever. So 4 runs decide it: just simulate.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "instructions", chars: true, values: ["G", "G", "L", "L", "G", "G"] },
            {
              kind: "hash",
              label: "directions",
              entries: [
                { key: "N", value: "(0, 1)", state: "active" },
                { key: "E", value: "(1, 0)" },
                { key: "S", value: "(0, -1)" },
                { key: "W", value: "(-1, 0)" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "1" },
                { name: "x", value: "0" },
                { name: "y", value: "0" },
                { name: "facing", value: "N" },
              ],
            },
          ],
        },
        {
          title: "Run 1: (0, 0) facing S",
          body:
            "G, G walk north to `(0, 2)`. L, L turn north → west → south. G, G walk back down to `(0, 0)`, now facing south.\n\nNet move: `(0, 2) + (0, -2) = (0, 0)`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "instructions",
              chars: true,
              values: ["G", "G", "L", "L", "G", "G"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "hash", label: "end of each run", entries: [{ key: "run 1", value: "(0, 0) · facing S", state: "new" }] },
            { kind: "calc", label: "net move", left: "(0, 2)", op: "+", right: "(0, -2)", result: "(0, 0)" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0" },
                { name: "facing", value: "S", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Run 2: (0, 0) facing N",
          body:
            "From `(0, 0)` facing south: G, G go down to `(0, -2)`, L, L turn south → east → north, G, G come back up. End: `(0, 0)` facing north.\n\nThe robot left run 2 exactly where it started run 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "instructions",
              chars: true,
              values: ["G", "G", "L", "L", "G", "G"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "hash",
              label: "end of each run",
              entries: [
                { key: "run 1", value: "(0, 0) · facing S" },
                { key: "run 2", value: "(0, 0) · facing N", state: "new" },
              ],
            },
            { kind: "calc", label: "net move", left: "(0, -2)", op: "+", right: "(0, 2)", result: "(0, 0)" },
          ],
        },
        {
          title: "Run 3: repeats run 1",
          body:
            "Run 2 ended in the same state run 1 started from, so run 3 is identical to run 1: `(0, 0)` facing south.\n\nOnce a state repeats, every later run repeats too.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "end of each run",
              entries: [
                { key: "run 1", value: "(0, 0) · facing S" },
                { key: "run 2", value: "(0, 0) · facing N" },
                { key: "run 3", value: "(0, 0) · facing S", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "run", value: "3" }, { name: "facing", value: "S", state: "active" }] },
          ],
        },
        {
          title: "Run 4: repeats run 2",
          body:
            "Run 4 mirrors run 2 once more: `(0, 0)` facing north. Four runs are done and the position never left the origin.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "end of each run",
              entries: [
                { key: "run 1", value: "(0, 0) · facing S" },
                { key: "run 2", value: "(0, 0) · facing N" },
                { key: "run 3", value: "(0, 0) · facing S" },
                { key: "run 4", value: "(0, 0) · facing N", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "run", value: "4" }, { name: "x", value: "0" }, { name: "y", value: "0" }] },
          ],
        },
        {
          title: "At the origin → true",
          body:
            "After 4 runs the robot sits at `(0, 0)`, so it retraces the same loop forever - bounded.\n\nContrast `\"GG\"`: after 4 runs it is at `(0, 8)` facing north, and every further run pushes it 2 more units up. The check fails and the robot is indeed unbounded.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "(x, y)",
              op: "==",
              right: "(0, 0)",
              result: "true",
              verdict: "match",
              verdictText: "never leaves the circle of radius 2",
            },
            { kind: "answer", label: "return", value: "true", sub: "bounded: it loops" },
          ],
        },
      ],
    },
    {
      id: "one-pass-direction",
      name: "One pass + direction check",
      tagline: "One run is enough: if the robot ends at the origin, or facing anywhere but north, it is trapped.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "x, y, d = 0, 0, 0   # d: 0=N, 1=E, 2=S, 3=W",
        "for each ch in instructions:",
        "    G: move one step in direction d",
        "    L: d = (d - 1) % 4",
        "    R: d = (d + 1) % 4",
        "if (x, y) == (0, 0): return True",
        "return d != 0",
      ],
      code: `def is_robot_bounded(instructions):
    dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]   # N, E, S, W
    x = y = d = 0
    for ch in instructions:
        if ch == 'G':
            x += dirs[d][0]
            y += dirs[d][1]
        elif ch == 'L':
            d = (d - 1) % 4
        else:
            d = (d + 1) % 4
    return (x, y) == (0, 0) or d != 0`,
      steps: [
        {
          title: "Walk once, remember the heading",
          body:
            "Same walk, but keep `(x, y)` and the heading index `d` (0 = N, 1 = E, 2 = S, 3 = W). The direction table says which vector a `G` adds.\n\nOne run is all we will simulate - the heading at the end will tell us everything.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "instructions",
              chars: true,
              values: ["G", "G", "L", "L", "G", "G"],
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "hash",
              label: "directions",
              entries: [
                { key: "N", value: "(0, 1)", state: "active" },
                { key: "E", value: "(1, 0)" },
                { key: "S", value: "(0, -1)" },
                { key: "W", value: "(-1, 0)" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0" },
                { name: "d", value: "0" },
                { name: "facing", value: "N" },
              ],
            },
          ],
        },
        {
          title: "G: (0, 0) + (0, 1)",
          body:
            "Facing north, so the step vector is `(0, 1)`: add it to the position.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "instructions",
              chars: true,
              values: ["G", "G", "L", "L", "G", "G"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "hash", label: "directions", entries: [{ key: "N", value: "(0, 1)", state: "active" }] },
            { kind: "calc", label: "position", left: "(0, 0)", op: "+", right: "(0, 1)", result: "(0, 1)" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "G: (0, 1) + (0, 1)",
          body: "Still facing north, so the same vector is added again: `(0, 1) + (0, 1) = (0, 2)`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "instructions",
              chars: true,
              values: ["G", "G", "L", "L", "G", "G"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "calc", label: "position", left: "(0, 1)", op: "+", right: "(0, 1)", result: "(0, 2)" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "L: N → W",
          body:
            "`L` turns 90° counterclockwise, so north becomes west: `d = (0 - 1) % 4 = 3`. No movement - only the heading changes.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "instructions",
              chars: true,
              values: ["G", "G", "L", "L", "G", "G"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "hash",
              label: "directions",
              entries: [
                { key: "N", value: "(0, 1)" },
                { key: "E", value: "(1, 0)" },
                { key: "S", value: "(0, -1)" },
                { key: "W", value: "(-1, 0)", state: "active" },
              ],
            },
            { kind: "calc", label: "turn left", left: "d", op: "=", right: "(0 − 1) % 4", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "d", value: "3", state: "new" },
                { name: "facing", value: "W", state: "new" },
              ],
            },
          ],
        },
        {
          title: "L: W → S",
          body: "Another left: west becomes south, `d = (3 - 1) % 4 = 2`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "instructions",
              chars: true,
              values: ["G", "G", "L", "L", "G", "G"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "ch", index: 3 }],
            },
            {
              kind: "hash",
              label: "directions",
              entries: [
                { key: "N", value: "(0, 1)" },
                { key: "E", value: "(1, 0)" },
                { key: "S", value: "(0, -1)", state: "active" },
                { key: "W", value: "(-1, 0)" },
              ],
            },
            { kind: "calc", label: "turn left", left: "d", op: "=", right: "(3 − 1) % 4", result: "2" },
            { kind: "vars", items: [{ name: "facing", value: "S", state: "new" }] },
          ],
        },
        {
          title: "G: (0, 2) + (0, −1)",
          body:
            "Facing south, the step vector is `(0, -1)`: `(0, 2) + (0, -1) = (0, 1)`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "instructions",
              chars: true,
              values: ["G", "G", "L", "L", "G", "G"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "ch", index: 4 }],
            },
            {
              kind: "hash",
              label: "directions",
              entries: [{ key: "S", value: "(0, -1)", state: "active" }],
            },
            { kind: "calc", label: "position", left: "(0, 2)", op: "+", right: "(0, −1)", result: "(0, 1)" },
            { kind: "vars", items: [{ name: "y", value: "1", state: "new" }] },
          ],
        },
        {
          title: "G: (0, 1) + (0, −1)",
          body: "One more step south returns to the start: `(0, 1) + (0, -1) = (0, 0)`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "instructions",
              chars: true,
              values: ["G", "G", "L", "L", "G", "G"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "ch", index: 5 }],
            },
            { kind: "calc", label: "position", left: "(0, 1)", op: "+", right: "(0, −1)", result: "(0, 0)" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Origin → return true",
          body:
            "`(x, y) == (0, 0)` is true, so the function returns immediately - the heading check is not even reached.\n\nHere `d = 2` anyway, so the second test would also have said true.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "(x, y)",
              op: "==",
              right: "(0, 0)",
              result: "true",
              verdict: "match",
              verdictText: "return True",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0" },
                { name: "d", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Why facing south also traps it",
          body:
            "If the position is not the origin but the heading changed, the next run's displacement is the previous one rotated by 90°. Four rotated copies of any vector cancel: `v + R(v) + R²(v) + R³(v) = (0, 0)`.\n\nExample `\"GL\"`: the four runs displace `(0, 1)`, `(-1, 0)`, `(0, -1)`, `(1, 0)` - total `(0, 0)`. If the heading stayed north instead, the robot would add the same displacement every run and escape.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "four runs of \"GL\"",
              entries: [
                { key: "run 1", value: "(0, 1) · facing W" },
                { key: "run 2", value: "(-1, 0) · facing S" },
                { key: "run 3", value: "(0, -1) · facing E" },
                { key: "run 4", value: "(1, 0) · facing N" },
              ],
            },
            { kind: "vars", items: [{ name: "sum", value: "(0, 0)", state: "found" }] },
          ],
        },
        {
          title: "Return true",
          body: "For `\"GGLLGG\"` the robot is bounded: one run brings it home, and the loop repeats forever.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
