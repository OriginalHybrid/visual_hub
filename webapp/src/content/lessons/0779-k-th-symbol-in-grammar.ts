import type { Lesson } from "../../lib/types";

export const kthSymbolInGrammar: Lesson = {
  question: 779,
  statement:
    "We build a table of `n` rows (1-indexed). Row 1 is `0`. Every next row is built from the previous one: each `0` becomes `01` and each `1` becomes `10`. Return the k-th symbol (1-indexed) of row n.",
  example: {
    input: "n = 2, k = 2",
    output: "1",
    explanation: "Row 2 is 01, so its 2nd symbol is 1.",
  },
  tags: ["Math", "Bit Manipulation", "Recursion"],
  approaches: [
    {
      id: "build-rows",
      name: "Build every row",
      tagline: "Literally generate each row from the previous one, then read position k.",
      time: "O(2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        'row = "0"',
        "for i in 2..n:",
        "    row = expand(row)        # 0 → 01, 1 → 10",
        "return int(row[k-1])",
      ],
      code: `def kth_grammar(n, k):
    row = "0"
    for _ in range(n - 1):
        row = "".join("01" if ch == "0" else "10" for ch in row)
    return int(row[k - 1])`,
      steps: [
        {
          title: "Row 1 is a single 0",
          body:
            "We trace n = 4, k = 6 - the example n = 2 is just the first two rows. Row 1 always starts as `0`.\n\nEvery next row is twice as long: each symbol is replaced by a pair, so row 4 will hold 2³ = 8 symbols.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [["0", "", "", "", "", "", "", ""]],
              states: { "0,0": "active" },
              caption: "row 1 · 1 symbol",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "k", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Row 2: 0 becomes 01",
          body:
            "Row 1 holds one `0`, and `0` expands to `01`. Length goes from 1 to 2.\n\nThe old row is replaced - only the new row is kept.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                ["0", "", "", "", "", "", "", ""],
                ["0", "1", "", "", "", "", "", ""],
              ],
              states: { "0,0": "visited", "1,0": "active", "1,1": "active" },
              caption: "row 2 · 2 symbols",
            },
          ],
        },
        {
          title: "Row 3: 01 becomes 0110",
          body:
            "Apply the rule symbol by symbol: `0 → 01` and `1 → 10`, so `01` becomes `01` + `10` = `0110`.\n\nLength 2 → 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                ["0", "", "", "", "", "", "", ""],
                ["0", "1", "", "", "", "", "", ""],
                ["0", "1", "1", "0", "", "", "", ""],
              ],
              states: {
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "active",
                "2,1": "active",
                "2,2": "active",
                "2,3": "active",
              },
              caption: "row 3 · 4 symbols",
            },
          ],
        },
        {
          title: "Row 4: 0110 becomes 01101001",
          body:
            "Four symbols expand to eight: `01 10 10 01` = `01101001`. The table for n = 4 is complete.\n\nThat took 1 + 2 + 4 + 8 = 15 stored symbols for a row that is only asked for one position.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "table",
              rows: [
                ["0", "", "", "", "", "", "", ""],
                ["0", "1", "", "", "", "", "", ""],
                ["0", "1", "1", "0", "", "", "", ""],
                ["0", "1", "1", "0", "1", "0", "0", "1"],
              ],
              states: {
                "3,0": "active",
                "3,1": "active",
                "3,2": "active",
                "3,3": "active",
                "3,4": "active",
                "3,5": "active",
                "3,6": "active",
                "3,7": "active",
              },
              caption: "row 4 · 8 symbols",
            },
          ],
        },
        {
          title: "Read index k − 1 = 5",
          body:
            "The problem counts symbols from 1, but Python indexes from 0, so the symbol at `k = 6` lives at index `6 - 1 = 5`.\n\nCompute the index first; the next step reads it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "index = k - 1",
              left: "6",
              op: "−",
              right: "1",
              result: "5",
            },
            {
              kind: "array",
              label: "row 4",
              values: ["0", "1", "1", "0", "1", "0", "0", "1"],
              states: { 5: "active" },
              pointers: [{ name: "k-1", index: 5 }],
            },
          ],
        },
        {
          title: "row[5] = 0 → return 0",
          body:
            "The cell at index 5 holds `0`, so `int('0')` returns 0.\n\nThe row has 8 symbols but k asks for one of them - building all of them was wasted work. The next approaches go straight to the answer.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "row 4",
              values: ["0", "1", "1", "0", "1", "0", "0", "1"],
              states: { 5: "found" },
              pointers: [{ name: "k-1", index: 5 }],
            },
            { kind: "answer", label: "return", value: "0", sub: "row 4[5]" },
          ],
        },
      ],
    },
    {
      id: "recursive-parent",
      name: "Recursive parent",
      tagline: "Every symbol has one parent in the row above - walk up, flipping only on right children.",
      time: "O(n)",
      space: "O(n) call stack",
      pseudocode: [
        "kth(n, k):",
        "    if n == 1: return 0",
        "    parent = kth(n-1, (k+1) // 2)",
        "    if k is odd: return parent        # left child copies",
        "    return 1 - parent                # right child flips",
      ],
      code: `def kth_grammar(n, k):
    if n == 1:
        return 0
    parent = kth_grammar(n - 1, (k + 1) // 2)
    if k % 2 == 1:
        return parent
    return 1 - parent`,
      steps: [
        {
          title: "kth(4, 6): parent index is 3",
          body:
            "Each row is made of pairs, so the k-th symbol is the left or right half of its parent at index `(k + 1) // 2`. Compute that index first: `(6 + 1) // 2 = 3`.\n\nRow 4's 6th symbol is a child of row 3's 3rd symbol.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "(6 + 1)",
              op: "//",
              right: "2",
              result: "3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "kth", args: "n=4, k=6", state: "active" }],
            },
            {
              kind: "matrix",
              label: "table",
              rows: [
                ["0", "", "", "", "", "", "", ""],
                ["0", "1", "", "", "", "", "", ""],
                ["0", "1", "1", "0", "", "", "", ""],
                ["0", "1", "1", "0", "1", "0", "0", "1"],
              ],
              states: { "3,5": "active", "2,2": "compare" },
              caption: "child (row 4, col 6) → parent (row 3, col 3)",
            },
          ],
        },
        {
          title: "k = 6 is even → right child",
          body:
            "Parity decides the relation: `6 % 2 = 0`, so this is a right child - and right children hold the flipped parent (`0` becomes `1` and vice versa).\n\nSo the answer will be `1 - parent`, but first the parent must be found. Recurse into kth(3, 3).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "%",
              right: "2",
              result: "0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "kth", args: "n=3, k=3", state: "active" },
                { name: "kth", args: "n=4, k=6", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "relation", value: "right child → flip", state: "active" }],
            },
          ],
        },
        {
          title: "kth(3, 3): parent index is 2",
          body:
            "Same rule one row up: `(3 + 1) // 2 = 2`. Row 3's 3rd symbol is a child of row 2's 2nd symbol.\n\nCompute the index before looking at the parity.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "(3 + 1)",
              op: "//",
              right: "2",
              result: "2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "kth", args: "n=3, k=3", state: "active" },
                { name: "kth", args: "n=4, k=6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "k = 3 is odd → left child",
          body:
            "`3 % 2 = 1`, so this is a left child: it holds exactly the parent's symbol, no flip.\n\nRecurse into kth(2, 2).",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "%",
              right: "2",
              result: "1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "kth", args: "n=2, k=2", state: "active" },
                { name: "kth", args: "n=3, k=3", state: "waiting" },
                { name: "kth", args: "n=4, k=6", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "relation", value: "left child → copy", state: "active" }],
            },
          ],
        },
        {
          title: "kth(2, 2): parent index is 1",
          body:
            "`(2 + 1) // 2 = 1` - row 2's 2nd symbol comes from row 1's only symbol.\n\nOne more level and the recursion bottoms out.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "(2 + 1)",
              op: "//",
              right: "2",
              result: "1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "kth", args: "n=2, k=2", state: "active" },
                { name: "kth", args: "n=3, k=3", state: "waiting" },
                { name: "kth", args: "n=4, k=6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "k = 2 is even → flip again",
          body:
            "`2 % 2 = 0` - another right child, so this level will flip too. Recurse into kth(1, 1).",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "kth", args: "n=1, k=1", state: "active" },
                { name: "kth", args: "n=2, k=2", state: "waiting" },
                { name: "kth", args: "n=3, k=3", state: "waiting" },
                { name: "kth", args: "n=4, k=6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "kth(1, 1) → base case 0",
          body:
            "`n == 1` is the base case: row 1 is `0`, so return 0 immediately.\n\nNow the stack unwinds - each waiting frame applies its saved copy-or-flip rule to the value coming back.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "kth", args: "n=1, k=1 → 0", state: "returning" },
                { name: "kth", args: "n=2, k=2", state: "waiting" },
                { name: "kth", args: "n=3, k=3", state: "waiting" },
                { name: "kth", args: "n=4, k=6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: kth(2, 2) = 1 − 0 = 1",
          body:
            "The n = 2 frame was a flip: `1 - parent = 1 - 0 = 1`.\n\nRow 2 is `01`, and index 1 is indeed `1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "kth", args: "n=2, k=2 → 1", state: "returning" },
                { name: "kth", args: "n=3, k=3", state: "waiting" },
                { name: "kth", args: "n=4, k=6", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: kth(3, 3) copies → 1",
          body:
            "The n = 3 frame was a left child, so it returns the parent unchanged: `1`.\n\nRow 3 is `0110`, and index 2 is `1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "kth", args: "n=3, k=3 → 1", state: "returning" },
                { name: "kth", args: "n=4, k=6", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "parent", value: "1" }],
            },
          ],
        },
        {
          title: "Unwind: kth(4, 6) = 1 − 1 = 0",
          body:
            "The outermost frame flips once more: `1 - 1 = 0`.\n\nRow 4 is `01101001` and index 5 is `0` - solved in four calls without ever building a row.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "final answer",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "kth", args: "n=4, k=6 → 0", state: "returning" }],
            },
            { kind: "answer", label: "return", value: "0", sub: "O(n) calls · no row built" },
          ],
        },
      ],
    },
    {
      id: "popcount",
      name: "Count the flips (popcount)",
      tagline: "The symbol is the parity of the 1-bits in k − 1 - no recursion, no rows.",
      time: "O(log k)",
      space: "O(1)",
      pseudocode: [
        "x = k - 1                 # 0-based index",
        "return popcount(x) % 2     # each 1 bit is one flip",
      ],
      code: `def kth_grammar(n, k):
    x = k - 1
    return bin(x).count("1") % 2`,
      steps: [
        {
          title: "k = 6 → x = 5",
          body:
            "Shift to a 0-based index: `x = k - 1 = 5`. In 0-based terms the parent of x is `x // 2`, so the binary digits of x literally spell the moves from the root.\n\nn only limits how long the row is - the symbol at x is the same in every row deep enough to contain it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "6", op: "−", right: "1", result: "5" },
            {
              kind: "array",
              label: "row 4",
              values: ["0", "1", "1", "0", "1", "0", "0", "1"],
              states: { 5: "active" },
              pointers: [{ name: "x", index: 5 }],
            },
          ],
        },
        {
          title: "5 in binary is 101",
          body:
            "`5 = 4 + 1 = 101₂`. Read the bits left to right as moves from the root: `1` = right child (flip), `0` = left child (copy).\n\nThe first bit is the move out of the root.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bits of x = 5",
              values: [1, 0, 1],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "x", value: "5 = 101₂" }] },
          ],
        },
        {
          title: "Each 1 bit is a flip",
          body:
            "Walk the path: right (flip), left (copy), right (flip) - **two flips** in total. From the root `0`: `0 → 1 → 1 → 0`.\n\nOnly the number of flips matters, and each `1` bit contributes exactly one flip.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "bits of x = 5",
              values: [1, 0, 1],
              states: { 0: "compare", 1: "muted", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "flips", value: "2" },
                { name: "symbol", value: "0 → 1 → 1 → 0 = 0" },
              ],
            },
          ],
        },
        {
          title: "Count the ones: 1 + 1 = 2",
          body:
            "Count the 1-bits - here the bits at positions 2 and 0 - so `1 + 1 = 2`. `bin(5).count('1')` does exactly this count.\n\nCounting is one pass over log k bits.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              label: "popcount(101)",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "array",
              label: "bits of x = 5",
              values: [1, 0, 1],
              states: { 0: "found", 1: "out", 2: "found" },
            },
          ],
        },
        {
          title: "Even count → symbol 0",
          body:
            "`2 % 2 = 0`: an even number of flips brings the symbol back to `0`.\n\nSanity check with the example: n = 2, k = 2 → x = 1 = `1₂`, one 1-bit, `1 % 2 = 1` - matches the expected `1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → 0",
            },
            {
              kind: "answer",
              label: "return",
              value: "0",
              sub: "popcount(5) = 2 → 2 % 2 = 0",
            },
          ],
        },
      ],
    },
  ],
};
