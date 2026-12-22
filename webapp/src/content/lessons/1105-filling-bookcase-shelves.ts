import type { Lesson } from "../../lib/types";

export const fillingBookcaseShelves: Lesson = {
  question: 1105,
  statement:
    "You are given `books`, where `books[i] = [thickness, height]` describes book i in order, and a shelf width `shelfWidth`. Put the books on shelves in order: each shelf holds a run of consecutive books whose total thickness is at most `shelfWidth`, and a shelf's height is its tallest book. Return the minimum possible total height of the bookcase.",
  example: {
    input: "books = [[1,1],[2,3],[2,3],[1,1],[1,1],[1,1],[1,2]], shelfWidth = 4",
    output: "6",
    explanation: "Shelves [book 0] (height 1), [books 1-2] (height 3) and [books 3-6] (height 2): 1 + 3 + 2 = 6.",
  },
  tags: ["Array", "Dynamic Programming"],
  approaches: [
    {
      id: "try-every-shelf",
      name: "Try every shelf",
      tagline: "Recursively decide where each shelf ends and keep the cheapest total.",
      time: "O(2^n)",
      space: "O(n)",
      pseudocode: [
        "def solve(i):                   # cheapest height for books i..n-1",
        "    if i == n: return 0         # no books left",
        "    best = infinity",
        "    width = height = 0",
        "    for j from i to n-1:        # last book on this shelf",
        "        width += books[j].thickness",
        "        if width > shelf_width: break",
        "        height = max(height, books[j].height)",
        "        best = min(best, height + solve(j + 1))",
        "    return best",
        "return solve(0)",
      ],
      code: `def min_height_shelves(books, shelf_width):
    n = len(books)
    def solve(i):
        if i == n:
            return 0
        best, width, height = float("inf"), 0, 0
        for j in range(i, n):
            width += books[j][0]
            if width > shelf_width:
                break
            height = max(height, books[j][1])
            best = min(best, height + solve(j + 1))
        return best
    return solve(0)`,
      steps: [
        {
          title: "solve(0): pack books 0..6",
          body:
            "The most literal solution: `solve(i)` returns the cheapest height for the suffix of books starting at `i`. It opens a shelf and tries every possible last book `j` of that shelf.\n\nFor the example there are 7 books, so the first call is `solve(0)`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "books",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              caption: "each row is one book: [thickness, height]",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve", args: "i=0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "n", value: "7" }, { name: "shelf_width", value: "4" }] },
          ],
        },
        {
          title: "Shelf [0]: width 1, height 1",
          body:
            "The first shelf could end at book 0. Its width is `1` and its height is `max(0, 1) = 1`, so the total would be `1 + solve(1)`.\n\nThat call is pushed on the stack while `solve(0)` waits for its answer.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "books",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "candidate shelf: just book 0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "i=1", state: "active" },
                { name: "solve", args: "i=0", state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "width", value: "1" },
                { name: "height", value: "1" },
                { name: "candidate", value: "1 + solve(1)" },
              ],
            },
          ],
        },
        {
          title: "Extend: [0,1] → width 3, height 3",
          body:
            "Let the shelf also take book 1: `width = 1 + 2 = 3`, still at most 4, and the shelf height becomes `max(1, 3) = 3`.\n\nThe candidate is `3 + solve(2)`, so now `solve(2)` is pushed as well.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "books",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "candidate shelf: books 0-1",
            },
            { kind: "calc", label: "shelf width", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "i=2", state: "active" },
                { name: "solve", args: "i=1", state: "waiting" },
                { name: "solve", args: "i=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "height", value: "3" }, { name: "candidate", value: "3 + solve(2)" }] },
          ],
        },
        {
          title: "Book 2 does not fit: 3 + 2 = 5",
          body:
            "Adding book 2 would make the width `3 + 2 = 5`, which is more than `shelfWidth = 4`. The `if` fires and the loop breaks - no later book can fit either, since widths only grow.\n\nSo from `solve(0)` the only candidates are `1 + solve(1)` and `3 + solve(2)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "books",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active", "2,0": "compare", "2,1": "compare" },
              caption: "book 2 is one too many",
            },
            {
              kind: "calc",
              label: "shelf width",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "too-big",
              verdictText: "5 > shelfWidth 4 → break",
            },
          ],
        },
        {
          title: "solve(2) explores its own shelves",
          body:
            "The recursion continues deeper: from `solve(2)`, a shelf ending at book 2 gives `3 + solve(3)`, ending at book 3 gives `3 + solve(4)`, ending at book 4 gives `3 + solve(5)`, and book 5 would overflow (width 5).\n\nEach branch in turn starts a shelf at the next book, so the work branches again at every level - that is where the exponential cost comes from.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "books",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "2,0": "active", "2,1": "active" },
              caption: "solve(2): the shelf starts at book 2",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "i=3", state: "active" },
                { name: "solve", args: "i=2", state: "waiting" },
                { name: "solve", args: "i=1", state: "waiting" },
                { name: "solve", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Bottom out: solve(7) = 0",
          body:
            "Eventually `i == n`: `solve(7)` has no books left and returns 0. Unwinding that, the last shelf `[6]` costs `2 + solve(7) = 2`, so `solve(6) = 2`.\n\nFrom books 3-6 the total width is exactly `1 + 1 + 1 + 1 = 4`, so one shelf of height 2 also works for `solve(5)`, `solve(4)` and `solve(3)`. None of them can do better than 2, because book 6 alone is height 2.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve", args: "i=7", state: "returning" }],
            },
            {
              kind: "hash",
              label: "returned values",
              entries: [
                { key: "solve(7)", value: "0", state: "found" },
                { key: "solve(6)", value: "2", state: "found" },
                { key: "solve(5)", value: "2", state: "found" },
                { key: "solve(4)", value: "2", state: "found" },
                { key: "solve(3)", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "solve(2) = 3 + 2 = 5",
          body:
            "Back in `solve(2)` every candidate is `3 + solve(k)` with a tail value of 2: `3 + 2 = 5`.\n\n`solve(2)` returns 5.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "2", result: "5" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "i=2", state: "returning" },
                { name: "solve", args: "i=1", state: "waiting" },
                { name: "solve", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "solve(1) = min(3 + 5, 3 + 2) = 5",
          body:
            "In `solve(1)` the choices are a shelf `[1]` → `3 + solve(2) = 3 + 5 = 8`, or `[1,2]` → `3 + solve(3) = 3 + 2 = 5` (then book 3 overflows).\n\nThe smaller one wins: `solve(1) = 5`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "match",
              verdictText: "beats 3 + 5 = 8",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "i=1", state: "returning" },
                { name: "solve", args: "i=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "solve(0) = min(1 + 5, 3 + 5) = 6",
          body:
            "Finally `solve(0)`: shelf `[0]` gives `1 + solve(1) = 1 + 5 = 6`, shelf `[0,1]` gives `3 + solve(2) = 3 + 5 = 8`.\n\nThe minimum is 6.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "5",
              result: "6",
              verdict: "match",
              verdictText: "beats 3 + 5 = 8",
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "The optimal layout is `[0]` (height 1), `[1,2]` (height 3), `[3,4,5,6]` (height 2): 1 + 3 + 2 = 6.\n\nThe recursion is correct but re-solves the same suffixes again and again.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "chosen shelves",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "1,1": "found", "2,1": "found", "3,1": "found", "4,1": "found", "5,1": "found", "6,1": "found", "0,1": "active" },
              caption: "tallest heights: 1, 3, 2",
            },
            { kind: "answer", label: "return", value: "6", sub: "1 + 3 + 2" },
          ],
        },
      ],
    },
    {
      id: "dp-prefix",
      name: "DP over prefixes",
      tagline: "For each prefix, try every possible last shelf and keep the cheapest total.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] + [infinity] * n",
        "for i in 1..n:",
        "    width, height = shelf_width, 0",
        "    for j from i-1 down to 0:",
        "        width -= books[j].thickness",
        "        if width < 0: break",
        "        height = max(height, books[j].height)",
        "        dp[i] = min(dp[i], dp[j] + height)",
        "return dp[n]",
      ],
      code: `def min_height_shelves(books, shelf_width):
    n = len(books)
    dp = [0] + [float("inf")] * n
    for i in range(1, n + 1):
        width, height = shelf_width, 0
        for j in range(i - 1, -1, -1):
            width -= books[j][0]
            if width < 0:
                break
            height = max(height, books[j][1])
            dp[i] = min(dp[i], dp[j] + height)
    return dp[n]`,
      steps: [
        {
          title: "dp[i] = cheapest first i books",
          body:
            "The recursion recomputes suffixes; the DP computes prefixes once. `dp[i]` is the minimum total height for books `0..i-1`, and `dp[0] = 0` for no books.\n\nFor each `i`, the last shelf holds books `j..i-1` for some `j` - try them all.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "∞", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 0: "found" },
            },
            {
              kind: "matrix",
              label: "books",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              caption: "each row is one book: [thickness, height]",
            },
          ],
        },
        {
          title: "i = 1: dp[1] = 0 + 1 = 1",
          body:
            "The first prefix is just book 0. The shelf has width `4 - 1 = 3`, height 1, so `dp[1] = min(∞, dp[0] + 1) = 1`.\n\nThere is no earlier `j` to try - the inner loop ends.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "∞", "∞", "∞", "∞", "∞", "∞"],
              states: { 1: "active", 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "dp[1] = 1" },
            {
              kind: "matrix",
              label: "last shelf",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
              caption: "width left 3 · height 1",
            },
          ],
        },
        {
          title: "i = 2, j = 1: 1 + 3 = 4",
          body:
            "Now the last shelf could start at book 1: width left becomes `4 - 2 = 2`, height 3, candidate `dp[1] + 3 = 1 + 3 = 4`.\n\n`dp[2]` becomes 4 for now.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "4", "∞", "∞", "∞", "∞", "∞"],
              states: { 2: "active", 1: "compare" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "matrix",
              label: "last shelf",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "1,0": "active", "1,1": "active" },
              caption: "width left 2 · height 3",
            },
          ],
        },
        {
          title: "i = 2, j = 0: 0 + 3 = 3 wins",
          body:
            "Take book 0 as well: width left `2 - 1 = 1`, height stays `max(3, 1) = 3`, candidate `dp[0] + 3 = 0 + 3 = 3`.\n\n3 is smaller than 4, so `dp[2] = 3`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "3", "∞", "∞", "∞", "∞", "∞"],
              states: { 2: "active", 0: "compare" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "3 < 4 → dp[2] = 3",
            },
            {
              kind: "matrix",
              label: "last shelf",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "active", "0,1": "active", "1,0": "active", "1,1": "active" },
              caption: "width left 1 · height 3",
            },
          ],
        },
        {
          title: "i = 3, j = 2: 3 + 3 = 6",
          body:
            "Last shelf starting at book 2: width left `4 - 2 = 2`, height 3, candidate `dp[2] + 3 = 3 + 3 = 6`.\n\n`dp[3] = 6` so far.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "3", "6", "∞", "∞", "∞", "∞"],
              states: { 3: "active", 2: "compare" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "matrix",
              label: "last shelf",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "2,0": "active", "2,1": "active" },
              caption: "width left 2 · height 3",
            },
          ],
        },
        {
          title: "i = 3, j = 1: 1 + 3 = 4 wins",
          body:
            "Include book 1 too: width left `2 - 2 = 0`, height still 3, candidate `dp[1] + 3 = 1 + 3 = 4`.\n\n4 beats 6, so `dp[3] = 4`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "3", "4", "∞", "∞", "∞", "∞"],
              states: { 3: "active", 1: "compare" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "match",
              verdictText: "4 < 6 → dp[3] = 4",
            },
            {
              kind: "matrix",
              label: "last shelf",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "1,0": "active", "1,1": "active", "2,0": "active", "2,1": "active" },
              caption: "width left 0 · height 3",
            },
          ],
        },
        {
          title: "i = 3, j = 0: width goes negative",
          body:
            "One more book: `0 - 1 = -1 < 0`, so the shelf would be too wide. The `if` fires and the inner loop breaks.\n\nNo more candidates for `dp[3]` - it stays 4.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "3", "4", "∞", "∞", "∞", "∞"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "1",
              result: "-1",
              verdict: "too-big",
              verdictText: "negative width → break",
            },
            {
              kind: "matrix",
              label: "last shelf",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "0,0": "out", "0,1": "out", "1,0": "active", "1,1": "active", "2,0": "active", "2,1": "active" },
              caption: "book 0 is one too many",
            },
          ],
        },
        {
          title: "i = 4: dp[4] = 4 + 1 = 5",
          body:
            "Last shelf starting at book 3: width `4 - 1 = 3`, height 1, candidate `dp[3] + 1 = 4 + 1 = 5`. Then book 2 extends it: width `3 - 2 = 1`, height 3, candidate `dp[2] + 3 = 3 + 3 = 6` - worse. Book 1 would overflow.\n\n`dp[4] = 5`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "3", "4", "5", "∞", "∞", "∞"],
              states: { 4: "active", 3: "compare" },
              pointers: [{ name: "i", index: 4 }, { name: "j", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "6 was worse" },
            {
              kind: "matrix",
              label: "last shelf",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "3,0": "active", "3,1": "active" },
              caption: "width left 3 · height 1",
            },
          ],
        },
        {
          title: "i = 5: dp[5] = 4 + 1 = 5",
          body:
            "From book 4: `dp[4] + 1 = 6`. Adding book 3: width `3 - 1 = 2`, height 1, `dp[3] + 1 = 4 + 1 = 5` - better. Adding book 2: width 0, height 3, `dp[2] + 3 = 6` - not better. Book 1 overflows.\n\n`dp[5] = 5`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "3", "4", "5", "5", "∞", "∞"],
              states: { 5: "active", 3: "compare" },
              pointers: [{ name: "i", index: 5 }, { name: "j", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5", verdict: "match", verdictText: "beats 5 + 1 = 6" },
            {
              kind: "matrix",
              label: "last shelf",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "3,0": "active", "3,1": "active", "4,0": "active", "4,1": "active" },
              caption: "width left 2 · height 1",
            },
          ],
        },
        {
          title: "i = 6: dp[6] = 4 + 1 = 5",
          body:
            "Candidates: `dp[5] + 1 = 6`, `dp[4] + 1 = 6`, `dp[3] + 1 = 4 + 1 = 5`. The last one wins; book 2 would overflow.\n\n`dp[6] = 5`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "3", "4", "5", "5", "5", "∞"],
              states: { 6: "active", 3: "compare" },
              pointers: [{ name: "i", index: 6 }, { name: "j", index: 3, tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "matrix",
              label: "last shelf",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "3,0": "active", "3,1": "active", "4,0": "active", "4,1": "active", "5,0": "active", "5,1": "active" },
              caption: "width left 1 · height 1",
            },
          ],
        },
        {
          title: "i = 7: dp[7] = 4 + 2 = 6",
          body:
            "For the last prefix, shelves starting at books 6, 5 and 4 all give `5 + 2 = 7`. Starting at book 3: width `4 - 1 - 1 - 1 - 1 = 0`, height `max(1, 1, 1, 2) = 2`, candidate `dp[3] + 2 = 4 + 2 = 6`.\n\nBook 2 would overflow, so `dp[7] = 6`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: ["0", "1", "3", "4", "5", "5", "5", "6"],
              states: { 7: "active", 3: "compare" },
              pointers: [{ name: "i", index: 7 }, { name: "j", index: 3, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "2",
              result: "6",
              verdict: "match",
              verdictText: "6 < 7 → dp[7] = 6",
            },
            {
              kind: "matrix",
              label: "last shelf",
              rows: [
                [1, 1],
                [2, 3],
                [2, 3],
                [1, 1],
                [1, 1],
                [1, 1],
                [1, 2],
              ],
              states: { "3,0": "active", "3,1": "active", "4,0": "active", "4,1": "active", "5,0": "active", "5,1": "active", "6,0": "active", "6,1": "active" },
              caption: "width left 0 · height 2",
            },
          ],
        },
        {
          title: "Return dp[7] = 6",
          body:
            "The DP fills 8 entries, and each entry looks back at most over the books that fit on one shelf - O(n²) time in the worst case, O(n) space.\n\nThe optimal shelves are `[0]`, `[1,2]`, `[3,4,5,6]`, exactly what the recursion found.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dp (final)",
              values: ["0", "1", "3", "4", "5", "5", "5", "6"],
              states: { 7: "found" },
              pointers: [{ name: "answer", index: 7 }],
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
