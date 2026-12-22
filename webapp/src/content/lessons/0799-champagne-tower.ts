import type { Lesson } from "../../lib/types";

export const champagneTower: Lesson = {
  question: 799,
  statement:
    "Champagne glasses are stacked in a pyramid: row `i` holds `i + 1` glasses, and glass `(i, j)` pours into glasses `(i + 1, j)` and `(i + 1, j + 1)`. Pour `poured` glasses onto the top glass - each glass holds exactly 1 cup and spills the rest evenly into the two glasses below it. Return how full glass `(query_row, query_glass)` is, as a number between 0 and 1.",
  example: {
    input: "poured = 2, query_row = 1, query_glass = 1",
    output: "0.50000",
    explanation: "The top glass keeps 1 cup and spills the other 1, so each glass of row 1 receives 0.5.",
  },
  tags: ["Dynamic Programming", "Simulation"],
  approaches: [
    {
      id: "full-pyramid",
      name: "Full pyramid",
      tagline: "Store every glass in a triangle and let each glass spill its excess into the two below.",
      time: "O(query_row²)",
      space: "O(query_row²)",
      pseudocode: [
        "tower = zeros with query_row + 1 rows",
        "tower[0][0] = poured",
        "for r in range(query_row):",
        "    for c in range(r + 1):",
        "        excess = tower[r][c] - 1",
        "        if excess > 0:",
        "            tower[r+1][c]     += excess / 2",
        "            tower[r+1][c + 1] += excess / 2",
        "return min(tower[query_row][query_glass], 1)",
      ],
      code: `def champagne_tower(poured, query_row, query_glass):
    tower = [[0.0] * (r + 1) for r in range(query_row + 1)]
    tower[0][0] = poured
    for r in range(query_row):
        for c in range(r + 1):
            excess = tower[r][c] - 1
            if excess > 0:
                tower[r + 1][c] += excess / 2
                tower[r + 1][c + 1] += excess / 2
    return min(tower[query_row][query_glass], 1)`,
      steps: [
        {
          title: "One glass per cell",
          body:
            "The pyramid up to `query_row = 1` has 1 + 2 = 3 glasses. Allocate them as a grid - row `r` holds `r + 1` glasses - with every cell starting at 0.\n\nA cell stores the total champagne that reached that glass, not how much it holds.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "tower",
              rows: [
                [0, ""],
                [0, 0],
              ],
              states: { "0,0": "active" },
              caption: "row r holds r + 1 glasses - the empty cell is padding",
            },
            {
              kind: "vars",
              items: [
                { name: "poured", value: "2" },
                { name: "query_row", value: "1" },
                { name: "query_glass", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pour 2 onto the top glass",
          body:
            "`tower[0][0] = poured = 2`. The top glass can hold only 1 cup, so it is already over capacity - the extra will spill.\n\nNothing has spilled yet: the 2 is just the amount that arrived.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "tower",
              rows: [
                [2, ""],
                [0, 0],
              ],
              states: { "0,0": "active" },
            },
            { kind: "vars", items: [{ name: "tower[0][0]", value: "2", state: "active" }] },
          ],
        },
        {
          title: "How much is too much? 2 − 1 = 1",
          body:
            "A glass holds exactly 1 cup, so the excess is what arrived minus that capacity: `2 − 1 = 1`.\n\nThis subtraction happens first - only afterwards do we ask whether the excess is positive.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tower",
              rows: [
                [2, ""],
                [0, 0],
              ],
              states: { "0,0": "compare" },
            },
            { kind: "calc", label: "excess = tower[0][0] − 1", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "excess = 1 > 0 → split it",
          body:
            "The excess is positive, so the top glass spills. Each child gets half: `1 / 2 = 0.5`.\n\nHalf flows down-left into glass (1, 0), half down-right into glass (1, 1).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "tower",
              rows: [
                [2, ""],
                [0, 0],
              ],
              states: { "0,0": "compare" },
            },
            { kind: "calc", label: "each child receives", left: "1", op: "÷", right: "2", result: "0.5" },
          ],
        },
        {
          title: "Both children receive 0.5",
          body:
            "`tower[1][0] += 0.5` and `tower[1][1] += 0.5`. Row 1 was empty, so it now holds exactly 0.5 in each glass.\n\nThe top glass keeps its 2 in the grid - only the return line caps a glass at 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "tower",
              rows: [
                [2, ""],
                [0.5, 0.5],
              ],
              states: { "0,0": "found", "1,0": "found", "1,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "tower[1][0]", value: "0.5", state: "found" },
                { name: "tower[1][1]", value: "0.5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Row 1 is the query row",
          body:
            "`r` only ran over `range(query_row) = [0]`, so the loop ends here. No glass in row 1 holds more than 1 cup (0.5 < 1), so nothing spills further.\n\nThe queried glass is `tower[1][1] = 0.5`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "tower",
              rows: [
                [2, ""],
                [0.5, 0.5],
              ],
              states: { "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "query_glass", value: "1" },
                { name: "tower[1][1]", value: "0.5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return min(0.5, 1) = 0.5",
          body:
            "A glass cannot be more than full, so the value is capped at 1: `min(0.5, 1) = 0.5`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "0.5", sub: "glass (1, 1) is half full" }],
        },
      ],
    },
    {
      id: "row-buffer",
      name: "Row buffer",
      tagline: "Keep only the current row and build the next one beside it.",
      time: "O(query_row²)",
      space: "O(query_row)",
      pseudocode: [
        "row = [poured]",
        "for _ in range(query_row):",
        "    nxt = [0] * (len(row) + 1)",
        "    for j, glass in enumerate(row):",
        "        excess = (glass - 1) / 2",
        "        if excess > 0:",
        "            nxt[j]     += excess",
        "            nxt[j + 1] += excess",
        "    row = nxt",
        "return min(row[query_glass], 1)",
      ],
      code: `def champagne_tower(poured, query_row, query_glass):
    row = [poured]
    for _ in range(query_row):
        nxt = [0] * (len(row) + 1)
        for j, glass in enumerate(row):
            excess = (glass - 1) / 2
            if excess > 0:
                nxt[j] += excess
                nxt[j + 1] += excess
        row = nxt
    return min(row[query_glass], 1)`,
      steps: [
        {
          title: "Keep just one row",
          body:
            "Only the current row can spill into the next one, so a single list is enough. It starts as the top glass alone: `row = [poured] = [2]`.\n\nIts length grows by one per pass - row `r` has `r + 1` glasses.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "row (pass 0)",
              values: [2],
              states: { 0: "active" },
              caption: "index j is glass j",
            },
            { kind: "vars", items: [{ name: "poured", value: "2" }, { name: "query_row", value: "1" }] },
          ],
        },
        {
          title: "Allocate the next row",
          body:
            "`nxt = [0] * (len(row) + 1) = [0, 0]` - two fresh glasses waiting below.\n\nEvery glass of the current row now gets a chance to pour into them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "row", values: [2], states: { 0: "active" } },
            { kind: "array", label: "nxt", values: [0, 0] },
          ],
        },
        {
          title: "excess = (2 − 1) / 2",
          body:
            "For each glass, subtract the cup it keeps and halve the rest: `2 − 1 = 1`, then `1 / 2 = 0.5`.\n\nOnly after computing it do we test `excess > 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "row", values: [2], states: { 0: "active" } },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "÷", right: "2", result: "0.5" },
          ],
        },
        {
          title: "Spill 0.5 into both children",
          body:
            "The excess is positive, so `nxt[0] += 0.5` and `nxt[1] += 0.5`. The two lines do the same thing, one position apart: `j` and `j + 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "row", values: [2], states: { 0: "visited" } },
            { kind: "array", label: "nxt", values: [0.5, 0.5], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "row = nxt",
          body:
            "The old row is thrown away and the new one becomes current. After one pass the row is `[0.5, 0.5]` - glass 1 holds exactly 0.5.\n\n`range(query_row)` has no more passes, so the loop stops.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "row (pass 1)",
              values: [0.5, 0.5],
              states: { 1: "active" },
              pointers: [{ name: "query_glass", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "row[query_glass]", value: "0.5", state: "found" }] },
          ],
        },
        {
          title: "Return min(0.5, 1) = 0.5",
          body:
            "The query glass is `row[1] = 0.5`, and a glass is never more than full, so the answer stays 0.5.\n\nOnly two cells of memory were needed instead of the whole triangle.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "0.5", sub: "row[1] · capped at 1" }],
        },
      ],
    },
    {
      id: "in-place-row",
      name: "In-place row",
      tagline: "Update a single list from right to left so each glass reads the previous row's values before they are overwritten.",
      time: "O(query_row²)",
      space: "O(query_row)",
      pseudocode: [
        "row = [poured] + [0] * query_row",
        "for i in range(1, query_row + 1):",
        "    for j in range(i, 0, -1):",
        "        left  = max(row[j - 1] - 1, 0) / 2",
        "        right = max(row[j] - 1, 0) / 2",
        "        row[j] = left + right",
        "    row[0] = max(row[0] - 1, 0) / 2",
        "return min(row[query_glass], 1)",
      ],
      code: `def champagne_tower(poured, query_row, query_glass):
    row = [poured] + [0] * query_row
    for i in range(1, query_row + 1):
        for j in range(i, 0, -1):
            left = max(row[j - 1] - 1, 0) / 2
            right = max(row[j] - 1, 0) / 2
            row[j] = left + right
        row[0] = max(row[0] - 1, 0) / 2
    return min(row[query_glass], 1)`,
      steps: [
        {
          title: "One list, one glass per entry",
          body:
            "Use a single list whose index is the glass index: `row = [poured] + [0] * query_row = [2, 0]`.\n\nWe will overwrite it in place, row after row, without ever allocating `nxt`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "row",
              values: [2, 0],
              states: { 0: "active" },
              caption: "index j is glass j of the current row",
            },
            { kind: "vars", items: [{ name: "query_row", value: "1" }, { name: "query_glass", value: "1" }] },
          ],
        },
        {
          title: "j = 1: pour in from the left parent",
          body:
            "Glass 1 receives from glass 0 (up-left) and glass 1 (up-right) of the previous row. First the left share: `max(row[0] − 1, 0) / 2`.\n\n`2 − 1 = 1` and `1 / 2 = 0.5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "row", values: [2, 0], states: { 0: "compare", 1: "active" } },
            { kind: "calc", label: "max(row[0] − 1, 0) / 2", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "÷", right: "2", result: "0.5" },
          ],
        },
        {
          title: "j = 1: and from the right parent",
          body:
            "The right share is `max(row[1] − 1, 0) / 2`. Here `0 − 1 = −1`, which is negative, so `max` clamps it to 0 before dividing.\n\n`0 / 2 = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "row", values: [2, 0], states: { 1: "active" } },
            {
              kind: "calc",
              label: "max(row[1] − 1, 0) / 2",
              left: "0",
              op: "−",
              right: "1",
              result: "−1",
              verdict: "too-small",
              verdictText: "negative → clamped to 0",
            },
            { kind: "calc", left: "0", op: "÷", right: "2", result: "0" },
          ],
        },
        {
          title: "row[1] = 0.5 + 0 = 0.5",
          body:
            "Add the two shares and write the result over the old value of `row[1]`: `0.5 + 0 = 0.5`.\n\nThe list is now `[2, 0.5]` - glass 1 is updated while glass 0 still holds the old row's value.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "row", values: [2, 0.5], states: { 1: "found" } },
            { kind: "calc", left: "0.5", op: "+", right: "0", result: "0.5" },
          ],
        },
        {
          title: "j = 0: the edge glass",
          body:
            "Glass 0 has only one parent, so it is handled after the loop: `row[0] = max(row[0] − 1, 0) / 2`.\n\n`2 − 1 = 1`, then `1 / 2 = 0.5` - the row becomes `[0.5, 0.5]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "row", values: [0.5, 0.5], states: { 0: "found", 1: "found" } },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "÷", right: "2", result: "0.5" },
          ],
        },
        {
          title: "Why right to left?",
          body:
            "`row[j]` reads `row[j − 1]`, which still holds the value from the row above. Going right to left guarantees it has not been overwritten yet.\n\nIf we went left to right, `row[0]` would already be 0.5 when `j = 1` runs - glass 1 would get `max(0.5 − 1, 0) / 2 = 0` instead of 0.5.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "The direction is the whole trick",
            text: "One list serves as both the old row and the new row, as long as every write happens after all reads of its left neighbour.",
          },
          visual: [
            {
              kind: "array",
              label: "row after the pass",
              values: [0.5, 0.5],
              states: { 0: "muted", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "reads the old row[0]", tone: "amber" }],
            },
          ],
        },
        {
          title: "Return min(0.5, 1) = 0.5",
          body:
            "`query_glass = 1` picks `row[1] = 0.5`, and the cap at 1 changes nothing.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "0.5", sub: "O(query_row²) time · O(query_row) space" }],
        },
      ],
    },
  ],
};
