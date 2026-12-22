import type { Lesson } from "../../lib/types";

/** One row of the drawn board: rank label first, then files a-h. */
const blank = (rank: number): (string | number)[] => [rank, "·", "·", "·", "·", "·", "·", "·", "·"];

/** The painted board, rank 8 on top and rank 1 at the bottom. */
const fullBoard: (string | number)[][] = [
  ["8", "W", "B", "W", "B", "W", "B", "W", "B"],
  ["7", "B", "W", "B", "W", "B", "W", "B", "W"],
  ["6", "W", "B", "W", "B", "W", "B", "W", "B"],
  ["5", "B", "W", "B", "W", "B", "W", "B", "W"],
  ["4", "W", "B", "W", "B", "W", "B", "W", "B"],
  ["3", "B", "W", "B", "W", "B", "W", "B", "W"],
  ["2", "W", "B", "W", "B", "W", "B", "W", "B"],
  ["1", "B", "W", "B", "W", "B", "W", "B", "W"],
];

export const determineColorOfAChessboardSquare: Lesson = {
  question: 1812,
  statement:
    "You are given `coordinates`, a string naming one square of a standard 8×8 chessboard (for example `\"a1\"`): a file letter `a`-`h` followed by a rank digit `1`-`8`. Return `true` if that square is white and `false` if it is black. The corner square `a1` is dark, and colours alternate between neighbouring squares.",
  example: {
    input: 'coordinates = "a1"',
    output: "false",
    explanation: "a1 is the dark corner: zero steps from a1, so the colour is black.",
  },
  tags: ["Math", "String"],
  approaches: [
    {
      id: "build-the-board",
      name: "Build the board",
      tagline: "Paint all 64 squares by alternating colours, then read yours off the board.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "board = []                          # 8 rows",
        "row_color = \"black\"                 # a1 is dark",
        "for rank in range(8):",
        "    color = row_color",
        "    row = []",
        "    for file in range(8):",
        "        row.append(color)",
        "        color = flip(color)",
        "    board.append(row)",
        "    row_color = flip(row_color)     # next rank starts opposite",
        "file = ord(coordinates[0]) - ord('a')",
        "rank = int(coordinates[1]) - 1",
        "return board[rank][file] == \"white\"",
      ],
      code: `def square_is_white(coordinates):
    board = []
    row_color = "black"            # a1 is dark
    for _ in range(8):
        row = []
        color = row_color
        for _ in range(8):
            row.append(color)
            color = "white" if color == "black" else "black"
        board.append(row)
        row_color = "white" if row_color == "black" else "black"
    file = ord(coordinates[0]) - ord('a')
    rank = int(coordinates[1]) - 1
    return board[rank][file] == "white"`,
      steps: [
        {
          title: "One anchor: a1 is dark",
          body:
            "The literal plan is to paint all 64 squares, then read off the one we need. A chessboard alternates colour in every direction, so one known square - `a1` is dark - seeds the whole painting.\n\nThe matrix is drawn like a real board: rank 8 on top, rank 1 at the bottom, files `a`-`h` from left to right. Column 0 is only the rank label, not a square.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [blank(8), blank(7), blank(6), blank(5), blank(4), blank(3), blank(2), ["1", "B", "·", "·", "·", "·", "·", "·", "·"]],
              states: { "7,1": "active" },
              caption: "a1 is the bottom-left square: row 7, column 1 in this drawing",
            },
            {
              kind: "vars",
              items: [
                { name: "coordinates", value: "a1" },
                { name: "row_color", value: "black" },
              ],
            },
          ],
        },
        {
          title: "Paint rank 1: B W B W ...",
          body:
            "The inner loop copies the current colour, writes it, then flips. Starting from black: `a1` B, `b1` W, `c1` B ... `h1` W.\n\nEight writes complete one rank, and the last colour written was white.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                blank(8),
                blank(7),
                blank(6),
                blank(5),
                blank(4),
                blank(3),
                blank(2),
                ["1", "B", "W", "B", "W", "B", "W", "B", "W"],
              ],
              states: {
                "7,1": "visited",
                "7,2": "visited",
                "7,3": "visited",
                "7,4": "visited",
                "7,5": "visited",
                "7,6": "visited",
                "7,7": "visited",
                "7,8": "active",
              },
              caption: "rank 1 is fully painted; h1 was the last write",
            },
            {
              kind: "vars",
              items: [
                { name: "rank", value: "0 (rank 1)" },
                { name: "h1", value: "white", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Flip once between ranks",
          body:
            "After a rank is appended, `row_color` flips, so rank 2 starts with white at `a2` - the square directly above the black `a1`.\n\nRank 2 then alternates W B W B ..., mirroring rank 1.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                blank(8),
                blank(7),
                blank(6),
                blank(5),
                blank(4),
                blank(3),
                ["2", "W", "B", "W", "B", "W", "B", "W", "B"],
                ["1", "B", "W", "B", "W", "B", "W", "B", "W"],
              ],
              states: { "6,1": "active" },
              caption: "a2 sits directly above a1, so it must be the opposite colour",
            },
            { kind: "vars", items: [{ name: "row_color", value: "white", state: "active" }] },
          ],
        },
        {
          title: "All 8 ranks painted",
          body:
            "The outer loop repeats eight times, each rank starting with the opposite colour of the one below it. The full board appears - 64 squares, each painted exactly once.\n\nThe board is always 8×8, so the cost is constant: O(1) time and O(1) space.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "board", rows: fullBoard, caption: "8 ranks × 8 files = 64 painted squares" },
            { kind: "vars", items: [{ name: "squares painted", value: "8 × 8 = 64" }] },
          ],
        },
        {
          title: 'Read "a1": file 0, rank 0',
          body:
            "Now decode the coordinate. `ord('a')` is 97, so the file index is `97 - 97 = 0`; the rank digit is 1 and `1 - 1 = 0`.\n\nThese are 0-based indexes: rank 0 is the bottom row (rank 1), file 0 is the left column (file a).",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "file", left: "97", op: "−", right: "97", result: "0" },
            { kind: "calc", label: "rank", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "matrix",
              label: "board",
              rows: fullBoard,
              states: { "7,1": "active" },
              caption: "code rank 0 / file 0 = the bottom-left square",
            },
          ],
        },
        {
          title: "board[0][0] = B → false",
          body:
            "`board[rank][file]` is `board[0][0]`, the bottom-left square, and it holds black. Comparing with `\"white\"` gives **false**.\n\nSo `square_is_white(\"a1\")` returns false. A white square such as `h3` would read `board[2][7]` and return true.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: fullBoard,
              states: { "7,1": "found", "5,8": "muted" },
              caption: "a1 found; h3 (row 5, column 8) is the white square from the other examples",
            },
            { kind: "answer", label: "return", value: "false", sub: "a1 is black" },
          ],
        },
      ],
    },
    {
      id: "walk-from-a1",
      name: "Walk from a1",
      tagline: "Step right then up from a1, flipping the colour on every square you enter.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "file = ord(coordinates[0]) - ord('a')   # a→0 … h→7",
        "rank = int(coordinates[1]) - 1          # 1→0 … 8→7",
        "color = \"black\"                        # a1 is dark",
        "for _ in range(file):                  # move right",
        "    color = flip(color)",
        "for _ in range(rank):                  # move up",
        "    color = flip(color)",
        "return color == \"white\"",
      ],
      code: `def square_is_white(coordinates):
    file = ord(coordinates[0]) - ord('a')
    rank = int(coordinates[1]) - 1
    color = "black"            # a1 is dark
    for _ in range(file):
        color = "white" if color == "black" else "black"
    for _ in range(rank):
        color = "white" if color == "black" else "black"
    return color == "white"`,
      steps: [
        {
          title: 'Decode "h3": 7 right, 2 up',
          body:
            "Instead of painting the board, walk only from `a1` to the target. First decode it: `ord('h') - ord('a') = 104 - 97 = 7` and `3 - 1 = 2`.\n\nSo we move 7 squares right, then 2 squares up - 9 steps in total, starting from a black a1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "file", left: "104", op: "−", right: "97", result: "7" },
            { kind: "calc", label: "rank", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "matrix",
              label: "board",
              rows: fullBoard,
              states: { "7,1": "active" },
              caption: "the walk starts at a1",
            },
            {
              kind: "vars",
              items: [
                { name: "color", value: "black" },
                { name: "steps", value: "7 + 2 = 9" },
              ],
            },
          ],
        },
        {
          title: "First step right: b1",
          body:
            "Entering a neighbouring square always flips the colour, so one step right turns black into white at `b1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: fullBoard,
              states: { "7,1": "visited", "7,2": "active" },
              caption: "1 of 7 steps to the right",
            },
            {
              kind: "vars",
              items: [
                { name: "color", value: "white", state: "active" },
                { name: "steps right", value: "1 / 7" },
              ],
            },
          ],
        },
        {
          title: "Four flips: e1 is black again",
          body:
            "Keep stepping: every square flips the colour, and an **even** number of flips changes nothing. After 4 steps we stand on `e1`, black again - just like `a1`.\n\nSo only the parity of the remaining steps can matter.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: fullBoard,
              states: { "7,1": "visited", "7,2": "visited", "7,3": "visited", "7,4": "visited", "7,5": "active" },
              caption: "a1 and e1 are both black",
            },
            {
              kind: "calc",
              label: "4 flips",
              left: "4",
              op: "%",
              right: "2",
              result: "0",
              verdictText: "even → colour unchanged",
            },
            {
              kind: "vars",
              items: [
                { name: "color", value: "black" },
                { name: "steps right", value: "4 / 7" },
              ],
            },
          ],
        },
        {
          title: "Seven flips: h1 is white",
          body:
            "Three more steps finish the rank: 7 flips in total, and 7 is odd - so the colour ends flipped from black: white at `h1`.\n\n`7 % 2 = 1` is exactly why `h1` is white.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: fullBoard,
              states: {
                "7,1": "visited",
                "7,2": "visited",
                "7,3": "visited",
                "7,4": "visited",
                "7,5": "visited",
                "7,6": "visited",
                "7,7": "visited",
                "7,8": "active",
              },
              caption: "rank 1 walked from a1 to h1",
            },
            {
              kind: "calc",
              label: "7 flips",
              left: "7",
              op: "%",
              right: "2",
              result: "1",
              verdictText: "odd → colour flipped",
            },
          ],
        },
        {
          title: "Two steps up: h3",
          body:
            "The second loop climbs the ranks. From white `h1`: `h2` is black, `h3` is white - two flips, an even number, so we end where we started: white.\n\nThe array shows the colour of each square in column h.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: fullBoard,
              states: { "5,8": "active", "6,8": "visited", "7,8": "visited" },
              caption: "column h from rank 1 to rank 3",
            },
            {
              kind: "array",
              label: "column h",
              values: ["W", "B", "W"],
              indexLabels: ["h1", "h2", "h3"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "rank", index: 2 }],
            },
          ],
        },
        {
          title: "color == 'white' → true",
          body:
            "`h3` ends white, so the function returns true. The walk touched 7 + 2 = 9 squares.\n\nFor `a1` both loops would run zero times and the colour would stay black → false.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: fullBoard,
              states: { "5,8": "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "h3 is white · a1 is black" },
          ],
        },
      ],
    },
    {
      id: "parity",
      name: "Parity of file + rank",
      tagline: "Only the number of steps matters, so just check whether it is odd.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "file = ord(coordinates[0]) - ord('a')   # 0..7",
        "rank = int(coordinates[1]) - 1          # 0..7",
        "steps = file + rank                    # distance from a1",
        "return steps % 2 == 1                  # odd → white",
      ],
      code: `def square_is_white(coordinates):
    file = ord(coordinates[0]) - ord('a')
    rank = int(coordinates[1]) - 1
    steps = file + rank
    return steps % 2 == 1`,
      steps: [
        {
          title: "Only the distance matters",
          body:
            "Walking from `a1` flips the colour once per square, so the final colour depends only on the number of steps: even → black, odd → white.\n\nAnd the number of steps is simply `file + rank`: move right `file` times, then up `rank` times. The a1-h8 diagonal is all dark because there `file == rank`, so every step count is even.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: fullBoard,
              states: {
                "7,1": "active",
                "6,2": "visited",
                "5,3": "visited",
                "4,4": "visited",
                "3,5": "visited",
                "2,6": "visited",
                "1,7": "visited",
                "0,8": "visited",
              },
              caption: "the a1-h8 diagonal: file == rank, so all of it is dark",
            },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "file + rank" },
                { name: "white?", value: "steps is odd" },
              ],
            },
          ],
        },
        {
          title: 'Decode "a1"',
          body:
            "For `a1`: `ord('a') - ord('a') = 97 - 97 = 0` and `1 - 1 = 0`. The corner is file 0, rank 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "file", left: "97", op: "−", right: "97", result: "0" },
            { kind: "calc", label: "rank", left: "1", op: "−", right: "1", result: "0" },
            { kind: "matrix", label: "board", rows: fullBoard, states: { "7,1": "active" } },
          ],
        },
        {
          title: "a1: 0 + 0 = 0",
          body: "Add the two offsets: `steps = 0 + 0 = 0`. Zero steps away from itself - of course.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "steps = file + rank", left: "0", op: "+", right: "0", result: "0" },
            { kind: "matrix", label: "board", rows: fullBoard, states: { "7,1": "compare" } },
          ],
        },
        {
          title: "Even → black → false",
          body:
            "`0 % 2 = 0`, not 1, so the expression is false - a1 is black, exactly as the problem states.\n\nThis is the canonical example: `square_is_white(\"a1\")` returns false.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "steps % 2", left: "0", op: "%", right: "2", result: "0", verdictText: "even → black" },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "0" },
                { name: "white?", value: "no", state: "muted" },
              ],
            },
            { kind: "matrix", label: "board", rows: fullBoard, states: { "7,1": "found" } },
          ],
        },
        {
          title: 'Decode "h3"',
          body:
            "Now the other canonical example: `h` gives `104 - 97 = 7`, and rank 3 gives `3 - 1 = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "file", left: "104", op: "−", right: "97", result: "7" },
            { kind: "calc", label: "rank", left: "3", op: "−", right: "1", result: "2" },
            { kind: "matrix", label: "board", rows: fullBoard, states: { "5,8": "active" } },
          ],
        },
        {
          title: "h3: 7 + 2 = 9",
          body: "Seven squares right plus two squares up is `9` steps from a1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "steps = file + rank", left: "7", op: "+", right: "2", result: "9" },
            { kind: "matrix", label: "board", rows: fullBoard, states: { "5,8": "compare" } },
          ],
        },
        {
          title: "Odd → white → true",
          body:
            "`9 % 2 = 1`, so the returned expression is true: h3 is white. One subtraction, one addition and one modulo - constant time, constant space.\n\nThe same fact can be written `(ord(coordinates[0]) + int(coordinates[1])) % 2 == 1`, since the constant 98 is even.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why the character codes work too",
            text: "file + rank = ord(c0) - 97 + int(c1) - 1 = ord(c0) + int(c1) - 98. Subtracting the even number 98 never changes parity.",
          },
          visual: [
            {
              kind: "calc",
              label: "steps % 2",
              left: "9",
              op: "%",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "odd → white",
            },
            { kind: "matrix", label: "board", rows: fullBoard, states: { "5,8": "found" } },
            { kind: "answer", label: "return", value: "true", sub: "h3 is white · a1 is black" },
          ],
        },
      ],
    },
  ],
};
