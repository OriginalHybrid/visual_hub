import type { Lesson } from "../../lib/types";

const ROOM: number[][] = [
  [1, 1, 1, 1, 1, 0, 1, 1],
  [1, 1, 1, 1, 1, 0, 1, 1],
  [1, 0, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 1, 0, 0, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 1],
];

const ALL_CLEANED: Record<string, "visited"> = {
  "0,0": "visited", "0,1": "visited", "0,2": "visited", "0,3": "visited", "0,4": "visited", "0,6": "visited", "0,7": "visited",
  "1,0": "visited", "1,1": "visited", "1,2": "visited", "1,3": "visited", "1,4": "visited", "1,6": "visited", "1,7": "visited",
  "2,0": "visited", "2,2": "visited", "2,3": "visited", "2,4": "visited", "2,5": "visited", "2,6": "visited", "2,7": "visited",
  "3,3": "visited",
  "4,0": "visited", "4,1": "visited", "4,2": "visited", "4,3": "visited", "4,4": "visited", "4,5": "visited", "4,6": "visited", "4,7": "visited",
};

export const robotRoomCleaner: Lesson = {
  question: 489,
  statement:
    "You control a robot inside a room you cannot see, modeled as an `m x n` grid where `0` is a wall and `1` is an empty cell. The robot starts on an empty cell facing up and exposes only four APIs: `move()` (one cell forward, returns `False` if blocked), `turnLeft()`, `turnRight()` and `clean()`. Write an algorithm that cleans every empty cell using only those APIs.",
  example: {
    input:
      "room = [[1,1,1,1,1,0,1,1],[1,1,1,1,1,0,1,1],[1,0,1,1,1,1,1,1],[0,0,0,1,0,0,0,0],[1,1,1,1,1,1,1,1]] · robot starts at row = 1, col = 3",
    output: "nothing is returned - the judge verifies that every free cell was cleaned",
    explanation:
      "The robot cannot read the grid: it only discovers walls by calling move() and getting False. The room above has 30 free cells.",
  },
  tags: ["Backtracking", "DFS", "Interactive", "Design"],
  approaches: [
    {
      id: "spiral-dfs",
      name: "Spiral DFS",
      tagline: "Clean the cell, then try all four directions clockwise; a 180° turn unwinds one call when a branch is exhausted.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dirs = [up, right, down, left]          # clockwise",
        "seen = set()",
        "dfs(r, c, d):                          # d = direction we face",
        "    seen.add((r, c)); robot.clean()",
        "    repeat 4 times:",
        "        nr, nc = r + dirs[d][0], c + dirs[d][1]",
        "        if (nr, nc) not in seen and robot.move():",
        "            dfs(nr, nc, d)",
        "            go_back()                  # turn 180°, move, turn 180°",
        "        robot.turnRight()",
        "        d = (d + 1) % 4",
        "dfs(1, 3, 0)                           # start cell in our picture, facing up",
      ],
      code: `def clean_room(robot):
    dirs = [(-1, 0), (0, 1), (1, 0), (0, -1)]   # up, right, down, left
    seen = set()

    def go_back():
        robot.turnRight(); robot.turnRight()
        robot.move()
        robot.turnRight(); robot.turnRight()

    def dfs(r, c, d):
        seen.add((r, c))
        robot.clean()
        for _ in range(4):
            nr, nc = r + dirs[d][0], c + dirs[d][1]
            if (nr, nc) not in seen and robot.move():
                dfs(nr, nc, d)
                go_back()
            robot.turnRight()
            d = (d + 1) % 4

    dfs(1, 3, 0)                               # start cell in our picture, facing up`,
      steps: [
        {
          title: "Clean the start cell",
          body:
            "The robot wakes up on an unknown cell, facing **up**. In this room it starts at `(1, 3)` - but it cannot know that: it has no sensor for the grid, only `move()`, two turns and `clean()`.\n\nEvery DFS call does the same two things first: remember the cell in `seen`, then clean it.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "room",
              rows: ROOM,
              states: { "1,3": "active" },
              caption: "0 = wall · 1 = free · the robot starts at (1, 3) facing up",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(1, 3, up)", args: "d = 0", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "facing", value: "up (d = 0)" },
                { name: "cleaned", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compute the cell ahead",
          body:
            "Before moving anything, compute where forward points. Facing up is the offset `(-1, 0)`: row `1 + (-1) = 0`, column `3 + 0 = 3`.\n\nThe candidate is `(0, 3)` - highlighted in amber. Nothing has moved yet.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "next row = r + dr", left: "1", op: "+", right: "(−1)", result: "0" },
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "active", "0,3": "compare" } },
            {
              kind: "vars",
              items: [
                { name: "facing", value: "up" },
                { name: "next", value: "(0, 3)" },
                { name: "in seen", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Free and new → move up",
          body:
            "`(0, 3)` is inside the room and not in `seen`, so `robot.move()` runs - and returns `True`. The robot now stands in `(0, 3)`, still facing up.\n\n`dfs(0, 3, up)` is called: a new frame is pushed on top of the old one.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "visited", "0,3": "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 3, up)", args: "d = 0", state: "active" },
                { name: "dfs(1, 3, up)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At (0,3): ahead is (−1,3)",
          body:
            "The new frame repeats the routine: compute the neighbor in the facing direction. Row `0 + (-1) = -1`.\n\nRow `-1` does not exist - the robot is on the top edge. The column is unchanged: `3 + 0 = 3`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "next row = r + dr",
              left: "0",
              op: "+",
              right: "(−1)",
              result: "−1",
              verdict: "too-small",
              verdictText: "row −1 is outside the room",
            },
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "visited", "0,3": "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 3, up)", args: "d = 0", state: "active" },
                { name: "dfs(1, 3, up)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Wall above → turn right",
          body:
            "`move()` returns `False`: the robot does not move. The loop answers with a single `turnRight()` - the robot now faces **right** and `d` becomes `1`.\n\nA failed move is still information: there is nothing above, so this cell never tries to go up again.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "visited", "0,3": "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 3, up)", args: "d = 0", state: "active" },
                { name: "dfs(1, 3, up)", args: "waiting on the call", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "facing", value: "right (d = 1)", state: "active" },
                { name: "last move", value: "blocked", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Compute the cell to the right",
          body:
            "Facing right is `(0, +1)`: row `0 + 0 = 0`, column `3 + 1 = 4`.\n\n`(0, 4)` is free and unseen - this one should work.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "next col = c + dc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "visited", "0,3": "active", "0,4": "compare" } },
          ],
        },
        {
          title: "Move right → recurse",
          body:
            "`move()` returns `True`: the robot enters `(0, 4)` facing right, and another frame is pushed. The stack is now three calls deep.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "visited", "0,3": "visited", "0,4": "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(0, 4, right)", args: "d = 1", state: "active" },
                { name: "dfs(0, 3, up)", args: "waiting on the call", state: "waiting" },
                { name: "dfs(1, 3, up)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "(0,5) is a wall → face down",
          body:
            "Facing right, the neighbor is column `4 + 1 = 5` - but `room[0][5] = 0` is a wall, so `move()` returns `False`.\n\nTurn right again: the robot faces down and `d` becomes `2`. The loop scans clockwise: up, right, down, left.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "next col = c + dc", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "matrix",
              label: "room",
              rows: ROOM,
              states: { "1,3": "visited", "0,3": "visited", "0,4": "active", "0,5": "out" },
              caption: "(0, 5) is a wall - move() returns False",
            },
            { kind: "vars", items: [{ name: "facing", value: "down (d = 2)", state: "active" }] },
          ],
        },
        {
          title: "Move down → recurse",
          body:
            "First compute: row `0 + 1 = 1`, column `4`. `(1, 4)` is free and unseen, so `move()` succeeds and `dfs(1, 4, down)` becomes the fourth frame.\n\nNotice the rhythm: compute the cell, check `seen`, only then move.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "next row = r + dr", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "matrix",
              label: "room",
              rows: ROOM,
              states: { "1,3": "visited", "0,3": "visited", "0,4": "visited", "1,4": "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1, 4, down)", args: "d = 2", state: "active" },
                { name: "dfs(0, 4, right)", args: "waiting on the call", state: "waiting" },
                { name: "dfs(0, 3, up)", args: "waiting on the call", state: "waiting" },
                { name: "dfs(1, 3, up)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "All four used → go_back to (1,3)",
          body:
            "Control returns to `(0, 3)` after the whole subtree under `(0, 4)` is finished. Facing down, the next cell `(1, 3)` is the start cell - already seen; facing left, `(0, 2)` is seen too. All four directions are used, so `dfs(0, 3)` ends.\n\nIts caller at `(1, 3)` runs `go_back()`: turn 180°, move back into `(1, 3)`, turn 180° again. The robot is exactly where the parent left it, and the parent keeps scanning.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "room",
              rows: ROOM,
              states: { "0,3": "visited", "0,4": "visited", "0,2": "visited", "1,3": "active" },
              caption: "the robot has just backed out of (0, 3) into the start cell",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(1, 3, up)", args: "d = 0 · back at the start cell", state: "active" }],
            },
          ],
        },
        {
          title: "Every free cell cleaned",
          body:
            "Back at the start, the loop turns right and checks the remaining directions: `(1, 4)`, `(2, 3)` and `(1, 2)` are all already seen. The last frame returns and the stack is empty.\n\nThe first deep branch had already covered every one of the 30 free cells - 29 moves in, 29 moves back out. Work is proportional to the number of cells: O(n) time, O(n) space for `seen` plus the call stack.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "matrix", label: "room", rows: ROOM, states: ALL_CLEANED, caption: "every free cell cleaned" },
            { kind: "answer", label: "cleaned", value: "30 / 30 cells", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "iterative-dfs",
      name: "Iterative DFS",
      tagline: "The same spiral with the call stack written out by hand: a list of (cell, entry direction, turns tried).",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen, stack = {(1, 3)}, [[1, 3, 0, 0]]   # cell, entry dir, turns tried",
        "robot.clean()",
        "while stack:",
        "    r, c, d, t = stack[-1]",
        "    if t == 4:                          # this cell is exhausted",
        "        stack.pop()",
        "        if stack: back()                # 180°, move, 1 more right",
        "        continue",
        "    stack[-1][3] += 1                   # this turn is used",
        "    nd = (d + t) % 4",
        "    nr, nc = r + dirs[nd][0], c + dirs[nd][1]",
        "    if (nr, nc) not in seen and robot.move():",
        "        seen.add((nr, nc)); robot.clean()",
        "        stack.append([nr, nc, nd, 0])",
        "    else:",
        "        robot.turnRight()",
      ],
      code: `def clean_room(robot):
    dirs = [(-1, 0), (0, 1), (1, 0), (0, -1)]   # up, right, down, left
    seen, stack = {(1, 3)}, [[1, 3, 0, 0]]      # cell, entry dir, turns tried
    robot.clean()

    def back():                                 # turn around, move, turn 1 more
        robot.turnRight(); robot.turnRight(); robot.move()
        robot.turnRight()

    while stack:
        r, c, d, t = stack[-1]
        if t == 4:                              # all four directions tried
            stack.pop()
            if stack:
                back()
            continue
        stack[-1][3] += 1
        nd = (d + t) % 4
        nr, nc = r + dirs[nd][0], c + dirs[nd][1]
        if (nr, nc) not in seen and robot.move():
            seen.add((nr, nc)); robot.clean()
            stack.append([nr, nc, nd, 0])
        else:
            robot.turnRight()`,
      steps: [
        {
          title: "The recursion becomes a list",
          body:
            "Any recursion can be unrolled into an explicit stack. Each entry stores what a frame needs: the cell `(r, c)`, the direction the robot faced when it entered, and how many directions have been tried (`t`).\n\nThe **last** item is the call that would be running in the recursive version.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(1, 3) · entry up · t = 0", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "{ (1, 3) }" },
                { name: "cleaned", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Top frame: direction d + t",
          body:
            "Read the top frame: `(1, 3)`, entry direction `0` (up), `t = 0`. The next direction to try is `nd = (0 + 0) % 4 = 0` - straight ahead.\n\nThe counter is bumped to `1` first, so this direction is never tried twice from here.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "0 (up)" },
                { name: "t", value: "0 → 1" },
                { name: "nd", value: "(0 + 0) % 4 = 0 (up)" },
              ],
            },
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(1, 3) · entry up · t = 1", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Ahead (0,3) is free → push",
          body:
            "`(0, 3)` is unseen, so `move()` runs and succeeds. The new frame `(0, 3) · entry up · t = 0` is pushed; the parent stays below with `t = 1`.\n\nThe robot did not turn before moving - it already faced up.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "visited", "0,3": "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(1, 3) · entry up · t = 1", state: "muted" },
                { value: "(0, 3) · entry up · t = 0", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "facing", value: "up" },
                { name: "cleaned", value: "2" },
              ],
            },
          ],
        },
        {
          title: "At (0,3): ahead is (−1,3)",
          body:
            "Top frame `(0, 3)`, entry up: the counter was just bumped to `t = 1`, so try direction `(0 + 0) % 4 = 0` (up). Row `0 + (-1) = -1` - outside the room.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              label: "next row = r + dr",
              left: "0",
              op: "+",
              right: "(−1)",
              result: "−1",
              verdict: "too-small",
              verdictText: "row −1 is outside the room",
            },
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "visited", "0,3": "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(1, 3) · entry up · t = 1", state: "muted" },
                { value: "(0, 3) · entry up · t = 1", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Blocked → turn right",
          body:
            "`move()` fails, so the `else` branch turns the robot right: it now faces right. The frame itself is unchanged - only the robot's body turned.",
          pseudoLine: 16,
          codeLine: 24,
          visual: [
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "visited", "0,3": "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(1, 3) · entry up · t = 1", state: "muted" },
                { value: "(0, 3) · entry up · t = 1", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "facing", value: "right", state: "active" }] },
          ],
        },
        {
          title: "Next direction: (0 + 1) % 4 = 1",
          body:
            "Back at the top of the loop with `t = 1`: `nd = (0 + 1) % 4 = 1` - right. The counter becomes `2`.\n\nThis modulo is the whole trick: after four increments the direction wraps back to the entry direction, and `t == 4` means the cell is exhausted.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "nd = (d + t) % 4", left: "(0 + 1)", op: "%", right: "4", result: "1" },
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "visited", "0,3": "active", "0,4": "compare" } },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(1, 3) · entry up · t = 1", state: "muted" },
                { value: "(0, 3) · entry up · t = 2", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Roll forward into (0,4)",
          body:
            "Compute the neighbor: column `3 + 1 = 4`. It is unseen and free, so `move()` succeeds and `(0, 4) · entry right · t = 0` is pushed.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "next col = c + dc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "matrix", label: "room", rows: ROOM, states: { "1,3": "visited", "0,3": "visited", "0,4": "active" } },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(1, 3) · entry up · t = 1", state: "muted" },
                { value: "(0, 3) · entry up · t = 2", state: "muted" },
                { value: "(0, 4) · entry right · t = 0", state: "active" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Dead end at (2,0) → pop",
          body:
            "Much later, the top frame is `(2, 0)` with `t = 4`: down and right are walls, left is outside, up is seen. It is popped.\n\nThe stack is not empty, so `back()` runs: turn around, move to `(1, 0)`, then one more right turn - the robot is back in the parent, already facing the parent's **next** direction.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "room",
              rows: ROOM,
              states: {
                "1,3": "visited", "0,3": "visited", "0,4": "visited", "1,4": "visited", "2,4": "visited",
                "2,3": "visited", "2,2": "visited", "1,2": "visited", "0,2": "visited", "0,1": "visited",
                "0,0": "visited", "2,0": "visited", "1,0": "active",
              },
            },
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "(1, 3) · entry up · t = 1", state: "muted" },
                { value: "… 10 frames …", state: "muted" },
                { value: "(1, 0) · entry down · t = 1", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "position", value: "(1, 0)" },
                { name: "facing", value: "left", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Stack empty → done",
          body:
            "Every frame eventually reaches `t == 4` and pops, each pop pulling the robot one cell back. When the last frame pops the stack is empty and the loop ends - all 30 cells cleaned, with no recursion limit to worry about.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "matrix", label: "room", rows: ROOM, states: ALL_CLEANED, caption: "every free cell cleaned" },
            { kind: "answer", label: "cleaned", value: "30 / 30 cells", sub: "O(n) time · O(n) space · iterative" },
          ],
        },
      ],
    },
  ],
};
