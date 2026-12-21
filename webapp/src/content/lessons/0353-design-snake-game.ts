import type { Lesson } from "../../lib/types";

export const designSnakeGame: Lesson = {
  question: 353,
  statement:
    "Design the classic Snake game on a `height × width` screen. The snake starts as a single cell at the top-left corner `(0, 0)` and food appears in the given order at `food[i] = [row, col]`. Implement `move(direction)` with directions `'U'`, `'D'`, `'L'`, `'R'`: move the head one cell, grow and add a point when it lands on the current food, and return the score - or `-1` as soon as the snake leaves the screen or bites its own body.",
  example: {
    input: 'width = 3, height = 2, food = [[1,2],[0,1]], moves = ["R","D","R","U","L","U"]',
    output: "[0, 0, 1, 1, 2, -1]",
    explanation: "The snake eats at (1,2) and (0,1); the final U would leave the board from (0,1), so the game ends.",
  },
  tags: ["Design", "Queue", "Hash Table", "Simulation", "Matrix"],
  approaches: [
    {
      id: "list-of-cells",
      name: "List of body cells",
      tagline: "Store the snake as a plain list and scan every cell to detect a bite.",
      time: "O(s) per move",
      space: "O(s)",
      pseudocode: [
        "body = [(0, 0)]                # tail ... head",
        "move(direction):",
        "    d = delta[direction]",
        "    next = body[-1] + d       # where the head goes",
        "    if next is outside the board:",
        "        return -1",
        "    eating = next == food[fi]",
        "    if not eating:",
        "        body.pop(0)           # tail leaves first",
        "    if next in body:          # O(s) scan",
        "        return -1",
        "    body.append(next)",
        "    if eating: score += 1, fi += 1",
        "    return score",
      ],
      code: `class SnakeGame:
    def __init__(self, width, height, food):
        self.width, self.height = width, height
        self.food, self.fi, self.score = food, 0, 0
        self.body = [(0, 0)]              # tail ... head
        self.delta = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}

    def move(self, direction):
        dr, dc = self.delta[direction]
        r, c = self.body[-1]
        nr, nc = r + dr, c + dc           # next cell
        if not (0 <= nr < self.height and 0 <= nc < self.width):
            return -1
        eating = self.fi < len(self.food) and self.food[self.fi] == [nr, nc]
        if not eating:
            self.body.pop(0)             # tail leaves first
        if (nr, nc) in self.body:         # scan every cell
            return -1
        self.body.append((nr, nc))
        if eating:
            self.score += 1
            self.fi += 1
        return self.score`,
      steps: [
        {
          title: "Start: one cell at (0, 0)",
          body:
            "The board is 2 rows × 3 columns. The snake is the single cell `(0, 0)` and the first food sits at `(1, 2)`.\n\n`body` is a plain list ordered tail → head, so `body[-1]` is always the head.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board (height 2 × width 3)",
              rows: [
                ["H", "·", "·"],
                ["·", "·", "F"],
              ],
              states: { "0,0": "active", "1,2": "found" },
              caption: "H = head · F = current food",
            },
            { kind: "list", label: "body (tail → head)", nodes: ["(0,0)"], pointers: [{ name: "head", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "score", value: "0" },
                { name: "food index", value: "0" },
                { name: "food[0]", value: "(1,2)" },
              ],
            },
          ],
        },
        {
          title: "Move R: compute the next cell",
          body:
            "Direction `R` means `(0, +1)`. The head is `(0, 0)`, so the cell the head would enter is `(0, 0) + (0, 1) = (0, 1)`.\n\nNothing has moved yet - this is only the arithmetic that the checks will use.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["H", "·", "·"],
                ["·", "·", "F"],
              ],
              states: { "0,0": "active", "1,2": "found" },
            },
            { kind: "calc", label: "next = head + delta", left: "(0,0)", op: "+", right: "(0,1)", result: "(0,1)" },
            { kind: "list", label: "body", nodes: ["(0,0)"], pointers: [{ name: "head", index: 0 }] },
          ],
        },
        {
          title: "R is safe: tail leaves, head enters",
          body:
            "`(0, 1)` is inside the board. The tail `(0, 0)` is removed **first** (`pop(0)`), then we scan the remaining body for `(0, 1)` - not found - and append it.\n\nThe tail-first order is what allows a snake to follow its own tail. It is also the expensive part: `pop(0)` shifts the list and the scan is O(s).",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "H", "·"],
                ["·", "·", "F"],
              ],
              states: { "0,1": "active", "1,2": "found" },
            },
            { kind: "list", label: "body", nodes: ["(0,1)"], pointers: [{ name: "head", index: 0 }] },
            { kind: "vars", items: [{ name: "score", value: "0" }, { name: "return", value: "0" }] },
          ],
        },
        {
          title: "Move D: next = (0,1) + (1,0)",
          body:
            "Down adds one row: `(0, 1) + (1, 0) = (1, 1)`. Inside the board, and after popping the tail the body is empty, so the scan finds nothing.\n\nThe snake is still length 1, score stays 0.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "·", "·"],
                ["·", "H", "F"],
              ],
              states: { "1,1": "active", "1,2": "found" },
            },
            { kind: "calc", label: "next = head + delta", left: "(0,1)", op: "+", right: "(1,0)", result: "(1,1)" },
            { kind: "list", label: "body", nodes: ["(1,1)"], pointers: [{ name: "head", index: 0 }] },
          ],
        },
        {
          title: "Move R: next = (1,2) - that is food!",
          body:
            "`(1, 1) + (0, 1) = (1, 2)`, which equals `food[0]`. When the head lands on food the snake **grows**: the tail is not popped, the score goes up, and `fi` advances to the next food.\n\nFirst the arithmetic, then the comparison with the food list.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "·", "·"],
                ["·", "H", "F"],
              ],
              states: { "1,1": "active", "1,2": "found" },
            },
            { kind: "calc", label: "next", left: "(1,1)", op: "+", right: "(0,1)", result: "(1,2)" },
            {
              kind: "calc",
              label: "food check",
              left: "next",
              op: "=",
              right: "food[0]",
              result: "(1,2)",
              verdict: "match",
              verdictText: "eat → keep the tail, score += 1",
            },
          ],
        },
        {
          title: "After eating: length 2, score 1",
          body:
            "The head is appended at `(1, 2)` and the old tail `(1, 1)` survives, so the body is `[(1,1), (1,2)]`.\n\nThe next food `(0, 1)` now appears on the board.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "F", "·"],
                ["·", "o", "H"],
              ],
              states: { "1,1": "visited", "1,2": "active", "0,1": "found" },
            },
            {
              kind: "list",
              label: "body (tail → head)",
              nodes: ["(1,1)", "(1,2)"],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "tail", index: 0 },
                { name: "head", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "score", value: "1", state: "found" }, { name: "food index", value: "1" }] },
          ],
        },
        {
          title: "Move U: next = (1,2) + (-1,0)",
          body:
            "`(1, 2) + (-1, 0) = (0, 2)` - inside the board. The tail `(1, 1)` is popped, the body `[(1,2)]` does not contain `(0, 2)`, so the move is legal.\n\nNo food at `(0, 2)`: score stays 1.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "F", "H"],
                ["·", "·", "o"],
              ],
              states: { "0,2": "active", "1,2": "visited", "0,1": "found" },
            },
            { kind: "calc", label: "next", left: "(1,2)", op: "+", right: "(-1,0)", result: "(0,2)" },
            { kind: "list", label: "body", nodes: ["(1,2)", "(0,2)"] },
          ],
        },
        {
          title: "Move L: next = (0,1) - food again",
          body:
            "`(0, 2) + (0, -1) = (0, 1)`, exactly `food[1]`. The snake grows to length 3 and the score becomes 2.\n\nThere is no food left, so `fi = 2 = len(food)`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "H", "o"],
                ["·", "·", "o"],
              ],
              states: { "0,1": "active", "0,2": "visited", "1,2": "visited" },
            },
            { kind: "calc", label: "next", left: "(0,2)", op: "+", right: "(0,-1)", result: "(0,1)" },
            {
              kind: "calc",
              label: "food check",
              left: "next",
              op: "=",
              right: "food[1]",
              result: "(0,1)",
              verdict: "match",
              verdictText: "eat → score = 2",
            },
          ],
        },
        {
          title: "Move U: (-1,1) is off the board → -1",
          body:
            "From `(0, 1)`, up gives `(0, 1) + (-1, 0) = (-1, 1)`. Row -1 does not exist on a height-2 board, so the bounds check fails and the game ends with `-1`.\n\nBiting the body is checked the same way - but the final answer is the same: game over.",
          pseudoLine: 5,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "The cost of the list",
            text: "Every move does pop(0) (O(s) shift) plus a scan of the body (O(s)). For a long snake that is far more than one cell of work.",
          },
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "H", "o"],
                ["·", "·", "o"],
              ],
              states: { "0,1": "active", "0,2": "visited", "1,2": "visited" },
            },
            { kind: "calc", label: "next", left: "(0,1)", op: "+", right: "(-1,0)", result: "(-1,1)", verdict: "too-big", verdictText: "row -1 is outside 0..1" },
            { kind: "answer", label: "return", value: "-1", sub: "the game is over" },
          ],
        },
      ],
    },
    {
      id: "deque-and-set",
      name: "Deque + set",
      tagline: "A deque for the body order and a set for O(1) bite checks - every move is constant time.",
      time: "O(1) per move",
      space: "O(s)",
      pseudocode: [
        "body = deque([(0, 0)])        # tail ... head",
        "occupied = {(0, 0)}          # O(1) membership",
        "move(direction):",
        "    d = delta[direction]",
        "    next = body[-1] + d",
        "    tail = body.popleft()    # tail leaves first",
        "    occupied.remove(tail)",
        "    if next is outside or next in occupied:",
        "        return -1",
        "    body.append(next), occupied.add(next)",
        "    if next == food[fi]:",
        "        score += 1, fi += 1",
        "        body.appendleft(tail)  # grew: tail stays",
        "        occupied.add(tail)",
        "    return score",
      ],
      code: `from collections import deque

class SnakeGame:
    def __init__(self, width, height, food):
        self.width, self.height = width, height
        self.food, self.fi, self.score = food, 0, 0
        self.body = deque([(0, 0)])            # tail ... head
        self.occupied = {(0, 0)}
        self.delta = {"U": (-1, 0), "D": (1, 0), "L": (0, -1), "R": (0, 1)}

    def move(self, direction):
        dr, dc = self.delta[direction]
        r, c = self.body[-1]
        nr, nc = r + dr, c + dc                 # next cell
        tail = self.body.popleft()              # tail leaves first
        self.occupied.remove(tail)
        inside = 0 <= nr < self.height and 0 <= nc < self.width
        if not inside or (nr, nc) in self.occupied:
            return -1
        self.body.append((nr, nc))
        self.occupied.add((nr, nc))
        if self.fi < len(self.food) and self.food[self.fi] == [nr, nc]:
            self.score += 1
            self.fi += 1
            self.body.appendleft(tail)          # grew: tail stays
            self.occupied.add(tail)
        return self.score`,
      steps: [
        {
          title: "Two structures: order + membership",
          body:
            "`body` is a deque so both ends are O(1): the tail is popped from the left, the head pushed on the right. `occupied` is a set with the same cells, so asking *is this cell part of the snake?* costs O(1) instead of a scan.\n\nBoard 2 × 3, snake at `(0, 0)`, first food at `(1, 2)`.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "board (height 2 × width 3)",
              rows: [
                ["H", "·", "·"],
                ["·", "·", "F"],
              ],
              states: { "0,0": "active", "1,2": "found" },
            },
            { kind: "list", label: "body", nodes: ["(0,0)"], pointers: [{ name: "head", index: 0 }] },
            { kind: "hash", label: "occupied", entries: [{ key: "(0,0)", value: "in set", state: "new" }] },
            {
              kind: "hash",
              label: "food queue",
              entries: [
                { key: "#0", value: "(1,2)", state: "active" },
                { key: "#1", value: "(0,1)" },
              ],
            },
          ],
        },
        {
          title: "Move R: next = (0, 0) + (0, 1)",
          body:
            "Compute where the head goes before touching anything: `(0, 0) + (0, 1) = (0, 1)`.\n\nThis cell is what the bounds check and the set lookup will both inspect.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["H", "·", "·"],
                ["·", "·", "F"],
              ],
              states: { "0,0": "active", "1,2": "found" },
            },
            { kind: "calc", label: "next = head + delta", left: "(0,0)", op: "+", right: "(0,1)", result: "(0,1)" },
            { kind: "hash", label: "occupied", entries: [{ key: "(0,0)", value: "in set" }] },
          ],
        },
        {
          title: "R: pop the tail, check, push the head",
          body:
            "The tail `(0, 0)` is popped and removed from the set **before** the check - so the cell the tail is leaving is free. Then `(0, 1)` is inside the board and not in `occupied`, so the head is appended.\n\nNo food yet: score 0.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "H", "·"],
                ["·", "·", "F"],
              ],
              states: { "0,1": "active", "1,2": "found" },
            },
            { kind: "list", label: "body", nodes: ["(0,1)"], pointers: [{ name: "head", index: 0 }] },
            { kind: "hash", label: "occupied", entries: [{ key: "(0,1)", value: "in set", state: "new" }] },
            { kind: "vars", items: [{ name: "score", value: "0" }, { name: "return", value: "0" }] },
          ],
        },
        {
          title: "Move D: next = (1, 1), still score 0",
          body:
            "`(0, 1) + (1, 0) = (1, 1)`. Pop `(0, 1)`, check `(1, 1)` - inside, not occupied - push it.\n\nStill length 1: the set contains exactly the head.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "·", "·"],
                ["·", "H", "F"],
              ],
              states: { "1,1": "active", "1,2": "found" },
            },
            { kind: "calc", label: "next", left: "(0,1)", op: "+", right: "(1,0)", result: "(1,1)" },
            { kind: "hash", label: "occupied", entries: [{ key: "(1,1)", value: "in set", state: "new" }] },
          ],
        },
        {
          title: "Move R: next = (1, 2)",
          body:
            "`(1, 1) + (0, 1) = (1, 2)`. Bounds and collision checks would pass, but before moving let us see what sits on that cell.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "·", "·"],
                ["·", "H", "F"],
              ],
              states: { "1,1": "active", "1,2": "found" },
            },
            { kind: "calc", label: "next", left: "(1,1)", op: "+", right: "(0,1)", result: "(1,2)" },
            { kind: "hash", label: "occupied", entries: [{ key: "(1,1)", value: "in set" }] },
          ],
        },
        {
          title: "Eat at (1,2): score 1, tail stays",
          body:
            "`(1, 2) == food[0]`, so the popped tail is pushed **back** and the head is added: the snake grows to 2. Score 1, and the next food `(0, 1)` appears.\n\nThe set now holds both cells - one O(1) insert each.",
          pseudoLine: 11,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "F", "·"],
                ["·", "o", "H"],
              ],
              states: { "1,1": "visited", "1,2": "active", "0,1": "found" },
            },
            {
              kind: "list",
              label: "body",
              nodes: ["(1,1)", "(1,2)"],
              pointers: [
                { name: "tail", index: 0 },
                { name: "head", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "occupied",
              entries: [
                { key: "(1,1)", value: "in set", state: "found" },
                { key: "(1,2)", value: "in set", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "score", value: "1", state: "found" }, { name: "food index", value: "1" }] },
          ],
        },
        {
          title: "Move U: next = (0, 2), tail (1,1) leaves",
          body:
            "`(1, 2) + (-1, 0) = (0, 2)`. The tail `(1, 1)` is popped, `(0, 2)` is free, so the head moves there.\n\nThe length stays 2: one cell leaves at the tail, one enters at the head, and the set is updated twice in O(1).",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "F", "H"],
                ["·", "·", "o"],
              ],
              states: { "0,2": "active", "1,2": "visited", "0,1": "found" },
            },
            { kind: "calc", label: "next", left: "(1,2)", op: "+", right: "(-1,0)", result: "(0,2)" },
            {
              kind: "hash",
              label: "occupied",
              entries: [
                { key: "(1,2)", value: "in set" },
                { key: "(0,2)", value: "in set", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Move L: eat at (0,1) → score 2",
          body:
            "`(0, 2) + (0, -1) = (0, 1)`, which is `food[1]`. Tail stays, head added, score 2. The food queue is now empty.",
          pseudoLine: 11,
          codeLine: 23,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "H", "o"],
                ["·", "·", "o"],
              ],
              states: { "0,1": "active", "0,2": "visited", "1,2": "visited" },
            },
            { kind: "calc", label: "next", left: "(0,2)", op: "+", right: "(0,-1)", result: "(0,1)" },
            {
              kind: "calc",
              label: "food check",
              left: "next",
              op: "=",
              right: "food[1]",
              result: "(0,1)",
              verdict: "match",
              verdictText: "eat → score = 2",
            },
          ],
        },
        {
          title: "Move U: (-1, 1) is outside → -1",
          body:
            "`(0, 1) + (-1, 0) = (-1, 1)`. Row -1 fails `0 <= nr < height`, so `move` returns `-1` and the game is over.\n\nEvery check along the way was O(1): one set lookup instead of scanning the body.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["·", "H", "o"],
                ["·", "·", "o"],
              ],
              states: { "0,1": "active", "0,2": "visited", "1,2": "visited" },
            },
            { kind: "calc", label: "next", left: "(0,1)", op: "+", right: "(-1,0)", result: "(-1,1)", verdict: "too-big", verdictText: "row -1 is outside 0..1" },
            { kind: "answer", label: "return", value: "-1", sub: "O(1) per move · O(s) space" },
          ],
        },
      ],
    },
  ],
};
