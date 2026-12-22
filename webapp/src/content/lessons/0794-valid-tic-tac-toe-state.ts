import type { Lesson } from "../../lib/types";

export const validTicTacToeState: Lesson = {
  question: 794,
  statement:
    "Given a 3×3 tic-tac-toe board as an array of three strings, return true if and only if the position can be reached during a valid game. X moves first, players alternate, and the game stops as soon as a player gets three in a row.",
  example: {
    input: 'board = ["XOX", " X ", "   "]',
    output: "false",
    explanation:
      "X has 3 marks but O has only 1 - after X plays, O must answer, so the counts can differ by 0 or 1. (The O-only board is impossible too: X moves first.)",
  },
  tags: ["Array", "Matrix"],
  approaches: [
    {
      id: "exhaustive-search",
      name: "Exhaustive game search",
      tagline: "The literal definition: play every legal game from an empty board and look for the target.",
      time: "O(9!) - constant",
      space: "O(9) recursion",
      pseudocode: [
        "lines = the 8 winning triples",
        "target = board flattened to 9 characters",
        "dfs(state, player):",
        "    if state == target: return True",
        "    if someone won or board is full: return False",
        "    for each empty cell i:",
        "        place player at i, recurse as the other player",
        "    return False",
        'start: dfs("         ", "X")',
      ],
      code: `def valid_tic_tac_toe(board):
    lines = [(0, 1, 2), (3, 4, 5), (6, 7, 8),
             (0, 3, 6), (1, 4, 7), (2, 5, 8),
             (0, 4, 8), (2, 4, 6)]
    target = "".join(board)

    def won(s):
        return any(s[a] == s[b] == s[c] != " " for a, b, c in lines)

    def dfs(s, player):
        if s == target:
            return True
        if won(s) or " " not in s:
            return False
        for i in range(9):
            if s[i] == " ":
                nxt = s[:i] + player + s[i+1:]
                if dfs(nxt, "O" if player == "X" else "X"):
                    return True
        return False

    return dfs(" " * 9, "X")`,
      steps: [
        {
          title: "Play every game from the start",
          body:
            "The most literal reading of “possible to reach”: start from an empty board with X to move and try every legal move sequence. If any sequence ever equals the target, the board is valid.\n\nThe search is a depth-first recursion - each frame is one position plus whose turn it is.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                [" ", " ", " "],
                [" ", " ", " "],
                [" ", " ", " "],
              ],
              caption: "empty board - X moves first",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: '"         ", "X"', state: "active" }] },
          ],
        },
        {
          title: "X has 9 choices, then O 8",
          body:
            "From the empty board X can play any of 9 cells; O then has 8, X has 7, and so on. All move orders number `9! = 362,880`; stopping at wins leaves 255,168 complete games.\n\nEvery node is compared with the target exactly once - that is the whole correctness argument.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", " ", " "],
                [" ", " ", " "],
                [" ", " ", " "],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "X choices", value: "9" },
                { name: "O choices", value: "8" },
                { name: "move orders", value: "9! = 362,880" },
              ],
            },
          ],
        },
        {
          title: "Stop a branch once someone wins",
          body:
            "If the position already has a line of three (or the board is full), the game would be over - the recursion returns without playing on. That enforces “no moves after the end” and prunes most of the tree.\n\nHere X owns the top row, so this branch is terminal.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "X", "X"],
                ["O", " ", " "],
                [" ", " ", " "],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "1,0": "active" },
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs", args: "position with XXX", state: "returning" }] },
          ],
        },
        {
          title: "To match, the marks must match",
          body:
            "Marks are never erased or moved, so a branch can equal the target only if it places exactly these marks: X at cells 0, 2, 4 and O at cell 1.\n\nFlattened, the target is `XOX X    `.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "target",
              rows: [
                ["X", "O", "X"],
                [" ", "X", " "],
                [" ", " ", " "],
              ],
              states: { "0,0": "found", "0,1": "active", "0,2": "found", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "target", value: "XOX X    " }] },
          ],
        },
        {
          title: "Four moves mean X = 2, O = 2",
          body:
            "The target has 4 marks, so it would be reached after move 4. Moves alternate X, O, X, O - after four moves each player has exactly 2 marks.\n\nCount the target: X = 3 and O = 1. No alternation can produce that imbalance.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "target",
              rows: [
                ["X", "O", "X"],
                [" ", "X", " "],
                [" ", " ", " "],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "X on target", value: "3", state: "found" },
                { name: "O on target", value: "1", state: "active" },
                { name: "X after 4 moves", value: "2" },
                { name: "O after 4 moves", value: "2" },
              ],
            },
          ],
        },
        {
          title: "No branch matches → false",
          body:
            "The DFS explores all 255,168 games and never lands on the target, so it returns False.\n\nCorrect - but exponential. The next approach replaces the whole search with two counts and a line check.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [{ kind: "answer", label: "return", value: "false", sub: "target unreachable: X = 3, O = 1" }],
        },
      ],
    },
    {
      id: "counts-and-wins",
      name: "Count marks + win check",
      tagline: "Two counts fix the turn, and a winner must be the player who just moved. Check both.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        'x = number of "X" marks',
        'o = number of "O" marks',
        "if o not in (x - 1, x): return False",
        "if X has a line and x - 1 != o: return False",
        "if O has a line and x != o: return False",
        "return True",
      ],
      code: `def valid_tic_tac_toe(board):
    def win(player):
        for i in range(3):
            if all(board[i][j] == player for j in range(3)):
                return True
            if all(board[j][i] == player for j in range(3)):
                return True
        return (board[1][1] == player and
                ((board[0][0] == player and board[2][2] == player) or
                 (board[0][2] == player and board[2][0] == player)))

    x = sum(row.count("X") for row in board)
    o = sum(row.count("O") for row in board)
    if o not in (x - 1, x):
        return False
    if win("X") and x - 1 != o:
        return False
    if win("O") and x != o:
        return False
    return True`,
      steps: [
        {
          title: "Count X: x = 3",
          body:
            "X moves first, so the counts already encode the turn: after X plays `x = o + 1`; after O plays `x = o`. Count row by row - `XOX` holds 2 and ` X ` adds 1.",
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "X"],
                [" ", "X", " "],
                [" ", " ", " "],
              ],
              states: { "0,0": "found", "0,2": "found", "1,1": "found" },
              caption: "cells holding X",
            },
            { kind: "vars", items: [{ name: "x", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Count O: o = 1",
          body:
            "One O sits in the middle of the top row. Compute both counts first: `x = 3`, `o = 1` - validation comes next.",
          pseudoLine: 2,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "X"],
                [" ", "X", " "],
                [" ", " ", " "],
              ],
              states: { "0,1": "active" },
              caption: "cells holding O",
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "o", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Difference 2 → invalid",
          body:
            "Legal counts are `o = x - 1 = 2` (X just moved) or `o = x = 3` (O just moved). Here `x - o = 2` - O is two marks behind, which no turn order can produce.\n\nThe same check rejects the O-only board: there `o = 1` with `x = 0`.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "o", value: "1", state: "active" },
                { name: "x - 1", value: "2" },
                { name: "x", value: "3" },
              ],
            },
            {
              kind: "calc",
              label: "marks difference",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "allowed: 0 or 1",
            },
          ],
        },
        {
          title: "Return False",
          body: "One failed check is enough - lines and diagonals are never examined.",
          pseudoLine: 3,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "false", sub: "x = 3, o = 1" }],
        },
        {
          title: "A board that passes counts",
          body:
            'Take `["XXX", "   ", "OOO"]`: `x = 3` and `o = 3`, so `o = x` is legal. The count check passes - now scan rows, columns and both diagonals for a line.',
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "X", "X"],
                [" ", " ", " "],
                ["O", "O", "O"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "o", value: "3" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0", verdict: "match", verdictText: "difference 0 - legal" },
          ],
        },
        {
          title: "X won, but x = o → False",
          body:
            "X has the top row and O has the bottom row. If X just completed a line, the game ended and O never answered - so X winning requires `x = o + 1`. Here `x - 1 = 2`, but `o = 3`.\n\nO's line satisfies its own rule (O may win only when `x = o`), but one violation rejects the board.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "X", "X"],
                [" ", " ", " "],
                ["O", "O", "O"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "0,2": "found",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "X line", value: "row 0", state: "found" },
                { name: "O line", value: "row 2", state: "active" },
                { name: "x - 1", value: "2" },
                { name: "o", value: "3" },
              ],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdict: "too-small", verdictText: "2 != o = 3" },
          ],
        },
        {
          title: "Return False",
          body: "X could not have won this board, so the position is unreachable.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "false", sub: "X and O both have lines" }],
        },
        {
          title: "Reachable board → True",
          body:
            'Finally `["XOX", "O O", "XOX"]`: `x = 4` and `o = 4`, legal. Rows XOX / O O / XOX - none. Columns X-O-X, O-_-O, X-O-X - none. Both diagonals are broken by the empty center.\n\nCounts fine, no winner: return True.',
          pseudoLine: 6,
          codeLine: 20,
          visual: [
            {
              kind: "matrix",
              label: "board",
              rows: [
                ["X", "O", "X"],
                ["O", " ", "O"],
                ["X", "O", "X"],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "4" },
                { name: "o", value: "4" },
                { name: "X line", value: "none" },
                { name: "O line", value: "none" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "no winner, counts alternate" },
          ],
        },
      ],
    },
  ],
};
