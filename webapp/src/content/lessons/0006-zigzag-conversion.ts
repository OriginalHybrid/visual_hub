import type { Lesson } from "../../lib/types";

const S = ["P", "A", "Y", "P", "A", "L", "I", "S", "H", "I", "R", "I", "N", "G"];

export const zigzagConversion: Lesson = {
  question: 6,
  statement:
    "The string `s` is written in a zigzag on `numRows` rows: characters run straight down, then diagonally up-right, then down again, until `s` is used up. Read the rows left to right, top to bottom, and return the concatenated string.",
  example: {
    input: 's = "PAYPALISHIRING", numRows = 3',
    output: '"PAHNAPLSIIGYIR"',
    explanation: 'The rows read "PAHN", "APLSIIG" and "YIR".',
  },
  tags: ["String", "Simulation"],
  approaches: [
    {
      id: "fill-grid",
      name: "Fill a grid",
      tagline: "Write the zigzag into a real 2D grid, then read the rows.",
      time: "O(n · numRows)",
      space: "O(n · numRows)",
      pseudocode: [
        "if numRows == 1: return s",
        "grid = numRows x len(s) empty cells",
        "row, col, step = 0, 0, 1",
        "for ch in s:",
        "    grid[row][col] = ch",
        "    if row == 0: step = 1",
        "    elif row == numRows - 1: step = -1",
        "    if step == -1: col += 1",
        "    row += step",
        "return rows joined left to right",
      ],
      code: `def convert(s, numRows):
    if numRows == 1:
        return s
    grid = [[""] * len(s) for _ in range(numRows)]
    row, col, step = 0, 0, 1
    for ch in s:
        grid[row][col] = ch
        if row == 0:
            step = 1
        elif row == numRows - 1:
            step = -1
        if step == -1:
            col += 1
        row += step
    return "".join("".join(r) for r in grid)`,
      steps: [
        {
          title: "Set up the grid and the walk",
          body:
            "The most literal solution builds the picture: a grid with `numRows` rows and one column per character. `row` and `col` mark the current cell, and `step` says whether the walk goes down (+1) or up (-1).\n\nWe start in the top-left corner, heading down.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["", "", "", "", "", "", ""],
                ["", "", "", "", "", "", ""],
                ["", "", "", "", "", "", ""],
              ],
              states: { "0,0": "active" },
              caption: "the code allocates len(s) = 14 columns; with numRows = 3 only 7 are ever written",
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "0" },
                { name: "col", value: "0" },
                { name: "step", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "Down the first column: P, A, Y",
          body:
            "Each character is written at `grid[row][col]`, then `row` moves by `step` while `col` stays put: `P` at (0,0), `A` at (1,0), `Y` at (2,0).\n\n`Y` lands on the last row, so the direction is about to flip.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["P", "", "", "", "", "", ""],
                ["A", "", "", "", "", "", ""],
                ["Y", "", "", "", "", "", ""],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "2" },
                { name: "col", value: "0" },
                { name: "step", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "Bottom edge: flip and go up-right",
          body:
            "`row == numRows - 1` (2 == 2), so `step` becomes -1. Once the walk moves up, every step also advances the column: `col += 1`.\n\nCompute the next cell before moving: row `2 + (-1) = 1`, column `0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["P", "", "", "", "", "", ""],
                ["A", "", "", "", "", "", ""],
                ["Y", "", "", "", "", "", ""],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "active", "1,1": "compare" },
            },
            {
              kind: "calc",
              label: "next row",
              left: "2",
              op: "+",
              right: "(-1)",
              result: "1",
              verdictText: "bottom row reached → step flips to -1",
            },
            {
              kind: "calc",
              label: "next column",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "moving up → col advances too",
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "1" },
                { name: "col", value: "1" },
                { name: "step", value: "-1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Climb to the top: P then A",
          body:
            "Moving up-right means `row` decreases while `col` increases: `P` lands at (1,1) and `A` at (0,2).\n\n`A` is on the top row, so the next check flips `step` back to +1 - the walk is ready for another down stroke.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "ch", index: 4 }],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["P", "", "A", "", "", "", ""],
                ["A", "P", "", "", "", "", ""],
                ["Y", "", "", "", "", "", ""],
              ],
              states: { "0,0": "visited", "1,0": "visited", "2,0": "visited", "1,1": "visited", "0,2": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "0" },
                { name: "col", value: "2" },
                { name: "step", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "All 14 characters placed",
          body:
            "The same two flips repeat until `s` is exhausted: down, up-right, down, up-right... The finished grid holds every character exactly once, and empty cells are just the holes of the zigzag.\n\nThe last `G` is written at (1,6).",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                ["P", "", "A", "", "H", "", "N"],
                ["A", "P", "L", "S", "I", "I", "G"],
                ["Y", "", "I", "", "R", "", ""],
              ],
              caption: "the completed zigzag",
            },
            {
              kind: "vars",
              items: [
                { name: "chars placed", value: "14" },
                { name: "row", value: "2" },
                { name: "col", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Read the rows and join",
          body:
            'Reading each row left to right and concatenating: `"PAHN" + "APLSIIG" + "YIR"` = `"PAHNAPLSIIGYIR"`.\n\nThe grid costs O(n · numRows) memory - all of it just to read the rows back.',
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "rows read top to bottom",
              entries: [
                { key: "row 0", value: "PAHN" },
                { key: "row 1", value: "APLSIIG" },
                { key: "row 2", value: "YIR" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "PAHNAPLSIIGYIR",
              sub: "O(n · numRows) time · O(n · numRows) space",
            },
          ],
        },
      ],
    },
    {
      id: "row-buckets",
      name: "Row buckets",
      tagline: "Keep one growing string per row and just walk down, then up, then down.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if numRows == 1: return s",
        'rows = [""] * numRows',
        "row, step = 0, 1",
        "for ch in s:",
        "    rows[row] += ch",
        "    if row == 0:",
        "        step = 1",
        "    elif row == numRows - 1:",
        "        step = -1",
        "    row += step",
        'return "".join(rows)',
      ],
      code: `def convert(s, numRows):
    if numRows == 1:
        return s
    rows = [""] * numRows
    row, step = 0, 1
    for ch in s:
        rows[row] += ch
        if row == 0:
            step = 1
        elif row == numRows - 1:
            step = -1
        row += step
    return "".join(rows)`,
      steps: [
        {
          title: "One bucket per row",
          body:
            "Drop the grid. Keep one growing string per row and a walking `row` index: every character is appended to `rows[row]`, and `row` moves by `step`.\n\n`step = +1` walks down, `-1` walks up. We start at the top.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "hash",
              label: "rows",
              entries: [
                { key: "row 0", value: "(empty)", state: "muted" },
                { key: "row 1", value: "(empty)", state: "muted" },
                { key: "row 2", value: "(empty)", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "0" },
                { name: "step", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "P and A slide down",
          body:
            "`P` joins row 0 and `A` joins row 1 - after each append `row += step`, still going down.\n\n`row` is now 2, so the next character sits on the bottom row.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "hash",
              label: "rows",
              entries: [
                { key: "row 0", value: "P", state: "new" },
                { key: "row 1", value: "A", state: "new" },
                { key: "row 2", value: "(empty)", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "2" },
                { name: "step", value: "+1" },
              ],
            },
          ],
        },
        {
          title: "Y hits the bottom → step flips",
          body:
            "`Y` is appended to row 2. Because `row == numRows - 1`, the direction flips: `step = -1`.\n\nApply it: `2 + (-1) = 1`, the walk climbs back to row 1.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "hash",
              label: "rows",
              entries: [
                { key: "row 0", value: "P" },
                { key: "row 1", value: "A" },
                { key: "row 2", value: "Y", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "next row",
              left: "2",
              op: "+",
              right: "(-1)",
              result: "1",
              verdictText: "bottom row → step = -1",
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "1" },
                { name: "step", value: "-1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "A reaches the top → flip down",
          body:
            "Climbing: `P` joins row 1 and `A` joins row 0, so the buckets are `PA`, `AP`, `Y`.\n\n`A` sits on the top row, so `step` becomes +1 again and `row` moves to `0 + 1 = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "ch", index: 4 }],
            },
            {
              kind: "hash",
              label: "rows",
              entries: [
                { key: "row 0", value: "PA", state: "new" },
                { key: "row 1", value: "AP", state: "new" },
                { key: "row 2", value: "Y" },
              ],
            },
            {
              kind: "calc",
              label: "next row",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "top row → step = +1",
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "1" },
                { name: "step", value: "+1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "The pattern repeats to the end",
          body:
            "From here every edge flips the direction the same way. After the final `G` the buckets hold the three rows of the zigzag - the exact same picture as the grid, with no wasted cells.\n\nEach of the 14 characters was appended exactly once.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "visited",
                9: "visited",
                10: "visited",
                11: "visited",
                12: "visited",
                13: "visited",
              },
            },
            {
              kind: "hash",
              label: "rows",
              entries: [
                { key: "row 0", value: "PAHN" },
                { key: "row 1", value: "APLSIIG" },
                { key: "row 2", value: "YIR" },
              ],
            },
          ],
        },
        {
          title: "Join the buckets",
          body:
            '`"".join(rows)` stitches the buckets in row order: `"PAHN" + "APLSIIG" + "YIR"` = `"PAHNAPLSIIGYIR"`.\n\nOne pass over `s` plus one join: O(n) time, O(n) space for the output.',
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "rows",
              entries: [
                { key: "row 0", value: "PAHN", state: "found" },
                { key: "row 1", value: "APLSIIG", state: "found" },
                { key: "row 2", value: "YIR", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "PAHNAPLSIIGYIR", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "index-math",
      name: "Index math",
      tagline: "The zigzag repeats every cycle - compute each row directly and jump through it.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "if numRows == 1: return s",
        "step = 2 * numRows - 2",
        'out = ""',
        "for i in range(numRows):",
        "    for j in range(i, len(s), step):",
        "        out += s[j]",
        "        zag = j + step - 2 * i",
        "        if 0 < i < numRows - 1 and zag < len(s):",
        "            out += s[zag]",
        "return out",
      ],
      code: `def convert(s, numRows):
    if numRows == 1:
        return s
    step = 2 * numRows - 2
    out = ""
    for i in range(numRows):
        for j in range(i, len(s), step):
            out += s[j]
            zag = j + step - 2 * i
            if 0 < i < numRows - 1 and zag < len(s):
                out += s[zag]
    return out`,
      steps: [
        {
          title: "step = 2·3 − 2 = 4",
          body:
            "Instead of walking the zigzag, take each row and jump through it. Within one row, consecutive characters are exactly `step = 2 * numRows - 2` indices apart - the length of a full down-and-up cycle.\n\nFor 3 rows: `2·3 − 2 = 4`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "step",
              left: "2 × 3",
              op: "−",
              right: "2",
              result: "4",
            },
            {
              kind: "vars",
              items: [
                { name: "numRows", value: "3" },
                { name: "step", value: "4", state: "found" },
                { name: "out", value: '""' },
              ],
            },
          ],
        },
        {
          title: "Row 0: j = 0, 4, 8, 12",
          body:
            "For `i = 0`, `j` starts at 0 and jumps by `step`: 0 → 4 → 8 → 12. Those characters are `P`, `A`, `H`, `N`, so `out` becomes `PAHN`.\n\nRow 0 is an edge row, so no diagonal partner is added - the condition `0 < i < numRows - 1` is false.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "visited", 4: "visited", 8: "visited", 12: "active" },
              pointers: [{ name: "j", index: 12 }],
              connectors: [
                { from: 0, to: 4, label: "+4", tone: "muted" },
                { from: 4, to: 8, label: "+4", tone: "muted" },
                { from: 8, to: 12, label: "+4", tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "out", value: '"PAHN"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Row 1: j = 1 → A",
          body:
            "Row 1 starts at index 1: append `s[1] = A`.\n\nBut row 1 is a middle row, so each down-stroke character also has a diagonal partner right after it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "1" },
                { name: "out", value: '"A"' },
              ],
            },
          ],
        },
        {
          title: "The partner: zag = 1 + 4 − 2 = 3",
          body:
            "While the walk is on the diagonal, row `i` also gets the character at `zag = j + step - 2*i`. Compute it first: `1 + 4 − 2 = 3`.\n\n`s[3] = P`, so append it: `out = AP`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 1: "active", 3: "compare" },
              pointers: [{ name: "j", index: 1 }],
              connectors: [{ from: 3, to: 1, label: "zag", tone: "amber" }],
            },
            { kind: "calc", label: "zag", left: "1 + 4", op: "−", right: "2", result: "3" },
            {
              kind: "vars",
              items: [{ name: "out", value: '"AP"', state: "found" }],
            },
          ],
        },
        {
          title: "Next jump: 5 → S, partner 7 → L",
          body:
            "`j` advances by `step` to 5: append `S`, and its partner is `5 + 4 − 2 = 7` → `L`.\n\nAfter this pair, `out` is `APSL`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 1: "visited", 3: "visited", 5: "active", 7: "compare" },
              pointers: [{ name: "j", index: 5 }],
              connectors: [{ from: 5, to: 7, label: "zag", tone: "amber" }],
            },
            { kind: "calc", label: "zag", left: "5 + 4", op: "−", right: "2", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "j", value: "5" },
                { name: "out", value: '"APSL"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "The last jump: j = 13, zag = 15 is out",
          body:
            "The next jump is `j = 9` → `I` with partner `I` at 11. Then `j = 13` → `G`, and its partner would be `13 + 4 − 2 = 15` - past the end, since `len(s) = 14`.\n\nThe check `zag < len(s)` rejects it, so `out` ends as `APLSIIG`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 9: "visited", 11: "visited", 13: "active" },
              pointers: [{ name: "j", index: 13 }],
            },
            {
              kind: "calc",
              label: "zag",
              left: "13 + 4",
              op: "−",
              right: "2",
              result: "15",
              verdict: "too-big",
              verdictText: "15 ≥ len(s) = 14 → skip",
            },
            {
              kind: "vars",
              items: [{ name: "out", value: '"APLSIIG"', state: "found" }],
            },
          ],
        },
        {
          title: "Last row: only vertical characters",
          body:
            "For `i = 2` the middle-row test fails (`i == numRows - 1`), so no zag partner is ever appended. The jumps 2 → 6 → 10 give `Y`, `I`, `R`.\n\n`out` is now `PAHN` + `APLSIIG` + `YIR`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 2: "visited", 6: "visited", 10: "active" },
              pointers: [{ name: "j", index: 10 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "out", value: '"PAHNAPLSIIGYIR"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return PAHNAPLSIIGYIR",
          body:
            "Each index of `s` is visited at most twice (once as a vertical character, once as a zag), and no per-row storage is needed beyond the output - O(n) time and O(1) extra space.\n\nThat beats the bucket version's O(n) memory and the grid version's O(n · numRows).",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [{ name: "out", value: '"PAHNAPLSIIGYIR"', state: "found" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "PAHNAPLSIIGYIR",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
