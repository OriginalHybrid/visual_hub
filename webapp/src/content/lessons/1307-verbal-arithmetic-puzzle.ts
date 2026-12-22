import type { Lesson } from "../../lib/types";

export const verbalArithmeticPuzzle: Lesson = {
  question: 1307,
  statement:
    "Each letter stands for a digit from 0 to 9, different letters must be different digits, and no number may start with 0. Given `words` and `result`, return `true` if some assignment makes `sum(words) == result`.",
  example: {
    input: 'words = ["SEND","MORE"], result = "MONEY"',
    output: "true",
    explanation: "9567 + 1085 = 10652 with S=9, E=5, N=6, D=7, M=1, O=0, R=8, Y=2.",
  },
  tags: ["Math", "String", "Backtracking"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force (all digit tuples)",
      tagline: "Give every letter a digit, spell out the numbers, compare. No pruning, no cleverness.",
      time: "O(P(10, k) · n · L)",
      space: "O(k)",
      pseudocode: [
        "letters = sorted(set of every letter)",
        "lead = first letter of every word and of result",
        "for digits in permutations(range(10), len(letters)):",
        "    val = map each letter to a digit",
        "    if a leading letter got 0: continue",
        "    left = sum of the numbers spelled by words",
        "    right = number spelled by result",
        "    if left == right: return True",
        "return False",
      ],
      code: `from itertools import permutations
def is_solvable(words, result):
    letters = sorted(set("".join(words) + result))
    lead = {w[0] for w in words} | {result[0]}
    for digits in permutations(range(10), len(letters)):
        val = dict(zip(letters, digits))
        if any(val[c] == 0 for c in lead):
            continue
        left = sum(int("".join(str(val[c]) for c in w)) for w in words)
        right = int("".join(str(val[c]) for c in result))
        if left == right:
            return True
    return False`,
      steps: [
        {
          title: "8 letters, 2 of them lead",
          body:
            "Collect every distinct letter and sort them: `D E M N O R S Y`. There are 8, so a candidate assignment is 8 digits chosen from 10 - `P(10, 8) = 1,814,400` tuples in the worst case.\n\n`S` and `M` are special: they are the first letters of numbers, so they can never be 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "letters (sorted)",
              values: ["D", "E", "M", "N", "O", "R", "S", "Y"],
              chars: true,
              states: { 2: "active", 6: "active" },
              caption: "highlighted: M and S start a number",
            },
            {
              kind: "hash",
              label: "lead",
              entries: [
                { key: "S", value: "SEND starts here", state: "active" },
                { key: "M", value: "MONEY starts here", state: "active" },
              ],
            },
          ],
        },
        {
          title: "First candidate: D=0, E=1, ...",
          body:
            "The loop hands out tuples in lexicographic order, so the very first one is `(0, 1, 2, 3, 4, 5, 6, 7)` zipped with the sorted letters: D=0, E=1, M=2, N=3, O=4, R=5, S=6, Y=7.\n\nNeither leading letter is 0, so this candidate survives the leading-zero check and gets spelled out.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "SEND",
              values: [6, 1, 3, 0],
              indexLabels: ["S", "E", "N", "D"],
            },
            {
              kind: "array",
              label: "MORE",
              values: [2, 4, 5, 1],
              indexLabels: ["M", "O", "R", "E"],
            },
            {
              kind: "array",
              label: "MONEY",
              values: [2, 4, 3, 1, 7],
              indexLabels: ["M", "O", "N", "E", "Y"],
            },
          ],
        },
        {
          title: "Add both sides: 6130 + 2451",
          body:
            "Spell the numbers: SEND = 6130 and MORE = 2451, so the left side is `6130 + 2451 = 8581`.\n\nThe right side is MONEY = 24317 - five digits, because M is not 0.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "left", left: "6130", op: "+", right: "2451", result: "8581" },
            {
              kind: "array",
              label: "MONEY",
              values: [2, 4, 3, 1, 7],
              indexLabels: ["M", "O", "N", "E", "Y"],
              caption: "right = 24317",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "8581" },
                { name: "right", value: "24317" },
              ],
            },
          ],
        },
        {
          title: "8581 ≠ 24317 → next tuple",
          body:
            "The two sides differ, so this assignment is discarded and the loop asks for the next tuple.\n\nMost of the 1.8 million candidates die this way - the brute force has no idea *why* they fail, it just keeps enumerating.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "8581" },
                { name: "right", value: "24317" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "next tuple",
              values: [0, 1, 2, 3, 4, 5, 6, 8],
              indexLabels: ["D", "E", "M", "N", "O", "R", "S", "Y"],
              caption: "Y is the first letter that can change",
            },
          ],
        },
        {
          title: "Leading zero → skipped free",
          body:
            "Sooner or later a tuple puts 0 on a leading letter - here M = 0, so MONEY would be written `04327`.\n\nNo arithmetic is done at all: the check at the top of the loop throws the candidate out instantly. That is the only pruning brute force has.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "MONEY (a bad candidate)",
              values: ["0", "4", "3", "2", "7"],
              indexLabels: ["M", "O", "N", "E", "Y"],
              states: { 0: "out" },
              caption: "M = 0 → not a valid number",
            },
            { kind: "hash", label: "lead", entries: [{ key: "M", value: "got 0 - reject", state: "muted" }] },
          ],
        },
        {
          title: "A candidate that works",
          body:
            "Eventually the tuple S=9, E=5, N=6, D=7, M=1, O=0, R=8, Y=2 comes up: `9567 + 1085 = 10652` and MONEY = 10652.\n\nBoth sides agree, so the function returns True on the spot.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "SEND",
              values: [9, 5, 6, 7],
              indexLabels: ["S", "E", "N", "D"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "MORE",
              values: [1, 0, 8, 5],
              indexLabels: ["M", "O", "R", "E"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "MONEY",
              values: [1, 0, 6, 5, 2],
              indexLabels: ["M", "O", "N", "E", "Y"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "calc",
              left: "9567",
              op: "+",
              right: "1085",
              result: "10652",
              verdict: "match",
              verdictText: "MONEY is also 10652",
            },
          ],
        },
        {
          title: "Return true",
          body:
            "One working assignment is enough, so the answer is `true`.\n\nCorrect, but expensive: checking every tuple means up to 1.8 million full additions. The next approach avoids almost all of them.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "the winning assignment",
              entries: [
                { key: "S", value: "9", state: "found" },
                { key: "E", value: "5", state: "found" },
                { key: "N", value: "6", state: "found" },
                { key: "D", value: "7", state: "found" },
                { key: "M", value: "1", state: "found" },
                { key: "O", value: "0", state: "found" },
                { key: "R", value: "8", state: "found" },
                { key: "Y", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "9567 + 1085 = 10652" },
          ],
        },
      ],
    },
    {
      id: "column-backtracking",
      name: "Column-by-column backtracking",
      tagline: "Add like a human: right to left, one column at a time, assigning letters only when a column needs them.",
      time: "exponential, but pruned by carries",
      space: "O(k)",
      pseudocode: [
        "words = reverse each word; result = reverse(result)",
        "dfs(col, row, carry):",
        "    if col == len(result): return carry == 0",
        "    if row == len(words):                # every letter of this column is set",
        "        total = carry + digits standing in this column",
        "        carry, digit = divmod(total, 10)",
        "        if result[col] assigned: return digit == it and dfs(next column)",
        "        if digit used or (digit == 0 and col is last): return False",
        "        assign result[col], dfs(next column), undo on failure",
        "    if word too short or letter assigned: return dfs(col, row + 1, carry)",
        "    for d in 0..9 (skip used, skip 0 at a word's leading column):",
        "        assign letter = d, dfs(col, row + 1, carry), undo on failure",
        "    return False",
        "return dfs(0, 0, 0)",
      ],
      code: `def is_solvable(words, result):
    words, result = [w[::-1] for w in words], result[::-1]
    val, used = {}, set()
    def dfs(col, row, carry):
        if col == len(result):
            return carry == 0
        if row == len(words):
            total = carry + sum(val[w[col]] for w in words if col < len(w))
            carry, digit = divmod(total, 10)
            r = result[col]
            if r in val:
                return digit == val[r] and dfs(col + 1, 0, carry)
            if digit in used or (digit == 0 and col == len(result) - 1):
                return False
            val[r] = digit
            used.add(digit)
            if dfs(col + 1, 0, carry):
                return True
            used.remove(digit)
            del val[r]
            return False
        w = words[row]
        if col >= len(w) or w[col] in val:
            return dfs(col, row + 1, carry)
        for d in range(10):
            if d in used or (d == 0 and col == len(w) - 1):
                continue
            val[w[col]] = d
            used.add(d)
            if dfs(col, row + 1, carry):
                return True
            used.remove(d)
            del val[w[col]]
        return False
    return dfs(0, 0, 0)`,
      steps: [
        {
          title: "Reverse everything",
          body:
            "Addition starts at the units digit, so reverse each word and the result. Now column 0 is the units column, column 1 the tens, and so on.\n\nA column is solved when every word that reaches it has a digit, and the column sum plus the carry matches the result's digit. The steps below follow the branch that eventually survives - the search really backtracks thousands of times on the way.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "columns (reversed)",
              rows: [
                ["D", "N", "E", "S", ""],
                ["E", "R", "O", "M", ""],
                ["Y", "E", "N", "O", "M"],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
              caption: "bottom row is the result; column 0 is units",
            },
            {
              kind: "vars",
              items: [
                { name: "col", value: "0" },
                { name: "row", value: "0" },
                { name: "carry", value: "0" },
              ],
            },
          ],
        },
        {
          title: "D is new → try 0",
          body:
            "Row 0 of column 0 is D, which has no digit yet, so the `for` loop offers digits 0, 1, 2, ...\n\n0 is allowed here because D is not a leading letter (it is not the last column of SEND). D = 0 is taken.",
          pseudoLine: 11,
          codeLine: 28,
          visual: [
            {
              kind: "matrix",
              label: "columns",
              rows: [
                ["D", "N", "E", "S", ""],
                ["E", "R", "O", "M", ""],
                ["Y", "E", "N", "O", "M"],
              ],
              states: { "0,0": "active", "1,0": "compare", "2,0": "compare" },
            },
            { kind: "hash", label: "val", entries: [{ key: "D", value: "0", state: "new" }] },
            { kind: "hash", label: "used", entries: [{ key: "0", value: "taken", state: "new" }] },
          ],
        },
        {
          title: "E = 1 → column is 1 → Y conflicts",
          body:
            "Row 1 is E, also new, so it gets the smallest free digit: 1. That completes the column.\n\n`total = 0 + (0 + 1) = 1`, so `carry, digit = divmod(1, 10) = (0, 1)`. The result letter Y would need to be 1 - but 1 already belongs to E, so the candidate dies and E is undone.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "columns",
              rows: [
                ["D", "N", "E", "S", ""],
                ["E", "R", "O", "M", ""],
                ["Y", "E", "N", "O", "M"],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "active" },
            },
            { kind: "calc", label: "units column", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "hash",
              label: "val",
              entries: [
                { key: "D", value: "0" },
                { key: "E", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "digit", value: "1" },
                { name: "Y", value: "needs 1 - taken", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "The branch that survives: 7 + 5",
          body:
            "Many combinations die in this column. The branch that lives on has D = 7 and E = 5, so the units column is `7 + 5 = 12`.\n\nNotice how the check is local: only this column's sum and carry matter - no whole number is ever built.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "columns",
              rows: [
                ["D", "N", "E", "S", ""],
                ["E", "R", "O", "M", ""],
                ["Y", "E", "N", "O", "M"],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "active" },
            },
            { kind: "calc", label: "total", left: "7", op: "+", right: "5", result: "12" },
            {
              kind: "hash",
              label: "val",
              entries: [
                { key: "D", value: "7" },
                { key: "E", value: "5" },
              ],
            },
          ],
        },
        {
          title: "carry 1 · Y = 2",
          body:
            "`divmod(12, 10)` gives carry 1 and digit 2. Y is new and 2 is free, so Y = 2 and the search moves to column 1 with carry 1.\n\nThe carry is the only thing column 0 passes forward.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "divmod(12, 10)",
              left: "12",
              op: "÷",
              right: "10",
              result: "1 r 2",
            },
            {
              kind: "hash",
              label: "val",
              entries: [
                { key: "D", value: "7" },
                { key: "E", value: "5" },
                { key: "Y", value: "2", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "carry", value: "1" },
                { name: "col", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Tens: 1 + 6 + 8 = 15",
          body:
            "Column 1 needs N and R: they get 6 and 8. The column total is `carry + N + R = 1 + 6 + 8 = 15`.\n\n`15 mod 10 = 5` and the result letter here is E - already 5. Match: carry 1 moves on.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "columns",
              rows: [
                ["D", "N", "E", "S", ""],
                ["E", "R", "O", "M", ""],
                ["Y", "E", "N", "O", "M"],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found", "0,1": "active", "1,1": "active" },
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "6 + 8", result: "15" },
            { kind: "calc", label: "divmod(15, 10)", left: "15", op: "÷", right: "10", result: "1 r 5" },
            {
              kind: "hash",
              label: "val",
              entries: [
                { key: "N", value: "6" },
                { key: "R", value: "8" },
                { key: "E", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Hundreds: 1 + 5 + 0 = 6",
          body:
            "Column 2 starts with E - already assigned - so that row is skipped, and O gets 0.\n\n`1 + 5 + 0 = 6`, and the result letter N is 6. Match again: carry 0.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "columns",
              rows: [
                ["D", "N", "E", "S", ""],
                ["E", "R", "O", "M", ""],
                ["Y", "E", "N", "O", "M"],
              ],
              states: { "0,2": "visited", "1,2": "active", "2,2": "active" },
            },
            { kind: "calc", label: "total", left: "1", op: "+", right: "5 + 0", result: "6", verdict: "match", verdictText: "N is 6" },
            {
              kind: "hash",
              label: "val",
              entries: [
                { key: "O", value: "0", state: "new" },
                { key: "N", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Thousands: 9 + 1 = 10",
          body:
            "Column 3 assigns S = 9 and M = 1. `0 + 9 + 1 = 10`, so digit 0 with carry 1 - and O is 0. Match.\n\nS and M are leading letters, so 0 was never offered to them.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "columns",
              rows: [
                ["D", "N", "E", "S", ""],
                ["E", "R", "O", "M", ""],
                ["Y", "E", "N", "O", "M"],
              ],
              states: { "0,3": "active", "1,3": "active", "2,3": "active" },
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "9 + 1", result: "10" },
            { kind: "calc", label: "divmod(10, 10)", left: "10", op: "÷", right: "10", result: "1 r 0", verdict: "match", verdictText: "O is 0" },
            {
              kind: "hash",
              label: "val",
              entries: [
                { key: "S", value: "9", state: "new" },
                { key: "M", value: "1", state: "new" },
                { key: "O", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Last column: carry 1 = M → True",
          body:
            "Column 4 has no word letters left, only the carry: `total = 1`. `divmod(1, 10) = (0, 1)` and M is already 1 - match, and the carry out is 0.\n\nWith `col == len(result)` and `carry == 0`, the search returns True. The whole puzzle is decided column by column.",
          pseudoLine: 3,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why this prunes so much",
            text: "A wrong digit is caught as soon as its column is complete - usually after a handful of assignments - instead of after spelling two full numbers.",
          },
          visual: [
            {
              kind: "matrix",
              label: "columns",
              rows: [
                ["D", "N", "E", "S", ""],
                ["E", "R", "O", "M", ""],
                ["Y", "E", "N", "O", "M"],
              ],
              states: { "2,4": "found", "1,3": "found", "0,3": "found" },
            },
            { kind: "calc", label: "divmod(1, 10)", left: "1", op: "÷", right: "10", result: "0 r 1", verdict: "match", verdictText: "M already equals 1" },
            {
              kind: "hash",
              label: "val",
              entries: [
                { key: "S", value: "9", state: "found" },
                { key: "E", value: "5", state: "found" },
                { key: "N", value: "6", state: "found" },
                { key: "D", value: "7", state: "found" },
                { key: "M", value: "1", state: "found" },
                { key: "O", value: "0", state: "found" },
                { key: "R", value: "8", state: "found" },
                { key: "Y", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "9567 + 1085 = 10652" },
          ],
        },
      ],
    },
  ],
};
