import type { Lesson } from "../../lib/types";

export const walkingRobotSimulation: Lesson = {
  question: 874,
  statement:
    "A robot starts at `(0, 0)` facing north on an infinite grid. It runs `commands` in order: a positive number moves it forward that many unit steps, `-1` turns it right 90°, and `-2` turns it left 90°. If the next cell is in `obstacles`, the robot stops that command early. Return the maximum squared distance `x*x + y*y` from the origin it ever reaches.",
  example: {
    input: "commands = [4, -1, 3], obstacles = []",
    output: "25",
    explanation: "Walk 4 north to (0, 4), turn right to face east, walk 3 to (3, 4): 3² + 4² = 25.",
  },
  tags: ["Array", "Hash Table", "Simulation"],
  approaches: [
    {
      id: "literal-walk",
      name: "Literal walk",
      tagline: "Track a compass string, branch on the command, and scan the obstacle list at every unit step.",
      time: "O(c · k)",
      space: "O(1)",
      pseudocode: [
        "x, y = 0, 0",
        'facing = "N"',
        "best = 0",
        "for cmd in commands:",
        "    if cmd == -2: facing = turn_left(facing)",
        "    elif cmd == -1: facing = turn_right(facing)",
        "    else:",
        "        repeat cmd times:",
        "            nx, ny = x + dx, y + dy",
        "            if [nx, ny] in obstacles: break",
        "            x, y = nx, ny",
        "            best = max(best, x*x + y*y)",
        "return best",
      ],
      code: `def robot_sim(commands, obstacles):
    step = {"N": (0, 1), "E": (1, 0), "S": (0, -1), "W": (-1, 0)}
    left = {"N": "W", "W": "S", "S": "E", "E": "N"}
    right = {"N": "E", "E": "S", "S": "W", "W": "N"}
    x = y = 0
    facing, best = "N", 0
    for cmd in commands:
        if cmd == -2:
            facing = left[facing]
        elif cmd == -1:
            facing = right[facing]
        else:
            for _ in range(cmd):
                dx, dy = step[facing]
                nx, ny = x + dx, y + dy
                if [nx, ny] in obstacles:
                    break
                x, y = nx, ny
                best = max(best, x * x + y * y)
    return best`,
      steps: [
        {
          title: "Start at the origin",
          body:
            "The robot begins at `(0, 0)` facing north, with `best = 0`. Commands are handled left to right: `4` walks, `-1` turns right, `3` walks.\n\nNothing has moved yet, so the furthest squared distance is still 0.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "commands",
              values: [4, -1, 3],
              states: { 0: "active" },
              pointers: [{ name: "cmd", index: 0 }],
            },
            {
              kind: "vars",
              label: "robot",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0" },
                { name: "facing", value: "N" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "cmd = 4: step north",
          body:
            "A positive command moves **one unit at a time**. Facing north, the candidate cell is `(x + dx, y + dy) = (0 + 0, 0 + 1) = (0, 1)`.\n\nBefore moving, that cell is checked against the obstacle list - it is empty, so the step is allowed. The new distance is `0² + 1² = 1`, so `best` becomes 1.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "commands",
              values: [4, -1, 3],
              states: { 0: "active" },
              pointers: [{ name: "cmd", index: 0 }],
            },
            { kind: "hash", label: "obstacles", entries: [], emptyHint: "empty list → (0, 1) is free" },
            { kind: "calc", label: "distance from origin", left: "0²", op: "+", right: "1²", result: "1" },
            {
              kind: "vars",
              label: "robot",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "1" },
                { name: "best", value: "max(0, 1) = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Command 4 done: (0, 4)",
          body:
            "The next three north steps reach `(0, 2)`, `(0, 3)` and `(0, 4)`, with distances 4, 9 and 16. Each is larger than the last, so `best` climbs to 16.\n\nAll four candidate cells passed the obstacle check - with no obstacles nothing can block the walk.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "commands",
              values: [4, -1, 3],
              states: { 0: "visited" },
            },
            { kind: "calc", label: "distance from origin", left: "0²", op: "+", right: "4²", result: "16" },
            {
              kind: "vars",
              label: "robot",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "4" },
                { name: "best", value: "16", state: "found" },
              ],
            },
          ],
        },
        {
          title: "cmd = -1: turn right",
          body:
            "A negative command only rotates. Facing north, a right turn gives east, so `facing` becomes `E` and the step vector becomes `(1, 0)`.\n\nPosition and `best` are untouched - no distance is computed on a turn.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "commands",
              values: [4, -1, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cmd", index: 1 }],
            },
            {
              kind: "vars",
              label: "robot",
              items: [
                { name: "facing", value: "N → E", state: "new" },
                { name: "x", value: "0" },
                { name: "y", value: "4" },
                { name: "best", value: "16" },
              ],
            },
          ],
        },
        {
          title: "cmd = 3: step east",
          body:
            "Facing east, the candidate is `(0 + 1, 4 + 0) = (1, 4)`. The obstacle list is still empty, so the robot moves.\n\nThe distance is `1² + 4² = 1 + 16 = 17`, beating 16.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "commands",
              values: [4, -1, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "cmd", index: 2 }],
            },
            { kind: "hash", label: "obstacles", entries: [], emptyHint: "empty list → (1, 4) is free" },
            { kind: "calc", label: "distance from origin", left: "1²", op: "+", right: "4²", result: "17" },
            {
              kind: "vars",
              label: "robot",
              items: [
                { name: "x", value: "1" },
                { name: "y", value: "4" },
                { name: "best", value: "max(16, 17) = 17", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Command 3 done: (3, 4)",
          body:
            "Two more east steps: `(2, 4)` gives `2² + 4² = 20`, then `(3, 4)` gives `3² + 4² = 25`, so `best` ends at 25.\n\nIf `(2, 4)` were an obstacle, the scan would find it and `break` - the robot would stay at `(1, 4)` with `best = 17`.",
          pseudoLine: 12,
          codeLine: 19,
          note: {
            kind: "warn",
            title: "The hidden cost",
            text: "The obstacle check scans the whole list at every unit step. With many obstacles and long commands this becomes steps × obstacles work.",
          },
          visual: [
            { kind: "calc", label: "distance from origin", left: "3²", op: "+", right: "4²", result: "25" },
            {
              kind: "vars",
              label: "robot",
              items: [
                { name: "x", value: "3" },
                { name: "y", value: "4" },
                { name: "best", value: "25", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 25",
          body:
            "No commands remain, so the loop ends and `best` is returned. The answer is the **squared** distance - LeetCode asks for `x*x + y*y`, not the square root.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "commands",
              values: [4, -1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "answer", label: "return", value: "25", sub: "3² + 4² at (3, 4)" },
          ],
        },
      ],
    },
    {
      id: "direction-vectors-set",
      name: "Direction vectors + obstacle set",
      tagline: "Index a table of four unit vectors for turns, and turn the obstacle list into a set for O(1) checks.",
      time: "O(c + k)",
      space: "O(k)",
      pseudocode: [
        "dirs = [(0,1), (1,0), (0,-1), (-1,0)]    # N, E, S, W",
        "blocked = set(map(tuple, obstacles))",
        "x = y = d = best = 0",
        "for cmd in commands:",
        "    if cmd == -2: d = (d - 1) % 4",
        "    elif cmd == -1: d = (d + 1) % 4",
        "    else:",
        "        dx, dy = dirs[d]",
        "        repeat cmd times:",
        "            nx, ny = x + dx, y + dy",
        "            if (nx, ny) in blocked: break",
        "            x, y = nx, ny",
        "            best = max(best, x*x + y*y)",
        "return best",
      ],
      code: `def robot_sim(commands, obstacles):
    dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]   # N, E, S, W
    blocked = set(map(tuple, obstacles))
    x = y = d = best = 0
    for cmd in commands:
        if cmd == -2:
            d = (d - 1) % 4
        elif cmd == -1:
            d = (d + 1) % 4
        else:
            dx, dy = dirs[d]
            for _ in range(cmd):
                nx, ny = x + dx, y + dy
                if (nx, ny) in blocked:
                    break
                x, y = nx, ny
                best = max(best, x * x + y * y)
    return best`,
      steps: [
        {
          title: "Four vectors in a table",
          body:
            "Replace the compass string with a list of four vectors in clockwise order: north, east, south, west. Turning becomes index arithmetic - right is `+1`, left is `-1`.\n\nSo a turn is one small integer update instead of a branch for each compass letter.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dirs",
              values: ["(0,1)", "(1,0)", "(0,-1)", "(-1,0)"],
              indexLabels: ["N", "E", "S", "W"],
              caption: "index → unit vector, clockwise",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "0" },
                { name: "d", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Obstacles as a set",
          body:
            "The obstacle list is converted to a set of tuples once, before the walk. Every later check `(nx, ny) in blocked` is then O(1) average.\n\nThis is the whole improvement over the literal version, where each check scanned the list.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "blocked", entries: [], emptyHint: "set() - no obstacles in this example" },
            {
              kind: "vars",
              items: [
                { name: "list lookup", value: "O(k)", state: "muted" },
                { name: "set lookup", value: "O(1)", state: "found" },
              ],
            },
          ],
        },
        {
          title: "cmd = 4: read dirs[0]",
          body:
            "`d = 0`, so `dx, dy = dirs[0] = (0, 1)`. The vector is read once per command, before the inner loop.\n\nEvery unit step of this command adds exactly `(0, 1)`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dirs",
              values: ["(0,1)", "(1,0)", "(0,-1)", "(-1,0)"],
              indexLabels: ["N", "E", "S", "W"],
              states: { 0: "active" },
              pointers: [{ name: "d", index: 0 }],
            },
            {
              kind: "array",
              label: "commands",
              values: [4, -1, 3],
              states: { 0: "active" },
              pointers: [{ name: "cmd", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "dx", value: "0" },
                { name: "dy", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Candidate cell: (0, 1)",
          body:
            "Each unit step computes `(nx, ny) = (x + dx, y + dy) = (0 + 0, 0 + 1) = (0, 1)` first.\n\nOnly then does the code ask the set: is `(0, 1)` blocked? The set is empty, so no - the step is allowed.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              label: "candidate",
              items: [
                { name: "x + dx", value: "0 + 0 = 0" },
                { name: "y + dy", value: "0 + 1 = 1" },
              ],
            },
            { kind: "hash", label: "blocked", entries: [], emptyHint: "(0, 1) not in set → free" },
          ],
        },
        {
          title: "Move and score: 0² + 1² = 1",
          body:
            "The lookup missed, so `x, y = (0, 1)` and `best = max(0, 1) = 1`.\n\nThree more identical units finish the command at `(0, 4)`: distances 4, 9 and 16 keep raising `best`, which ends at 16.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "distance from origin", left: "0²", op: "+", right: "1²", result: "1" },
            {
              kind: "vars",
              label: "robot",
              items: [
                { name: "x", value: "0" },
                { name: "y", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "cmd = -1: d = (0 + 1) % 4 = 1",
          body:
            "A right turn is just `+1` on the index, wrapped with modulo: `(0 + 1) % 4 = 1`. Now `dirs[1] = (1, 0)` - east.\n\nThe modulo keeps `d` inside 0..3 forever, so one line covers all four directions.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "new direction index", left: "0 + 1", op: "%", right: "4", result: "1" },
            {
              kind: "array",
              label: "dirs",
              values: ["(0,1)", "(1,0)", "(0,-1)", "(-1,0)"],
              indexLabels: ["N", "E", "S", "W"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "d", index: 1 }],
            },
          ],
        },
        {
          title: "East: three steps to (3, 4)",
          body:
            "From `(0, 4)` the candidates are `(1, 4)`, `(2, 4)` and `(3, 4)`; each passes the set lookup because the set is empty. Distances: `1² + 4² = 17`, `2² + 4² = 20`, `3² + 4² = 25`.\n\n`best` ends at 25.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "distance from origin", left: "3²", op: "+", right: "4²", result: "25" },
            {
              kind: "array",
              label: "commands",
              values: [4, -1, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "vars",
              label: "robot",
              items: [
                { name: "x", value: "3" },
                { name: "y", value: "4" },
                { name: "best", value: "25", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 25",
          body:
            "The loop ends and the answer is `best = 25`.\n\nBecause the set lookup is O(1), the whole walk costs `O(c + k)` - commands plus obstacles - instead of `O(c · k)`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "25", sub: "O(c + k) time · O(k) space" }],
        },
      ],
    },
  ],
};
